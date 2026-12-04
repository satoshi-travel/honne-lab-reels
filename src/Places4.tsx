// 20261206_001「好意のギャップ(嫌われたかも)」用の場所セット(18か所・すべて別の場所)。
// 各場所に: 空/遠景・中景・手前の小道具・人の気配 を入れる。
import React from "react";
import { Box, Cyl, Sph, Cone, Ground, Tree, Hedge, Bench, Vending, Bin, Lamp, Cloud, Crowd, sunnySky } from "./Places2";
import { Bld, Skyline, Stars, Moon, Lantern, Planter, Bicycle, Car, Stripe, rnd } from "./Places3";

type V3 = [number, number, number];
const GL = "#ffe9a8";

const Table: React.FC<{ x: number; z: number; c?: string; cloth?: string; candle?: boolean }> = ({ x, z, c = "#8a5a34", cloth, candle }) => (
  <group position={[x, 0, z]}>
    <Cyl p={[0, 0.75, 0]} rt={0.7} h={0.08} c={cloth ?? c} />
    <Cyl p={[0, 0.37, 0]} rt={0.06} h={0.74} c="#444" />
    <Cyl p={[0, 0.03, 0]} rt={0.3} h={0.06} c="#444" />
    {candle && <Sph p={[0, 0.95, 0]} r={0.06} c="#ffd45e" e="#ffb84a" ei={2.5} />}
    <Cyl p={[0.3, 0.84, 0.1]} rt={0.1} h={0.12} c="#ffffff" />
    <Cyl p={[-0.3, 0.84, -0.1]} rt={0.1} h={0.12} c="#ffffff" />
  </group>
);
const Window: React.FC<{ x: number; y: number; z: number; w: number; h: number; c?: string; e?: number }> = ({ x, y, z, w, h, c = "#bfe0f5", e = 0.3 }) => (
  <group>
    <Box p={[x, y, z]} s={[w + 0.2, h + 0.2, 0.08]} c="#5a4a3a" />
    <Box p={[x, y, z + 0.03]} s={[w, h, 0.05]} c={c} e={c} ei={e} />
    <Box p={[x, y, z + 0.07]} s={[0.06, h, 0.03]} c="#5a4a3a" />
    <Box p={[x, y, z + 0.07]} s={[w, 0.06, 0.03]} c="#5a4a3a" />
  </group>
);
const Pendant: React.FC<{ x: number; y?: number; z: number; c?: string }> = ({ x, y = 4.2, z, c = "#e2a23a" }) => (
  <group>
    <Cyl p={[x, y + 1.2, z]} rt={0.01} h={2.4} c="#444" seg={4} />
    <Cone p={[x, y, z]} r={0.5} h={0.4} c={c} />
    <Sph p={[x, y - 0.15, z]} r={0.18} c="#fff2c2" e="#ffd37a" ei={2.4} />
  </group>
);
const Room: React.FC<{ wall: string; floor: string; trim?: string; z?: number }> = ({ wall, floor, trim = "#8a6a4a", z = -9 }) => (
  <group>
    <Ground c={floor} />
    <Box p={[0, 4, z]} s={[40, 8, 0.4]} c={wall} />
    <Box p={[0, 0.15, z + 0.3]} s={[40, 0.3, 0.2]} c={trim} />
    <Box p={[0, 8.05, z + 2]} s={[40, 0.2, 6]} c={trim} />
  </group>
);

// 1) 夜の歩道橋(帰り道・ひとりで反省)
const FootbridgeNight: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#3a3e4c" />
    <Stars n={60} frame={frame} y0={10} />
    <Moon x={14} y={17} />
    <Skyline z={-30} n={14} seed={3} c="#4a5280" lit={0.9} h0={8} />
    {/* 下の道路と車の光の筋 */}
    <Box p={[0, -0.6, -6]} s={[60, 0.2, 9]} c="#2a2d38" />
    {Array.from({ length: 10 }).map((_, i) => <Box key={i} p={[-22 + i * 5, -0.45, -6]} s={[2.4, 0.05, 0.2]} c="#e8e4d0" e="#fff2c0" ei={0.5} />)}
    {[0, 1, 2, 3].map((i) => <Car key={i} x={((frame * 0.12 + i * 14) % 56) - 28} z={-7.2 + (i % 2) * 2.4} c={["#c0d0e8", "#e24a5a", "#f2c14e", "#e8e8ee"][i]} ry={i % 2 ? Math.PI : 0} lights />)}
    {/* 歩道橋の床と手すり */}
    <Box p={[0, -0.05, -1.5]} s={[60, 0.3, 4.4]} c="#7c808c" />
    <Box p={[0, 1.1, -3.6]} s={[60, 0.08, 0.1]} c="#c4c8d4" />
    <Box p={[0, 0.6, -3.6]} s={[60, 0.06, 0.06]} c="#c4c8d4" />
    {Array.from({ length: 24 }).map((_, i) => <Box key={i} p={[-23 + i * 2, 0.6, -3.6]} s={[0.05, 1.0, 0.05]} c="#c4c8d4" />)}
    <Box p={[10, 0.0, -1.5]} s={[8, 0.1, 4.4]} c="#7c808c" rot={[0, 0, -0.2]} />
    <Lamp x={-7} z={-3.2} glow={1.0} />
    <Lamp x={8} z={-3.2} glow={1.0} />
    <Box p={[-3, 2.6, -3.5]} s={[3.2, 1.0, 0.1]} c="#2f6a4a" />
    <Box p={[-3, 2.6, -3.43]} s={[2.9, 0.8, 0.04]} c="#fff" e="#fff" ei={0.4} />
    <Vending x={13} z={-3.4} c="#3b8be0" />
    <Sph p={[-10, 0.35, -1.2]} r={0.3} c="#ffd45e" e="#ffb84a" ei={0.4} sc={[1, 0.8, 1]} />
  </group>
);

// 2) 夜のタクシー乗り場(駅前ロータリー)
const TaxiStand: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#4a4e5c" />
    <Box p={[0, 0.03, -4.5]} s={[60, 0.04, 0.2]} c="#e8e4d0" />
    <Stars n={40} frame={frame} y0={14} />
    <Bld x={-12} z={-14} w={12} h={14} d={3} c="#cfd4e8" wc={GL} lit={0.8} />
    <Bld x={0} z={-16} w={10} h={18} d={3} c="#b8c0dc" wc={GL} lit={0.7} />
    <Bld x={13} z={-14} w={12} h={12} d={3} c="#d8d0e0" wc={GL} lit={0.8} />
    {/* タクシー(行灯つき) */}
    {[-6, 0.5, 7].map((x, i) => (
      <group key={x}>
        <Car x={x} z={-6.4} c={["#f2c14e", "#ffffff", "#f2c14e"][i]} lights ry={Math.PI} />
        <Box p={[x, 1.65, -6.4]} s={[0.7, 0.28, 0.4]} c="#fff6c8" e="#ffd37a" ei={1.2} />
      </group>
    ))}
    {/* 乗り場の屋根と標識 */}
    <Box p={[-2, 3.4, -3.2]} s={[14, 0.2, 2.4]} c="#3a4a6a" />
    {[-8, 4].map((x) => <Cyl key={x} p={[x, 1.7, -3.2]} rt={0.08} h={3.4} c="#3a3f4a" />)}
    <Box p={[-8, 3.0, -2.95]} s={[1.6, 0.5, 0.06]} c="#ffd45e" e="#ffd45e" ei={0.7} />
    <Bench x={-3} z={-2.6} w={2.4} />
    <Lamp x={10} z={-3.4} glow={1.0} />
    <Lamp x={-11} z={-3.4} glow={1.0} />
    <Planter x={6} z={-3} />
    <Crowd frame={frame} range={14} guests={[{ x: -9, z: -4.2, dir: 1, speed: 0.01 }, { x: 3, z: -4.0, ry: Math.PI, s: 0.9 }, { x: 9, z: -4.4, dir: -1, speed: 0.012, s: 0.8 }]} />
  </group>
);

