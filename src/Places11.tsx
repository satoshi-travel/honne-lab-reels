// 20261215_001「二人で新しいことをすると?」用の場所セット(18か所・すべて新しい場所)。
// 各場所に: 空/遠景・中景・手前の小道具・人の気配 を入れる。
import React from "react";
import { Box, Cyl, Sph, Cone, Ground, Tree, Hedge, FlowerBed, Bench, Vending, Bin, Lamp, Bunting, Fence, Cloud, Crowd, sunnySky, farHills } from "./Places2";
import { Skyline, Stars, Moon, Lantern, Planter, Bicycle, rnd } from "./Places3";
import { Room, Win, Pend, Ceil, Steam } from "./Places7";

type V3 = [number, number, number];

// 1) いつものラーメン屋(暖簾・赤い提灯・カウンター・湯気)
const FamiliarRamen: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#8a8078" />{sunnySky(frame)}{farHills("#c89a8a", "#e0b098")}
    <Box p={[0, 3, -7]} s={[14, 6, 3]} c="#e8d8c0" /><Box p={[0, 6.2, -6.4]} s={[15, 0.5, 4.2]} c="#5a3a28" />
    <Box p={[0, 4.9, -5.3]} s={[7, 1.1, 0.1]} c="#c8302a" e="#ff6a4a" ei={0.3} />
    {[-2.4, -0.8, 0.8, 2.4].map((x, i) => <Box key={x} p={[x, 2.6, -5.35]} s={[1.4, 1.7, 0.06]} c={i % 2 ? "#f4f0e4" : "#2a3a8a"} rot={[0, 0, Math.sin(frame * 0.05 + i) * 0.03]} />)}
    {[-6.4, 6.4].map((x) => <Lantern key={x} x={x} y={3.2} z={-5.2} c="#ff3a2a" s={1.1} />)}
    <Box p={[10, 0.6, -5]} s={[1.2, 1.2, 1.2]} c="#d8c8a0" /><Steam x={0} y={3.4} z={-5} frame={frame} n={4} />
    <Bicycle x={-10} z={-4.6} ry={Math.PI / 2} c="#2a6ab0" basket /><Vending x={13} z={-6} c="#4a8ad8" />
    <Lamp x={-13} z={-6} glow={0.3} /><Tree x={16} z={-10} s={1.4} />
    <Crowd frame={frame} guests={[{ x: -6, z: -3.8, ry: 0.4, s: 0.8, shirt: "#9ab8d8" }, { x: 7, z: -3.6, ry: -0.3, s: 0.8, shirt: "#e8a8b8" }]} />
  </group>
);

// 2) ボルダリングジム(カラフルな壁・ホールド・マット・天井)
const ClimbingGym: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#e8ecf2" floor="#7a8ab0" trim="#4a5a8a" /><Ceil />
    <Box p={[-4, 4, -8.4]} s={[22, 7.4, 0.5]} c="#9aa6b8" rot={[-0.08, 0, 0]} />
    {Array.from({ length: 46 }).map((_, i) => <Sph key={i} p={[-14 + (i % 12) * 1.9 + rnd(i) * 0.5, 1.2 + Math.floor(i / 12) * 1.6 + rnd(i + 9) * 0.6, -8.0]} r={0.22} c={["#e24a5a", "#f4d040", "#3a9ae8", "#5acf7a", "#ff8ab0", "#f4f4f4"][i % 6]} sc={[1.2, 0.8, 1]} />)}
    <Box p={[6, 4.4, -7.9]} s={[0.1, 6, 0.1]} c="#f4d040" />
    <Box p={[0, 0.35, -5.6]} s={[26, 0.7, 3]} c="#2a8ac8" /><Box p={[-9, 0.8, -3.6]} s={[3, 1.6, 1.2]} c="#e24a5a" />
    <Box p={[11, 0.5, -4]} s={[1.6, 1, 0.8]} c="#f4f0e4" /><Cyl p={[11, 1.2, -4]} rt={0.25} h={0.4} c="#e8e8f0" />
    <Crowd frame={frame} guests={[{ x: -2, z: -6.2, ry: 0, s: 0.8, shirt: "#ff8a5a" }, { x: 13, z: -3, ry: -0.5, s: 0.85, shirt: "#8ac0a0" }]} />
  </group>
);

