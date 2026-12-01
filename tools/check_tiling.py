#!/usr/bin/env python3
"""書き出した動画に「画面が縦に繰り返される(分割される)」不具合が無いか自動で調べる。
使い方: python3 tools/check_tiling.py media/xxx.mp4 [間隔秒=1]
正常な画面は縦方向に繰り返さない。繰り返し周期(ずらしたときの差が極小になる位置)があれば不良と判定する。
不良フレームがあれば終了コード1。"""
import subprocess, sys, tempfile, os, glob
import numpy as np
from PIL import Image

def tiled_score(path):
    a = np.asarray(Image.open(path).convert("L").resize((108, 192)), dtype=float)
    H = a.shape[0]
    best = 1e9
    for lag in range(12, H // 2):  # 約6%〜50%の周期
        d = np.abs(a[:H - lag] - a[lag:]).mean()
        best = min(best, d)
    return best

def main():
    video = sys.argv[1]
    step = float(sys.argv[2]) if len(sys.argv) > 2 else 1.0
    tmp = tempfile.mkdtemp()
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", video, "-vf", f"fps=1/{step}", f"{tmp}/f_%04d.png"], check=True)
    bad = []
    files = sorted(glob.glob(f"{tmp}/f_*.png"))
    for i, f in enumerate(files):
        s = tiled_score(f)
        if s < THRESH:
            bad.append((i * step, round(s, 2)))
    print(f"checked {len(files)} frames, bad {len(bad)}: {bad[:20]}")
    sys.exit(1 if bad else 0)

THRESH = float(os.environ.get("TILE_THRESH", "6"))
if __name__ == "__main__":
    main()
