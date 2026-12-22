// 20261224_001「電話とメール、距離が縮まるのは?」用の場所セット(18か所・すべて新しい場所)。
import React from "react";
import { Box, Cyl, Sph, Cone, Ground, Tree, Lamp, Cloud, Crowd, farHills } from "./Places2";
import { Stars, Lantern, Skyline, Moon } from "./Places3";
import { Room, Win, Pend, Ceil, Steam } from "./Places7";

type V3 = [number, number, number];
const G = (x: number, z: number, ry: number, shirt: string, s = 0.85) => ({ x, z, ry, s, shirt });

const StudyDeskNightGlow: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#2a3050" floor="#4a3a30" trim="#1a1e38" />
    <Box p={[0, 1.0, -6.4]} s={[8, 0.2, 2.4]} c="#a07a4a" /><Box p={[-1.6, 1.9, -7]} s={[2.6, 1.6, 0.15]} c="#10121c" /><Box p={[-1.6, 1.9, -6.9]} s={[2.4, 1.4, 0.05]} c="#6aaaff" e="#6aaaff" ei={0.8} /><Cyl p={[2.6, 1.4, -6.2]} rt={0.35} h={0.7} c="#fff" /><Steam x={2.6} y={1.9} z={-6.2} frame={frame} />
    <Box p={[3.4, 1.2, -6.3]} s={[0.5, 0.05, 0.9]} c="#f8d84a" e="#f8d84a" ei={0.5} /><Win x={-8} y={4.4} z={-8.7} w={3.2} h={3} c="#1a2050" e={0.3} /><Stars n={14} frame={frame} y0={3} /><Box p={[8, 2.4, -8.4]} s={[2.4, 4.4, 0.5]} c="#6a4a2a" />{[0, 1, 2].map((k) => <Box key={k} p={[8, 1 + k * 1.3, -8.1]} s={[2, 0.9, 0.2]} c={["#c8584a", "#4a7ab8", "#e8b84a"][k]} />)}
  </group>
);
const CommuterTrainMorning: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#d8dce0" floor="#8a8a92" trim="#6a6a72" /><Ceil />
    {[-9, -3, 3, 9].map((x) => <Win key={x} x={x} y={3.8} z={-8.7} w={4} h={2.6} c="#bfe4f8" e={0.7} />)}
    <Box p={[0, 0.9, -7.2]} s={[22, 0.8, 1.6]} c="#2a6a4a" /><Box p={[0, 1.8, -7.9]} s={[22, 1.2, 0.3]} c="#2a6a4a" />{[-8, -2, 4, 10].map((x) => <Cyl key={x} p={[x, 3.2, -5]} rt={0.05} h={4.4} c="#c8c8d0" />)}<Box p={[0, 5.2, -5]} s={[24, 0.08, 0.08]} c="#c8c8d0" />{[-6, 0, 6].map((x) => <Cyl key={x} p={[x, 4.7, -5]} rt={0.4} h={0.1} c="#f8d84a" />)}
  </group>
);
const CampusCafeteriaNoon: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#f4ecdc" floor="#d8c8a8" trim="#8a6a4a" /><Ceil />
    {[-7, 0, 7].map((x) => <group key={x}><Box p={[x, 1.0, -6.2]} s={[4, 0.2, 1.8]} c="#c8a070" />{[-1.2, 1.2].map((d) => <Box key={d} p={[x + d, 0.5, -5]} s={[1, 0.9, 0.8]} c="#e8584a" />)}</group>)}
    <Box p={[0, 1.6, -8.6]} s={[16, 1.4, 0.8]} c="#c8c8d0" />{[-5, -1.6, 1.8, 5].map((x, i) => <Cyl key={x} p={[x, 2.5, -8.6]} rt={0.5} h={0.4} c={["#e8a838", "#c8584a", "#5aa86a", "#f4e0a0"][i]} />)}<Win x={-10} y={4} z={-8.7} w={3} h={2.4} c="#fff4d0" e={0.7} /><Pend x={-3} z={-5} c="#ffe0a0" /><Pend x={4} z={-5} c="#ffe0a0" />
  </group>
);
const SchoolCorridorLockers: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#e0e8d8" floor="#c8b898" trim="#7a8a6a" /><Ceil />
    {[-10, -7.6, -5.2, -2.8, -0.4, 2, 4.4, 6.8, 9.2].map((x, i) => <group key={x}><Box p={[x, 2.6, -8.5]} s={[2.2, 5, 0.6]} c={["#7a9ab8", "#8aa8c8"][i % 2]} /><Box p={[x, 3.4, -8.15]} s={[1.6, 0.2, 0.05]} c="#4a5a6a" /></group>)}
    <Win x={-12} y={3.6} z={-8.6} w={0.1} h={0.1} c="#fff" e={0} /><Box p={[0, 5.9, -8.3]} s={[5, 0.6, 0.1]} c="#2a6a4a" /><Box p={[0, 0.2, -4.4]} s={[22, 0.05, 1]} c="#e8d8b0" /><Pend x={-5} z={-5} c="#fff4c8" /><Pend x={5} z={-5} c="#fff4c8" />
  </group>
);
const MailboxStreetCorner: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#b8b0a0" /><Box p={[0, 6, -34]} s={[120, 44, 0.5]} c="#bfe4f8" /><Cloud x={-6} y={12} z={-28} s={2} frame={frame} />
    <Cyl p={[-3, 1.4, -6.2]} rt={0.7} h={2.8} c="#d8302a" /><Box p={[-3, 2.8, -6.2]} s={[1.5, 0.1, 1.5]} c="#a8201a" /><Box p={[-3, 2.0, -5.5]} s={[0.9, 0.12, 0.04]} c="#1a1a1a" />
    <Box p={[4, 2.4, -9]} s={[8, 4.8, 3]} c="#e8d8c0" /><Box p={[4, 5.0, -8]} s={[8.6, 0.5, 2]} c="#8a4a3a" /><Box p={[4, 1.5, -7.46]} s={[1.6, 2.6, 0.05]} c="#6a4a2a" /><Box p={[9, 3.6, -9]} s={[3, 7.2, 3]} c="#c8d0d8" /><Tree x={-11} z={-9} s={1.6} /><Lamp x={0.5} z={-6.5} glow={0.1} />
  </group>
);
const DormitoryLoungeEvening: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#e8d8c8" floor="#8a7a68" trim="#6a5040" /><Ceil />
    <Box p={[-3, 0.7, -6.4]} s={[5, 1, 1.8]} c="#7a5a8a" /><Box p={[-3, 1.5, -7.1]} s={[5, 1, 0.4]} c="#6a4a7a" /><Box p={[5, 0.6, -6.2]} s={[3, 0.3, 1.8]} c="#a07a4a" />
    <Box p={[8.5, 3.2, -8.4]} s={[3, 2, 0.2]} c="#10121c" /><Box p={[8.5, 3.2, -8.28]} s={[2.7, 1.7, 0.05]} c="#8ac0f0" e="#6aa0d8" ei={0.6} /><Box p={[-9, 1.6, -8]} s={[2.4, 3.2, 1.4]} c="#c8584a" /><Win x={0} y={4.2} z={-8.7} w={4} h={2.6} c="#f0907a" e={0.6} /><Pend x={-3} z={-5} c="#ffd890" />
  </group>
);
const HotCocoaStandWinter: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#e8eef4" /><Box p={[0, 6, -34]} s={[120, 44, 0.5]} c="#b8c8e0" />{farHills("#c8d4e4", "#d8e2ee")}
    <Box p={[0, 1.4, -7.4]} s={[7, 2.8, 2.2]} c="#8a2a2a" /><Box p={[0, 3.2, -7.4]} s={[8, 0.5, 3]} c="#f4f0e8" />{[-2.4, 0, 2.4].map((x, i) => <group key={x}><Cyl p={[x, 2.95, -6.2]} rt={0.3} h={0.5} c={["#fff", "#e8d8b0", "#f8a8c8"][i]} /><Steam x={x} y={3.4} z={-6.2} frame={frame + i * 8} /></group>)}
    {[-9, 9].map((x) => <Tree key={x} x={x} z={-10} s={1.8} />)}<Lantern x={-5} y={3.6} z={-6.4} c="#ffd070" /><Lantern x={5} y={3.6} z={-6.4} c="#ffd070" /><Sph p={[-12, 0.5, -5]} r={0.8} c="#fff" /><Sph p={[-12, 1.5, -5]} r={0.55} c="#fff" />
  </group>
);
const RooftopWaterTowerDusk: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#7a7a82" /><Box p={[0, 6, -34]} s={[120, 44, 0.5]} c="#f0907a" /><Sph p={[10, 5, -38]} r={4} c="#ffd890" e="#ffb860" ei={1.1} /><Skyline z={-24} n={14} seed={3} c="#6a5a7a" lit={0.4} h0={3} />
    <Cyl p={[-8, 3.4, -9]} rt={1.6} h={3} c="#8a8a92" /><Cone p={[-8, 5.6, -9]} r={1.8} h={1.2} c="#6a6a72" />{[-9, -7].map((x) => <Cyl key={x} p={[x, 1.0, -9]} rt={0.12} h={2} c="#5a5a62" />)}
    <Box p={[0, 0.5, -10]} s={[30, 1, 0.2]} c="#5a5a62" />{[-4, 0, 4].map((x) => <Box key={x} p={[x, 1.2, -6.4]} s={[1.6, 0.2, 0.6]} c="#c8a070" />)}<Box p={[7, 1.0, -7]} s={[2, 2, 1.6]} c="#9a9aa2" /><Cloud x={-6} y={11} z={-28} s={2} frame={frame} />
  </group>
);
const PetShopWindow: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#fbe8e0" floor="#d8c8b8" trim="#a87a6a" /><Ceil />
    {[-7, -2.5, 2.5, 7].map((x, i) => <group key={x}><Box p={[x, 1.6, -8.3]} s={[3.6, 2.6, 1.6]} c="#e8f0f4" op={0.9} /><Sph p={[x, 1.2, -8.2]} r={0.55} c={["#f8d8a0", "#c8a070", "#fff", "#a8a8b0"][i]} /><Sph p={[x - 0.3, 1.8, -8.2]} r={0.3} c={["#f8d8a0", "#c8a070", "#fff", "#a8a8b0"][i]} /></group>)}
    <Box p={[0, 5.2, -8.4]} s={[12, 1.1, 0.2]} c="#f87aa8" /><Box p={[-10, 2.2, -7]} s={[1.6, 4.4, 1.6]} c="#8ac8a8" />{[0, 1].map((k) => <Cyl key={k} p={[10, 0.6 + k * 1.2, -7]} rt={0.8} h={0.9} c="#c8a070" />)}<Pend x={0} z={-4.8} c="#ffe8d0" />
  </group>
);
const CyclingRoadDawn: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#8ac86a" /><Box p={[0, 6, -34]} s={[120, 44, 0.5]} c="#ffd0b0" /><Sph p={[-6, 3, -38]} r={4} c="#fff0b0" e="#ffe880" ei={1.2} />{farHills("#a0b8a0", "#b0c8b0")}
    <Box p={[0, 0.03, -6]} s={[40, 0.06, 3]} c="#c8b8a0" /><Box p={[0, 0.07, -6]} s={[40, 0.02, 0.15]} c="#fff" />{[-12, -6, 0, 6, 12].map((x) => <Lamp key={x} x={x} z={-8} glow={0.1} />)}
    <Box p={[0, 0.6, -11]} s={[40, 1.2, 0.3]} c="#9a9aa2" /><Tree x={-10} z={-13} s={1.8} /><Tree x={9} z={-13} s={1.6} /><Cloud x={8} y={12} z={-28} s={2} frame={frame} />
  </group>
);
const ChargingCafeCounter: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#e0e8ec" floor="#a89a88" trim="#6a7a88" /><Ceil />
    <Box p={[0, 1.0, -6.4]} s={[12, 0.2, 1.6]} c="#8a6a4a" />{[-4.5, 0, 4.5].map((x, i) => <group key={x}><Box p={[x, 1.25, -6.4]} s={[0.8, 0.5, 0.6]} c="#10121c" /><Box p={[x, 1.5, -6.1]} s={[0.5, 0.02, 0.3]} c="#6aaaff" e="#6aaaff" ei={0.8} /><Cyl p={[x + 1.2, 1.3, -6.4]} rt={0.25} h={0.5} c="#fff" /></group>)}
    <Box p={[0, 4.4, -8.5]} s={[14, 2.8, 0.2]} c="#2a3a4a" /><Box p={[0, 4.4, -8.38]} s={[13, 2.3, 0.05]} c="#e8f0e8" />{[-4, 0, 4].map((x) => <Box key={x} p={[x, 4.4, -8.3]} s={[3, 0.3, 0.02]} c="#2a3a4a" />)}<Pend x={-4} z={-5} c="#ffe0a0" /><Pend x={4} z={-5} c="#ffe0a0" />
  </group>
);
const ArtSupplyStore: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#f4f0e8" floor="#c8b8a0" trim="#8a7a6a" /><Ceil />
    {[-8, -3, 3, 8].map((x, i) => <group key={x}><Box p={[x, 2.4, -8.5]} s={[3.6, 4.6, 0.5]} c="#c8a070" />{[0, 1, 2, 3].map((k) => <group key={k}>{[0, 1, 2].map((m) => <Cyl key={m} p={[x - 1 + m * 1, 0.9 + k * 1.1, -8.1]} rt={0.18} h={0.7} c={["#e8584a", "#4a7ab8", "#f8d84a", "#5aa86a", "#a84ae8", "#ff8a3a"][(i + k + m) % 6]} />)}</group>)}</group>)}
    <Box p={[0, 0.8, -5.4]} s={[4, 0.1, 1.2]} c="#e8d8b8" /><Box p={[0, 0.4, -5.4]} s={[0.15, 0.8, 0.15]} c="#6a4a2a" /><Box p={[0, 1.8, -5.4]} s={[1.6, 1.2, 0.08]} c="#fff" /><Pend x={0} z={-4.4} c="#fff0c8" />
  </group>
);
const LevelCrossingSunset: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#8a8478" /><Box p={[0, 6, -34]} s={[120, 44, 0.5]} c="#f0907a" /><Sph p={[-8, 4, -38]} r={4.4} c="#ffd890" e="#ffb860" ei={1.2} /><Skyline z={-26} n={12} seed={11} c="#6a5a7a" lit={0.3} h0={3} />
    <Box p={[0, 0.1, -7]} s={[40, 0.2, 0.2]} c="#5a5a62" /><Box p={[0, 0.1, -8]} s={[40, 0.2, 0.2]} c="#5a5a62" />{[-12, -8, -4, 0, 4, 8, 12].map((x) => <Box key={x} p={[x, 0.02, -7.5]} s={[0.4, 0.05, 1.8]} c="#4a3a2a" />)}
    <Box p={[-3, 1.4, -4.6]} s={[0.2, 2.8, 0.2]} c="#e8d84a" /><Box p={[-3, 2.6, -4.6]} s={[1.8, 0.1, 0.1]} c="#e8d84a" /><Sph p={[-3.6, 3.1, -4.5]} r={0.2} c="#ff3a2a" e="#ff3a2a" ei={1.2} /><Sph p={[-2.4, 3.1, -4.5]} r={0.2} c="#ff3a2a" e="#ff3a2a" ei={Math.sin(frame * 0.3) > 0 ? 1.4 : 0.1} /><Tree x={10} z={-5} s={1.5} />
  </group>
);
const PoolBleachersIndoor: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#d8eef4" floor="#a8c8d0" trim="#5a8a9a" /><Ceil />
    <Box p={[0, 0.2, -8]} s={[30, 0.3, 4]} c="#4ab0e0" op={0.85} />{[0, 1, 2, 3, 4].map((i) => <Box key={i} p={[-8 + i * 4, 0.36, -8]} s={[0.1, 0.02, 4]} c="#fff" />)}
    {[0, 1, 2].map((k) => <Box key={k} p={[0, 0.5 + k * 0.5, -4.4 + k * 0.5]} s={[8, 0.5, 0.8]} c={["#8a9aa8", "#7a8a98", "#6a7a88"][k]} />)}<Win x={-9} y={4.4} z={-8.7} w={4} h={2.6} c="#fff4d0" e={0.8} /><Box p={[9, 2, -7]} s={[0.15, 3, 0.15]} c="#c8c8d0" /><Box p={[9, 3.4, -7]} s={[1.4, 0.8, 0.1]} c="#e8584a" /><Pend x={0} z={-5} c="#e8f4ff" />
  </group>
);
const NightBusTerminal: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#4a4a52" /><Box p={[0, 7, -32]} s={[120, 44, 0.5]} c="#14183a" /><Stars n={24} frame={frame} y0={12} /><Skyline z={-24} n={12} seed={6} c="#2a3258" lit={0.8} h0={3} />
    <Box p={[-4, 1.5, -8]} s={[9, 2.8, 2.4]} c="#e8d84a" /><Box p={[-4, 2.0, -6.78]} s={[8, 1.1, 0.05]} c="#bfe4f8" e="#ffe8a0" ei={0.7} /><Box p={[-4, 3.3, -6.8]} s={[2.4, 0.5, 0.05]} c="#10121c" e="#ff9a3a" ei={1} />{[-7.5, -0.5].map((x) => <Cyl key={x} p={[x, 0.45, -6.8]} rt={0.5} h={0.4} c="#2a2a2a" rot={[1.57, 0, 0]} />)}
    <Box p={[7, 4.6, -6]} s={[5, 0.3, 2.4]} c="#7a8a98" />{[5, 9].map((x) => <Cyl key={x} p={[x, 2.3, -6]} rt={0.1} h={4.6} c="#6a6a72" />)}<Lamp x={3} z={-5} glow={0.6} /><Box p={[7, 0.8, -6]} s={[3, 0.2, 1]} c="#6a4a2a" />
  </group>
);
const TempleGardenBench: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#b8c8a0" /><Box p={[0, 6, -34]} s={[120, 44, 0.5]} c="#d8ecf4" /><Cloud x={8} y={12} z={-28} s={2} frame={frame} />
    <Box p={[-6, 3.2, -11]} s={[9, 5.4, 4]} c="#8a4a3a" /><Cone p={[-6, 7, -11]} r={7} h={2.6} c="#3a3a40" /><Box p={[-6, 1.4, -8.96]} s={[2.4, 2.8, 0.05]} c="#4a2a1a" />
    <Box p={[3, 0.04, -6]} s={[16, 0.08, 4]} c="#e8e0d0" />{[0, 1, 2, 3, 4].map((i) => <Sph key={i} p={[-1 + i * 1.8, 0.2, -4]} r={0.4} c="#8a8a90" />)}<Box p={[1, 0.6, -6]} s={[3, 0.15, 0.9]} c="#8a6a4a" />{[0, 1].map((k) => <Box key={k} p={[-0.2 + k * 2.4, 0.3, -6]} s={[0.15, 0.6, 0.8]} c="#6a4a2a" />)}<Tree x={9} z={-9} s={1.9} /><Tree x={-13} z={-6} s={1.5} />
  </group>
);
const ChristmasMarketSquare: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#d8d8e0" /><Box p={[0, 7, -32]} s={[120, 44, 0.5]} c="#1a2048" /><Stars n={26} frame={frame} y0={13} />
    {[-9, -3, 3, 9].map((x, i) => <group key={x}><Box p={[x, 1.2, -8]} s={[3.6, 2.4, 2]} c="#f4f0e8" /><Cone p={[x, 3.2, -8]} r={2.6} h={1.6} c={["#c8302a", "#2a7a4a"][i % 2]} /><Sph p={[x - 0.8, 2.6, -6.9]} r={0.2} c="#ffe070" e="#ffd070" ei={1.2} /><Sph p={[x + 0.8, 2.4, -6.9]} r={0.2} c="#ff6a4a" e="#ff6a4a" ei={1} /></group>)}
    <Cone p={[0, 3.6, -12]} r={2.6} h={7} c="#2a7a4a" />{[0, 1, 2, 3, 4].map((k) => <Sph key={k} p={[Math.sin(k * 2) * 1.2, 1.4 + k * 1.2, -10.6]} r={0.18} c={["#ff6a4a", "#ffe070"][k % 2]} e={["#ff6a4a", "#ffe070"][k % 2]} ei={1.2} />)}<Sph p={[0, 7.3, -12]} r={0.4} c="#ffe070" e="#ffe070" ei={1.6} />
  </group>
);
const SunriseCafeTerrace: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#d8c8b0" /><Box p={[0, 6, -34]} s={[120, 44, 0.5]} c="#ffd0a0" /><Sph p={[0, 4, -38]} r={5} c="#fff0b0" e="#ffe880" ei={1.2} />{farHills("#e8a888", "#f0b898")}
    {[-5, 5].map((x) => <group key={x}><Cyl p={[x, 0.55, -6.4]} rt={0.1} h={1.1} c="#5a4a3a" /><Cyl p={[x, 1.15, -6.4]} rt={0.8} h={0.1} c="#f4ecdc" /><Cyl p={[x - 0.2, 1.4, -6.4]} rt={0.2} h={0.4} c="#fff" /><Steam x={x - 0.2} y={1.7} z={-6.4} frame={frame + x} /></group>)}
    <Box p={[0, 0.7, -9.4]} s={[30, 1.4, 0.3]} c="#c8a888" />{[-10, -4, 4, 10].map((x) => <Cyl key={x} p={[x, 1.8, -9.4]} rt={0.4} h={0.8} c="#c8785a" />)}<Cloud x={-9} y={11} z={-28} s={2.2} frame={frame} /><Tree x={-14} z={-10} s={1.5} />
  </group>
);
export const P20_PLACES = ["study_desk_night_glow", "commuter_train_morning", "campus_cafeteria_noon", "school_corridor_lockers", "mailbox_street_corner", "dormitory_lounge_evening", "hot_cocoa_stand_winter", "rooftop_water_tower_dusk", "pet_shop_window", "cycling_road_dawn", "charging_cafe_counter", "art_supply_store", "level_crossing_sunset", "pool_bleachers_indoor", "night_bus_terminal", "temple_garden_bench", "christmas_market_square", "sunrise_cafe_terrace"] as const;
export type P20Place = (typeof P20_PLACES)[number];