// 3) ろうそくの灯るトラットリア(窓際の席)
const Trattoria: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#8a4a3a" floor="#6a4a34" trim="#3a2418" />
    {/* 格子の床タイル */}
    {Array.from({ length: 12 }).map((_, i) => <Box key={i} p={[-12 + i * 2.2, 0.02, -3]} s={[1.1, 0.02, 14]} c="#9a5a3a" />)}
    <Window x={-6} y={4} z={-8.7} w={3.4} h={3.2} c="#1a2448" e={0.6} />
    <Window x={6} y={4} z={-8.7} w={3.4} h={3.2} c="#1a2448" e={0.6} />
    {[-6, 6].map((x) => <Sph key={x} p={[x - 1, 4.8, -8.5]} r={0.08} c="#fff2c2" e="#fff2c2" ei={2} />)}
    {/* ワイン棚 */}
    <Box p={[0, 3.6, -8.6]} s={[5, 3.4, 0.4]} c="#3a2418" />
    {[0, 1, 2].map((r) => Array.from({ length: 7 }).map((_, k) => <Cyl key={r * 10 + k} p={[-2.1 + k * 0.7, 2.6 + r * 1.0, -8.2]} rt={0.14} h={0.5} c={["#3a6a3a", "#6a2a3a"][(k + r) % 2]} rot={[Math.PI / 2, 0, 0]} />))}
    {/* テーブルと赤白クロス */}
    <Table x={-8.8} z={-4.6} cloth="#c83a3a" candle />
    <Table x={8.6} z={-4.4} cloth="#f4ecd8" candle />
    <Table x={0} z={-6.4} cloth="#c83a3a" candle />
    <Pendant x={-5} z={-4} />
    <Pendant x={0} z={-4} />
    <Pendant x={5} z={-4} />
    <Box p={[10, 1.4, -7.6]} s={[0.3, 2.8, 0.3]} c="#3a2418" />
    <Planter x={-11} z={-6.4} c="#4a9a5a" />
    <Crowd frame={frame} guests={[{ x: -2.6, z: -6.4, ry: Math.PI, s: 0.9 }, { x: 2.6, z: -6.4, ry: Math.PI, s: 0.9 }]} />
  </group>
);

// 4) ホテルのラウンジ(ソファとピアノ)
const Lounge: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#d8c8b0" floor="#8a7a68" trim="#6a4a2a" />
    <Box p={[0, 0.03, -3]} s={[16, 0.04, 8]} c="#7a2a3a" />
    {/* 大きな窓と夜景 */}
    <Box p={[0, 4.4, -8.7]} s={[14, 5, 0.1]} c="#0e1436" e="#0e1436" ei={0.5} />
    {Array.from({ length: 14 }).map((_, i) => <Box key={i} p={[-6.5 + i, 2.6 + rnd(i) * 1.4, -8.6]} s={[0.6, 1.0 + rnd(i * 3) * 2.2, 0.04]} c="#2a3260" e={GL} ei={0.35} />)}
    {[-7, 0, 7].map((x) => <Box key={x} p={[x, 4.4, -8.6]} s={[0.15, 5, 0.1]} c="#8a6a3a" />)}
    {/* ソファ2つとローテーブル */}
    {[-6.4, 6.4].map((x) => (
      <group key={x} position={[x, 0, -4.6]}>
        <Box p={[0, 0.4, 0]} s={[3, 0.8, 1.2]} c="#2f6a6a" />
        <Box p={[0, 1.0, -0.5]} s={[3, 0.9, 0.3]} c="#2a5a5a" />
        <Box p={[-1.5, 0.7, 0]} s={[0.3, 0.9, 1.2]} c="#2a5a5a" />
        <Box p={[1.5, 0.7, 0]} s={[0.3, 0.9, 1.2]} c="#2a5a5a" />
      </group>
    ))}
    <Box p={[0, 0.35, -3.6]} s={[2, 0.12, 1.1]} c="#3a2418" />
    {/* グランドピアノ */}
    <group position={[10.5, 0, -6.4]}>
      <Box p={[0, 1.0, 0]} s={[3, 0.3, 1.8]} c="#1c1c22" />
      {[-1.2, 1.2].map((x) => <Cyl key={x} p={[x, 0.45, 0.6]} rt={0.07} h={0.9} c="#1c1c22" />)}
      <Box p={[0, 1.3, -0.6]} s={[3, 0.04, 0.8]} c="#2a2a32" rot={[-0.7, 0, 0]} />
      <Box p={[0, 1.18, 0.95]} s={[2.6, 0.08, 0.3]} c="#f4f4f4" />
    </group>
    <Pendant x={-3} z={-5} c="#d8a84a" />
    <Pendant x={3} z={-5} c="#d8a84a" />
    <Planter x={-12} z={-6.2} s={1.3} />
    <Crowd frame={frame} guests={[{ x: 12.6, z: -5.2, ry: -0.8, s: 0.9 }]} />
  </group>
);

