// 20261207_001「会う回数と好意(毎朝会う人が気になる)」用の場所セット(18か所・すべて別の場所)。
// 各場所に: 空/遠景・中景・手前の小道具・人の気配 を入れる(カットごとに見える物を具体的に決めてある)。
import React from "react";
import { Box, Cyl, Sph, Cone, Ground, Tree, Hedge, Bench, Vending, Bin, Lamp, Kiosk, Bunting, Fence, Cloud, Crowd, sunnySky, farHills } from "./Places2";
import { Bld, Skyline, Stars, Moon, Lantern, Planter, Bicycle, Car, rnd } from "./Places3";

type V3 = [number, number, number];
const GL = "#ffe9a8";

const Room: React.FC<{ wall: string; floor: string; trim?: string; z?: number }> = ({ wall, floor, trim = "#8a6a4a", z = -9 }) => (
  <group>
    <Ground c={floor} />
    <Box p={[0, 4, z]} s={[40, 8, 0.4]} c={wall} />
    <Box p={[0, 0.15, z + 0.3]} s={[40, 0.3, 0.2]} c={trim} />
    <Box p={[0, 8.05, z + 2]} s={[40, 0.2, 6]} c={trim} />
  </group>
);
const Win: React.FC<{ x: number; y: number; z: number; w: number; h: number; c?: string; e?: number; fr?: string }> = ({ x, y, z, w, h, c = "#bfe0f5", e = 0.4, fr = "#5a4a3a" }) => (
  <group>
    <Box p={[x, y, z]} s={[w + 0.24, h + 0.24, 0.08]} c={fr} />
    <Box p={[x, y, z + 0.03]} s={[w, h, 0.05]} c={c} e={c} ei={e} />
    <Box p={[x, y, z + 0.07]} s={[0.06, h, 0.03]} c={fr} />
    <Box p={[x, y, z + 0.07]} s={[w, 0.06, 0.03]} c={fr} />
  </group>
);
const Pend: React.FC<{ x: number; y?: number; z: number; c?: string }> = ({ x, y = 4.6, z, c = "#e2a23a" }) => (
  <group>
    <Cyl p={[x, y + 1.6, z]} rt={0.01} h={3.2} c="#444" seg={4} />
    <Cone p={[x, y, z]} r={0.5} h={0.4} c={c} />
    <Sph p={[x, y - 0.15, z]} r={0.18} c="#fff2c2" e="#ffd37a" ei={2.4} />
  </group>
);
const Clock: React.FC<{ x: number; y: number; z: number; r?: number; h?: number; m?: number }> = ({ x, y, z, r = 0.5, h = 8, m = 30 }) => (
  <group position={[x, y, z]}>
    <Cyl p={[0, 0, 0]} rt={r} h={0.08} c="#ffffff" rot={[Math.PI / 2, 0, 0]} />
    <Cyl p={[0, 0, -0.02]} rt={r + 0.05} h={0.06} c="#333" rot={[Math.PI / 2, 0, 0]} />
    <Box p={[0, 0, 0.06]} s={[0.04, r * 0.8, 0.02]} c="#222" rot={[0, 0, -(m / 60) * Math.PI * 2]} />
    <Box p={[r * 0.17, r * 0.1, 0.06]} s={[0.05, r * 0.55, 0.02]} c="#222" rot={[0, 0, -((h % 12) / 12) * Math.PI * 2]} />
  </group>
);
const Shelf: React.FC<{ x: number; z: number; w: number; rows: number; seed?: number; pal?: string[]; frame?: string }> = ({ x, z, w, rows, seed = 0, pal = ["#c8504a", "#3a6ab8", "#e8b84a", "#4a9a6a", "#8a5ab8", "#e8e0d0"], frame = "#6a4a2a" }) => (
  <group position={[x, 0, z]}>
    <Box p={[0, rows * 0.55, 0]} s={[w, rows * 1.1 + 0.2, 0.5]} c={frame} />
    {Array.from({ length: rows }).map((_, r) =>
      Array.from({ length: Math.floor(w / 0.22) }).map((__, k) => (
        <Box key={r * 100 + k} p={[-w / 2 + 0.2 + k * 0.22, 0.58 + r * 1.1 + 0.0, 0.28]} s={[0.17, 0.62 + rnd(k + r * 9 + seed) * 0.3, 0.2]} c={pal[(k + r * 2 + seed) % pal.length]} />
      ))
    )}
  </group>
);
const Steam: React.FC<{ x: number; y: number; z: number; frame: number; n?: number; c?: string }> = ({ x, y, z, frame, n = 4, c = "#f4f6fa" }) => (
  <group>
    {Array.from({ length: n }).map((_, i) => {
      const u = ((frame * 0.012 + i / n) % 1);
      return <Sph key={i} p={[x + Math.sin(u * 6 + i) * 0.12, y + u * 1.1, z]} r={0.1 + u * 0.14} c={c} e={c} ei={0.3} />;
    })}
  </group>
);

// 1) 朝のオフィスのエレベーターホール
const ElevatorHall: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#ece8e0" floor="#c4c0b8" trim="#8a8a92" />
    {Array.from({ length: 10 }).map((_, i) => <Box key={i} p={[-18 + i * 4, 0.02, -3]} s={[0.04, 0.02, 14]} c="#aeaaa2" />)}
    {[-5.2, 0, 5.2].map((x, i) => (
      <group key={x}>
        <Box p={[x, 2.5, -8.7]} s={[3.4, 5.0, 0.2]} c="#6a6e78" />
        <Box p={[x - 0.78, 2.4, -8.58]} s={[1.5, 4.6, 0.05]} c="#c4c8d2" />
        <Box p={[x + 0.78, 2.4, -8.58]} s={[1.5, 4.6, 0.05]} c="#b8bcc8" />
        <Box p={[x, 5.45, -8.58]} s={[1.4, 0.4, 0.06]} c="#1a1a1a" e="#ff7a2a" ei={0.9 + (i === 1 ? Math.sin(frame * 0.2) * 0.4 : 0)} />
        <Box p={[x + 2.2, 2.3, -8.55]} s={[0.22, 0.5, 0.05]} c="#333" />
        <Sph p={[x + 2.2, 2.4, -8.5]} r={0.05} c={i === 1 ? "#ffcf4a" : "#e8e8e8"} e={i === 1 ? "#ffcf4a" : "#000"} ei={i === 1 ? 1.6 : 0} />
      </group>
    ))}
    {/* 壁の大きな窓(朝の街) */}
    <Win x={-12.5} y={4} z={-8.7} w={4} h={4.4} c="#cfe8fa" e={0.7} fr="#8a8a92" />
    {[0, 1, 2, 3].map((i) => <Box key={i} p={[-14 + i * 1.0, 2.7 + (i % 2) * 0.3, -8.55]} s={[0.7, 1.4 + (i % 3) * 0.6, 0.04]} c="#8aa0c8" />)}
    <Clock x={9.5} y={5.6} z={-8.5} r={0.6} h={8} m={32} />
    <Box p={[9.5, 3.4, -8.6]} s={[2.4, 1.6, 0.06]} c="#f6f0e0" />
    {[0, 1, 2].map((i) => <Box key={i} p={[9.5, 3.9 - i * 0.4, -8.55]} s={[1.8 - i * 0.3, 0.08, 0.02]} c="#6a7a9a" />)}
    {/* 天井の照明帯と観葉植物 */}
    {[-8, -2, 4, 10].map((x) => <Box key={x} p={[x, 7.7, -4]} s={[3, 0.1, 0.5]} c="#ffffff" e="#fff6e0" ei={1.2} />)}
    <Planter x={-9} z={-6.2} s={1.8} />
    <Planter x={8.6} z={-6.4} s={1.6} c="#4a9a5a" />
    <Box p={[-1.6, 0.3, -7.2]} s={[2.6, 0.6, 0.9]} c="#8a8a92" />
    <Cyl p={[-2.2, 0.8, -7.2]} rt={0.1} h={0.4} c="#ffffff" />
    <Crowd frame={frame} guests={[{ x: -3, z: -5.8, ry: Math.PI, s: 0.95 }, { x: 3.6, z: -5.2, ry: Math.PI, s: 0.9 }, { x: 11, z: -4.4, ry: -Math.PI / 2 + 0.3, s: 0.9 }]} />
  </group>
);

