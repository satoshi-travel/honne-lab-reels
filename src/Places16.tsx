// 20261220_001「嫌なことがあった日のハグ」用の場所セット(18か所・すべて新しい場所)。
import React from "react";
import { Box, Cyl, Sph, Cone, Ground, Tree, Bench, Lamp, Cloud, Crowd, sunnySky, farHills } from "./Places2";
import { Stars, Lantern, Skyline } from "./Places3";
import { Room, Win, Pend, Ceil, Steam } from "./Places7";

type V3 = [number, number, number];
const G = (x: number, z: number, ry: number, shirt: string, s = 0.85) => ({ x, z, ry, s, shirt });

const BusShelterDrizzle: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#6a7078" /><Box p={[0, 6, -30]} s={[100, 40, 0.5]} c="#8a94a0" /><Cloud x={-8} y={13} z={-26} s={2.6} frame={frame} c="#b8c0c8" /><Cloud x={9} y={12} z={-26} s={2.2} frame={frame} c="#aab2bc" />
    <Box p={[0, 0.05, -5]} s={[30, 0.1, 3]} c="#5a6068" />
    <Box p={[0, 3.6, -6.4]} s={[8, 0.25, 3.2]} c="#2a5a8a" />{[-3.8, 3.8].map((x) => <Cyl key={x} p={[x, 1.8, -5]} rt={0.08} h={3.6} c="#6a7078" />)}
    <Box p={[0, 2, -7.9]} s={[7.6, 3.2, 0.1]} c="#cfe0ee" e="#cfe0ee" ei={0.2} /><Bench x={0} z={-6.6} w={4} />
    <Box p={[7, 3, -6]} s={[0.12, 5.6, 0.12]} c="#8a9098" /><Box p={[7, 5.5, -6]} s={[1.6, 1.0, 0.1]} c="#2a5a8a" />
    {[-6, -3, 2, 5].map((x) => <Cyl key={x} p={[x, 6 + (x % 3), -4]} rt={0.01} h={1.4} c="#bcd4ec" />)}
    <Crowd frame={frame} guests={[G(-10, -3.6, 0.3, "#7a8aa8")]} />
  </group>
);
const OfficeCopyRoom: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#eceef0" floor="#9aa0a8" trim="#6a7078" /><Ceil />
    <Box p={[-3, 1.6, -7.6]} s={[3.2, 3.2, 1.8]} c="#d8dce0" /><Box p={[-3, 3.4, -7.6]} s={[3.2, 0.3, 1.9]} c="#8a9098" /><Box p={[-3, 3.65, -7.2]} s={[2.6, 0.06, 1.2]} c="#fff" />
    <Box p={[-1.8, 2.4, -6.65]} s={[0.7, 0.3, 0.05]} c="#2a2a32" e="#6aff9a" ei={0.5} />
    <Box p={[4.5, 2.6, -8.7]} s={[5, 3.4, 0.1]} c="#f8f8f8" />{[0, 1, 2].map((i) => <Box key={i} p={[3.2 + i * 1.3, 2.6, -8.62]} s={[1, 1.2, 0.04]} c={["#f4d040", "#e8828a", "#7ac0e8"][i]} />)}
    <Box p={[9, 1.2, -7.5]} s={[2, 2.4, 2]} c="#b8bec6" /><Box p={[9, 2.6, -7.5]} s={[1.6, 0.5, 1.6]} c="#5a9a6a" />
    <Box p={[-9, 1.0, -7.4]} s={[2.2, 2, 2]} c="#c8a070" /><Cyl p={[-9, 2.3, -7.4]} rt={0.5} h={0.8} c="#2a8a5a" />
  </group>
);
const PhoneBoothNight: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#3a3a44" /><Box p={[0, 6, -30]} s={[100, 40, 0.5]} c="#14183a" /><Stars n={22} frame={frame} y0={10} z={-28} /><Skyline z={-22} n={10} seed={5} c="#222844" lit={0.9} h0={4} />
    <Box p={[0, 2.3, -6.4]} s={[3, 4.6, 3]} c="#e8f4f0" e="#e8f4f0" ei={0.15} /><Box p={[0, 2.3, -6.4]} s={[2.6, 4.2, 2.6]} c="#2a3a4a" />
    <Box p={[0, 3.0, -4.88]} s={[2.4, 3.2, 0.05]} c="#bfe0f5" e="#bfe0f5" ei={0.5} /><Box p={[0, 4.8, -4.8]} s={[3, 0.5, 0.2]} c="#e24a5a" e="#ff6a7a" ei={0.7} />
    <Box p={[0, 1.4, -6.6]} s={[1.0, 0.7, 0.5]} c="#4a8a5a" /><Sph p={[0, 1.9, -6.5]} r={0.2} c="#f4e8c0" />
    <Lamp x={-8} z={-5} glow={0.6} /><Lamp x={8} z={-5} glow={0.6} /><Cyl p={[10, 1.4, -8]} rt={0.7} h={2.8} c="#4a4a58" />
  </group>
);
const StationeryCalendarShop: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#fff4e0" floor="#c8a878" trim="#8a5a3a" /><Ceil />
    {[-7, 0, 7].map((x, i) => <group key={x}><Box p={[x, 3, -8.6]} s={[4.6, 4.2, 0.1]} c="#fff" />{[0, 1, 2, 3, 4].map((r) => [0, 1, 2, 3, 4, 5].map((k) => <Box key={r * 6 + k} p={[x - 1.8 + k * 0.7, 4.5 - r * 0.6, -8.52]} s={[0.5, 0.4, 0.03]} c={(r + k + i) % 5 === 0 ? "#e8628a" : "#e8ecf0"} />))}<Box p={[x, 5.3, -8.5]} s={[4.6, 0.4, 0.1]} c={["#e8628a", "#5ab0e8", "#f4c040"][i]} /></group>)}
    <Box p={[0, 1.0, -5.6]} s={[10, 0.3, 2]} c="#a87a4a" /><Box p={[0, 0.5, -5.6]} s={[9.6, 1, 1.6]} c="#6a4a2a" />{[-3, -1, 1, 3].map((x, i) => <Cyl key={x} p={[x, 1.45, -5.6]} rt={0.2} h={0.6} c={["#e8628a", "#5ab0e8", "#f4c040", "#7ac08a"][i]} />)}
    <Pend x={-4} z={-4.8} c="#ffd890" /><Pend x={4} z={-4.8} c="#ffd890" />
  </group>
);
const MeetingRoomGlass: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#dfe6ee" floor="#7a828c" trim="#4a5260" /><Ceil />
    <Box p={[0, 4, -8.7]} s={[16, 6, 0.1]} c="#bfdcf0" e="#bfdcf0" ei={0.3} />{[-6, -2, 2, 6].map((x) => <Box key={x} p={[x, 4, -8.6]} s={[0.12, 6, 0.12]} c="#5a6270" />)}
    <Skyline z={-14} n={9} seed={2} c="#9aa8bc" lit={0} h0={5} />
    <Box p={[0, 1.2, -5.6]} s={[11, 0.25, 3]} c="#8a5a3a" />{[-4, -1.3, 1.3, 4].map((x) => <Cyl key={x} p={[x, 0.6, -5.6]} rt={0.12} h={1.2} c="#5a3a22" />)}
    <Box p={[0, 1.4, -5.6]} s={[1.8, 0.04, 1.2]} c="#f8f8f8" /><Box p={[3.4, 1.38, -5.4]} s={[1, 0.04, 0.7]} c="#f8f8f8" /><Cyl p={[-3.6, 1.45, -5.7]} rt={0.2} h={0.4} c="#e8e8f0" />
    <Box p={[-10, 4, -8.2]} s={[3.6, 2.4, 0.15]} c="#2a2a32" e="#7aa0ff" ei={0.3} />
  </group>
);
const ElevatorHall: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#d8d4cc" floor="#a8a49c" trim="#6a6660" /><Ceil />
    <Box p={[0, 3.2, -8.6]} s={[5, 6, 0.1]} c="#c0c4cc" /><Box p={[-1.25, 3.2, -8.5]} s={[2.4, 5.8, 0.05]} c="#d4d8e0" /><Box p={[1.25, 3.2, -8.5]} s={[2.4, 5.8, 0.05]} c="#cdd1d9" />
    <Box p={[0, 6.6, -8.5]} s={[2.4, 0.5, 0.1]} c="#2a2a2a" e="#ff7a2a" ei={0.8} /><Box p={[3.4, 3, -8.5]} s={[0.4, 0.8, 0.08]} c="#8a8e96" /><Sph p={[3.4, 3.2, -8.45]} r={0.1} c="#ffd040" e="#ffd040" ei={1.2} />
    <Box p={[-8, 3.4, -8.5]} s={[3, 2.2, 0.1]} c="#f8f8f8" /><Box p={[-8, 3.4, -8.42]} s={[2.6, 1.8, 0.05]} c="#bcd0e0" /><Box p={[9, 1.0, -7.8]} s={[1.6, 2, 1.2]} c="#6a8a6a" /><Sph p={[9, 2.5, -7.8]} r={0.7} c="#4a9a5a" />
  </group>
);
const GenkanDoorway: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#f4ece0" floor="#a8845a" trim="#7a5a3a" /><Ceil xs={[-4, 4]} />
    <Box p={[0, 3.2, -8.6]} s={[4, 6, 0.2]} c="#7a5a3a" /><Sph p={[1.4, 3, -8.4]} r={0.15} c="#e8c050" /><Box p={[0, 5.4, -8.45]} s={[1.6, 0.8, 0.05]} c="#f4e8c0" e="#f4e8c0" ei={0.4} />
    <Box p={[-6, 0.6, -7]} s={[4, 1.2, 1.4]} c="#c8a070" />{[-7, -5.6, -4.6].map((x, i) => <Box key={x} p={[x, 1.4, -7]} s={[0.8, 0.3, 0.4]} c={["#2a2a2a", "#e8628a", "#5a7ab8"][i]} />)}
    <Box p={[7, 3.4, -8.45]} s={[2.4, 3.6, 0.1]} c="#e8d8c0" /><Cyl p={[7, 1.0, -7.8]} rt={0.5} h={2} c="#5a8a6a" /><Cyl p={[7, 2.3, -7.8]} rt={0.5} h={0.6} c="#4a9a5a" />
    <Pend x={0} z={-5.4} c="#ffd890" />
  </group>
);
const LivingRoomSofa: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#f4e4d0" floor="#b08a60" trim="#8a6a4a" /><Ceil xs={[-6, 0, 6]} />
    <Box p={[0, 0.7, -7]} s={[8, 1.4, 2.2]} c="#b86a5a" /><Box p={[0, 1.8, -7.8]} s={[8, 1.8, 0.7]} c="#a85a4a" />{[-3.6, 3.6].map((x) => <Box key={x} p={[x, 1.2, -7]} s={[0.7, 1.8, 2.2]} c="#a85a4a" />)}
    <Box p={[-1.6, 1.6, -7]} s={[1.2, 1.0, 0.5]} c="#f4d890" /><Box p={[1.6, 1.6, -7]} s={[1.2, 1.0, 0.5]} c="#9ac0d8" />
    <Box p={[-9, 3.8, -8.5]} s={[3, 2.2, 0.1]} c="#f8f0e0" /><Box p={[-9, 3.8, -8.42]} s={[2.5, 1.7, 0.05]} c="#e8a878" /><Box p={[9, 3.4, -8.5]} s={[3.4, 2.4, 0.1]} c="#2a2a32" e="#4a6aaa" ei={0.2} />
    <Cyl p={[7, 0.8, -6.4]} rt={0.06} h={1.6} c="#5a3a22" /><Sph p={[7, 2.0, -6.4]} r={0.5} c="#fff2c2" e="#ffd37a" ei={1.4} /><Box p={[0, 0.03, -5]} s={[7, 0.05, 2.4]} c="#d8bca0" />
  </group>
);
const BedroomMorningLight: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#f0ecf4" floor="#c8b498" trim="#9a8a7a" /><Ceil xs={[-4, 4]} />
    <Win x={-2} y={4.4} z={-8.7} w={4.4} h={3.4} c="#fff4c8" e={0.9} fr="#8a7a6a" /><Box p={[-2, 4.4, -8.4]} s={[1.8, 3.6, 0.05]} c="#e8c8d8" />
    <Box p={[5, 0.8, -7]} s={[6, 1.0, 3.4]} c="#f8f4f0" /><Box p={[5, 1.5, -8.5]} s={[6, 1.6, 0.4]} c="#a8886a" /><Box p={[3.2, 1.45, -6.8]} s={[1.5, 0.3, 1]} c="#fff" /><Box p={[6, 1.45, -6]} s={[3.6, 0.3, 1.8]} c="#9ac0d8" />
    <Box p={[-8.5, 1.0, -7.4]} s={[2, 2, 1.4]} c="#c8a070" /><Cyl p={[-8.5, 2.3, -7.4]} rt={0.3} h={0.6} c="#f4e8c0" /><Box p={[-2, 0.04, -4.4]} s={[4, 0.05, 2.6]} c="#fff8c0" e="#fff8c0" ei={0.3} />
  </group>
);
const BalconyNightRail: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#4a4a54" /><Box p={[0, 6, -34]} s={[110, 44, 0.5]} c="#101636" /><Stars n={30} frame={frame} y0={10} z={-32} /><Skyline z={-24} n={13} seed={9} c="#1c2244" lit={1.0} h0={5} />
    <Box p={[0, 1.7, -4.6]} s={[22, 0.12, 0.12]} c="#8a8e9c" />{Array.from({ length: 12 }).map((_, i) => <Box key={i} p={[-10.5 + i * 1.9, 0.9, -4.6]} s={[0.08, 1.8, 0.08]} c="#8a8e9c" />)}
    <Box p={[-8, 1.0, -6.4]} s={[2.2, 0.9, 1]} c="#6a4a3a" />{[-8.6, -7.4].map((x, i) => <Sph key={x} p={[x, 1.7, -6.4]} r={0.4} c={["#e8628a", "#f4c040"][i]} />)}
    <Cyl p={[7, 0.4, -6]} rt={0.7} h={0.8} c="#5a4a3a" /><Cyl p={[7, 1.0, -6]} rt={0.4} h={0.1} c="#2a2a32" /><Sph p={[7, 1.3, -6]} r={0.2} c="#fff2c2" e="#ffd37a" ei={1.6} />
    <Sph p={[10, 14, -30]} r={2} c="#fff8d8" e="#fff2b0" ei={1.2} />
  </group>
);
const RiversideFootbridge: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#2a3a4a" /><Box p={[0, 6, -34]} s={[110, 44, 0.5]} c="#1a2048" /><Stars n={26} frame={frame} y0={10} z={-32} /><Skyline z={-26} n={12} seed={4} c="#262c52" lit={0.9} h0={4} />
    <Box p={[0, 0.2, -12]} s={[60, 0.2, 10]} c="#2a5a7a" e="#2a5a7a" ei={0.15} />
    <Box p={[0, 1.0, -5.4]} s={[20, 0.3, 2.6]} c="#8a6a4a" />{[-9, 9].map((x) => <Cyl key={x} p={[x, 0.5, -5.4]} rt={0.2} h={1} c="#5a4a3a" />)}
    <Box p={[0, 1.9, -6.6]} s={[20, 0.1, 0.1]} c="#c8c8d0" />{Array.from({ length: 11 }).map((_, i) => <Box key={i} p={[-9 + i * 1.8, 1.45, -6.6]} s={[0.08, 0.9, 0.08]} c="#c8c8d0" />)}
    {[-7, 0, 7].map((x) => <Lamp key={x} x={x} z={-6.8} glow={0.6} h={3} />)}
  </group>
);
const BookstoreAisleNight: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#3a2a22" floor="#5a4030" trim="#2a1a12" /><Ceil xs={[-6, 0, 6]} />
    {[-9, -4.5, 0, 4.5, 9].map((x, i) => <group key={x}><Box p={[x, 3, -8.2]} s={[3.6, 5.6, 1]} c="#6a4a32" />{[0, 1, 2, 3].map((r) => <Box key={r} p={[x, 1.2 + r * 1.3, -7.65]} s={[3.2, 0.9, 0.2]} c={["#c8483a", "#3a6a9a", "#e0b040", "#5a8a5a", "#8a5aa8"][(i + r) % 5]} />)}</group>)}
    <Box p={[0, 0.7, -5.4]} s={[6, 1.4, 1.6]} c="#8a6a4a" />{[-2, -0.7, 0.7, 2].map((x, i) => <Box key={x} p={[x, 1.5, -5.4]} s={[0.9, 0.12, 0.7]} c={["#e8628a", "#5ab0e8", "#f4c040", "#7ac08a"][i]} />)}
    <Pend x={-3} z={-4.6} c="#ffc870" /><Pend x={3} z={-4.6} c="#ffc870" />
  </group>
);
const CoinLaundryWindow: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#e4f0f4" floor="#c0ccd4" trim="#5a8aa0" /><Ceil />
    {[-6, -2, 2, 6].map((x, i) => <group key={x}><Box p={[x, 1.7, -7.6]} s={[2.8, 3.4, 1.8]} c="#f4f6f8" /><Cyl p={[x, 1.9, -6.65]} rt={0.9} h={0.2} c="#3a4a5a" /><Cyl p={[x, 1.9, -6.5]} rt={0.7} h={0.1} c={["#9ac8f0", "#f0b0c8", "#f4e090", "#b0e0b8"][i]} e={["#9ac8f0", "#f0b0c8", "#f4e090", "#b0e0b8"][i]} ei={0.4} /></group>)}
    <Box p={[10, 0.6, -6.5]} s={[3, 1.2, 1.6]} c="#8ab0c8" /><Box p={[-10.5, 1.4, -7]} s={[2.2, 2.8, 1.4]} c="#e8c050" /><Box p={[0, 5.6, -8.5]} s={[8, 1, 0.1]} c="#5a8aa0" e="#7ab0d0" ei={0.5} />
    <Pend x={-4} z={-4.8} c="#e8f4ff" /><Pend x={4} z={-4.8} c="#e8f4ff" />
  </group>
);
const ConvenienceStoreNight: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#4a4a52" /><Box p={[0, 6, -34]} s={[110, 44, 0.5]} c="#12163a" /><Stars n={18} frame={frame} y0={11} z={-32} />
    <Box p={[0, 3.2, -8]} s={[16, 6.4, 3]} c="#f4f4f8" /><Box p={[0, 6.2, -6.4]} s={[16.4, 0.9, 0.4]} c="#2a8a4a" e="#4acb7a" ei={0.7} /><Box p={[0, 5.4, -6.4]} s={[16.4, 0.3, 0.4]} c="#e24a2a" />
    <Box p={[-1, 2.8, -6.45]} s={[11, 3.6, 0.1]} c="#fff6d0" e="#fff6d0" ei={0.9} />{[-4, -1.5, 1, 3.5].map((x, i) => <Box key={x} p={[x, 2.6, -6.35]} s={[1.8, 2.8, 0.05]} c={["#e8628a", "#5ab0e8", "#f4c040", "#7ac08a"][i]} />)}
    <Box p={[10, 1.4, -5.6]} s={[1.6, 2.8, 1.2]} c="#e24a5a" /><Lamp x={-11} z={-4.4} glow={0.6} />
  </group>
);
const UmbrellaShop: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#e8e0f0" floor="#a89888" trim="#6a5a8a" /><Ceil />
    {[-9, -6, -3, 0, 3, 6, 9].map((x, i) => <group key={x}><Cone p={[x, 3.4, -7.4]} r={1.3} h={0.8} c={["#e8628a", "#5ab0e8", "#f4c040", "#7ac08a", "#8a5aa8", "#e8803a", "#4a6ab8"][i]} /><Cyl p={[x, 1.6, -7.4]} rt={0.04} h={3.2} c="#5a4a3a" /></group>)}
    <Box p={[0, 5.4, -8.5]} s={[9, 1.1, 0.1]} c="#6a5a8a" e="#8a7aaa" ei={0.5} /><Box p={[11, 1.2, -6]} s={[1.6, 2.4, 1.6]} c="#c8b8a0" /><Cyl p={[-11.5, 0.7, -6]} rt={0.6} h={1.4} c="#7a8aa0" />
    <Pend x={-5} z={-4.8} c="#e8d0ff" /><Pend x={5} z={-4.8} c="#e8d0ff" />
  </group>
);
const TeaHouseGarden: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#8aa87a" />{sunnySky(frame)}{farHills("#6a9a7a", "#8ab88a")}
    <Box p={[0, 1.4, -8]} s={[9, 2.8, 3.4]} c="#d8c8a8" /><Box p={[0, 3.2, -8]} s={[10.4, 0.5, 4.4]} c="#7a4a32" /><Box p={[0, 4.0, -8]} s={[7.4, 1.0, 3.4]} c="#6a3a28" />
    <Box p={[0, 1.4, -6.28]} s={[6, 2.0, 0.05]} c="#fff6e0" e="#fff6e0" ei={0.3} /><Box p={[0, 0.5, -5.2]} s={[8, 0.3, 1.4]} c="#a88a62" />
    {[-5, 5].map((x) => <Tree key={x} x={x * 2} z={-8} s={1.6} c="#c8584a" />)}<Tree x={-4} z={-5} s={1.1} c="#e8a03a" />
    {[-6, -3, 3, 6].map((x) => <Cyl key={x} p={[x, 0.15, -4]} rt={0.5} h={0.3} c="#8a8a90" />)}<Cyl p={[8, 1.0, -5]} rt={0.6} h={1.2} c="#5a6a8a" /><Cone p={[8, 2.0, -5]} r={0.8} h={0.5} c="#f4e8c0" />
  </group>
);
const RamenCartNight: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#3a3a44" /><Box p={[0, 6, -32]} s={[100, 40, 0.5]} c="#14143a" /><Stars n={20} frame={frame} y0={10} z={-30} />
    <Box p={[0, 1.2, -6.4]} s={[6, 2.4, 2.4]} c="#7a3a2a" /><Box p={[0, 2.5, -6.4]} s={[5.4, 0.3, 2]} c="#c8a070" />{[-1.6, 0, 1.6].map((x) => <group key={x}><Cyl p={[x, 2.8, -6.4]} rt={0.5} h={0.4} c="#f8f8f8" /><Steam x={x} y={3.2} z={-6.4} frame={frame} /></group>)}
    <Box p={[0, 5.2, -6.4]} s={[7, 0.3, 3.2]} c="#c8283a" />{[-3.2, 3.2].map((x) => <Cyl key={x} p={[x, 3.2, -4.9]} rt={0.08} h={4.2} c="#5a3a22" />)}
    <Lantern x={-3.6} y={4.2} z={-4.9} c="#e24a2a" s={1} /><Lantern x={3.6} y={4.2} z={-4.9} c="#e24a2a" s={1} />{[-1.6, 0, 1.6].map((x) => <Cyl key={x} p={[x, 0.8, -4.8]} rt={0.3} h={0.1} c="#2a2a2a" />)}
    <Box p={[-10, 3, -10]} s={[5, 6, 2]} c="#2a2a46" /><Lamp x={10} z={-5} glow={0.6} />
  </group>
);
const SnowyLampStreet: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#e8eef6" /><Box p={[0, 6, -34]} s={[110, 44, 0.5]} c="#2a3258" /><Stars n={24} frame={frame} y0={10} z={-32} /><Skyline z={-24} n={11} seed={7} c="#3a4268" lit={0.8} h0={5} />
    {[-9, -3, 3, 9].map((x) => <Lamp key={x} x={x} z={-6.4} glow={0.8} h={4} />)}
    {Array.from({ length: 28 }).map((_, i) => { const u = (frame * 0.01 + i * 0.137) % 1; return <Sph key={i} p={[-13 + ((i * 7.3) % 26), 9 - u * 9, -9 + ((i * 3.1) % 6)]} r={0.1} c="#ffffff" e="#ffffff" ei={0.6} />; })}
    <Tree x={-12} z={-8} s={1.4} pine /><Tree x={12} z={-8} s={1.6} pine /><Box p={[0, 0.5, -9]} s={[30, 1, 1.4]} c="#d8e0ec" /><Bench x={6} z={-7.6} w={3} />
  </group>
);

