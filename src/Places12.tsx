// 20261216_001「手をつなぐと痛みがやわらぐ?」用の場所セット(18か所・すべて新しい場所)。
import React from "react";
import { Box, Cyl, Sph, Cone, Ground, Tree, FlowerBed, Bench, Vending, Bin, Lamp, Bunting, Cloud, Crowd, sunnySky, farHills } from "./Places2";
import { Skyline, Stars, Moon, Lantern, Bicycle, rnd } from "./Places3";
import { Room, Win, Pend, Ceil, Steam } from "./Places7";

type V3 = [number, number, number];
const G = (x: number, z: number, ry: number, shirt: string, s = 0.85) => ({ x, z, ry, s, shirt });

const SofaEvening: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#f4e8d8" floor="#b89870" trim="#8a6a4a" /><Ceil />
    <Win x={-9} y={4.4} z={-8.6} w={5} h={3} c="#ffc890" /><Pend x={3} z={-6} c="#ffb860" />
    <Box p={[2, 0.7, -5.6]} s={[9, 1.4, 2.4]} c="#c87a6a" /><Box p={[2, 1.8, -6.6]} s={[9, 1.6, 0.6]} c="#b86a5a" />
    {[-1.6, 5.6].map((x) => <Box key={x} p={[x, 1.7, -5.4]} s={[1.3, 0.9, 0.5]} c="#f4d890" rot={[0, 0, 0.2]} />)}
    <Box p={[-8, 0.5, -4.4]} s={[3.2, 0.5, 1.6]} c="#8a6a4a" /><Cyl p={[-8, 1.0, -4.4]} rt={0.3} h={0.4} c="#f4f0e4" /><Steam x={-8} y={1.4} z={-4.4} frame={frame} />
    <Box p={[12, 2.2, -8.5]} s={[3, 4, 0.3]} c="#7a5a3a" />{[0, 1, 2].map((k) => <Box key={k} p={[12, 1.2 + k * 1.2, -8.3]} s={[2.6, 0.1, 0.5]} c="#c8a070" />)}
  </group>
);

const DentalWaiting: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#eaf4f4" floor="#c8dcdc" trim="#6ab0b0" /><Ceil />
    <Box p={[0, 1.2, -8.4]} s={[7, 2.4, 0.5]} c="#f4f8f8" /><Box p={[0, 4.6, -8.7]} s={[5, 1.0, 0.1]} c="#3a9ab8" e="#6ac8e8" ei={0.4} />
    {[-9, -5, 5, 9].map((x) => <group key={x}><Box p={[x, 0.7, -5.4]} s={[2.4, 0.6, 1.4]} c="#6aa8c8" /><Box p={[x, 1.4, -6]} s={[2.4, 1.0, 0.3]} c="#5a98b8" /></group>)}
    <Box p={[-13, 1.6, -7.6]} s={[0.1, 2.4, 3]} c="#fff" /><Box p={[13, 1.6, -7.6]} s={[2.4, 1.6, 0.1]} c="#e8f4e0" />
    <Box p={[0, 0.5, -3.8]} s={[3, 0.4, 1.4]} c="#d8c8a0" />{[-0.8, 0.2, 1.0].map((x) => <Box key={x} p={[x, 0.75, -3.8]} s={[0.6, 0.06, 0.8]} c="#e24a5a" />)}
    <Crowd frame={frame} guests={[G(-9, -4.4, 0, "#f4d890"), G(10, -4.4, 0, "#9ab8d8")]} />
  </group>
);

const LabCorridor: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#f2f6fa" floor="#aab8c8" trim="#5a7a9a" /><Ceil />
    {[-10, -3, 4, 11].map((x) => <group key={x}><Box p={[x, 2.6, -8.5]} s={[2.4, 4.4, 0.2]} c="#dce8f4" /><Box p={[x, 3.8, -8.38]} s={[1.2, 1.2, 0.05]} c="#bfe0f5" e="#bfe0f5" ei={0.4} /></group>)}
    <Box p={[0, 5.9, -8.6]} s={[24, 0.3, 0.2]} c="#3a7ab8" />{[-12, -4, 4, 12].map((x) => <Box key={x} p={[x, 6.6, -5]} s={[2.4, 0.1, 0.5]} c="#fff" e="#fff" ei={0.8} />)}
    <Bench x={-6} z={-5.2} w={3} /><Box p={[9, 1.3, -5.6]} s={[1.6, 2.6, 1.2]} c="#8ab0c8" /><Cyl p={[7, 0.8, -5.2]} rt={0.4} h={1.6} c="#2a8a6a" />
    <Crowd frame={frame} guests={[G(-6, -3.8, 0.2, "#f4f0e4"), { x: 0, z: -3.2, dir: 1, speed: 0.008, s: 0.8, shirt: "#e8a8b8" }]} />
  </group>
);