// 3) 街角のアンケートブース(机・用紙・ペン・のぼり・街路樹)
const StreetSurvey: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#b8b0a4" />{sunnySky(frame)}{farHills("#8ab08a", "#a8cca0")}
    <Skyline z={-24} n={10} seed={31} c="#a8b0c0" lit={0} h0={5} />
    <Box p={[0, 1.0, -5.4]} s={[7, 0.2, 2.2]} c="#c8a070" />{[-3, 3].map((x) => <Cyl key={x} p={[x, 0.5, -5.4]} rt={0.1} h={1} c="#6a5a48" />)}
    {[-2.4, -0.6, 1.2, 2.6].map((x, i) => <Box key={x} p={[x, 1.14, -5.4]} s={[0.9, 0.04, 1.2]} c={i % 2 ? "#fff" : "#fff6d8"} rot={[0, 0.2 * i - 0.3, 0]} />)}
    <Box p={[0, 3.6, -6.4]} s={[6.6, 1.0, 0.1]} c="#3a8ad8" /><Box p={[0, 3.6, -6.34]} s={[5.8, 0.6, 0.05]} c="#e8f4ff" />
    <Box p={[8, 2.4, -5]} s={[1.0, 4.2, 0.06]} c="#ff8ab0" /><Cyl p={[8, 0.1, -5]} rt={0.5} h={0.2} c="#555" />
    <Box p={[-8, 2.4, -5]} s={[1.0, 4.2, 0.06]} c="#ffe04a" /><Cyl p={[-8, 0.1, -5]} rt={0.5} h={0.2} c="#555" />
    <Tree x={-14} z={-8} s={1.5} /><Tree x={14} z={-9} s={1.6} /><Bin x={11} z={-4} /><Bench x={-12} z={-4.6} w={2.4} />
    <Crowd frame={frame} guests={[{ x: 0, z: -4.2, ry: Math.PI, s: 0.85, shirt: "#e8a8b8" }, { x: 12, z: -3.4, dir: -1, speed: 0.009, s: 0.8, shirt: "#9ab8d8" }]} />
  </group>
);

// 4) ボウリング場(レーン・ピン・ネオン・ボールラック)
const BowlingAlley: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#1c1840" floor="#c8a070" trim="#ff4aa0" />
    {[-9, -3, 3, 9].map((x, i) => <Box key={x} p={[x, 0.03, -3]} s={[4.4, 0.04, 18]} c={i % 2 ? "#d8aa78" : "#e0b888"} />)}
    {[-9, -3, 3, 9].map((x) => <group key={x}>{[0, 1, 2, 3].map((r) => Array.from({ length: 4 - r }).map((_, k) => <Cyl key={r * 5 + k} p={[x - (3 - r) * 0.2 + k * 0.4, 0.5, -10.2 - r * 0.45]} rt={0.1} rb={0.15} h={0.9} c="#fff" />))}</group>)}
    <Box p={[0, 6.2, -8.6]} s={[26, 1.0, 0.1]} c="#ff4aa0" e="#ff4aa0" ei={1.4} /><Box p={[0, 7.2, -8.6]} s={[26, 0.4, 0.1]} c="#4ae0ff" e="#4ae0ff" ei={1.4} />
    {[-12, -6, 0, 6, 12].map((x, i) => <Box key={x} p={[x, 4.4, -8.5]} s={[3, 1.2, 0.08]} c="#241c58" e={["#ff4aa0", "#4ae0ff", "#ffe04a"][i % 3]} ei={0.5} />)}
    <Box p={[12.5, 0.8, -4]} s={[0.8, 1.6, 3]} c="#3a2a6a" />{[0, 1, 2].map((k) => <Sph key={k} p={[12.5, 1.8, -5 + k * 0.9]} r={0.32} c={["#e24a5a", "#3a9ae8", "#5acf7a"][k]} />)}
    <Crowd frame={frame} guests={[{ x: -12, z: -4, ry: 0.3, s: 0.85, shirt: "#ffb88a" }]} />
  </group>
);

// 5) 朝市の路地(テント・果物・かご・のぼり)
const MarketAlley: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#b8a890" />{sunnySky(frame)}{farHills("#7ab08a", "#a0cca0")}
    {[-11, -3, 5, 13].map((x, i) => <group key={x}>
      <Box p={[x, 3.4, -6.2]} s={[6, 0.2, 3.2]} c={["#e24a5a", "#f4d040", "#3a9ae8", "#5acf7a"][i]} rot={[0.18, 0, 0]} />
      {[-2.8, 2.8].map((d) => <Cyl key={d} p={[x + d, 1.7, -4.8]} rt={0.06} h={3.4} c="#8a8a90" />)}
      <Box p={[x, 0.7, -5.4]} s={[5, 1.4, 1.2]} c="#c8a070" />
      {Array.from({ length: 8 }).map((_, k) => <Sph key={k} p={[x - 2 + k * 0.58, 1.5, -5.4]} r={0.26} c={[["#ff6a3a", "#ffd040", "#e24a5a", "#8acf5a"][(i + k) % 4]][0]} />)}
    </group>)}
    <Box p={[0, 5.4, -9]} s={[1.0, 4, 0.06]} c="#ff8ab0" rot={[0, 0, Math.sin(frame * 0.05) * 0.04]} />
    <Bunting x1={-14} x2={14} y={5.6} z={-3.8} /><Tree x={-17} z={-9} s={1.5} />
    <Crowd frame={frame} guests={[{ x: -6, z: -3.2, dir: 1, speed: 0.008, s: 0.8, shirt: "#e8a8b8" }, { x: 9, z: -3.4, dir: -1, speed: 0.01, s: 0.8, shirt: "#9ab8d8" }]} />
  </group>
);

