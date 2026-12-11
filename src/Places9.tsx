// 20261213_001「本音を少し話す」用の場所セット(18か所・すべて新しい場所)。
// 各場所に: 空/遠景・中景・手前の小道具・人の気配 を入れる。
import React from "react";
import { Box, Cyl, Sph, Cone, Ground, Tree, Bench, Vending, Lamp, Bunting, Fence, Cloud, Crowd, sunnySky, farHills } from "./Places2";
import { Skyline, Stars, Moon, Lantern, rnd } from "./Places3";
import { Room, Win, Pend, Ceil, Steam } from "./Places7";

type V3 = [number, number, number];

// 1) 夜の屋台(赤ちょうちん・のれん・カウンター・湯気・ビル街)
const Yatai: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#4a4048" /><Stars frame={frame} n={20} />
    <Skyline z={-30} n={12} seed={11} c="#2a2640" lit={0.7} h0={6} />
    <Box p={[0, 1.2, -8]} s={[7, 2.4, 3]} c="#8a5a36" /><Box p={[0, 3.2, -8]} s={[7.6, 0.3, 3.4]} c="#c0392b" />
    {[-2.6, -0.9, 0.9, 2.6].map((x, i) => <Box key={i} p={[x, 2.6, -6.45]} s={[1.3, 0.8, 0.05]} c="#f4ecd8" />)}
    <Box p={[0, 1.15, -6.3]} s={[6.4, 0.2, 1.1]} c="#c8a070" />
    {[-2.4, 0, 2.4].map((x) => <Cyl key={x} p={[x, 0.55, -5.4]} rt={0.35} h={1.1} c="#6a4a30" />)}
    <Lantern x={-4.2} y={3.6} z={-6.5} c="#ff5a3a" s={1.4} /><Lantern x={4.2} y={3.6} z={-6.5} c="#ff5a3a" s={1.4} />
    <Steam x={-1} y={2.6} z={-7.2} frame={frame} n={4} /><Steam x={1.4} y={2.6} z={-7.2} frame={frame} n={3} />
    <Cyl p={[8.5, 2.4, -7]} rt={0.1} h={4.8} c="#4a4a52" /><Box p={[8.5, 4.4, -6.8]} s={[1.6, 0.8, 0.1]} c="#2a8a5a" e="#2a8a5a" ei={0.5} />
    <Lamp x={-9} z={-6} glow={0.7} />
    <Crowd frame={frame} guests={[{ x: 11, z: -3.5, dir: -1, speed: 0.01, s: 0.8, shirt: "#9ab8d8" }]} />
  </group>
);

// 2) 古本屋(本棚・脚立・積まれた本・ランプ)
const UsedBooks: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#8a6a4a" floor="#6a4a30" trim="#4a3220" />
    {[-12, -6, 0, 6, 12].map((x, i) => <group key={x}>
      <Box p={[x, 3.4, -8.4]} s={[4.6, 6.4, 0.8]} c="#5a3a22" />
      {[0, 1, 2, 3, 4].map((r) => <group key={r}><Box p={[x, 1.1 + r * 1.2, -7.95]} s={[4.4, 0.08, 0.5]} c="#3a2412" />
        {Array.from({ length: 9 }).map((__, k) => <Box key={k} p={[x - 1.9 + k * 0.47, 1.6 + r * 1.2, -7.95]} s={[0.36, 0.8 + rnd(i * 50 + r * 9 + k) * 0.25, 0.4]} c={["#b8503a", "#3a6a8a", "#c8a050", "#5a8a5a", "#8a5a8a"][(i + r + k) % 5]} />)}</group>)}
    </group>)}
    <Box p={[3, 1.2, -4.4]} s={[0.5, 2.4, 0.1]} c="#c8a070" rot={[0, 0, 0.35]} /><Box p={[4.2, 1.2, -4.4]} s={[0.5, 2.4, 0.1]} c="#c8a070" rot={[0, 0, -0.35]} />
    {[0, 1, 2, 3].map((i) => <Box key={i} p={[-7, 0.2 + i * 0.28, -4.6]} s={[1.4 - i * 0.1, 0.26, 1]} c={["#b8503a", "#3a6a8a", "#c8a050", "#5a8a5a"][i]} />)}
    <Cyl p={[-3.4, 0.9, -4.6]} rt={0.05} h={1.8} c="#3a3a3a" /><Cone p={[-3.4, 1.9, -4.6]} r={0.45} h={0.4} c="#e2a23a" /><Sph p={[-3.4, 1.75, -4.6]} r={0.15} c="#fff2c2" e="#ffd37a" ei={2} />
    <Pend x={-1} z={-5.4} /><Pend x={9} z={-5.4} />
    <Crowd frame={frame} guests={[{ x: 8.5, z: -5.2, ry: Math.PI, s: 0.85, shirt: "#8ac0a0" }]} />
  </group>
);

