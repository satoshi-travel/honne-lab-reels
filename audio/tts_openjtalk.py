#!/usr/bin/env python3
"""仮のナレーションを作る(OpenJTalk系・オフライン)。

VOICEVOXが使えない環境で、「音声付きの流れ」を通して確認するための代用。
声は機械的なので、公開用には VOICEVOX などに差し替える前提。
   pip install pyopenjtalk-plus
   python3 audio/tts_openjtalk.py --events out/events.json --out out/narration
場面ごとに <場面ID>.wav を作り、場面の長さに収まるかを表示する。
"""
import argparse
import json
import os
import wave

import numpy as np
import pyopenjtalk


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--events", required=True)
    ap.add_argument("--out", required=True)
    ap.add_argument("--speed", type=float, default=1.1, help="話速(1.0が標準)")
    a = ap.parse_args()
    os.makedirs(a.out, exist_ok=True)
    ev = json.load(open(a.events, encoding="utf-8"))

    print(f"{'場面':<8}{'音声(秒)':>10}{'場面の長さ(秒)':>16}  判定")
    for sc in ev["scenes"]:
        x, sr = pyopenjtalk.tts(sc["narration"], speed=a.speed)
        pcm = np.clip(x, -32768, 32767).astype(np.int16)
        path = os.path.join(a.out, sc["id"] + ".wav")
        with wave.open(path, "wb") as w:
            w.setnchannels(1)
            w.setsampwidth(2)
            w.setframerate(sr)
            w.writeframes(pcm.tobytes())
        dur = len(pcm) / sr
        room = sc["end"] - sc["start"]
        ok = "OK" if dur <= room - 0.2 else "はみ出し(台本か話速を調整)"
        print(f"{sc['id']:<8}{dur:>10.2f}{room:>16.2f}  {ok}")


if __name__ == "__main__":
    main()