// 6) 料理教室のキッチン(調理台・鍋・まな板・野菜・エプロン)
const CookingClass: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#f8f4ec" floor="#d8d0c0" trim="#8ab0a0" /><Ceil />
    <Win x={-10} y={4.6} z={-8.6} w={5} h={3} />
    <Box p={[0, 0.9, -5.2]} s={[16, 1.8, 2.4]} c="#e8e4dc" /><Box p={[0, 1.85, -5.2]} s={[16.2, 0.12, 2.6]} c="#8a6a4a" />
    <Box p={[-5, 2.0, -5.2]} s={[2.4, 0.08, 1.4]} c="#d8b080" />{["#e24a5a", "#ff9a3a", "#5acf7a", "#f4e8a0"].map((c, i) => <Sph key={c} p={[-5.6 + i * 0.4, 2.2, -5.2]} r={0.18} c={c} />)}
    <Cyl p={[3, 2.3, -5.2]} rt={0.7} h={0.8} c="#9a9aa8" /><Cyl p={[3, 2.75, -5.2]} rt={0.74} h={0.08} c="#6a6a78" /><Steam x={3} y={2.9} z={-5.2} frame={frame} />
    <Cyl p={[8, 2.2, -5.2]} rt={0.5} h={0.6} c="#e8c8a0" /><Box p={[10.5, 2.2, -5.2]} s={[0.8, 0.5, 0.5]} c="#f4f0e4" />
    {[-8, 0, 8].map((x) => <Box key={x} p={[x, 6.4, -8.5]} s={[3, 0.1, 0.6]} c="#c8a070" />)}
    {[-8.8, -7.6, 0, 1, 8.4].map((x, i) => <Cyl key={x} p={[x, 6.8, -8.4]} rt={0.22} h={0.7} c={["#e8c8a0", "#c8d8e8", "#e8a8b8", "#d8e8c8", "#f4d890"][i]} />)}
    <Crowd frame={frame} guests={[{ x: -12, z: -3.4, ry: 0.4, s: 0.85, shirt: "#fff" }, { x: 13, z: -3.4, ry: -0.4, s: 0.85, shirt: "#e8a8b8" }]} />
  </group>
);

// 7) 体育館(木の床・ラインとバスケットゴール・窓・跳び箱)
const GymHall: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#e4eaf0" floor="#d8aa70" trim="#4a6a9a" />
    {[-14, -7, 0, 7, 14].map((x) => <Box key={x} p={[x, 0.02, -3]} s={[0.08, 0.02, 14]} c="#c89050" />)}
    <Box p={[0, 0.03, -3]} s={[30, 0.02, 0.15]} c="#fff" /><Cyl p={[0, 0.04, -4.4]} rt={3} h={0.02} c="#e8c08a" />
    {[-10, 4].map((x) => <Win key={x} x={x} y={5.4} z={-8.7} w={8} h={2.4} />)}
    <Box p={[13, 4.4, -8.4]} s={[0.1, 2.4, 3.2]} c="#f4f4f4" /><Box p={[12.7, 3.6, -8.4]} s={[0.8, 0.08, 0.8]} c="#ff6a3a" />
    <Box p={[-12.5, 0.6, -5.4]} s={[3, 1.2, 1.4]} c="#c8a070" /><Box p={[-12.5, 1.3, -5.4]} s={[3, 0.3, 1.5]} c="#7a4a2a" />
    {[-5, 5].map((x) => <Box key={x} p={[x, 0.1, -5.6]} s={[3.6, 0.2, 1.8]} c="#2a8a8a" />)}
    {[0, 1, 2, 3].map((k) => <Sph key={k} p={[-3 + k * 0.7, 0.3, -7.4]} r={0.3} c={["#ff6a3a", "#f4d040", "#3a9ae8", "#e24a5a"][k]} />)}
    <Crowd frame={frame} guests={[{ x: 0, z: -3.8, ry: 0.2, s: 0.85, shirt: "#ff8a5a" }]} />
  </group>
);

// 8) 障害物コース(マット・平均台・輪・カラーコーン)
const MatCourse: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#f4eee4" floor="#d4b080" trim="#e07a4a" />
    {[-12, -6, 0, 6, 12].map((x, i) => <Box key={x} p={[x, 0.2, -4.6]} s={[5.4, 0.4, 2.8]} c={["#e24a5a", "#3a9ae8", "#f4d040", "#5acf7a", "#ff8ab0"][i]} />)}
    <Box p={[-4, 0.7, -7.2]} s={[8, 0.2, 0.5]} c="#c8a070" />{[-7.5, -0.5].map((x) => <Cyl key={x} p={[x, 0.3, -7.2]} rt={0.1} h={0.6} c="#6a5a48" />)}
    {[2, 5, 8].map((x, i) => <group key={x}><Cyl p={[x, 1.6, -7.4]} rt={0.9} h={0.1} c={["#e24a5a", "#3a9ae8", "#f4d040"][i]} rot={[Math.PI / 2, 0, 0]} /><Cyl p={[x, 0.8, -7.4]} rt={0.06} h={1.6} c="#8a8a90" /></group>)}
    {[-14, -10, 12, 14.5].map((x, i) => <Cone key={x} p={[x, 0.45, -3]} r={0.35} h={0.9} c={i % 2 ? "#ff6a3a" : "#f4d040"} />)}
    <Box p={[0, 6.4, -8.6]} s={[16, 1.2, 0.08]} c="#fff" /><Box p={[0, 6.4, -8.5]} s={[15, 0.7, 0.05]} c="#3a9ae8" />
    <Crowd frame={frame} guests={[{ x: -8, z: -3, ry: 0.4, s: 0.8, shirt: "#9ab8d8" }, { x: 10, z: -3, ry: -0.4, s: 0.8, shirt: "#e8a8b8" }]} />
  </group>
);

