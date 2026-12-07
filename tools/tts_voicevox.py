#!/usr/bin/env python3
"""台本JSONの各場面のナレーションを、VOICEVOX(春日部つむぎ)で音声にする。
使い方: /opt/vv/venv/bin/python tools/tts_voicevox.py beats/xxx.json out/narration [--speed 1.1]
場面ごとに <場面ID>.wav を作る。前後の無音を詰め、音量を揃える。
クレジット: VOICEVOX:春日部つむぎ
"""
import argparse, glob, json, os, subprocess, sys, tempfile
import pyopenjtalk
from voicevox_core.blocking import Onnxruntime, OpenJtalk, Synthesizer, VoiceModelFile

VV = os.environ.get("VV_DIR", "/opt/vv")
STYLE = {"春日部つむぎ": 8, "四国めたん": 2, "ずんだもん": 3, "雨晴はう": 10}

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("beats"); ap.add_argument("out")
    ap.add_argument("--speed", type=float, default=1.1)
    ap.add_argument("--pause", type=float, default=1.0, help="読点などの間の長さ倍率。動画に収まらないときだけ0.5〜0.7に下げる(速度は上げない)")
    ap.add_argument("--voice", default="春日部つむぎ")
    a = ap.parse_args()
    os.makedirs(a.out, exist_ok=True)
    d = json.load(open(a.beats, encoding="utf-8"))
    ort = Onnxruntime.load_once(filename=glob.glob(f"{VV}/work/ort/lib/libvoicevox_onnxruntime.so.*")[0])
    dd = pyopenjtalk.OPEN_JTALK_DICT_DIR
    dd = dd.decode() if isinstance(dd, bytes) else dd
    syn = Synthesizer(ort, OpenJtalk(dd))
    with VoiceModelFile.open(f"{VV}/work/0.vvm") as m:
        syn.load_voice_model(m)
    sid = STYLE[a.voice]
    for b in d["beats"]:
        text = b.get("tts", b["narration"])
        q = syn.create_audio_query(text, sid)
        q.speed_scale = a.speed
        for ap in q.accent_phrases:  # コアでは pause_length_scale が効かないため、読点の無音を直接縮める
            if ap.pause_mora is not None:
                ap.pause_mora["vowel_length"] = ap.pause_mora["vowel_length"] * a.pause
        q.pre_phoneme_length = 0.0
        q.post_phoneme_length = 0.05
        wav = syn.synthesis(q, sid)
        raw = os.path.join(a.out, b["id"] + ".raw.wav")
        open(raw, "wb").write(wav)
        out = os.path.join(a.out, b["id"] + ".wav")
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", raw, "-af",
            "silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.02,areverse,"
            "silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.05,areverse,"
            "loudnorm=I=-15:TP=-1.5:LRA=7", "-ar", "44100", out], check=True)
        os.remove(raw)
        print(b["id"], round(float(subprocess.check_output(["ffprobe","-v","error","-show_entries","format=duration","-of","csv=p=0",out]).decode()),2))
main()