// 3) 銭湯の前(煙突・のれん・牛乳の自販機・夕空)
const SentoFront: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#8a7a6a" />
    <Sph p={[10, 4, -44]} r={5} c="#ffd08a" e="#ff9a4a" ei={1.2} />
    <Cloud x={-14} y={15} z={-40} s={2.2} frame={frame} c="#ffc0a0" /><Cloud x={4} y={19} z={-42} s={2.4} frame={frame} c="#f4a8a0" />
    <Skyline z={-30} n={10} seed={3} c="#6a5078" lit={0.3} h0={4} />
    <Box p={[0, 2.6, -10]} s={[14, 5.2, 5]} c="#e8d8b8" /><Box p={[0, 5.5, -10]} s={[15.4, 1.2, 5.8]} c="#5a4a58" /><Box p={[0, 6.4, -10]} s={[9, 1, 4]} c="#6a5a68" />
    <Cyl p={[8, 8, -12]} rt={0.7} h={16} c="#c8a898" /><Cyl p={[8, 16.2, -12]} rt={0.8} h={0.6} c="#8a5a50" />
    <Box p={[0, 2.4, -7.4]} s={[4.6, 2.6, 0.1]} c="#f4f0e8" /><Box p={[-1.1, 2.6, -7.32]} s={[1.9, 2.0, 0.05]} c="#2a4a8a" /><Box p={[1.1, 2.6, -7.32]} s={[1.9, 2.0, 0.05]} c="#2a4a8a" />
    <Box p={[0, 4.6, -7.4]} s={[3.6, 0.8, 0.1]} c="#fff8e0" e="#fff0b0" ei={0.5} />
    <Vending x={-6.5} z={-6.5} c="#e8e8f4" /><Vending x={-8.6} z={-6.5} c="#4a8ad8" />
    <Bench x={5.5} z={-5.2} w={2.6} />
    {[0, 1, 2].map((k) => <Cyl key={k} p={[-3 + k * 0.7, 0.4, -4.6]} rt={0.28} h={0.8} c="#c8a070" />)}
    <Lamp x={11} z={-5.4} glow={0.5} />
    <Crowd frame={frame} guests={[{ x: 12, z: -3.4, dir: -1, speed: 0.012, s: 0.8, shirt: "#e8a8b8" }]} />
  </group>
);

// 4) 山のゴンドラ駅(ロープ・赤いゴンドラ・山と雲)
const Gondola: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#8aa88a" />{sunnySky(frame)}{farHills("#8cb0c8", "#a8c8dc")}
    <Sph p={[-12, -3, -26]} r={12} c="#7aa070" sc={[2.2, 1, 1]} /><Sph p={[14, -4, -30]} r={13} c="#6a9262" sc={[2.2, 1, 1]} />
    <Box p={[0, 6.8, -14]} s={[60, 0.06, 0.06]} c="#2a2a2a" rot={[0, 0, 0.12]} />
    {(() => { const t = (frame * 0.004) % 1; const x = -26 + t * 52; const y = 6.8 + x * 0.12; return <group><Cyl p={[x, y - 0.6, -14]} rt={0.03} h={1.2} c="#2a2a2a" /><Box p={[x, y - 1.7, -14]} s={[2.2, 1.6, 1.6]} c="#e24a3a" /><Box p={[x, y - 1.6, -13.18]} s={[1.7, 0.8, 0.05]} c="#bfe8ff" /></group>; })()}
    <Box p={[0, 1.6, -9]} s={[12, 3.2, 4]} c="#e8e0d0" /><Box p={[0, 3.4, -9]} s={[13, 0.4, 5]} c="#8a4a3a" /><Box p={[0, 2.4, -6.95]} s={[4, 2.0, 0.05]} c="#bfe0f5" />
    <Box p={[-4.5, 4.2, -6.9]} s={[2.4, 0.7, 0.1]} c="#fff8e0" />
    <Fence x1={-9} x2={9} z={-4.6} h={1.1} c="#a8764a" />
    <Tree x={-13} z={-6} s={1.8} pine /><Tree x={14} z={-5.5} s={1.5} pine />
    <Bench x={7} z={-3.4} w={2.4} />
    <Crowd frame={frame} guests={[{ x: -6, z: -3.2, ry: 0.4, s: 0.8, shirt: "#ffb88a" }, { x: 11, z: -3.6, ry: -0.5, s: 0.8, shirt: "#8ac0a0" }]} />
  </group>
);

// 5) 星空の展望台(ドーム・望遠鏡・手すり・天の川)
const Observatory: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#2a3a4a" /><Stars frame={frame} n={80} /><Moon x={-14} y={16} />
    <Sph p={[0, -6, -26]} r={16} c="#1a2a3a" sc={[3, 0.6, 1]} />
    <Sph p={[10, 3.4, -12]} r={3.4} c="#d8dce4" sc={[1, 0.9, 1]} /><Box p={[10, 3.2, -8.9]} s={[0.9, 3, 0.1]} c="#2a2a38" />
    <Box p={[10, 0.8, -12]} s={[7.4, 1.6, 6.8]} c="#b8bcc8" />
    <Box p={[0, 0.4, -6]} s={[22, 0.8, 5]} c="#6a6a72" /><Fence x1={-10} x2={10} z={-8.2} h={1.4} c="#aab0b8" />
    <Cyl p={[-5, 1.6, -5.4]} rt={0.05} h={1.6} c="#8a8a92" /><Cyl p={[-4.4, 2.5, -5.4]} rt={0.18} h={2} c="#e8e8f0" rot={[0, 0, 1.0]} />
    {[-9, -3, 3, 9].map((x) => <Lamp key={x} x={x} z={-7.6} glow={0.35} />)}
    <Crowd frame={frame} guests={[{ x: -10, z: -5, ry: 0.6, s: 0.8, shirt: "#9a8ac0" }]} />
  </group>
);

