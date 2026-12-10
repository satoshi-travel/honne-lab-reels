// 20261209_001「初デート後の連絡タイミング」用の場所セット(18か所・すべて別の場所)。
// 各場所に: 空/遠景・中景・手前の小道具・人の気配 を入れる。
import React from "react";
import { Box, Cyl, Sph, Cone, Ground, Tree, Hedge, Bench, Vending, Bin, Lamp, Kiosk, Bunting, Fence, Cloud, Crowd, sunnySky, farHills } from "./Places2";
import { Bld, Skyline, Stars, Moon, Lantern, Planter, Bicycle, Car, rnd } from "./Places3";

type V3 = [number, number, number];

export const Room: React.FC<{ wall: string; floor: string; trim?: string; z?: number }> = ({ wall, floor, trim = "#8a6a4a", z = -9 }) => (
  <group>
    <Ground c={floor} />
    <Box p={[0, 4, z]} s={[40, 8, 0.4]} c={wall} />
    <Box p={[0, 0.15, z + 0.3]} s={[40, 0.3, 0.2]} c={trim} />
    <Box p={[0, 8.05, z + 2]} s={[40, 0.2, 6]} c={trim} />
  </group>
);
export const Win: React.FC<{ x: number; y: number; z: number; w: number; h: number; c?: string; e?: number; fr?: string }> = ({ x, y, z, w, h, c = "#bfe0f5", e = 0.4, fr = "#5a4a3a" }) => (
  <group>
    <Box p={[x, y, z]} s={[w + 0.24, h + 0.24, 0.08]} c={fr} />
    <Box p={[x, y, z + 0.03]} s={[w, h, 0.05]} c={c} e={c} ei={e} />
    <Box p={[x, y, z + 0.07]} s={[0.06, h, 0.03]} c={fr} />
    <Box p={[x, y, z + 0.07]} s={[w, 0.06, 0.03]} c={fr} />
  </group>
);
export const Pend: React.FC<{ x: number; y?: number; z: number; c?: string }> = ({ x, y = 4.6, z, c = "#e2a23a" }) => (
  <group>
    <Cyl p={[x, y + 1.6, z]} rt={0.01} h={3.2} c="#444" seg={4} />
    <Cone p={[x, y, z]} r={0.5} h={0.4} c={c} />
    <Sph p={[x, y - 0.15, z]} r={0.18} c="#fff2c2" e="#ffd37a" ei={2.4} />
  </group>
);
export const Ceil: React.FC<{ xs?: number[] }> = ({ xs = [-8, -2, 4, 10] }) => (
  <group>{xs.map((x) => <Box key={x} p={[x, 7.7, -4]} s={[3, 0.1, 0.5]} c="#ffffff" e="#fff6e0" ei={1.2} />)}</group>
);
const Stripes: React.FC<{ c: string; z?: number }> = ({ c, z = -3 }) => (
  <group>{Array.from({ length: 12 }).map((_, i) => <Box key={i} p={[-16 + i * 2.9, 0.02, z]} s={[0.05, 0.02, 14]} c={c} />)}</group>
);
export const Steam: React.FC<{ x: number; y: number; z: number; frame: number; n?: number }> = ({ x, y, z, frame, n = 3 }) => (
  <group>
    {Array.from({ length: n }).map((_, i) => {
      const u = (frame * 0.012 + i / n) % 1;
      return <Sph key={i} p={[x + Math.sin(u * 6 + i) * 0.12, y + u * 1.1, z]} r={0.1 + u * 0.14} c="#f4f6fa" e="#f4f6fa" ei={0.3} />;
    })}
  </group>
);


const Nbld = (seed: number, c = "#2a3050") => <Skyline z={-32} n={12} seed={seed} c={c} lit={0.9} h0={5} />;

// 1) 夜の駅前広場(時計塔・ロータリー・バス)
const PlazaClock: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#4a4a58" />
    <Stars frame={frame} /><Moon x={-14} y={16} />
    {Nbld(2)}
    <Box p={[0, 0.06, -6]} s={[44, 0.1, 5]} c="#3a3a46" />
    {Array.from({ length: 10 }).map((_, i) => <Box key={i} p={[-18 + i * 4, 0.12, -6]} s={[1.6, 0.02, 0.2]} c="#e8e8c0" />)}
    <Box p={[9, 1.5, -9]} s={[6, 3, 2.2]} c="#e24a5a" /><Box p={[9, 1.8, -7.88]} s={[5.2, 0.9, 0.04]} c="#bfe0ff" e="#ffe9a8" ei={0.6} />
    <Cyl p={[-9, 2.2, -8]} rt={0.4} h={4.4} c="#8a8a98" /><Cyl p={[-9, 5.0, -8]} rt={1.3} h={0.4} c="#f4f4f4" rot={[Math.PI / 2, 0, 0]} e="#fff6d0" ei={0.9} />
    <Box p={[-9, 5.0, -7.7]} s={[0.08, 1.0, 0.04]} c="#222" rot={[0, 0, 0.5]} /><Box p={[-9, 5.0, -7.7]} s={[0.08, 0.7, 0.04]} c="#222" rot={[0, 0, -1.2]} />
    <Lamp x={-3.4} z={-3.4} glow={1.2} /><Lamp x={6} z={-3.4} glow={1.2} />
    <Bench x={2} z={-3.6} w={2.6} />
    <Planter x={-13} z={-4} s={1.3} /><Planter x={13} z={-4.5} s={1.3} />
    <Crowd frame={frame} guests={[{ x: -4, z: -2.6, ry: Math.PI, s: 0.9, shirt: "#9ab8d8" }, { x: 12, z: -3.2, dir: -1, speed: 0.01, s: 0.85 }]} />
  </group>
);