type Look = { bg: string; fog: string; amb: number; ambColor: string; dir: number; dirColor: string; dirPos: V3 };
const NIGHT = (bg: string, amb = 0.95): Look => ({ bg, fog: bg, amb, ambColor: "#b0b8ff", dir: 1.1, dirColor: "#dfe4ff", dirPos: [0, 8, 12] });
const INDOOR = (bg: string, ambColor: string, dirColor: string): Look => ({ bg, fog: bg, amb: 1.0, ambColor, dir: 1.0, dirColor, dirPos: [0, 7, 11] });
const DAY = (bg: string, fog: string): Look => ({ bg, fog, amb: 1.0, ambColor: "#ffffff", dir: 1.4, dirColor: "#fff6e0", dirPos: [-6, 12, 10] });
const DUSK = (bg: string): Look => ({ bg, fog: bg, amb: 1.0, ambColor: "#ffd8c0", dir: 1.2, dirColor: "#ffc890", dirPos: [-8, 6, 10] });
export const P20_LOOK: Record<P20Place, Look> = {
  study_desk_night_glow: NIGHT("#2a3050", 0.95),
  commuter_train_morning: INDOOR("#d8dce0", "#ffffff", "#ffffff"),
  campus_cafeteria_noon: INDOOR("#f4ecdc", "#fffaf0", "#ffffff"),
  school_corridor_lockers: INDOOR("#e0e8d8", "#f8fff0", "#ffffff"),
  mailbox_street_corner: DAY("#bfe4f8", "#e0f2fc"),
  dormitory_lounge_evening: INDOOR("#e8d8c8", "#ffe4c8", "#ffd0a0"),
  hot_cocoa_stand_winter: DAY("#b8c8e0", "#d8e2ee"),
  rooftop_water_tower_dusk: DUSK("#f0907a"),
  pet_shop_window: INDOOR("#fbe8e0", "#fff4ee", "#ffffff"),
  cycling_road_dawn: DUSK("#ffd0b0"),
  charging_cafe_counter: INDOOR("#e0e8ec", "#f4fcff", "#ffffff"),
  art_supply_store: INDOOR("#f4f0e8", "#fffdf6", "#ffffff"),
  level_crossing_sunset: DUSK("#f0907a"),
  pool_bleachers_indoor: INDOOR("#d8eef4", "#f0fcff", "#ffffff"),
  night_bus_terminal: NIGHT("#14183a", 1.05),
  temple_garden_bench: DAY("#d8ecf4", "#eaf4fa"),
  christmas_market_square: NIGHT("#1a2048", 1.05),
  sunrise_cafe_terrace: DUSK("#ffd0a0"),
};
export const Backdrop20: React.FC<{ place: P20Place; frame: number }> = ({ place, frame }) => {
  switch (place) {
    case "study_desk_night_glow": return <StudyDeskNightGlow frame={frame} />;
    case "commuter_train_morning": return <CommuterTrainMorning frame={frame} />;
    case "campus_cafeteria_noon": return <CampusCafeteriaNoon frame={frame} />;
    case "school_corridor_lockers": return <SchoolCorridorLockers frame={frame} />;
    case "mailbox_street_corner": return <MailboxStreetCorner frame={frame} />;
    case "dormitory_lounge_evening": return <DormitoryLoungeEvening frame={frame} />;
    case "hot_cocoa_stand_winter": return <HotCocoaStandWinter frame={frame} />;
    case "rooftop_water_tower_dusk": return <RooftopWaterTowerDusk frame={frame} />;
    case "pet_shop_window": return <PetShopWindow frame={frame} />;
    case "cycling_road_dawn": return <CyclingRoadDawn frame={frame} />;
    case "charging_cafe_counter": return <ChargingCafeCounter frame={frame} />;
    case "art_supply_store": return <ArtSupplyStore frame={frame} />;
    case "level_crossing_sunset": return <LevelCrossingSunset frame={frame} />;
    case "pool_bleachers_indoor": return <PoolBleachersIndoor frame={frame} />;
    case "night_bus_terminal": return <NightBusTerminal frame={frame} />;
    case "temple_garden_bench": return <TempleGardenBench frame={frame} />;
    case "christmas_market_square": return <ChristmasMarketSquare frame={frame} />;
    case "sunrise_cafe_terrace": return <SunriseCafeTerrace frame={frame} />;
  }
};