const HeatLab: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#f6f8fa" floor="#c8d0d8" trim="#7a8aa0" /><Ceil />
    <Box p={[-5, 0.75, -5.2]} s={[5, 1.5, 2]} c="#e8ecf0" /><Box p={[-5, 1.55, -5.2]} s={[5.2, 0.12, 2.2]} c="#8a9aa8" />
    <Box p={[-6.6, 2.4, -5.2]} s={[1.6, 1.2, 0.2]} c="#2a3a4a" e="#4ae0a0" ei={0.6} rot={[-0.2, 0, 0]} /><Box p={[-3.6, 1.8, -5]} s={[1.2, 0.4, 0.8]} c="#e24a2a" e="#ff6a3a" ei={0.5} />
    <Box p={[6, 0.6, -5.6]} s={[3.6, 1.2, 1.6]} c="#dce4ec" /><Box p={[6, 1.5, -6.2]} s={[3.6, 1.0, 0.3]} c="#c8d4e0" />
    <Box p={[12, 3, -8.5]} s={[3, 3, 0.2]} c="#dfeaf4" /><Cyl p={[-12, 2, -6]} rt={0.14} h={4} c="#8a8a90" /><Box p={[-12, 4.1, -6]} s={[1.6, 0.8, 1]} c="#1a1a2a" />
    {[-12, -2, 8].map((x) => <Box key={x} p={[x, 4.6, -8.5]} s={[3.4, 1.0, 0.1]} c="#3a7ab8" />)}
  </group>
);

const HospitalGarden: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#8ac88a" />{sunnySky(frame)}{farHills("#9acca0", "#b8dcb8")}
    <Box p={[0, 4, -12]} s={[22, 8, 3]} c="#f4f4f0" />{Array.from({ length: 12 }).map((_, i) => <Box key={i} p={[-9 + (i % 6) * 3.6, 2.6 + Math.floor(i / 6) * 3, -10.4]} s={[1.6, 1.6, 0.1]} c="#bfe0f5" />)}
    <Box p={[0, 8.4, -11]} s={[3, 1.6, 0.4]} c="#e24a5a" /><Box p={[0, 8.4, -10.7]} s={[1.8, 0.4, 0.2]} c="#fff" />
    <Box p={[0, 0.04, -4]} s={[26, 0.06, 2.4]} c="#d8cfc0" /><Bench x={-8} z={-5.6} w={3} /><FlowerBed x={7} z={-6} w={3} seed={9} /><FlowerBed x={-13} z={-5} w={3} seed={3} />
    <Tree x={-15} z={-8} s={1.5} /><Tree x={15} z={-8} s={1.6} /><Lamp x={11} z={-4} glow={0.1} />
    <Crowd frame={frame} guests={[G(-8, -4.4, Math.PI, "#f4d890"), { x: 12, z: -3.2, dir: -1, speed: 0.007, s: 0.8, shirt: "#9ab8d8" }]} />
  </group>
);