// 2) 店先の提灯とのれん(夜)
const DoorLantern: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#5a4a40" />
    <Box p={[0, 4, -9]} s={[40, 8, 0.4]} c="#2a1e1a" />
    <Box p={[-4, 2.2, -8.6]} s={[7, 4.4, 0.3]} c="#6a4a30" />
    <Box p={[-4, 2.0, -8.3]} s={[5.6, 3.6, 0.08]} c="#ffe3a8" e="#ffc860" ei={0.8} />
    {[-6, -4, -2].map((x, i) => <Box key={x} p={[x, 3.6, -8.2]} s={[1.6, 1.8, 0.04]} c={["#e8dcc0", "#2a3a6a", "#e8dcc0"][i]} />)}
    <Box p={[-4, 4.8, -8.2]} s={[6.4, 0.5, 0.1]} c="#e8dcc0" />
    {[-12, -8, 0, 4, 8, 12].map((x, i) => <Lantern key={x} x={x} y={5.2 - (i % 2) * 0.4} z={-6.4} c={i % 2 ? "#ff5a4a" : "#ffb03a"} s={1.1} />)}
    <Box p={[8, 2.4, -8.7]} s={[5, 4.8, 0.2]} c="#3a2a22" /><Box p={[8, 3.4, -8.5]} s={[3.6, 1.2, 0.06]} c="#ffd23a" e="#ffd23a" ei={0.6} />
    <Bicycle x={-11} z={-5} ry={0.3} c="#3b8be0" /><Bin x={11.5} z={-4.4} />
    <Box p={[0, 0.7, -5.4]} s={[0.4, 1.4, 0.4]} c="#6a5a4a" />
    <Crowd frame={frame} guests={[{ x: 3.4, z: -3.2, ry: Math.PI, s: 0.9, shirt: "#e8a8b8" }]} />
  </group>
);

// 3) 夜のバスの車内(つり革と窓の街あかり)
const NightBus: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#cfd4de" floor="#4a4a52" trim="#7a8090" />
    {[-12, -5, 2, 9].map((x) => <Win key={x} x={x} y={4.6} z={-8.7} w={5} h={3} c="#1a2048" e={0.6} fr="#7a8090" />)}
    {Array.from({ length: 16 }).map((_, i) => <Box key={i} p={[-15 + ((i * 2.6 + frame * 0.18) % 36), 4.4 + (i % 3) * 0.5, -8.6]} s={[0.5, 0.5, 0.03]} c="#ffe9a8" e="#ffd98a" ei={1.2} />)}
    {[-10, -4, 2, 8].map((x) => <group key={x}><Cyl p={[x, 6.2, -5]} rt={0.04} h={2.6} c="#aaa" /><Cyl p={[x, 4.9, -5]} rt={0.3} rb={0.3} h={0.08} c="#e8a33a" rot={[Math.PI / 2, 0, 0]} /></group>)}
    <Box p={[0, 7.6, -6]} s={[34, 0.1, 0.5]} c="#ffffff" e="#fff6e0" ei={1.2} />
    {[-9, 6].map((x) => <group key={x}><Box p={[x, 0.7, -7.6]} s={[5, 0.5, 1.4]} c="#3b6ac0" /><Box p={[x, 1.6, -8.2]} s={[5, 1.4, 0.3]} c="#3b6ac0" /></group>)}
    <Box p={[11.5, 3.2, -8.5]} s={[1.6, 0.5, 0.1]} c="#111" e="#ff9a3a" ei={0.9} />
    <Crowd frame={frame} guests={[{ x: -3, z: -5.6, ry: Math.PI, s: 0.9, shirt: "#5a7ab0" }]} />
  </group>
);

// 4) 夜の部屋の机(スマホ・デスクライト・参考書の山)
const DeskNight: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#3a3f5a" floor="#6a5040" trim="#2a2030" />
    <Win x={-8} y={4.6} z={-8.7} w={5} h={4} c="#14183a" e={0.5} fr="#2a2030" />
    <Stars n={12} frame={frame} y0={3.4} z={-8.5} />
    <Box p={[4, 1.6, -7.4]} s={[10, 0.25, 3.6]} c="#8a6a4a" />
    {[-0.6, 8.6].map((x) => <Box key={x} p={[x, 0.8, -7.4]} s={[0.3, 1.6, 3.2]} c="#6a4a2a" />)}
    <Box p={[4.2, 1.85, -7.4]} s={[1.2, 0.1, 2.2]} c="#14161e" rot={[0, 0.3, 0]} /><Box p={[4.2, 1.92, -7.4]} s={[1.0, 0.02, 2.0]} c="#6a9aff" e="#6a9aff" ei={1.2} rot={[0, 0.3, 0]} />
    <Cyl p={[7.6, 2.2, -8.2]} rt={0.05} h={1.2} c="#222" /><Cone p={[7.6, 3.1, -8.1]} r={0.7} h={0.5} c="#e2a23a" seg={8} /><Sph p={[7.6, 2.8, -8.1]} r={0.2} c="#fff2c2" e="#ffd37a" ei={2.4} />
    {[0, 1, 2, 3].map((i) => <Box key={i} p={[0.8, 1.9 + i * 0.16, -7.8]} s={[1.6 - i * 0.1, 0.14, 1.1]} c={["#c84a4a", "#3b8be0", "#e8c23a", "#4aa86a"][i]} />)}
    <Cyl p={[1.0, 2.1, -6.2]} rt={0.22} h={0.34} c="#f4f4f4" /><Steam x={1.0} y={2.3} z={-6.2} frame={frame} n={3} />
    <Box p={[-12.5, 4.0, -8.5]} s={[0.1, 3.4, 4]} c="#4a4a6a" /><Box p={[12, 1.0, -8.3]} s={[3.2, 2.0, 2.2]} c="#4a4a6a" /><Sph p={[12, 2.4, -8.3]} r={1.0} c="#c8a0a8" />
    <Crowd frame={frame} guests={[{ x: -3.6, z: -4.4, ry: Math.PI, s: 0.9, shirt: "#e8a8b8" }]} />
  </group>
);