// 2) 朝の街角のコーヒースタンド
const CoffeeCart: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#cbc6ba" />
    {Array.from({ length: 14 }).map((_, i) => <Box key={i} p={[-26 + i * 4, 0.02, -2.6]} s={[0.05, 0.02, 12]} c="#b8b2a4" />)}
    {sunnySky(frame)}
    <Bld x={-14} z={-14} w={11} h={10} d={3} c="#e8d4c0" wc="#bfe0ff" roof="#8a5a3a" />
    <Bld x={-1} z={-15} w={9} h={13} d={3} c="#d4dcec" wc="#bfe0ff" />
    <Bld x={11} z={-14} w={12} h={9} d={3} c="#f0e0c0" wc="#bfe0ff" roof="#8a6a4a" />
    {/* コーヒースタンド */}
    <Kiosk x={-2.6} z={-4.4} c1="#7a4a2a" c2="#f4ecd8" w={3.4} />
    <Box p={[-2.6, 2.9, -3.95]} s={[2.4, 0.5, 0.05]} c="#2a2a2a" />
    <Box p={[-2.6, 2.9, -3.9]} s={[2.0, 0.3, 0.03]} c="#ffd45e" e="#ffd45e" ei={0.5} />
    <Cyl p={[-3.4, 1.35, -3.95]} rt={0.1} h={0.28} c="#ffffff" />
    <Cyl p={[-1.9, 1.35, -3.95]} rt={0.1} h={0.28} c="#ffffff" />
    <Steam x={-3.4} y={1.55} z={-3.95} frame={frame} n={3} />
    {/* 黒板メニューと自転車 */}
    <Box p={[1.4, 0.8, -3.6]} s={[0.9, 1.4, 0.06]} c="#2a3a2a" rot={[-0.12, 0, 0]} />
    {[0, 1, 2].map((i) => <Box key={i} p={[1.4, 1.2 - i * 0.3, -3.55]} s={[0.6 - i * 0.1, 0.05, 0.02]} c="#f4f4f4" />)}
    <Bicycle x={6.2} z={-4.2} c="#3b8be0" basket />
    <Bicycle x={7.6} z={-4.4} c="#e24a5a" ry={0.3} />
    <Lamp x={4} z={-3.4} glow={0.2} />
    <Tree x={-9.5} z={-5} s={1.2} />
    <Bin x={10} z={-3.4} />
    <Crowd frame={frame} guests={[{ x: -8, z: -3.2, dir: 1, speed: 0.012, s: 0.9 }, { x: 6, z: -3.0, dir: -1, speed: 0.014, s: 0.85 }, { x: -0.5, z: -3.4, ry: Math.PI, s: 0.9 }]} />
  </group>
);

// 3) 静かな図書館(本棚と読書灯)
const Library: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#d8c8a8" floor="#9a7a52" trim="#5a3a22" />
    {Array.from({ length: 14 }).map((_, i) => <Box key={i} p={[-16 + i * 2.4, 0.02, -3]} s={[0.05, 0.02, 14]} c="#876a46" />)}
    <Shelf x={-9.5} z={-8.4} w={5.2} rows={3} seed={1} />
    <Shelf x={-3.2} z={-8.4} w={5.2} rows={3} seed={4} />
    <Shelf x={9.5} z={-8.4} w={5.2} rows={3} seed={7} />
    {/* アーチ窓 */}
    <Win x={3.4} y={4.2} z={-8.7} w={3.2} h={4.4} c="#d8ecfa" e={0.7} fr="#5a3a22" />
    <Sph p={[3.4, 6.5, -8.6]} r={1.7} c="#d8ecfa" e="#d8ecfa" ei={0.5} sc={[1, 0.6, 0.1]} />
    {/* 読書机と緑のランプ */}
    {[-7, 0, 7].map((x, i) => (
      <group key={x}>
        <Box p={[x, 0.85, -4.6]} s={[3.0, 0.12, 1.4]} c="#7a5230" />
        {[-1.3, 1.3].map((dx) => <Box key={dx} p={[x + dx, 0.4, -4.6]} s={[0.12, 0.8, 1.2]} c="#5a3a22" />)}
        <Cyl p={[x - 0.8, 1.0, -4.6]} rt={0.02} h={0.5} c="#c8a040" />
        <Cone p={[x - 0.8, 1.35, -4.6]} r={0.28} h={0.22} c="#2f7a4a" />
        <Sph p={[x - 0.8, 1.22, -4.6]} r={0.07} c="#fff2c2" e="#ffd37a" ei={2.2} />
        {[0, 1, 2].map((k) => <Box key={k} p={[x + 0.2 + k * 0.3, 0.96 + k * 0.07, -4.5]} s={[0.4, 0.07, 0.3]} c={["#c8504a", "#3a6ab8", "#e8b84a"][(k + i) % 3]} />)}
      </group>
    ))}
    {/* 移動はしごと地球儀 */}
    <Box p={[-12.4, 2.2, -7.6]} s={[0.1, 4.4, 0.1]} c="#8a6a4a" rot={[0, 0, -0.12]} />
    <Box p={[-12.0, 2.2, -7.6]} s={[0.1, 4.4, 0.1]} c="#8a6a4a" rot={[0, 0, -0.12]} />
    {[0.8, 1.6, 2.4, 3.2].map((y) => <Box key={y} p={[-12.2 + y * 0.03, y, -7.6]} s={[0.5, 0.05, 0.14]} c="#8a6a4a" />)}
    <Cyl p={[12.6, 0.6, -5.6]} rt={0.18} h={1.2} c="#6a4a2a" />
    <Sph p={[12.6, 1.5, -5.6]} r={0.5} c="#4a8ac8" />
    <Pend x={-3.5} z={-3} c="#2f7a4a" />
    <Pend x={3.5} z={-3} c="#2f7a4a" />
    <Crowd frame={frame} guests={[{ x: -7.8, z: -3.4, ry: Math.PI, s: 0.9 }, { x: 5, z: -6.8, ry: Math.PI, s: 0.9 }]} />
  </group>
);

// 4) ジムのトレッドミル(鏡張り)
const Gym: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#3a3f4a" floor="#26262c" trim="#ffd45e" />
    <Box p={[2, 4, -8.6]} s={[20, 5.4, 0.1]} c="#a8c8e0" e="#a8c8e0" ei={0.35} />
    {Array.from({ length: 9 }).map((_, i) => <Box key={i} p={[-7.5 + i * 2.5, 4, -8.52]} s={[0.05, 5.4, 0.02]} c="#6a7a8a" />)}
    <Box p={[-13, 5.6, -8.6]} s={[0.5, 4, 0.1]} c="#ff5a4a" e="#ff5a4a" ei={0.8} />
    <Box p={[-13, 3.4, -8.6]} s={[5, 0.3, 0.1]} c="#ffd45e" e="#ffd45e" ei={0.6} />
    {/* トレッドミル */}
    {[-5.6, -1.2, 3.2].map((x, i) => (
      <group key={x} position={[x, 0, -5.6]}>
        <Box p={[0, 0.35, 0]} s={[1.2, 0.5, 2.6]} c="#2a2a30" />
        <Box p={[0, 0.62, 0]} s={[0.9, 0.04, 2.3]} c="#111" />
        <Box p={[0.55, 1.2, -1.0]} s={[0.08, 1.7, 0.08]} c="#888" />
        <Box p={[-0.55, 1.2, -1.0]} s={[0.08, 1.7, 0.08]} c="#888" />
        <Box p={[0, 2.0, -1.05]} s={[1.2, 0.5, 0.2]} c="#1a1a22" />
        <Box p={[0, 2.0, -0.94]} s={[0.9, 0.3, 0.02]} c="#3ae0a0" e="#3ae0a0" ei={0.9 + 0.3 * Math.sin(frame * 0.2 + i)} />
      </group>
    ))}
    {/* ダンベルラックとケトルベル */}
    <Box p={[9.6, 0.5, -6.6]} s={[4, 0.12, 0.9]} c="#444" />
    <Box p={[9.6, 1.2, -6.6]} s={[4, 0.12, 0.9]} c="#444" />
    {Array.from({ length: 8 }).map((_, k) => (
      <group key={k}>
        <Cyl p={[7.9 + k * 0.5, 0.7, -6.6]} rt={0.12} h={0.34} c={["#e24a5a", "#3b8be0", "#e8b84a", "#6cc08b"][k % 4]} rot={[0, 0, Math.PI / 2]} />
        <Cyl p={[7.9 + k * 0.5, 1.4, -6.6]} rt={0.12} h={0.34} c="#555" rot={[0, 0, Math.PI / 2]} />
      </group>
    ))}
    {[0, 1, 2].map((i) => <Sph key={i} p={[6.2 + i * 0.55, 0.28, -3.8]} r={0.26} c={["#e24a5a", "#3b8be0", "#222"][i]} />)}
    <Box p={[-9, 0.25, -4]} s={[2.2, 0.5, 0.8]} c="#3b4a6a" />
    <Clock x={-8.8} y={6.4} z={-8.5} r={0.5} h={6} m={45} />
    <Crowd frame={frame} guests={[{ x: -1.2, z: -5.6, ry: Math.PI, s: 0.9, shirt: "#5ec7d6" }, { x: 8.5, z: -4.6, ry: Math.PI - 0.5, s: 0.9 }]} />
  </group>
);