const RiverbankDusk: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#6a9a6a" />{sunnySky(frame)}{farHills("#a87a8a", "#c8909a")}
    <Cloud x={-10} y={12} z={-36} s={2} frame={frame} c="#ffd8c0" /><Cloud x={12} y={14} z={-38} s={2.2} frame={frame} c="#ffd8c0" />
    <Box p={[0, 0.05, -14]} s={[60, 0.1, 10]} c="#e8a890" e="#ffb890" ei={0.4} /><Box p={[0, 0.05, -8.4]} s={[60, 0.08, 1.4]} c="#8a8a90" />
    <Box p={[0, 3.4, -18]} s={[26, 0.4, 0.6]} c="#5a5a6a" />{[-12, -4, 4, 12].map((x) => <Box key={x} p={[x, 1.6, -18]} s={[0.5, 3.2, 0.6]} c="#5a5a6a" />)}
    <Box p={[0, 0.04, -4.2]} s={[34, 0.06, 2.2]} c="#d8c8b0" /><Lamp x={-6} z={-5.6} glow={0.6} /><Lamp x={7} z={-5.6} glow={0.6} /><Bicycle x={12} z={-5} ry={Math.PI / 2} c="#d8503a" />
    <Crowd frame={frame} guests={[{ x: -14, z: -3, dir: 1, speed: 0.007, s: 0.8, shirt: "#9ab8d8" }]} />
  </group>
);

const ReceptionDesk: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#f8f2e8" floor="#d0c0a8" trim="#a87a4a" /><Ceil />
    <Box p={[0, 0.6, -5.4]} s={[12, 1.2, 1.6]} c="#c8a070" /><Box p={[0, 1.25, -5.4]} s={[12.2, 0.12, 1.8]} c="#7a5a3a" />
    <Box p={[0, 4.4, -8.6]} s={[9, 3.4, 0.2]} c="#2a3a58" /><Box p={[0, 4.4, -8.45]} s={[8.4, 2.9, 0.05]} c="#f4f8ff" />
    {[-3, 0, 3].map((x, i) => <Box key={x} p={[x, 3.4, -8.4]} s={[1.6, 0.5 + i * 0.5, 0.05]} c={["#8a9aa8", "#f4a86a", "#e24a5a"][i]} />)}
    <Box p={[-11, 1.4, -6.6]} s={[2, 2.8, 1]} c="#8ab0c8" /><Cyl p={[11, 0.8, -6]} rt={0.5} h={1.6} c="#3a8a5a" /><Sph p={[11, 2.2, -6]} r={0.9} c="#5acf7a" />
    <Crowd frame={frame} guests={[G(-4, -6.4, 0, "#fff"), G(8, -3.6, Math.PI, "#e8a8b8")]} />
  </group>
);

const PharmacyFront: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#b8b4a8" />{sunnySky(frame)}{farHills("#8ab08a", "#a8cca0")}
    <Skyline z={-24} n={9} seed={12} c="#b0b8c8" lit={0} h0={5} />
    <Box p={[0, 3, -8]} s={[14, 6, 2.4]} c="#f4f8f4" /><Box p={[0, 5.4, -6.6]} s={[14.4, 1.2, 0.5]} c="#2aaa6a" /><Box p={[0, 5.4, -6.3]} s={[4, 0.6, 0.1]} c="#fff" />
    <Box p={[-3, 2, -6.8]} s={[3.2, 3.4, 0.1]} c="#bfe0f5" e="#bfe0f5" ei={0.3} /><Box p={[3, 2, -6.8]} s={[3.2, 3.4, 0.1]} c="#bfe0f5" e="#bfe0f5" ei={0.3} />
    <Box p={[9, 1.4, -6.4]} s={[2.4, 2.8, 0.4]} c="#e24a5a" /><Box p={[9, 1.9, -6.15]} s={[1.6, 0.8, 0.05]} c="#fff" />
    <Bicycle x={-11} z={-5} ry={Math.PI / 2} c="#2a6ab0" /><Tree x={-15} z={-9} s={1.4} /><Bin x={12} z={-4} /><Vending x={14} z={-7} c="#e8a83a" />
    <Crowd frame={frame} guests={[G(0, -4.6, Math.PI, "#9ab8d8"), { x: -8, z: -3.4, dir: 1, speed: 0.008, s: 0.8, shirt: "#e8a8b8" }]} />
  </group>
);

