// 20261208_001「しくじり効果(完璧な人の小さなミス)」用の場所セット(18か所・すべて別の場所)。
// 各場所に: 空/遠景・中景・手前の小道具・人の気配 を入れる。
import React from "react";
import { Box, Cyl, Sph, Cone, Ground, Tree, Hedge, Bench, Vending, Bin, Lamp, Kiosk, Bunting, Fence, Cloud, Crowd, sunnySky, farHills } from "./Places2";
import { Bld, Skyline, Stars, Moon, Lantern, Planter, Bicycle, Car, rnd } from "./Places3";

type V3 = [number, number, number];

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
const Ceil: React.FC<{ xs?: number[] }> = ({ xs = [-8, -2, 4, 10] }) => (
  <group>{xs.map((x) => <Box key={x} p={[x, 7.7, -4]} s={[3, 0.1, 0.5]} c="#ffffff" e="#fff6e0" ei={1.2} />)}</group>
);
const Stripes: React.FC<{ c: string; z?: number }> = ({ c, z = -3 }) => (
  <group>{Array.from({ length: 12 }).map((_, i) => <Box key={i} p={[-16 + i * 2.9, 0.02, z]} s={[0.05, 0.02, 14]} c={c} />)}</group>
);
const Steam: React.FC<{ x: number; y: number; z: number; frame: number; n?: number }> = ({ x, y, z, frame, n = 3 }) => (
  <group>
    {Array.from({ length: n }).map((_, i) => {
      const u = (frame * 0.012 + i / n) % 1;
      return <Sph key={i} p={[x + Math.sin(u * 6 + i) * 0.12, y + u * 1.1, z]} r={0.1 + u * 0.14} c="#f4f6fa" e="#f4f6fa" ei={0.3} />;
    })}
  </group>
);

// 1) 会議室(スクリーンにグラフ・長いテーブル)
const MeetingRoom: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#e6e8ee" floor="#8a8f9a" trim="#5a6070" />
    <Box p={[-3, 4.2, -8.7]} s={[8, 4.4, 0.1]} c="#f8fafc" />
    {[0, 1, 2, 3, 4].map((i) => <Box key={i} p={[-6 + i * 1.2, 2.9 + i * 0.28, -8.6]} s={[0.6, 0.9 + i * 0.56, 0.05]} c={["#3b8be0", "#4aa86a", "#e8a33a"][i % 3]} />)}
    <Win x={8.5} y={4.2} z={-8.7} w={4.4} h={4.2} c="#cfe6fa" e={0.7} fr="#5a6070" />
    <Skyline z={-30} n={8} seed={3} c="#b8c4dc" h0={5} />
    <Box p={[0, 0.85, -5.2]} s={[11, 0.16, 2.4]} c="#6a4a30" />
    {[-4.5, 0, 4.5].map((x) => <Box key={x} p={[x, 0.4, -5.2]} s={[0.3, 0.8, 1.8]} c="#4a3220" />)}
    {[-3.6, -1.2, 1.2, 3.6].map((x, i) => <Cyl key={x} p={[x, 1.05, -5.2]} rt={0.12} h={0.22} c={i % 2 ? "#ffffff" : "#ffd9a8"} />)}
    {[-5.5, 0.2, 5.4].map((x) => <Box key={x} p={[x, 1.05, -5.4]} s={[0.5, 0.04, 0.35]} c="#ffffff" />)}
    <Ceil />
    <Planter x={-12} z={-7} s={1.6} />
    <Crowd frame={frame} guests={[{ x: -7.4, z: -6.6, ry: 0, s: 0.9, shirt: "#6a7a9a" }, { x: 7.2, z: -6.6, ry: 0, s: 0.9, shirt: "#e8a8b8" }]} />
  </group>
);

// 2) テラスカフェ(パラソルと街路樹)
const TerraceCafe: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#d8c8a8" />
    <Stripes c="#c4b490" />
    {sunnySky(frame)}
    {farHills("#9cc2a0", "#b4d4b0")}
    <Bld x={-12} z={-15} w={10} h={8} d={3} c="#f4e4d0" wc="#bfe0ff" roof="#b86a4a" />
    <Bld x={4} z={-16} w={14} h={10} d={3} c="#e8d8c0" wc="#bfe0ff" roof="#8a5a3a" />
    <Fence x1={-16} x2={16} z={-7} h={1.1} c="#6a4a2a" />
    {[-7, 0, 7].map((x, i) => (
      <group key={x}>
        <Cyl p={[x, 1.7, -4.4]} rt={0.06} h={3.4} c="#8a8a8a" />
        <Cone p={[x, 3.5, -4.4]} r={1.9} h={0.7} c={["#e24a5a", "#f4ecd8", "#3b8be0"][i]} seg={8} />
        <Cyl p={[x, 0.85, -4.4]} rt={0.7} h={0.08} c="#f4ecd8" />
        <Cyl p={[x + 0.9, 0.4, -4.4]} rt={0.22} h={0.8} c="#a88a68" />
      </group>
    ))}
    <Tree x={-11} z={-6} s={1.3} />
    <Tree x={12} z={-6} s={1.2} />
    <Bunting x1={-14} x2={14} y={6.4} z={-5.6} />
    <Crowd frame={frame} guests={[{ x: -3.4, z: -3.0, ry: Math.PI, s: 0.9, shirt: "#ffb88a" }, { x: 10, z: -3.2, dir: -1, speed: 0.012, s: 0.85 }]} />
  </group>
);

