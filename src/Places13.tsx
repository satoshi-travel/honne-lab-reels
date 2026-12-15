// 20261217_001「スマホが机にあると親密さが下がる?」用の場所セット(18か所・すべて新しい場所)。
import React from "react";
import { Box, Cyl, Sph, Ground, Tree, FlowerBed, Bench, Lamp, Cloud, Crowd, sunnySky, farHills } from "./Places2";
import { Skyline, Stars, Lantern } from "./Places3";
import { Room, Win, Pend, Ceil, Steam } from "./Places7";

type V3 = [number, number, number];
const G = (x: number, z: number, ry: number, shirt: string, s = 0.85) => ({ x, z, ry, s, shirt });
const Phone: React.FC<{ x: number; y: number; z: number }> = ({ x, y, z }) => <Box p={[x, y, z]} s={[0.5, 0.06, 0.9]} c="#1a1a22" e="#6ab0ff" ei={0.5} />;
const Table: React.FC<{ x?: number; z?: number; c?: string; w?: number }> = ({ x = 0, z = -4.6, c = "#c8a070", w = 5 }) => (
  <group><Box p={[x, 1.0, z]} s={[w, 0.2, 2.4]} c={c} />{[-1, 1].map((k) => <Cyl key={k} p={[x + k * (w / 2 - 0.5), 0.5, z]} rt={0.12} h={1} c="#6a4a2a" />)}</group>
);

