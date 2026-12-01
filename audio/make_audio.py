#!/usr/bin/env python3
"""BGMと効果音を自作する(Python標準ライブラリのみ)。

外部の音源を使わないので、ライセンスやクレジット表記の問題が起きない。
使い方:
    python3 audio/make_audio.py --duration 60 --out out/audio --seed 1
できるもの:
    out/audio/bgm.wav   ... 指定秒数のBGM(ナレーションの下で鳴らす前提の控えめな音量)
    out/audio/pop.wav   ... ペア成立などに使う短い効果音
"""
import argparse
import math
import os
import random
import struct
import wave
from array import array

SR = 44100


def midi_to_hz(n: float) -> float:
    return 440.0 * 2 ** ((n - 69) / 12)


def add_tone(buf, start, dur, freq, amp, attack=0.01, decay=6.0, vibrato=0.0):
    """減衰するやわらかい音(サイン波+2倍音)を buf に足す。"""
    s0 = int(start * SR)
    n = int(dur * SR)
    for i in range(n):
        j = s0 + i
        if j >= len(buf):
            break
        t = i / SR
        env = min(1.0, t / attack) * math.exp(-decay * t)
        f = freq * (1 + vibrato * math.sin(2 * math.pi * 5 * t))
        ph = 2 * math.pi * f * t
        buf[j] += amp * env * (math.sin(ph) + 0.25 * math.sin(2 * ph))


def add_pad(buf, start, dur, freq, amp):
    """ゆっくり立ち上がって消えるパッド音。"""
    s0 = int(start * SR)
    n = int(dur * SR)
    for i in range(n):
        j = s0 + i
        if j >= len(buf):
            break
        t = i / SR
        env = min(1.0, t / 0.35) * min(1.0, (dur - t) / 0.5)
        ph = 2 * math.pi * freq * t
        buf[j] += amp * env * (math.sin(ph) + 0.5 * math.sin(ph * 1.003))


def add_kick(buf, start, amp):
    s0 = int(start * SR)
    n = int(0.28 * SR)
    for i in range(n):
        j = s0 + i
        if j >= len(buf):
            break
        t = i / SR
        f = 45 + 90 * math.exp(-t * 28)
        buf[j] += amp * math.exp(-t * 11) * math.sin(2 * math.pi * f * t)


def add_hat(buf, start, amp, rng):
    s0 = int(start * SR)
    n = int(0.05 * SR)
    prev = 0.0
    for i in range(n):
        j = s0 + i
        if j >= len(buf):
            break
        t = i / SR
        x = rng.uniform(-1, 1)
        hp = x - prev  # 簡易ハイパス
        prev = x
        buf[j] += amp * math.exp(-t * 90) * hp


# コード進行 I - V - vi - IV(明るく軽い雰囲気)
CHORDS = [
    (36, [60, 64, 67]),  # C
    (43, [59, 62, 67]),  # G
    (45, [60, 64, 69]),  # Am
    (41, [60, 65, 69]),  # F
]


def make_bgm(duration: float, bpm: float, seed: int):
    rng = random.Random(seed)
    n = int(duration * SR)
    buf = array("f", [0.0]) * n
    beat = 60.0 / bpm
    bar = beat * 4
    bars = int(duration / bar) + 1
    for b in range(bars):
        t0 = b * bar
        root, notes = CHORDS[b % len(CHORDS)]
        # パッド(和音)
        for m in notes:
            add_pad(buf, t0, bar + 0.1, midi_to_hz(m - 12), 0.045)
        # ベース
        add_tone(buf, t0, beat * 1.8, midi_to_hz(root + 12), 0.16, decay=2.5)
        add_tone(buf, t0 + beat * 2, beat * 1.8, midi_to_hz(root + 12), 0.13, decay=2.5)
        # アルペジオ(8分音符)
        pattern = [0, 1, 2, 1, 2, 1, 0, 1]
        for k, idx in enumerate(pattern):
            m = notes[idx] + 12
            add_tone(buf, t0 + k * beat / 2, 0.5, midi_to_hz(m), 0.08, attack=0.005, decay=7.0)
        # キックとハイハット
        for q in range(4):
            if q in (0, 2):
                add_kick(buf, t0 + q * beat, 0.22)
        for k in range(8):
            add_hat(buf, t0 + k * beat / 2 + beat / 4 * (k % 2), 0.035 if k % 2 else 0.02, rng)
    # 先頭と終わりをなめらかに
    fade_in = int(1.0 * SR)
    fade_out = int(min(2.5, duration / 3) * SR)
    for i in range(min(fade_in, n)):
        buf[i] *= i / fade_in
    for i in range(min(fade_out, n)):
        buf[n - 1 - i] *= i / fade_out
    return buf


def make_pop():
    n = int(0.45 * SR)
    buf = array("f", [0.0]) * n
    # 短い「ぽん」+ きらっとした高い音
    for i in range(int(0.14 * SR)):
        t = i / SR
        f = 660 + 880 * (t / 0.14)
        buf[i] += 0.8 * math.exp(-t * 22) * math.sin(2 * math.pi * f * t)
    add_tone(buf, 0.05, 0.38, 1760, 0.28, attack=0.002, decay=9.0)
    add_tone(buf, 0.09, 0.34, 2349, 0.18, attack=0.002, decay=10.0)
    return buf


def make_tick():
    """場面が切り替わる瞬間の短い「しゅっ」という効果音(ノイズの掃引+低いポップ)。"""
    n = int(0.22 * SR)
    buf = array("f", [0.0]) * n
    rng = random.Random(7)
    prev = 0.0
    for i in range(n):
        t = i / SR
        x = rng.uniform(-1, 1)
        lp = prev + 0.35 * (x - prev)  # 簡易ローパス
        prev = lp
        buf[i] += 0.55 * math.exp(-t * 18) * math.sin(math.pi * min(1.0, t / 0.03)) * (x - lp)
    add_tone(buf, 0.0, 0.18, 220, 0.5, attack=0.002, decay=20.0)
    return buf


def write_wav(path, buf, peak=0.7):
    m = max(1e-9, max(abs(x) for x in buf))
    g = peak / m
    with wave.open(path, "wb") as w:
        w.setnchannels(2)
        w.setsampwidth(2)
        w.setframerate(SR)
        frames = bytearray()
        for x in buf:
            v = int(max(-1.0, min(1.0, x * g)) * 32767)
            frames += struct.pack("<hh", v, v)
        w.writeframes(bytes(frames))


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--duration", type=float, required=True, help="BGMの長さ(秒)")
    ap.add_argument("--bpm", type=float, default=100)
    ap.add_argument("--seed", type=int, default=1)
    ap.add_argument("--out", default="out/audio")
    a = ap.parse_args()
    os.makedirs(a.out, exist_ok=True)
    write_wav(os.path.join(a.out, "bgm.wav"), make_bgm(a.duration, a.bpm, a.seed), peak=0.8)
    write_wav(os.path.join(a.out, "pop.wav"), make_pop(), peak=0.8)
    write_wav(os.path.join(a.out, "tick.wav"), make_tick(), peak=0.8)
    print("ok:", os.path.join(a.out, "bgm.wav"), os.path.join(a.out, "pop.wav"))


if __name__ == "__main__":
    main()