// 5) 教室型の大きな講義室(階段状の机と黒板)
const LectureHall: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#e8e4d8" floor="#b49a72" trim="#5a3a22" />
    <Box p={[0, 4.2, -8.7]} s={[18, 4.4, 0.12]} c="#2a4a3a" /><Box p={[0, 6.55, -8.6]} s={[18.6, 0.3, 0.2]} c="#5a3a22" />
    <Box p={[-3, 4.4, -8.6]} s={[5, 0.07, 0.03]} c="#f4f4f4" /><Box p={[2, 3.6, -8.6]} s={[4, 0.07, 0.03]} c="#ffe08a" />
    {[0, 1, 2].map((r) => <group key={r}>
      <Box p={[0, 0.3 + r * 0.45, -7.4 + r * 0.0]} s={[30, 0.3 + r * 0.9, 0.1]} c="#a08060" op={0.0} />
      {Array.from({ length: 9 }).map((_, k) => <Box key={k} p={[-14 + k * 3.5, 1.0 + r * 0.6, -7.2 - r * 0.9]} s={[1.6, 0.14, 0.9]} c="#8a6a4a" />)}
      {Array.from({ length: 9 }).map((_, k) => <Box key={"c" + k} p={[-14 + k * 3.5, 0.55 + r * 0.6, -6.5 - r * 0.9]} s={[0.9, 0.12, 0.8]} c={["#3b8be0", "#e8a33a", "#4aa86a"][(k + r) % 3]} />)}
    </group>)}
    <Ceil xs={[-10, -3, 4, 11]} />
    <Crowd frame={frame} guests={[{ x: -9, z: -5, ry: Math.PI, s: 0.85, shirt: "#9ab8d8" }, { x: 8, z: -5, ry: Math.PI, s: 0.85, shirt: "#e8b86a" }, { x: 12, z: -6, ry: Math.PI, s: 0.85, shirt: "#8ac0a0" }]} />
  </group>
);

// 6) 時計店(壁じゅうの時計と振り子)
const ClockShop: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#6a4a32" floor="#c8a878" trim="#3a2412" />
    {Array.from({ length: 12 }).map((_, i) => {
      const x = -13 + (i % 6) * 5.2, y = 6.2 - Math.floor(i / 6) * 3.2;
      const a = frame * 0.02 * (1 + (i % 3));
      return <group key={i}>
        <Cyl p={[x, y, -8.5]} rt={1.1} h={0.2} c="#f8f4e8" rot={[Math.PI / 2, 0, 0]} /><Cyl p={[x, y, -8.4]} rt={1.2} rb={1.2} h={0.1} c="#3a2412" rot={[Math.PI / 2, 0, 0]} />
        <Box p={[x, y + 0.3, -8.38]} s={[0.06, 0.8, 0.03]} c="#222" rot={[0, 0, a]} /><Box p={[x, y + 0.2, -8.38]} s={[0.06, 0.55, 0.03]} c="#222" rot={[0, 0, a * 0.2]} />
      </group>;
    })}
    <Box p={[11.5, 3.4, -7.6]} s={[2.4, 6.8, 1.2]} c="#4a2e1a" /><Cyl p={[11.5, 5.4, -6.95]} rt={0.7} h={0.1} c="#f8f4e8" rot={[Math.PI / 2, 0, 0]} />
    <Box p={[11.5, 2.4 + Math.sin(frame * 0.12) * 0.0, -6.95]} s={[0.1, 2.0, 0.04]} c="#c8a040" rot={[0, 0, Math.sin(frame * 0.12) * 0.25]} /><Sph p={[11.5 + Math.sin(frame * 0.12) * 0.5, 1.5, -6.9]} r={0.35} c="#c8a040" />
    <Box p={[-4, 0.95, -5.8]} s={[10, 0.2, 2.2]} c="#8a6a4a" /><Box p={[-4, 0.45, -5.8]} s={[9.6, 0.9, 2.0]} c="#5a3a22" />
    {[-7, -4, -1].map((x, i) => <group key={x}><Cyl p={[x, 1.12, -5.8]} rt={0.4} h={0.12} c="#e8dcc0" rot={[Math.PI / 2, 0, 0]} /><Cyl p={[x, 1.1, -5.8]} rt={0.5} h={0.08} c={["#c8a040", "#b0b8c8", "#e8a8a0"][i]} rot={[Math.PI / 2, 0, 0]} /></group>)}
    <Pend x={-8} z={-4} /><Pend x={2} z={-4} />
    <Crowd frame={frame} guests={[{ x: 5.5, z: -4.2, ry: Math.PI, s: 0.9, shirt: "#e8dcc0" }]} />
  </group>
);