// 5) ゲームセンター(クレーンゲームが並ぶ)
const Arcade: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#241a4a" floor="#2a2a3a" trim="#ff4aa0" />
    {Array.from({ length: 10 }).map((_, i) => <Box key={i} p={[-12 + i * 2.6, 0.02, -3]} s={[1.3, 0.02, 14]} c={i % 2 ? "#3a2a5a" : "#2a2a46"} />)}
    {/* ネオン看板 */}
    <Box p={[0, 6.6, -8.7]} s={[9, 1.1, 0.1]} c="#ff4aa0" e="#ff4aa0" ei={1.1 + Math.sin(frame * 0.2) * 0.3} />
    <Box p={[0, 6.6, -8.6]} s={[8.4, 0.7, 0.05]} c="#ffffff" e="#ffffff" ei={0.5} />
    {Array.from({ length: 8 }).map((_, i) => <Stripe key={i} x={-9 + i * 2.6} y={4.2} z={-8.6} w={0.2} h={2.6} c={["#4ad0ff", "#ffd45e", "#7fe08a", "#ff9ac0"][i % 4]} e={0.9} />)}
    {/* クレーンゲーム機 */}
    {[-8, -4, 4, 8].map((x, i) => (
      <group key={x} position={[x, 0, -6.4]}>
        <Box p={[0, 1.2, 0]} s={[2, 2.4, 1.6]} c={["#e24a5a", "#3b8be0", "#f2c14e", "#7fc87a"][i]} />
        <Box p={[0, 1.6, 0.82]} s={[1.6, 1.4, 0.04]} c="#d7f1ff" e="#9ad0ff" ei={0.6} />
        {[-0.5, 0, 0.5].map((dx, k) => <Sph key={k} p={[dx, 1.1, 0.7]} r={0.22} c={["#ffd45e", "#ff9ac0", "#9ad0ff"][(k + i) % 3]} />)}
        <Box p={[0, 2.5, 0.2]} s={[2.1, 0.3, 1.7]} c="#ffffff" e="#fff2c0" ei={0.9} />
      </group>
    ))}
    <Vending x={11.4} z={-5.6} c="#9a5ad0" />
    <Box p={[-11, 0.9, -5.6]} s={[1.2, 1.8, 1.0]} c="#2a2a30" />
    <Box p={[-11, 1.5, -5.08]} s={[0.9, 0.6, 0.04]} c="#4aa0ff" e="#4aa0ff" ei={1.0} />
    <Crowd frame={frame} guests={[{ x: -2, z: -4.4, ry: Math.PI, s: 0.9 }, { x: 6, z: -4.8, ry: 2.5, s: 0.85 }]} />
  </group>
);

// 6) ボウリング場(レーンとピン)
const Bowling: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#2a2a5a" floor="#d8b078" trim="#e24a5a" />
    {/* レーン */}
    {[-8, -2.5, 3, 8.5].map((x, i) => (
      <group key={x}>
        <Box p={[x, 0.03, -3]} s={[2.4, 0.04, 16]} c="#e8c488" />
        <Box p={[x - 1.35, 0.06, -3]} s={[0.3, 0.08, 16]} c="#3a2a1a" />
        <Box p={[x + 1.35, 0.06, -3]} s={[0.3, 0.08, 16]} c="#3a2a1a" />
        {[0, 1, 2, 3].map((r) => Array.from({ length: r + 1 }).map((_, k) => <Cyl key={r * 10 + k} p={[x - r * 0.18 + k * 0.36, 0.3, -9 + r * 0.3 - 0.5]} rt={0.07} rb={0.1} h={0.6} c="#ffffff" />))}
        <Box p={[x, 0.2, -2]} s={[0.5, 0.4, 0.04]} c={["#e24a5a", "#3b8be0", "#f2c14e", "#7fc87a"][i]} />
      </group>
    ))}
    {/* 上のスコア画面 */}
    {[-8, -2.5, 3, 8.5].map((x, i) => (
      <group key={x}>
        <Box p={[x, 6.0, -8.7]} s={[2.4, 1.2, 0.1]} c="#101830" />
        <Box p={[x, 6.0, -8.63]} s={[2.1, 0.9, 0.04]} c={["#ff9ac0", "#4ad0ff", "#ffd45e", "#7fe08a"][i]} e={["#ff9ac0", "#4ad0ff", "#ffd45e", "#7fe08a"][i]} ei={0.8} />
      </group>
    ))}
    {/* ボールラック */}
    <group position={[-12, 0, -5.4]}>
      <Box p={[0, 0.5, 0]} s={[2, 1, 1]} c="#6a4a2a" />
      {[-0.6, 0, 0.6].map((x, i) => <Sph key={x} p={[x, 1.2, 0]} r={0.28} c={["#e24a5a", "#3b8be0", "#7fc87a"][i]} />)}
    </group>
    <Box p={[11.8, 0.4, -5.6]} s={[0.9, 0.8, 0.9]} c="#e24a5a" />
    <Crowd frame={frame} guests={[{ x: 5.5, z: -4.2, ry: 3.4, s: 0.9 }]} />
  </group>
);

// 7) 夕暮れの桟橋(港)
const Pier: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#3a6a8a" />
    <Sph p={[-6, 3.5, -46]} r={5} c="#ffd8a0" e="#ffb878" ei={1.6} />
    <Cloud x={-20} y={14} z={-40} s={2.4} frame={frame} c="#ffc8b0" />
    <Cloud x={14} y={10} z={-42} s={2.0} frame={frame} c="#ffb8a0" />
    {/* 海のきらめき */}
    {Array.from({ length: 30 }).map((_, i) => <Box key={i} p={[-30 + rnd(i) * 60, 0.03, -10 - rnd(i * 3) * 30]} s={[0.8 + rnd(i * 5), 0.02, 0.1]} c="#ffe0b0" e="#ffd08a" ei={0.8 + Math.sin(frame * 0.1 + i) * 0.4} />)}
    {/* 遠くの船と灯台 */}
    <group position={[14, 0, -26]}>
      <Box p={[0, 0.6, 0]} s={[5, 1.2, 1.6]} c="#e8e4e0" />
      <Box p={[0, 1.6, 0]} s={[2, 1.0, 1.2]} c="#ffffff" />
      <Cyl p={[1, 2.6, 0]} rt={0.2} h={1.2} c="#e24a5a" />
    </group>
    <group position={[-18, 0, -22]}>
      <Cyl p={[0, 2.5, 0]} rt={0.6} rb={0.9} h={5} c="#f4f0ea" />
      <Cyl p={[0, 5.4, 0]} rt={0.7} h={0.6} c="#e24a5a" />
      <Sph p={[0, 5.2, 0]} r={0.4} c="#fff2c2" e="#ffd37a" ei={2.2} />
    </group>
    {/* 桟橋の板と柱 */}
    <Box p={[0, -0.05, -2.8]} s={[60, 0.2, 7]} c="#a07848" />
    {Array.from({ length: 30 }).map((_, i) => <Box key={i} p={[-29 + i * 2, 0.06, -2.8]} s={[0.04, 0.02, 7]} c="#7a5a34" />)}
    {[-10, -4, 2, 8].map((x) => <Cyl key={x} p={[x, 0.6, -6.1]} rt={0.12} h={1.2} c="#5a4228" />)}
    <Box p={[0, 1.15, -6.1]} s={[40, 0.06, 0.06]} c="#e8e4e0" />
    <Box p={[-1, 0.2, -5.6]} s={[0.1, 0.4, 0.1]} c="#444" />
    <Lamp x={-8} z={-5.6} glow={0.8} h={3} />
    <Lamp x={9} z={-5.6} glow={0.8} h={3} />
    {/* かもめ */}
    {[0, 1, 2].map((i) => <Box key={i} p={[-10 + i * 6 + Math.sin(frame * 0.06 + i) * 1.2, 9 + i * 0.8, -20]} s={[0.9, 0.05, 0.25]} c="#ffffff" rot={[0, 0, Math.sin(frame * 0.3 + i) * 0.4]} />)}
    {/* 係留ロープの杭 */}
    <Cyl p={[11, 0.3, -1]} rt={0.18} h={0.6} c="#3a3a3a" />
  </group>
);