// 9) 白い実験室(白い壁・机・ボール・ストップウォッチ・ブラインド窓)
const LabRoom: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#f2f4f6" floor="#c8ccd2" trim="#9aa4b0" /><Ceil />
    <Win x={-9} y={4.8} z={-8.7} w={5.4} h={3.2} fr="#8a949e" />{[0, 1, 2, 3, 4, 5].map((k) => <Box key={k} p={[-9, 3.6 + k * 0.45, -8.6]} s={[5.4, 0.12, 0.04]} c="#d8dce0" />)}
    <Box p={[2, 0.8, -6]} s={[10, 0.12, 2.4]} c="#e8e4dc" />{[-2.4, 6.4].map((x) => <Cyl key={x} p={[x, 0.4, -6]} rt={0.1} h={0.8} c="#8a8a90" />)}
    <Sph p={[0, 1.2, -6]} r={0.4} c="#e24a5a" /><Sph p={[4, 1.2, -6]} r={0.4} c="#3a9ae8" />
    <Box p={[8, 3.4, -8.6]} s={[3, 2, 0.06]} c="#fff" /><Box p={[8, 3.4, -8.55]} s={[2.6, 1.6, 0.04]} c="#e8f4e8" />
    <Cyl p={[-3.6, 1.0, -6]} rt={0.3} h={0.14} c="#d8d8e0" /><Sph p={[-3.6, 1.1, -6]} r={0.1} c="#2a2a30" />
    <Box p={[-14, 1, -6]} s={[2, 2, 1.2]} c="#c0c8d0" /><Box p={[14, 0.5, -5]} s={[1.6, 1, 1.4]} c="#d8d0c0" />
    <Crowd frame={frame} guests={[{ x: 11, z: -3.6, ry: -0.6, s: 0.85, shirt: "#fff" }]} />
  </group>
);

// 10) ピクニックの芝生(レジャーシート・バスケット・木陰・風船)
const PicnicLawn: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#8acf6a" />{sunnySky(frame)}{farHills("#6aae7a", "#8ccc92")}
    <Box p={[0, 0.04, -4.6]} s={[8, 0.06, 4.6]} c="#ff8a8a" />{[0, 1, 2, 3, 4].map((k) => <Box key={k} p={[-3 + k * 1.5, 0.08, -4.6]} s={[0.7, 0.02, 4.6]} c="#fff" />)}
    <Box p={[-1, 0.35, -4.8]} s={[1.4, 0.6, 1]} c="#c8a070" />{[0, 1, 2].map((k) => <Sph key={k} p={[1 + k * 0.45, 0.25, -4.6]} r={0.2} c={["#e24a5a", "#f4d040", "#8acf5a"][k]} />)}
    <Tree x={-11} z={-8} s={2.2} /><Tree x={12} z={-9} s={2} /><Tree x={-16} z={-12} s={1.8} />
    <FlowerBed x={7} z={-4} w={3} seed={4} /><FlowerBed x={-8} z={-3.4} w={2.6} seed={7} />
    {[0, 1, 2].map((k) => <group key={k}><Cyl p={[9 + k * 1.2, 2.2 + Math.sin(frame * 0.05 + k) * 0.1, -5.6]} rt={0.01} h={3.4} c="#aaa" /><Sph p={[9 + k * 1.2, 4 + Math.sin(frame * 0.05 + k) * 0.1, -5.6]} r={0.5} c={["#ff6a9a", "#4ab8e8", "#ffd040"][k]} sc={[1, 1.2, 1]} /></group>)}
    <Cloud x={-8} y={15} z={-36} s={2} frame={frame} />
    <Crowd frame={frame} guests={[{ x: 13, z: -2.8, dir: -1, speed: 0.008, s: 0.8, shirt: "#e8a8b8" }]} />
  </group>
);

