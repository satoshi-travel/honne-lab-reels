// 20261222_001「一緒に寝ると眠りは変わる？」用の場所セット(18か所・すべて新しい場所)。
import React from "react";
import { Box, Cyl, Sph, Cone, Ground, Tree, Bench, Lamp, Cloud, Crowd, farHills } from "./Places2";
import { Stars, Lantern, Skyline, Moon } from "./Places3";
import { Room, Win, Pend, Ceil, Steam } from "./Places7";

type V3 = [number, number, number];
const G = (x: number, z: number, ry: number, shirt: string, s = 0.85) => ({ x, z, ry, s, shirt });

const BedroomLampNight: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#3a3050" floor="#6a5a4a" trim="#2a2238" />
    <Box p={[0, 0.7, -6.4]} s={[7, 1.0, 3.6]} c="#e8dcc8" /><Box p={[0, 1.4, -6.4]} s={[6.6, 0.5, 3.4]} c="#a8b8d8" /><Box p={[-1.6, 1.9, -7.4]} s={[2, 0.4, 1]} c="#fff8f0" /><Box p={[1.6, 1.9, -7.4]} s={[2, 0.4, 1]} c="#fff8f0" />
    <Box p={[-4.6, 0.8, -7.6]} s={[1.2, 1.4, 1.2]} c="#8a6a4a" /><Cyl p={[-4.6, 1.8, -7.6]} rt={0.18} h={0.6} c="#f8e8c0" e="#ffd890" ei={1.4} /><Cone p={[-4.6, 2.3, -7.6]} r={0.6} h={0.6} c="#f4c880" e="#ffd070" ei={0.8} />
    <Win x={5.4} y={4.2} z={-8.7} w={3} h={2.6} c="#1a2048" e={0.4} /><Moon x={22} y={9} />
    <Box p={[-8, 2.6, -8.5]} s={[2.6, 3.6, 0.6]} c="#5a4a6a" /><Box p={[8, 0.5, -7]} s={[2.6, 0.5, 1.6]} c="#7a5a8a" />
  </group>
);
const SleeperTrainCabin: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#4a3a34" floor="#5a4a44" trim="#2a2020" />
    <Box p={[0, 1.0, -6]} s={[10, 0.7, 2.8]} c="#e8e0d8" /><Box p={[0, 1.5, -6]} s={[9.6, 0.4, 2.6]} c="#c85a4a" /><Box p={[-3.6, 1.9, -6.6]} s={[1.6, 0.35, 0.9]} c="#fff" />
    <Box p={[0, 3.6, -7.2]} s={[10, 0.6, 2.2]} c="#e0d8d0" /><Box p={[0, 4.0, -7.2]} s={[9.6, 0.3, 2]} c="#c85a4a" />
    <Win x={7.4} y={3.4} z={-8.7} w={3.6} h={2.2} c="#16204a" e={0.5} />{[0, 1, 2, 3].map((i) => <Sph key={i} p={[6 + ((frame * 0.12 + i * 2.2) % 8.8) - 1.2, 3.4, -8.55]} r={0.12} c="#ffe8a0" e="#ffe070" ei={1.4} />)}
    <Box p={[-7.4, 3.6, -8.5]} s={[1.6, 1.2, 0.2]} c="#2a2a30" /><Pend x={0} z={-4.4} c="#ffc070" /><Box p={[-8, 0.5, -4.6]} s={[2, 1.0, 1.4]} c="#8a5a3a" />
  </group>
);
const HotelRoomCityNight: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#2a3050" floor="#4a4a58" trim="#1a2038" />
    <Win x={0} y={4.2} z={-8.7} w={12} h={4.4} c="#101a3a" e={0.6} fr="#1a1a28" /><Skyline z={-9.2} n={14} seed={4} c="#2a3258" lit={1} h0={1.4} />
    <Box p={[-5, 0.8, -6]} s={[5, 0.9, 3]} c="#e8e8f0" /><Box p={[-5, 1.4, -6]} s={[4.6, 0.4, 2.8]} c="#7a8ac8" /><Box p={[5.6, 0.9, -6.4]} s={[2.6, 1.4, 1.4]} c="#8a6a4a" /><Cyl p={[5.6, 1.9, -6.4]} rt={0.2} h={0.5} c="#f8e8c0" e="#ffd890" ei={1.2} />
    <Box p={[8.6, 1.4, -8]} s={[2, 2.8, 1.2]} c="#5a5a68" /><Box p={[0, 0.5, -3.8]} s={[3, 0.3, 1]} c="#3a3a48" />
  </group>
);
const RyokanFutonRoom: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#e8dcc0" floor="#c8b080" trim="#6a4a2a" /><Ceil />
    {[-3.4, 1.6].map((x) => <group key={x}><Box p={[x, 0.2, -5.4]} s={[3.6, 0.3, 5]} c="#f8f4ec" /><Box p={[x, 0.45, -4.4]} s={[3.2, 0.2, 2.6]} c="#9ab0d0" /><Box p={[x, 0.5, -7.2]} s={[1.6, 0.3, 1]} c="#fff" /></group>)}
    <Box p={[7, 2.4, -8.6]} s={[3.6, 4.2, 0.2]} c="#f4ecd8" />{[0, 1, 2].map((i) => <Box key={i} p={[5.8 + i * 1.2, 2.4, -8.5]} s={[0.06, 4.2, 0.06]} c="#8a6a4a" />)}
    <Box p={[-8, 1.0, -8]} s={[2.4, 2, 1]} c="#8a5a3a" /><Cyl p={[-8, 2.4, -8]} rt={0.4} h={0.8} c="#4a8a6a" /><Pend x={-1} z={-4.2} c="#ffd8a0" />
  </group>
);
const SleepLabRoom: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#e4eaf0" floor="#9aa4ae" trim="#6a7a88" /><Ceil />
    {[-3.2, 3.2].map((x) => <group key={x}><Box p={[x, 0.7, -6]} s={[3, 0.8, 5]} c="#f4f4f6" /><Box p={[x, 1.2, -4.6]} s={[2.8, 0.3, 2.4]} c="#9ac0e0" /><Box p={[x, 1.2, -7.4]} s={[1.4, 0.3, 0.9]} c="#fff" /></group>)}
    <Box p={[0, 1.3, -8.4]} s={[5, 2.6, 0.5]} c="#2a3038" /><Box p={[0, 2.0, -8.1]} s={[3.6, 1.6, 0.05]} c="#0a2a1a" e="#3aff8a" ei={0.7} />
    {[0, 1, 2, 3, 4].map((i) => <Box key={i} p={[-1.4 + i * 0.7, 2.0 + Math.sin(frame * 0.12 + i * 1.3) * 0.35, -8.05]} s={[0.4, 0.05, 0.02]} c="#b8ffd8" e="#8affc0" ei={1} />)}
    <Cyl p={[-8.4, 2.4, -8]} rt={0.1} h={4.8} c="#6a6a72" /><Box p={[-8.4, 4.8, -7.6]} s={[0.8, 0.5, 0.3]} c="#c8ced4" />
  </group>
);
const CamperVanNight: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#2a3a2a" /><Box p={[0, 7, -34]} s={[120, 44, 0.5]} c="#101a3a" /><Stars n={44} frame={frame} y0={12} /><Moon x={-14} y={11} />
    <Box p={[0, 1.7, -8]} s={[11, 3, 4.4]} c="#e8e4dc" /><Box p={[0, 2.4, -5.78]} s={[8, 1.0, 0.05]} c="#ffe8b0" e="#ffd070" ei={0.9} /><Box p={[-3, 0.3, -5.8]} s={[1.4, 1.3, 1.3]} c="#222" rot={[0, 0, 0]} />
    <Cyl p={[-4, 0.5, -5.8]} rt={0.6} h={0.3} c="#222" rot={[Math.PI / 2, 0, 0]} /><Cyl p={[4, 0.5, -5.8]} rt={0.6} h={0.3} c="#222" rot={[Math.PI / 2, 0, 0]} />
    <Tree x={-10} z={-12} s={1.6} pine /><Tree x={11} z={-13} s={1.8} pine /><Box p={[7, 0.4, -4]} s={[1.4, 0.8, 1.4]} c="#8a5a3a" /><Sph p={[7, 1.0, -4]} r={0.3} c="#ff8a3a" e="#ff6a1a" ei={1.2} />
  </group>
);
const TentStarryField: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#2a3a30" /><Box p={[0, 7, -36]} s={[130, 46, 0.5]} c="#0e1638" /><Stars n={70} frame={frame} y0={10} />{farHills("#2a3a5a", "#3a4a6a")}
    <Cone p={[0, 2.2, -8]} r={4.4} h={4.4} c="#e8884a" /><Cone p={[0, 2.0, -7.7]} r={1.4} h={2.6} c="#ffe8b0" e="#ffd070" ei={0.8} />
    <Cone p={[-8, 1.6, -10]} r={3} h={3.2} c="#5ab0c8" /><Cone p={[9, 1.5, -11]} r={2.8} h={3} c="#7ab05a" />
    <Box p={[3.8, 0.35, -4.4]} s={[1.6, 0.4, 0.8]} c="#6a4a2a" /><Sph p={[3.8, 0.9, -4.4]} r={0.3} c="#ff8a3a" e="#ff6a1a" ei={1.3} /><Tree x={-13} z={-14} s={1.8} pine />
  </group>
);
const HammockLakeDusk: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#4a7a6a" /><Box p={[0, 6, -34]} s={[120, 44, 0.5]} c="#f0a07a" /><Sph p={[10, 3, -40]} r={4} c="#ffe0a0" e="#ffd070" ei={1.2} />{farHills("#2a3a5a", "#3a4a6a")}
    <Box p={[0, 0.05, -20]} s={[60, 0.1, 22]} c="#e8946a" op={0.8} /><Cloud x={-8} y={12} z={-28} s={2.2} frame={frame} c="#f8c0a0" />
    <Cyl p={[-6, 2.2, -6]} rt={0.25} h={4.4} c="#6a4a2a" /><Cyl p={[6, 2.2, -6]} rt={0.25} h={4.4} c="#6a4a2a" /><Box p={[0, 1.7, -6]} s={[10, 0.12, 1.4]} c="#e8c06a" /><Box p={[0, 1.5, -6]} s={[8, 0.1, 1.2]} c="#c8584a" />
    <Tree x={-12} z={-10} s={1.8} /><Tree x={13} z={-11} s={1.6} />
  </group>
);
const MorningBedroomCurtain: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#fbf2e0" floor="#c8a878" trim="#a8845a" /><Ceil />
    <Win x={-3} y={4.2} z={-8.7} w={5.4} h={4} c="#fff4c0" e={1.0} /><Box p={[-6.4, 4.2, -8.5]} s={[1.4, 4.6, 0.3]} c="#f4b8c8" /><Box p={[0.4, 4.2, -8.5]} s={[1.4, 4.6, 0.3]} c="#f4b8c8" />
    <Box p={[5, 0.7, -6.6]} s={[6, 1.0, 3.2]} c="#e8e0d0" /><Box p={[5, 1.3, -6.6]} s={[5.6, 0.4, 3]} c="#f8d8a8" /><Box p={[3.4, 1.7, -7.6]} s={[1.8, 0.35, 0.9]} c="#fff" />
    <Box p={[-4, 0.5, -5]} s={[2.4, 0.2, 1.8]} c="#e8a8b8" /><Box p={[-9, 0.8, -7]} s={[1.4, 1.6, 1]} c="#8a6a4a" /><Box p={[0, 6.4, -8.5]} s={[3, 1.0, 0.1]} c="#fff0a0" e="#ffe070" ei={0.6} />
  </group>
);
const SofaMovieNight: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#3a2a48" floor="#5a4a58" trim="#2a1a38" />
    <Box p={[0, 3.6, -8.5]} s={[8, 4.2, 0.3]} c="#10101c" /><Box p={[0, 3.6, -8.3]} s={[7.4, 3.7, 0.05]} c="#6a8ad8" e="#6a8ad8" ei={0.9} /><Box p={[0, 1.0, -8.3]} s={[9, 1.0, 0.8]} c="#2a2230" />
    <Box p={[0, 0.8, -4.6]} s={[7.5, 0.9, 2]} c="#c8584a" /><Box p={[0, 1.7, -3.8]} s={[7.5, 1.4, 0.5]} c="#b84a3a" />{[-2.6, 2.6].map((x) => <Box key={x} p={[x, 1.4, -4.6]} s={[0.9, 0.7, 0.9]} c="#f4d890" />)}
    <Box p={[-6, 0.4, -6.4]} s={[1.6, 0.8, 1.6]} c="#8a6a4a" /><Cyl p={[-6, 1.0, -6.4]} rt={0.4} h={0.5} c="#f8f0e0" /><Box p={[7.6, 1.4, -7]} s={[1.6, 2.8, 1.2]} c="#5a4a5a" />
  </group>
);
const BeddingShopAisle: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#f6f2ec" floor="#d8d0c4" trim="#a8a09a" /><Ceil />
    {[-7, 0, 7].map((x, i) => <group key={x}><Box p={[x, 0.7, -7]} s={[5, 1.0, 2.6]} c="#f4f4f6" /><Box p={[x, 1.25, -7]} s={[4.6, 0.3, 2.4]} c={["#9ab0d8", "#e8b0b8", "#b8d8b0"][i]} />{[0, 1].map((k) => <Box key={k} p={[x - 1 + k * 2, 1.65, -7.9]} s={[1.4, 0.4, 0.8]} c="#fff" />)}<Box p={[x, 3.8, -8.5]} s={[4, 0.8, 0.1]} c={["#5a7ab8", "#c86a7a", "#6aa87a"][i]} /></group>)}
    <Box p={[-3.5, 0.9, -4.2]} s={[1, 1.8, 1]} c="#e8d8c0" />{[0, 1, 2].map((i) => <Box key={i} p={[-3.5, 0.3 + i * 0.5, -4.2]} s={[1.2, 0.4, 1.2]} c={["#f8e8f0", "#e8f0f8", "#f0f8e8"][i]} />)}
  </group>
);
const FireplaceLodgeLounge: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#8a6a4a" floor="#6a4a32" trim="#4a3220" />
    <Box p={[0, 2.4, -8.5]} s={[6, 4.8, 0.8]} c="#a8a09a" /><Box p={[0, 1.2, -8.0]} s={[3.4, 2, 0.4]} c="#1a1210" />{[-0.6, 0, 0.6].map((x, i) => <Cone key={x} p={[x, 1.0 + Math.sin(frame * 0.3 + i) * 0.12, -7.8]} r={0.4} h={1.2 + Math.sin(frame * 0.25 + i * 2) * 0.2} c={["#ff8a2a", "#ffc040", "#ff5a1a"][i]} e="#ff8a2a" ei={1.4} />)}
    <Box p={[-5.4, 0.9, -5.2]} s={[2.6, 1.2, 2]} c="#7a3a2a" /><Box p={[5.4, 0.9, -5.2]} s={[2.6, 1.2, 2]} c="#7a3a2a" /><Box p={[0, 0.25, -4.4]} s={[5, 0.1, 2.6]} c="#c8a878" />
    <Box p={[-8.8, 3.6, -8.4]} s={[2.4, 3, 0.2]} c="#c8a070" /><Pend x={0} z={-4.8} c="#ffc070" />
  </group>
);
const FerryDeckNight: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#1a2a4a" /><Box p={[0, 7, -36]} s={[130, 46, 0.5]} c="#0e1638" /><Stars n={60} frame={frame} y0={11} /><Moon x={14} y={10} />
    <Box p={[0, 0.5, -5]} s={[40, 0.5, 5]} c="#8a8a90" /><Box p={[0, 1.6, -7.4]} s={[40, 0.1, 0.1]} c="#e8e8f0" />{[-14, -8, -2, 4, 10, 16].map((x) => <Cyl key={x} p={[x, 1.0, -7.4]} rt={0.07} h={2} c="#e8e8f0" />)}
    <Box p={[-9, 3, -9]} s={[6, 5, 2.4]} c="#e8e8f0" />{[0, 1, 2].map((i) => <Box key={i} p={[-11 + i * 2, 3.6, -7.78]} s={[1, 0.8, 0.05]} c="#ffe8a0" e="#ffd070" ei={0.9} />)}
    <Box p={[7, 0.4, -4]} s={[3, 0.5, 0.9]} c="#8a5a3a" /><Skyline z={-26} n={12} seed={6} c="#2a3258" lit={1} h0={2} /><Lamp x={12} z={-6} glow={0.8} />
  </group>
);
const ObservatoryDome: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#2a3050" floor="#3a3a48" trim="#1a2038" />
    <Sph p={[0, 5.2, -8.4]} r={4.2} c="#c8d0e0" /><Box p={[0, 5.4, -4.4]} s={[1.6, 5.4, 0.2]} c="#0e1638" e="#1a2a6a" ei={0.6} /><Cyl p={[0, 2.4, -6.4]} rt={0.5} h={4.8} c="#6a7a98" rot={[0.9, 0, 0]} />
    <Box p={[0, 0.5, -6]} s={[3, 1.0, 3]} c="#4a5068" /><Stars n={22} frame={frame} y0={8} z={-8.2} />
    <Box p={[-7, 1.6, -7.6]} s={[3, 3.2, 1.2]} c="#2a3248" /><Box p={[-7, 2.2, -6.96]} s={[2.4, 1.2, 0.05]} c="#0a1a3a" e="#4a8aff" ei={0.8} /><Box p={[7.4, 1.0, -7]} s={[2.4, 2.0, 1.4]} c="#5a4a38" />
  </group>
);
const RooftopStargazing: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#4a4a58" /><Box p={[0, 7, -36]} s={[130, 46, 0.5]} c="#0e1638" /><Stars n={70} frame={frame} y0={9} /><Skyline z={-22} n={14} seed={2} c="#2a3258" lit={0.8} h0={4} />
    <Box p={[0, 0.9, -9.6]} s={[34, 1.8, 0.3]} c="#7a7a88" /><Box p={[0, 0.4, -5]} s={[6, 0.3, 3]} c="#c85a4a" />{[-2, 2].map((x) => <Box key={x} p={[x, 0.7, -5]} s={[1.6, 0.4, 2.2]} c="#f4e8d8" />)}
    <Box p={[8, 1.2, -8]} s={[3, 2.4, 2]} c="#5a5a68" /><Cyl p={[8, 3.0, -8]} rt={0.5} h={1.2} c="#8a8a98" /><Lantern x={-6} y={3} z={-7} c="#ffd070" /><Lantern x={-3} y={3.4} z={-7} c="#ffa05a" /><Lantern x={0} y={3} z={-7} c="#ffd070" />
  </group>
);
const NightMarketLane: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#3a3a44" /><Box p={[0, 7, -30]} s={[120, 44, 0.5]} c="#1a1440" />
    {[-9, -3, 3, 9].map((x, i) => <group key={x}><Box p={[x, 1.1, -7]} s={[4.4, 2.2, 2.2]} c={["#e24a3a", "#f4a030", "#5a9ae0", "#7ac04a"][i]} /><Box p={[x, 2.5, -7]} s={[4.8, 0.3, 2.6]} c="#f8f0e0" /><Lantern x={x} y={3.4} z={-5.8} c={["#ff5a4a", "#ffc040"][i % 2]} /><Box p={[x, 1.2, -5.8]} s={[3.6, 0.5, 0.8]} c="#8a5a3a" /></group>)}
    <Steam x={-3} y={2.4} z={-7} frame={frame} /><Steam x={9} y={2.4} z={-7} frame={frame} /><Crowd frame={frame} guests={[G(-12, -3.4, 0.3, "#7a8aa8"), G(12, -3.2, -0.3, "#c88a6a")]} />
  </group>
);
const LakesideCabinPorch: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#4a5a3a" /><Box p={[0, 6, -34]} s={[120, 44, 0.5]} c="#1a2048" /><Stars n={50} frame={frame} y0={11} />{farHills("#2a3a5a", "#3a4a6a")}<Moon x={-12} y={11} />
    <Box p={[0, 0.05, -20]} s={[60, 0.1, 22]} c="#2a3a6a" op={0.85} /><Box p={[0, 0.3, -5]} s={[30, 0.4, 4]} c="#8a6a4a" />
    <Box p={[7, 2.4, -9]} s={[7, 4, 4]} c="#a07a52" /><Cone p={[7, 5.6, -9]} r={5.4} h={2.4} c="#6a3a2a" /><Box p={[6, 2.2, -6.96]} s={[1.6, 1.6, 0.05]} c="#ffe8b0" e="#ffd070" ei={1.0} />
    <Box p={[-6, 0.9, -5]} s={[2.6, 0.9, 0.7]} c="#6a4a2a" /><Lamp x={-11} z={-6} glow={0.8} /><Tree x={-13} z={-13} s={1.8} pine />
  </group>
);
const BreakfastBalconyMorning: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#d8d0c0" /><Box p={[0, 6, -34]} s={[120, 44, 0.5]} c="#ffe8b8" /><Sph p={[-10, 5, -40]} r={4.5} c="#fff4c0" e="#ffe880" ei={1.2} /><Skyline z={-24} n={12} seed={8} c="#b8c8d8" lit={0} h0={4} /><Cloud x={8} y={12} z={-30} s={2} frame={frame} />
    <Box p={[0, 0.6, -9.4]} s={[34, 1.2, 0.3]} c="#c8c0b0" /><Box p={[0, 1.0, -5.4]} s={[3.6, 0.2, 2.2]} c="#8a6a4a" /><Cyl p={[0, 0.5, -5.4]} rt={0.12} h={1} c="#6a4a2a" />
    <Cyl p={[-1, 1.25, -5.4]} rt={0.3} h={0.1} c="#fff" /><Cyl p={[1, 1.25, -5.4]} rt={0.3} h={0.1} c="#fff" /><Sph p={[0, 1.4, -5.4]} r={0.25} c="#f4c860" />
    <Box p={[-8, 0.8, -8]} s={[2.4, 1.6, 1]} c="#7a5a3a" /><Sph p={[-8, 2.0, -8]} r={0.7} c="#5fae5a" /><Sph p={[8, 1.6, -8]} r={0.9} c="#7ac08a" /><Cyl p={[8, 0.6, -8]} rt={0.5} h={1.2} c="#c8785a" />
  </group>
);