// 6) 回転寿司(流れるレーン・皿の塔・のれん)
const SushiBelt: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#f4e8d0" floor="#9a8a78" trim="#6a4a30" />
    <Box p={[0, 1.3, -6]} s={[26, 0.18, 1.8]} c="#e8d8b8" /><Box p={[0, 0.65, -6]} s={[26, 1.3, 1.6]} c="#6a4a30" />
    {Array.from({ length: 12 }).map((_, i) => { const x = ((i * 2.2 + frame * 0.04) % 26) - 13; return <group key={i}><Cyl p={[x, 1.45, -6]} rt={0.45} h={0.08} c={["#fff", "#e24a5a", "#2a6ab0"][i % 3]} /><Box p={[x, 1.62, -6]} s={[0.55, 0.2, 0.3]} c={["#f4a07a", "#fff8e8", "#e8c040", "#e86a6a"][i % 4]} /></group>; })}
    {[-8, 3, 12].map((x, i) => <group key={x}>{Array.from({ length: 5 + i }).map((_, k) => <Cyl key={k} p={[x, 1.65 + k * 0.14, -4.6]} rt={0.45} h={0.1} c={["#fff", "#e24a5a", "#2a6ab0"][k % 3]} />)}</group>)}
    <Box p={[-5, 5.4, -8.7]} s={[5.6, 0.9, 0.06]} c="#c0392b" /><Box p={[7, 5.4, -8.7]} s={[5.6, 0.9, 0.06]} c="#2a4a8a" />
    {[-9, -2, 5, 11].map((x) => <Lantern key={x} x={x} y={5.4} z={-5.2} c="#ff5a3a" s={1.0} />)}
    <Win x={-12} y={4.4} z={-8.7} w={4} h={2.6} c="#10143a" e={0.3} fr="#6a4a30" />
    <Ceil xs={[-10, -3, 4, 11]} />
    <Crowd frame={frame} guests={[{ x: 8, z: -4.2, ry: Math.PI, s: 0.85, shirt: "#e8a8b8" }]} />
  </group>
);

// 7) 夜の観覧車(回る輪・ゴンドラ・夜景・並木)
const FerrisWheel: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#3a3a4a" /><Stars frame={frame} n={30} />
    <Skyline z={-34} n={14} seed={5} c="#241e44" lit={0.8} h0={5} />
    <Cyl p={[0, 7, -16]} rt={0.25} h={14} c="#c8c8d8" rot={[0, 0, 0.3]} /><Cyl p={[0, 7, -16]} rt={0.25} h={14} c="#c8c8d8" rot={[0, 0, -0.3]} />
    <group position={[0, 10, -15]} rotation={[0, 0, frame * 0.004]}>
      <Cyl p={[0, 0, 0]} rt={7} h={0.2} c="#e8e8f4" rot={[Math.PI / 2, 0, 0]} />
      {Array.from({ length: 10 }).map((_, i) => { const a = (i / 10) * Math.PI * 2; return <group key={i}><Box p={[Math.cos(a) * 3.5, Math.sin(a) * 3.5, 0]} s={[7, 0.08, 0.08]} c="#c8c8d8" rot={[0, 0, a]} /><Sph p={[Math.cos(a) * 7, Math.sin(a) * 7, 0]} r={0.55} c={["#ff6f9a", "#ffd45e", "#7fd8ff", "#b69cff", "#7fe0a0"][i % 5]} e={["#ff6f9a", "#ffd45e", "#7fd8ff", "#b69cff", "#7fe0a0"][i % 5]} ei={0.9} /></group>; })}
    </group>
    {Array.from({ length: 20 }).map((_, i) => <Sph key={i} p={[-9.5 + i, 0.5 + (i % 2) * 0.3, -6]} r={0.12} c="#ffe9a8" e="#ffd37a" ei={1.5} />)}
    <Box p={[0, 0.2, -6]} s={[24, 0.4, 0.4]} c="#6a6a7a" />
    <Tree x={-12} z={-8} s={1.4} /><Tree x={13} z={-8} s={1.3} />
    <Crowd frame={frame} guests={[{ x: -8, z: -3.4, dir: 1, speed: 0.01, s: 0.8, shirt: "#9ab8d8" }]} />
  </group>
);