const TwinLightsStreet: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#4a4a5a" />{sunnySky(frame)}
    <Stars n={50} frame={frame} y0={8} z={-34} /><Skyline z={-22} n={14} seed={7} c="#3a3a5a" lit={0.7} h0={6} />
    {[-14, -7, 0, 7, 14].map((x) => <group key={x}><Cyl p={[x, 2.4, -6]} rt={0.08} h={4.8} c="#5a5a6a" /><Sph p={[x, 5, -6]} r={0.5} c="#ffe8a8" e="#ffe8a8" ei={1.4} /></group>)}
    <Box p={[0, 0.04, -3.6]} s={[34, 0.06, 2.4]} c="#6a6a7a" />{Array.from({ length: 12 }).map((_, i) => <Box key={i} p={[-15 + i * 2.7, 0.07, -8]} s={[1.4, 0.05, 0.18]} c="#f4f0c8" />)}
    <Box p={[-10, 1.2, -9]} s={[4, 2.4, 1.6]} c="#2a3a58" /><Box p={[10, 1.0, -9]} s={[3.6, 2, 1.6]} c="#58422a" />
  </group>
);

const RainyBusStop: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#5a6270" />{sunnySky(frame)}
    <Box p={[0, 3.2, -5]} s={[8, 0.2, 3]} c="#6a7a8a" />{[-3.8, 3.8].map((x) => <Cyl key={x} p={[x, 1.6, -4]} rt={0.1} h={3.2} c="#8a8a90" />)}<Bench x={0} z={-5} w={4.4} />
    <Box p={[0, 2.2, -6.4]} s={[7.6, 2.4, 0.08]} c="#bfd8e8" e="#bfd8e8" ei={0.2} /><Box p={[7, 2.2, -5]} s={[0.3, 4.4, 0.3]} c="#3a8ad8" /><Box p={[7, 4.6, -5]} s={[1.4, 0.8, 0.2]} c="#ffe04a" />
    {Array.from({ length: 40 }).map((_, i) => <Box key={i} p={[-16 + rnd(i) * 32, ((frame * 0.5 + rnd(i + 4) * 14) % 14) + 0.5, -2 - rnd(i + 8) * 5]} s={[0.04, 0.9, 0.04]} c="#dfe8f4" />)}
    <Lamp x={-8} z={-6} glow={0.7} /><Skyline z={-22} n={10} seed={5} c="#6a7a8a" lit={0.3} h0={5} /><Bin x={11} z={-4} />
  </group>
);

const NightKitchen: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#f2e6d0" floor="#b8a080" trim="#7a5a3a" /><Ceil />
    <Box p={[0, 0.9, -5.4]} s={[16, 1.8, 2.2]} c="#e8e0d4" /><Box p={[0, 1.85, -5.4]} s={[16.2, 0.12, 2.4]} c="#6a5a4a" />
    <Cyl p={[-4, 2.3, -5.4]} rt={0.7} h={0.9} c="#c8c8d0" /><Steam x={-4} y={3} z={-5.4} frame={frame} n={4} /><Box p={[3, 2.1, -5.4]} s={[1.4, 0.4, 0.9]} c="#d8b080" />
    {[-12, 0, 11].map((x) => <Box key={x} p={[x, 5.6, -8.4]} s={[4, 1.8, 0.8]} c="#a8825a" />)}<Pend x={2} z={-4} c="#ffd890" />
    <Box p={[-12, 1.4, -6.4]} s={[2.4, 2.8, 1.8]} c="#dcdcdc" /><Box p={[11, 3.6, -8.6]} s={[2.4, 2.4, 0.1]} c="#2a3a58" e="#ffe8a8" ei={0.3} />
  </group>
);

const ConbiniNight: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#3a3a4a" />{sunnySky(frame)}<Stars n={40} frame={frame} y0={9} z={-34} />
    <Box p={[0, 3, -8]} s={[18, 6, 2.4]} c="#f4f8f4" /><Box p={[0, 5.5, -6.7]} s={[18.4, 1.0, 0.4]} c="#2a8a5a" e="#4ae08a" ei={0.6} /><Box p={[0, 5.5, -6.45]} s={[18.4, 0.3, 0.1]} c="#e24a5a" e="#ff6a6a" ei={0.6} />
    <Box p={[0, 2.2, -6.7]} s={[15, 3.6, 0.08]} c="#fff8e0" e="#fff0c0" ei={0.9} />{[-5, 0, 5].map((x) => <Box key={x} p={[x, 1.6, -6.6]} s={[3, 2, 0.08]} c="#8aa8c8" />)}
    <Vending x={12} z={-6} c="#4a8ad8" /><Bin x={-11} z={-4.6} /><Bicycle x={-13} z={-5} ry={Math.PI / 2} c="#e8a83a" />
  </group>
);

