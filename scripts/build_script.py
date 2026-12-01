#!/usr/bin/env python3
"""台本JSON(beats/*.json) + 場面ごとの音声(narration/<id>.wav) -> src/script.ts を生成する。
場面の長さ = 音声の長さ + 余白。音声が変わっても、これを実行すれば映像のタイミングが自動で揃う。
使い方: python3 scripts/build_script.py beats/similarity_v2.json out/v2/narration
"""
import json, subprocess, sys

GAP = 0.04      # 場面の間の余白(秒)
LEAD = 0.04     # 冒頭の余白
TAIL = 0.9      # 最後の余白
MIN_LEN = 1.6

# カメラ(開始位置 -> 終了位置)。同じ場面の間はゆっくり寄り、場面が変わると一瞬で切り替わる(カット)。
SHOTS = {
  "A": ([0, 11, 20], [0, 0.8, 0], 50, [0, 9.5, 16.5], [0, 0.6, 0.2], 48),      # 引き(開始の並び)
  "B": ([0, 21, 9], [0, 0, -1.9], 52, [0, 17, 7], [0, 0, -1.9], 52),            # 真上
  "C": ([8.5, 5.5, 10], [0, 1.0, 0.5], 55, [6.0, 5.0, 11.5], [0, 1.0, 0.5], 52),  # 右から
  "D": ([-8.5, 5.5, 10], [0, 1.0, 0.5], 55, [-6.0, 5.0, 11.5], [0, 1.0, 0.5], 52), # 左から
  "E": ([4.2, 2.6, 14.2], [1.5, 1.0, 4.6], 42, [2.9, 2.0, 11.6], [1.5, 1.1, 4.6], 42),  # 寄り
  "F": ([0, 1.8, 17], [0, 2.0, 0], 52, [0, 2.4, 14.5], [0, 2.0, 0], 50),         # 低い位置から全体
}

# カフェ(向かい合う2人)用のカメラ
SHOTS.update({
  "CF1": ([0, 3.4, 16.5], [0, 1.1, 0], 46, [0, 2.8, 13.5], [0, 1.1, 0], 46),     # 正面・全体
  "CF2": ([-3.6, 1.9, 3.6], [1.2, 1.2, 0], 52, [-3.0, 1.9, 3.0], [1.0, 1.2, 0], 50),  # 左の人の肩越し
  "CF3": ([0, 6.8, 10.5], [0, 0.9, 0], 48, [0, 5.6, 9.0], [0, 0.9, 0], 46),        # 斜め上から
  "CF4": ([0, 1.9, 8.4], [0, 1.25, 0], 42, [0, 1.8, 7.2], [0, 1.25, 0], 42),     # 寄り
  "CF5": ([0, 10.5, 12.5], [0, 0.3, 0], 50, [0, 9.2, 11.0], [0, 0.3, 0], 50),     # 2組を上から見比べる
  "CF7": ([0, 2.6, 11], [0, 1.1, 0], 46, [0, 2.3, 9.5], [0, 1.1, 0], 46),     # 中くらいの正面
  "CF6": ([5.5, 2.2, 9.5], [0, 1.1, 0], 46, [4.2, 2.0, 8.2], [0, 1.1, 0], 44),   # 右斜め
})

def dur(p):
    return float(subprocess.check_output(["ffprobe","-v","error","-show_entries","format=duration","-of","csv=p=0",p]).decode().strip())

def main():
    beats_path, narr_dir = sys.argv[1], sys.argv[2]
    d = json.load(open(beats_path, encoding="utf-8"))
    t = LEAD
    scenes, keys = [], []
    first_pair = last_pair = None
    for i, b in enumerate(d["beats"]):
        a = dur(f"{narr_dir}/{b['id']}.wav")
        start = 0.0 if i == 0 else t
        length = max(MIN_LEN, a + GAP) + (LEAD if i == 0 else 0)
        end = start + length
        if i == len(d["beats"]) - 1:
            end += TAIL
        sc = {"id": b["id"], "start": round(start, 3), "end": round(end, 3), "caption": b["caption"],
              "narration": b["narration"], "audioSec": round(a, 3)}
        # 音声は場面の開始から少し遅らせて再生する(first beatだけ LEAD 分)
        if b.get("counter"):
            sc["counter"] = {"label": "ペア成立", "unit": "組"}
        if b.get("pairs"):
            first_pair = start if first_pair is None else first_pair
            last_pair = end
        for k in ("cafe", "bubbles"):
            if b.get(k):
                sc[k] = b[k]
        if b.get("stat"):
            sc["stat"] = b["stat"]
        scenes.append(sc)
        p0, l0, f0, p1, l1, f1 = SHOTS[b["shot"]]
        keys.append({"t": round(start, 3), "pos": p0, "look": l0, "fov": f0})
        keys.append({"t": round(end - 0.034, 3), "pos": p1, "look": l1, "fov": f1})
        t = end
    total = round(scenes[-1]["end"], 3)
    out = open("src/script.ts", encoding="utf-8").read()
    head = out[: out.index("export const script")]
    ts = head + "export const script: VideoScript = " + json.dumps({
        "title": d["title"], "fps": 30, "durationSec": total, "pairCount": 10,
        "matchStart": round((first_pair or 0) + 0.2, 3), "matchEnd": round((last_pair or 3) - 0.4, 3),
        "note": d["note"], "sources": d["sources"], "cameraKeys": keys, "scenes": scenes,
    }, ensure_ascii=False, indent=2) + ";\n"
    open("src/script.ts", "w", encoding="utf-8").write(ts)
    print("total", total, "scenes", len(scenes), "match", first_pair, last_pair)

main()