// 5) 夜のリビング(ソファでスマホ・ノートPC)
const SofaNight: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#4a3a5a" floor="#6a5040" trim="#2a2030" />
    <Box p={[0, 0.03, -3.2]} s={[14, 0.05, 7]} c="#8a6a8a" />
    <Win x={-6} y={4.2} z={-8.7} w={5.2} h={4.2} c="#0e1436" e={0.55} fr="#2a2030" />
    {Array.from({ length: 10 }).map((_, i) => <Box key={i} p={[-8.3 + i * 0.5, 2.7 + rnd(i) * 0.5, -8.55]} s={[0.35, 0.7 + rnd(i * 3) * 1.4, 0.03]} c="#2a3260" e={GL} ei={0.4} />)}
    <Sph p={[-4.4, 5.6, -8.5]} r={0.35} c="#fff8d8" e="#fff2b0" ei={1.3} />
    {/* ソファ・ローテーブル・ノートPC */}
    <Box p={[2.8, 0.45, -6.2]} s={[5.4, 0.7, 1.7]} c="#6a7a9a" />
    <Box p={[2.8, 1.1, -6.95]} s={[5.4, 1.0, 0.4]} c="#5a6a8a" />
    {[-1, 1].map((s) => <Box key={s} p={[2.8 + s * 2.8, 0.8, -6.3]} s={[0.4, 0.9, 1.7]} c="#5a6a8a" />)}
    {[0, 1].map((i) => <Box key={i} p={[1.6 + i * 2.4, 0.95, -6.5]} s={[0.9, 0.7, 0.3]} c={["#e8a8c0", "#f4e0a8"][i]} rot={[0.2, 0, 0.1]} />)}
    <Box p={[2.8, 0.38, -4.2]} s={[2.4, 0.08, 1.1]} c="#7a5a3a" />
    {[-1, 1].map((s) => <Box key={s} p={[2.8 + s * 1.05, 0.17, -4.2]} s={[0.1, 0.34, 0.9]} c="#5a3a22" />)}
    <Box p={[2.5, 0.46, -4.2]} s={[0.8, 0.04, 0.55]} c="#c8c8d0" />
    <Box p={[2.5, 0.78, -4.5]} s={[0.8, 0.6, 0.04]} c="#9ad0ff" e="#9ad0ff" ei={0.9 + 0.2 * Math.sin(frame * 0.15)} rot={[-0.25, 0, 0]} />
    <Cyl p={[3.5, 0.5, -4.1]} rt={0.1} h={0.18} c="#ffffff" />
    <Steam x={3.5} y={0.62} z={-4.1} frame={frame} n={3} />
    {/* フロアランプ・本棚・観葉植物 */}
    <Lamp x={7.4} z={-6.4} glow={0.9} h={3.2} />
    <Shelf x={-11} z={-8.2} w={3.6} rows={3} seed={5} frame="#3a2a22" />
    <Planter x={-8.6} z={-6.6} s={1.7} />
    <Box p={[10.5, 3.6, -8.55]} s={[1.8, 2.4, 0.05]} c="#e8c8a0" />
    <Box p={[10.5, 3.6, -8.5]} s={[1.5, 2.0, 0.03]} c="#6a9ac0" />
  </group>
);

// 6) スーパーの通路(棚・かご・青果)
const Supermarket: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#f4f0e0" floor="#d8d4c8" trim="#c8504a" />
    {Array.from({ length: 12 }).map((_, i) => <Box key={i} p={[-17 + i * 3.1, 0.02, -3]} s={[0.04, 0.02, 14]} c="#c4c0b2" />)}
    {[-9, -2.5, 4, 10.5].map((x, i) => (
      <group key={x}>
        <Shelf x={x} z={-7.6} w={5} rows={3} seed={i * 3} pal={["#e24a5a", "#ffd45e", "#3b8be0", "#6cc08b", "#ff9a5e", "#ffffff"]} frame="#9aa0ac" />
        <Box p={[x, 4.4, -7.3]} s={[2.0, 0.7, 0.06]} c={["#ffd45e", "#7fd8ff", "#ff9ac0", "#9ae08a"][i]} />
        <Box p={[x, 4.4, -7.26]} s={[1.5, 0.12, 0.02]} c="#333" />
      </group>
    ))}
    {/* 青果コーナー */}
    {[-1, 1].map((s) => (
      <group key={s}>
        <Box p={[s * 11.5, 0.45, -4.2]} s={[3, 0.9, 1.3]} c="#9a6a45" />
        {Array.from({ length: 12 }).map((_, k) => <Sph key={k} p={[s * 11.5 - 1.2 + (k % 6) * 0.48, 1.0, -4.5 + Math.floor(k / 6) * 0.55]} r={0.22} c={s > 0 ? ["#e24a3a", "#ff9a3a", "#8fd46a"][k % 3] : ["#ffd45e", "#e24a3a", "#9a5ab8"][k % 3]} />)}
      </group>
    ))}
    {/* かごカートと天井ライト */}
    {[-5.2, 6.8].map((x) => (
      <group key={x} position={[x, 0, -4]}>
        <Box p={[0, 0.9, 0]} s={[1.1, 0.5, 0.7]} c="#3b8be0" />
        <Box p={[-0.6, 1.3, 0]} s={[0.08, 0.5, 0.7]} c="#888" />
        {[-0.4, 0.4].map((dx) => <Cyl key={dx} p={[dx, 0.2, 0]} rt={0.1} h={0.08} c="#222" rot={[Math.PI / 2, 0, 0]} />)}
        <Box p={[0, 0.55, 0]} s={[0.1, 0.7, 0.5]} c="#888" />
      </group>
    ))}
    {[-8, -2, 4, 10].map((x) => <Box key={x} p={[x, 7.7, -4.5]} s={[3.4, 0.1, 0.5]} c="#ffffff" e="#ffffff" ei={1.3} />)}
    <Box p={[0, 6.4, -8.6]} s={[7, 0.9, 0.08]} c="#c8504a" />
    <Box p={[0, 6.4, -8.55]} s={[5.6, 0.2, 0.02]} c="#ffffff" />
    <Crowd frame={frame} guests={[{ x: -3.6, z: -4.6, ry: Math.PI, s: 0.9, shirt: "#8fd46a" }, { x: 8.8, z: -3.6, dir: -1, speed: 0.008, s: 0.9 }]} />
  </group>
);

