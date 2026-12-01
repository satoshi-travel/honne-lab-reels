#!/usr/bin/env python3
"""無音の動画に、BGM・効果音・(あれば)ナレーションを合成する。

映像は再エンコードせず(-c:v copy)、音だけを作って付ける。
ナレーションがある場合は、話している間だけBGMの音量を自動で下げる。

使い方:
    python3 audio/mux.py --video out/video.mp4 --events out/events.json \
        --audio out/audio --narration out/narration --out out/final.mp4
ナレーション音声は out/narration/<場面ID>.wav (または .mp3)に置く。なければBGMと効果音だけ。
"""
import argparse
import json
import os
import subprocess
import sys


def probe_duration(path):
    r = subprocess.run(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", path],
        capture_output=True, text=True, check=True,
    )
    return float(r.stdout.strip())


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--video", required=True)
    ap.add_argument("--events", required=True)
    ap.add_argument("--audio", required=True, help="bgm.wav / pop.wav のあるフォルダ")
    ap.add_argument("--narration", default=None, help="<場面ID>.wav を置いたフォルダ")
    ap.add_argument("--out", required=True)
    ap.add_argument("--bgm-volume", type=float, default=0.55)
    ap.add_argument("--se-volume", type=float, default=0.55)
    ap.add_argument("--narr-offset", type=float, default=0.08, help="ナレーションを場面開始から遅らせる秒数")
    ap.add_argument("--tick-volume", type=float, default=0.35, help="場面の切り替え音(audio/tick.wav があれば)")
    a = ap.parse_args()

    ev = json.load(open(a.events, encoding="utf-8"))
    dur = probe_duration(a.video)
    bgm = os.path.join(a.audio, "bgm.wav")
    pop = os.path.join(a.audio, "pop.wav")
    for p in (bgm, pop):
        if not os.path.exists(p):
            sys.exit(f"見つかりません: {p}(先に audio/make_audio.py を実行してください)")

    # ナレーション音声(場面IDごと)
    nars = []
    if a.narration:
        for sc in ev["scenes"]:
            for ext in (".wav", ".mp3", ".m4a"):
                p = os.path.join(a.narration, sc["id"] + ext)
                if os.path.exists(p):
                    nars.append((p, sc["start"]))
                    break

    cmd = ["ffmpeg", "-v", "error", "-y", "-i", a.video, "-i", bgm, "-i", pop]
    for p, _ in nars:
        cmd += ["-i", p]
    tick = os.path.join(a.audio, "tick.wav")
    cuts = [sc["start"] for sc in ev["scenes"][1:]] if os.path.exists(tick) else []
    if cuts:
        cmd += ["-i", tick]
        tick_idx = 3 + len(nars)

    pops = ev["popTimes"]
    f = []
    f.append(
        f"[1:a]atrim=0:{dur:.3f},asetpts=PTS-STARTPTS,afade=t=in:d=1,"
        f"afade=t=out:st={max(0, dur - 2.5):.3f}:d=2.5,volume={a.bgm_volume}[bgm]"
    )
    mix_inputs = []
    if pops:
        f.append(f"[2:a]asplit={len(pops)}" + "".join(f"[p{i}]" for i in range(len(pops))))
        for i, t in enumerate(pops):
            ms = int(t * 1000)
            f.append(f"[p{i}]adelay={ms}|{ms},volume={a.se_volume}[se{i}]")
            mix_inputs.append(f"[se{i}]")

    if cuts:
        f.append(f"[{tick_idx}:a]asplit={len(cuts)}" + "".join(f"[k{i}]" for i in range(len(cuts))))
        for i, t in enumerate(cuts):
            ms = int(t * 1000)
            f.append(f"[k{i}]adelay={ms}|{ms},volume={a.tick_volume}[kt{i}]")
            mix_inputs.append(f"[kt{i}]")

    if nars:
        nl = []
        for k, (_, start) in enumerate(nars):
            ms = int((start + a.narr_offset) * 1000)
            f.append(f"[{3 + k}:a]aresample=44100,aformat=channel_layouts=stereo,adelay={ms}|{ms}[n{k}]")
            nl.append(f"[n{k}]")
        # ナレーションが動画より先に終わっても、BGM側が途中で切れないよう、
        # 無音で動画の長さまで延ばす(sidechaincompress は短い方の入力で終わるため)
        if len(nl) == 1:
            f.append(f"{nl[0]}apad=whole_dur={dur:.3f}[nar]")
        else:
            f.append("".join(nl) + f"amix=inputs={len(nl)}:normalize=0,apad=whole_dur={dur:.3f}[nar]")
        f.append("[nar]asplit=2[nar_sc][nar_mix]")
        # 話している間はBGMを下げる
        f.append("[bgm][nar_sc]sidechaincompress=threshold=0.02:ratio=10:attack=20:release=400[bgmd]")
        mix_inputs = ["[bgmd]", "[nar_mix]"] + mix_inputs
    else:
        mix_inputs = ["[bgm]"] + mix_inputs

    f.append(
        "".join(mix_inputs)
        + f"amix=inputs={len(mix_inputs)}:normalize=0,alimiter=limit=0.95,atrim=0:{dur:.3f}[aout]"
    )

    cmd += [
        "-filter_complex", ";".join(f),
        "-map", "0:v", "-map", "[aout]",
        "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-ar", "44100",
        "-movflags", "+faststart", "-shortest", a.out + ".tmp.mp4",
    ]
    subprocess.run(cmd, check=True)
    os.replace(a.out + ".tmp.mp4", a.out)  # 完成してから本来の名前にする
    print("ok:", a.out, f"(ナレーション{len(nars)}本)")


if __name__ == "__main__":
    main()