// 3) ボウリング場(レーンとピン、ネオン)
const BowlingAlley: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#1c1a3a" floor="#2a2438" trim="#ff3a8a" />
    {[-8, 0, 8].map((x, i) => (
      <group key={x}>
        <Box p={[x, 0.05, -4.6]} s={[3.2, 0.1, 9]} c="#d8aa6a" />
        <Box p={[x - 1.8, 0.04, -4.6]} s={[0.4, 0.08, 9]} c="#333344" />
        <Box p={[x + 1.8, 0.04, -4.6]} s={[0.4, 0.08, 9]} c="#333344" />
        {[0, 1, 2, 3].map((k) => <Cyl key={k} p={[x + (k - 1.5) * 0.4, 0.4, -8.2]} rt={0.13} rb={0.1} h={0.7} c="#ffffff" />)}
        <Box p={[x, 5.2, -8.6]} s={[2.6, 1.2, 0.1]} c="#101028" e={["#3ab8ff", "#ff3a8a", "#ffd23a"][i]} ei={0.9 + Math.sin(frame * 0.1 + i) * 0.2} />
      </group>
    ))}
    <Box p={[0, 7.0, -8.6]} s={[34, 0.18, 0.1]} c="#ff3a8a" e="#ff3a8a" ei={1.6} />
    {[-12, 12].map((x, i) => <Sph key={x} p={[x, 0.45, -3.4]} r={0.4} c={["#3b8be0", "#e24a5a"][i]} />)}
    <Pend x={-4} z={-3.4} c="#ff6ac0" />
    <Pend x={4} z={-3.4} c="#6ac0ff" />
    <Crowd frame={frame} guests={[{ x: -11, z: -5.5, ry: Math.PI, s: 0.9, shirt: "#6ac0ff" }]} />
  </group>
);

// 4) 美術館(壁の絵と白い彫刻)
const ArtGallery: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#f2efe8" floor="#c8b89a" trim="#a89878" />
    {[[-10, "#3b6ab8"], [-4, "#e8a33a"], [2, "#c8504a"], [8, "#4a9a6a"]].map(([x, c], i) => (
      <group key={String(x)}>
        <Box p={[x as number, 4.3, -8.7]} s={[3.2, 2.6, 0.12]} c="#5a3a22" />
        <Box p={[x as number, 4.3, -8.62]} s={[2.9, 2.3, 0.04]} c={c as string} />
        <Sph p={[(x as number) + 0.4, 4.4, -8.55]} r={0.6} c="#f4ecd8" sc={[1, 1, 0.1]} />
        <Box p={[x as number, 2.4, -8.6]} s={[0.8, 0.3, 0.03]} c="#ffffff" />
      </group>
    ))}
    {[-6, 5].map((x, i) => (
      <group key={x}>
        <Box p={[x, 0.6, -6]} s={[1.2, 1.2, 1.2]} c="#ffffff" />
        <Sph p={[x, 1.8, -6]} r={0.6} c={i ? "#e8e4dc" : "#f4f4f4"} sc={[1, 1.3, 1]} />
      </group>
    ))}
    <Box p={[0, 0.3, -3.6]} s={[3.4, 0.5, 0.9]} c="#4a4a52" />
    {[-8, -2, 4, 10].map((x) => <Cone key={x} p={[x, 7.6, -5]} r={0.3} h={0.3} c="#222" />)}
    <Crowd frame={frame} guests={[{ x: 0, z: -7.2, ry: 0, s: 0.9, shirt: "#a8b8d8" }, { x: 11, z: -5.2, ry: -0.4, s: 0.9 }]} />
  </group>
);

// 5) 料理教室(キッチンカウンターと鍋)
const CookingStudio: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#fbf3e2" floor="#e4d8c4" trim="#b8a888" />
    <Box p={[-8, 4.2, -8.7]} s={[9, 0.1, 0.5]} c="#8a6a4a" />
    {Array.from({ length: 8 }).map((_, i) => <Cyl key={i} p={[-11.5 + i * 1.0, 4.6, -8.5]} rt={0.18} h={0.7} c={["#e8dcc8", "#c8704a", "#6a9a7a", "#e8a33a"][i % 4]} />)}
    <Box p={[-8, 5.6, -8.55]} s={[5, 0.06, 0.03]} c="#6a4a2a" />
    {[-9.6, -8, -6.4].map((x) => <Cyl key={x} p={[x, 5.3, -8.45]} rt={0.02} h={0.6} c="#777" />)}
    <Win x={8} y={4.4} z={-8.7} w={4} h={3.4} c="#e0f0fa" e={0.6} fr="#b8a888" />
    <Box p={[-1, 0.5, -5.8]} s={[14, 1.0, 1.6]} c="#c8b896" />
    <Box p={[-1, 1.04, -5.8]} s={[14.2, 0.1, 1.8]} c="#f8f8f8" />
    <Cyl p={[-4, 1.3, -5.8]} rt={0.5} h={0.4} c="#9a9aa2" />
    <Steam x={-4} y={1.6} z={-5.8} frame={frame} n={4} />
    {[1, 3.5, 6].map((x, i) => <Sph key={x} p={[x, 1.25, -5.7]} r={0.22} c={["#e24a5a", "#ffd45e", "#7fc84a"][i]} />)}
    <Box p={[5, 1.3, -5.7]} s={[1.2, 0.07, 0.7]} c="#d4a86a" />
    <Pend x={-5} z={-3.4} />
    <Pend x={3} z={-3.4} />
    <Crowd frame={frame} guests={[{ x: 9, z: -4.4, ry: Math.PI, s: 0.9, shirt: "#ffffff" }]} />
  </group>
);