// 8) カラオケの廊下(ずらっと並ぶ個室のドア)
const KaraokeHall: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#3a2a5a" floor="#4a3a6a" trim="#ffd45e" />
    {[-10, -5, 0, 5, 10].map((x, i) => (
      <group key={x} position={[x, 0, -8.5]}>
        <Box p={[0, 1.6, 0]} s={[2.2, 3.2, 0.2]} c={["#e24a5a", "#3b8be0", "#f2c14e", "#7fc87a", "#b06ad0"][i]} />
        <Box p={[0, 2.0, 0.12]} s={[0.9, 1.1, 0.04]} c="#bfe0f5" e="#bfe0f5" ei={0.5} />
        <Box p={[0, 3.6, 0.15]} s={[1.2, 0.4, 0.05]} c="#ffffff" e="#ffffff" ei={0.6} />
      </group>
    ))}
    {/* 天井のダウンライト */}
    {Array.from({ length: 9 }).map((_, i) => <Sph key={i} p={[-12 + i * 3, 7.6, -5]} r={0.2} c="#fff2c2" e="#ffd37a" ei={2.4} />)}
    {/* マイクスタンドと歌本ラック */}
    <group position={[-12, 0, -4.6]}>
      <Cyl p={[0, 0.8, 0]} rt={0.03} h={1.6} c="#2a2a2a" />
      <Sph p={[0, 1.7, 0]} r={0.14} c="#8a8a92" />
    </group>
    <Box p={[11.6, 1.0, -5.6]} s={[1.4, 2.0, 0.6]} c="#6a4a2a" />
    {[0, 1, 2, 3].map((r) => <Box key={r} p={[11.6, 0.4 + r * 0.45, -5.28]} s={[1.2, 0.3, 0.04]} c={["#e24a5a", "#3b8be0", "#f2c14e", "#7fc87a"][r]} />)}
    <Vending x={-7.4} z={-6} c="#ff8a5e" />
    <Box p={[0, 0.02, -3]} s={[1.8, 0.03, 14]} c="#7a2a4a" />
    <Planter x={7.6} z={-6.2} />
    <Crowd frame={frame} range={10} guests={[{ x: 3, z: -6.6, dir: -1, speed: 0.01, s: 0.8 }]} />
  </group>
);

// 9) シェアハウスの共用キッチン(昼)
const ShareKitchen: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#f4ecd8" floor="#c8a878" trim="#a88858" />
    <Window x={-7} y={4.2} z={-8.7} w={4} h={3} c="#bfe6ff" e={0.8} />
    <Box p={[-7, 5.6, -8.5]} s={[4.4, 0.4, 0.1]} c="#e24a5a" />
    {/* キッチンカウンター */}
    <Box p={[3, 0.9, -8.2]} s={[10, 1.8, 1.4]} c="#e8e0d0" />
    <Box p={[3, 1.85, -8.2]} s={[10.2, 0.1, 1.5]} c="#6a5a4a" />
    <Box p={[0, 3.8, -8.6]} s={[4, 1.4, 0.6]} c="#d8c8a8" />
    {[0, 3, 6].map((x) => <Box key={x} p={[x, 3, -8.8]} s={[1.6, 0.04, 0.4]} c="#a88858" />)}
    <Cyl p={[1, 2.2, -8.2]} rt={0.35} h={0.5} c="#9a9aa2" />
    {[-1, 2, 4.6].map((x, i) => <Cyl key={x} p={[x, 2.1, -8.1]} rt={0.12} h={0.35} c={["#e24a5a", "#3b8be0", "#f2c14e"][i]} />)}
    {/* 冷蔵庫と炊飯器 */}
    <Box p={[10, 2.0, -8.2]} s={[2, 4, 1.4]} c="#f0f0f4" />
    <Box p={[10, 2.6, -7.48]} s={[0.1, 1.0, 0.04]} c="#9a9aa2" />
    <Box p={[8.4, 2.1, -8.2]} s={[0.8, 0.5, 0.6]} c="#ffffff" />
    {/* ダイニングテーブルと椅子 */}
    <Box p={[-1, 0.85, -4.6]} s={[5, 0.12, 2]} c="#b98a5a" />
    {[-3, 1].map((x) => [-5.4, -3.8].map((z) => <Box key={x + z} p={[x, 0.4, z]} s={[0.12, 0.8, 0.12]} c="#8f5f35" />))}
    <Cyl p={[-1, 1.0, -4.6]} rt={0.18} h={0.2} c="#ffffff" />
    {[-2.6, -1, 0.6].map((x, i) => <Sph key={x} p={[x, 1.05, -4.5]} r={0.13} c={["#e24a5a", "#f2a33a", "#7fc87a"][i]} />)}
    {[-3.2, 1.2].map((x) => <Box key={x} p={[x, 0.55, -3.4]} s={[0.7, 0.1, 0.7]} c="#4a8f6a" />)}
    <Planter x={-11} z={-7} s={1.4} />
    <Box p={[-11, 2.4, -8.5]} s={[1.6, 1.2, 0.05]} c="#ffd8a8" />
  </group>
);

// 10) 観覧車のゴンドラの中(夕景を見下ろす)
const FerrisWheel: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#d89a8a" y={-8} />
    <Sph p={[8, 4, -50]} r={5.5} c="#fff0b0" e="#ffd890" ei={1.7} />
    <Cloud x={-14} y={9} z={-40} s={2.6} frame={frame} c="#ffd8c8" />
    <Cloud x={10} y={14} z={-44} s={2.2} frame={frame} c="#ffc8b8" />
    {/* 眼下の街並み */}
    {Array.from({ length: 22 }).map((_, i) => <Box key={i} p={[-30 + i * 2.8 + rnd(i) * 1.5, -6 + rnd(i * 3) * 2, -24 - rnd(i * 5) * 10]} s={[2 + rnd(i) * 2, 3 + rnd(i * 7) * 5, 2]} c={["#8a7aa8", "#7a6a98", "#9a8ab8"][i % 3]} e={GL} ei={0.2} />)}
    {/* 他のゴンドラ */}
    {[-9, 9].map((x, i) => (
      <group key={x} position={[x, 3 + i * 3, -14]}>
        <Box p={[0, 0, 0]} s={[1.8, 1.4, 1.4]} c={["#e24a5a", "#3b8be0"][i]} />
        <Box p={[0, 0.1, 0.72]} s={[1.4, 0.8, 0.04]} c="#bfe0f5" e="#bfe0f5" ei={0.4} />
        <Cyl p={[0, 1.4, 0]} rt={0.04} h={1.4} c="#444" />
      </group>
    ))}
    {/* 観覧車の骨組み(大きな輪) */}
    <mesh position={[0, 4, -18]}>
      <torusGeometry args={[12, 0.12, 8, 48]} />
      <meshStandardMaterial color="#f4f0ea" />
    </mesh>
    {Array.from({ length: 8 }).map((_, i) => <Box key={i} p={[0, 4, -18]} s={[24, 0.08, 0.08]} c="#f4f0ea" rot={[0, 0, (i * Math.PI) / 8]} />)}
    {/* ゴンドラ内(手前): 窓枠と座席 */}
    <Box p={[0, 6.8, -3]} s={[16, 0.3, 0.3]} c="#d8d4cc" />
    <Box p={[-8, 3, -3]} s={[0.3, 7, 0.3]} c="#d8d4cc" />
    <Box p={[8, 3, -3]} s={[0.3, 7, 0.3]} c="#d8d4cc" />
    <Box p={[0, 0.5, -3.2]} s={[16, 0.9, 0.3]} c="#e24a5a" />
    <Box p={[0, 0.3, -1.6]} s={[7, 0.5, 1.6]} c="#c8423a" />
    <Box p={[0, 0.8, -2.3]} s={[7, 0.8, 0.3]} c="#b83a32" />
  </group>
);