// 11) 朝日の丘(オレンジの空・朝日・遠くの街・ベンチ・すすき)
const SunriseHill: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#6a9a5a" /><Box p={[0, 9, -44]} s={[120, 34, 0.2]} c="#ffc890" />
    <Box p={[0, 14, -43.8]} s={[120, 12, 0.2]} c="#ffe4b8" />
    <Sph p={[0, 2, -40]} r={6} c="#ffe8a0" e="#ffb04a" ei={1.5} />
    <Skyline z={-30} n={14} seed={44} c="#b89a9a" lit={0.2} h0={3} />
    <Sph p={[-16, -3, -22]} r={11} c="#7aa070" sc={[2, 0.8, 1]} /><Sph p={[18, -3, -24]} r={12} c="#6a9068" sc={[2, 0.8, 1]} />
    {Array.from({ length: 24 }).map((_, i) => <Cyl key={i} p={[-17 + i * 1.5, 0.7, -6 - (i % 3)]} rt={0.02} h={1.4} c="#d8c890" rot={[0, 0, Math.sin(frame * 0.05 + i) * 0.12]} />)}
    <Bench x={-3} z={-4.8} w={2.8} /><Tree x={-14} z={-8} s={1.6} /><Lamp x={9} z={-5} glow={0.3} />
    <Cloud x={-10} y={11} z={-36} s={2} frame={frame} c="#ffd8c0" /><Cloud x={12} y={13} z={-38} s={2.2} frame={frame} c="#ffd8c0" />
    <Crowd frame={frame} guests={[{ x: 12, z: -3.4, ry: -0.5, s: 0.8, shirt: "#9ab8d8" }]} />
  </group>
);

// 12) いつもの居酒屋カウンター(木のカウンター・酒瓶・赤提灯・メニュー札)
const IzakayaCounter: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#6a4a32" floor="#4a3222" trim="#2a1a12" />
    <Box p={[0, 1.0, -5]} s={[22, 0.3, 2.2]} c="#c8a070" /><Box p={[0, 0.5, -4.2]} s={[22, 1, 0.3]} c="#7a5a3a" />
    {Array.from({ length: 12 }).map((_, i) => <Cyl key={i} p={[-10 + i * 1.8, 5.6, -8.5]} rt={0.18} h={1.2} c={["#2a6a4a", "#8a5a2a", "#e8e0d0"][i % 3]} />)}
    <Box p={[0, 4.6, -8.7]} s={[24, 0.14, 0.7]} c="#4a3222" /><Box p={[0, 6.8, -8.7]} s={[24, 0.14, 0.7]} c="#4a3222" />
    {[-8, -2, 4, 10].map((x, i) => <Box key={x} p={[x, 3.4, -8.5]} s={[1.4, 0.8, 0.06]} c="#f4e8c8" />)}
    {[-9, -3, 3, 9].map((x) => <Lantern key={x} x={x} y={7.2} z={-5.6} c="#ff3a2a" s={1.1} />)}
    {[-6, -2, 2, 6].map((x) => <Cyl key={x} p={[x, 0.8, -3]} rt={0.35} h={0.6} c="#7a4a2a" />)}
    <Cyl p={[-1, 1.3, -5]} rt={0.12} h={0.4} c="#f4f0e4" /><Cyl p={[2.4, 1.3, -5]} rt={0.12} h={0.4} c="#e8d8a0" />
    <Crowd frame={frame} guests={[{ x: -10, z: -2.6, ry: 0.3, s: 0.85, shirt: "#9ab8d8" }]} />
  </group>
);

// 13) 山の小道(杉の並木・木漏れ日・丸太の道標・遠くの稜線)
const HikingTrail: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#7aa86a" />{sunnySky(frame)}
    <Sph p={[-18, -4, -34]} r={16} c="#5a8a7a" sc={[2.2, 1, 1]} /><Sph p={[16, -5, -38]} r={18} c="#6a9a8a" sc={[2.2, 1, 1]} />
    <Box p={[0, 0.03, -4.4]} s={[40, 0.04, 2]} c="#b89a70" />{Array.from({ length: 9 }).map((_, i) => <Box key={i} p={[-16 + i * 4, 0.07, -4.4]} s={[0.8, 0.04, 0.5]} c="#9a7a54" />)}
    {[-15, -9, -3, 4, 10, 16].map((x, i) => <Tree key={x} x={x} z={-7.4 - (i % 2) * 2} s={2.2} pine />)}
    <Box p={[7, 1.0, -3.4]} s={[0.25, 2, 0.25]} c="#7a5a3a" /><Box p={[7.5, 1.7, -3.4]} s={[1.6, 0.5, 0.1]} c="#c8a070" />
    {Array.from({ length: 5 }).map((_, i) => <Sph key={i} p={[-9 + i * 2.6, 0.2, -3]} r={0.35 + rnd(i) * 0.2} c="#8a8a84" sc={[1.3, 0.7, 1]} />)}
    <Box p={[-4, 5.4, -6]} s={[0.12, 8, 0.12]} c="#f8f0b0" e="#f8f0b0" ei={0.5} rot={[0, 0, 0.18]} />
    <Cloud x={-6} y={15} z={-36} s={2} frame={frame} />
    <Crowd frame={frame} guests={[{ x: -13, z: -3.8, dir: 1, speed: 0.009, s: 0.8, shirt: "#ff8a5a" }]} />
  </group>
);