// 8) レコード店(レコード棚・ターンテーブル・ポスター)
const RecordShop: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#2a2a44" floor="#4a3a30" trim="#1a1a2a" />
    {[-10, 0, 10].map((x, i) => <group key={x}>
      <Box p={[x, 1.0, -6]} s={[5, 2.0, 1.2]} c="#6a4a30" />
      {Array.from({ length: 12 }).map((_, k) => <Box key={k} p={[x - 2.2 + k * 0.4, 2.3, -6]} s={[0.06, 1.0, 1.0]} c={["#e24a5a", "#2a8ad8", "#e8c040", "#f4f4f4", "#6a4a9a"][(k + i) % 5]} />)}
    </group>)}
    {[-12, -5, 3, 11].map((x, i) => <Box key={x} p={[x, 5.2, -8.7]} s={[2, 2, 0.06]} c={["#ff6f9a", "#ffd45e", "#7fd8ff", "#b69cff"][i]} />)}
    <Box p={[-4.4, 1.2, -3.6]} s={[3, 0.5, 2]} c="#2a2a32" /><Cyl p={[-4.4, 1.5, -3.6]} rt={0.9} h={0.08} c="#111" /><Cyl p={[-4.4, 1.56, -3.6]} rt={0.3} h={0.06} c="#e24a5a" rot={[0, frame * 0.1, 0]} />
    <Pend x={-3} z={-5} c="#ff8a6a" /><Pend x={6} z={-5} c="#7fd8ff" />
    <Crowd frame={frame} guests={[{ x: 8.5, z: -3.8, ry: Math.PI, s: 0.85, shirt: "#e8c070" }]} />
  </group>
);

// 9) 銀杏並木(黄色い葉・降る葉・ベンチ・自転車置き場)
const GinkgoRoad: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#d8c890" />{sunnySky(frame)}{farHills("#c8b878", "#d8c890")}
    {[-14, -7, 0, 7, 14].map((x, i) => <group key={x}><Cyl p={[x, 2.4, -9 - (i % 2)]} rt={0.35} h={4.8} c="#5a4630" /><Sph p={[x, 6.4, -9 - (i % 2)]} r={3.2} c="#f4c43a" sc={[1.2, 1, 1]} /><Sph p={[x + 1.4, 5.4, -8.2 - (i % 2)]} r={2} c="#ffd45e" /></group>)}
    {Array.from({ length: 40 }).map((_, i) => <Box key={i} p={[-18 + rnd(i) * 36, 12 - ((frame * (0.03 + rnd(i + 3) * 0.03) + rnd(i * 5) * 12) % 12), -3 - rnd(i * 7) * 6]} s={[0.22, 0.02, 0.22]} c="#ffd45e" rot={[frame * 0.05 + i, 0, 0.5]} />)}
    <Box p={[0, 0.03, -3.5]} s={[44, 0.04, 3]} c="#e4d4a0" />
    <Bench x={-5} z={-5.6} w={3} /><Lamp x={6} z={-5.8} glow={0.3} />
    <Fence x1={8} x2={16} z={-4.6} h={0.8} c="#8a7a68" />
    <Crowd frame={frame} guests={[{ x: 10, z: -3.4, dir: -1, speed: 0.012, s: 0.8, shirt: "#e8a8b8" }]} />
  </group>
);

// 10) カラオケ店の廊下(ネオンの扉・ミラーボール・自販機)
const KaraokeHall: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#3a1a4a" floor="#2a2030" trim="#ff4aa0" />
    {[-12, -6, 0, 6, 12].map((x, i) => <group key={x}><Box p={[x, 2.4, -8.6]} s={[3, 4.6, 0.1]} c={["#2a2a5a", "#5a2a5a", "#2a4a5a"][i % 3]} /><Box p={[x, 2.9, -8.5]} s={[1, 1.2, 0.05]} c="#ffd8f0" e="#ff9ad0" ei={0.9} /><Box p={[x, 5.2, -8.5]} s={[2.6, 0.2, 0.05]} c={["#ff4aa0", "#4aa0ff", "#ffe04a"][i % 3]} e={["#ff4aa0", "#4aa0ff", "#ffe04a"][i % 3]} ei={1.4} /></group>)}
    <Cyl p={[0, 7.4, -4]} rt={0.02} h={1.2} c="#aaa" /><Sph p={[0, 6.5, -4]} r={0.8} c="#e8e8f8" e="#d0d0ff" ei={0.6} />
    {Array.from({ length: 6 }).map((_, i) => <Sph key={i} p={[Math.cos(frame * 0.04 + i) * 3, 4 + Math.sin(frame * 0.03 + i * 2) * 1.2, -7]} r={0.14} c={["#ff4aa0", "#4aa0ff", "#ffe04a"][i % 3]} e={["#ff4aa0", "#4aa0ff", "#ffe04a"][i % 3]} ei={1.6} />)}
    <Vending x={14} z={-7} c="#ff8a4a" />
    <Box p={[-8, 0.5, -5]} s={[3, 1, 1]} c="#6a2a6a" />
    <Crowd frame={frame} guests={[{ x: 9, z: -4.6, ry: Math.PI, s: 0.85, shirt: "#7fd8ff" }]} />
  </group>
);