export const P16_PLACES = ["bus_shelter_drizzle", "office_copy_room", "phone_booth_night", "stationery_calendar_shop", "meeting_room_glass", "office_lift_lobby", "genkan_doorway", "living_room_sofa", "bedroom_morning_light", "balcony_night_rail", "riverside_footbridge", "bookstore_aisle_night", "coin_laundry_window", "convenience_store_night", "umbrella_shop", "tea_house_garden", "ramen_cart_night", "snowy_lamp_street"] as const;
export type P16Place = (typeof P16_PLACES)[number];

type Look = { bg: string; fog: string; amb: number; ambColor: string; dir: number; dirColor: string; dirPos: V3 };
const NIGHT = (bg: string, amb = 0.95): Look => ({ bg, fog: bg, amb, ambColor: "#b0b8ff", dir: 1.1, dirColor: "#dfe4ff", dirPos: [0, 8, 12] });
const INDOOR = (bg: string, ambColor: string, dirColor: string): Look => ({ bg, fog: bg, amb: 1.0, ambColor, dir: 1.0, dirColor, dirPos: [0, 7, 11] });
const DAY = (bg: string, fog: string): Look => ({ bg, fog, amb: 1.0, ambColor: "#ffffff", dir: 1.4, dirColor: "#fff6e0", dirPos: [-6, 12, 10] });
export const P16_LOOK: Record<P16Place, Look> = {
  bus_shelter_drizzle: DAY("#8a94a0", "#b0b8c4"),
  office_copy_room: INDOOR("#eceef0", "#ffffff", "#ffffff"),
  phone_booth_night: NIGHT("#14183a"),
  stationery_calendar_shop: INDOOR("#fff4e0", "#fff8e8", "#ffffff"),
  meeting_room_glass: INDOOR("#dfe6ee", "#f4f8ff", "#ffffff"),
  office_lift_lobby: INDOOR("#d8d4cc", "#fff8ec", "#ffffff"),
  genkan_doorway: INDOOR("#f4ece0", "#fff0d0", "#ffe8c0"),
  living_room_sofa: INDOOR("#f4e4d0", "#fff0d0", "#ffe0b8"),
  bedroom_morning_light: INDOOR("#f0ecf4", "#fff8e8", "#fff4d0"),
  balcony_night_rail: NIGHT("#101636"),
  riverside_footbridge: NIGHT("#1a2048"),
  bookstore_aisle_night: INDOOR("#3a2a22", "#ffd8b0", "#ffd0a0"),
  coin_laundry_window: INDOOR("#e4f0f4", "#f4fcff", "#ffffff"),
  convenience_store_night: NIGHT("#12163a", 1.0),
  umbrella_shop: INDOOR("#e8e0f0", "#fff4ff", "#ffffff"),
  tea_house_garden: DAY("#a8d4f6", "#cfe6f7"),
  ramen_cart_night: NIGHT("#14143a"),
  snowy_lamp_street: NIGHT("#2a3258", 1.05),
};
export const Backdrop16: React.FC<{ place: P16Place; frame: number }> = ({ place, frame }) => {
  switch (place) {
    case "bus_shelter_drizzle": return <BusShelterDrizzle frame={frame} />;
    case "office_copy_room": return <OfficeCopyRoom frame={frame} />;
    case "phone_booth_night": return <PhoneBoothNight frame={frame} />;
    case "stationery_calendar_shop": return <StationeryCalendarShop frame={frame} />;
    case "meeting_room_glass": return <MeetingRoomGlass frame={frame} />;
    case "office_lift_lobby": return <ElevatorHall frame={frame} />;
    case "genkan_doorway": return <GenkanDoorway frame={frame} />;
    case "living_room_sofa": return <LivingRoomSofa frame={frame} />;
    case "bedroom_morning_light": return <BedroomMorningLight frame={frame} />;
    case "balcony_night_rail": return <BalconyNightRail frame={frame} />;
    case "riverside_footbridge": return <RiversideFootbridge frame={frame} />;
    case "bookstore_aisle_night": return <BookstoreAisleNight frame={frame} />;
    case "coin_laundry_window": return <CoinLaundryWindow frame={frame} />;
    case "convenience_store_night": return <ConvenienceStoreNight frame={frame} />;
    case "umbrella_shop": return <UmbrellaShop frame={frame} />;
    case "tea_house_garden": return <TeaHouseGarden frame={frame} />;
    case "ramen_cart_night": return <RamenCartNight frame={frame} />;
    case "snowy_lamp_street": return <SnowyLampStreet frame={frame} />;
  }
};