const WindowTableCafe: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#f6ece0" floor="#c0a07a" trim="#8a6a4a" /><Ceil />
    <Win x={0} y={4} z={-8.6} w={14} h={4.4} c="#bfe0f5" /><Box p={[0, 1.2, -8.5]} s={[14.4, 0.2, 0.5]} c="#8a6a4a" />
    <Table c="#d8b888" /><Phone x={0} y={1.15} z={-4.6} /><Cyl p={[-1.6, 1.3, -4.6]} rt={0.3} h={0.4} c="#f4f0e4" /><Steam x={-1.6} y={1.6} z={-4.6} frame={frame} />
    {[-11, 11].map((x) => <group key={x}><Cyl p={[x, 0.5, -7]} rt={0.5} h={1} c="#c87a5a" /><Sph p={[x, 1.6, -7]} r={0.9} c="#4a9a5a" /></group>)}
    <Pend x={-5} z={-5} c="#ffd890" /><Pend x={5} z={-5} c="#ffd890" />
  </group>
);
const DinerBoothNight: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#2a3a5a" floor="#4a4a52" trim="#e24a5a" /><Ceil />
    <Box p={[0, 4.6, -8.6]} s={[10, 0.7, 0.1]} c="#e24a5a" e="#ff6a7a" ei={0.9} /><Win x={-10} y={3.4} z={-8.6} w={5} h={3} c="#1a2a5a" e={0.3} /><Stars n={12} frame={frame} y0={3} z={-8.4} />
    <Box p={[-8, 0.8, -5.6]} s={[3, 1.6, 1.4]} c="#d8402a" /><Box p={[8, 0.8, -5.6]} s={[3, 1.6, 1.4]} c="#d8402a" /><Table c="#e8e4dc" w={6} /><Phone x={1} y={1.15} z={-4.6} />
    <Cyl p={[-1.4, 1.3, -4.6]} rt={0.3} h={0.4} c="#fff" /><Lamp x={13} z={-6} glow={0.5} />
  </group>
);
const CandleBistroCorner: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#4a2a2a" floor="#5a3a2a" trim="#c8a050" /><Ceil />
    <Table c="#f4ece0" w={4.6} /><Box p={[-0.2, 1.4, -4.6]} s={[0.2, 0.7, 0.2]} c="#fff4d0" e="#ffb04a" ei={1.2} /><Phone x={1.4} y={1.15} z={-4.6} />
    {[-9, 9].map((x) => <group key={x}><Box p={[x, 2.4, -8.5]} s={[3, 4, 0.2]} c="#7a4a3a" /><Box p={[x, 3, -8.38]} s={[2, 2.4, 0.05]} c="#c8a050" e="#c8a050" ei={0.4} /></group>)}
    <Lantern x={-5} y={4.2} z={-6} c="#ffb04a" s={0.8} /><Lantern x={5} y={4.2} z={-6} c="#ffb04a" s={0.8} />
    <Box p={[12, 1.4, -6]} s={[2, 2.8, 1.4]} c="#3a1a1a" />{[0, 1, 2].map((k) => <Cyl key={k} p={[11.4 + k * 0.6, 3.1, -6]} rt={0.18} h={0.8} c="#2a8a5a" />)}
  </group>
);
const RamenShopCounter: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#e8d8b8" floor="#9a7a5a" trim="#d8402a" /><Ceil />
    <Box p={[0, 1.1, -5.4]} s={[16, 0.3, 1.8]} c="#a8825a" /><Box p={[0, 0.5, -5.4]} s={[15.6, 1, 1.4]} c="#6a4a2a" />
    {[-4, 1.5, 6].map((x) => <group key={x}><Cyl p={[x, 1.4, -5.4]} rt={0.42} h={0.3} c="#f4f0e4" /><Steam x={x} y={1.7} z={-5.4} frame={frame} /></group>)}
    <Phone x={-1.4} y={1.3} z={-5.4} /><Box p={[0, 4.4, -8.5]} s={[12, 1.6, 0.1]} c="#d8402a" e="#ff6a4a" ei={0.4} />{[-4, 0, 4].map((x) => <Lantern key={x} x={x} y={3.4} z={-7} c="#e24a2a" s={0.9} />)}
    <Box p={[-11, 2, -8.4]} s={[3, 3, 0.2]} c="#f4e8c0" />
  </group>
);
const PancakeParlor: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#ffe4ee" floor="#f4d4d4" trim="#e87aa8" /><Ceil />
    <Table c="#fff" w={4.6} />{[0, 0.18, 0.36].map((y) => <Cyl key={y} p={[-1, 1.2 + y, -4.6]} rt={0.5} h={0.14} c="#e8b878" />)}<Sph p={[-1, 1.8, -4.6]} r={0.22} c="#e24a5a" /><Phone x={1.5} y={1.15} z={-4.6} />
    <Box p={[0, 4.4, -8.5]} s={[9, 1.2, 0.1]} c="#e87aa8" e="#ff9ac8" ei={0.5} />{[-11, 11].map((x) => <Box key={x} p={[x, 2.6, -8.4]} s={[2.4, 4, 0.2]} c="#f8c8d8" />)}
    {[-7, 7].map((x) => <Sph key={x} p={[x, 3.4, -7.4]} r={0.6} c="#ffd0e0" />)}<Pend x={0} z={-5} c="#ffb0cc" />
  </group>
);
const GalleryBenchQuiet: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#f4f4f0" floor="#d8d4cc" trim="#a8a8a0" /><Ceil />
    {[-9, -3, 3, 9].map((x, i) => <group key={x}><Box p={[x, 3.2, -8.5]} s={[3.2, 2.6, 0.15]} c={["#e24a5a", "#3a7ab8", "#f4d040", "#5a9a6a"][i]} /><Box p={[x, 3.2, -8.58]} s={[3.6, 3, 0.1]} c="#2a2a2a" /></group>)}
    <Bench x={0} z={-5} w={4} /><Box p={[11, 1.1, -5.4]} s={[1.4, 2.2, 1.4]} c="#fff" /><Sph p={[11, 2.6, -5.4]} r={0.6} c="#c8a8e8" />
    <Crowd frame={frame} guests={[G(-10, -4.4, 0.4, "#8ab0d8"), { x: 7, z: -3.2, dir: -1, speed: 0.006, s: 0.8, shirt: "#e8a8b8" }]} />
  </group>
);
const GiraffePath: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#9ac878" />{sunnySky(frame)}{farHills("#88bc88", "#a8d0a0")}
    <Box p={[0, 0.04, -4]} s={[28, 0.06, 2.4]} c="#d8cfc0" />{[-6, 8].map((x) => <group key={x}><Cyl p={[x, 3.4, -9]} rt={0.35} h={6.8} c="#e8b858" /><Sph p={[x, 7, -9]} r={0.8} c="#e8b858" /><Box p={[x, 0.9, -9]} s={[2.4, 1.8, 1.4]} c="#e8b858" /></group>)}
    <Box p={[0, 1.2, -7]} s={[26, 0.15, 0.15]} c="#8a6a4a" />{Array.from({ length: 14 }).map((_, i) => <Box key={i} p={[-13 + i * 2, 0.6, -7]} s={[0.12, 1.2, 0.12]} c="#8a6a4a" />)}
    <Tree x={-14} z={-9} s={1.6} /><Tree x={14} z={-10} s={1.8} /><Bench x={-9} z={-5} w={3} />
    <Crowd frame={frame} guests={[G(-9, -3.8, 0.2, "#f4d890")]} />
  </group>
);
const SeaWallSunset: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#8a7a6a" />{sunnySky(frame)}<Cloud x={-8} y={12} z={-36} s={2.4} frame={frame} c="#ffc8a0" /><Cloud x={9} y={10} z={-34} s={2} frame={frame} c="#ffb890" />
    <Box p={[0, 0.0, -22]} s={[80, 0.1, 30]} c="#e8906a" /><Sph p={[3, 4, -30]} r={3} c="#ffd890" />
    <Box p={[0, 0.5, -6]} s={[34, 1, 2.6]} c="#b8b0a8" /><Box p={[0, 1.5, -7.2]} s={[34, 1, 0.5]} c="#a8a098" />
    {[-10, 4, 12].map((x) => <Box key={x} p={[x, 1.2, -4.6]} s={[0.4, 0.4, 0.4]} c="#7a6a5a" />)}<Lamp x={-6} z={-5.4} glow={0.3} /><Lamp x={9} z={-5.4} glow={0.3} />
  </group>
);
const LanternAlleyNight: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#4a4a52" /><Box p={[0, 6, -30]} s={[100, 40, 0.5]} c="#14143a" /><Stars n={30} frame={frame} y0={9} z={-28} />
    {[-14, -7, 7, 14].map((x, i) => <Box key={x} p={[x, 3.6, -8.4]} s={[5.6, 7.2, 1.6]} c={["#7a5a4a", "#6a4a3a", "#8a6a5a", "#5a3a2a"][i]} />)}
    {[-12, -8, -4, 0, 4, 8, 12].map((x) => <Lantern key={x} x={x} y={5.2 - Math.abs(x) * 0.05} z={-5.4} c={x % 8 ? "#ffb04a" : "#e24a2a"} s={0.9} />)}
    <Box p={[0, 0.04, -4]} s={[34, 0.06, 3]} c="#6a6a72" /><Box p={[-3, 1.2, -7]} s={[2.6, 2.4, 0.2]} c="#c8a050" e="#ffb04a" ei={0.4} />
  </group>
);
const GreenhouseCafe: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#dff0e0" floor="#b8c8a0" trim="#4a8a5a" /><Ceil />
    <Win x={-5} y={4.4} z={-8.6} w={6} h={4.4} c="#d8f0d8" /><Win x={7} y={4.4} z={-8.6} w={6} h={4.4} c="#d8f0d8" />
    {[-12, -9, 10, 13].map((x) => <group key={x}><Cyl p={[x, 0.6, -6.6]} rt={0.5} h={1.2} c="#c87a5a" /><Sph p={[x, 2.2, -6.6]} r={1.1} c="#3a9a5a" /></group>)}
    <Table c="#f4f0e4" w={4.6} /><Phone x={1.2} y={1.15} z={-4.6} /><Cyl p={[-1.2, 1.3, -4.6]} rt={0.3} h={0.4} c="#fff" /><Steam x={-1.2} y={1.6} z={-4.6} frame={frame} />
    <FlowerBed x={-5} z={-6.2} w={3} seed={5} />
  </group>
);
const HotelLobbySofa: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#efe4d0" floor="#8a6a4a" trim="#c8a050" /><Ceil />
    <Box p={[0, 0.6, -5.6]} s={[8, 1.2, 2.4]} c="#3a5a7a" /><Box p={[0, 1.6, -6.6]} s={[8, 1.6, 0.6]} c="#2a4a6a" /><Box p={[0, 0.6, -3.2]} s={[2.6, 0.5, 1.4]} c="#c8a050" /><Phone x={0.4} y={0.95} z={-3.2} />
    <Box p={[-10, 3.2, -8.4]} s={[4, 5.4, 0.2]} c="#7a5a3a" /><Box p={[10, 3.2, -8.4]} s={[4, 5.4, 0.2]} c="#7a5a3a" />
    <Box p={[0, 5.2, -8.5]} s={[3.6, 1.8, 0.2]} c="#e8d8a0" e="#ffe8a0" ei={0.5} /><Pend x={-4} z={-6} c="#ffe0a0" /><Pend x={4} z={-6} c="#ffe0a0" />
  </group>
);
const BookcafeLoft: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#e4d0b0" floor="#9a7a52" trim="#5a3a22" /><Ceil />
    {[-10, 10].map((x) => <Box key={x} p={[x, 3.4, -8.4]} s={[5, 6, 0.7]} c="#6a4a2a" />)}
    {[-10, 10].map((x) => [0, 1, 2, 3].map((r) => Array.from({ length: 6 }).map((_, k) => <Box key={x + r * 6 + k} p={[x - 2 + k * 0.8, 1.2 + r * 1.3, -8]} s={[0.5, 1, 0.3]} c={["#3a7ab8", "#e24a5a", "#f4d040", "#5a9a6a"][(r + k) % 4]} />)))}
    <Box p={[0, 3.4, -8.4]} s={[10, 0.2, 1.2]} c="#8a6a4a" /><Table c="#b88a5a" w={4.4} /><Phone x={0.9} y={1.15} z={-4.6} /><Box p={[-1, 1.18, -4.6]} s={[0.8, 0.1, 0.6]} c="#e24a5a" />
    <Pend x={0} z={-5} c="#ffd890" />
  </group>
);
const TramStopDusk: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#8a8a90" />{sunnySky(frame)}{farHills("#a87a8a", "#c8909a")}
    <Box p={[0, 0.1, -5.6]} s={[34, 0.2, 4]} c="#b8b8c0" /><Box p={[0, 0.0, -10]} s={[34, 0.08, 0.2]} c="#5a5a62" /><Box p={[0, 0.0, -11.2]} s={[34, 0.08, 0.2]} c="#5a5a62" />
    <Box p={[-4, 3.4, -7]} s={[7, 0.2, 2.4]} c="#6a8aaa" />{[-7, -1].map((x) => <Cyl key={x} p={[x, 1.7, -7]} rt={0.1} h={3.4} c="#8a8a90" />)}<Bench x={-4} z={-6.6} w={3} />
    <Box p={[11, 2.4, -8]} s={[0.3, 4.8, 0.3]} c="#4a4a52" /><Box p={[11, 5, -8]} s={[2, 1, 0.2]} c="#2a8a5a" /><Lamp x={14} z={-5} glow={0.4} />
    <Crowd frame={frame} guests={[G(-9, -4.4, 0, "#9ab8d8")]} />
  </group>
);
const CanalWalkEvening: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#8a8a80" />{sunnySky(frame)}<Skyline z={-26} n={14} seed={7} c="#7a6a8a" lit={0.4} h0={6} />
    <Box p={[0, -0.1, -9]} s={[40, 0.2, 5]} c="#4a7a9a" e="#6aa0c0" ei={0.3} /><Box p={[0, 0.4, -5.6]} s={[40, 0.8, 0.5]} c="#b8b0a0" />
    {[-12, -4, 6, 14].map((x) => <group key={x}><Cyl p={[x, 2, -5.6]} rt={0.1} h={4} c="#2a2a32" /><Sph p={[x, 4.2, -5.6]} r={0.34} c="#ffe8a0" e="#ffe8a0" ei={1} /></group>)}
    <Tree x={-15} z={-4} s={1.4} /><Bench x={8} z={-4} w={3} />
  </group>
);
const DessertBarNeon: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#2a1a4a" floor="#3a2a5a" trim="#ff6ac8" /><Ceil />
    <Box p={[0, 4.6, -8.6]} s={[9, 0.8, 0.1]} c="#ff6ac8" e="#ff6ac8" ei={1.2} /><Box p={[-9, 3, -8.6]} s={[0.3, 4, 0.1]} c="#6ae0ff" e="#6ae0ff" ei={1.2} /><Box p={[9, 3, -8.6]} s={[0.3, 4, 0.1]} c="#6ae0ff" e="#6ae0ff" ei={1.2} />
    <Box p={[0, 1.1, -5.4]} s={[14, 0.3, 1.6]} c="#e8e0f4" />{[-4, 0, 4].map((x, i) => <Cyl key={x} p={[x, 1.5, -5.4]} rt={0.36} h={0.5} c={["#ff9ac8", "#9ae0ff", "#ffe08a"][i]} />)}<Phone x={2} y={1.3} z={-5.4} />
  </group>
);
const MountainHutTerrace: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#8a9a78" />{sunnySky(frame)}{farHills("#6a8a9a", "#88a8b8")}<Cloud x={-6} y={11} z={-36} s={2} frame={frame} c="#ffffff" />
    <Box p={[0, 0.1, -5]} s={[24, 0.2, 5]} c="#a8825a" /><Box p={[0, 1.2, -7.4]} s={[24, 0.12, 0.2]} c="#6a4a2a" />{Array.from({ length: 12 }).map((_, i) => <Box key={i} p={[-11 + i * 2, 0.6, -7.4]} s={[0.1, 1.2, 0.1]} c="#6a4a2a" />)}
    <Table c="#8a6a4a" w={4.4} z={-4.4} /><Phone x={0.8} y={1.15} z={-4.4} /><Cyl p={[-1, 1.3, -4.4]} rt={0.3} h={0.4} c="#e24a5a" /><Steam x={-1} y={1.6} z={-4.4} frame={frame} />
    <Tree x={-14} z={-9} s={2} /><Tree x={14} z={-9} s={2.2} />
  </group>
);
const SnowLodgeWindow: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#e8dcc8" floor="#8a6a4a" trim="#5a3a22" /><Ceil />
    <Win x={0} y={4} z={-8.6} w={12} h={4.4} c="#f4f8ff" e={0.6} />{Array.from({ length: 16 }).map((_, i) => <Sph key={i} p={[-5.6 + (i * 0.73) % 11.2, 2.2 + ((i * 1.37 + frame * 0.012 * (1 + (i % 3))) % 3.8), -8.4]} r={0.1} c="#fff" />)}
    <Box p={[-10, 1.4, -6.4]} s={[2.4, 2.8, 2]} c="#4a4a52" /><Box p={[-10, 1.0, -5.3]} s={[1.4, 1.2, 0.1]} c="#ff8a3a" e="#ff8a3a" ei={1} />
    <Table c="#a8825a" w={4.4} /><Phone x={0.8} y={1.15} z={-4.6} /><Cyl p={[-1, 1.3, -4.6]} rt={0.3} h={0.4} c="#f4f0e4" /><Steam x={-1} y={1.6} z={-4.6} frame={frame} />
  </group>
);
const NightMarketStall: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#5a5a62" /><Box p={[0, 6, -30]} s={[100, 40, 0.5]} c="#1a1a3a" /><Stars n={24} frame={frame} y0={9} z={-28} />
    {[-10, 0, 10].map((x, i) => <group key={x}><Box p={[x, 1, -7]} s={[5, 2, 2]} c="#a8825a" /><Box p={[x, 3.6, -7]} s={[5.6, 0.3, 2.6]} c={["#e24a5a", "#f4d040", "#3a9ab8"][i]} /><Cyl p={[x - 2.4, 2, -6.2]} rt={0.06} h={4} c="#6a4a2a" /><Cyl p={[x + 2.4, 2, -6.2]} rt={0.06} h={4} c="#6a4a2a" /><Sph p={[x, 3.2, -5.9]} r={0.3} c="#ffe8a0" e="#ffe8a0" ei={1} /></group>)}
    {[-5, 5].map((x) => <Lantern key={x} x={x} y={4.6} z={-5} c="#e24a2a" s={0.8} />)}
    <Crowd frame={frame} guests={[G(-7, -3.8, 0.3, "#f4d890"), { x: 6, z: -3, dir: -1, speed: 0.007, s: 0.8, shirt: "#9ab8d8" }]} />
  </group>
);