const BedsideRoom: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#e8e4f0" floor="#a8947a" trim="#7a6a9a" /><Ceil />
    <Box p={[-2, 0.6, -6]} s={[10, 1.2, 4]} c="#f4f0f8" /><Box p={[-2, 1.4, -6.6]} s={[9.4, 0.8, 2.8]} c="#a8b8e0" /><Box p={[-2, 2.4, -8.2]} s={[10, 2.4, 0.4]} c="#7a6a5a" />
    {[-5.4, 1.4].map((x) => <Box key={x} p={[x, 1.7, -5.2]} s={[2.2, 0.5, 1.2]} c="#fff" />)}
    <Box p={[7.6, 0.8, -6.4]} s={[1.8, 1.6, 1.6]} c="#a8825a" /><Cyl p={[7.6, 2.0, -6.4]} rt={0.4} h={0.8} c="#ffd890" e="#ffd890" ei={0.8} />
    <Win x={-11} y={4.6} z={-8.6} w={4} h={3} c="#3a4a8a" e={0.2} /><Stars n={14} frame={frame} y0={4} z={-8.4} />
  </group>
);

const PlatformEvening: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#8a8a90" />{sunnySky(frame)}{farHills("#a87a8a", "#c8909a")}
    <Box p={[0, 0.1, -6]} s={[34, 0.2, 5]} c="#b8b8c0" /><Box p={[0, 0.22, -3.8]} s={[34, 0.06, 0.3]} c="#f4d040" />
    <Box p={[0, 0.0, -10]} s={[34, 0.08, 0.2]} c="#5a5a62" /><Box p={[0, 0.0, -11.2]} s={[34, 0.08, 0.2]} c="#5a5a62" />
    <Box p={[0, 5, -9]} s={[14, 0.3, 4]} c="#6a7a9a" />{[-6, 6].map((x) => <Cyl key={x} p={[x, 2.5, -6.4]} rt={0.15} h={5} c="#8a8a90" />)}
    <Box p={[10, 3, -7.2]} s={[2.6, 1.2, 0.2]} c="#2a8a5a" /><Bench x={-10} z={-6} w={3} /><Lamp x={13} z={-5} glow={0.4} />
    <Crowd frame={frame} guests={[G(-10, -4.6, 0, "#9ab8d8"), { x: 5, z: -4.4, dir: -1, speed: 0.007, s: 0.8, shirt: "#e8a8b8" }]} />
  </group>
);

const LibraryLounge: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#efe2cc" floor="#a8845a" trim="#6a4a2a" /><Ceil />
    {[-11, -5, 1, 7, 13].map((x) => <group key={x}><Box p={[x, 3, -8.4]} s={[4.6, 5.6, 0.7]} c="#7a5a3a" />{[0, 1, 2, 3].map((r) => Array.from({ length: 6 }).map((_, k) => <Box key={r * 6 + k} p={[x - 1.8 + k * 0.7, 1.2 + r * 1.3, -8]} s={[0.5, 1, 0.3]} c={["#e24a5a", "#3a7ab8", "#f4d040", "#5a9a6a", "#8a5aa8"][(r + k) % 5]} />))}</group>)}
    <Box p={[0, 1.0, -4.8]} s={[5, 0.2, 2.4]} c="#c8a070" />{[-1.6, 1.6].map((x) => <Cyl key={x} p={[x, 0.5, -4.8]} rt={0.1} h={1} c="#6a4a2a" />)}<Pend x={0} z={-4.6} c="#ffd890" />
    <Box p={[-9, 0.7, -4.6]} s={[2.6, 1.4, 1.6]} c="#8a5a6a" /><Box p={[10, 0.7, -4.6]} s={[2.6, 1.4, 1.6]} c="#5a7a8a" />
  </group>
);