export const P18_PLACES = ["bedroom_lamp_night", "sleeper_train_cabin", "hotel_room_city_night", "ryokan_futon_room", "sleep_lab_room", "camper_van_night", "tent_starry_field", "hammock_lake_dusk", "morning_bedroom_curtain", "sofa_movie_night", "bedding_shop_aisle", "fireplace_lodge_lounge", "ferry_deck_night", "observatory_dome", "rooftop_stargazing", "night_market_lane", "lakeside_cabin_porch", "breakfast_balcony_morning"] as const;
export type P18Place = (typeof P18_PLACES)[number];

type Look = { bg: string; fog: string; amb: number; ambColor: string; dir: number; dirColor: string; dirPos: V3 };
const NIGHT = (bg: string, amb = 0.95): Look => ({ bg, fog: bg, amb, ambColor: "#b0b8ff", dir: 1.1, dirColor: "#dfe4ff", dirPos: [0, 8, 12] });
const INDOOR = (bg: string, ambColor: string, dirColor: string): Look => ({ bg, fog: bg, amb: 1.0, ambColor, dir: 1.0, dirColor, dirPos: [0, 7, 11] });
const DAY = (bg: string, fog: string): Look => ({ bg, fog, amb: 1.0, ambColor: "#ffffff", dir: 1.4, dirColor: "#fff6e0", dirPos: [-6, 12, 10] });
const DUSK = (bg: string): Look => ({ bg, fog: bg, amb: 1.0, ambColor: "#ffd8c0", dir: 1.2, dirColor: "#ffc890", dirPos: [-8, 6, 10] });
export const P18_LOOK: Record<P18Place, Look> = {
  bedroom_lamp_night: INDOOR("#3a3050", "#d8c8ff", "#ffd8b0"),
  sleeper_train_cabin: INDOOR("#4a3a34", "#ffe0c0", "#ffd0a0"),
  hotel_room_city_night: INDOOR("#2a3050", "#c8d0ff", "#e0e4ff"),
  ryokan_futon_room: INDOOR("#e8dcc0", "#fff0d0", "#ffe0b8"),
  sleep_lab_room: INDOOR("#e4eaf0", "#f4fcff", "#ffffff"),
  camper_van_night: NIGHT("#101a3a", 1.0),
  tent_starry_field: NIGHT("#0e1638", 1.0),
  hammock_lake_dusk: DUSK("#f0a07a"),
  morning_bedroom_curtain: INDOOR("#fbf2e0", "#fffbe8", "#fff4d0"),
  sofa_movie_night: INDOOR("#3a2a48", "#d8c8ff", "#c8d0ff"),
  bedding_shop_aisle: INDOOR("#f6f2ec", "#fffdf6", "#ffffff"),
  fireplace_lodge_lounge: INDOOR("#8a6a4a", "#ffd8a0", "#ffc080"),
  ferry_deck_night: NIGHT("#0e1638", 1.0),
  observatory_dome: INDOOR("#2a3050", "#c8d0ff", "#dfe4ff"),
  rooftop_stargazing: NIGHT("#0e1638", 1.0),
  night_market_lane: NIGHT("#1a1440", 1.05),
  lakeside_cabin_porch: NIGHT("#1a2048", 1.0),
  breakfast_balcony_morning: DAY("#ffe8b8", "#fff0d0"),
};
export const Backdrop18: React.FC<{ place: P18Place; frame: number }> = ({ place, frame }) => {
  switch (place) {
    case "bedroom_lamp_night": return <BedroomLampNight frame={frame} />;
    case "sleeper_train_cabin": return <SleeperTrainCabin frame={frame} />;
    case "hotel_room_city_night": return <HotelRoomCityNight frame={frame} />;
    case "ryokan_futon_room": return <RyokanFutonRoom frame={frame} />;
    case "sleep_lab_room": return <SleepLabRoom frame={frame} />;
    case "camper_van_night": return <CamperVanNight frame={frame} />;
    case "tent_starry_field": return <TentStarryField frame={frame} />;
    case "hammock_lake_dusk": return <HammockLakeDusk frame={frame} />;
    case "morning_bedroom_curtain": return <MorningBedroomCurtain frame={frame} />;
    case "sofa_movie_night": return <SofaMovieNight frame={frame} />;
    case "bedding_shop_aisle": return <BeddingShopAisle frame={frame} />;
    case "fireplace_lodge_lounge": return <FireplaceLodgeLounge frame={frame} />;
    case "ferry_deck_night": return <FerryDeckNight frame={frame} />;
    case "observatory_dome": return <ObservatoryDome frame={frame} />;
    case "rooftop_stargazing": return <RooftopStargazing frame={frame} />;
    case "night_market_lane": return <NightMarketLane frame={frame} />;
    case "lakeside_cabin_porch": return <LakesideCabinPorch frame={frame} />;
    case "breakfast_balcony_morning": return <BreakfastBalconyMorning frame={frame} />;
  }
};