// 6) テニスコート(ネットとフェンス)
const TennisCourt: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#4a8f6a" />
    <Box p={[0, 0.03, -4]} s={[34, 0.04, 12]} c="#3a8a58" />
    <Box p={[0, 0.06, -4]} s={[34, 0.03, 0.1]} c="#ffffff" />
    <Box p={[0, 0.06, -9.9]} s={[34, 0.03, 0.1]} c="#ffffff" />
    <Box p={[0, 0.06, -4]} s={[0.1, 0.03, 12]} c="#ffffff" />
    {sunnySky(frame)}
    <Tree x={-16} z={-16} s={1.8} />
    <Tree x={14} z={-17} s={1.8} />
    <Hedge x={0} z={-13} w={36} h={2.2} />
    <Fence x1={-17} x2={17} z={-11} h={3.2} c="#2a4a38" />
    <Box p={[0, 1.0, -6.3]} s={[12, 0.9, 0.05]} c="#e8f0e8" />
    <Box p={[0, 1.46, -6.3]} s={[12, 0.08, 0.06]} c="#ffffff" />
    {[-6, 6].map((x) => <Cyl key={x} p={[x, 0.8, -6.3]} rt={0.07} h={1.6} c="#444" />)}
    <Box p={[10.5, 1.1, -7.8]} s={[0.15, 2.2, 0.15]} c="#8a8a92" />
    <Box p={[10.5, 2.2, -7.8]} s={[1.4, 0.12, 1.0]} c="#e24a5a" />
    {[0, 1, 2].map((i) => <Sph key={i} p={[-8 + i * 0.6, 0.12, -2.2]} r={0.1} c="#d8f23a" />)}
    <Crowd frame={frame} guests={[{ x: -9, z: -9, ry: 0, s: 0.85, shirt: "#ffffff" }]} />
  </group>
);

// 7) コインランドリー(ドラム式の並び)
const Laundromat: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#e8f2f4" floor="#cfd8dc" trim="#8aa0a8" />
    {Array.from({ length: 6 }).map((_, i) => (
      <group key={i}>
        <Box p={[-12.5 + i * 3.4, 1.9, -8.3]} s={[3, 3.8, 1.2]} c="#f4f6f8" />
        <Cyl p={[-12.5 + i * 3.4, 2.0, -7.66]} rt={0.95} h={0.1} c="#9aa8b4" rot={[Math.PI / 2, 0, 0]} />
        <Cyl p={[-12.5 + i * 3.4, 2.0, -7.6]} rt={0.75} h={0.1} c={["#9ad0ff", "#ffd0e0", "#d0f0c0"][i % 3]} rot={[Math.PI / 2, frame * 0.1 * (i % 2 ? 1 : 0), 0]} e={["#9ad0ff", "#ffd0e0", "#d0f0c0"][i % 3]} ei={0.3} />
        <Box p={[-12.5 + i * 3.4, 3.5, -7.62]} s={[1.0, 0.3, 0.03]} c="#2a3a4a" e="#4ae0a0" ei={0.5} />
      </group>
    ))}
    <Box p={[0, 5.9, -8.6]} s={[10, 1.2, 0.1]} c="#3b8be0" />
    <Box p={[0, 5.9, -8.5]} s={[8, 0.3, 0.03]} c="#ffffff" />
    <Bench x={-3} z={-4.6} w={3.4} />
    <Box p={[3.5, 0.5, -4.8]} s={[1.6, 1.0, 1.0]} c="#c8a878" />
    {[0, 1, 2].map((i) => <Box key={i} p={[3.5, 1.1 + i * 0.12, -4.8]} s={[1.5, 0.12, 0.95]} c={["#ffd0d8", "#cfe6ff", "#fff2b8"][i]} />)}
    <Ceil xs={[-9, -3, 3, 9]} />
    <Crowd frame={frame} guests={[{ x: -6.2, z: -4.2, ry: Math.PI, s: 0.9, shirt: "#9ab8d8" }]} />
  </group>
);