// 7) 深夜のキッチン(冷蔵庫・ポット・壁の時計は0時)
const MidnightKitchen: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#34384a" floor="#7a6a5a" trim="#1a1c28" />
    <Box p={[-10, 3.4, -8.4]} s={[3.4, 6.8, 1.6]} c="#e8ecf0" /><Box p={[-10, 4.6, -7.55]} s={[0.1, 1.6, 0.1]} c="#8a9098" /><Box p={[-10, 1.8, -7.55]} s={[0.1, 1.2, 0.1]} c="#8a9098" />
    <Box p={[-4, 1.7, -8.2]} s={[9, 3.4, 1.8]} c="#c8b08a" /><Box p={[-4, 3.5, -8.2]} s={[9.4, 0.2, 2.0]} c="#f4f0e8" />
    <Box p={[-4, 6, -8.6]} s={[9, 1.6, 1.0]} c="#c8b08a" />
    <Box p={[-2, 4.0, -7.2]} s={[1.0, 0.8, 0.7]} c="#eeeeee" /><Cyl p={[-5.5, 4.1, -7.2]} rt={0.4} h={0.9} c="#e24a5a" /><Steam x={-5.5} y={4.6} z={-7.2} frame={frame} n={3} />
    <Cyl p={[7, 6.2, -8.6]} rt={1.2} h={0.2} c="#f8f4e8" rot={[Math.PI / 2, 0, 0]} /><Box p={[7, 6.2, -8.45]} s={[0.07, 0.9, 0.03]} c="#222" /><Box p={[7, 6.2, -8.45]} s={[0.07, 0.7, 0.03]} c="#222" />
    <Box p={[7.6, 1.0, -7]} s={[4, 0.15, 2.2]} c="#a88a68" />{[6, 9.2].map((x) => <Box key={x} p={[x, 0.5, -7]} s={[0.2, 1.0, 2]} c="#7a5a3a" />)}
    <Box p={[7.6, 1.2, -7]} s={[1.2, 0.2, 0.9]} c="#14161e" /><Box p={[7.6, 1.32, -7]} s={[1.0, 0.02, 0.7]} c="#6a9aff" e="#6a9aff" ei={1.0} />
    <Win x={2.5} y={5} z={-8.6} w={2.6} h={2.4} c="#14183a" e={0.5} fr="#1a1c28" />
    <Crowd frame={frame} guests={[{ x: -1.8, z: -4.6, ry: Math.PI, s: 0.9, shirt: "#c8b0e0" }]} />
  </group>
);

// 8) 朝の寝室(カーテンから朝日・目覚まし・ベッド)
const MorningRoom: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#fbefe0" floor="#d8b88a" trim="#a8845a" />
    <Win x={-6} y={4.6} z={-8.7} w={6} h={4.6} c="#fff0b0" e={1.6} fr="#c8a878" />
    <Box p={[-9.6, 4.6, -8.5]} s={[1.6, 5.4, 0.2]} c="#f4b8c4" /><Box p={[-2.4, 4.6, -8.5]} s={[1.6, 5.4, 0.2]} c="#f4b8c4" />
    <Box p={[-6, 4.6, -6]} s={[0.1, 0.1, 0.1]} c="#fff" op={0.0} />
    <Box p={[7.5, 0.7, -7.2]} s={[7, 1.0, 4.4]} c="#f4f0f8" /><Box p={[7.5, 1.4, -7.2]} s={[6.6, 0.5, 4.0]} c="#c8d8f4" /><Box p={[10.2, 1.8, -7.2]} s={[1.6, 0.4, 1.8]} c="#ffffff" /><Box p={[7.5, 2.8, -9.2]} s={[7.4, 3.2, 0.3]} c="#a8845a" />
    <Box p={[1.8, 0.8, -7.0]} s={[1.3, 1.6, 1.2]} c="#a8845a" /><Cyl p={[1.8, 1.8, -7.0]} rt={0.4} h={0.4} c="#e24a5a" rot={[Math.PI / 2, 0, 0]} /><Cyl p={[1.8, 1.8, -6.78]} rt={0.3} h={0.04} c="#fff" rot={[Math.PI / 2, 0, 0]} />
    <Box p={[2.5, 1.7, -6.9]} s={[0.5, 0.06, 0.8]} c="#14161e" /><Box p={[2.5, 1.74, -6.9]} s={[0.44, 0.02, 0.7]} c="#6a9aff" e="#6a9aff" ei={1.0} />
    <Planter x={-12.5} z={-6.5} s={1.3} /><Box p={[0, 0.02, -4.4]} s={[6, 0.04, 3.2]} c="#f4c8c8" />
    {Array.from({ length: 6 }).map((_, i) => <Sph key={i} p={[-6 + Math.sin(i * 2.1 + frame * 0.02) * 3, 1 + ((frame * 0.01 + i * 0.37) % 1) * 4, -6]} r={0.05} c="#fff6c0" e="#fff6c0" ei={1.2} />)}
    <Crowd frame={frame} guests={[{ x: -3.2, z: -3.6, ry: Math.PI, s: 0.9, shirt: "#fff2d8" }]} />
  </group>
);

// 9) 朝の並木のサイクリングロード
const BikePath: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#8ac07a" />{sunnySky(frame)}{farHills("#9cc2a0", "#b4d4b0")}
    <Box p={[0, 0.04, -4.6]} s={[44, 0.06, 4]} c="#d0987a" />
    {Array.from({ length: 10 }).map((_, i) => <Box key={i} p={[-18 + i * 4, 0.09, -4.6]} s={[1.6, 0.02, 0.14]} c="#ffffff" />)}
    {[-16, -9, -2, 5, 12, 19].map((x, i) => <Tree key={x} x={x} z={-8.4 + (i % 2)} s={1.4 + (i % 3) * 0.15} c={i % 2 ? "#6fc060" : "#4fa050"} />)}
    <Hedge x={-6} z={-6.8} w={8} /><Hedge x={10} z={-6.8} w={7} />
    <Bicycle x={9} z={-3.6} ry={Math.PI / 2} c="#e8a33a" basket /><Bicycle x={-10} z={-3.2} ry={0.2} c="#3b8be0" />
    <Lamp x={-4.6} z={-6} glow={0.2} /><Bin x={4.4} z={-6} />
    <Box p={[13, 1.2, -9.5]} s={[5, 2.4, 0.2]} c="#f4f0e8" /><Box p={[13, 1.5, -9.38]} s={[4.2, 0.8, 0.04]} c="#4a8a6a" />
    <Crowd frame={frame} guests={[{ x: 0, z: -3, dir: 1, speed: 0.022, s: 0.85, shirt: "#f0c04a" }, { x: -2.6, z: -2.6, ry: Math.PI, s: 0.9, shirt: "#ffb88a" }]} />
  </group>
);