// 7) 屋内プール(レーンロープ・監視台)
const PoolSide: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#dce8ea" />
    <Box p={[0, 4, -12]} s={[44, 8, 0.4]} c="#e8f0f2" />
    {Array.from({ length: 6 }).map((_, i) => <Win key={i} x={-14 + i * 5.6} y={5.2} z={-11.7} w={3.6} h={3.2} c="#c4e6fa" e={0.8} fr="#8a9aa8" />)}
    <Box p={[0, 0.02, -5.6]} s={[40, 0.04, 7]} c="#2fb8d8" e="#2fb8d8" ei={0.35} />
    <Box p={[0, 0.08, -2.4]} s={[40, 0.14, 0.5]} c="#bcd0d8" />
    {Array.from({ length: 12 }).map((_, i) => <Box key={i} p={[-20 + ((i * 3.7 + frame * 0.03) % 40), 0.07, -4.5 - (i % 4) * 0.9]} s={[1.4, 0.02, 0.1]} c="#ffffff" e="#ffffff" ei={0.4} />)}
    {[-5.6, -4.2, -2.8].map((z, k) => (
      <group key={z}>
        <Box p={[0, 0.2, z]} s={[40, 0.03, 0.03]} c="#444" />
        {Array.from({ length: 30 }).map((_, i) => <Sph key={i} p={[-20 + i * 1.35, 0.2, z]} r={0.1} c={i % 2 ? "#e24a5a" : "#ffffff"} />)}
      </group>
    ))}
    {[-11, -4, 3, 10].map((x, i) => (
      <group key={x}>
        <Box p={[x, 0.3, -8.9]} s={[1.6, 0.6, 1.2]} c="#e8e8f0" />
        <Box p={[x, 0.65, -8.9]} s={[1.6, 0.08, 1.2]} c="#2a6ac8" rot={[0.12, 0, 0]} />
        <Box p={[x, 1.1, -9.0]} s={[0.12, 0.9, 0.12]} c="#555" />
      </group>
    ))}
    {/* 監視台 */}
    <Box p={[12.5, 0.15, -2.8]} s={[1.4, 0.3, 1.4]} c="#e8e8f0" />
    {[-0.55, 0.55].map((dx) => <Box key={dx} p={[12.5 + dx, 1.4, -3.3]} s={[0.1, 2.4, 0.1]} c="#e24a5a" />)}
    <Box p={[12.5, 2.4, -3.0]} s={[1.5, 0.12, 1.2]} c="#e24a5a" />
    <Box p={[12.5, 3.0, -3.55]} s={[1.5, 1.0, 0.08]} c="#ffd45e" />
    {[-14, -8].map((x, i) => (
      <group key={x}>
        <Box p={[x, 0.5, -1.2]} s={[1.0, 0.1, 2.0]} c={["#ffd45e", "#ff9ac0"][i]} rot={[0.5, 0, 0]} />
        <Box p={[x, 0.2, -0.4]} s={[1.0, 0.4, 0.1]} c="#e8e8f0" />
      </group>
    ))}
    <Box p={[-16, 3.6, -11.7]} s={[3.2, 1.3, 0.06]} c="#2a6ac8" />
    <Box p={[-16, 3.6, -11.65]} s={[2.6, 0.2, 0.02]} c="#ffffff" />
    <Crowd frame={frame} guests={[{ x: 12.5, z: -3.0, ry: Math.PI, s: 0.9, shirt: "#e24a5a" }, { x: 5, z: -2.2, dir: 1, speed: 0.008, s: 0.85, shirt: "#5ec7d6" }]} />
  </group>
);

// 8) ラーメン屋のカウンター(のれん・湯気)
const RamenCounter: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#5a3a2a" floor="#3a2a22" trim="#2a1a12" />
    <Box p={[0, 1.2, -5.4]} s={[18, 1.4, 1.4]} c="#a8723f" />
    <Box p={[0, 1.95, -5.4]} s={[18.2, 0.12, 1.5]} c="#7a4a2a" />
    {[-7, -3.5, 0, 3.5, 7].map((x) => <Cyl key={x} p={[x, 0.55, -3.9]} rt={0.38} h={0.18} c="#c8504a" />)}
    {[-7, -3.5, 0, 3.5, 7].map((x) => <Cyl key={"l" + x} p={[x, 0.26, -3.9]} rt={0.06} h={0.5} c="#444" />)}
    {[-8.5, -5, -1.5, 2, 5.5, 9].map((x, i) => (
      <group key={x}>
        <Cyl p={[x, 2.1, -5.2]} rt={0.3} rb={0.2} h={0.22} c="#ffffff" />
        <Cyl p={[x, 2.2, -5.2]} rt={0.26} h={0.04} c="#e8b84a" />
        <Sph p={[x, 2.25, -5.2]} r={0.12} c="#8a4a2a" sc={[1.6, 0.5, 1.6]} />
        <Steam x={x} y={2.3} z={-5.2} frame={frame + i * 17} n={3} />
      </group>
    ))}
    {/* 厨房の窓と店主 */}
    <Box p={[0, 4.2, -8.7]} s={[9, 2.6, 0.1]} c="#2a1a12" />
    <Box p={[0, 4.2, -8.62]} s={[8.4, 2.1, 0.05]} c="#ffe0a8" e="#ffd37a" ei={0.7} />
    {/* のれん */}
    {Array.from({ length: 6 }).map((_, i) => <Box key={i} p={[-6.5 + i * 2.6, 5.6, -3]} s={[2.4, 1.5, 0.05]} c={i % 2 ? "#ffffff" : "#c83a3a"} rot={[0, 0, Math.sin(frame * 0.05 + i) * 0.02]} />)}
    <Box p={[0, 6.4, -3]} s={[16, 0.12, 0.12]} c="#2a1a12" />
    {[-9.5, 9.5].map((x) => <Lantern key={x} x={x} y={6.3} z={-3.5} c="#ff5a4a" s={1.5} />)}
    {[-6, 0, 6].map((x, i) => (
      <group key={x}>
        <Box p={[x, 3.4, -8.55]} s={[1.2, 1.6, 0.04]} c="#f4ecd8" />
        {[0, 1, 2, 3].map((k) => <Box key={k} p={[x, 3.95 - k * 0.32, -8.5]} s={[0.9 - (k % 2) * 0.2, 0.08, 0.02]} c="#2a2a2a" />)}
      </group>
    ))}
    <Crowd frame={frame} guests={[{ x: -2.4, z: -6.9, ry: 0, s: 0.95, shirt: "#ffffff", hair: "#222" }, { x: 5.4, z: -6.9, ry: 0, s: 0.95, shirt: "#ffffff", hair: "#222" }]} />
  </group>
);

// 9) レコードショップ(ネオンとレコード棚)
const VinylShop: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#6a3a4a" floor="#4a3028" trim="#2a1a1a" />
    {/* 壁一面のジャケット */}
    {Array.from({ length: 5 }).map((_, r) => Array.from({ length: 11 }).map((__, k) => (
      <Box key={r * 20 + k} p={[-9 + k * 1.15, 2.4 + r * 1.15, -8.65]} s={[1.0, 1.0, 0.04]} c={["#e24a5a", "#3b8be0", "#ffd45e", "#6cc08b", "#b58be8", "#ffffff", "#ff8a5e", "#222"][(k * 3 + r * 5 + (k % 3)) % 8]} />
    )))}
    {/* レコード箱 */}
    {[-8, -3, 2, 7].map((x, i) => (
      <group key={x}>
        <Box p={[x, 0.5, -5.2]} s={[3.6, 1.0, 1.2]} c="#8a5a34" />
        {Array.from({ length: 16 }).map((_, k) => <Box key={k} p={[x - 1.6 + k * 0.21, 1.2, -5.2]} s={[0.12, 0.9, 0.9]} c={["#e24a5a", "#3b8be0", "#ffd45e", "#6cc08b", "#b58be8", "#ffffff"][(k + i) % 6]} rot={[0, 0, (k % 3 - 1) * 0.08]} />)}
      </group>
    ))}
    {/* ターンテーブルとスピーカー */}
    <Box p={[10.5, 1.0, -6.0]} s={[2.4, 0.2, 1.6]} c="#2a2a2a" />
    <Cyl p={[10.3, 1.16, -6.0]} rt={0.62} h={0.08} c="#111" />
    <Cyl p={[10.3, 1.21, -6.0]} rt={0.18} h={0.02} c="#e24a5a" />
    <Box p={[11.1, 1.3, -6.0]} s={[0.04, 0.04, 0.9]} c="#c8c8c8" rot={[0, 0.5, 0]} />
    <Box p={[10.5, 0.5, -6.0]} s={[2.0, 1.0, 1.4]} c="#7a5230" />
    {[8.4, 12.6].map((x) => <group key={x}><Box p={[x, 1.2, -6.4]} s={[1.0, 2.4, 0.8]} c="#222" /><Cyl p={[x, 0.8, -5.98]} rt={0.3} h={0.05} c="#444" rot={[Math.PI / 2, 0, 0]} /><Cyl p={[x, 1.7, -5.98]} rt={0.18} h={0.05} c="#444" rot={[Math.PI / 2, 0, 0]} /></group>)}
    {/* ネオン */}
    <Box p={[-1, 7.2, -8.5]} s={[5, 0.4, 0.1]} c="#ff5ac0" e="#ff5ac0" ei={1.2 + 0.4 * Math.sin(frame * 0.2)} />
    <Box p={[-1, 6.5, -8.5]} s={[3, 0.2, 0.1]} c="#5ae0ff" e="#5ae0ff" ei={1.1} />
    <Pend x={-5} z={-3.4} c="#c8504a" />
    <Pend x={4} z={-3.4} c="#c8504a" />
    <Crowd frame={frame} guests={[{ x: -5.5, z: -3.8, ry: Math.PI, s: 0.9, shirt: "#ffd45e" }, { x: 0.5, z: -3.8, ry: Math.PI, s: 0.9 }]} />
  </group>
);