// 8) 昼下がりのパンケーキ店(ガラス窓とメニュー)
const PancakeDiner: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#ffe9d0" floor="#e8cfa8" trim="#c8704a" />
    <Win x={-8} y={4.3} z={-8.7} w={5.4} h={3.6} c="#d8f0ff" e={0.8} fr="#c8704a" />
    <Win x={8} y={4.3} z={-8.7} w={5.4} h={3.6} c="#d8f0ff" e={0.8} fr="#c8704a" />
    <Box p={[0, 5.2, -8.6]} s={[4.2, 2.6, 0.1]} c="#2a3a2a" />
    {[0, 1, 2, 3].map((i) => <Box key={i} p={[0, 6.0 - i * 0.55, -8.52]} s={[3.2 - (i % 2) * 0.9, 0.1, 0.02]} c="#ffffff" />)}
    <Box p={[-1, 0.7, -5.6]} s={[16, 1.4, 1.2]} c="#c8704a" />
    <Box p={[-1, 1.44, -5.6]} s={[16.2, 0.1, 1.4]} c="#fff4e0" />
    {[-7, -3, 1, 5].map((x, i) => (
      <group key={x}>
        <Cyl p={[x, 1.6, -5.6]} rt={0.5} h={0.1} c="#ffffff" />
        {[0, 1, 2].map((k) => <Cyl key={k} p={[x, 1.72 + k * 0.1, -5.6]} rt={0.4} h={0.1} c="#e8b86a" />)}
        <Cyl p={[x, 2.0, -5.6]} rt={0.14} h={0.1} c="#fff2c0" />
        <Cyl p={[x, 0.45, -3.6]} rt={0.35} h={0.1} c="#e24a5a" />
        <Cyl p={[x, 0.2, -3.6]} rt={0.06} h={0.4} c="#555" />
      </group>
    ))}
    <Pend x={-6} z={-3.4} c="#e24a5a" />
    <Pend x={5} z={-3.4} c="#e24a5a" />
    <Crowd frame={frame} guests={[{ x: 8.5, z: -4.4, ry: Math.PI, s: 0.9, shirt: "#ffd0d8" }]} />
  </group>
);

// 9) ゲームセンター(クレーンゲームとネオン)
const Arcade: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#14123a" floor="#2a2244" trim="#6a3aff" />
    {[-13, -7.5, -2, 3.5, 9].map((x, i) => (
      <group key={x}>
        <Box p={[x, 1.7, -7.4]} s={[3.6, 3.4, 2.2]} c={["#e24a5a", "#3b8be0", "#4aa86a", "#e8a33a", "#a85ae8"][i]} />
        <Box p={[x, 2.2, -6.28]} s={[3.0, 2.0, 0.05]} c="#cfe6ff" e="#cfe6ff" ei={0.35} />
        {[0, 1, 2, 3].map((k) => <Sph key={k} p={[x - 1.0 + k * 0.66, 1.5 + (k % 2) * 0.1, -6.2]} r={0.28} c={["#ffd0e0", "#fff2b8", "#d0f0ff", "#e0d0ff"][(k + i) % 4]} />)}
        <Box p={[x, 3.7, -6.3]} s={[3.2, 0.4, 0.06]} c="#111" e="#ffffff" ei={0.6 + Math.sin(frame * 0.15 + i) * 0.3} />
      </group>
    ))}
    {Array.from({ length: 8 }).map((_, i) => <Box key={i} p={[-14 + i * 4, 7.4, -8.6]} s={[0.3, 0.3, 0.1]} c="#ff3a8a" e="#ff3a8a" ei={1.2} />)}
    <Pend x={-5} z={-3.4} c="#6a3aff" />
    <Pend x={6} z={-3.4} c="#ff3a8a" />
    <Crowd frame={frame} guests={[{ x: 12.5, z: -4.6, ry: Math.PI + 0.4, s: 0.85, shirt: "#ffd23a" }]} />
  </group>
);

// 10) スキー場のロッジ前(雪山とリフト)
const SkiLodge: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#f4f8ff" />
    {farHills("#e8f0fa", "#d0dcf0")}
    <Cloud x={-10} y={13} z={-40} s={2.2} frame={frame} />
    <Cone p={[-8, 8, -30]} r={14} h={16} c="#f8fbff" seg={6} />
    <Cone p={[16, 6, -28]} r={11} h={12} c="#eef4fc" seg={6} />
    <Box p={[-2, 1.6, -9.4]} s={[12, 3.2, 3.4]} c="#8a5a3a" />
    <Box p={[-2, 3.8, -9.4]} s={[13, 0.8, 4]} c="#f4f8ff" rot={[0, 0, 0]} />
    <Box p={[-2, 1.4, -7.66]} s={[1.2, 2.2, 0.08]} c="#4a2a1a" />
    {[-5.5, 2].map((x) => <Box key={x} p={[x, 2.0, -7.66]} s={[2, 1.2, 0.06]} c="#ffe9a8" e="#ffd890" ei={0.9} />)}
    {[-14, -9].map((x) => <Cone key={x} p={[x, 2.2, -8]} r={1.2} h={4.4} c="#3a6a4a" seg={6} />)}
    <Cyl p={[10, 4, -8]} rt={0.12} h={8} c="#555" />
    <Box p={[10, 7.4, -8]} s={[0.5, 0.5, 0.5]} c="#e24a5a" />
    {[0, 1, 2].map((i) => <Box key={i} p={[7 + i * 1.0, 0.7, -5.2]} s={[0.12, 1.5, 0.05]} c={["#e24a5a", "#3b8be0", "#ffd45e"][i]} rot={[0, 0, 0.1]} />)}
    <Crowd frame={frame} guests={[{ x: 5, z: -3.2, ry: Math.PI, s: 0.9, shirt: "#e24a5a" }, { x: -9, z: -3.6, dir: 1, speed: 0.008, s: 0.85, shirt: "#3b8be0" }]} />
  </group>
);