// 14) プラネタリウム(丸天井の星・投影機・リクライニング席)
const Planetarium: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#2c2850" /><Box p={[0, 9, -40]} s={[120, 36, 0.2]} c="#10104a" />
    {[-6, -3, 3, 6].map((x) => <Box key={x} p={[x, 0.03, -8]} s={[0.12, 0.02, 14]} c="#6a6aff" e="#6a6aff" ei={0.8} />)}
    <Sph p={[-9, 9, -32]} r={2.6} c="#ffb06a" e="#ff8a3a" ei={0.7} /><Sph p={[10, 12, -34]} r={1.8} c="#8ad0ff" e="#4ab0ff" ei={0.7} /><Sph p={[0, 6, -36]} r={3.4} c="#c8a0ff" e="#9a6aff" ei={0.6} />
    {[-14, -9, 9, 14].map((x) => <Box key={x} p={[x, 5, -12]} s={[0.4, 12, 0.4]} c="#2a2a6a" e="#4a4aff" ei={0.4} rot={[0, 0, x * 0.012]} />)}
    <Stars n={90} frame={frame} y0={5} z={-30} /><Stars n={60} frame={frame} y0={9} z={-36} />
    <Cyl p={[0, 0.6, -6]} rt={0.8} h={1.2} c="#3a3a5a" /><Sph p={[0, 1.6, -6]} r={0.7} c="#8a8ab8" e="#aab0ff" ei={0.5} /><Cyl p={[-0.8, 2.0, -6]} rt={0.12} h={0.7} c="#6a6a8a" rot={[0, 0, 0.8]} />
    {[-11, -7, 7, 11].map((x) => <group key={x}>{[0, 1].map((r) => <group key={r}><Box p={[x, 0.55, -3.4 + r * -2.4]} s={[2, 0.5, 1.4]} c="#6a2a4a" /><Box p={[x, 1.1, -3.9 + r * -2.4]} s={[2, 1.0, 0.3]} c="#6a2a4a" rot={[-0.4, 0, 0]} /></group>)}</group>)}
    <Moon x={12} y={14} />
    <Box p={[0, 0.03, -4]} s={[34, 0.02, 0.14]} c="#8a8aff" e="#8a8aff" ei={0.8} />
    <Crowd frame={frame} guests={[{ x: -13, z: -2.4, ry: 0.3, s: 0.8, shirt: "#9a8ac0" }]} />
  </group>
);

// 15) 大学のキャンパス芝生(レンガ校舎・時計塔・自転車・並木)
const CampusLawn: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#8acf6a" />{sunnySky(frame)}{farHills("#7ab88a", "#a0d0a0")}
    <Box p={[0, 4.4, -12]} s={[26, 8.8, 3]} c="#b8603a" />{[-9, -4.5, 0, 4.5, 9].map((x) => <Win key={x} x={x} y={4.4} z={-10.4} w={2} h={3} fr="#f4f0e4" />)}
    <Box p={[0, 9.4, -12]} s={[28, 0.6, 3.6]} c="#8a4a2a" />
    <Box p={[0, 10, -12]} s={[3.2, 5, 3]} c="#c8704a" /><Cone p={[0, 13.8, -12]} r={2.4} h={2.6} c="#5a6a7a" seg={4} /><Cyl p={[0, 11.4, -10.4]} rt={0.9} h={0.12} c="#f4f0e4" rot={[Math.PI / 2, 0, 0]} />
    <Box p={[0, 0.04, -5.6]} s={[3, 0.04, 8]} c="#d8c8a8" rot={[0, 0, 0]} />
    <Tree x={-9} z={-6.6} s={2} /><Tree x={9} z={-6.6} s={2} /><Tree x={-16} z={-8} s={1.8} /><Tree x={16} z={-8} s={1.8} />
    <Bicycle x={-5} z={-4} ry={Math.PI / 2} c="#e24a5a" basket /><Bicycle x={-3.4} z={-4} ry={Math.PI / 2} c="#3a9ae8" />
    <Bench x={6} z={-4} w={2.6} /><Bin x={11} z={-4} />
    <Crowd frame={frame} guests={[{ x: -14, z: -3.2, dir: 1, speed: 0.01, s: 0.8, shirt: "#e8a8b8" }, { x: 12, z: -3.2, dir: -1, speed: 0.009, s: 0.8, shirt: "#9ab8d8" }]} />
  </group>
);

// 16) 池のスワンボート(白鳥ボート・桟橋・柳・水面の光)
const BoatPond: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#6ab0d0" />{sunnySky(frame)}{farHills("#7ab88a", "#a0d0a0")}
    {Array.from({ length: 12 }).map((_, i) => <Box key={i} p={[-18 + i * 3.4, 0.03, -10 - (i % 3) * 3]} s={[2.4, 0.02, 0.05]} c="#e8f6ff" e="#e8f6ff" ei={0.5} />)}
    {[-6, 5].map((x, i) => <group key={x} position={[x + Math.sin(frame * 0.03 + i * 2) * 0.3, 0, -8 - i * 2]}>
      <Sph p={[0, 0.5, 0]} r={1.0} c="#fff" sc={[1.3, 0.7, 1]} /><Sph p={[0.9, 1.5, 0]} r={0.38} c="#fff" /><Cyl p={[0.8, 1.0, 0]} rt={0.14} h={1} c="#fff" /><Cone p={[1.3, 1.5, 0]} r={0.12} h={0.3} c="#ff9a3a" />
    </group>)}
    <Box p={[0, 0.4, -4]} s={[34, 0.2, 2.2]} c="#a8825a" />{[-14, -7, 0, 7, 14].map((x) => <Cyl key={x} p={[x, 0.1, -3]} rt={0.1} h={0.9} c="#5a4630" />)}
    <Tree x={-16} z={-7} s={2.2} c="#8ab85a" /><Tree x={16} z={-7} s={2.2} c="#8ab85a" />
    <Bunting x1={-12} x2={12} y={4.6} z={-4} /><Lamp x={10} z={-3} glow={0.3} />
    <Crowd frame={frame} guests={[{ x: -2, z: -3.4, ry: 0.4, s: 0.85, shirt: "#e8a8b8" }]} />
  </group>
);