// 11) 花屋(バケツの花・花束・日よけ・黒板)
const FlowerShop: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#b8a898" />{sunnySky(frame)}{farHills("#9cc2a0", "#b4d4b0")}
    <Box p={[0, 2.8, -10]} s={[18, 5.6, 3]} c="#f4ecd8" /><Box p={[0, 5.8, -8.4]} s={[19, 0.5, 3.4]} c="#e8607a" />
    {Array.from({ length: 9 }).map((_, i) => <Box key={i} p={[-9 + i * 2.1, 5.55, -6.68]} s={[1.05, 0.5, 0.05]} c="#fff" />)}
    <Box p={[0, 2.4, -8.46]} s={[5, 3.4, 0.08]} c="#bfe0f5" />
    {Array.from({ length: 7 }).map((_, i) => <group key={i}><Cyl p={[-7 + i * 2.2, 0.5, -6]} rt={0.5} h={1.0} c="#aab0b8" />{Array.from({ length: 5 }).map((__, k) => <Sph key={k} p={[-7.3 + i * 2.2 + k * 0.15, 1.3 + (k % 2) * 0.2, -6 + (k % 3) * 0.1]} r={0.26} c={["#ff6f9a", "#ffd45e", "#ff8a4a", "#b69cff", "#ffffff", "#e24a5a", "#7fd8ff"][(i + k) % 7]} />)}</group>)}
    <Box p={[8.6, 1.5, -4.6]} s={[1.6, 2.4, 0.1]} c="#2a3a2a" /><Box p={[8.6, 2.1, -4.54]} s={[1.2, 0.2, 0.03]} c="#f4f4f4" />
    <Tree x={-13} z={-6} s={1.2} c="#f4a0b8" /><Tree x={14} z={-6} s={1.3} />
    <Bicycle2 x={11} />
    <Crowd frame={frame} guests={[{ x: -2, z: -3.8, ry: 0.3, s: 0.8, shirt: "#ffd45e" }]} />
  </group>
);
const Bicycle2: React.FC<{ x: number }> = ({ x }) => (
  <group>
    <Cyl p={[x - 0.6, 0.45, -4]} rt={0.45} h={0.06} c="#222" rot={[Math.PI / 2, 0, 0]} /><Cyl p={[x + 0.6, 0.45, -4]} rt={0.45} h={0.06} c="#222" rot={[Math.PI / 2, 0, 0]} />
    <Box p={[x, 0.85, -4]} s={[1.3, 0.06, 0.06]} c="#e24a5a" /><Box p={[x + 0.6, 1.2, -4]} s={[0.5, 0.05, 0.05]} c="#333" /><Box p={[x - 0.2, 1.1, -4]} s={[0.4, 0.1, 0.2]} c="#333" />
  </group>
);

// 12) 屋上ビアガーデン(提灯・テーブル・夜景・ネットのフェンス)
const RooftopBeer: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#5a5a62" /><Stars frame={frame} n={20} />
    <Skyline z={-26} n={16} seed={9} c="#2a2640" lit={0.85} h0={7} />
    <Fence x1={-16} x2={16} z={-9} h={2} c="#8a8a92" />
    <Bunting x1={-14} x2={14} y={5.4} z={-6} sag={0.8} n={20} />
    {[-9, -3, 3, 9].map((x, i) => <group key={x}><Cyl p={[x, 0.7, -5.2]} rt={0.7} h={0.1} c="#d8d0c0" /><Cyl p={[x, 0.35, -5.2]} rt={0.08} h={0.7} c="#4a4a52" /><Cyl p={[x - 0.2, 0.95, -5.2]} rt={0.14} h={0.4} c="#f4c43a" /><Cyl p={[x + 0.3, 0.9, -5.0]} rt={0.14} h={0.3} c="#f4c43a" /><Cyl p={[x - 0.9, 0.35, -5.2]} rt={0.3} h={0.7} c="#8a5a36" /><Cyl p={[x + 0.9, 0.35, -5.2]} rt={0.3} h={0.7} c="#8a5a36" /></group>)}
    <Lantern x={-6} y={4} z={-6} c="#ffb04a" s={1.0} /><Lantern x={0} y={4} z={-6} c="#ffb04a" s={1.0} /><Lantern x={6} y={4} z={-6} c="#ffb04a" s={1.0} />
    <Box p={[14, 1.2, -6]} s={[2.4, 2.4, 1.2]} c="#8a6a4a" />
    <Crowd frame={frame} guests={[{ x: -12, z: -3.6, ry: 0.5, s: 0.8, shirt: "#9ab8d8" }, { x: 12, z: -3.6, ry: -0.5, s: 0.8, shirt: "#e8a8b8" }]} />
  </group>
);