// 11) 海の家(砂浜と海、パラソル)
const BeachHut: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#f2deb0" />
    {sunnySky(frame)}
    <Box p={[0, 0.02, -24]} s={[120, 0.05, 28]} c="#58b8e8" />
    <Box p={[0, 0.05, -12.4]} s={[120, 0.06, 0.8]} c="#ffffff" />
    <Box p={[-5, 2.0, -7.6]} s={[7, 0.3, 3.4]} c="#e24a5a" />
    <Box p={[-5, 1.0, -7.6]} s={[6.4, 2.0, 2.6]} c="#f4ecd8" />
    <Box p={[-5, 1.5, -6.28]} s={[5.4, 0.9, 0.06]} c="#2a2a2a" />
    {[0, 1, 2].map((i) => <Box key={i} p={[-6.6 + i * 1.6, 1.52, -6.22]} s={[1.2, 0.3, 0.03]} c="#ffd45e" />)}
    {[3, 8].map((x, i) => (
      <group key={x}>
        <Cyl p={[x, 1.8, -5]} rt={0.05} h={3.6} c="#eee" />
        <Cone p={[x, 3.5, -5]} r={2.2} h={0.8} c={["#3b8be0", "#ffd45e"][i]} seg={8} />
        <Box p={[x - 1.2, 0.1, -3.8]} s={[1.4, 0.06, 0.8]} c="#ff8aa8" />
      </group>
    ))}
    <Box p={[-10, 0.5, -4.4]} s={[0.1, 1, 0.1]} c="#a88a68" />
    <Sph p={[-10, 1.2, -4.4]} r={0.5} c="#ff6f9a" sc={[1, 0.5, 1]} />
    <Crowd frame={frame} guests={[{ x: -1, z: -3.4, ry: Math.PI, s: 0.9, shirt: "#ffffff" }, { x: 11, z: -3.2, dir: -1, speed: 0.01, s: 0.85 }]} />
  </group>
);

// 12) カラオケルーム(ソファとモニター、ミラーボール)
const KaraokeRoom: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#2a1a3a" floor="#3a2a4a" trim="#ff5ac0" />
    <Box p={[0, 4.2, -8.7]} s={[9, 5, 0.12]} c="#101018" />
    <Box p={[0, 4.2, -8.6]} s={[8.6, 4.6, 0.04]} c="#1a2a6a" e="#3a6aff" ei={0.6 + Math.sin(frame * 0.12) * 0.2} />
    {[0, 1, 2, 3, 4, 5].map((i) => <Box key={i} p={[-3.5 + i * 1.4, 3.6, -8.52]} s={[0.9, 0.18, 0.02]} c="#ffe9a8" />)}
    <Sph p={[0, 7, -4]} r={0.7} c="#e0e0f0" e="#ffffff" ei={0.8} />
    {Array.from({ length: 6 }).map((_, i) => <Sph key={i} p={[Math.cos(frame * 0.05 + i) * 3.5, 3 + Math.sin(i * 2) * 1.2, -8.4]} r={0.2} c="#ff5ac0" e="#ff5ac0" ei={1.4} />)}
    <Box p={[-10, 0.7, -7]} s={[4, 1.4, 1.6]} c="#c8408a" />
    <Box p={[10, 0.7, -7]} s={[4, 1.4, 1.6]} c="#c8408a" />
    <Box p={[0, 0.5, -5.2]} s={[4, 0.1, 1.6]} c="#2a2a32" />
    {[-1, 0.6].map((x) => <Cyl key={x} p={[x, 0.7, -5.2]} rt={0.1} h={0.3} c="#cfe6ff" />)}
    <Cyl p={[1.6, 0.75, -5.2]} rt={0.04} h={0.4} c="#222" />
    <Sph p={[1.6, 1.0, -5.2]} r={0.1} c="#333" />
    <Pend x={-6} z={-3.4} c="#ff5ac0" />
    <Crowd frame={frame} guests={[{ x: -11, z: -5.8, ry: 0.3, s: 0.85, shirt: "#9ab8ff" }]} />
  </group>
);