// 11) 夜のコインランドリー(回る洗濯機)
const Laundromat: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#e8f0f4" floor="#c8d0d8" trim="#6a8aa8" />
    <Window x={10} y={4} z={-8.7} w={3} h={3} c="#0e1436" e={0.5} />
    {/* 洗濯機の列(ドラムが回る) */}
    {Array.from({ length: 6 }).map((_, i) => (
      <group key={i} position={[-9 + i * 2.4, 0, -8]}>
        <Box p={[0, 1.4, 0]} s={[2.1, 2.8, 1.4]} c="#f4f6fa" />
        <Cyl p={[0, 1.4, 0.72]} rt={0.7} h={0.1} c="#9ab4cc" rot={[Math.PI / 2, 0, 0]} />
        <Cyl p={[0, 1.4, 0.76]} rt={0.55} h={0.06} c="#bfe0f5" rot={[Math.PI / 2, 0, 0]} />
        <Box p={[Math.sin(frame * 0.2 + i) * 0.2, 1.3 + Math.cos(frame * 0.2 + i) * 0.2, 0.8]} s={[0.25, 0.2, 0.04]} c={["#ff9ac0", "#ffd45e", "#7fd8ff"][i % 3]} />
        <Box p={[0, 2.5, 0.72]} s={[1.6, 0.25, 0.04]} c="#2f6fd0" e="#5fa0ff" ei={0.6} />
      </group>
    ))}
    {/* 折りたたみ台と椅子 */}
    <Box p={[-3, 0.9, -4.4]} s={[4, 0.1, 1.4]} c="#d8d0c4" />
    {[-4.6, -1.4].map((x) => <Box key={x} p={[x, 0.45, -4.4]} s={[0.1, 0.9, 1.2]} c="#8a8a92" />)}
    {[-4, -2.5, -1].map((x, i) => <Box key={x} p={[x, 1.0, -4.4]} s={[0.8, 0.12, 0.6]} c={["#ff9ac0", "#ffd45e", "#7fd8ff"][i]} />)}
    <Box p={[5.5, 0.5, -4.4]} s={[3.2, 0.3, 0.7]} c="#e24a5a" />
    <Box p={[5.5, 0.95, -4.7]} s={[3.2, 0.7, 0.15]} c="#e24a5a" />
    {/* 蛍光灯と時計 */}
    {[-6, 0, 6].map((x) => <Box key={x} p={[x, 7.4, -5]} s={[3, 0.1, 0.3]} c="#ffffff" e="#ffffff" ei={1.3} />)}
    <Cyl p={[3, 5.6, -8.7]} rt={0.6} h={0.1} c="#ffffff" rot={[Math.PI / 2, 0, 0]} />
    <Box p={[3, 5.75, -8.6]} s={[0.06, 0.5, 0.04]} c="#222" />
    <Bin x={-11.4} z={-6} />
    <Vending x={11.6} z={-6.4} c="#4aa0e2" />
  </group>
);

// 12) 夜のベッドルーム(スマホの光)
const BedroomNight: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#3a3a5a" floor="#5a4a44" trim="#2a2a40" />
    <Window x={-8} y={4.4} z={-8.7} w={3.4} h={3.4} c="#0a1030" e={0.5} />
    <Moon x={-8} y={22} />
    <Sph p={[-8.6, 4.8, -8.6]} r={0.5} c="#fff8d8" e="#fff2b0" ei={1.2} />
    {[0, 1, 2, 3, 4].map((i) => <Sph key={i} p={[-9.4 + rnd(i) * 2.4, 3.4 + rnd(i * 3) * 2, -8.6]} r={0.07} c="#fff" e="#fff" ei={1.5} />)}
    {/* ベッドと枕 */}
    <Box p={[5, 0.45, -6.2]} s={[7, 0.9, 3.6]} c="#8a6a5a" />
    <Box p={[5, 1.0, -6.2]} s={[6.6, 0.4, 3.3]} c="#c8b8e8" />
    <Box p={[3, 1.35, -6.2]} s={[1.6, 0.3, 1.0]} c="#ffffff" />
    <Box p={[5, 1.4, -4.8]} s={[4.6, 0.3, 1.6]} c="#9a8ac8" />
    <Box p={[8.6, 2.4, -6.2]} s={[0.4, 4.8, 3.6]} c="#5a4a44" />
    {/* ナイトテーブルとランプ */}
    <Box p={[0.6, 0.5, -7.8]} s={[1.2, 1.0, 1.0]} c="#6a4a34" />
    <Cyl p={[0.6, 1.3, -7.8]} rt={0.05} h={0.6} c="#444" />
    <Cone p={[0.6, 1.8, -7.8]} r={0.45} h={0.5} c="#ffe0a8" seg={14} />
    <Sph p={[0.6, 1.7, -7.8]} r={0.2} c="#fff2c2" e="#ffd37a" ei={2.2} />
    {/* 本棚とぬいぐるみ */}
    <Box p={[-4, 3, -8.5]} s={[3, 4, 0.5]} c="#5a4a3a" />
    {[0, 1, 2].map((r) => Array.from({ length: 5 }).map((_, k) => <Box key={r * 10 + k} p={[-5.1 + k * 0.5, 1.9 + r * 1.2, -8.2]} s={[0.35, 0.8, 0.3]} c={["#e24a5a", "#3b8be0", "#f2c14e", "#7fc87a", "#b06ad0"][(k + r) % 5]} />))}
    <Sph p={[-1.8, 0.4, -5]} r={0.4} c="#f2c8a8" />
    <Sph p={[-1.8, 0.95, -5]} r={0.28} c="#f2c8a8" />
    <Box p={[-8, 0.02, -4]} s={[4, 0.03, 3]} c="#8a6a9a" />
  </group>
);

