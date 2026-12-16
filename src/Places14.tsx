// 20261218_001「一緒に笑うと親密さが高い?」用の場所セット(18か所・すべて新しい場所)。
import React from "react";
import { Box, Cyl, Sph, Cone, Ground, Tree, Bench, Lamp, Cloud, Crowd, sunnySky, farHills } from "./Places2";
import { Stars, Lantern } from "./Places3";
import { Room, Win, Pend, Ceil, Steam } from "./Places7";

type V3 = [number, number, number];
const G = (x: number, z: number, ry: number, shirt: string, s = 0.85) => ({ x, z, ry, s, shirt });
const Table: React.FC<{ x?: number; z?: number; c?: string; w?: number }> = ({ x = 0, z = -4.6, c = "#c8a070", w = 5 }) => (
  <group><Box p={[x, 1.0, z]} s={[w, 0.2, 2.4]} c={c} />{[-1, 1].map((k) => <Cyl key={k} p={[x + k * (w / 2 - 0.5), 0.5, z]} rt={0.12} h={1} c="#6a4a2a" />)}</group>
);

const ComedyTheaterSeats: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#3a1a2a" floor="#5a2a3a" trim="#e8b040" /><Ceil />
    <Box p={[0, 3.4, -8.4]} s={[18, 6, 0.3]} c="#7a1a2a" /><Box p={[0, 0.6, -7.2]} s={[18, 1.2, 3]} c="#8a5a3a" />
    <Box p={[0, 7, -8.2]} s={[18, 0.8, 0.4]} c="#a82a3a" />{[-6, 0, 6].map((x) => <Cone key={x} p={[x, 6.2, -6]} r={0.9} h={1.2} c="#f4f0c0" />)}
    <Cyl p={[0, 1.8, -7]} rt={0.06} h={1.2} c="#2a2a2a" /><Sph p={[0, 2.5, -7]} r={0.16} c="#2a2a2a" />
    {[-9, 9].map((x) => [0, 1].map((r) => <Box key={x + r} p={[x + r * 2.2, 0.7, -5.2]} s={[1.4, 1.4, 1.2]} c="#c8283a" />))}
    <Crowd frame={frame} guests={[G(-10, -3.6, 0.3, "#e8a8b8"), G(11, -3.4, -0.3, "#8ab0d8")]} />
  </group>
);
const BlanketFortRoom: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#e8d8f0" floor="#c8b0a0" trim="#a888b8" /><Ceil />
    <Box p={[0, 3.2, -6.4]} s={[14, 0.4, 3.2]} c="#e87a8a" /><Box p={[-7, 1.6, -6.4]} s={[0.4, 3.2, 3.2]} c="#e87a8a" /><Box p={[7, 1.6, -6.4]} s={[0.4, 3.2, 3.2]} c="#f0a0a0" />
    {[-5, -2, 2, 5].map((x, i) => <Sph key={x} p={[x, 3.5, -5]} r={0.16} c="#ffe8a0" e="#ffe8a0" ei={1.4} />)}
    <Box p={[0, 0.4, -5.6]} s={[11, 0.4, 2.4]} c="#f4e8f8" />{[-3, 3].map((x) => <Box key={x} p={[x, 0.9, -5]} s={[1.6, 0.8, 0.8]} c="#8ac0e8" />)}
    <Box p={[-10, 2.4, -8.4]} s={[3, 3.6, 0.2]} c="#c8a8d8" /><Box p={[0, 5.4, -8.5]} s={[4, 2.4, 0.15]} c="#1a1a2a" e="#6a8aff" ei={0.35} />
  </group>
);
const TakoyakiStand: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#6a6a72" /><Box p={[0, 6, -30]} s={[100, 40, 0.5]} c="#1a2040" /><Stars n={20} frame={frame} y0={9} z={-28} />
    <Box p={[0, 1.1, -6.4]} s={[7, 2.2, 2.6]} c="#a8402a" /><Box p={[0, 3.9, -6.4]} s={[7.6, 0.4, 3]} c="#e8d8b0" /><Box p={[0, 4.8, -6.4]} s={[7, 1.4, 0.2]} c="#e24a2a" e="#ff6a4a" ei={0.6} />
    <Box p={[-1.4, 2.35, -5.3]} s={[2.6, 0.2, 1.2]} c="#2a2a2a" />{[-2, -1.2, -0.4].map((x) => <Sph key={x} p={[x, 2.6, -5.3]} r={0.26} c="#d8a050" />)}<Steam x={-1.4} y={2.9} z={-5.3} frame={frame} />
    {[-5, 5].map((x) => <Lantern key={x} x={x} y={4.4} z={-5} c="#e24a2a" s={0.8} />)}
    <Box p={[-11, 1.3, -7]} s={[3, 2.6, 2]} c="#4a6a8a" /><Crowd frame={frame} guests={[G(8, -3.4, -0.4, "#f4d890")]} />
  </group>
);
const GelatoShop: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#fff0f4" floor="#f4e4d4" trim="#7ac8a8" /><Ceil />
    <Box p={[0, 1.1, -6.2]} s={[10, 2.2, 2.2]} c="#f8f8f8" /><Box p={[0, 2.35, -6.2]} s={[10.4, 0.2, 2.6]} c="#7ac8a8" />
    {[-3.6, -1.8, 0, 1.8, 3.6].map((x, i) => <Cyl key={x} p={[x, 2.6, -6.2]} rt={0.5} h={0.3} c={["#ffb0c8", "#a8e0c0", "#fff0a0", "#c8a078", "#b0c8f0"][i]} />)}
    <Box p={[0, 5.6, -8.5]} s={[8, 1.2, 0.1]} c="#7ac8a8" e="#9ae8c8" ei={0.4} />{[-11, 11].map((x) => <Box key={x} p={[x, 3, -8.4]} s={[2.6, 4.4, 0.2]} c="#ffd8e4" />)}
    {[-8, 8].map((x) => <group key={x}><Cyl p={[x, 0.6, -5]} rt={0.5} h={1.2} c="#f8f8f8" /><Cone p={[x, 1.7, -5]} r={0.45} h={1} c="#d8a870" /></group>)}<Pend x={-3} z={-5} c="#ffb0c8" /><Pend x={3} z={-5} c="#a8e0c0" />
  </group>
);
const PhotoBoothRow: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#f0e8f8" floor="#c8c0d0" trim="#8a6ac8" /><Ceil />
    {[-9, 0, 9].map((x, i) => <group key={x}><Box p={[x, 3.2, -7]} s={[5, 6.4, 2]} c={["#ff9ac8", "#9ae0ff", "#ffe08a"][i]} /><Box p={[x, 2.6, -5.9]} s={[3.4, 4, 0.1]} c="#2a2a32" /><Box p={[x, 5.8, -5.9]} s={[3.8, 0.6, 0.1]} c="#fff" e="#fff" ei={0.9} /><Box p={[x, 0.9, -5.85]} s={[0.8, 0.3, 0.1]} c="#e8e8e8" /></group>)}
    <Box p={[13, 3, -8.4]} s={[3, 4, 0.2]} c="#fff" />{[0, 1, 2, 3].map((k) => <Box key={k} p={[13, 1.8 + k * 0.9, -8.25]} s={[1.2, 0.8, 0.05]} c={["#ff9ac8", "#9ae0ff", "#ffe08a", "#a8e0a0"][k]} />)}
    <Crowd frame={frame} guests={[G(-12, -3.4, 0.3, "#f4a8c8")]} />
  </group>
);
const MiniGolfCourse: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#4aa85a" />{sunnySky(frame)}{farHills("#7ac08a", "#a0d8a8")}
    <Box p={[0, 0.06, -5]} s={[26, 0.1, 4]} c="#2a9a4a" /><Box p={[0, 0.2, -3]} s={[26, 0.3, 0.3]} c="#c8a070" /><Box p={[0, 0.2, -7]} s={[26, 0.3, 0.3]} c="#c8a070" />
    <Cyl p={[7, 0.2, -5]} rt={0.3} h={0.1} c="#111" /><Cyl p={[7, 1.2, -5]} rt={0.04} h={2.4} c="#e8e8e8" /><Box p={[7.4, 2.1, -5]} s={[0.8, 0.5, 0.05]} c="#e24a5a" />
    <Box p={[-6, 1, -6]} s={[2.4, 2, 1.4]} c="#c8283a" /><Box p={[-6, 2.4, -6]} s={[3, 0.8, 1.8]} c="#a81a2a" />
    <Box p={[2, 0.6, -6.6]} s={[3, 1.2, 0.5]} c="#3a7ab8" /><Tree x={-14} z={-9} s={1.6} /><Tree x={14} z={-10} s={1.8} /><Bench x={12} z={-4} w={3} />
  </group>
);
const BuskerCorner: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#8a8a90" />{sunnySky(frame)}
    {[-12, 0, 12].map((x, i) => <Box key={x} p={[x, 4.4, -12]} s={[9, 9, 2]} c={["#c8a890", "#a8b8c8", "#d8c0a0"][i]} />)}
    <Box p={[4, 0.5, -5.4]} s={[2.4, 1, 1.2]} c="#2a2a32" /><Cyl p={[4, 1.9, -5.4]} rt={0.05} h={1.8} c="#8a8a90" /><Box p={[-3, 0.4, -5.6]} s={[1.8, 0.8, 0.8]} c="#2a2a32" />
    <Box p={[-3, 1.1, -5.6]} s={[1.2, 0.5, 0.4]} c="#c87a3a" />{[0, 1, 2].map((k) => <Box key={k} p={[-0.2 + k * 0.5, 0.12, -4.4]} s={[0.4, 0.05, 0.3]} c="#f4d040" />)}
    <Lamp x={-9} z={-6} glow={0.2} /><Lamp x={10} z={-6} glow={0.2} /><Crowd frame={frame} guests={[G(-8, -3.6, 0.3, "#9ab8d8"), G(9, -3.2, -0.3, "#e8a8b8")]} />
  </group>
);
const KotatsuRoom: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#f0e4cc" floor="#c8a870" trim="#7a5a3a" /><Ceil />
    <Box p={[0, 0.5, -5]} s={[6, 0.9, 4.2]} c="#c8283a" /><Box p={[0, 1.0, -5]} s={[5, 0.16, 3.2]} c="#a8825a" /><Cyl p={[-1, 1.2, -5]} rt={0.3} h={0.3} c="#e8802a" /><Sph p={[-1, 1.5, -5]} r={0.07} c="#ffe8a0" />
    <Win x={-8} y={4} z={-8.6} w={4} h={3.6} c="#f4f0e0" e={0.4} /><Box p={[8, 3, -8.4]} s={[4, 5, 0.2]} c="#d8b890" /><Box p={[8, 3, -8.28]} s={[2.4, 3.6, 0.05]} c="#f8f0e0" />
    <Box p={[0, 4.8, -8.5]} s={[3.6, 1.6, 0.1]} c="#e8d098" /><Pend x={0} z={-5.2} c="#ffd890" /><Box p={[-12, 0.7, -6.4]} s={[1.8, 1.4, 1.8]} c="#e87a5a" />
  </group>
);
const UdonShop: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#f4e8d0" floor="#b08a5a" trim="#5a3a22" /><Ceil />
    <Box p={[0, 1.1, -5.4]} s={[16, 0.3, 1.8]} c="#c8a070" /><Box p={[0, 0.5, -5.4]} s={[15.6, 1, 1.4]} c="#8a6a4a" />
    {[-4, 2, 6].map((x) => <group key={x}><Cyl p={[x, 1.4, -5.4]} rt={0.42} h={0.3} c="#f4f0e4" /><Cyl p={[x, 1.58, -5.4]} rt={0.34} h={0.06} c="#e8d098" /><Steam x={x} y={1.8} z={-5.4} frame={frame} /></group>)}
    {[-6, 0, 6].map((x) => <Box key={x} p={[x, 4.6, -8.5]} s={[3.6, 2.2, 0.1]} c="#f8f0d8" />)}{[-6, 0, 6].map((x) => <Box key={x + 1} p={[x, 4.6, -8.42]} s={[0.5, 1.6, 0.05]} c="#2a2a2a" />)}
    <Box p={[-12, 3, -8.4]} s={[2.4, 4, 0.2]} c="#2a4a8a" /><Lantern x={10} y={3.4} z={-6.5} c="#e24a2a" s={0.9} />
  </group>
);
const CapsuleToyRow: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#fff4d8" floor="#d8d0c0" trim="#e8402a" /><Ceil />
    {[-10, -5, 0, 5, 10].map((x, i) => <group key={x}><Box p={[x, 1.6, -7]} s={[3.6, 3.2, 1.8]} c={["#e24a5a", "#3a7ab8", "#f4d040", "#5a9a6a", "#a86ac8"][i]} />{[0, 1, 2].map((k) => <Sph key={k} p={[x - 0.9 + k * 0.9, 3.8, -6]} r={0.4} c={["#ff9ac8", "#9ae0ff", "#ffe08a"][k]} />)}<Box p={[x, 1.2, -6.05]} s={[0.8, 0.8, 0.1]} c="#2a2a32" /></group>)}
    <Box p={[0, 6.4, -8.5]} s={[12, 1.2, 0.1]} c="#e8402a" e="#ff6a4a" ei={0.5} /><Pend x={-6} z={-5} c="#ffd890" /><Pend x={6} z={-5} c="#ffd890" />
  </group>
);
const TrampolinePark: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#d8ecff" floor="#8ab8e8" trim="#e8402a" /><Ceil />
    {[-6, 0, 6].map((x, i) => <group key={x}><Box p={[x, 0.5, -5.6]} s={[5, 0.3, 3.4]} c="#2a2a32" /><Box p={[x, 0.7, -5.6]} s={[4.4, 0.1, 2.8]} c={["#e24a5a", "#3a7ab8", "#f4d040"][i]} /></group>)}
    {[-13, 13].map((x) => <group key={x}><Cyl p={[x, 2.4, -6]} rt={0.2} h={4.8} c="#e8402a" /><Box p={[x, 1.4, -6]} s={[2, 2.8, 2]} c="#3a7ab8" /></group>)}
    <Box p={[0, 6.4, -8.5]} s={[14, 1.4, 0.1]} c="#ffe08a" e="#ffe08a" ei={0.5} />{[-9, 9].map((x) => <Cyl key={x} p={[x, 3.4, -8.4]} rt={0.5} h={0.1} c="#e8402a" />)}
    <Crowd frame={frame} guests={[G(-10, -3.2, 0.3, "#8ab0d8")]} />
  </group>
);
const RopewayCabin: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#6a8a6a" />{sunnySky(frame)}{farHills("#7a9ab8", "#a0b8d0")}<Cloud x={-8} y={13} z={-36} s={2.4} frame={frame} c="#ffffff" />
    <Box p={[0, 7.6, -7]} s={[34, 0.12, 0.12]} c="#2a2a32" /><Box p={[0, 6.4, -6]} s={[8, 0.3, 4]} c="#c8283a" /><Box p={[0, 3.6, -8]} s={[8, 5.6, 0.2]} c="#c8e8f8" e="#c8e8f8" ei={0.3} /><Box p={[-4, 3.6, -6]} s={[0.2, 5.6, 4]} c="#c8283a" /><Box p={[4, 3.6, -6]} s={[0.2, 5.6, 4]} c="#c8283a" />
    <Box p={[0, 0.8, -5.2]} s={[8, 0.3, 3]} c="#8a6a4a" />{[-14, 14].map((x) => <group key={x}><Cyl p={[x, 4, -12]} rt={0.4} h={8} c="#7a7a82" /><Cone p={[x, 9, -12]} r={1.2} h={2} c="#3a7a4a" /></group>)}
  </group>
);
const StargazingHill: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#2a3a4a" /><Box p={[0, 6, -30]} s={[100, 40, 0.5]} c="#0a0a2a" /><Stars n={46} frame={frame} y0={5} z={-12} />
    <Sph p={[0, -6, -12]} r={14} c="#1a2a3a" /><Box p={[-6, 0.2, -5.4]} s={[3.4, 0.2, 2.2]} c="#c87a5a" /><Box p={[7, 0.2, -5.4]} s={[3.4, 0.2, 2.2]} c="#5a8ab8" />
    <Cyl p={[10, 0.6, -6.5]} rt={0.1} h={1.2} c="#2a2a2a" /><Cyl p={[10, 1.4, -6.5]} rt={0.04} h={1.2} c="#2a2a2a" /><Box p={[10, 2.1, -6.5]} s={[0.8, 0.3, 1.4]} c="#3a3a42" />
    <Tree x={-14} z={-8} s={1.8} /><Sph p={[0, 0.6, -6.5]} r={0.3} c="#ffb04a" e="#ffb04a" ei={1.2} />
  </group>
);
const BreakfastNook: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#fff6e0" floor="#d8b888" trim="#c8a050" /><Ceil />
    <Win x={-3} y={4.4} z={-8.6} w={7} h={4.4} c="#fff4c8" e={0.8} /><Win x={7} y={4.4} z={-8.6} w={3.4} h={4.4} c="#fff4c8" e={0.8} />
    <Table c="#f8f0e0" w={4.6} /><Cyl p={[-1.2, 1.3, -4.6]} rt={0.3} h={0.4} c="#fff" /><Steam x={-1.2} y={1.6} z={-4.6} frame={frame} /><Cyl p={[1.2, 1.18, -4.6]} rt={0.5} h={0.1} c="#f4f0e4" /><Sph p={[1.2, 1.3, -4.6]} r={0.25} c="#f4d060" />
    <Box p={[-11, 1.2, -7]} s={[3, 2.4, 1.6]} c="#a8825a" /><Cyl p={[-11, 2.9, -7]} rt={0.3} h={0.6} c="#e24a5a" /><Box p={[11, 3, -8.4]} s={[2.4, 3, 0.15]} c="#e8d098" />
  </group>
);
const CarouselPlaza: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#d8c8b8" />{sunnySky(frame)}{farHills("#a8b8d8", "#c8d4e8")}
    <Cyl p={[0, 0.3, -9]} rt={5.4} h={0.6} c="#e8d8a0" /><Cyl p={[0, 4.6, -9]} rt={0.5} h={7.6} c="#e8b040" /><Cone p={[0, 8.6, -9]} r={6.6} h={2.4} c="#e24a5a" />
    {[0, 1, 2, 3, 4, 5].map((i) => <group key={i}><Cyl p={[Math.cos(i * 1.05) * 4, 2.6, -9 + Math.sin(i * 1.05) * 2]} rt={0.08} h={4.4} c="#f4f0e4" /><Sph p={[Math.cos(i * 1.05) * 4, 1.5, -9 + Math.sin(i * 1.05) * 2]} r={0.7} c={["#f8f8f8", "#ffd0e0", "#d0e8ff"][i % 3]} /></group>)}
    <Tree x={-14} z={-5} s={1.4} /><Tree x={14} z={-6} s={1.4} /><Bench x={-9} z={-3.8} w={3} />
  </group>
);
const RiverCruise: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#4a7a9a" />{sunnySky(frame)}{farHills("#8a9ab0", "#b0bcd0")}
    <Box p={[0, 0.0, -14]} s={[80, 0.1, 18]} c="#5a90b8" e="#6aa0c8" ei={0.25} /><Box p={[-16, 1.4, -12]} s={[10, 2.8, 6]} c="#a89078" /><Box p={[16, 1.8, -12]} s={[10, 3.6, 6]} c="#b8a088" />
    <Box p={[0, 0.5, -5.6]} s={[16, 0.6, 3]} c="#f4f0e4" /><Box p={[0, 1.4, -6.8]} s={[16, 1.2, 0.2]} c="#3a7ab8" /><Cyl p={[-6, 3, -7]} rt={0.1} h={4} c="#e8e8e8" /><Box p={[-6, 4.8, -7]} s={[2.4, 0.2, 2]} c="#3a7ab8" /><Cyl p={[6, 3, -7]} rt={0.1} h={4} c="#e8e8e8" /><Box p={[6, 4.8, -7]} s={[2.4, 0.2, 2]} c="#3a7ab8" />
    <Box p={[0, 4.6, -7]} s={[14, 0.2, 2]} c="#fff" />{[-4, 0, 4].map((x) => <Sph key={x} p={[x, 5, -6]} r={0.1} c="#ffe8a0" e="#ffe8a0" ei={1} />)}
  </group>
);
const ApartmentStairsNight: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#4a4a52" /><Box p={[0, 6, -30]} s={[100, 40, 0.5]} c="#14143a" /><Stars n={20} frame={frame} y0={11} z={-28} />
    <Box p={[0, 5, -9]} s={[30, 10, 1.4]} c="#8a7a6a" />{[-10, -5, 0, 5, 10].map((x, i) => <Box key={x} p={[x, 3, -8.2]} s={[2, 2.4, 0.1]} c={i % 2 ? "#ffe8a0" : "#3a3a52"} e={i % 2 ? "#ffe8a0" : "#3a3a52"} ei={i % 2 ? 0.8 : 0.1} />)}
    {[0, 1, 2, 3].map((k) => <Box key={k} p={[-3 + k * 1.6, 0.3 + k * 0.3, -6.4 + 0]} s={[1.6, 0.3 + k * 0.6, 1.6]} c="#aaa8a0" />)}
    <Box p={[8, 1.8, -7.2]} s={[2, 3.6, 0.2]} c="#3a5a7a" /><Sph p={[8.6, 1.8, -7]} r={0.12} c="#e8c050" /><Lamp x={-9} z={-6} glow={0.5} /><Lamp x={12} z={-5} glow={0.5} />
  </group>
);
const DriveInLot: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#3a3a42" /><Box p={[0, 6, -30]} s={[100, 40, 0.5]} c="#0e0e2e" /><Stars n={30} frame={frame} y0={11} z={-28} />
    <Box p={[0, 7, -14]} s={[20, 11, 0.4]} c="#f4f4f0" e="#c8d0ff" ei={0.55} /><Box p={[0, 7, -14.3]} s={[21, 12, 0.3]} c="#2a2a32" /><Cyl p={[-6, 3, -14.2]} rt={0.3} h={6} c="#2a2a32" /><Cyl p={[6, 3, -14.2]} rt={0.3} h={6} c="#2a2a32" />
    <Box p={[-9, 0.9, -7]} s={[4.4, 1.2, 2.2]} c="#c8283a" /><Box p={[-9, 1.8, -7]} s={[2.4, 0.7, 2]} c="#a81a2a" /><Box p={[9, 0.9, -7]} s={[4.4, 1.2, 2.2]} c="#3a5a8a" /><Box p={[9, 1.8, -7]} s={[2.4, 0.7, 2]} c="#2a4a7a" />
    {[-9, 9].map((x) => <Sph key={x} p={[x - 2.3, 0.9, -6.9]} r={0.2} c="#ffe8a0" e="#ffe8a0" ei={1} />)}<Lamp x={0} z={-8} glow={0.4} />
  </group>
);