// 13) 夕暮れの踏切(遮断機と赤い点滅)
const RailCrossing: React.FC<{ frame: number }> = ({ frame }) => {
  const on = Math.floor(frame / 8) % 2 === 0;
  return (
    <group>
      <Ground c="#8a8a92" />
      <Sph p={[10, 5, -46]} r={4} c="#fff0c0" e="#ffc890" ei={1.6} />
      <Cloud x={-8} y={12} z={-40} s={2.2} frame={frame} c="#ffd0c0" />
      <Skyline z={-30} n={12} seed={5} c="#a8a0b8" lit={0.3} h0={4} />
      <Box p={[0, 0.03, -7]} s={[44, 0.05, 2.4]} c="#6a5a4a" />
      {[-0.7, 0.7].map((dz) => <Box key={dz} p={[0, 0.1, -7 + dz]} s={[44, 0.1, 0.1]} c="#c8c8d0" />)}
      {Array.from({ length: 22 }).map((_, i) => <Box key={i} p={[-21 + i * 2, 0.04, -7]} s={[0.3, 0.06, 2.0]} c="#4a3a2a" />)}
      {[-3.4, 3.4].map((x, i) => (
        <group key={x}>
          <Cyl p={[x, 1.8, -4.4]} rt={0.1} h={3.6} c="#333" />
          <Box p={[x, 3.4, -4.4]} s={[1.5, 0.3, 0.1]} c="#ffffff" />
          {[-0.4, 0.4].map((dx, k) => <Sph key={k} p={[x + dx, 3.4, -4.32]} r={0.17} c="#ff2a2a" e="#ff2a2a" ei={(k === 0) === on ? 2.4 : 0.1} />)}
          <Box p={[x + (i ? -2.2 : 2.2), 1.2, -4.4]} s={[4.4, 0.14, 0.1]} c="#ffd23a" rot={[0, 0, i ? 0.35 : -0.35]} />
        </group>
      ))}
      <Box p={[0, 0.03, -2.4]} s={[44, 0.04, 0.5]} c="#ffd45e" />
      <Lamp x={7} z={-3.6} glow={0.5} />
      <Box p={[-8, 1.4, -9.8]} s={[4, 2.8, 2.4]} c="#6a7a8a" />
      <Crowd frame={frame} guests={[{ x: -1.6, z: -3.0, ry: Math.PI, s: 0.9, shirt: "#e8a8b8" }]} />
    </group>
  );
};

// 14) 和室の茶屋(障子と縁側、庭の石灯籠)
const TeaHouse: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#e8dcc0" floor="#b8a46a" trim="#5a3a22" />
    {Array.from({ length: 14 }).map((_, i) => <Box key={i} p={[-17 + i * 2.6, 0.02, -3]} s={[0.04, 0.02, 14]} c="#9a8654" />)}
    {[-10, -3.5, 3, 9.5].map((x, i) => (
      <group key={x}>
        <Box p={[x, 3.6, -8.7]} s={[5.6, 5.6, 0.1]} c="#fffaf0" />
        {[0, 1, 2, 3].map((k) => <Box key={k} p={[x - 2.1 + k * 1.4, 3.6, -8.6]} s={[0.07, 5.6, 0.04]} c="#5a3a22" />)}
        {[0, 1, 2, 3].map((k) => <Box key={k} p={[x, 1.6 + k * 1.4, -8.6]} s={[5.6, 0.07, 0.04]} c="#5a3a22" />)}
      </group>
    ))}
    <Box p={[0, 0.7, -5]} s={[5, 0.12, 2.4]} c="#7a5230" />
    {[-1.9, 1.9].map((x) => <Box key={x} p={[x, 0.33, -5]} s={[0.2, 0.66, 2.0]} c="#5a3a22" />)}
    <Cyl p={[-1, 0.95, -5]} rt={0.18} h={0.3} c="#4a7a5a" />
    <Cyl p={[1, 0.88, -5]} rt={0.12} h={0.16} c="#ffffff" />
    <Steam x={-1} y={1.15} z={-5} frame={frame} n={3} />
    {[-8, 8].map((x) => <Lantern key={x} x={x} y={6} z={-3.4} c="#e24a5a" s={1.2} />)}
    <Box p={[11, 0.3, -5]} s={[1.6, 0.4, 1.6]} c="#c8b890" />
    <Crowd frame={frame} guests={[{ x: -6, z: -5.6, ry: 0.3, s: 0.9, shirt: "#6a4a7a" }]} />
  </group>
);

// 15) 空港ロビー(出発案内板とスーツケース)
const AirportLobby: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#eef2f8" floor="#d4d8e0" trim="#8a92a8" />
    <Win x={0} y={4.4} z={-8.7} w={20} h={5} c="#cfe6fa" e={0.8} fr="#8a92a8" />
    <Box p={[3, 2.2, -11]} s={[9, 1.8, 2]} c="#f8f8ff" />
    <Box p={[3, 3.8, -11]} s={[5, 1.2, 1.2]} c="#3b8be0" />
    <Box p={[-9, 7.2, -4]} s={[6, 1.2, 0.2]} c="#101828" />
    {[0, 1, 2].map((i) => <Box key={i} p={[-9, 7.5 - i * 0.3, -3.88]} s={[5, 0.12, 0.02]} c={["#ffd23a", "#ffffff", "#7fe08a"][i]} e={["#ffd23a", "#ffffff", "#7fe08a"][i]} ei={0.9} />)}
    {[-4, 0, 4].map((x, i) => (
      <group key={x}>
        <Box p={[x + 8, 0.7, -4.6]} s={[0.9, 1.3, 0.5]} c={["#3b8be0", "#e24a5a", "#4a9a6a"][i]} />
        <Box p={[x + 8, 1.5, -4.6]} s={[0.4, 0.15, 0.1]} c="#555" />
      </group>
    ))}
    {Array.from({ length: 6 }).map((_, i) => <Box key={i} p={[-12 + i * 1.8, 0.4, -6.2]} s={[1.5, 0.8, 0.9]} c="#4a4a56" />)}
    <Ceil xs={[-10, -3, 4, 11]} />
    <Crowd frame={frame} guests={[{ x: -7, z: -3.6, dir: 1, speed: 0.01, s: 0.85, shirt: "#e8a33a" }, { x: 4, z: -3.2, ry: Math.PI, s: 0.9, shirt: "#9ab8d8" }]} />
  </group>
);

