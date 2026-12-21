// 20261223_001「好きな人の仕草を真似すると?」用の場所セット(18か所・すべて新しい場所)。
import React from "react";
import { Box, Cyl, Sph, Cone, Ground, Tree, Lamp, Cloud, Crowd, farHills } from "./Places2";
import { Stars, Lantern, Skyline, Moon } from "./Places3";
import { Room, Win, Pend, Ceil, Steam } from "./Places7";

type V3 = [number, number, number];
const G = (x: number, z: number, ry: number, shirt: string, s = 0.85) => ({ x, z, ry, s, shirt });

const BookstoreCafeCorner: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#e8d8c0" floor="#b08a5a" trim="#6a4a2a" /><Ceil />
    {[-8, -4.4, 4.4, 8].map((x, i) => <group key={x}><Box p={[x, 2.6, -8.5]} s={[2.8, 5.2, 0.8]} c="#7a5a3a" />{[0, 1, 2, 3].map((k) => <Box key={k} p={[x, 0.9 + k * 1.2, -8.0]} s={[2.4, 0.9, 0.2]} c={["#c8584a", "#4a7ab8", "#e8b84a", "#5aa86a"][(i + k) % 4]} />)}</group>)}
    <Box p={[0, 1.4, -8.4]} s={[4, 0.9, 0.5]} c="#a87a4a" /><Cyl p={[-1, 2.1, -8.4]} rt={0.3} h={0.5} c="#fff" /><Steam x={-1} y={2.5} z={-8.4} frame={frame} /><Pend x={0} z={-5} c="#ffc878" />
  </group>
);
const BeerGardenTerrace: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#8a7a6a" /><Box p={[0, 6, -34]} s={[120, 44, 0.5]} c="#2a2a5a" /><Stars n={34} frame={frame} y0={12} /><Skyline z={-24} n={12} seed={5} c="#2a3258" lit={1} h0={3} />
    {[-7, 7].map((x) => <group key={x}><Cyl p={[x, 0.6, -6.6]} rt={0.12} h={1.2} c="#5a4a3a" /><Cyl p={[x, 1.25, -6.6]} rt={0.9} h={0.1} c="#d8b078" /><Cyl p={[x - 0.3, 1.5, -6.6]} rt={0.18} h={0.5} c="#f4c840" /></group>)}
    {[-10, -5, 0, 5, 10].map((x) => <Lantern key={x} x={x} y={4.4 + Math.sin(x) * 0.2} z={-8} c="#ffd070" />)}<Box p={[0, 0.9, -9.4]} s={[34, 1.8, 0.4]} c="#6a5a4a" /><Tree x={-13} z={-11} s={1.6} /><Tree x={13} z={-11} s={1.6} />
  </group>
);
const RamenCounterNight: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#3a2a22" floor="#4a3a30" trim="#2a1a14" />
    <Box p={[0, 1.0, -6.2]} s={[14, 1.2, 1.6]} c="#a07a4a" /><Box p={[0, 1.7, -7.4]} s={[14, 0.2, 0.6]} c="#8a6a3a" />
    {[-4.5, 0, 4.5].map((x, i) => <group key={x}><Cyl p={[x, 1.7, -6.2]} rt={0.5} h={0.3} c="#f4ecdc" /><Cyl p={[x, 1.88, -6.2]} rt={0.42} h={0.05} c="#e8a858" /><Steam x={x} y={2.1} z={-6.2} frame={frame + i * 7} /></group>)}
    <Box p={[0, 4.8, -8.4]} s={[10, 1.6, 0.2]} c="#c8302a" /><Box p={[0, 4.8, -8.28]} s={[9, 1.1, 0.05]} c="#ffe8b0" e="#ffd070" ei={0.6} />{[-6, 6].map((x) => <Lantern key={x} x={x} y={3.4} z={-7.6} c="#ff6a4a" />)}
  </group>
);
const KaitenSushiCounter: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#f4ecdc" floor="#c8b898" trim="#8a6a4a" /><Ceil />
    <Box p={[0, 0.9, -6.4]} s={[16, 0.2, 1.4]} c="#6a4a2a" /><Box p={[0, 0.5, -6.4]} s={[16, 0.8, 1.2]} c="#c8302a" />
    {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const x = -8 + ((frame * 0.05 + i * 2.2) % 17.6); return <group key={i}><Cyl p={[x, 1.06, -6.4]} rt={0.38} h={0.1} c={["#fff", "#e8d8b0"][i % 2]} /><Box p={[x, 1.2, -6.4]} s={[0.5, 0.2, 0.3]} c={["#ff7a6a", "#fff4e8", "#f8a848", "#4a8a5a"][i % 4]} /></group>; })}
    <Box p={[0, 4.4, -8.5]} s={[12, 2.2, 0.2]} c="#e8d0a0" />{[-4, 0, 4].map((x) => <Box key={x} p={[x, 4.4, -8.38]} s={[2.4, 1.4, 0.05]} c="#c8302a" />)}<Pend x={-4} z={-5} c="#ffe0a0" /><Pend x={4} z={-5} c="#ffe0a0" />
  </group>
);
const MuseumGalleryBench: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#f2eee6" floor="#a8a090" trim="#8a8478" /><Ceil />
    {[[-7, "#e8a838", "#4a7ab8"], [-1.5, "#c8584a", "#f4e8c0"], [4, "#5aa86a", "#e8d0f0"], [9, "#4a5a98", "#f8b878"]].map(([x, a, b], i) => <group key={i}><Box p={[x as number, 4.2, -8.5]} s={[3.2, 2.6, 0.15]} c="#6a4a2a" /><Box p={[x as number, 4.2, -8.4]} s={[2.8, 2.2, 0.05]} c={b as string} /><Sph p={[(x as number) - 0.3, 4.3, -8.35]} r={0.6} c={a as string} /></group>)}
    <Box p={[0, 0.6, -6]} s={[5, 0.4, 1.4]} c="#3a3a40" /><Box p={[-1.8, 0.3, -6]} s={[0.2, 0.6, 1.2]} c="#2a2a30" /><Box p={[1.8, 0.3, -6]} s={[0.2, 0.6, 1.2]} c="#2a2a30" /><Box p={[-10, 1.4, -7]} s={[1.2, 2.8, 1.2]} c="#e8e4dc" /><Sph p={[-10, 3.1, -7]} r={0.6} c="#f4f0e8" />
  </group>
);
const PhotoTaskLabRoom: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#e4eaf0" floor="#b8c0c8" trim="#7a8896" /><Ceil />
    <Box p={[0, 1.2, -6.4]} s={[7, 0.2, 2.6]} c="#e8d8b8" />{[-1.6, 1.6].map((x) => <Cyl key={x} p={[x, 0.55, -5.2]} rt={0.4} h={1.1} c="#6a7a98" />)}
    {[0, 1, 2, 3].map((i) => <Box key={i} p={[-2.1 + i * 1.4, 1.35, -6.6]} s={[1, 0.05, 0.8]} c={["#f4b8a0", "#a0c8f4", "#b8e0a0", "#f4e0a0"][i]} rot={[0, (i - 1.5) * 0.2, 0]} />)}
    <Box p={[7.6, 2.4, -8.4]} s={[3.6, 3.2, 0.2]} c="#2a3038" /><Box p={[7.6, 2.4, -8.28]} s={[3.2, 2.8, 0.05]} c="#8ab8f0" e="#6a98d8" ei={0.5} /><Box p={[-8, 1.4, -8]} s={[2.6, 2.8, 1]} c="#9aa4ae" />
  </group>
);
const ClayWorkshopTable: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#f0e4d0" floor="#b89a78" trim="#7a5a3a" /><Ceil />
    <Box p={[0, 1.0, -6.4]} s={[9, 0.2, 2.4]} c="#c8a070" />{[-2.8, 0, 2.8].map((x, i) => <Cyl key={x} p={[x, 1.4, -6.4]} rt={0.5 - i * 0.06} h={0.9 + i * 0.2} c={["#c8785a", "#e8c8a0", "#a8b8c8"][i]} />)}
    <Box p={[-8, 2.6, -8.5]} s={[3, 5, 0.6]} c="#8a6a4a" />{[0, 1, 2].map((k) => <group key={k}>{[0, 1].map((m) => <Cyl key={m} p={[-8.7 + m * 1.2, 1.4 + k * 1.5, -8.1]} rt={0.35} h={0.6} c={["#e8d8c0", "#c8785a", "#7a9ab8"][(k + m) % 3]} />)}</group>)}
    <Win x={7} y={4.2} z={-8.7} w={3.4} h={2.8} c="#fff4d0" e={0.7} /><Pend x={0} z={-4.6} c="#ffe0a0" />
  </group>
);
const KaraokeBoxRoom: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#3a2a5a" floor="#4a3a6a" trim="#2a1a4a" />
    <Box p={[0, 3.8, -8.5]} s={[8, 4.4, 0.3]} c="#10101c" /><Box p={[0, 3.8, -8.3]} s={[7.4, 3.9, 0.05]} c="#e86aa8" e="#e86aa8" ei={0.8} />
    {[0, 1, 2, 3].map((i) => <Sph key={i} p={[-6 + i * 4 + Math.sin(frame * 0.1 + i) * 0.4, 5.6, -7]} r={0.25} c={["#ff6a9a", "#6ac8ff", "#ffe86a", "#8aff9a"][i]} e={["#ff6a9a", "#6ac8ff", "#ffe86a", "#8aff9a"][i]} ei={1.4} />)}
    <Box p={[0, 0.8, -5.2]} s={[10, 0.9, 1.8]} c="#2a2a6a" /><Box p={[0, 1.6, -5.9]} s={[10, 1.2, 0.5]} c="#3a3a8a" /><Box p={[0, 1.0, -3.6]} s={[2.4, 0.4, 1]} c="#6a4a3a" /><Cyl p={[0.6, 1.4, -3.6]} rt={0.06} h={0.7} c="#c8c8d0" />
  </group>
);
const IzakayaTatamiBooth: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#c8a070" floor="#a8b86a" trim="#5a3a1a" /><Ceil />
    <Box p={[0, 0.9, -6.2]} s={[7, 0.3, 2.6]} c="#6a4a2a" />{[-2, 0, 2].map((x, i) => <Cyl key={x} p={[x, 1.2, -6.2]} rt={0.35} h={0.2} c={["#fff", "#e8d8b0", "#fff"][i]} />)}<Cyl p={[0, 1.55, -6.2]} rt={0.14} h={0.5} c="#4a6a8a" />
    {[-8, 8].map((x) => <Lantern key={x} x={x} y={4.2} z={-7} c="#ff5a3a" />)}<Box p={[0, 4.6, -8.6]} s={[11, 2.2, 0.2]} c="#e8d8b0" /><Box p={[-3, 4.6, -8.46]} s={[2.4, 1.6, 0.05]} c="#8a2a1a" /><Box p={[2, 4.6, -8.46]} s={[4.4, 1.6, 0.05]} c="#2a4a6a" /><Steam x={0} y={1.8} z={-6.2} frame={frame} />
  </group>
);
const IceCreamShopSummer: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#e8d8c0" /><Box p={[0, 6, -34]} s={[120, 44, 0.5]} c="#9ad8f8" /><Sph p={[12, 12, -34]} r={3} c="#fff4a0" e="#ffe870" ei={1.3} /><Cloud x={-8} y={13} z={-28} s={2} frame={frame} />
    <Box p={[0, 2.6, -9]} s={[11, 5.2, 3]} c="#fbe0e8" /><Box p={[0, 5.4, -8]} s={[12, 0.5, 4.6]} c="#f87aa8" />{[-5, -2.5, 0, 2.5, 5].map((x, i) => <Box key={x} p={[x, 5.2, -5.6]} s={[1.2, 0.3, 0.3]} c={i % 2 ? "#fff" : "#f87aa8"} />)}
    <Box p={[0, 1.5, -7.2]} s={[9, 1.2, 0.8]} c="#fff" />{[0, 1, 2, 3].map((i) => <Sph key={i} p={[-3.3 + i * 2.2, 2.4, -7.2]} r={0.4} c={["#f8a8c8", "#a8e0c8", "#f8e0a0", "#b8a0e8"][i]} />)}<Tree x={-12} z={-10} s={1.5} /><Tree x={12} z={-10} s={1.5} />
  </group>
);
const LibraryReadingRoom: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#d8c8a8" floor="#8a6a4a" trim="#4a3220" /><Ceil />
    {[-9, -5.4, 5.4, 9].map((x, i) => <group key={x}><Box p={[x, 3.2, -8.6]} s={[2.8, 6.4, 0.6]} c="#5a3a22" />{[0, 1, 2, 3, 4].map((k) => <Box key={k} p={[x, 0.8 + k * 1.2, -8.2]} s={[2.4, 0.9, 0.2]} c={["#8a2a2a", "#2a4a7a", "#c8a050", "#3a6a4a", "#6a3a6a"][(i + k) % 5]} />)}</group>)}
    <Box p={[0, 1.1, -6.6]} s={[7, 0.2, 2]} c="#7a5a3a" />{[-2, 2].map((x) => <Cyl key={x} p={[x, 1.55, -6.6]} rt={0.1} h={0.7} c="#2a6a4a" />)}{[-2, 2].map((x) => <Box key={x} p={[x, 2.0, -6.6]} s={[1.2, 0.3, 0.6]} c="#2a8a5a" e="#ffe8a0" ei={0.4} />)}<Pend x={0} z={-4.8} c="#ffd890" />
  </group>
);
const BakeryStreetMorning: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#c8b8a0" /><Box p={[0, 6, -34]} s={[120, 44, 0.5]} c="#ffe0b0" /><Sph p={[-12, 6, -38]} r={4} c="#fff0b0" e="#ffe880" ei={1.1} />
    <Box p={[-4, 2.6, -9]} s={[8, 5.2, 3]} c="#e8c898" /><Box p={[-4, 5.4, -7.8]} s={[8.6, 0.5, 2]} c="#c8584a" /><Box p={[-4, 1.8, -7.4]} s={[6, 0.8, 0.6]} c="#8a5a3a" />{[0, 1, 2, 3].map((i) => <Sph key={i} p={[-6 + i * 1.6, 2.4, -7.4]} r={0.35} c="#d8a050" />)}
    <Box p={[7, 2.4, -9]} s={[5, 4.8, 3]} c="#a8c8e0" /><Box p={[7, 2.4, -7.46]} s={[2, 2.6, 0.05]} c="#ffe8b0" e="#ffd070" ei={0.5} /><Steam x={-4} y={3} z={-7.4} frame={frame} /><Lamp x={2} z={-6} glow={0.2} /><Tree x={13} z={-10} s={1.4} />
  </group>
);
const FootbathHotSpringTown: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#8a7a68" /><Box p={[0, 6, -34]} s={[120, 44, 0.5]} c="#f0b890" />{farHills("#6a5a7a", "#7a6a8a")}
    <Box p={[0, 0.3, -6.2]} s={[10, 0.6, 2.8]} c="#a88a6a" /><Box p={[0, 0.5, -6.2]} s={[8.6, 0.3, 1.8]} c="#7ac8d8" op={0.85} /><Steam x={-2} y={0.8} z={-6.2} frame={frame} /><Steam x={2.4} y={0.8} z={-6.2} frame={frame + 9} />
    <Box p={[-8, 2.4, -10]} s={[6, 4.8, 3]} c="#8a5a3a" /><Cone p={[-8, 5.8, -10]} r={4.6} h={2} c="#4a3a3a" /><Lantern x={-4} y={3.2} z={-8} c="#ffb04a" /><Lantern x={5} y={3.2} z={-8} c="#ffb04a" /><Box p={[9, 1.0, -8]} s={[1.6, 2, 1]} c="#6a4a2a" />
  </group>
);
const ArcadeGameCenter: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#1a1a3a" floor="#2a2a4a" trim="#0a0a2a" />
    {[-9, -5.4, -1.8, 1.8, 5.4, 9].map((x, i) => <group key={x}><Box p={[x, 2.0, -8]} s={[2.4, 4, 1.4]} c={["#e84a8a", "#4a8ae8", "#e8d84a", "#4ae8a8", "#a84ae8", "#e8884a"][i]} /><Box p={[x, 2.8, -7.28]} s={[1.8, 1.3, 0.05]} c="#0a0a1a" e={["#ff6aa8", "#6aaaff", "#fff070", "#6affc8", "#c86aff", "#ffa86a"][i]} ei={0.9 + Math.sin(frame * 0.2 + i) * 0.3} /></group>)}
    <Box p={[0, 5.8, -8.4]} s={[22, 0.6, 0.2]} c="#ff4a9a" e="#ff4a9a" ei={0.8} /><Box p={[0, 0.2, -4.4]} s={[18, 0.05, 0.4]} c="#6a6aff" e="#6a6aff" ei={0.7} />
  </group>
);
const FlowerShopFront: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#d8d0c0" /><Box p={[0, 6, -34]} s={[120, 44, 0.5]} c="#bfe4f8" /><Cloud x={8} y={12} z={-28} s={2} frame={frame} />
    <Box p={[0, 2.8, -9]} s={[13, 5.6, 2.6]} c="#f8f0e0" /><Box p={[0, 5.2, -7.6]} s={[13.6, 0.8, 0.5]} c="#5aa86a" /><Box p={[0, 3.6, -7.66]} s={[5, 2.6, 0.05]} c="#bfe0f5" />
    {[-7, -4.4, -1.8, 1.8, 4.4, 7].map((x, i) => <group key={x}><Cyl p={[x, 0.5, -6.2]} rt={0.6} h={1} c="#c8785a" /><Sph p={[x - 0.3, 1.4, -6.2]} r={0.5} c={["#f87aa8", "#fff", "#f8d84a", "#c88af8", "#ff8a6a", "#f8a8c8"][i]} /><Sph p={[x + 0.3, 1.6, -6.2]} r={0.45} c={["#fff", "#f87aa8", "#c88af8", "#f8d84a", "#f8a8c8", "#ff8a6a"][i]} /></group>)}
  </group>
);
const StationPlatformEvening: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#8a8a90" /><Box p={[0, 6, -34]} s={[120, 44, 0.5]} c="#f0907a" /><Sph p={[-12, 4, -38]} r={4} c="#ffd890" e="#ffb860" ei={1.1} /><Skyline z={-26} n={12} seed={9} c="#6a5a7a" lit={0.3} h0={3} />
    <Box p={[0, 0.3, -5.4]} s={[40, 0.4, 0.3]} c="#e8d84a" /><Box p={[0, 0.1, -12]} s={[40, 0.2, 0.2]} c="#5a5a62" /><Box p={[0, 0.1, -13]} s={[40, 0.2, 0.2]} c="#5a5a62" />
    <Box p={[7, 4.6, -7]} s={[5, 0.3, 3]} c="#7a8a98" />{[5, 9].map((x) => <Cyl key={x} p={[x, 2.3, -7]} rt={0.1} h={4.6} c="#6a6a72" />)}<Box p={[-6, 1.4, -8]} s={[3, 2.8, 0.2]} c="#2a4a8a" /><Box p={[-6, 2.2, -7.88]} s={[2.4, 1.0, 0.05]} c="#fff4c0" e="#ffe070" ei={0.7} /><Lamp x={-1} z={-7} glow={0.5} />
  </group>
);
const PicnicRiverbankBlanket: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#8ac86a" /><Box p={[0, 6, -34]} s={[120, 44, 0.5]} c="#a8dcf8" /><Cloud x={-10} y={12} z={-28} s={2.4} frame={frame} />{farHills("#7ab08a", "#8ac09a")}
    <Box p={[0, 0.05, -14]} s={[60, 0.1, 6]} c="#5ab0d8" op={0.9} /><Box p={[0, 0.06, -6]} s={[6.4, 0.05, 3.2]} c="#e8584a" />{[0, 1, 2, 3].map((i) => <Box key={i} p={[-2.4 + i * 1.6, 0.07, -6]} s={[0.8, 0.02, 3.2]} c="#fff" />)}
    <Box p={[2.6, 0.35, -5.6]} s={[1.2, 0.5, 0.9]} c="#c8a070" /><Sph p={[-2.4, 0.4, -5.8]} r={0.35} c="#f8d84a" /><Tree x={-11} z={-10} s={1.8} /><Tree x={11} z={-9} s={1.6} /><Tree x={14} z={-13} s={1.4} />
  </group>
);
const LanternFestivalStreet: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#4a4a52" /><Box p={[0, 7, -32]} s={[120, 44, 0.5]} c="#1a1440" /><Stars n={30} frame={frame} y0={13} />
    {[-9, -3, 3, 9].map((x, i) => <group key={x}><Box p={[x, 1.2, -8]} s={[4, 2.4, 2]} c={["#c8584a", "#e8a838", "#4a7ab8", "#5aa86a"][i]} /><Box p={[x, 2.7, -8]} s={[4.4, 0.3, 2.4]} c="#f8f0e0" /></group>)}
    {[-11, -7, -3, 1, 5, 9, 13].map((x, i) => <Lantern key={x} x={x} y={4.2 + (i % 2) * 0.7 + Math.sin(frame * 0.05 + i) * 0.1} z={-6} c={["#ff5a4a", "#ffc040", "#ff8a3a"][i % 3]} />)}
    <Box p={[0, 5.4, -6]} s={[30, 0.05, 0.05]} c="#8a6a4a" /><Crowd frame={frame} guests={[G(-12, -3.4, 0.3, "#c86a8a"), G(12, -3.2, -0.3, "#6a8ac8")]} />
  </group>
);

