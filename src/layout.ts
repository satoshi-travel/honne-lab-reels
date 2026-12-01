import type { DollLook } from "./Doll";
import type { VideoScript, Vec3 } from "./script";

// 乱数は固定シード: 何度レンダリングしても同じ配置になる
const mulberry32 = (seed: number) => () => {
  seed |= 0;
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

export const PALETTE = [
  "#e5534b",
  "#f2a33a",
  "#f2d544",
  "#6cc04a",
  "#2fb5a5",
  "#3b8be0",
  "#7a5ce0",
  "#c056d6",
  "#ef7fa6",
  "#8d6e63",
];
const HAIR = ["#1f1a17", "#4a3426", "#6b4a2b", "#c9a15a"];
const SKIN = ["#f6d1b1", "#e8b98e", "#f9dcc4"];

export type DollPlan = {
  look: DollLook;
  start: Vec3;
  slot: Vec3;
  pair: number;
  side: 0 | 1;
  phase: number;
  initialRotY: number;
};

export type PairPlan = {
  startSec: number;
  durSec: number;
  arriveSec: number;
  center: Vec3;
};

export type Layout = { dolls: DollPlan[]; pairs: PairPlan[] };

const WALK_SEC = 3.0;

export const buildLayout = (script: VideoScript): Layout => {
  const n = script.pairCount;
  const rand = mulberry32(20261130);

  // 初期位置: 縦長画面に合わせて 4列x5行の格子 + ゆらぎ
  const startCols = 4;
  const starts: Vec3[] = [];
  for (let i = 0; i < n * 2; i++) {
    const c = i % startCols;
    const r = Math.floor(i / startCols);
    starts.push([
      (c - (startCols - 1) / 2) * 1.9 + (rand() - 0.5) * 0.6,
      0,
      (r - (Math.ceil((n * 2) / startCols) - 1) / 2) * 2.3 + (rand() - 0.5) * 0.6,
    ]);
  }

  // ペアが離れて立つ割り当てを探す(ペア間の最短距離が最大になる並び)
  let best: number[] = starts.map((_, i) => i);
  let bestMin = -1;
  for (let tries = 0; tries < 400; tries++) {
    const order = starts.map((_, i) => i);
    for (let i = order.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      [order[i], order[j]] = [order[j], order[i]];
    }
    let minD = Infinity;
    for (let k = 0; k < n; k++) {
      const a = starts[order[2 * k]];
      const b = starts[order[2 * k + 1]];
      minD = Math.min(minD, Math.hypot(a[0] - b[0], a[2] - b[2]));
    }
    if (minD > bestMin) {
      bestMin = minD;
      best = order;
    }
  }

  // 最終位置: 2列x5行にペアで並ぶ(縦長)
  const cols = 2;
  const rows = Math.ceil(n / cols);
  const pairs: PairPlan[] = [];
  const dolls: DollPlan[] = [];
  const stagger = (script.matchEnd - script.matchStart - WALK_SEC) / Math.max(1, n - 1);

  for (let k = 0; k < n; k++) {
    const c = k % cols;
    const r = Math.floor(k / cols);
    const cx = (c - (cols - 1) / 2) * 3.0;
    const cz = (r - (rows - 1) / 2) * 2.3;
    const startSec = script.matchStart + k * stagger;
    pairs.push({
      startSec,
      durSec: WALK_SEC,
      arriveSec: startSec + WALK_SEC,
      center: [cx, 0, cz],
    });
    for (const side of [0, 1] as const) {
      dolls.push({
        look: {
          shirt: PALETTE[k % PALETTE.length],
          hair: HAIR[(k * 3 + 1) % HAIR.length],
          skin: SKIN[k % SKIN.length],
        },
        start: starts[best[2 * k + side]],
        slot: [cx + (side === 0 ? -0.46 : 0.46), 0, cz],
        pair: k,
        side,
        phase: rand() * Math.PI * 2,
        initialRotY: (rand() - 0.5) * 0.7,
      });
    }
  }
  return { dolls, pairs };
};

export const pairsMade = (layout: Layout, tSec: number) =>
  layout.pairs.filter((p) => p.arriveSec <= tSec).length;

export const easeInOutCubic = (x: number) =>
  x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;

export const angleLerp = (a: number, b: number, t: number) => {
  let d = ((b - a + Math.PI) % (Math.PI * 2)) - Math.PI;
  if (d < -Math.PI) d += Math.PI * 2;
  return a + d * t;
};