// 10) 朝のベーグル屋台とテーブル
const BagelStand: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#d8d0c0" />{sunnySky(frame)}
    <Bld x={-10} z={-14} w={10} h={9} c="#f0d8c8" wc="#bfe0ff" roof="#a85a3a" /><Bld x={8} z={-15} w={12} h={11} c="#d8e4ee" wc="#bfe0ff" roof="#6a7a8a" />
    <Kiosk x={-3} z={-6.4} c1="#f4a83a" c2="#ffffff" w={4.2} />
    {[0, 1, 2, 3, 4].map((i) => <Cyl key={i} p={[-4.6 + i * 0.8, 1.55, -6.2]} rt={0.28} h={0.12} c="#d8a050" rot={[Math.PI / 2, 0, 0]} />)}
    {[6, 10].map((x) => <group key={x}><Cyl p={[x, 0.9, -5.6]} rt={0.7} h={0.08} c="#f4ecd8" /><Cyl p={[x, 0.45, -5.6]} rt={0.1} h={0.9} c="#777" /><Cyl p={[x + 0.2, 1.0, -5.6]} rt={0.16} h={0.2} c="#fff" /></group>)}
    <Tree x={-13} z={-6.5} s={1.2} /><Bicycle x={13} z={-4} ry={0.4} c="#e24a5a" basket /><Bunting x1={-8} x2={2} y={3.6} z={-5.2} />
    <Crowd frame={frame} guests={[{ x: -6.5, z: -3.4, ry: Math.PI, s: 0.9, shirt: "#9ab8d8" }, { x: 12, z: -2.6, dir: -1, speed: 0.012, s: 0.85 }]} />
  </group>
);

// 11) 郵便局(窓口とポストの列)
const PostOffice: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#f4eee0" floor="#c4c0b8" trim="#c8302a" />
    <Box p={[0, 6.4, -8.5]} s={[16, 1.2, 0.1]} c="#c8302a" /><Box p={[0, 6.4, -8.42]} s={[3, 0.5, 0.03]} c="#fff" />
    {[-8, -1.5, 5].map((x) => <group key={x}><Box p={[x, 1.2, -7.4]} s={[4.6, 0.2, 1.6]} c="#a08060" /><Box p={[x, 0.55, -7.4]} s={[4.4, 1.1, 1.4]} c="#7a5a3a" /><Box p={[x, 2.9, -8.2]} s={[4, 2.2, 0.08]} c="#bfe0ff" e="#dff0ff" ei={0.4} /></group>)}
    {[-12, -10.6, 12, 13.2].map((x, i) => <group key={x}><Cyl p={[x, 1.0, -6]} rt={0.5} h={2} c="#d83a3a" /><Sph p={[x, 2.1, -6]} r={0.5} c="#d83a3a" sc={[1, 0.6, 1]} /><Box p={[x, 1.7, -5.52]} s={[0.6, 0.08, 0.04]} c="#111" /></group>)}
    {[0, 1, 2, 3, 4, 5].map((i) => <Box key={i} p={[3.4 + i * 0.35, 4.8, -8.4]} s={[0.3, 0.4, 0.05]} c={["#f4a8a8", "#a8d0f4", "#f4e8a8"][i % 3]} />)}
    <Ceil /><Crowd frame={frame} guests={[{ x: 8.8, z: -5.2, ry: Math.PI, s: 0.85, shirt: "#9ab8d8" }, { x: -3, z: -3.4, ry: Math.PI, s: 0.9, shirt: "#ffb88a" }]} />
  </group>
);

// 12) 展望デッキ(昼・望遠鏡と街のパノラマ)
const SkyDeck: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#b8b0a8" />{sunnySky(frame)}
    <Skyline z={-36} n={16} seed={4} c="#b8c4dc" h0={4} /><Skyline z={-26} n={12} seed={1} c="#9eaccc" h0={3} />
    <Box p={[0, 0.5, -6.4]} s={[40, 1.0, 0.2]} c="#e8f0f8" op={0.8} /><Box p={[0, 1.15, -6.4]} s={[40, 0.14, 0.3]} c="#8a98a8" />
    {[-12, -5, 9].map((x) => <group key={x}><Cyl p={[x, 0.9, -5.6]} rt={0.1} h={1.8} c="#555" /><Box p={[x, 1.9, -5.6]} s={[0.9, 0.5, 0.5]} c="#c83a3a" rot={[0, 0, 0.3]} /><Cyl p={[x + 0.4, 2.1, -5.6]} rt={0.22} h={1.0} c="#222" rot={[0, 0, 1.2]} /></group>)}
    <Bench x={3} z={-4.8} w={3} /><Planter x={-15} z={-4.6} s={1.3} /><Vending x={14} z={-5} c="#3b8be0" />
    <Crowd frame={frame} guests={[{ x: -7.6, z: -4.4, ry: Math.PI, s: 0.9, shirt: "#e8a8b8" }, { x: 0, z: -4.2, ry: Math.PI, s: 0.85, shirt: "#8ac0a0" }]} />
  </group>
);