export const P19_PLACES = ["bookstore_cafe_corner", "beer_garden_terrace", "ramen_counter_night", "kaiten_sushi_counter", "museum_gallery_bench", "photo_task_lab_room", "clay_workshop_table", "karaoke_box_room", "izakaya_tatami_booth", "ice_cream_shop_summer", "library_reading_room", "bakery_street_morning", "footbath_hot_spring_town", "arcade_game_center", "flower_shop_front", "station_platform_evening", "picnic_riverbank_blanket", "lantern_festival_street"] as const;
export type P19Place = (typeof P19_PLACES)[number];

type Look = { bg: string; fog: string; amb: number; ambColor: string; dir: number; dirColor: string; dirPos: V3 };
const NIGHT = (bg: string, amb = 0.95): Look => ({ bg, fog: bg, amb, ambColor: "#b0b8ff", dir: 1.1, dirColor: "#dfe4ff", dirPos: [0, 8, 12] });
const INDOOR = (bg: string, ambColor: string, dirColor: string): Look => ({ bg, fog: bg, amb: 1.0, ambColor, dir: 1.0, dirColor, dirPos: [0, 7, 11] });
const DAY = (bg: string, fog: string): Look => ({ bg, fog, amb: 1.0, ambColor: "#ffffff", dir: 1.4, dirColor: "#fff6e0", dirPos: [-6, 12, 10] });
const DUSK = (bg: string): Look => ({ bg, fog: bg, amb: 1.0, ambColor: "#ffd8c0", dir: 1.2, dirColor: "#ffc890", dirPos: [-8, 6, 10] });
export const P19_LOOK: Record<P19Place, Look> = {
  bookstore_cafe_corner: INDOOR("#e8d8c0", "#fff0d8", "#ffe4c0"),
  beer_garden_terrace: NIGHT("#2a2a5a", 1.0),
  ramen_counter_night: INDOOR("#3a2a22", "#ffd8b0", "#ffc890"),
  kaiten_sushi_counter: INDOOR("#f4ecdc", "#fffaf0", "#ffffff"),
  museum_gallery_bench: INDOOR("#f2eee6", "#fffdf6", "#ffffff"),
  photo_task_lab_room: INDOOR("#e4eaf0", "#f4fcff", "#ffffff"),
  clay_workshop_table: INDOOR("#f0e4d0", "#fff4e0", "#fff0d0"),
  karaoke_box_room: INDOOR("#3a2a5a", "#e0c8ff", "#ffc8e8"),
  izakaya_tatami_booth: INDOOR("#c8a070", "#ffe0b0", "#ffd0a0"),
  ice_cream_shop_summer: DAY("#9ad8f8", "#d8f0fc"),
  library_reading_room: INDOOR("#d8c8a8", "#fff0d0", "#ffe8c0"),
  bakery_street_morning: DAY("#ffe0b0", "#fff0d0"),
  footbath_hot_spring_town: DUSK("#f0b890"),
  arcade_game_center: NIGHT("#1a1a3a", 1.1),
  flower_shop_front: DAY("#bfe4f8", "#e0f2fc"),
  station_platform_evening: DUSK("#f0907a"),
  picnic_riverbank_blanket: DAY("#a8dcf8", "#d8f0fc"),
  lantern_festival_street: NIGHT("#1a1440", 1.05),
};
export const Backdrop19: React.FC<{ place: P19Place; frame: number }> = ({ place, frame }) => {
  switch (place) {
    case "bookstore_cafe_corner": return <BookstoreCafeCorner frame={frame} />;
    case "beer_garden_terrace": return <BeerGardenTerrace frame={frame} />;
    case "ramen_counter_night": return <RamenCounterNight frame={frame} />;
    case "kaiten_sushi_counter": return <KaitenSushiCounter frame={frame} />;
    case "museum_gallery_bench": return <MuseumGalleryBench frame={frame} />;
    case "photo_task_lab_room": return <PhotoTaskLabRoom frame={frame} />;
    case "clay_workshop_table": return <ClayWorkshopTable frame={frame} />;
    case "karaoke_box_room": return <KaraokeBoxRoom frame={frame} />;
    case "izakaya_tatami_booth": return <IzakayaTatamiBooth frame={frame} />;
    case "ice_cream_shop_summer": return <IceCreamShopSummer frame={frame} />;
    case "library_reading_room": return <LibraryReadingRoom frame={frame} />;
    case "bakery_street_morning": return <BakeryStreetMorning frame={frame} />;
    case "footbath_hot_spring_town": return <FootbathHotSpringTown frame={frame} />;
    case "arcade_game_center": return <ArcadeGameCenter frame={frame} />;
    case "flower_shop_front": return <FlowerShopFront frame={frame} />;
    case "station_platform_evening": return <StationPlatformEvening frame={frame} />;
    case "picnic_riverbank_blanket": return <PicnicRiverbankBlanket frame={frame} />;
    case "lantern_festival_street": return <LanternFestivalStreet frame={frame} />;
  }
};