// 10) 朝市のマルシェ(パラソルと野菜の木箱)
const FarmersMarket: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#cdbb98" />
    {sunnySky(frame)}
    {farHills("#a8d49a", "#92c68a")}
    <Bld x={-15} z={-20} w={12} h={9} d={3} c="#f4d8d0" wc="#bfe0ff" roof="#a86a4a" />
    <Bld x={0} z={-22} w={10} h={11} d={3} c="#e8eed8" wc="#bfe0ff" />
    <Bld x={14} z={-20} w={12} h={8} d={3} c="#f6e8c0" wc="#bfe0ff" roof="#a86a4a" />
    {[-8, -1.5, 5, 11.5].map((x, i) => (
      <group key={x}>
        <Cyl p={[x, 1.5, -6]} rt={0.05} h={3} c="#8a6a4a" />
        <Cone p={[x, 3.3, -6]} r={2.2} h={0.9} c={["#e24a5a", "#ffd45e", "#3b8be0", "#6cc08b"][i]} seg={10} />
        <Box p={[x, 0.45, -5.4]} s={[2.6, 0.9, 1.0]} c="#b9824f" />
        {Array.from({ length: 10 }).map((_, k) => <Sph key={k} p={[x - 1.0 + (k % 5) * 0.5, 1.0, -5.65 + Math.floor(k / 5) * 0.5]} r={0.22} c={[["#e24a3a", "#8fd46a", "#ff9a3a"], ["#ffd45e", "#e8e0b0", "#8fd46a"], ["#9a5ab8", "#e24a3a", "#ffd45e"], ["#8fd46a", "#ff9a3a", "#e24a3a"]][i][k % 3]} />)}
        <Box p={[x, 1.3, -4.88]} s={[1.0, 0.4, 0.04]} c="#f6f0d8" />
      </group>
    ))}
    <Bunting x1={-10} x2={13} y={4.6} z={-6} sag={0.7} n={20} />
    {[-3, 3.5].map((x, i) => <group key={x}><Cyl p={[x, 0.3, -3.5]} rt={0.4} rb={0.3} h={0.6} c="#b9824f" /><Sph p={[x, 0.7, -3.5]} r={0.3} c={["#ff9a3a", "#e24a3a"][i]} /></group>)}
    <Bicycle x={-11} z={-3.6} c="#6cc08b" basket />
    <Tree x={15} z={-8} s={1.3} />
    <Crowd frame={frame} guests={[{ x: -9, z: -2.8, dir: 1, speed: 0.012, s: 0.9 }, { x: 8, z: -2.6, dir: -1, speed: 0.01, s: 0.85 }, { x: -4.5, z: -4.4, ry: Math.PI, s: 0.9, shirt: "#ff9a5e" }]} />
  </group>
);

// 11) 大学のキャンパスの芝生(時計塔)
const CampusLawn: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#8fd07a" />
    {sunnySky(frame)}
    <Box p={[0, 0.03, -3]} s={[40, 0.04, 2.4]} c="#e8dcc0" />
    <Box p={[-3, 0.03, -9]} s={[2.4, 0.04, 12]} c="#e8dcc0" />
    {/* 時計塔 */}
    <Box p={[8, 6.0, -15]} s={[3.2, 12, 3.2]} c="#b8664a" />
    <Box p={[8, 12.4, -15]} s={[3.8, 0.5, 3.8]} c="#8a4a3a" />
    <Cone p={[8, 14.0, -15]} r={2.4} h={3} c="#3a6a5a" seg={4} />
    <Clock x={8} y={10.0} z={-13.3} r={1.0} h={8} m={50} />
    {[-1, 1].map((s) => <Box key={s} p={[8 + s * 0.8, 6.0, -13.35]} s={[0.5, 1.8, 0.05]} c="#ffe9a8" />)}
    {/* 校舎 */}
    <Bld x={-14} z={-16} w={16} h={9} d={4} c="#c87a5a" wc="#bfe0ff" roof="#8a4a3a" />
    <Bld x={-1} z={-18} w={8} h={7} d={3} c="#d8c8a8" wc="#bfe0ff" />
    {/* 駐輪場 */}
    {[0, 1, 2, 3].map((i) => <Bicycle key={i} x={-13 + i * 0.9} z={-6.4} ry={Math.PI / 2} c={["#3b8be0", "#e24a5a", "#ffd45e", "#6cc08b"][i]} />)}
    <Box p={[-12, 0.2, -6.4]} s={[4, 0.06, 0.1]} c="#888" />
    {[-14.8, 11.2].map((x, i) => <Tree key={x} x={x} z={-9 - i} s={1.5} c={["#5fae5a", "#4f9a4e"][i]} />)}
    <Tree x={4} z={-8} s={1.3} c="#ff9a8a" />
    <Hedge x={-6} z={-4.4} w={5} />
    <Bench x={5.5} z={-4.2} w={2.6} />
    <Box p={[-9, 0.05, -2]} s={[3, 0.04, 2]} c="#f4e8c8" />
    <Crowd frame={frame} guests={[{ x: -9, z: -1.6, ry: 0.4, s: 0.85, shirt: "#ffd45e" }, { x: -8, z: -2.2, ry: -0.5, s: 0.85, shirt: "#5ec7d6" }, { x: -9, z: -3.0, dir: 1, speed: 0.013, s: 0.9 }, { x: 5.5, z: -4.1, ry: 0, s: 0.8 }]} />
  </group>
);

// 12) 湯けむりの温泉街(提灯と木造の宿)
const HotSpringTown: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#9a9088" />
    {Array.from({ length: 16 }).map((_, i) => <Box key={i} p={[-20 + ((i % 8) * 5.2), 0.02, -3 - Math.floor(i / 8) * 2.4]} s={[2.4, 0.02, 1.4]} c="#8a8078" />)}
    <Cone p={[-18, 2, -38]} r={20} h={28} c="#7a88a8" />
    <Cone p={[10, 0, -42]} r={24} h={30} c="#6a789a" />
    {[-13, -2, 9, 19].map((x, i) => (
      <group key={x}>
        <Box p={[x, 2.4, -10]} s={[8, 4.8, 3.6]} c={["#6a4a32", "#7a5236", "#5e4230", "#6a4a32"][i]} />
        <Box p={[x, 5.6, -10]} s={[9.4, 0.5, 4.4]} c="#2e2e38" rot={[0.0, 0, 0]} />
        <Box p={[x, 6.4, -10]} s={[8.2, 1.4, 3.2]} c={["#8a6a4a", "#7a5a3a", "#8a6a4a", "#7a5a3a"][i]} />
        <Box p={[x, 7.4, -10]} s={[9.2, 0.5, 4.2]} c="#2e2e38" />
        {[0, 1, 2].map((k) => <Box key={k} p={[x - 2.4 + k * 2.4, 2.6, -8.15]} s={[1.5, 1.8, 0.05]} c="#ffd98a" e="#ffc060" ei={0.9} />)}
        {[0, 1, 2].map((k) => <Box key={"b" + k} p={[x - 2.4 + k * 2.4, 6.4, -8.35]} s={[1.3, 0.9, 0.05]} c="#ffd98a" e="#ffc060" ei={0.7} />)}
        <Box p={[x, 4.3, -8.1]} s={[3.2, 0.9, 0.05]} c="#2a2a38" />
        <Box p={[x, 4.3, -8.06]} s={[2.4, 0.15, 0.02]} c="#ffffff" />
        <Steam x={x + 3.4} y={0.4} z={-6.4} frame={frame + i * 13} n={5} />
      </group>
    ))}
    {[-14, -9, -4, 1, 6, 11, 16].map((x, i) => <Lantern key={x} x={x} y={5.2 - (i % 2) * 0.4} z={-6.2} c={["#ff5a4a", "#ffb04a"][i % 2]} s={1.2} />)}
    <Box p={[1, 5.6, -6.2]} s={[34, 0.04, 0.04]} c="#444" />
    <Box p={[-6, 0.3, -4.6]} s={[2.2, 0.6, 0.9]} c="#b9824f" />
    <Box p={[10, 0.45, -4.6]} s={[3.0, 0.9, 1.1]} c="#7a5a3a" />
    {[-0.9, 0, 0.9].map((dx) => <Cyl key={dx} p={[10 + dx, 1.0, -4.6]} rt={0.18} h={0.3} c="#ffffff" />)}
    <Lamp x={-1} z={-4} glow={0.9} />
    <Crowd frame={frame} guests={[{ x: -10, z: -3.4, dir: 1, speed: 0.01, s: 0.9, shirt: "#5a7ac8" }, { x: 5, z: -3.0, dir: -1, speed: 0.009, s: 0.9, shirt: "#e8a0b8" }, { x: 13, z: -3.6, ry: Math.PI, s: 0.9, shirt: "#6cc08b" }]} />
  </group>
);