// 13) フェリーのデッキ(海・水平線・救命浮き輪)
const FerryDeck: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#c8b8a0" />{sunnySky(frame)}<Box p={[0, 0.01, -40]} s={[160, 0.05, 60]} c="#3a86c8" />
    {Array.from({ length: 14 }).map((_, i) => <Box key={i} p={[-24 + i * 3.8 + ((frame * 0.05) % 3.8), 0.05, -16 - (i % 4) * 5]} s={[2.2, 0.03, 0.1]} c="#e0f2ff" />)}
    <Box p={[0, 0.03, -8]} s={[36, 0.05, 4]} c="#a88a68" /><Box p={[0, 1.25, -9.6]} s={[36, 0.12, 0.12]} c="#f4f4f4" />
    {Array.from({ length: 16 }).map((_, i) => <Cyl key={i} p={[-17 + i * 2.3, 0.7, -9.6]} rt={0.05} h={1.1} c="#f4f4f4" />)}
    <Box p={[-10, 3.2, -10.8]} s={[7, 4.2, 1.4]} c="#f4f4f4" /><Box p={[-10, 3.4, -10.06]} s={[5.6, 1.4, 0.04]} c="#7ab8e8" /><Cyl p={[-10, 6.6, -10.8]} rt={0.8} h={2.6} c="#c83a3a" />
    <Cyl p={[8, 2.0, -9.5]} rt={0.7} h={0.12} c="#ff6a3a" rot={[Math.PI / 2, 0, 0]} /><Cyl p={[8, 2.0, -9.44]} rt={0.45} h={0.12} c="#ffffff" rot={[Math.PI / 2, 0, 0]} />
    <Bench x={2} z={-5.4} w={3.2} /><Bunting x1={-6} x2={6} y={5.4} z={-9.4} />
    <Crowd frame={frame} guests={[{ x: -6, z: -3.4, ry: Math.PI, s: 0.9, shirt: "#ffb88a" }, { x: 12, z: -3.6, ry: -1.2, s: 0.85, shirt: "#9ab8d8" }]} />
  </group>
);

// 14) 野球場の観客席(夕方・グラウンドとナイター)
const StadiumStand: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#4aa04a" />
    <Box p={[0, 5.5, -30]} s={[70, 11, 0.5]} c="#7a8aa0" /><Box p={[0, 11.5, -30]} s={[70, 1.2, 0.5]} c="#2a4a8a" />
    {[-22, -8, 8, 22].map((x) => <group key={x}><Cyl p={[x, 8, -22]} rt={0.2} h={16} c="#999" /><Box p={[x, 16.4, -22]} s={[3.6, 1.4, 0.4]} c="#fff6d8" e="#fff2b0" ei={1.4} /></group>)}
    <Box p={[0, 0.04, -14]} s={[30, 0.06, 10]} c="#c89a6a" />
    {[0, 1, 2, 3].map((r) => <Box key={r} p={[0, 0.5 + r * 0.45, -8 - r * 0.9]} s={[40, 0.9 + r * 0.0, 1.0]} c={["#c8342a", "#2a54b8", "#c8342a", "#2a54b8"][r]} op={0.0} />)}
    {[0, 1, 2].map((r) => <Box key={"s" + r} p={[0, 0.3 + r * 0.5, -6.2 - r * 1.0]} s={[40, 0.6, 0.9]} c="#4a64a8" />)}
    {Array.from({ length: 12 }).map((_, i) => <Sph key={i} p={[-16 + i * 3, 2.4 + (i % 3) * 0.5, -9.6]} r={0.25} c={["#f4c8a0", "#f0a88a", "#c8a078"][i % 3]} />)}
    <Bunting x1={-12} x2={12} y={5.2} z={-9.4} /><Box p={[11, 1.0, -4.6]} s={[2, 0.2, 0.9]} c="#f4f0e8" />
    <Crowd frame={frame} guests={[{ x: -3.4, z: -2.8, ry: Math.PI, s: 0.9, shirt: "#e8a8b8" }]} />
  </group>
);

// 15) 夕方のゴルフ練習場(ネットと打席)
const DrivingRange: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#7ac06a" />
    <Sph p={[-14, 4, -44]} r={4.5} c="#ffd0a0" e="#ffb070" ei={1.5} /><Box p={[0, 14, -44]} s={[90, 30, 0.1]} c="#f8c8a0" />
    {farHills("#8ab890", "#a8d0a0")}
    {Array.from({ length: 8 }).map((_, i) => <group key={i}><Cyl p={[-21 + i * 6, 7, -20]} rt={0.12} h={14} c="#777" /></group>)}
    <Box p={[0, 9, -20]} s={[42, 10, 0.05]} c="#c8e0c8" op={0.35} />
    {Array.from({ length: 5 }).map((_, i) => <Box key={i} p={[-14 + i * 7, 0.03, -14]} s={[5, 0.04, 0.6]} c="#f4f4f4" />)}
    {[-16, -6, 4, 14].map((x) => <group key={x}><Box p={[x, 0.04, -5.2]} s={[4, 0.08, 2.4]} c="#3a5a3a" /><Box p={[x, 2.4, -6.6]} s={[4, 0.15, 1.4]} c="#a88a68" /><Cyl p={[x - 1.8, 1.2, -6.6]} rt={0.08} h={2.4} c="#8a8a8a" /><Cyl p={[x + 1.8, 1.2, -6.6]} rt={0.08} h={2.4} c="#8a8a8a" /></group>)}
    {Array.from({ length: 10 }).map((_, i) => <Sph key={i} p={[-8 + i * 1.7, 0.1, -3.8 - (i % 2) * 0.4]} r={0.09} c="#ffffff" />)}
    <Box p={[10, 1.0, -4.0]} s={[1.0, 1.4, 0.6]} c="#8a5a3a" /><Cyl p={[10.2, 1.6, -4.0]} rt={0.04} h={1.6} c="#bbb" rot={[0, 0, 0.3]} />
    <Crowd frame={frame} guests={[{ x: -3.4, z: -3.2, ry: Math.PI, s: 0.9, shirt: "#ffb88a" }]} />
  </group>
);