const ShrineStairs: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#8a9a7a" />{sunnySky(frame)}{farHills("#6a9a7a", "#88b898")}
    {[0, 1, 2, 3, 4, 5].map((k) => <Box key={k} p={[0, 0.2 + k * 0.4, -3 - k * 1.1]} s={[9, 0.4, 1.2]} c="#c8c0b0" />)}
    <Box p={[0, 4.6, -11]} s={[9, 0.5, 0.8]} c="#d8402a" /><Box p={[0, 5.4, -11]} s={[10.6, 0.4, 1]} c="#2a2a2a" />{[-3.6, 3.6].map((x) => <Cyl key={x} p={[x, 2.2, -11]} rt={0.34} h={4.4} c="#d8402a" />)}
    {[-7, 7].map((x) => <group key={x}><Box p={[x, 0.9, -5]} s={[0.8, 1.8, 0.8]} c="#a8a8a0" /><Box p={[x, 2.0, -5]} s={[1.2, 0.5, 1.2]} c="#a8a8a0" /></group>)}
    <Tree x={-12} z={-8} s={1.8} /><Tree x={13} z={-9} s={2} /><Tree x={-16} z={-4} s={1.5} /><Lantern x={-9} y={2.4} z={-6} c="#ffb04a" s={0.8} /><Lantern x={9} y={2.4} z={-6} c="#ffb04a" s={0.8} />
  </group>
);

const TeaHouse: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#ecdcbc" floor="#b8905a" trim="#6a4a2a" /><Ceil />
    <Box p={[0, 0.8, -5.2]} s={[10, 0.2, 2.4]} c="#7a5a3a" />{[-4.2, 4.2].map((x) => <Cyl key={x} p={[x, 0.4, -5.2]} rt={0.14} h={0.8} c="#5a3a2a" />)}
    {[-2.4, 0, 2.4].map((x) => <group key={x}><Cyl p={[x, 1.0, -5.2]} rt={0.4} h={0.3} c="#f4f0e4" /><Steam x={x} y={1.3} z={-5.2} frame={frame} /></group>)}
    <Box p={[0, 4.6, -8.5]} s={[3, 4.4, 0.1]} c="#d8402a" /><Box p={[-9, 3, -8.5]} s={[3.6, 5.4, 0.1]} c="#e8d8a8" /><Box p={[9, 3, -8.5]} s={[3.6, 5.4, 0.1]} c="#e8d8a8" />
    {[-12, 12].map((x) => <Lantern key={x} x={x} y={3.8} z={-6} c="#ffb04a" s={1} />)}<Crowd frame={frame} guests={[G(-8, -3.8, 0.3, "#a8c8a0")]} />
  </group>
);

const BalconyEvening: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#8a7a6a" />{sunnySky(frame)}<Skyline z={-24} n={14} seed={19} c="#7a6a8a" lit={0.3} h0={6} />
    <Cloud x={-10} y={13} z={-38} s={2.2} frame={frame} c="#ffd8c0" /><Cloud x={10} y={11} z={-36} s={2} frame={frame} c="#ffd8c0" />
    <Box p={[0, 0.1, -5]} s={[30, 0.2, 5]} c="#b8a890" /><Box p={[0, 1.2, -7.4]} s={[30, 0.12, 0.2]} c="#4a4a52" />{Array.from({ length: 16 }).map((_, i) => <Box key={i} p={[-14 + i * 1.9, 0.6, -7.4]} s={[0.08, 1.2, 0.08]} c="#4a4a52" />)}
    <Box p={[-9, 0.5, -5.6]} s={[2.4, 1, 1.2]} c="#c87a5a" />{[-9.8, -9, -8.2].map((x) => <Sph key={x} p={[x, 1.3, -5.6]} r={0.4} c="#5acf7a" />)}<Box p={[10, 0.5, -5]} s={[2.4, 1.0, 1.2]} c="#8a6a4a" /><Cyl p={[10, 1.2, -5]} rt={0.3} h={0.4} c="#f4f0e4" /><Steam x={10} y={1.6} z={-5} frame={frame} />
    <Lantern x={-4} y={4.6} z={-6} c="#ffb04a" s={0.9} /><Lantern x={4} y={4.6} z={-6} c="#ffb04a" s={0.9} />
  </group>
);

export const P12_PLACES = ["sofa_evening", "dental_waiting", "lab_corridor", "heat_lab", "hospital_garden", "riverbank_dusk", "reception_desk", "pharmacy_front", "twin_lights_street", "rainy_bus_stop", "night_kitchen", "conbini_night", "bedside_room", "platform_evening", "library_lounge", "shrine_stairs", "tea_house", "balcony_evening"] as const;
export type P12Place = (typeof P12_PLACES)[number];