// 13) 朝のバルコニー(洗濯物と朝日)
const BalconyMorning: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#c8b8a0" />
    {sunnySky(frame)}
    <Skyline z={-34} n={14} seed={9} c="#a8bcd8" h0={6} />
    <Box p={[0, 0.02, -3]} s={[60, 0.04, 6]} c="#b8a890" />
    {Array.from({ length: 20 }).map((_, i) => <Box key={i} p={[-19 + i * 2, 0.05, -3]} s={[0.04, 0.02, 6]} c="#a89878" />)}
    {/* 手すり */}
    <Box p={[0, 1.1, -5.6]} s={[60, 0.08, 0.1]} c="#e8e4e0" />
    {Array.from({ length: 30 }).map((_, i) => <Box key={i} p={[-29 + i * 2, 0.55, -5.6]} s={[0.05, 1.1, 0.05]} c="#e8e4e0" />)}
    {/* 物干し竿と洗濯物 */}
    <Cyl p={[0, 4.4, -4.4]} rt={0.05} h={14} c="#9a9aa2" rot={[0, 0, Math.PI / 2]} />
    {[-5, -3, 3, 5].map((x) => <Cyl key={x} p={[x, 2.2, -4.4]} rt={0.06} h={4.4} c="#9a9aa2" />)}
    {[-6.4, -4.6, -2.4, 2, 4.2, 6.2].map((x, i) => <Box key={x} p={[x + Math.sin(frame * 0.05 + i) * 0.1, 3.6, -4.4]} s={[1.1, 1.5, 0.05]} c={["#ffffff", "#bfe0ff", "#ffd8e0", "#fff2c0", "#d8f0d0", "#ffffff"][i]} />)}
    <Planter x={-9.6} z={-5} s={1.2} c="#ff8aa6" />
    <Planter x={9.6} z={-5} s={1.2} c="#6cbf62" />
    <Box p={[11, 0.4, -4]} s={[1.6, 0.8, 1]} c="#6a8ab8" />
    <Cyl p={[-11, 0.35, -3.4]} rt={0.4} h={0.7} c="#e8e4e0" />
    {/* 遠くの鳥 */}
    {[0, 1].map((i) => <Box key={i} p={[-6 + i * 9 + Math.sin(frame * 0.05 + i) * 1.4, 12 + i, -26]} s={[0.7, 0.04, 0.2]} c="#444" rot={[0, 0, Math.sin(frame * 0.3 + i) * 0.4]} />)}
  </group>
);

// 14) 会社の給湯室(昼休みのコーヒー)
const OfficePantry: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#f0f0e8" floor="#b8b0a4" trim="#8a8a92" />
    {/* 作業台とシンク */}
    <Box p={[-4, 0.9, -8]} s={[8, 1.8, 1.4]} c="#e8e8ec" />
    <Box p={[-4, 1.85, -8]} s={[8.2, 0.1, 1.5]} c="#9a9aa2" />
    <Box p={[-6, 1.95, -8]} s={[1.6, 0.05, 1]} c="#c8ccd4" />
    <Cyl p={[-6, 2.4, -8.4]} rt={0.05} h={0.9} c="#8a8a92" />
    {/* コーヒーメーカーと電子レンジ */}
    <Box p={[-2, 2.5, -8]} s={[1, 1.2, 0.9]} c="#2a2a32" />
    <Box p={[-2, 2.2, -7.5]} s={[0.4, 0.4, 0.04]} c="#7a4a2a" />
    <Box p={[-0.2, 2.35, -8]} s={[1.5, 0.9, 1]} c="#f4f4f4" />
    <Box p={[-0.4, 2.35, -7.48]} s={[0.9, 0.6, 0.04]} c="#2a2a32" e="#ffd37a" ei={0.4} />
    {/* 吊り戸棚 */}
    <Box p={[-4, 5.2, -8.6]} s={[8, 1.6, 0.6]} c="#d8d0c0" />
    {[-6, -4, -2].map((x) => <Box key={x} p={[x, 5.2, -8.28]} s={[1.9, 1.4, 0.04]} c="#e8e0d0" />)}
    {/* 掲示板とカレンダー */}
    <Box p={[7, 4.6, -8.7]} s={[3.2, 2.2, 0.1]} c="#a88858" />
    {[0, 1, 2, 3].map((i) => <Box key={i} p={[5.9 + (i % 2) * 1.8, 4.1 + Math.floor(i / 2) * 1.0, -8.62]} s={[1.4, 0.8, 0.04]} c={["#ffe9a8", "#ffd8e0", "#d8f0d0", "#d8e8ff"][i]} />)}
    {/* 丸テーブルと椅子 */}
    <Table x={5} z={-4.4} c="#e8e0d0" />
    {[3.4, 6.6].map((x) => <Box key={x} p={[x, 0.45, -4.4]} s={[0.7, 0.1, 0.7]} c="#4a8f6a" />)}
    <Box p={[11.2, 1.0, -6.4]} s={[1.2, 2.0, 1.2]} c="#f0f0f4" />
    <Bin x={-9.6} z={-6.4} c="#7a8aa8" />
    <Planter x={9.6} z={-7} />
    <Box p={[0, 7.6, -5]} s={[6, 0.1, 0.4]} c="#ffffff" e="#ffffff" ei={1.2} />
  </group>
);

// 15) 美術館の展示室(絵画と長椅子)
const MuseumHall: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#efe8dc" floor="#c8bca8" trim="#a89878" />
    {Array.from({ length: 8 }).map((_, i) => <Box key={i} p={[-12 + i * 3.4, 0.02, -4]} s={[0.05, 0.02, 12]} c="#b8ac98" />)}
    {/* 額縁の絵(色面の抽象画) */}
    {[-8.5, -2.8, 2.8, 8.5].map((x, i) => (
      <group key={x} position={[x, 4.2, -8.7]}>
        <Box p={[0, 0, 0]} s={[3.6, 2.8, 0.15]} c="#8a6a2a" />
        <Box p={[0, 0, 0.09]} s={[3.2, 2.4, 0.04]} c={["#4a6a9a", "#d8a84a", "#9a4a5a", "#4a8a7a"][i]} />
        <Sph p={[0.5, 0.2, 0.15]} r={0.6} c={["#ffe9a8", "#e24a5a", "#ffe9a8", "#ffd45e"][i]} sc={[1, 1, 0.1]} />
        <Box p={[-0.7, -0.3, 0.14]} s={[1.2, 0.5, 0.03]} c={["#2a3a6a", "#9a6a2a", "#5a2a3a", "#2a5a4a"][i]} />
        <Box p={[0, -1.8, 0]} s={[1.2, 0.3, 0.05]} c="#ffffff" />
        <Box p={[0, 2.0, 0.3]} s={[2.4, 0.08, 0.5]} c="#fff6dc" e="#fff6dc" ei={1.0} />
      </group>
    ))}
    {/* 彫刻の台座 */}
    <group position={[-12, 0, -5.6]}>
      <Box p={[0, 0.6, 0]} s={[1.4, 1.2, 1.4]} c="#f4f0ea" />
      <Sph p={[0, 1.7, 0]} r={0.5} c="#d8d4cc" sc={[1, 1.3, 1]} />
    </group>
    {/* 長椅子とロープ */}
    <Box p={[0, 0.4, -5]} s={[4.4, 0.8, 1.2]} c="#2a2a32" />
    <Box p={[6, 0.4, -5.6]} s={[2.4, 0.8, 1.2]} c="#2a2a32" />
    {[-4.6, -1.4, 1.8].map((x) => <Cyl key={x} p={[x, 0.4, -7]} rt={0.06} h={0.8} c="#b8923a" />)}
    <Box p={[-1.4, 0.75, -7]} s={[6.4, 0.04, 0.04]} c="#a82a3a" />
    <Box p={[11, 1.0, -7]} s={[0.1, 2.0, 0.6]} c="#2a2a32" />
    <Crowd frame={frame} range={10} guests={[{ x: 8.8, z: -6, ry: 3.4, s: 0.95 }, { x: -6, z: -6.4, dir: 1, speed: 0.006, s: 0.9 }]} />
  </group>
);