// 13) 神社の石段(鳥居・灯籠・杉・紅葉)
const ShrineSteps: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#9a9078" />{sunnySky(frame)}{farHills("#7aa07a", "#9cc09c")}
    {Array.from({ length: 8 }).map((_, i) => <Box key={i} p={[0, 0.2 + i * 0.4, -3 - i * 1.0]} s={[8 - i * 0.2, 0.4, 1.0]} c={i % 2 ? "#a8a8a0" : "#b8b8b0"} />)}
    <Box p={[-3.2, 4.4, -9.5]} s={[0.6, 6.4, 0.6]} c="#d8402a" /><Box p={[3.2, 4.4, -9.5]} s={[0.6, 6.4, 0.6]} c="#d8402a" /><Box p={[0, 7.2, -9.5]} s={[9, 0.6, 0.7]} c="#d8402a" /><Box p={[0, 6.2, -9.5]} s={[7, 0.4, 0.5]} c="#2a2a2a" />
    {[-5.5, 5.5].map((x) => <group key={x}><Box p={[x, 0.6, -5]} s={[1, 1.2, 1]} c="#a8a8a0" /><Box p={[x, 1.5, -5]} s={[0.7, 0.7, 0.7]} c="#b8b8b0" /><Box p={[x, 2.1, -5]} s={[1.3, 0.3, 1.3]} c="#a8a8a0" /><Cone p={[x, 2.5, -5]} r={0.9} h={0.6} c="#8a8a84" seg={4} /></group>)}
    <Tree x={-11} z={-8} s={2.2} pine /><Tree x={11} z={-8} s={2.2} pine /><Tree x={-8} z={-4} s={1.4} c="#e8603a" /><Tree x={14} z={-3} s={1.4} c="#e8803a" />
    <Crowd frame={frame} guests={[{ x: -8, z: -2, ry: 0.4, s: 0.8, shirt: "#e8a8b8" }]} />
  </group>
);

// 14) プラネタリウム(丸い天井・投影された星・座席)
const Planetarium: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#1a1a3a" />
    <Sph p={[0, 0, -4]} r={24} c="#101030" sc={[1, 1, 1]} />
    <Stars frame={frame} n={120} /><Moon x={10} y={15} />
    {Array.from({ length: 5 }).map((_, k) => Array.from({ length: 7 }).map((__, i) => <group key={k * 7 + i}><Box p={[-9 + i * 3, 0.45 + k * 0.1, -6 - k * 1.6]} s={[1.4, 0.9, 1.0]} c="#6a2a4a" /><Box p={[-9 + i * 3, 1.1 + k * 0.1, -6.6 - k * 1.6]} s={[1.4, 0.9, 0.2]} c="#7a3a5a" /></group>))}
    <Cyl p={[0, 0.5, -14]} rt={1} h={1} c="#2a2a4a" /><Sph p={[0, 1.5, -14]} r={0.7} c="#e8e8ff" e="#c8c8ff" ei={0.7} />
    {[1, 2, 3].map((k) => <Box key={k} p={[-6 + k * 2.4, 6 + k * 0.6, -16]} s={[0.05, 3, 0.05]} c="#d0d0ff" rot={[0, 0, 0.5 * k]} />)}
    <Crowd frame={frame} guests={[{ x: 9, z: -3.4, ry: Math.PI, s: 0.8, shirt: "#9a8ac0" }]} />
  </group>
);

// 15) 夕暮れの港(コンテナ・クレーン・係留された船)
const HarborDusk: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#5a5a64" />
    <Box p={[0, 0.02, -18]} s={[80, 0.04, 14]} c="#3a5a7a" />
    <Sph p={[0, 2, -48]} r={6} c="#ffc07a" e="#ff8a4a" ei={1.3} />
    <Cloud x={-12} y={14} z={-40} s={2.3} frame={frame} c="#f4a890" /><Cloud x={14} y={17} z={-42} s={2.3} frame={frame} c="#e89aa0" />
    {[-14, -8, 0].map((x, i) => <group key={x}><Box p={[x, 1.2, -9]} s={[5.6, 2.4, 2.4]} c={["#e24a3a", "#2a6ab0", "#e8a33a"][i]} /><Box p={[x, 3.6, -9]} s={[5.6, 2.4, 2.4]} c={["#2a8a6a", "#e8a33a", "#e24a3a"][i]} /></group>)}
    <Box p={[12, 6, -12]} s={[0.6, 12, 0.6]} c="#e8c040" /><Box p={[8, 11.6, -12]} s={[10, 0.5, 0.6]} c="#e8c040" /><Cyl p={[5, 8.8, -12]} rt={0.03} h={5} c="#333" />
    <Box p={[-3, 0.5, -17]} s={[7, 1, 2.4]} c="#f4f0e8" /><Box p={[-3, 1.4, -17]} s={[3, 1, 2]} c="#e24a3a" /><Box p={[-3, 2.6, -17]} s={[1.2, 1.4, 1.2]} c="#f4f0e8" />
    {[-6, 2, 10].map((x) => <Cyl key={x} p={[x, 0.35, -5.4]} rt={0.18} h={0.7} c="#4a4a52" />)}
    <Bench x={5} z={-4.4} w={2.6} /><Lamp x={-10} z={-5.6} glow={0.5} />
    <Crowd frame={frame} guests={[{ x: 0, z: -3.4, dir: 1, speed: 0.01, s: 0.8, shirt: "#9ab8d8" }]} />
  </group>
);