// 16) 噴水広場(昼下がり・水柱と鳩)
const FountainPlaza: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#d8d0c4" />{sunnySky(frame)}
    <Bld x={-14} z={-16} w={11} h={10} c="#f4e8d4" wc="#bfe0ff" roof="#a85a3a" /><Bld x={12} z={-17} w={13} h={12} c="#e4dcc8" wc="#bfe0ff" roof="#7a5a4a" />
    <Cyl p={[0, 0.3, -8]} rt={4.2} h={0.6} c="#b8b0a0" /><Cyl p={[0, 0.5, -8]} rt={3.6} h={0.4} c="#6ab8e8" /><Cyl p={[0, 1.6, -8]} rt={0.5} h={2.4} c="#b8b0a0" /><Cyl p={[0, 3.0, -8]} rt={1.5} h={0.3} c="#b8b0a0" />
    {Array.from({ length: 10 }).map((_, i) => { const u = ((frame * 0.02 + i / 10) % 1); return <Sph key={i} p={[Math.cos(i * 0.63) * u * 2.6, 3.4 + Math.sin(u * 3.14) * 1.4 - u * 1.4, -8 + Math.sin(i * 0.63) * u * 2.6]} r={0.12} c="#dff2ff" e="#dff2ff" ei={0.6} />; })}
    {[-9, 9].map((x) => <Bench key={x} x={x} z={-5} w={3} />)}
    {Array.from({ length: 6 }).map((_, i) => <Sph key={i} p={[-4 + i * 1.8 + Math.sin(frame * 0.05 + i) * 0.2, 0.18, -4.4 - (i % 3) * 0.5]} r={0.2} c={["#c8c8d0", "#a8a8b4", "#e8e8ee"][i % 3]} sc={[1, 0.9, 1.3]} />)}
    <Tree x={-16} z={-6} s={1.3} /><Tree x={16} z={-6.5} s={1.2} /><Lamp x={-6} z={-9} glow={0.1} /><Lamp x={6} z={-9} glow={0.1} />
    <Crowd frame={frame} guests={[{ x: -7, z: -3, ry: Math.PI, s: 0.9, shirt: "#9ab8d8" }, { x: 13, z: -3, dir: -1, speed: 0.01, s: 0.85 }]} />
  </group>
);

// 17) バラ園(アーチとバラの生垣・昼)
const RoseGarden: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#8ac07a" />{sunnySky(frame)}{farHills("#a8cca0", "#c0dcb4")}
    <Box p={[0, 0.04, -4]} s={[44, 0.06, 3.4]} c="#e8d8b8" />
    {[-14, -7, 0, 7, 14].map((x, i) => <Hedge key={x} x={x} z={-8.6} w={5.4} h={1.6} c={i % 2 ? "#3f8a48" : "#4a9a50"} />)}
    {Array.from({ length: 36 }).map((_, i) => <Sph key={i} p={[-16 + (i % 18) * 1.9 + rnd(i) * 0.3, 1.2 + Math.floor(i / 18) * 0.6 + rnd(i + 9) * 0.3, -8.2]} r={0.22} c={["#e24a6a", "#f48aa8", "#fff0f4", "#ffb04a"][i % 4]} />)}
    {[-6, 6].map((x) => <group key={x}><Cyl p={[x, 2.2, -5.4]} rt={0.1} h={4.4} c="#f4f4f4" /><Cyl p={[x + (x < 0 ? 3 : -3), 2.2, -5.4]} rt={0.1} h={4.4} c="#f4f4f4" /><Box p={[x / 2, 4.6, -5.4]} s={[4, 0.2, 0.3]} c="#f4f4f4" />{Array.from({ length: 7 }).map((_, i) => <Sph key={i} p={[x / 2 - 1.8 + i * 0.6, 4.8, -5.4]} r={0.22} c={["#e24a6a", "#f48aa8"][i % 2]} />)}</group>)}
    <Bench x={11} z={-5.6} w={3} /><Fence x1={-16} x2={-8} z={-5.6} h={0.8} c="#f4f4f4" />
    {Array.from({ length: 8 }).map((_, i) => <Sph key={i} p={[-10 + i * 2.8 + Math.sin(frame * 0.04 + i) * 0.5, 2 + Math.sin(frame * 0.07 + i) * 0.4, -6.4]} r={0.1} c="#ffd0e0" sc={[1.4, 0.4, 1]} />)}
    <Crowd frame={frame} guests={[{ x: 3.4, z: -3.0, ry: Math.PI, s: 0.9, shirt: "#e8a8b8" }]} />
  </group>
);

