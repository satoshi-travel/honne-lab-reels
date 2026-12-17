// 20261219_001「同じものを食べると信頼が高まる?」用の場所セット(18か所・すべて新しい場所)。
import React from "react";
import { Box, Cyl, Sph, Cone, Ground, Tree, Bench, Lamp, Cloud, Crowd, sunnySky, farHills } from "./Places2";
import { Stars, Lantern } from "./Places3";
import { Room, Win, Pend, Ceil, Steam } from "./Places7";

type V3 = [number, number, number];
const G = (x: number, z: number, ry: number, shirt: string, s = 0.85) => ({ x, z, ry, s, shirt });
const Bowl: React.FC<{ x: number; y: number; z: number; c?: string; fc?: string; frame: number }> = ({ x, y, z, c = "#f4f0e4", fc = "#e8c060", frame }) => (
  <group><Cyl p={[x, y, z]} rt={0.42} h={0.3} c={c} /><Cyl p={[x, y + 0.17, z]} rt={0.34} h={0.06} c={fc} /><Steam x={x} y={y + 0.4} z={z} frame={frame} /></group>
);

const CurryShopCounter: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#f4e0b0" floor="#8a6a4a" trim="#c87a2a" /><Ceil />
    <Box p={[0, 1.1, -5.4]} s={[16, 0.3, 1.8]} c="#a87a4a" /><Box p={[0, 0.5, -5.4]} s={[15.6, 1, 1.4]} c="#6a4a2a" />
    {[-4.5, 0, 4.5].map((x) => <Bowl key={x} x={x} y={1.4} z={-5.4} c="#f8f8f8" fc="#c8802a" frame={frame} />)}
    <Box p={[0, 5, -8.5]} s={[10, 3, 0.1]} c="#2a2a2a" />{[-3.6, -1.2, 1.2, 3.6].map((x, i) => <Box key={x} p={[x, 5, -8.4]} s={[2, 2.2, 0.05]} c={["#f4d040", "#e8802a", "#e24a2a", "#a82a1a"][i]} />)}
    <Cyl p={[-9, 1.6, -7]} rt={0.7} h={3.2} c="#c0c0c8" /><Pend x={-3} z={-5} c="#ffd890" /><Pend x={3} z={-5} c="#ffd890" />
  </group>
);
const CrepeTruck: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#8a8a90" />{sunnySky(frame)}{farHills("#7ac08a", "#a0d8a8")}
    <Box p={[0, 2.4, -8]} s={[11, 4.4, 4]} c="#f4a8c0" /><Box p={[0, 3.6, -5.9]} s={[8, 1.8, 0.2]} c="#fff0f4" /><Box p={[0, 4.9, -5.6]} s={[9, 0.6, 1.6]} c="#e84a7a" />
    {[-3, -1, 1, 3].map((x) => <Box key={x} p={[x, 4.9, -5.55]} s={[1, 0.6, 1.62]} c="#fff" />)}
    <Box p={[0, 2.2, -6]} s={[8.4, 0.2, 0.9]} c="#c8a070" /><Cyl p={[-2, 2.45, -6]} rt={0.55} h={0.08} c="#2a2a2a" /><Cone p={[1.6, 2.7, -6]} r={0.3} h={0.8} c="#f0d8a0" />
    {[-4, 4].map((x) => <Cyl key={x} p={[x, 0.8, -9.8]} rt={0.8} h={0.6} c="#2a2a2a" />)}<Tree x={-14} z={-9} s={1.6} /><Tree x={14} z={-10} s={1.8} />
    <Crowd frame={frame} guests={[G(-9, -3.4, 0.3, "#9ab8d8"), G(10, -3.2, -0.3, "#e8d890")]} />
  </group>
);
const LabSnackTable: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#e8eef4" floor="#c8d0d8" trim="#6a8aa8" /><Ceil />
    <Box p={[0, 1.0, -5]} s={[9, 0.2, 3.2]} c="#f4f4f0" />{[-4, 4].map((x) => <Cyl key={x} p={[x, 0.5, -5]} rt={0.14} h={1} c="#8a9098" />)}
    {[-2.2, 2.2].map((x, i) => <group key={x}><Cyl p={[x, 1.2, -5]} rt={0.7} h={0.2} c={["#e8c0d0", "#c0e0c8"][i]} />{[-0.3, 0, 0.3].map((d) => <Sph key={d} p={[x + d, 1.4, -5 + d * 0.4]} r={0.16} c={["#e24a5a", "#f4c040", "#5a9a6a"][Math.abs(Math.round(d * 3)) % 3]} />)}</group>)}
    <Box p={[-9, 3.4, -8.5]} s={[4, 3, 0.2]} c="#f8f8f8" /><Box p={[-9, 3.4, -8.38]} s={[3.4, 2.4, 0.05]} c="#bcd0e0" /><Box p={[9, 4.4, -8.5]} s={[3.6, 2, 0.2]} c="#2a2a32" e="#6a9aff" ei={0.3} />
    <Box p={[0, 6.4, -8.5]} s={[6, 1, 0.1]} c="#6a8aa8" /><Box p={[12, 1.2, -7]} s={[1.6, 2.4, 1.6]} c="#a8b0b8" />
  </group>
);
const CandyShopRow: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#ffe8f4" floor="#f8e0e8" trim="#e84a8a" /><Ceil />
    {[-10, -5, 0, 5, 10].map((x, i) => <group key={x}><Box p={[x, 1.6, -7.2]} s={[3.6, 3.2, 1.4]} c="#fff" />{[0, 1, 2].map((r) => <Box key={r} p={[x, 0.8 + r * 1, -6.45]} s={[3.2, 0.1, 0.5]} c="#d8d8e0" />)}{[0, 1, 2].map((r) => [-1, 0, 1].map((k) => <Sph key={r * 3 + k} p={[x + k * 0.9, 1.0 + r, -6.3]} r={0.28} c={["#ff6a9a", "#ffd040", "#5ac8e8", "#9a7ae8", "#6ad08a"][(i + r + k + 5) % 5]} />))}</group>)}
    <Box p={[0, 6.4, -8.5]} s={[12, 1.2, 0.1]} c="#e84a8a" e="#ff7aaa" ei={0.5} /><Pend x={-6} z={-5} c="#ffb0d0" /><Pend x={6} z={-5} c="#ffb0d0" />
  </group>
);
const FestivalGameStall: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#6a6a72" /><Box p={[0, 6, -30]} s={[100, 40, 0.5]} c="#1a2040" /><Stars n={20} frame={frame} y0={9} z={-28} />
    <Box p={[0, 1.0, -6.4]} s={[9, 2, 2]} c="#c8283a" /><Box p={[0, 4.2, -7.2]} s={[9.6, 0.3, 3.4]} c="#f8f0e0" />{[-4, -2, 0, 2, 4].map((x, i) => <Box key={x} p={[x, 4.0, -5.5]} s={[1.6, 0.9, 0.1]} c={i % 2 ? "#fff" : "#e24a2a"} />)}
    {[-3, 0, 3].map((x, i) => <Cyl key={x} p={[x, 2.2, -6.4]} rt={0.5} h={0.4} c={["#ffd040", "#5ac8e8", "#ff6a9a"][i]} />)}
    {[-7, 7].map((x) => <Lantern key={x} x={x} y={4.2} z={-5.5} c="#e24a2a" s={0.8} />)}<Lamp x={-11} z={-6} glow={0.5} /><Crowd frame={frame} guests={[G(10, -3.4, -0.4, "#f4d890")]} />
  </group>
);
const OkonomiyakiGrill: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#e8d0b0" floor="#6a4a32" trim="#2a2a2a" /><Ceil />
    <Box p={[0, 1.0, -5.2]} s={[12, 0.3, 3]} c="#3a3a40" />{[-3.4, 3.4].map((x) => <group key={x}><Cyl p={[x, 1.2, -5.2]} rt={1.1} h={0.12} c="#8a8a90" /><Cyl p={[x, 1.3, -5.2]} rt={0.8} h={0.1} c="#d8a850" /><Steam x={x} y={1.6} z={-5.2} frame={frame} /></group>)}
    <Box p={[0, 0.5, -5.2]} s={[11.6, 1, 2.6]} c="#8a5a3a" /><Box p={[0, 5, -8.5]} s={[10, 2.4, 0.1]} c="#f4e8d0" />{[-3, 0, 3].map((x) => <Box key={x} p={[x, 5, -8.42]} s={[0.5, 1.8, 0.05]} c="#2a2a2a" />)}
    <Lantern x={-9} y={4} z={-6.5} c="#e24a2a" s={1} /><Lantern x={9} y={4} z={-6.5} c="#e24a2a" s={1} />
  </group>
);
const OnigiriShop: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#f8f4e8" floor="#d8c8a8" trim="#2a6a3a" /><Ceil />
    <Box p={[0, 1.2, -6.2]} s={[12, 2.4, 2]} c="#f4f0e4" /><Box p={[0, 2.5, -6.2]} s={[12.4, 0.2, 2.4]} c="#2a6a3a" />
    {[-4, -2, 0, 2, 4].map((x) => <group key={x}><Cone p={[x, 2.95, -6.2]} r={0.55} h={0.7} c="#fffffc" /><Box p={[x, 2.75, -6.2]} s={[0.5, 0.3, 0.3]} c="#1a2a1a" /></group>)}
    <Box p={[0, 5.4, -8.5]} s={[8, 1.4, 0.1]} c="#2a6a3a" e="#4a9a5a" ei={0.35} /><Box p={[-11, 3, -8.4]} s={[2.6, 4.4, 0.2]} c="#e8e0c8" /><Box p={[11, 1.4, -7]} s={[2.4, 2.8, 1.6]} c="#c8d0d8" /><Pend x={-4} z={-5} c="#d8f0c0" /><Pend x={4} z={-5} c="#d8f0c0" />
  </group>
);
const SobaShop: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#e8dcc0" floor="#9a7a52" trim="#3a2a1a" /><Ceil />
    <Box p={[0, 1.0, -5.2]} s={[9, 0.2, 2.6]} c="#b08a5a" />{[-4, 4].map((x) => <Cyl key={x} p={[x, 0.5, -5.2]} rt={0.14} h={1} c="#5a3a22" />)}
    {[-2, 2].map((x) => <group key={x}><Box p={[x, 1.2, -5.2]} s={[1.4, 0.2, 1.4]} c="#2a2a2a" /><Box p={[x, 1.4, -5.2]} s={[1.2, 0.2, 1.2]} c="#c8b890" /><Steam x={x} y={1.9} z={-5.2} frame={frame} /></group>)}
    <Box p={[0, 4.6, -8.5]} s={[9, 2.2, 0.1]} c="#f8f0d8" /><Box p={[0, 4.6, -8.4]} s={[0.7, 1.6, 0.05]} c="#2a2a2a" /><Win x={-9} y={4} z={-8.6} w={4} h={3.6} c="#f4f0e0" e={0.4} /><Lantern x={9.5} y={3.4} z={-6.5} c="#e24a2a" s={0.9} />
  </group>
);
const TempuraCounter: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#d8c0a0" floor="#5a3a2a" trim="#c8a050" /><Ceil />
    <Box p={[0, 1.1, -5.4]} s={[15, 0.3, 1.8]} c="#e8d8b8" /><Box p={[0, 0.5, -5.4]} s={[14.6, 1, 1.4]} c="#4a3220" />
    <Box p={[-2, 1.4, -7]} s={[4, 0.5, 1.6]} c="#2a2a30" /><Cyl p={[-2, 1.7, -7]} rt={0.9} h={0.2} c="#c89a30" /><Steam x={-2} y={2.1} z={-7} frame={frame} n={5} />
    {[3, 5.4].map((x) => <group key={x}><Box p={[x, 1.32, -5.4]} s={[1.6, 0.06, 1]} c="#f4f0e4" />{[-0.4, 0, 0.4].map((d) => <Box key={d} p={[x + d, 1.45, -5.4]} s={[0.3, 0.2, 0.5]} c="#e8b050" />)}</group>)}
    <Box p={[0, 5.4, -8.5]} s={[12, 1.6, 0.1]} c="#2a1a12" /><Pend x={-5} z={-5} c="#ffd890" /><Pend x={6} z={-5} c="#ffd890" />
  </group>
);
const DimSumTable: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#c8283a" floor="#6a2a22" trim="#e8c050" /><Ceil />
    <Cyl p={[0, 1.0, -5.4]} rt={3.2} h={0.2} c="#f4ecd8" /><Cyl p={[0, 0.5, -5.4]} rt={0.4} h={1} c="#5a2a1a" />
    {[-1.8, 0, 1.8].map((x, i) => <group key={x}><Cyl p={[x, 1.3, -5.4]} rt={0.55} h={0.3} c="#c8a060" /><Cyl p={[x, 1.55, -5.4]} rt={0.5} h={0.12} c="#f8e8c0" /><Steam x={x} y={1.9} z={-5.4} frame={frame} /></group>)}
    <Box p={[0, 4.4, -8.5]} s={[6, 5, 0.2]} c="#a81a2a" /><Box p={[0, 4.4, -8.38]} s={[4, 3.4, 0.05]} c="#e8c050" />{[-10, 10].map((x) => <Lantern key={x} x={x} y={4.6} z={-6.5} c="#e8283a" s={1.1} />)}
  </group>
);
const BubbleTeaStand: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#8a8a90" />{sunnySky(frame)}
    {[-12, 12].map((x, i) => <Box key={x} p={[x, 4.4, -12]} s={[9, 9, 2]} c={["#d8c0a0", "#a8b8c8"][i]} />)}
    <Box p={[0, 1.4, -7]} s={[8, 2.8, 2.4]} c="#f4e0c8" /><Box p={[0, 3.2, -5.9]} s={[8.6, 0.4, 1.6]} c="#e87a5a" /><Box p={[0, 2.8, -5.7]} s={[8, 0.2, 0.9]} c="#c8a070" />
    {[-2.4, 0, 2.4].map((x, i) => <group key={x}><Cyl p={[x, 3.2, -5.7]} rt={0.3} h={0.8} c={["#e8c8a0", "#c8e0b0", "#f0b0c8"][i]} /><Cyl p={[x, 3.7, -5.7]} rt={0.04} h={0.8} c="#2a2a2a" /></group>)}
    <Box p={[0, 5.6, -7.6]} s={[7, 1.3, 0.1]} c="#e87a5a" e="#ff9a7a" ei={0.4} /><Lamp x={-9} z={-6} glow={0.2} /><Crowd frame={frame} guests={[G(-8, -3.4, 0.3, "#9ab8d8"), G(9, -3.2, -0.3, "#f4a8c8")]} />
  </group>
);
const PizzaOvenShop: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#f0d8b8" floor="#a8804a" trim="#c8283a" /><Ceil />
    <Box p={[-5, 2.2, -8]} s={[5, 4.4, 1.6]} c="#a85a3a" /><Box p={[-5, 1.6, -7.15]} s={[2.4, 1.8, 0.1]} c="#ff8a2a" e="#ff8a2a" ei={1.1} /><Cyl p={[-5, 5.2, -8]} rt={0.6} h={1.6} c="#7a3a2a" />
    <Box p={[3, 1.0, -5.4]} s={[7, 0.3, 2]} c="#d8b080" /><Box p={[3, 0.5, -5.4]} s={[6.6, 1, 1.6]} c="#6a4a2a" />
    {[0.6, 3, 5.4].map((x, i) => <group key={x}><Cyl p={[x, 1.25, -5.4]} rt={0.7} h={0.08} c="#f0c060" /><Cyl p={[x, 1.3, -5.4]} rt={0.5} h={0.06} c="#e24a2a" /><Sph p={[x + 0.2, 1.38, -5.4]} r={0.1} c="#f8f8f0" /></group>)}
    <Box p={[8, 4.4, -8.5]} s={[3.2, 2.4, 0.1]} c="#2a2a2a" /><Pend x={0} z={-4.6} c="#ffd890" />
  </group>
);
const OdenCart: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#4a4a52" /><Box p={[0, 6, -30]} s={[100, 40, 0.5]} c="#14143a" /><Stars n={24} frame={frame} y0={10} z={-28} />
    <Box p={[0, 1.2, -6.4]} s={[6.4, 2.4, 2.2]} c="#8a5a3a" /><Box p={[0, 2.5, -6.4]} s={[5.6, 0.4, 1.8]} c="#c0c0c8" />
    {[-1.8, 0, 1.8].map((x, i) => <group key={x}><Box p={[x, 2.9, -6.4]} s={[1.5, 0.5, 1.4]} c="#d8b870" /><Steam x={x} y={3.3} z={-6.4} frame={frame} /></group>)}
    <Box p={[0, 5.4, -6.4]} s={[7.4, 0.3, 3]} c="#2a4a8a" /><Cyl p={[-3.4, 3.4, -5]} rt={0.08} h={4} c="#5a3a22" /><Cyl p={[3.4, 3.4, -5]} rt={0.08} h={4} c="#5a3a22" />
    <Lantern x={-4.4} y={4.4} z={-5} c="#e24a2a" s={0.9} /><Lantern x={4.4} y={4.4} z={-5} c="#e24a2a" s={0.9} />
    {[-9, 9].map((x) => <Box key={x} p={[x, 3, -9]} s={[5, 6, 2]} c="#3a3a52" />)}<Lamp x={-11} z={-5} glow={0.5} />
  </group>
);
const FestivalFoodRow: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#6a6a72" /><Box p={[0, 6, -30]} s={[100, 40, 0.5]} c="#1a1a40" /><Stars n={20} frame={frame} y0={10} z={-28} />
    {[-11, -3.6, 3.6, 11].map((x, i) => <group key={x}><Box p={[x, 1.0, -7]} s={[5.4, 2, 1.8]} c={["#c8283a", "#3a6ab8", "#e8a02a", "#4a9a5a"][i]} /><Box p={[x, 3.8, -7.3]} s={[5.8, 0.3, 2.6]} c="#f8f0e0" /><Cyl p={[x - 2.5, 2.4, -6.2]} rt={0.05} h={2.8} c="#5a3a22" /><Cyl p={[x + 2.5, 2.4, -6.2]} rt={0.05} h={2.8} c="#5a3a22" /></group>)}
    {[-7.3, 0, 7.3].map((x) => <Lantern key={x} x={x} y={5} z={-5.5} c="#e24a2a" s={0.8} />)}<Crowd frame={frame} guests={[G(-9, -3.4, 0.3, "#9ab8d8"), G(9, -3.2, -0.3, "#f4a8c8")]} />
  </group>
);
const DonutShop: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#ffe8f0" floor="#f4d8c8" trim="#8a4a2a" /><Ceil />
    <Box p={[0, 1.1, -6.2]} s={[11, 2.2, 1.8]} c="#fff" /><Box p={[0, 2.3, -6.2]} s={[11.4, 0.16, 2.2]} c="#8a4a2a" />
    {[-4, -2, 0, 2, 4].map((x, i) => <group key={x}><Cyl p={[x, 2.5, -6.2]} rt={0.5} h={0.22} c="#d8a060" /><Cyl p={[x, 2.62, -6.2]} rt={0.42} h={0.08} c={["#ff8aaa", "#8a5a3a", "#ffe08a", "#8ad0ff", "#fff"][i]} /></group>)}
    <Box p={[0, 5.6, -8.5]} s={[9, 1.4, 0.1]} c="#ff8aaa" e="#ffaac8" ei={0.4} /><Pend x={-5} z={-5} c="#ffd0e0" /><Pend x={5} z={-5} c="#ffd0e0" /><Box p={[-11, 3, -8.4]} s={[2.6, 4.4, 0.2]} c="#f8d0e0" />
  </group>
);
const RooftopBbq: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#7a7a82" /><Box p={[0, 6, -30]} s={[100, 40, 0.5]} c="#1a2048" /><Stars n={28} frame={frame} y0={9} z={-28} />
    {[-14, -7, 0, 7, 14].map((x, i) => <Box key={x} p={[x, 3 + (i % 2) * 1.6, -22]} s={[5, 6 + (i % 2) * 3.2, 4]} c="#2a2a46" e="#ffe8a0" ei={0.15} />)}
    <Box p={[0, 0.5, -9]} s={[34, 1, 0.3]} c="#8a8a92" /><Box p={[4, 1.0, -5.6]} s={[3.2, 0.4, 1.6]} c="#2a2a2a" /><Box p={[4, 0.5, -5.6]} s={[3, 1, 1.4]} c="#4a4a52" />{[-1, 0, 1].map((k) => <Box key={k} p={[3 + k * 0.9 + 0.5, 1.3, -5.6]} s={[0.7, 0.14, 0.3]} c="#c85a3a" />)}<Steam x={4} y={1.6} z={-5.6} frame={frame} />
    {[-5, 8].map((x) => <Lantern key={x} x={x} y={4} z={-6} c="#ffd890" s={0.7} />)}<Lamp x={-10} z={-6} glow={0.5} />
  </group>
);
const PopcornCartCinema: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#3a1a2a" floor="#5a2a3a" trim="#e8b040" /><Ceil />
    <Box p={[0, 1.2, -6.2]} s={[4, 2.4, 2.2]} c="#e8283a" /><Box p={[0, 3.0, -6.2]} s={[3.2, 1.4, 1.8]} c="#fff0d0" e="#fff0d0" ei={0.5} />{[-0.9, -0.3, 0.3, 0.9].map((x) => <Sph key={x} p={[x, 3.9, -6.2]} r={0.4} c="#fff4c0" />)}
    <Cyl p={[-2.4, 0.5, -5.4]} rt={0.4} h={1} c="#2a2a2a" /><Cyl p={[2.4, 0.5, -5.4]} rt={0.4} h={1} c="#2a2a2a" />
    {[-9, 9].map((x, i) => <Box key={x} p={[x, 3.4, -8.4]} s={[4, 5.6, 0.2]} c={["#2a4a8a", "#8a2a4a"][i]} e={["#4a7aff", "#ff4a8a"][i]} ei={0.35} />)}
    <Box p={[0, 6.8, -8.5]} s={[12, 1, 0.1]} c="#e8b040" e="#ffd070" ei={0.6} /><Pend x={-5} z={-5} c="#ffd890" /><Pend x={5} z={-5} c="#ffd890" />
  </group>
);
const IceCreamTruckBeach: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#f0dca8" /><Box p={[0, 5, -40]} s={[100, 30, 0.5]} c="#58b8e8" />{sunnySky(frame)}<Cloud x={6} y={14} z={-34} s={2.4} frame={frame} c="#ffffff" />
    <Box p={[0, 3, -9]} s={[40, 0.3, 14]} c="#3aa0d8" />
    <Box p={[0, 2.0, -6.8]} s={[8, 3.4, 3]} c="#8ad0f0" /><Box p={[-3.6, 1.6, -6.8]} s={[1.8, 2.4, 2.6]} c="#8ad0f0" /><Box p={[0.6, 3.0, -5.25]} s={[3.6, 1.4, 0.1]} c="#fff" /><Cone p={[0, 4.6, -6.8]} r={0.8} h={1.4} c="#f0c880" /><Sph p={[0, 5.6, -6.8]} r={0.7} c="#ff9ac0" />
    {[-3, 3].map((x) => <Cyl key={x} p={[x, 0.7, -8.4]} rt={0.7} h={0.5} c="#2a2a2a" />)}
    <Cyl p={[-9, 2.4, -6]} rt={0.06} h={4.8} c="#8a6a4a" /><Cone p={[-9, 5, -6]} r={2.6} h={1} c="#e84a5a" /><Crowd frame={frame} guests={[G(10, -3.4, -0.4, "#f4d890")]} />
  </group>
);