// 17) やりたいことボードのあるカフェ(コルク板・付箋・地図・ランプ)
const WishBoardCafe: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#f6ead8" floor="#c8a878" trim="#8a6a4a" />
    <Box p={[-3, 4.6, -8.6]} s={[10, 5.2, 0.2]} c="#b8864a" /><Box p={[-3, 4.6, -8.45]} s={[9.4, 4.6, 0.1]} c="#d8aa70" />
    {Array.from({ length: 20 }).map((_, i) => <Box key={i} p={[-6.8 + (i % 7) * 1.25, 2.9 + Math.floor(i / 7) * 1.4, -8.3]} s={[0.9, 0.9, 0.04]} c={["#ff9ab8", "#ffd45e", "#7fd8ff", "#b69cff", "#7fe0a0"][i % 5]} rot={[0, 0, (rnd(i) - 0.5) * 0.3]} />)}
    <Box p={[9, 4.8, -8.6]} s={[4, 3, 0.1]} c="#f4f0e0" /><Box p={[9, 4.8, -8.52]} s={[3.6, 2.6, 0.04]} c="#8ac8e8" /><Sph p={[8.6, 4.8, -8.46]} r={0.5} c="#7ac88a" sc={[1.4, 1, 0.1]} />
    <Box p={[2, 0.8, -5]} s={[3.4, 0.14, 1.8]} c="#c8a070" /><Cyl p={[2, 0.4, -5]} rt={0.12} h={0.8} c="#6a5a48" />
    <Cyl p={[1.4, 1.0, -5]} rt={0.2} h={0.3} c="#fff" /><Cyl p={[2.6, 1.0, -5]} rt={0.2} h={0.3} c="#fff" /><Steam x={1.4} y={1.2} z={-5} frame={frame} n={2} />
    <Pend x={-8} z={-5} c="#ffb0c8" /><Pend x={6} z={-5} c="#ffb0c8" />
    <Planter x={13} z={-4.4} /><Planter x={-13} z={-4.4} />
    <Crowd frame={frame} guests={[{ x: -11, z: -3.4, ry: 0.4, s: 0.85, shirt: "#e8a8b8" }]} />
  </group>
);

// 18) 夜の観覧車広場(観覧車・イルミネーション・屋台・星)
const FerrisPlaza: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#4a4660" /><Box p={[0, 9, -44]} s={[120, 36, 0.2]} c="#14143a" /><Stars n={60} frame={frame} />
    <Skyline z={-30} n={12} seed={52} c="#2a3050" lit={0.9} h0={4} />
    <group position={[0, 8, -14]}>
      <Cyl p={[0, 0, 0]} rt={7} h={0.2} c="#e8e8f8" rot={[Math.PI / 2, 0, 0]} e="#aab0ff" ei={0.3} />
      <group rotation={[0, 0, frame * 0.004]}>{Array.from({ length: 10 }).map((_, k) => { const a = (k / 10) * Math.PI * 2; return <group key={k}><Box p={[Math.cos(a) * 3.5, Math.sin(a) * 3.5, 0]} s={[7, 0.1, 0.1]} c="#c8c8e0" rot={[0, 0, a]} /><Box p={[Math.cos(a) * 7, Math.sin(a) * 7, 0]} s={[1.0, 0.8, 0.8]} c={["#ff6a9a", "#4ab8e8", "#ffd040", "#8acf5a"][k % 4]} e={["#ff6a9a", "#4ab8e8", "#ffd040", "#8acf5a"][k % 4]} ei={0.6} /></group>; })}</group>
      <Cyl p={[-3, -8, -0.4]} rt={0.18} h={16} c="#8a8aa8" rot={[0, 0, 0.18]} /><Cyl p={[3, -8, -0.4]} rt={0.18} h={16} c="#8a8aa8" rot={[0, 0, -0.18]} />
    </group>
    <Bunting x1={-15} x2={15} y={6} z={-4.4} />{[-12, 12].map((x, i) => <Lantern key={x} x={x} y={3.4} z={-5.4} c={i ? "#ffe04a" : "#ff8ab0"} s={1.1} />)}
    <Box p={[-10, 1.2, -6.4]} s={[3.4, 2.4, 1.6]} c="#e8c8a0" /><Box p={[-10, 2.8, -6.4]} s={[3.8, 0.3, 2]} c="#e24a5a" />
    <Box p={[11, 1.2, -6.4]} s={[3.4, 2.4, 1.6]} c="#d8e8f4" /><Box p={[11, 2.8, -6.4]} s={[3.8, 0.3, 2]} c="#3a9ae8" />
    <Lamp x={-4} z={-4} glow={0.8} /><Lamp x={5} z={-4} glow={0.8} /><Bench x={0} z={-4.6} w={2.6} />
    <Crowd frame={frame} guests={[{ x: -14, z: -3, dir: 1, speed: 0.008, s: 0.8, shirt: "#e8a8b8" }, { x: 14, z: -3, dir: -1, speed: 0.009, s: 0.8, shirt: "#9ab8d8" }]} />
  </group>
);