// 16) ショッピングモールの吹き抜け(エスカレーター)
const MallAtrium: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#f4f0ee" floor="#d8d4d0" trim="#b8b4b0" />
    {/* 2階・3階の手すりと店 */}
    {[3.4, 6.4].map((y, k) => (
      <group key={y}>
        <Box p={[0, y, -7.6]} s={[34, 0.25, 2.4]} c="#e8e4e2" />
        <Box p={[0, y + 0.7, -6.4]} s={[34, 0.07, 0.07]} c="#9ac8e8" />
        <Box p={[0, y + 0.8, -6.4]} s={[34, 0.6, 0.04]} c="#bfe0f5" op={0.5} />
        {[-13, -6.5, 0, 6.5, 13].map((x, i) => <Box key={x} p={[x, y + 1.3, -8.4]} s={[4.6, 1.8, 0.1]} c={["#ffd8e0", "#d8e8ff", "#fff2c0", "#d8f0d0", "#ead8f8"][(i + k) % 5]} e={GL} ei={0.25} />)}
      </group>
    ))}
    {/* 天窓(昼光) */}
    <Box p={[0, 8.1, -5]} s={[24, 0.1, 8]} c="#dff2ff" e="#dff2ff" ei={1.4} />
    {/* エスカレーター */}
    <group position={[-6, 0, -5.4]} rotation={[0, 0, 0.5]}>
      <Box p={[0, 1.6, 0]} s={[7, 0.3, 1.6]} c="#9a9aa2" />
      {Array.from({ length: 10 }).map((_, i) => <Box key={i} p={[-3 + i * 0.66, 1.76, 0]} s={[0.3, 0.04, 1.4]} c="#c8c8d0" />)}
      <Box p={[0, 2.3, 0.8]} s={[7, 0.08, 0.12]} c="#2a2a32" />
    </group>
    {/* 吹き抜けの観葉樹と噴水風の円卓 */}
    <Planter x={5} z={-5.6} s={1.8} c="#4a9a5a" />
    <group position={[9.6, 0, -4.6]}>
      <Cyl p={[0, 0.25, 0]} rt={1.4} h={0.5} c="#9ac8e8" />
      <Cyl p={[0, 0.9, 0]} rt={0.1} h={1.4} c="#c8c8d0" />
      <Sph p={[0, 1.7, 0]} r={0.25} c="#bfe0ff" e="#bfe0ff" ei={0.6} />
    </group>
    <Bench x={-11} z={-3} w={2.4} />
    {[-9, 11].map((x, i) => <Sph key={x} p={[x, 5.4 - Math.sin(frame * 0.04 + i) * 0.1, -4]} r={0.5} c={["#ff9ac0", "#7fd8ff"][i]} />)}
    <Crowd frame={frame} range={14} guests={[{ x: -2, z: -4.8, dir: 1, speed: 0.012 }, { x: 4, z: -6.2, dir: -1, speed: 0.01, s: 0.85 }, { x: 11.6, z: -5.8, ry: 3.4, s: 0.9 }]} />
  </group>
);

// 17) 夕方の坂道(街を見下ろす)
const HillDusk: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#9a8aa8" y={-1} />
    <Sph p={[0, 2, -50]} r={5} c="#ffb878" e="#ff9a5a" ei={1.6} />
    <Cloud x={-16} y={10} z={-40} s={2.6} frame={frame} c="#f8b0a0" />
    <Cloud x={12} y={14} z={-44} s={2.2} frame={frame} c="#e8a0b8" />
    {/* 眼下の街並み(屋根の連なり) */}
    {Array.from({ length: 26 }).map((_, i) => <Bld key={i} x={-32 + i * 2.6 + rnd(i) * 1.2} z={-18 - rnd(i * 3) * 12} w={2.2 + rnd(i) * 1.6} h={2 + rnd(i * 7) * 5} d={2.4} c={["#e8c8a8", "#d8b8a0", "#c8a8a8", "#e0d0b8"][i % 4]} wc="#ffd890" lit={0.5} />)}
    {/* 坂道と石垣 */}
    <Box p={[0, -0.1, -3]} s={[60, 0.3, 5]} c="#8a8290" rot={[0.04, 0, 0]} />
    <Box p={[0, 0.8, -6]} s={[60, 1.8, 0.7]} c="#a89a90" />
    {Array.from({ length: 20 }).map((_, i) => <Box key={i} p={[-28 + i * 3, 0.8, -5.62]} s={[0.04, 1.8, 0.04]} c="#8a7a70" />)}
    <Box p={[0, 1.8, -6]} s={[60, 0.15, 1.0]} c="#c8bab0" />
    {/* 電柱と電線、自動販売機 */}
    <Cyl p={[-8, 3.6, -5]} rt={0.12} h={7.2} c="#6a5a4a" />
    <Box p={[-8, 6.8, -5]} s={[2.4, 0.1, 0.1]} c="#4a4a4a" />
    <Box p={[2, 6.5, -5]} s={[20, 0.03, 0.03]} c="#3a3a3a" rot={[0, 0, 0.02]} />
    <Cyl p={[12, 3.6, -5]} rt={0.12} h={7.2} c="#6a5a4a" />
    <Vending x={9} z={-4.4} c="#3b8be0" />
    <Tree x={-12} z={-4.6} s={1.3} c="#d89a4a" />
    <Sph p={[4.4, 0.4, -2.4]} r={0.22} c="#f2a45a" sc={[1.2, 0.9, 1]} />
    {Array.from({ length: 8 }).map((_, i) => <Box key={i} p={[-9 + rnd(i) * 18, 0.05, -1.8 - rnd(i * 3) * 2]} s={[0.25, 0.02, 0.18]} c={["#d8782a", "#c89a4a"][i % 2]} rot={[0, rnd(i * 5) * 3, 0]} />)}
  </group>
);