export const P15_PLACES = ["curry_shop_counter", "crepe_truck", "lab_snack_table", "candy_shop_row", "festival_game_stall", "okonomiyaki_grill", "onigiri_shop", "soba_shop", "tempura_counter", "dim_sum_table", "bubble_tea_stand", "pizza_oven_shop", "oden_cart", "festival_food_row", "donut_shop", "rooftop_bbq", "popcorn_cart_cinema", "ice_cream_truck_beach"] as const;
export type P15Place = (typeof P15_PLACES)[number];

type Look = { bg: string; fog: string; amb: number; ambColor: string; dir: number; dirColor: string; dirPos: V3 };
const NIGHT = (bg: string, amb = 0.95): Look => ({ bg, fog: bg, amb, ambColor: "#b0b8ff", dir: 1.1, dirColor: "#dfe4ff", dirPos: [0, 8, 12] });
const INDOOR = (bg: string, ambColor: string, dirColor: string): Look => ({ bg, fog: bg, amb: 1.0, ambColor, dir: 1.0, dirColor, dirPos: [0, 7, 11] });
const DAY = (bg: string, fog: string): Look => ({ bg, fog, amb: 1.0, ambColor: "#ffffff", dir: 1.4, dirColor: "#fff6e0", dirPos: [-6, 12, 10] });
export const P15_LOOK: Record<P15Place, Look> = {
  curry_shop_counter: INDOOR("#f4e0b0", "#fff0d0", "#ffe8c0"),
  crepe_truck: DAY("#a8d4f6", "#cfe6f7"),
  lab_snack_table: INDOOR("#e8eef4", "#ffffff", "#ffffff"),
  candy_shop_row: INDOOR("#ffe8f4", "#fff8fc", "#ffffff"),
  festival_game_stall: NIGHT("#1a2040"),
  okonomiyaki_grill: INDOOR("#e8d0b0", "#fff0d0", "#ffe8c0"),
  onigiri_shop: INDOOR("#f8f4e8", "#fffbe8", "#ffffff"),
  soba_shop: INDOOR("#e8dcc0", "#fff0d0", "#ffe8c0"),
  tempura_counter: INDOOR("#d8c0a0", "#ffe8c8", "#ffe0b8"),
  dim_sum_table: INDOOR("#c8283a", "#ffd8c8", "#ffd8c0"),
  bubble_tea_stand: DAY("#a8d4f6", "#cfe6f7"),
  pizza_oven_shop: INDOOR("#f0d8b8", "#fff0d0", "#ffe0b8"),
  oden_cart: NIGHT("#14143a"),
  festival_food_row: NIGHT("#1a1a40"),
  donut_shop: INDOOR("#ffe8f0", "#fff8fc", "#ffffff"),
  rooftop_bbq: NIGHT("#1a2048", 1.0),
  popcorn_cart_cinema: INDOOR("#3a1a2a", "#ffc8b0", "#ffd8c0"),
  ice_cream_truck_beach: DAY("#9ad8fa", "#d0eefa"),
};
export const Backdrop15: React.FC<{ place: P15Place; frame: number }> = ({ place, frame }) => {
  switch (place) {
    case "curry_shop_counter": return <CurryShopCounter frame={frame} />;
    case "crepe_truck": return <CrepeTruck frame={frame} />;
    case "lab_snack_table": return <LabSnackTable frame={frame} />;
    case "candy_shop_row": return <CandyShopRow frame={frame} />;
    case "festival_game_stall": return <FestivalGameStall frame={frame} />;
    case "okonomiyaki_grill": return <OkonomiyakiGrill frame={frame} />;
    case "onigiri_shop": return <OnigiriShop frame={frame} />;
    case "soba_shop": return <SobaShop frame={frame} />;
    case "tempura_counter": return <TempuraCounter frame={frame} />;
    case "dim_sum_table": return <DimSumTable frame={frame} />;
    case "bubble_tea_stand": return <BubbleTeaStand frame={frame} />;
    case "pizza_oven_shop": return <PizzaOvenShop frame={frame} />;
    case "oden_cart": return <OdenCart frame={frame} />;
    case "festival_food_row": return <FestivalFoodRow frame={frame} />;
    case "donut_shop": return <DonutShop frame={frame} />;
    case "rooftop_bbq": return <RooftopBbq frame={frame} />;
    case "popcorn_cart_cinema": return <PopcornCartCinema frame={frame} />;
    case "ice_cream_truck_beach": return <IceCreamTruckBeach frame={frame} />;
  }
};