// 16) 山の登山道(杉の森と木の道しるべ)
const MountainTrail: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#8a7a5a" />
    {sunnySky(frame)}
    {farHills("#6a9a7a", "#8ab49a")}
    {[-18, -12, -6, 0, 6, 12, 18].map((x, i) => <Tree key={x} x={x} z={-11 - (i % 2) * 2} s={1.9} pine />)}
    <Box p={[0, 0.04, -4]} s={[34, 0.05, 2.6]} c="#a8946a" />
    {[0, 1, 2, 3, 4].map((i) => <Box key={i} p={[-9 + i * 4.2, 0.1, -5.6]} s={[0.9, 0.3, 0.6]} c="#7a7a7a" />)}
    <Box p={[7, 1.2, -5.2]} s={[0.2, 2.4, 0.2]} c="#6a4a2a" />
    <Box p={[7.4, 2.1, -5.2]} s={[1.6, 0.5, 0.1]} c="#c8a06a" />
    <Box p={[7.2, 1.5, -5.2]} s={[1.4, 0.45, 0.1]} c="#c8a06a" />
    <Cyl p={[-6, 0.5, -3]} rt={0.3} h={1} c="#6a4a2a" />
    <Box p={[-4.5, 0.6, -3.2]} s={[0.7, 1.0, 0.4]} c="#e24a5a" />
    <Cloud x={14} y={11} z={-38} s={1.8} frame={frame} />
    <Crowd frame={frame} guests={[{ x: -2.4, z: -3.2, ry: Math.PI, s: 0.9, shirt: "#e8a33a" }]} />
  </group>
);

// 17) 灯台のある岬(夜の海と星)
const Lighthouse: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#2a3a3a" />
    <Box p={[0, 0.02, -24]} s={[120, 0.05, 28]} c="#0a2a5a" />
    <Stars frame={frame} n={60} />
    <Moon x={-12} y={13} />
    <Cyl p={[6, 4.5, -10]} rt={0.9} rb={1.4} h={9} c="#f4f4f4" />
    {[2, 4.4, 6.8].map((y) => <Cyl key={y} p={[6, y, -10]} rt={1.05 - y * 0.02} h={0.6} c="#e24a5a" />)}
    <Box p={[6, 9.3, -10]} s={[2, 0.3, 2]} c="#333" />
    <Cyl p={[6, 9.9, -10]} rt={0.6} h={1.0} c="#ffe9a8" e="#fff2b8" ei={2.4} />
    <Cone p={[6, 10.9, -10]} r={0.9} h={0.7} c="#e24a5a" />
    <Box p={[-4.5 + Math.sin(frame * 0.04) * 0.5, 7, -6]} s={[12, 0.3, 0.3]} c="#fff2b8" op={0.3} rot={[0, 0, 0.1]} />
    <Fence x1={-12} x2={3} z={-6} h={1.1} c="#cfcfd8" />
    <Bench x={-6} z={-4.4} w={2.6} />
    <Lamp x={0} z={-4.8} glow={0.9} />
    <Box p={[-16, 0.3, -9]} s={[6, 0.8, 3]} c="#3a4a4a" />
    <Crowd frame={frame} guests={[{ x: 2.8, z: -3.2, ry: Math.PI, s: 0.9, shirt: "#a8b8ff" }]} />
  </group>
);

// 18) ホテルのピアノラウンジ(グランドピアノとシャンデリア)
const PianoLounge: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#3a1a22" floor="#5a3a2a" trim="#c8a040" />
    {[-12, -4, 4, 12].map((x) => <Box key={x} p={[x, 4.2, -8.7]} s={[0.5, 7, 0.3]} c="#c8a040" />)}
    {[-8, 8].map((x) => <Win key={x} x={x} y={4.4} z={-8.6} w={4.4} h={5} c="#14183a" e={0.6} fr="#c8a040" />)}
    <Skyline z={-30} n={10} seed={9} c="#2a2a5a" lit={0.9} h0={5} />
    <Box p={[0, 1.0, -6.2]} s={[4.4, 0.2, 2.6]} c="#111" />
    {[-1.8, 1.8].map((x) => <Cyl key={x} p={[x, 0.5, -6.2]} rt={0.1} h={1} c="#111" />)}
    <Box p={[0, 1.5, -6.9]} s={[4.4, 0.9, 0.1]} c="#111" rot={[-0.5, 0, 0]} />
    <Box p={[0, 1.15, -5.2]} s={[3.4, 0.14, 0.5]} c="#ffffff" />
    {Array.from({ length: 6 }).map((_, i) => <Box key={i} p={[-1.4 + i * 0.56, 1.24, -5.2]} s={[0.1, 0.06, 0.44]} c="#111" />)}
    <Cyl p={[0, 7.2, -4]} rt={0.05} h={1.6} c="#c8a040" />
    {Array.from({ length: 8 }).map((_, i) => <Sph key={i} p={[Math.cos((i / 8) * 6.28) * 1.5, 6.3, -4 + Math.sin((i / 8) * 6.28) * 1.5]} r={0.16} c="#fff2c2" e="#ffd37a" ei={2.4} />)}
    {[-9, 9].map((x) => <group key={x}><Cyl p={[x, 0.5, -5]} rt={0.7} h={0.1} c="#c8a040" /><Cyl p={[x, 0.25, -5]} rt={0.08} h={0.5} c="#6a4a1a" /><Sph p={[x + 1.2, 0.5, -5]} r={0.55} c="#8a2a3a" sc={[1, 0.8, 1]} /></group>)}
    <Crowd frame={frame} guests={[{ x: 0, z: -7.4, ry: 0, s: 0.9, shirt: "#f4f4f4" }]} />
  </group>
);