// 13) 雪の夜の商店街(イルミネーションと雪だるま)
const SnowStreet: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#e4ecf6" />
    <Stars n={50} frame={frame} y0={13} />
    <Moon x={-14} y={19} />
    <Skyline z={-34} n={12} seed={6} c="#4a5a88" lit={0.8} h0={8} />
    {[-12, -1, 10].map((x, i) => (
      <group key={x}>
        <Bld x={x} z={-12} w={9} h={7 + i} d={3.4} c={["#e8d0c0", "#d8e0f0", "#f0e0c8"][i]} wc={GL} lit={0.95} roof="#ffffff" />
        <Box p={[x, 4.3, -10.2]} s={[5, 1.1, 0.06]} c="#2a2a38" />
        <Box p={[x, 4.3, -10.15]} s={[4, 0.2, 0.02]} c={["#ffd45e", "#ff9ac0", "#7fd8ff"][i]} e={["#ffd45e", "#ff9ac0", "#7fd8ff"][i]} ei={1.0} />
        <Box p={[x, 1.7, -10.2]} s={[3.6, 2.0, 0.06]} c={GL} e="#ffc060" ei={0.9} />
      </group>
    ))}
    {/* 雪の木とイルミ */}
    {[-16, -6.5, 4.5, 15].map((x, i) => <Tree key={x} x={x} z={-6.2 - (i % 2)} s={1.3} pine c="#e8f0f8" />)}
    {[-16, -6.5, 4.5, 15].map((x, i) => Array.from({ length: 6 }).map((_, k) => <Sph key={i * 10 + k} p={[x + Math.sin(k * 2.3) * 0.9, 1.4 + k * 0.6, -6.0 - (i % 2) + 0.7]} r={0.07} c={["#ff5a4a", "#ffd45e", "#5ae0ff", "#ff9ac0"][(k + i) % 4]} e={["#ff5a4a", "#ffd45e", "#5ae0ff", "#ff9ac0"][(k + i) % 4]} ei={1.2 + 0.7 * Math.sin(frame * 0.2 + k + i)} />))}
    <Lamp x={-9.5} z={-4.2} glow={1.0} />
    <Lamp x={1.5} z={-4.2} glow={1.0} />
    <Lamp x={12.5} z={-4.2} glow={1.0} />
    {/* 雪だるまと雪をかぶった車 */}
    <Sph p={[8, 0.5, -4.6]} r={0.6} c="#ffffff" />
    <Sph p={[8, 1.3, -4.6]} r={0.45} c="#ffffff" />
    <Cone p={[8, 1.3, -4.1]} r={0.06} h={0.4} c="#ff7a2a" />
    <Cyl p={[8, 1.85, -4.6]} rt={0.3} h={0.3} c="#2a2a38" />
    <Car x={-3.6} z={-7.6} c="#e8eef8" lights />
    <Box p={[-3.7, 1.55, -7.6]} s={[1.8, 0.14, 1.3]} c="#ffffff" />
    {Array.from({ length: 60 }).map((_, i) => <Sph key={i} p={[-20 + rnd(i) * 40 + Math.sin(frame * 0.03 + i) * 0.6, 12 - ((frame * (0.05 + rnd(i * 3) * 0.05) + rnd(i * 7) * 12) % 12), -2 - rnd(i * 5) * 8]} r={0.08} c="#ffffff" e="#ffffff" ei={0.8} />)}
    <Crowd frame={frame} guests={[{ x: -6, z: -3.0, dir: 1, speed: 0.01, s: 0.9, shirt: "#e24a5a" }, { x: 6, z: -3.2, dir: -1, speed: 0.011, s: 0.85, shirt: "#3b8be0" }]} />
  </group>
);

// 14) アイスリンク(フェンス・スコアボード)
const IceRink: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#cfe0f0" floor="#e8f6ff" trim="#3b8be0" />
    <Box p={[0, 0.03, -3]} s={[40, 0.05, 14]} c="#eaf8ff" e="#cfeaff" ei={0.35} />
    <Box p={[0, 0.07, -4]} s={[0.1, 0.02, 14]} c="#e24a5a" />
    <Box p={[-8, 0.07, -3]} s={[0.1, 0.02, 14]} c="#3b8be0" />
    <Box p={[8, 0.07, -3]} s={[0.1, 0.02, 14]} c="#3b8be0" />
    <mesh position={[0, 0.08, -3.5]} rotation={[-Math.PI / 2, 0, 0]}><torusGeometry args={[2.4, 0.04, 6, 32]} /><meshStandardMaterial color="#3b8be0" /></mesh>
    {/* フェンス */}
    <Box p={[0, 0.7, -9.6]} s={[40, 1.4, 0.3]} c="#ffffff" />
    <Box p={[0, 1.5, -9.6]} s={[40, 0.12, 0.34]} c="#ffd45e" />
    <Box p={[0, 2.4, -9.7]} s={[40, 1.4, 0.06]} c="#bfe0f5" op={0.4} />
    {/* 観客席 */}
    {[0, 1, 2].map((r) => Array.from({ length: 12 }).map((_, k) => <Box key={r * 20 + k} p={[-13.5 + k * 2.5, 2.8 + r * 0.9, -11 - r * 0.8]} s={[2.2, 0.5, 0.6]} c={["#3b8be0", "#e24a5a", "#ffd45e"][(k + r) % 3]} />))}
    {/* スコアボードと垂れ幕 */}
    <Box p={[0, 6.8, -10.4]} s={[7, 2.2, 0.5]} c="#1a1a22" />
    <Box p={[-1.8, 6.8, -10.1]} s={[2, 1.4, 0.05]} c="#ff7a2a" e="#ff7a2a" ei={0.9} />
    <Box p={[1.8, 6.8, -10.1]} s={[2, 1.4, 0.05]} c="#3ae0a0" e="#3ae0a0" ei={0.9} />
    <Bunting x1={-16} x2={16} y={7.4} z={-7} sag={0.9} n={26} />
    {[-10, -3, 4, 11].map((x) => <Cone key={x} p={[x, 7.8, -5]} r={0.5} h={0.7} c="#fff6c8" />)}
    {/* スケーターの背景の人 */}
    <Crowd frame={frame} range={18} guests={[{ x: -12, z: -6.5, dir: 1, speed: 0.022, s: 0.85, shirt: "#ff9a5e" }, { x: 8, z: -7.4, dir: -1, speed: 0.017, s: 0.8, shirt: "#b58be8" }, { x: 2, z: -2.4, ry: 0.5, s: 0.8, shirt: "#5ec7d6" }]} />
  </group>
);

