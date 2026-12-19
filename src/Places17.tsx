// 20261221_001「ケンカのときの『私たち』」用の場所セット(18か所・すべて新しい場所)。
import React from "react";
import { Box, Cyl, Sph, Cone, Ground, Tree, Bench, Lamp, Cloud, Crowd, sunnySky, farHills } from "./Places2";
import { Stars, Lantern, Skyline } from "./Places3";
import { Room, Win, Pend, Ceil, Steam } from "./Places7";

type V3 = [number, number, number];
const G = (x: number, z: number, ry: number, shirt: string, s = 0.85) => ({ x, z, ry, s, shirt });

const KitchenSinkDusk: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#fbefdc" floor="#b89870" trim="#8a6a4a" /><Ceil />
    <Win x={-5} y={3.6} z={-8.7} w={4} h={2.6} c="#f4a86a" e={0.6} />
    <Box p={[3, 1.0, -7.6]} s={[9, 2, 1.6]} c="#e8e0d0" /><Box p={[3, 2.05, -7.6]} s={[9.2, 0.15, 1.8]} c="#8a8a90" /><Box p={[2, 2.12, -7.6]} s={[2.2, 0.06, 1.2]} c="#aab4c0" /><Cyl p={[2.6, 2.7, -8.2]} rt={0.07} h={1.2} c="#c0c8d0" />
    <Box p={[5.8, 2.3, -7.6]} s={[1.2, 0.5, 0.9]} c="#f8f8f8" /><Cyl p={[0, 2.35, -7.4]} rt={0.35} h={0.5} c="#e8628a" />
    <Box p={[3, 4.8, -8.5]} s={[9, 1.3, 0.8]} c="#d8c8a8" />{[-1, 1.5, 4, 6.5].map((x) => <Cyl key={x} p={[x, 4.9, -8.0]} rt={0.18} h={0.9} c="#f2e6d0" />)}
    <Steam x={5.8} y={3.0} z={-7.6} frame={frame} /><Pend x={0} z={-4.8} c="#ffd890" />
  </group>
);
const StationPlatformAmber: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#8a8a90" /><Box p={[0, 6, -32]} s={[110, 40, 0.5]} c="#f2a870" /><Skyline z={-24} n={10} seed={9} c="#8a6a7a" lit={0.2} h0={4} />
    <Box p={[0, 0.3, -5]} s={[40, 0.6, 2.4]} c="#d8d4c8" /><Box p={[0, 0.65, -4.1]} s={[40, 0.06, 0.3]} c="#f4d040" />
    <Box p={[0, -0.2, -10]} s={[40, 0.3, 4]} c="#4a4a52" />{[-1, 1].map((k) => <Box key={k} p={[0, -0.05, -9 - k * 1.2]} s={[40, 0.1, 0.15]} c="#a8a8b0" />)}
    <Box p={[0, 4.2, -5.6]} s={[22, 0.3, 3.4]} c="#6a7080" />{[-9, -3, 3, 9].map((x) => <Cyl key={x} p={[x, 2.1, -4.2]} rt={0.1} h={4.2} c="#6a7080" />)}
    <Box p={[-6, 3.4, -4.1]} s={[3.6, 0.8, 0.1]} c="#2a5a8a" e="#4a8aca" ei={0.4} /><Bench x={7} z={-5.6} w={3} />
    <Crowd frame={frame} guests={[G(-11, -3.4, 0.3, "#7a8aa8"), G(11, -3.2, -0.3, "#c88a6a")]} />
  </group>
);
const CarparkRoofSunset: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#6a6a72" /><Box p={[0, 6, -34]} s={[120, 44, 0.5]} c="#f08a6a" /><Sph p={[-6, 4, -40]} r={4.5} c="#ffd890" e="#ffc060" ei={1.2} /><Skyline z={-26} n={12} seed={3} c="#7a5a6a" lit={0.3} h0={4} />
    {[-9, -4.5, 0, 4.5, 9].map((x) => <Box key={x} p={[x, 0.02, -6]} s={[0.12, 0.02, 3.4]} c="#f8f8f8" />)}
    <Box p={[-6, 0.7, -7.4]} s={[3.4, 1.3, 1.6]} c="#5a8ad0" /><Box p={[-6.2, 1.5, -7.4]} s={[2, 0.7, 1.4]} c="#cfe0f0" /><Box p={[7, 0.7, -7.4]} s={[3.2, 1.3, 1.6]} c="#d85a4a" /><Box p={[6.8, 1.5, -7.4]} s={[1.9, 0.7, 1.4]} c="#cfe0f0" />
    <Box p={[0, 0.6, -9.6]} s={[30, 1.2, 0.3]} c="#9a9aa2" /><Lamp x={-12} z={-8} glow={0.5} /><Lamp x={12} z={-8} glow={0.5} />
  </group>
);
const KotatsuWinterRoom: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#f2e4cc" floor="#c8a878" trim="#7a5a3a" /><Ceil />
    <Box p={[0, 0.55, -5.4]} s={[4.4, 0.25, 3]} c="#8a5a3a" /><Box p={[0, 0.85, -5.4]} s={[5, 0.35, 3.6]} c="#c8584a" />{[-1.2, 0, 1.2].map((x) => <Sph key={x} p={[x, 1.2, -5.4]} r={0.32} c="#f08a2a" />)}
    <Win x={-6} y={3.8} z={-8.7} w={3.6} h={2.8} c="#dfeaf8" e={0.5} /><Box p={[7, 1.6, -8]} s={[2.4, 3.2, 1.4]} c="#a8825a" /><Box p={[7, 3.4, -8]} s={[2.0, 0.5, 1.0]} c="#8a6a4a" />
    <Box p={[-1, 2.4, -8.6]} s={[2.4, 3.2, 0.1]} c="#f8f0e0" />{[0, 1, 2].map((i) => <Box key={i} p={[-1.7 + i * 0.7, 2.4, -8.5]} s={[0.5, 2.6, 0.04]} c={["#7a9ac8", "#c8a860", "#a86a5a"][i]} />)}
    <Pend x={-3} z={-4.6} c="#ffd890" /><Pend x={3} z={-4.6} c="#ffd890" />
  </group>
);
const LaundryFoldRoom: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#eaf2f6" floor="#b0bcc4" trim="#6a7a88" /><Ceil />
    <Box p={[0, 5.4, -7]} s={[18, 0.1, 0.1]} c="#8a98a4" />{[-6, -3, 0, 3, 6].map((x, i) => <group key={x}><Box p={[x, 4.4, -7]} s={[1.6, 2, 0.08]} c={["#e8628a", "#f4f8ff", "#5ab0e8", "#f4d040", "#7ac08a"][i]} /><Box p={[x, 5.3, -7]} s={[0.1, 0.2, 0.1]} c="#6a6a72" /></group>)}
    <Box p={[8.6, 1.6, -7.8]} s={[2.4, 3.2, 2]} c="#f4f4f6" /><Cyl p={[8.6, 1.8, -6.7]} rt={0.8} h={0.2} c="#4a6a8a" rot={[Math.PI / 2, 0, 0]} />
    <Box p={[-8.6, 1.0, -7.4]} s={[3, 2, 2.2]} c="#c8a070" /><Box p={[-8.6, 2.2, -7.4]} s={[2.4, 0.5, 1.6]} c="#f8f0f8" /><Box p={[0, 1.0, -5.6]} s={[5, 0.25, 2.4]} c="#a88a62" />
  </group>
);
const SupermarketFreshAisle: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#f4f8ee" floor="#d8d4c8" trim="#5a8a5a" /><Ceil />
    {[-7, 0, 7].map((x, i) => <group key={x}><Box p={[x, 1.2, -7.6]} s={[5.4, 2.4, 1.6]} c="#e8ecf0" />{[0, 1, 2, 3].map((k) => <Sph key={k} p={[x - 2 + k * 1.3, 2.7, -7.6]} r={0.4} c={["#e24a3a", "#f4a030", "#7ac04a", "#e8d040"][(k + i) % 4]} />)}<Box p={[x, 3.8, -8.5]} s={[5.4, 0.9, 0.1]} c={["#e8628a", "#5ab0e8", "#f4c040"][i]} /></group>)}
    <Box p={[-3, 0.6, -5]} s={[1.4, 0.15, 1]} c="#8a9098" /><Box p={[-3, 1.2, -5.4]} s={[1.4, 0.7, 0.05]} c="#c8ced4" /><Cyl p={[-3.6, 0.15, -4.6]} rt={0.12} h={0.3} c="#2a2a2a" />
  </group>
);
const StairLandingLight: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#e8e4dc" floor="#a8a49c" trim="#7a766e" /><Ceil />
    {[0, 1, 2, 3, 4].map((i) => <Box key={i} p={[-7 + i * 1.1, 0.3 + i * 0.5, -7]} s={[1.2, 0.5 + i * 0.5, 2.4]} c="#c8c4bc" />)}
    <Box p={[-4.5, 3.4, -8]} s={[7, 0.12, 0.12]} c="#6a6660" /><Box p={[6, 2.2, -8.7]} s={[2.6, 4.2, 0.1]} c="#8a6a4a" /><Cyl p={[7, 2.2, -8.5]} rt={0.1} h={0.1} c="#d8b840" rot={[Math.PI / 2, 0, 0]} />
    <Win x={-8.5} y={4.4} z={-8.7} w={2.4} h={2.4} c="#cfe6f7" e={0.6} /><Box p={[9.4, 1.0, -7]} s={[1.2, 2, 1.2]} c="#5a8a5a" /><Pend x={2} z={-4.8} c="#fff0c0" />
  </group>
);
const VerandaPlantsEvening: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#a8886a" /><Box p={[0, 6, -32]} s={[110, 40, 0.5]} c="#e8906a" /><Cloud x={-10} y={12} z={-28} s={2.2} frame={frame} c="#f8c8a0" /><Cloud x={10} y={14} z={-30} s={2.6} frame={frame} c="#f8d0a8" /><Skyline z={-22} n={9} seed={4} c="#7a5a6a" lit={0.3} h0={4} />
    <Box p={[0, 1.1, -5.4]} s={[22, 0.2, 0.2]} c="#6a4a32" />{[-10, -5, 0, 5, 10].map((x) => <Box key={x} p={[x, 0.55, -5.4]} s={[0.15, 1.1, 0.15]} c="#6a4a32" />)}
    {[-8, -2, 5, 9].map((x, i) => <group key={x}><Cyl p={[x, 0.4, -6.4]} rt={0.5} rb={0.35} h={0.8} c="#c8704a" /><Sph p={[x, 1.2, -6.4]} r={0.6 + (i % 2) * 0.2} c="#4f9a4e" /></group>)}
    <Box p={[-4, 0.5, -7.6]} s={[2.4, 1, 1]} c="#8a6a4a" /><Sph p={[-4, 1.3, -7.6]} r={0.5} c="#e8628a" /><Lantern x={4} y={3.6} z={-6} c="#f4a040" s={1} />
  </group>
);
const FishmarketMorningStalls: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#9aa0a8" /><Box p={[0, 6, -32]} s={[110, 40, 0.5]} c="#bfe0f5" /><Cloud x={-6} y={14} z={-28} s={2} frame={frame} />
    {[-8, 0, 8].map((x, i) => <group key={x}><Box p={[x, 0.8, -7]} s={[5.6, 1.6, 1.8]} c="#e8ecf0" /><Box p={[x, 1.65, -7]} s={[5.4, 0.1, 1.6]} c="#aab8c8" />{[0, 1, 2, 3].map((k) => <Box key={k} p={[x - 1.9 + k * 1.25, 1.8, -7]} s={[0.9, 0.15, 0.4]} c={["#8aa8c8", "#e8a09a", "#c8d4dc", "#d8b878"][(k + i) % 4]} />)}<Box p={[x, 4.6, -7]} s={[6, 0.3, 2.4]} c={["#2a5a8a", "#c8283a", "#2a8a6a"][i]} />{[-2.8, 2.8].map((d) => <Cyl key={d} p={[x + d, 2.3, -6]} rt={0.07} h={4.6} c="#6a7080" />)}</group>)}
    <Crowd frame={frame} guests={[G(-12, -3.6, 0.3, "#d8a860"), G(12, -3.4, -0.4, "#7a8aa8")]} />
  </group>
);
const OnsenTownLobby: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#ecdcc0" floor="#9a7a52" trim="#5a3a22" /><Ceil />
    <Box p={[0, 3.6, -8.7]} s={[9, 3.4, 0.1]} c="#2a3a58" /><Box p={[0, 3.6, -8.6]} s={[6, 1.8, 0.04]} c="#f4f0e0" />
    <Lantern x={-6} y={4.4} z={-5.2} c="#e24a2a" s={1.1} /><Lantern x={6} y={4.4} z={-5.2} c="#e24a2a" s={1.1} />
    <Box p={[-8, 0.9, -7.2]} s={[3, 1.8, 1.4]} c="#7a4a2a" />{[0, 1, 2].map((i) => <Cyl key={i} p={[-9 + i * 0.9, 2.0, -7.2]} rt={0.18} h={0.4} c="#f4e8d0" />)}
    <Box p={[8, 0.7, -7]} s={[3.2, 0.3, 1.8]} c="#a87a4a" /><Box p={[8, 0.35, -7]} s={[3, 0.7, 1.6]} c="#c8584a" /><Steam x={-8.8} y={2.4} z={-7.2} frame={frame} />
  </group>
);
const BikeParkingLot: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#8a8e94" />{sunnySky(frame)}<Box p={[0, 4, -12]} s={[40, 8, 0.4]} c="#d8d4cc" />
    {[-9, -6, -3, 0, 3, 6, 9].map((x, i) => <group key={x}><Box p={[x, 0.45, -7]} s={[0.05, 0.9, 1.6]} c="#5a6070" />{i % 2 === 0 && <><Cyl p={[x + 0.5, 0.45, -7]} rt={0.42} h={0.08} c="#2a2a2a" rot={[0, 0, Math.PI / 2]} /><Cyl p={[x + 0.5, 0.45, -7.7]} rt={0.42} h={0.08} c="#2a2a2a" rot={[0, 0, Math.PI / 2]} /><Box p={[x + 0.5, 0.8, -7.35]} s={[0.08, 0.5, 0.8]} c={["#e24a5a", "#3b8be0", "#6cc08b", "#f2c14e"][i % 4]} /></>}</group>)}
    <Box p={[0, 2.6, -9.4]} s={[22, 0.2, 2.6]} c="#6a7a8a" />{[-10, 10].map((x) => <Cyl key={x} p={[x, 1.3, -8.4]} rt={0.1} h={2.6} c="#6a7080" />)}<Tree x={-12} z={-7} s={1.2} /><Tree x={13} z={-7} s={1.4} />
  </group>
);
const HardwareAisle: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#f0eee8" floor="#aaa8a0" trim="#d8a020" /><Ceil />
    {[-7, 0, 7].map((x, i) => <group key={x}><Box p={[x, 2.6, -8.4]} s={[5.4, 4.8, 0.5]} c="#c8ccd2" />{[0, 1, 2, 3].map((r) => [0, 1, 2, 3, 4].map((k) => <Box key={r * 5 + k} p={[x - 2 + k * 1.0, 1.0 + r * 1.1, -8.08]} s={[0.7, 0.7, 0.1]} c={["#e24a3a", "#f4c040", "#3b8be0", "#6cc08b", "#e8e8f0"][(r + k + i) % 5]} />))}</group>)}
    <Box p={[0, 0.6, -5.4]} s={[2.6, 1.2, 1.2]} c="#d8a020" />{[-0.8, 0, 0.8].map((x) => <Cyl key={x} p={[x, 1.4, -5.4]} rt={0.2} h={0.5} c="#8a5a3a" />)}<Pend x={-3} z={-4.6} c="#fffbe8" /><Pend x={3} z={-4.6} c="#fffbe8" />
  </group>
);
const SkatingRinkEdge: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#e4f2fa" /><Box p={[0, 6, -30]} s={[100, 40, 0.5]} c="#cfe0f0" /><Box p={[0, 5, -16]} s={[44, 10, 0.5]} c="#8aa8c8" />
    <Box p={[0, 0.5, -5]} s={[34, 1, 0.2]} c="#f8f8fc" /><Box p={[0, 1.02, -5]} s={[34, 0.06, 0.4]} c="#5a8ac8" />
    {[-12, -6, 0, 6, 12].map((x) => <Box key={x} p={[x, 3.6, -14]} s={[0.4, 3, 0.4]} c="#4a5a78" />)}{[-12, -6, 0, 6, 12].map((x, i) => <Sph key={x} p={[x, 5.4, -14]} r={0.5} c={["#fff8c8", "#ffc8d8", "#c8e8ff", "#fff8c8", "#d8ffc8"][i]} e="#ffffff" ei={0.8} />)}
    <Box p={[-8, 0.35, -8]} s={[2.4, 0.7, 1]} c="#8a98a8" /><Box p={[9, 0.35, -8]} s={[2.4, 0.7, 1]} c="#8a98a8" /><Crowd frame={frame} guests={[G(-3, -9, 0.4, "#e45a5a", 0.7), G(4, -10, -0.4, "#6cc08b", 0.7), G(10, -9.4, 0.2, "#f2c14e", 0.7)]} />
  </group>
);
const BlossomWalkway: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#d8c8b8" />{sunnySky(frame)}{farHills("#a8c8a0", "#b8d8b0")}
    {[-12, -6, 6, 12].map((x) => <Tree key={x} x={x} z={-6.4} s={1.7} c="#f4a8c0" />)}<Tree x={0} z={-9} s={2} c="#f8b8cc" />
    {Array.from({ length: 24 }).map((_, i) => { const u = (frame * 0.008 + i * 0.113) % 1; return <Sph key={i} p={[-12 + ((i * 5.7) % 24) + u * 2, 8 - u * 8, -8 + ((i * 2.3) % 5)]} r={0.1} c="#ffd8e4" />; })}
    <Box p={[0, 0.03, -4.4]} s={[30, 0.05, 2.6]} c="#c8b8a8" /><Bench x={-5} z={-5.2} w={3} /><Lamp x={8} z={-5.6} glow={0.3} />
  </group>
);
const TrailheadSign: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#8a7a5a" />{sunnySky(frame)}{farHills("#5a8a6a", "#7aa88a")}
    {[-13, -9, 9, 13].map((x, i) => <Tree key={x} x={x} z={-7 - (i % 2)} s={1.8} pine />)}
    <Box p={[0, 1.6, -6]} s={[0.25, 3.2, 0.25]} c="#6a4a2a" /><Box p={[0, 3.0, -5.9]} s={[3.4, 1.4, 0.18]} c="#8a5a32" /><Box p={[-0.3, 3.0, -5.78]} s={[2.4, 0.2, 0.04]} c="#f4e8c8" /><Box p={[-0.3, 2.7, -5.78]} s={[1.6, 0.2, 0.04]} c="#f4e8c8" />
    <Box p={[4, 0.4, -5]} s={[1.6, 0.8, 1.2]} c="#8a8a90" /><Box p={[-5, 0.3, -5.4]} s={[1.2, 0.6, 1]} c="#9a9aa0" /><Box p={[0, 0.03, -3]} s={[3, 0.05, 6]} c="#a89878" />
  </group>
);
const PotteryWorkshop: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#f0e2cc" floor="#b8a078" trim="#6a4a32" /><Ceil />
    {[0, 1, 2].map((r) => <Box key={r} p={[-6, 1.4 + r * 1.3, -8.4]} s={[6, 0.12, 1]} c="#8a6a4a" />)}{[0, 1, 2].map((r) => [0, 1, 2, 3].map((k) => <Cyl key={r * 4 + k} p={[-8 + k * 1.4, 1.75 + r * 1.3, -8.4]} rt={0.3} rb={0.22} h={0.6} c={["#c8704a", "#e8d8b8", "#5a7a9a", "#a8825a"][(k + r) % 4]} />))}
    <Box p={[6, 0.9, -7]} s={[3, 1.8, 1.8]} c="#a87a4a" /><Cyl p={[5.4, 2.0, -7]} rt={0.5} h={0.3} c="#8a8a90" /><Cyl p={[6.6, 1.95, -7]} rt={0.35} rb={0.45} h={0.45} c="#c8704a" />
    <Win x={0} y={4.4} z={-8.7} w={3} h={2} c="#f4f8ff" e={0.6} /><Pend x={-3} z={-4.6} c="#ffd890" /><Pend x={3} z={-4.6} c="#ffd890" />
  </group>
);
const BowlingLane: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#241a44" floor="#6a4a2a" trim="#e8628a" z={-9} /><Ceil xs={[-6, 0, 6]} />
    <Box p={[0, 0.06, -6]} s={[16, 0.1, 5]} c="#d8a868" />{[-6, -2, 2, 6].map((x) => <Box key={x} p={[x, 0.13, -6]} s={[0.08, 0.04, 5]} c="#8a5a32" />)}
    {[0, 1, 2, 3].map((r) => Array.from({ length: 4 - r }).map((_, k) => <Cyl key={r * 4 + k} p={[-1.4 + k * 0.8 + r * 0.4 + 4.2, 0.5, -8.4 + r * 0.2]} rt={0.14} rb={0.2} h={0.9} c="#fff8f0" />))}
    <Box p={[-4, 4.4, -8.6]} s={[7, 1.4, 0.1]} c="#e8628a" e="#ff8aaa" ei={0.8} /><Box p={[5, 4.4, -8.6]} s={[7, 1.4, 0.1]} c="#5ab0e8" e="#8ad0ff" ei={0.8} />
    {[-9, -7.6].map((x, i) => <Sph key={x} p={[x, 0.45, -4.4]} r={0.4} c={["#2a5a8a", "#c8283a"][i]} />)}
  </group>
);
const LighthousePier: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#3a5a7a" /><Box p={[0, 6, -34]} s={[120, 44, 0.5]} c="#f0a07a" /><Sph p={[8, 3, -40]} r={4} c="#ffe0a0" e="#ffd070" ei={1.2} /><Cloud x={-12} y={12} z={-30} s={2.4} frame={frame} c="#f8c0a0" />
    <Box p={[0, 0.5, -5]} s={[36, 0.4, 3.2]} c="#8a6a4a" />{[-14, -9, -4, 1, 6, 11].map((x) => <Cyl key={x} p={[x, 0.1, -3.5]} rt={0.12} h={1} c="#4a3a2a" />)}
    <Cone p={[-9, 5, -12]} r={1.6} h={7} c="#f8f4f0" /><Cyl p={[-9, 8.9, -12]} rt={1.0} h={1.1} c="#fff0a0" e="#ffe070" ei={0.9} /><Cone p={[-9, 10, -12]} r={1.3} h={0.9} c="#c8283a" />
    <Box p={[10, 0.9, -6.4]} s={[3.2, 0.5, 1.2]} c="#e8e0d0" /><Box p={[10, 1.6, -6.4]} s={[0.12, 2.4, 0.12]} c="#8a8a90" />
  </group>
);