// 16) 公園のボート池(スワンボート・柳・橋)
const BoatPond: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#8aa878" />{sunnySky(frame)}{farHills("#8cb8a0", "#a8d0b8")}
    <Box p={[0, 0.03, -12]} s={[40, 0.05, 12]} c="#5a9ac0" />
    {[0, 1, 2].map((i) => <Box key={i} p={[-6 + i * 6, 0.06, -10 + i * 1.4]} s={[3.4, 0.02, 0.06]} c="#a8d8f0" />)}
    {[[-5, -11], [4, -13]].map(([x, z], i) => <group key={i} position={[x + Math.sin(frame * 0.02 + i) * 0.5, 0, z]}><Sph p={[0, 0.5, 0]} r={1.1} c="#ffffff" sc={[1.5, 0.8, 1]} /><Sph p={[1.2, 1.5, 0]} r={0.4} c="#ffffff" /><Box p={[1.7, 1.5, 0]} s={[0.4, 0.12, 0.12]} c="#ff8a3a" /></group>)}
    <Tree x={-12} z={-6} s={2} c="#7ec06a" /><Tree x={13} z={-6} s={1.8} c="#6fc060" />
    {Array.from({ length: 7 }).map((_, i) => <Cyl key={i} p={[-9 + i * 0.5, 2.4, -6.5]} rt={0.02} h={4.4} c="#6a9a4a" rot={[0, 0, Math.sin(frame * 0.04 + i) * 0.1]} />)}
    <Box p={[8, 0.9, -8.4]} s={[7, 0.2, 1.8]} c="#a8764a" rot={[0, 0, 0]} />{[5, 11].map((x) => <Cyl key={x} p={[x, 0.4, -8.4]} rt={0.12} h={0.8} c="#6a4a30" />)}
    <Bench x={-3} z={-4.4} w={2.6} />
    <Crowd frame={frame} guests={[{ x: 12, z: -3.6, ry: -0.5, s: 0.8, shirt: "#ffb88a" }]} />
  </group>
);

// 17) 夜明けの駅ホーム(始発・時計・ベンチ・ほの明るい空)
const DawnPlatform: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#8a8a92" />
    <Box p={[0, 9, -50]} s={[100, 14, 0.1]} c="#f4b8a0" /><Box p={[0, 3, -50]} s={[100, 6, 0.1]} c="#a0b8e8" />
    <Sph p={[8, 1.5, -44]} r={4} c="#ffe0a0" e="#ffc070" ei={1.2} />
    <Skyline z={-30} n={10} seed={2} c="#7a7a98" lit={0.2} h0={4} />
    <Box p={[0, 0.06, -9]} s={[50, 0.12, 3]} c="#4a4048" />{[-1, 1].map((k) => <Box key={k} p={[0, 0.14, -9 + k * 0.7]} s={[50, 0.05, 0.1]} c="#b0a8b0" />)}
    <Box p={[0, 0.3, -5]} s={[50, 0.6, 4]} c="#b8b8c0" /><Box p={[0, 0.62, -3.2]} s={[50, 0.04, 0.2]} c="#f4d44a" />
    {[-10, 0, 10].map((x) => <group key={x}><Cyl p={[x, 2.4, -5.6]} rt={0.1} h={4.8} c="#4a4a52" /></group>)}
    <Box p={[0, 5, -5.6]} s={[26, 0.3, 3]} c="#5a6a8a" />
    <Cyl p={[3, 3.6, -3.6]} rt={0.5} h={0.12} c="#fff" rot={[Math.PI / 2, 0, 0]} /><Box p={[3, 3.62, -3.52]} s={[0.04, 0.4, 0.02]} c="#222" /><Cyl p={[3, 2.4, -3.6]} rt={0.05} h={2.4} c="#4a4a52" />
    <Bench x={-4} z={-4.4} w={3} /><Vending x={8} z={-5.4} c="#4a8ad8" />
    <Crowd frame={frame} guests={[{ x: 13, z: -3.4, ry: -0.6, s: 0.8, shirt: "#8ac0a0" }]} />
  </group>
);

// 18) 雨上がりの路地(ネオン看板・水たまり・提灯・自転車)
const WetAlley: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#2a2a38" /><Stars frame={frame} n={10} />
    {[-14, -5, 5, 14].map((x, i) => <group key={x}><Box p={[x, 4.5, -10]} s={[7, 9, 3]} c={["#3a3a4a", "#4a3a4a", "#3a4a4a", "#4a4a5a"][i]} /><Box p={[x, 2.6, -8.45]} s={[3.2, 2.2, 0.06]} c="#ffe9a8" e="#ffd37a" ei={0.8} /><Box p={[x, 6.4, -8.45]} s={[3.4, 0.8, 0.06]} c={["#ff4aa0", "#4aa0ff", "#ffe04a", "#4affa0"][i]} e={["#ff4aa0", "#4aa0ff", "#ffe04a", "#4affa0"][i]} ei={1.5} /></group>)}
    {[-9, 0, 9].map((x) => <Box key={x} p={[x, 0.04, -4.6]} s={[3.2, 0.02, 1.4]} c="#5a7a9a" e="#5a7a9a" ei={0.3} />)}
    <Lantern x={-9.4} y={3.4} z={-7.4} c="#ff5a3a" s={1.0} /><Lantern x={0} y={3.4} z={-7.4} c="#ff5a3a" s={1.0} /><Lantern x={9.4} y={3.4} z={-7.4} c="#ff5a3a" s={1.0} />
    <Vending x={-1.6} z={-7.8} c="#ff8a4a" />
    <Cyl p={[11, 0.4, -6.4]} rt={0.4} h={0.8} c="#4a6a8a" />
    {Array.from({ length: 12 }).map((_, i) => <Sph key={i} p={[-10 + rnd(i) * 20, 9 - ((frame * 0.03 * (1 + rnd(i + 2)) + rnd(i * 5) * 9) % 9), -5 - rnd(i * 3) * 2]} r={0.05} c="#bfe8ff" />)}
    <Crowd frame={frame} guests={[{ x: -12, z: -3.4, dir: 1, speed: 0.01, s: 0.8, shirt: "#e8a8b8" }]} />
  </group>
);