// 18) 夕方の路面電車の停留所
const TramStop: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#8a8a92" />
    <Sph p={[-10, 5, -48]} r={4.5} c="#ffe0a0" e="#ffc878" ei={1.5} />
    <Cloud x={-14} y={11} z={-40} s={2.2} frame={frame} c="#ffe0c8" />
    <Cloud x={10} y={15} z={-44} s={2.4} frame={frame} c="#ffd0b8" />
    <Skyline z={-28} n={12} seed={5} c="#b8a8c0" h0={6} />
    {/* 線路と架線 */}
    {[-5.2, -4.2].map((z) => <Box key={z} p={[0, 0.06, z]} s={[60, 0.08, 0.1]} c="#5a5a62" />)}
    {Array.from({ length: 40 }).map((_, i) => <Box key={i} p={[-29 + i * 1.5, 0.03, -4.7]} s={[0.2, 0.04, 1.4]} c="#7a6a5a" />)}
    {[-12, 0, 12].map((x) => <Cyl key={x} p={[x, 3.4, -6.4]} rt={0.1} h={6.8} c="#4a4a52" />)}
    <Box p={[0, 6.6, -6.4]} s={[60, 0.04, 0.04]} c="#2a2a2a" />
    {/* 路面電車 */}
    <group position={[((frame * 0.05) % 6) - 3 + 8, 0, -8.6]}>
      <Box p={[0, 1.4, 0]} s={[9, 2.4, 2.2]} c="#2f8a5a" />
      <Box p={[0, 1.7, 1.12]} s={[8.2, 1.0, 0.05]} c="#bfe0f5" e="#bfe0f5" ei={0.4} />
      <Box p={[0, 0.6, 1.12]} s={[9, 0.2, 0.05]} c="#f4ecd8" />
      <Box p={[0, 2.8, 0]} s={[1.6, 0.3, 1.0]} c="#4a4a52" />
      <Box p={[4.55, 1.2, 0]} s={[0.1, 0.5, 0.4]} c="#fff6c8" e="#fff2a0" ei={1.5} />
    </group>
    {/* ホームと屋根、ベンチ */}
    <Box p={[0, 0.2, -2.6]} s={[26, 0.4, 3.2]} c="#c8c4b8" />
    <Box p={[0, 3.6, -2.6]} s={[10, 0.2, 3]} c="#e24a5a" />
    {[-4.6, 4.6].map((x) => <Cyl key={x} p={[x, 1.9, -1.4]} rt={0.08} h={3.4} c="#4a4a52" />)}
    <Bench x={-1.4} z={-3.2} w={2.6} />
    <Box p={[5.8, 1.6, -3.4]} s={[0.5, 2.6, 0.2]} c="#ffd45e" />
    <Box p={[5.8, 2.4, -3.28]} s={[0.4, 0.6, 0.04]} c="#fff" />
    <Bicycle x={-9} z={-3} c="#3b8be0" />
    <Bin x={9.4} z={-3} />
    <Crowd frame={frame} range={14} guests={[{ x: -6, z: -3.4, ry: 0.6, s: 0.9 }, { x: 8, z: -2.2, ry: 3.4, s: 0.85 }]} />
  </group>
);

// ---------- 登録 ----------
export const P4_PLACES = ["footbridge_night", "taxi_stand", "trattoria", "lounge", "arcade", "bowling", "pier", "karaoke_hall", "share_kitchen", "ferris_wheel", "laundromat", "bedroom_night", "balcony_morning", "office_pantry", "museum_hall", "mall_atrium", "hill_dusk", "tram_stop"] as const;
export type P4Place = (typeof P4_PLACES)[number];

type Look = { bg: string; fog: string; amb: number; ambColor: string; dir: number; dirColor: string; dirPos: V3 };
const NIGHT = (bg: string, amb = 0.95): Look => ({ bg, fog: bg, amb, ambColor: "#b0b8ff", dir: 1.1, dirColor: "#dfe4ff", dirPos: [0, 8, 12] });
const INDOOR = (bg: string, ambColor: string, dirColor: string): Look => ({ bg, fog: bg, amb: 1.0, ambColor, dir: 1.0, dirColor, dirPos: [0, 7, 11] });
const DUSK = (bg: string, fog: string): Look => ({ bg, fog, amb: 0.95, ambColor: "#ffd9c0", dir: 1.2, dirColor: "#ffb888", dirPos: [8, 7, 10] });
export const P4_LOOK: Record<P4Place, Look> = {
  footbridge_night: NIGHT("#0b1230"),
  taxi_stand: NIGHT("#10163a"),
  trattoria: INDOOR("#2a1410", "#ffd0a0", "#ffc890"),
  lounge: INDOOR("#2a2236", "#ffe0c0", "#fff0d8"),
  arcade: INDOOR("#120a2a", "#d0b8ff", "#ffc0e0"),
  bowling: INDOOR("#14143a", "#e0d8ff", "#fff0e0"),
  pier: DUSK("#f6a878", "#f8bc98"),
  karaoke_hall: INDOOR("#1a1230", "#ffc8e8", "#ffe0c0"),
  share_kitchen: INDOOR("#f6eed8", "#ffffff", "#fff6e0"),
  ferris_wheel: DUSK("#f4a08a", "#f8b8a0"),
  laundromat: INDOOR("#dfe8ee", "#ffffff", "#ffffff"),
  bedroom_night: INDOOR("#14143a", "#c0b8ff", "#d8d0ff"),
  balcony_morning: { bg: "#bfe6fa", fog: "#dcf0fa", amb: 1.0, ambColor: "#ffffff", dir: 1.4, dirColor: "#fff6e0", dirPos: [-6, 12, 10] },
  office_pantry: INDOOR("#f0f0e8", "#ffffff", "#ffffff"),
  museum_hall: INDOOR("#efe8dc", "#fff6e8", "#fff6e8"),
  mall_atrium: INDOOR("#eaf0f6", "#ffffff", "#ffffff"),
  hill_dusk: DUSK("#f2a090", "#f6b8a8"),
  tram_stop: DUSK("#f8c8a0", "#fad8b8"),
};
export const Backdrop4: React.FC<{ place: P4Place; frame: number }> = ({ place, frame }) => {
  switch (place) {
    case "footbridge_night": return <FootbridgeNight frame={frame} />;
    case "taxi_stand": return <TaxiStand frame={frame} />;
    case "trattoria": return <Trattoria frame={frame} />;
    case "lounge": return <Lounge frame={frame} />;
    case "arcade": return <Arcade frame={frame} />;
    case "bowling": return <Bowling frame={frame} />;
    case "pier": return <Pier frame={frame} />;
    case "karaoke_hall": return <KaraokeHall frame={frame} />;
    case "share_kitchen": return <ShareKitchen frame={frame} />;
    case "ferris_wheel": return <FerrisWheel frame={frame} />;
    case "laundromat": return <Laundromat frame={frame} />;
    case "bedroom_night": return <BedroomNight frame={frame} />;
    case "balcony_morning": return <BalconyMorning frame={frame} />;
    case "office_pantry": return <OfficePantry frame={frame} />;
    case "museum_hall": return <MuseumHall frame={frame} />;
    case "mall_atrium": return <MallAtrium frame={frame} />;
    case "hill_dusk": return <HillDusk frame={frame} />;
    case "tram_stop": return <TramStop frame={frame} />;
  }
};