type Look = { bg: string; fog: string; amb: number; ambColor: string; dir: number; dirColor: string; dirPos: V3 };
const NIGHT = (bg: string, amb = 0.95): Look => ({ bg, fog: bg, amb, ambColor: "#b0b8ff", dir: 1.1, dirColor: "#dfe4ff", dirPos: [0, 8, 12] });
const INDOOR = (bg: string, ambColor: string, dirColor: string): Look => ({ bg, fog: bg, amb: 1.0, ambColor, dir: 1.0, dirColor, dirPos: [0, 7, 11] });
const DUSK = (bg: string, fog: string): Look => ({ bg, fog, amb: 0.95, ambColor: "#ffd9c0", dir: 1.2, dirColor: "#ffb888", dirPos: [8, 7, 10] });
const DAY = (bg: string, fog: string): Look => ({ bg, fog, amb: 1.0, ambColor: "#ffffff", dir: 1.4, dirColor: "#fff6e0", dirPos: [-6, 12, 10] });
export const P12_LOOK: Record<P12Place, Look> = {
  sofa_evening: INDOOR("#f4e8d8", "#fff0d8", "#ffe0b8"),
  dental_waiting: INDOOR("#eaf4f4", "#ffffff", "#f4ffff"),
  lab_corridor: INDOOR("#f2f6fa", "#f4f8ff", "#ffffff"),
  heat_lab: INDOOR("#f6f8fa", "#f4f8ff", "#ffffff"),
  hospital_garden: DAY("#a8d8fa", "#d0eafa"),
  riverbank_dusk: DUSK("#ffb890", "#ffc8a8"),
  reception_desk: INDOOR("#f8f2e8", "#fff8ec", "#fff8ec"),
  pharmacy_front: DAY("#a8d8fa", "#d0eafa"),
  twin_lights_street: NIGHT("#14143a"),
  rainy_bus_stop: NIGHT("#4a5668", 1.1),
  night_kitchen: INDOOR("#f2e6d0", "#ffe8c0", "#ffe0b8"),
  conbini_night: NIGHT("#0e0e2a"),
  bedside_room: INDOOR("#e8e4f0", "#c8c8ff", "#e8e0ff"),
  platform_evening: DUSK("#ffb890", "#ffc8a8"),
  library_lounge: INDOOR("#efe2cc", "#fff0d8", "#ffe8c8"),
  shrine_stairs: DAY("#a8d8fa", "#d0eafa"),
  tea_house: INDOOR("#ecdcbc", "#fff0d0", "#ffe8c0"),
  balcony_evening: DUSK("#ffc0a0", "#ffd0b0"),
};
export const Backdrop12: React.FC<{ place: P12Place; frame: number }> = ({ place, frame }) => {
  switch (place) {
    case "sofa_evening": return <SofaEvening frame={frame} />;
    case "dental_waiting": return <DentalWaiting frame={frame} />;
    case "lab_corridor": return <LabCorridor frame={frame} />;
    case "heat_lab": return <HeatLab frame={frame} />;
    case "hospital_garden": return <HospitalGarden frame={frame} />;
    case "riverbank_dusk": return <RiverbankDusk frame={frame} />;
    case "reception_desk": return <ReceptionDesk frame={frame} />;
    case "pharmacy_front": return <PharmacyFront frame={frame} />;
    case "twin_lights_street": return <TwinLightsStreet frame={frame} />;
    case "rainy_bus_stop": return <RainyBusStop frame={frame} />;
    case "night_kitchen": return <NightKitchen frame={frame} />;
    case "conbini_night": return <ConbiniNight frame={frame} />;
    case "bedside_room": return <BedsideRoom frame={frame} />;
    case "platform_evening": return <PlatformEvening frame={frame} />;
    case "library_lounge": return <LibraryLounge frame={frame} />;
    case "shrine_stairs": return <ShrineStairs frame={frame} />;
    case "tea_house": return <TeaHouse frame={frame} />;
    case "balcony_evening": return <BalconyEvening frame={frame} />;
  }
};