export const P6_PLACES = ["meeting_room", "terrace_cafe", "bowling_alley", "art_gallery", "cooking_studio", "tennis_court", "laundromat", "pancake_diner", "arcade", "ski_lodge", "beach_hut", "karaoke_room", "rail_crossing", "tea_house", "airport_lobby", "mountain_trail", "lighthouse", "piano_lounge"] as const;
export type P6Place = (typeof P6_PLACES)[number];

type Look = { bg: string; fog: string; amb: number; ambColor: string; dir: number; dirColor: string; dirPos: V3 };
const NIGHT = (bg: string, amb = 0.95): Look => ({ bg, fog: bg, amb, ambColor: "#b0b8ff", dir: 1.1, dirColor: "#dfe4ff", dirPos: [0, 8, 12] });
const INDOOR = (bg: string, ambColor: string, dirColor: string): Look => ({ bg, fog: bg, amb: 1.0, ambColor, dir: 1.0, dirColor, dirPos: [0, 7, 11] });
const DUSK = (bg: string, fog: string): Look => ({ bg, fog, amb: 0.95, ambColor: "#ffd9c0", dir: 1.2, dirColor: "#ffb888", dirPos: [8, 7, 10] });
const DAY = (bg: string, fog: string): Look => ({ bg, fog, amb: 1.0, ambColor: "#ffffff", dir: 1.4, dirColor: "#fff6e0", dirPos: [-6, 12, 10] });
export const P6_LOOK: Record<P6Place, Look> = {
  meeting_room: INDOOR("#e6e8ee", "#ffffff", "#ffffff"),
  terrace_cafe: DAY("#bfe6fa", "#dcf0fa"),
  bowling_alley: INDOOR("#1c1a3a", "#d0c0ff", "#ffd0f0"),
  art_gallery: INDOOR("#f2efe8", "#ffffff", "#fff8ec"),
  cooking_studio: INDOOR("#fbf3e2", "#fff4e0", "#fff6e8"),
  tennis_court: DAY("#b8e0fa", "#d8f0fa"),
  laundromat: INDOOR("#e8f2f4", "#ffffff", "#ffffff"),
  pancake_diner: INDOOR("#ffe9d0", "#fff0dc", "#fff2e0"),
  arcade: INDOOR("#14123a", "#c0b8ff", "#ffc8f0"),
  ski_lodge: DAY("#cfe4fa", "#e4f0fc"),
  beach_hut: DAY("#a8dcfa", "#d0eefa"),
  karaoke_room: INDOOR("#2a1a3a", "#e0b8ff", "#ffc0e8"),
  rail_crossing: DUSK("#f2a888", "#f6c0a0"),
  tea_house: INDOOR("#e8dcc0", "#fff4e0", "#fff6e8"),
  airport_lobby: INDOOR("#eef2f8", "#ffffff", "#ffffff"),
  mountain_trail: DAY("#bfe6fa", "#dcf0fa"),
  lighthouse: NIGHT("#0a1030", 1.05),
  piano_lounge: INDOOR("#3a1a22", "#ffd0a0", "#ffc890"),
};
export const Backdrop6: React.FC<{ place: P6Place; frame: number }> = ({ place, frame }) => {
  switch (place) {
    case "meeting_room": return <MeetingRoom frame={frame} />;
    case "terrace_cafe": return <TerraceCafe frame={frame} />;
    case "bowling_alley": return <BowlingAlley frame={frame} />;
    case "art_gallery": return <ArtGallery frame={frame} />;
    case "cooking_studio": return <CookingStudio frame={frame} />;
    case "tennis_court": return <TennisCourt frame={frame} />;
    case "laundromat": return <Laundromat frame={frame} />;
    case "pancake_diner": return <PancakeDiner frame={frame} />;
    case "arcade": return <Arcade frame={frame} />;
    case "ski_lodge": return <SkiLodge frame={frame} />;
    case "beach_hut": return <BeachHut frame={frame} />;
    case "karaoke_room": return <KaraokeRoom frame={frame} />;
    case "rail_crossing": return <RailCrossing frame={frame} />;
    case "tea_house": return <TeaHouse frame={frame} />;
    case "airport_lobby": return <AirportLobby frame={frame} />;
    case "mountain_trail": return <MountainTrail frame={frame} />;
    case "lighthouse": return <Lighthouse frame={frame} />;
    case "piano_lounge": return <PianoLounge frame={frame} />;
  }
};