export const P17_PLACES = ["kitchen_sink_dusk", "station_platform_amber", "carpark_roof_sunset", "kotatsu_winter_room", "laundry_fold_room", "supermarket_fresh_aisle", "stair_landing_light", "veranda_plants_evening", "fishmarket_morning_stalls", "onsen_town_lobby", "bike_parking_lot", "hardware_aisle", "skating_rink_edge", "blossom_walkway", "trailhead_sign", "pottery_workshop", "bowling_lane", "lighthouse_pier"] as const;
export type P17Place = (typeof P17_PLACES)[number];

type Look = { bg: string; fog: string; amb: number; ambColor: string; dir: number; dirColor: string; dirPos: V3 };
const NIGHT = (bg: string, amb = 0.95): Look => ({ bg, fog: bg, amb, ambColor: "#b0b8ff", dir: 1.1, dirColor: "#dfe4ff", dirPos: [0, 8, 12] });
const INDOOR = (bg: string, ambColor: string, dirColor: string): Look => ({ bg, fog: bg, amb: 1.0, ambColor, dir: 1.0, dirColor, dirPos: [0, 7, 11] });
const DAY = (bg: string, fog: string): Look => ({ bg, fog, amb: 1.0, ambColor: "#ffffff", dir: 1.4, dirColor: "#fff6e0", dirPos: [-6, 12, 10] });
const DUSK = (bg: string): Look => ({ bg, fog: bg, amb: 1.0, ambColor: "#ffd8c0", dir: 1.2, dirColor: "#ffc890", dirPos: [-8, 6, 10] });
export const P17_LOOK: Record<P17Place, Look> = {
  kitchen_sink_dusk: INDOOR("#fbefdc", "#ffe8c8", "#ffd8a8"),
  station_platform_amber: DUSK("#f2a870"),
  carpark_roof_sunset: DUSK("#f08a6a"),
  kotatsu_winter_room: INDOOR("#f2e4cc", "#fff0d0", "#ffe0b8"),
  laundry_fold_room: INDOOR("#eaf2f6", "#f4fcff", "#ffffff"),
  supermarket_fresh_aisle: INDOOR("#f4f8ee", "#fbfff4", "#ffffff"),
  stair_landing_light: INDOOR("#e8e4dc", "#fff8ec", "#ffffff"),
  veranda_plants_evening: DUSK("#e8906a"),
  fishmarket_morning_stalls: DAY("#bfe0f5", "#d8ecf8"),
  onsen_town_lobby: INDOOR("#ecdcc0", "#ffe8c0", "#ffd8a0"),
  bike_parking_lot: DAY("#a8d4f6", "#cfe6f7"),
  hardware_aisle: INDOOR("#f0eee8", "#fffdf4", "#ffffff"),
  skating_rink_edge: DAY("#cfe0f0", "#e4f0fa"),
  blossom_walkway: DAY("#a8d4f6", "#cfe6f7"),
  trailhead_sign: DAY("#a8d4f6", "#cfe6f7"),
  pottery_workshop: INDOOR("#f0e2cc", "#fff4dc", "#ffe8c8"),
  bowling_lane: NIGHT("#241a44", 1.0),
  lighthouse_pier: DUSK("#f0a07a"),
};
export const Backdrop17: React.FC<{ place: P17Place; frame: number }> = ({ place, frame }) => {
  switch (place) {
    case "kitchen_sink_dusk": return <KitchenSinkDusk frame={frame} />;
    case "station_platform_amber": return <StationPlatformAmber frame={frame} />;
    case "carpark_roof_sunset": return <CarparkRoofSunset frame={frame} />;
    case "kotatsu_winter_room": return <KotatsuWinterRoom frame={frame} />;
    case "laundry_fold_room": return <LaundryFoldRoom frame={frame} />;
    case "supermarket_fresh_aisle": return <SupermarketFreshAisle frame={frame} />;
    case "stair_landing_light": return <StairLandingLight frame={frame} />;
    case "veranda_plants_evening": return <VerandaPlantsEvening frame={frame} />;
    case "fishmarket_morning_stalls": return <FishmarketMorningStalls frame={frame} />;
    case "onsen_town_lobby": return <OnsenTownLobby frame={frame} />;
    case "bike_parking_lot": return <BikeParkingLot frame={frame} />;
    case "hardware_aisle": return <HardwareAisle frame={frame} />;
    case "skating_rink_edge": return <SkatingRinkEdge frame={frame} />;
    case "blossom_walkway": return <BlossomWalkway frame={frame} />;
    case "trailhead_sign": return <TrailheadSign frame={frame} />;
    case "pottery_workshop": return <PotteryWorkshop frame={frame} />;
    case "bowling_lane": return <BowlingLane frame={frame} />;
    case "lighthouse_pier": return <LighthousePier frame={frame} />;
  }
};