export const P14_PLACES = ["comedy_theater_seats", "blanket_fort_room", "takoyaki_stand", "gelato_shop", "photo_booth_row", "mini_golf_course", "busker_corner", "kotatsu_room", "udon_shop", "capsule_toy_row", "trampoline_park", "ropeway_cabin", "stargazing_hill", "breakfast_nook", "carousel_plaza", "river_cruise", "apartment_stairs_night", "drive_in_lot"] as const;
export type P14Place = (typeof P14_PLACES)[number];

type Look = { bg: string; fog: string; amb: number; ambColor: string; dir: number; dirColor: string; dirPos: V3 };
const NIGHT = (bg: string, amb = 0.95): Look => ({ bg, fog: bg, amb, ambColor: "#b0b8ff", dir: 1.1, dirColor: "#dfe4ff", dirPos: [0, 8, 12] });
const INDOOR = (bg: string, ambColor: string, dirColor: string): Look => ({ bg, fog: bg, amb: 1.0, ambColor, dir: 1.0, dirColor, dirPos: [0, 7, 11] });
const DAY = (bg: string, fog: string): Look => ({ bg, fog, amb: 1.0, ambColor: "#ffffff", dir: 1.4, dirColor: "#fff6e0", dirPos: [-6, 12, 10] });
export const P14_LOOK: Record<P14Place, Look> = {
  comedy_theater_seats: INDOOR("#3a1a2a", "#ffc8b0", "#ffd8c0"),
  blanket_fort_room: INDOOR("#e8d8f0", "#fff0f8", "#fff0ff"),
  takoyaki_stand: NIGHT("#1a2040"),
  gelato_shop: INDOOR("#fff0f4", "#ffffff", "#ffffff"),
  photo_booth_row: INDOOR("#f0e8f8", "#ffffff", "#ffffff"),
  mini_golf_course: DAY("#a8d8fa", "#d0eafa"),
  busker_corner: DAY("#a8d4f6", "#cfe6f7"),
  kotatsu_room: INDOOR("#f0e4cc", "#fff0d0", "#ffe8c0"),
  udon_shop: INDOOR("#f4e8d0", "#fff0d0", "#ffe8c0"),
  capsule_toy_row: INDOOR("#fff4d8", "#fff8e8", "#ffffff"),
  trampoline_park: INDOOR("#d8ecff", "#f0f8ff", "#ffffff"),
  ropeway_cabin: DAY("#a8d0f0", "#d0e8f8"),
  stargazing_hill: NIGHT("#101846", 1.5),
  breakfast_nook: INDOOR("#fff6e0", "#fffbe8", "#fff4d8"),
  carousel_plaza: DAY("#b0d8fa", "#d8ecfa"),
  river_cruise: DAY("#a8d0f0", "#d0e4f4"),
  apartment_stairs_night: NIGHT("#14143a"),
  drive_in_lot: NIGHT("#0e0e2e", 0.9),
};
export const Backdrop14: React.FC<{ place: P14Place; frame: number }> = ({ place, frame }) => {
  switch (place) {
    case "comedy_theater_seats": return <ComedyTheaterSeats frame={frame} />;
    case "blanket_fort_room": return <BlanketFortRoom frame={frame} />;
    case "takoyaki_stand": return <TakoyakiStand frame={frame} />;
    case "gelato_shop": return <GelatoShop frame={frame} />;
    case "photo_booth_row": return <PhotoBoothRow frame={frame} />;
    case "mini_golf_course": return <MiniGolfCourse frame={frame} />;
    case "busker_corner": return <BuskerCorner frame={frame} />;
    case "kotatsu_room": return <KotatsuRoom frame={frame} />;
    case "udon_shop": return <UdonShop frame={frame} />;
    case "capsule_toy_row": return <CapsuleToyRow frame={frame} />;
    case "trampoline_park": return <TrampolinePark frame={frame} />;
    case "ropeway_cabin": return <RopewayCabin frame={frame} />;
    case "stargazing_hill": return <StargazingHill frame={frame} />;
    case "breakfast_nook": return <BreakfastNook frame={frame} />;
    case "carousel_plaza": return <CarouselPlaza frame={frame} />;
    case "river_cruise": return <RiverCruise frame={frame} />;
    case "apartment_stairs_night": return <ApartmentStairsNight frame={frame} />;
    case "drive_in_lot": return <DriveInLot frame={frame} />;
  }
};