export const P13_PLACES = ["window_table_cafe", "diner_booth_night", "candle_bistro_corner", "ramen_shop_counter", "pancake_parlor", "gallery_bench_quiet", "giraffe_path", "sea_wall_sunset", "lantern_alley_night", "greenhouse_cafe", "hotel_lobby_sofa", "bookcafe_loft", "tram_stop_dusk", "canal_walk_evening", "dessert_bar_neon", "mountain_hut_terrace", "snow_lodge_window", "night_market_stall"] as const;
export type P13Place = (typeof P13_PLACES)[number];

type Look = { bg: string; fog: string; amb: number; ambColor: string; dir: number; dirColor: string; dirPos: V3 };
const NIGHT = (bg: string, amb = 0.95): Look => ({ bg, fog: bg, amb, ambColor: "#b0b8ff", dir: 1.1, dirColor: "#dfe4ff", dirPos: [0, 8, 12] });
const INDOOR = (bg: string, ambColor: string, dirColor: string): Look => ({ bg, fog: bg, amb: 1.0, ambColor, dir: 1.0, dirColor, dirPos: [0, 7, 11] });
const DUSK = (bg: string, fog: string): Look => ({ bg, fog, amb: 0.95, ambColor: "#ffd9c0", dir: 1.2, dirColor: "#ffb888", dirPos: [8, 7, 10] });
const DAY = (bg: string, fog: string): Look => ({ bg, fog, amb: 1.0, ambColor: "#ffffff", dir: 1.4, dirColor: "#fff6e0", dirPos: [-6, 12, 10] });
export const P13_LOOK: Record<P13Place, Look> = {
  window_table_cafe: INDOOR("#f6ece0", "#fff4e0", "#fff0d8"),
  diner_booth_night: INDOOR("#2a3a5a", "#c8d0ff", "#e8e8ff"),
  candle_bistro_corner: INDOOR("#4a2a2a", "#ffc890", "#ffb870"),
  ramen_shop_counter: INDOOR("#e8d8b8", "#fff0d0", "#ffe8c0"),
  pancake_parlor: INDOOR("#ffe4ee", "#fff0f4", "#fff0f0"),
  gallery_bench_quiet: INDOOR("#f4f4f0", "#ffffff", "#ffffff"),
  giraffe_path: DAY("#a8d8fa", "#d0eafa"),
  sea_wall_sunset: DUSK("#ffa880", "#ffc0a0"),
  lantern_alley_night: NIGHT("#14143a"),
  greenhouse_cafe: INDOOR("#dff0e0", "#f4fff0", "#ffffff"),
  hotel_lobby_sofa: INDOOR("#efe4d0", "#fff0d8", "#ffe8c0"),
  bookcafe_loft: INDOOR("#e4d0b0", "#fff0d0", "#ffe8c0"),
  tram_stop_dusk: DUSK("#ffb890", "#ffc8a8"),
  canal_walk_evening: DUSK("#c8a0c0", "#d8b0c8"),
  dessert_bar_neon: INDOOR("#2a1a4a", "#d8b0ff", "#ffd0ff"),
  mountain_hut_terrace: DAY("#a8d0f0", "#d0e8f8"),
  snow_lodge_window: INDOOR("#e8dcc8", "#fff4e4", "#fff0e0"),
  night_market_stall: NIGHT("#1a1a3a"),
};
export const Backdrop13: React.FC<{ place: P13Place; frame: number }> = ({ place, frame }) => {
  switch (place) {
    case "window_table_cafe": return <WindowTableCafe frame={frame} />;
    case "diner_booth_night": return <DinerBoothNight frame={frame} />;
    case "candle_bistro_corner": return <CandleBistroCorner frame={frame} />;
    case "ramen_shop_counter": return <RamenShopCounter frame={frame} />;
    case "pancake_parlor": return <PancakeParlor frame={frame} />;
    case "gallery_bench_quiet": return <GalleryBenchQuiet frame={frame} />;
    case "giraffe_path": return <GiraffePath frame={frame} />;
    case "sea_wall_sunset": return <SeaWallSunset frame={frame} />;
    case "lantern_alley_night": return <LanternAlleyNight frame={frame} />;
    case "greenhouse_cafe": return <GreenhouseCafe frame={frame} />;
    case "hotel_lobby_sofa": return <HotelLobbySofa frame={frame} />;
    case "bookcafe_loft": return <BookcafeLoft frame={frame} />;
    case "tram_stop_dusk": return <TramStopDusk frame={frame} />;
    case "canal_walk_evening": return <CanalWalkEvening frame={frame} />;
    case "dessert_bar_neon": return <DessertBarNeon frame={frame} />;
    case "mountain_hut_terrace": return <MountainHutTerrace frame={frame} />;
    case "snow_lodge_window": return <SnowLodgeWindow frame={frame} />;
    case "night_market_stall": return <NightMarketStall frame={frame} />;
  }
};