export const P11_PLACES = ["familiar_ramen", "climbing_gym", "street_survey", "bowling_alley", "market_alley", "cooking_class", "gym_hall", "mat_course", "lab_room", "picnic_lawn", "sunrise_hill", "izakaya_counter", "hiking_trail", "planetarium", "campus_lawn", "boat_pond", "wish_board_cafe", "ferris_plaza"] as const;
export type P11Place = (typeof P11_PLACES)[number];

type Look = { bg: string; fog: string; amb: number; ambColor: string; dir: number; dirColor: string; dirPos: V3 };
const NIGHT = (bg: string, amb = 0.95): Look => ({ bg, fog: bg, amb, ambColor: "#b0b8ff", dir: 1.1, dirColor: "#dfe4ff", dirPos: [0, 8, 12] });
const INDOOR = (bg: string, ambColor: string, dirColor: string): Look => ({ bg, fog: bg, amb: 1.0, ambColor, dir: 1.0, dirColor, dirPos: [0, 7, 11] });
const DUSK = (bg: string, fog: string): Look => ({ bg, fog, amb: 0.95, ambColor: "#ffd9c0", dir: 1.2, dirColor: "#ffb888", dirPos: [8, 7, 10] });
const DAY = (bg: string, fog: string): Look => ({ bg, fog, amb: 1.0, ambColor: "#ffffff", dir: 1.4, dirColor: "#fff6e0", dirPos: [-6, 12, 10] });
export const P11_LOOK: Record<P11Place, Look> = {
  familiar_ramen: DUSK("#f0b098", "#f4c0a8"),
  climbing_gym: INDOOR("#e8ecf2", "#ffffff", "#f4f8ff"),
  street_survey: DAY("#a8d8fa", "#d0eafa"),
  bowling_alley: INDOOR("#1c1840", "#c8b8ff", "#ffd8f0"),
  market_alley: DAY("#a8d8fa", "#d0eafa"),
  cooking_class: INDOOR("#f8f4ec", "#ffffff", "#fff8ec"),
  gym_hall: INDOOR("#e4eaf0", "#ffffff", "#fff8ec"),
  mat_course: INDOOR("#f4eee4", "#ffffff", "#fff8ec"),
  lab_room: INDOOR("#f2f4f6", "#f4f8ff", "#ffffff"),
  picnic_lawn: DAY("#9ad8f8", "#c8eafa"),
  sunrise_hill: DUSK("#ffc890", "#ffd8b0"),
  izakaya_counter: INDOOR("#6a4a32", "#ffd8a8", "#ffe0b8"),
  hiking_trail: DAY("#a8d8fa", "#d0eafa"),
  planetarium: NIGHT("#0a0a28", 0.9),
  campus_lawn: DAY("#a8d8fa", "#d0eafa"),
  boat_pond: DAY("#9ad8f8", "#c8eafa"),
  wish_board_cafe: INDOOR("#f6ead8", "#fff4e0", "#fff8ec"),
  ferris_plaza: NIGHT("#14143a", 0.95),
};
export const Backdrop11: React.FC<{ place: P11Place; frame: number }> = ({ place, frame }) => {
  switch (place) {
    case "familiar_ramen": return <FamiliarRamen frame={frame} />;
    case "climbing_gym": return <ClimbingGym frame={frame} />;
    case "street_survey": return <StreetSurvey frame={frame} />;
    case "bowling_alley": return <BowlingAlley frame={frame} />;
    case "market_alley": return <MarketAlley frame={frame} />;
    case "cooking_class": return <CookingClass frame={frame} />;
    case "gym_hall": return <GymHall frame={frame} />;
    case "mat_course": return <MatCourse frame={frame} />;
    case "lab_room": return <LabRoom frame={frame} />;
    case "picnic_lawn": return <PicnicLawn frame={frame} />;
    case "sunrise_hill": return <SunriseHill frame={frame} />;
    case "izakaya_counter": return <IzakayaCounter frame={frame} />;
    case "hiking_trail": return <HikingTrail frame={frame} />;
    case "planetarium": return <Planetarium frame={frame} />;
    case "campus_lawn": return <CampusLawn frame={frame} />;
    case "boat_pond": return <BoatPond frame={frame} />;
    case "wish_board_cafe": return <WishBoardCafe frame={frame} />;
    case "ferris_plaza": return <FerrisPlaza frame={frame} />;
  }
};