// 15) 植物園の温室(ガラスのアーチと熱帯植物)
const Greenhouse: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#6aa86a" />
    <Box p={[0, 0.03, -3]} s={[40, 0.04, 2.6]} c="#d8c8a8" />
    <Box p={[0, 9, -14]} s={[44, 14, 0.3]} c="#d8f0f6" op={0.45} />
    {Array.from({ length: 12 }).map((_, i) => <Box key={i} p={[-22 + i * 4, 8, -13.8]} s={[0.18, 16, 0.18]} c="#f4f4f4" />)}
    {[3, 7, 11, 14].map((y) => <Box key={y} p={[0, y, -13.8]} s={[44, 0.16, 0.18]} c="#f4f4f4" />)}
    <Sph p={[0, 16, -14]} r={20} c="#e0f4fa" sc={[1.4, 0.35, 0.2]} e="#e0f4fa" ei={0.6} />
    {/* ヤシとバナナの葉 */}
    {[-12, -5, 6, 13].map((x, i) => (
      <group key={x} position={[x, 0, -8 - (i % 2) * 1.5]}>
        <Cyl p={[0, 2.4, 0]} rt={0.16} rb={0.26} h={4.8} c="#8a6a4a" />
        {[0, 1, 2, 3, 4, 5].map((k) => <Box key={k} p={[Math.cos(k * 1.05) * 0.9, 4.9 - (k % 2) * 0.2, Math.sin(k * 1.05) * 0.9]} s={[2.2, 0.08, 0.6]} c={["#3a9a4a", "#4fae5a"][k % 2]} rot={[0, -k * 1.05, -0.3]} />)}
      </group>
    ))}
    {Array.from({ length: 22 }).map((_, i) => <Sph key={i} p={[-17 + rnd(i) * 34, 0.4 + rnd(i * 3) * 0.3, -5.2 - rnd(i * 5) * 2.4]} r={0.26} c={["#ff6f9a", "#ffd45e", "#ffffff", "#b69cff", "#ff9a5e"][i % 5]} />)}
    {/* 池とスイレン、木の橋 */}
    <Cyl p={[-2, 0.05, -6.6]} rt={3.0} h={0.1} c="#4ac0d8" />
    {[0, 1, 2, 3].map((i) => <Cyl key={i} p={[-3.6 + i * 1.2, 0.12, -6.6 + Math.sin(i * 2) * 0.8]} rt={0.4} h={0.03} c="#3a9a4a" />)}
    <Box p={[-2, 0.45, -6.6]} s={[7, 0.12, 0.9]} c="#a8723f" rot={[0, 0, 0]} />
    <Box p={[-2, 0.9, -6.2]} s={[7, 0.06, 0.06]} c="#8a5a34" />
    {[-1, 0, 1].map((i) => <Planter key={i} x={7.5 + i * 1.3} z={-4.2} s={1.0} c={["#3a9a4a", "#4fae5a", "#6cc08b"][i + 1]} />)}
    {[-8, 8].map((x) => <group key={x}><Cyl p={[x, 6.0, -6]} rt={0.01} h={2.6} c="#444" seg={4} /><Sph p={[x, 4.6, -6]} r={0.5} c="#8a5a34" sc={[1, 0.6, 1]} /><Sph p={[x, 4.9, -6]} r={0.45} c="#3a9a4a" /></group>)}
    <Bench x={11} z={-3.8} w={2.4} />
    <Crowd frame={frame} guests={[{ x: -7.5, z: -3.2, dir: 1, speed: 0.008, s: 0.9 }, { x: 9, z: -2.4, ry: -0.3, s: 0.9, shirt: "#ffd45e" }]} />
  </group>
);

// 16) 夜のキャンプ場(焚き火とテント)
const CampFire: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#26402e" />
    <Stars n={90} frame={frame} y0={8} />
    <Moon x={13} y={16} />
    {[-26, -14, 20, 30].map((x, i) => <Cone key={x} p={[x, 6, -34]} r={12 + i * 2} h={20 + i * 3} c="#1e2a44" />)}
    {[-15, -9.5, 9, 14.5].map((x, i) => <Tree key={x} x={x} z={-10 - (i % 2) * 2} s={1.9} pine c="#1f5a3a" />)}
    {/* テント */}
    <Cone p={[-8, 1.2, -7]} r={2.4} h={2.4} c="#ff8a3a" seg={4} />
    <Box p={[-8, 0.6, -5.7]} s={[1.2, 1.1, 0.05]} c="#3a2a22" />
    <Box p={[-8, 0.6, -5.67]} s={[0.9, 0.8, 0.03]} c={GL} e="#ffc060" ei={0.7} />
    <Cone p={[10, 1.0, -7.4]} r={2.0} h={2.0} c="#3b8be0" seg={4} />
    {/* 焚き火 */}
    <Cyl p={[0.9, 0.2, -4.4]} rt={0.12} h={1.4} c="#6a4a2a" rot={[0, 0, 1.2]} />
    <Cyl p={[0.9, 0.2, -4.4]} rt={0.12} h={1.4} c="#5a3a22" rot={[0, 1.2, 1.2]} />
    {Array.from({ length: 6 }).map((_, i) => <Sph key={i} p={[0.9 + Math.cos(i) * 0.7, 0.1, -4.4 + Math.sin(i) * 0.7]} r={0.2} c="#555" />)}
    <Cone p={[0.9, 0.9 + Math.sin(frame * 0.4) * 0.08, -4.4]} r={0.5} h={1.3 + Math.sin(frame * 0.5) * 0.15} c="#ff9a2a" />
    <Sph p={[0.9, 0.7, -4.4]} r={0.32} c="#ffe08a" e="#ffd05a" ei={2.2} />
    {Array.from({ length: 8 }).map((_, i) => { const u = ((frame * 0.01 + i / 8) % 1); return <Sph key={i} p={[0.9 + Math.sin(u * 8 + i) * 0.4, 1.0 + u * 3.2, -4.4]} r={0.04} c="#ffcf6a" e="#ffcf6a" ei={1.6} />; })}
    <pointLight position={[0.9, 1.2, -3.6]} intensity={2.2 + Math.sin(frame * 0.5) * 0.4} color="#ffa84a" distance={14} />
    {/* チェアとケトル、ランタン */}
    {[-3.2, 4.6].map((x) => <group key={x}><Box p={[x, 0.55, -4.2]} s={[0.9, 0.08, 0.8]} c="#3a6ab8" /><Box p={[x, 0.95, -4.6]} s={[0.9, 0.8, 0.08]} c="#3a6ab8" rot={[-0.15, 0, 0]} /><Box p={[x, 0.28, -4.2]} s={[0.8, 0.5, 0.05]} c="#555" /></group>)}
    <Box p={[7.0, 0.5, -3.4]} s={[1.6, 0.08, 0.9]} c="#a8723f" />
    <Cyl p={[7.0, 0.78, -3.4]} rt={0.16} h={0.4} c="#c8c8d0" />
    <Lantern x={7.8} y={1.4} z={-3.4} c="#ffb04a" s={0.8} />
    <Crowd frame={frame} guests={[{ x: -3.2, z: -4.2, ry: 0.6, s: 0.8, shirt: "#e24a5a" }, { x: 4.6, z: -4.2, ry: -0.6, s: 0.8, shirt: "#6cc08b" }]} />
  </group>
);

// 17) 早朝の駅のホーム(日の出と電車)
const PlatformDawn: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#b8b4ac" />
    <Sph p={[-6, 4, -46]} r={4.2} c="#fff0c0" e="#ffd890" ei={1.8} />
    <Cloud x={6} y={13} z={-40} s={2.4} frame={frame} c="#ffe0d0" />
    <Cloud x={-20} y={9} z={-38} s={2.0} frame={frame} c="#ffd0c0" />
    <Skyline z={-30} n={14} seed={8} c="#a8a0b8" lit={0.3} h0={5} />
    <Box p={[0, 0.03, -2.4]} s={[44, 0.04, 0.5]} c="#ffd45e" />
    <Box p={[0, -0.5, -7.2]} s={[44, 0.1, 3.6]} c="#6a6a6a" />
    {Array.from({ length: 22 }).map((_, i) => <Box key={i} p={[-21 + i * 2, -0.42, -7.2]} s={[0.3, 0.06, 2.6]} c="#4a3a2a" />)}
    {[-0.7, 0.7].map((dz) => <Box key={dz} p={[0, -0.34, -7.2 + dz]} s={[44, 0.06, 0.08]} c="#c8c8d0" />)}
    {/* 向かいの電車(窓に朝の光) */}
    <Box p={[0, 1.7, -11.6]} s={[26, 3.0, 2.6]} c="#e8eef4" />
    <Box p={[0, 1.2, -10.28]} s={[26, 0.3, 0.05]} c="#3b8be0" />
    {Array.from({ length: 9 }).map((_, i) => <Box key={i} p={[-10.6 + i * 2.65, 2.4, -10.28]} s={[1.9, 1.0, 0.05]} c="#ffe9c0" e="#ffd890" ei={0.8} />)}
    {/* 屋根の柱と案内板・時計 */}
    {[-9, 2, 13].map((x) => <Cyl key={x} p={[x, 3.4, -3]} rt={0.14} h={6.8} c="#e8e8f0" />)}
    <Box p={[2, 6.9, -3]} s={[32, 0.3, 3.6]} c="#d8d8e4" />
    {[-9, 13].map((x) => <group key={x}><Box p={[x, 5.0, -2.7]} s={[2.4, 0.9, 0.08]} c="#2a6ac8" /><Box p={[x, 5.0, -2.64]} s={[1.8, 0.12, 0.02]} c="#ffffff" /></group>)}
    <Clock x={2} y={5.2} z={-2.6} r={0.55} h={6} m={40} />
    <Vending x={7.6} z={-4.4} c="#e24a5a" />
    <Bench x={-4.6} z={-4.2} w={2.6} />
    <Box p={[4.4, 0.7, -4.6]} s={[0.1, 1.4, 0.1]} c="#555" />
    <Crowd frame={frame} guests={[{ x: -2.4, z: -3.4, ry: Math.PI - 0.2, s: 0.9, shirt: "#3b8be0" }, { x: 9.8, z: -3.4, ry: Math.PI, s: 0.9, shirt: "#ff9a5e" }, { x: -9.4, z: -3.8, ry: Math.PI, s: 0.9 }]} />
  </group>
);