// 18) 夜のデザートバー(カウンターとケーキのショーケース)
const DessertBar: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#4a2a3a" floor="#2a1c22" trim="#e8a8c0" />
    <Box p={[0, 3.6, -8.7]} s={[18, 4.0, 0.2]} c="#2a1620" />
    {[0, 1, 2].map((r) => <Box key={r} p={[0, 2.3 + r * 1.3, -8.5]} s={[17, 0.1, 0.5]} c="#e8c8a0" />)}
    {Array.from({ length: 12 }).map((_, i) => <Cyl key={i} p={[-7.5 + (i % 6) * 3, 2.55 + Math.floor(i / 6) * 1.3, -8.4]} rt={0.4} h={0.5} c={["#ffb0c0", "#fff0c0", "#c08a5a", "#c8e8b0"][i % 4]} />)}
    <Box p={[0, 1.0, -6]} s={[18, 0.2, 1.6]} c="#d8a0b8" /><Box p={[0, 0.5, -6]} s={[17.6, 1.0, 1.4]} c="#6a3a4a" />
    {[-6, 0, 6].map((x) => <group key={x}><Cyl p={[x, 1.2, -6]} rt={0.45} h={0.06} c="#fff" /><Sph p={[x, 1.45, -6]} r={0.3} c={["#ffb0c0", "#c08a5a", "#ffe8a0"][(x + 6) / 6]} /></group>)}
    <Pend x={-8} z={-5} c="#e8a8c0" /><Pend x={-2} z={-5} c="#e8a8c0" /><Pend x={4} z={-5} c="#e8a8c0" /><Pend x={10} z={-5} c="#e8a8c0" />
    <Box p={[-13, 4, -8.4]} s={[3, 4, 0.1]} c="#14183a" e="#6a4aff" ei={0.7} /><Box p={[13, 4, -8.4]} s={[3, 4, 0.1]} c="#14183a" e="#ff4a9a" ei={0.7} />
    <Steam x={-6} y={1.7} z={-6} frame={frame} n={2} />
    <Crowd frame={frame} guests={[{ x: 0, z: -7.2, ry: 0, s: 0.9, shirt: "#f4f4f4" }]} />
  </group>
);

export const P7_PLACES = ["plaza_clock", "door_lantern", "night_bus", "desk_night", "lecture_hall", "clock_shop", "midnight_kitchen", "morning_room", "bike_path", "bagel_stand", "post_office", "sky_deck", "ferry_deck", "stadium_stand", "driving_range", "fountain_plaza", "rose_garden", "dessert_bar"] as const;
export type P7Place = (typeof P7_PLACES)[number];

type Look = { bg: string; fog: string; amb: number; ambColor: string; dir: number; dirColor: string; dirPos: V3 };
const NIGHT = (bg: string, amb = 0.95): Look => ({ bg, fog: bg, amb, ambColor: "#b0b8ff", dir: 1.1, dirColor: "#dfe4ff", dirPos: [0, 8, 12] });
const INDOOR = (bg: string, ambColor: string, dirColor: string): Look => ({ bg, fog: bg, amb: 1.0, ambColor, dir: 1.0, dirColor, dirPos: [0, 7, 11] });
const DUSK = (bg: string, fog: string): Look => ({ bg, fog, amb: 0.95, ambColor: "#ffd9c0", dir: 1.2, dirColor: "#ffb888", dirPos: [8, 7, 10] });
const DAY = (bg: string, fog: string): Look => ({ bg, fog, amb: 1.0, ambColor: "#ffffff", dir: 1.4, dirColor: "#fff6e0", dirPos: [-6, 12, 10] });
export const P7_LOOK: Record<P7Place, Look> = {
  plaza_clock: NIGHT("#0e1230"),
  door_lantern: NIGHT("#1a1220", 1.05),
  night_bus: INDOOR("#cfd4de", "#fff4e0", "#ffffff"),
  desk_night: INDOOR("#3a3f5a", "#c0c8ff", "#ffe8c0"),
  lecture_hall: INDOOR("#e8e4d8", "#ffffff", "#fff8ec"),
  clock_shop: INDOOR("#6a4a32", "#ffe8c0", "#fff0d8"),
  midnight_kitchen: INDOOR("#34384a", "#c0c8ff", "#ffe8d0"),
  morning_room: INDOOR("#fbefe0", "#fff4e0", "#fff8e8"),
  bike_path: DAY("#bfe6fa", "#dcf0fa"),
  bagel_stand: DAY("#bfe6fa", "#dcf0fa"),
  post_office: INDOOR("#f4eee0", "#ffffff", "#ffffff"),
  sky_deck: DAY("#a8d8fa", "#d0eafa"),
  ferry_deck: DAY("#a8dcfa", "#d0eefa"),
  stadium_stand: DUSK("#f0b890", "#f4c8a8"),
  driving_range: DUSK("#f4b890", "#f6c8a0"),
  fountain_plaza: DAY("#bfe6fa", "#dcf0fa"),
  rose_garden: DAY("#bfe6fa", "#dcf0fa"),
  dessert_bar: INDOOR("#4a2a3a", "#ffd0e0", "#ffc8d8"),
};
export const Backdrop7: React.FC<{ place: P7Place; frame: number }> = ({ place, frame }) => {
  switch (place) {
    case "plaza_clock": return <PlazaClock frame={frame} />;
    case "door_lantern": return <DoorLantern frame={frame} />;
    case "night_bus": return <NightBus frame={frame} />;
    case "desk_night": return <DeskNight frame={frame} />;
    case "lecture_hall": return <LectureHall frame={frame} />;
    case "clock_shop": return <ClockShop frame={frame} />;
    case "midnight_kitchen": return <MidnightKitchen frame={frame} />;
    case "morning_room": return <MorningRoom frame={frame} />;
    case "bike_path": return <BikePath frame={frame} />;
    case "bagel_stand": return <BagelStand frame={frame} />;
    case "post_office": return <PostOffice frame={frame} />;
    case "sky_deck": return <SkyDeck frame={frame} />;
    case "ferry_deck": return <FerryDeck frame={frame} />;
    case "stadium_stand": return <StadiumStand frame={frame} />;
    case "driving_range": return <DrivingRange frame={frame} />;
    case "fountain_plaza": return <FountainPlaza frame={frame} />;
    case "rose_garden": return <RoseGarden frame={frame} />;
    case "dessert_bar": return <DessertBar frame={frame} />;
  }
};