export const P9_PLACES = ["yatai", "used_books", "sento_front", "gondola", "observatory", "sushi_belt", "ferris_wheel", "record_shop", "ginkgo_road", "karaoke_hall", "flower_shop", "rooftop_beer", "shrine_steps", "planetarium", "harbor_dusk", "boat_pond", "dawn_platform", "wet_alley"] as const;
export type P9Place = (typeof P9_PLACES)[number];

type Look = { bg: string; fog: string; amb: number; ambColor: string; dir: number; dirColor: string; dirPos: V3 };
const NIGHT = (bg: string, amb = 0.95): Look => ({ bg, fog: bg, amb, ambColor: "#b0b8ff", dir: 1.1, dirColor: "#dfe4ff", dirPos: [0, 8, 12] });
const INDOOR = (bg: string, ambColor: string, dirColor: string): Look => ({ bg, fog: bg, amb: 1.0, ambColor, dir: 1.0, dirColor, dirPos: [0, 7, 11] });
const DUSK = (bg: string, fog: string): Look => ({ bg, fog, amb: 0.95, ambColor: "#ffd9c0", dir: 1.2, dirColor: "#ffb888", dirPos: [8, 7, 10] });
const DAY = (bg: string, fog: string): Look => ({ bg, fog, amb: 1.0, ambColor: "#ffffff", dir: 1.4, dirColor: "#fff6e0", dirPos: [-6, 12, 10] });
export const P9_LOOK: Record<P9Place, Look> = {
  yatai: NIGHT("#1a1630", 1.0),
  used_books: INDOOR("#6a4a30", "#ffe8c0", "#fff0d8"),
  sento_front: DUSK("#f0a890", "#f4b8a0"),
  gondola: DAY("#a8d8fa", "#d0eafa"),
  observatory: NIGHT("#0a1030", 0.9),
  sushi_belt: INDOOR("#f4e8d0", "#ffffff", "#fff8ec"),
  ferris_wheel: NIGHT("#14102e", 1.0),
  record_shop: INDOOR("#1a1a2a", "#c0c0ff", "#ffe0f0"),
  ginkgo_road: DAY("#bfe6fa", "#f0e8c0"),
  karaoke_hall: INDOOR("#2a1038", "#e0b0ff", "#ffd0f0"),
  flower_shop: DAY("#bfe6fa", "#dcf0fa"),
  rooftop_beer: NIGHT("#161230", 1.0),
  shrine_steps: DAY("#bfe6fa", "#dcf0fa"),
  planetarium: NIGHT("#080826", 0.85),
  harbor_dusk: DUSK("#f0a078", "#f4b890"),
  boat_pond: DAY("#a8d8fa", "#d0eafa"),
  dawn_platform: { bg: "#f0c0b0", fog: "#e8c8c0", amb: 1.0, ambColor: "#fff0e8", dir: 1.0, dirColor: "#ffd8b0", dirPos: [8, 6, 10] },
  wet_alley: NIGHT("#12121e", 1.0),
};
export const Backdrop9: React.FC<{ place: P9Place; frame: number }> = ({ place, frame }) => {
  switch (place) {
    case "yatai": return <Yatai frame={frame} />;
    case "used_books": return <UsedBooks frame={frame} />;
    case "sento_front": return <SentoFront frame={frame} />;
    case "gondola": return <Gondola frame={frame} />;
    case "observatory": return <Observatory frame={frame} />;
    case "sushi_belt": return <SushiBelt frame={frame} />;
    case "ferris_wheel": return <FerrisWheel frame={frame} />;
    case "record_shop": return <RecordShop frame={frame} />;
    case "ginkgo_road": return <GinkgoRoad frame={frame} />;
    case "karaoke_hall": return <KaraokeHall frame={frame} />;
    case "flower_shop": return <FlowerShop frame={frame} />;
    case "rooftop_beer": return <RooftopBeer frame={frame} />;
    case "shrine_steps": return <ShrineSteps frame={frame} />;
    case "planetarium": return <Planetarium frame={frame} />;
    case "harbor_dusk": return <HarborDusk frame={frame} />;
    case "boat_pond": return <BoatPond frame={frame} />;
    case "dawn_platform": return <DawnPlatform frame={frame} />;
    case "wet_alley": return <WetAlley frame={frame} />;
  }
};