// 18) 陶芸教室(ろくろと焼き物の棚)
const PotteryStudio: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#eadcc4" floor="#a88a68" trim="#7a5a3a" />
    {Array.from({ length: 12 }).map((_, i) => <Box key={i} p={[-16 + i * 2.9, 0.02, -3]} s={[0.05, 0.02, 14]} c="#957a5a" />)}
    <Win x={9} y={4.3} z={-8.7} w={3.8} h={3.6} c="#d8f0e0" e={0.7} fr="#7a5a3a" />
    <Planter x={9} z={-8} s={1.2} />
    {/* 焼き物の棚 */}
    {[-11, -4].map((x, i) => (
      <group key={x}>
        <Box p={[x, 2.6, -8.3]} s={[5.6, 5.2, 0.6]} c="#8a6a4a" />
        {[0, 1, 2, 3].map((r) => <Box key={r} p={[x, 0.9 + r * 1.2, -7.95]} s={[5.4, 0.08, 0.5]} c="#6a4a2a" />)}
        {[0, 1, 2, 3].map((r) => Array.from({ length: 5 }).map((_, k) => (
          <group key={r * 10 + k}>
            <Cyl p={[x - 2.1 + k * 1.05, 1.25 + r * 1.2, -7.95]} rt={0.22 + rnd(k + r) * 0.12} rb={0.16} h={0.5 + rnd(k * 3 + r) * 0.25} c={["#e8dcc8", "#4a7ab8", "#c8704a", "#6a9a7a", "#f2e8a8"][(k + r + i) % 5]} />
          </group>
        )))}
      </group>
    ))}
    {/* ろくろ */}
    <Box p={[2.2, 0.55, -5.4]} s={[2.6, 0.12, 1.5]} c="#7a5230" />
    {[-1, 1].map((s) => <Box key={s} p={[2.2 + s * 1.1, 0.27, -5.4]} s={[0.12, 0.54, 1.3]} c="#5a3a22" />)}
    <Cyl p={[1.6, 0.9, -5.4]} rt={0.5} h={0.4} c="#3a3a42" />
    <Cyl p={[1.6, 1.12, -5.4]} rt={0.38} h={0.06} c="#c8c8d0" />
    <Cyl p={[1.6, 1.4, -5.4]} rt={0.2} rb={0.3} h={0.5} c="#b8764a" rot={[0, frame * 0.2, 0]} />
    <Cyl p={[3.2, 0.7, -5.2]} rt={0.18} h={0.14} c="#ffffff" />
    <Box p={[6.2, 0.6, -6.4]} s={[2.0, 1.2, 1.5]} c="#3a3a42" />
    <Box p={[6.2, 0.7, -5.62]} s={[1.2, 0.8, 0.05]} c="#222" />
    <Sph p={[6.8, 0.9, -5.58]} r={0.07} c="#ff5a3a" e="#ff5a3a" ei={1.4} />
    {[-4.4, -2.4].map((x, i) => <group key={x}><Box p={[x, 3.2, -8.5]} s={[1.0, 1.6, 0.06]} c={["#c8704a", "#4a7ab8"][i]} /><Cyl p={[x, 4.1, -8.5]} rt={0.04} h={0.2} c="#444" /></group>)}
    <Pend x={-1} z={-3.4} />
    <Pend x={6} z={-3.4} />
    <Crowd frame={frame} guests={[{ x: 2.0, z: -4.2, ry: Math.PI, s: 0.9, shirt: "#f4ecd8" }, { x: -6.5, z: -4.6, ry: Math.PI, s: 0.9, shirt: "#6a9a7a" }]} />
  </group>
);

export const P5_PLACES = ["elevator_hall", "coffee_cart", "library", "gym", "sofa_night", "supermarket", "pool_side", "ramen_counter", "vinyl_shop", "farmers_market", "campus_lawn", "hot_spring_town", "snow_street", "ice_rink", "greenhouse", "camp_fire", "platform_dawn", "pottery_studio"] as const;
export type P5Place = (typeof P5_PLACES)[number];

type Look = { bg: string; fog: string; amb: number; ambColor: string; dir: number; dirColor: string; dirPos: V3 };
const NIGHT = (bg: string, amb = 0.95): Look => ({ bg, fog: bg, amb, ambColor: "#b0b8ff", dir: 1.1, dirColor: "#dfe4ff", dirPos: [0, 8, 12] });
const INDOOR = (bg: string, ambColor: string, dirColor: string): Look => ({ bg, fog: bg, amb: 1.0, ambColor, dir: 1.0, dirColor, dirPos: [0, 7, 11] });
const DUSK = (bg: string, fog: string): Look => ({ bg, fog, amb: 0.95, ambColor: "#ffd9c0", dir: 1.2, dirColor: "#ffb888", dirPos: [8, 7, 10] });
const DAY = (bg: string, fog: string): Look => ({ bg, fog, amb: 1.0, ambColor: "#ffffff", dir: 1.4, dirColor: "#fff6e0", dirPos: [-6, 12, 10] });
export const P5_LOOK: Record<P5Place, Look> = {
  elevator_hall: INDOOR("#ece8e0", "#ffffff", "#ffffff"),
  coffee_cart: DAY("#bfe6fa", "#dcf0fa"),
  library: INDOOR("#d8c8a8", "#fff0d0", "#fff0d8"),
  gym: INDOOR("#2a2e38", "#e0e8ff", "#ffffff"),
  sofa_night: INDOOR("#2a2030", "#d0c0ff", "#ffd8c0"),
  supermarket: INDOOR("#f4f0e0", "#ffffff", "#ffffff"),
  pool_side: INDOOR("#dce8ea", "#f0ffff", "#ffffff"),
  ramen_counter: INDOOR("#2a1a12", "#ffd0a0", "#ffc890"),
  vinyl_shop: INDOOR("#2a1a1a", "#ffc8d8", "#ffe0c0"),
  farmers_market: DAY("#bfe6fa", "#dcf0fa"),
  campus_lawn: DAY("#b8e0fa", "#d8f0fa"),
  hot_spring_town: DUSK("#f0a888", "#f6c0a0"),
  snow_street: NIGHT("#141a3c"),
  ice_rink: INDOOR("#cfe0f0", "#f0f8ff", "#ffffff"),
  greenhouse: DAY("#d8f0e8", "#e4f6ee"),
  camp_fire: NIGHT("#0a1228", 1.05),
  platform_dawn: DUSK("#f6c8b0", "#f8d8c4"),
  pottery_studio: INDOOR("#eadcc4", "#fff4e0", "#fff6e8"),
};
export const Backdrop5: React.FC<{ place: P5Place; frame: number }> = ({ place, frame }) => {
  switch (place) {
    case "elevator_hall": return <ElevatorHall frame={frame} />;
    case "coffee_cart": return <CoffeeCart frame={frame} />;
    case "library": return <Library frame={frame} />;
    case "gym": return <Gym frame={frame} />;
    case "sofa_night": return <SofaNight frame={frame} />;
    case "supermarket": return <Supermarket frame={frame} />;
    case "pool_side": return <PoolSide frame={frame} />;
    case "ramen_counter": return <RamenCounter frame={frame} />;
    case "vinyl_shop": return <VinylShop frame={frame} />;
    case "farmers_market": return <FarmersMarket frame={frame} />;
    case "campus_lawn": return <CampusLawn frame={frame} />;
    case "hot_spring_town": return <HotSpringTown frame={frame} />;
    case "snow_street": return <SnowStreet frame={frame} />;
    case "ice_rink": return <IceRink frame={frame} />;
    case "greenhouse": return <Greenhouse frame={frame} />;
    case "camp_fire": return <CampFire frame={frame} />;
    case "platform_dawn": return <PlatformDawn frame={frame} />;
    case "pottery_studio": return <PotteryStudio frame={frame} />;
  }
};
