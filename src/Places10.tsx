// 20261214_001「ありがとうは伝わっている?」用の場所セット(18か所・すべて新しい場所)。
// 各場所に: 空/遠景・中景・手前の小道具・人の気配 を入れる。
import React from "react";
import { Box, Cyl, Sph, Cone, Ground, Tree, Hedge, FlowerBed, Bench, Vending, Bin, Lamp, Bunting, Fence, Cloud, Crowd, sunnySky, farHills } from "./Places2";
import { Skyline, Stars, Moon, Lantern, Planter, Bicycle, Car, rnd } from "./Places3";
import { Room, Win, Pend, Ceil, Steam } from "./Places7";

type V3 = [number, number, number];

// 1) 雨の駅の出口(傘立て・濡れた路面・電光掲示・灰色の空)
const StationRainExit: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#5a6270" />
    <Box p={[0, 9, -40]} s={[120, 30, 0.2]} c="#8a94a4" />
    <Skyline z={-28} n={12} seed={21} c="#6a7488" lit={0.2} h0={5} />
    <Box p={[0, 3.2, -9]} s={[16, 6.4, 3]} c="#cfd4dc" /><Box p={[0, 6.7, -8]} s={[17, 0.5, 5]} c="#4a5262" />
    <Box p={[0, 2.2, -7.4]} s={[5, 4.4, 0.1]} c="#2a3040" /><Box p={[0, 5.4, -7.4]} s={[5.6, 0.9, 0.1]} c="#10202a" e="#7fe0a0" ei={0.6} />
    {[-6, 6].map((x) => <Box key={x} p={[x, 3.4, -7.4]} s={[2.4, 2.2, 0.06]} c="#e8f0f8" e="#e8f0f8" ei={0.3} />)}
    <Box p={[-8.5, 0.7, -5]} s={[1.6, 1.4, 0.8]} c="#4a4a58" />
    {[0, 1, 2, 3, 4].map((k) => <Cyl key={k} p={[-9 + k * 0.32, 1.7, -5]} rt={0.04} h={1.5} c={["#e24a5a", "#2a6ab0", "#f0c040", "#3a3a3a", "#5a9a6a"][k]} rot={[0, 0, 0.12]} />)}
    {[-10, -2, 4, 11].map((x) => <Box key={x} p={[x, 0.03, -3.4]} s={[3.2, 0.02, 1.2]} c="#8aa0b8" e="#8aa0b8" ei={0.25} />)}
    {Array.from({ length: 50 }).map((_, i) => <Box key={i} p={[-16 + rnd(i) * 32, 12 - ((frame * (0.5 + rnd(i + 3) * 0.3) + rnd(i * 5) * 12) % 12), -2 - rnd(i * 7) * 7]} s={[0.02, 0.4, 0.02]} c="#dfe8f4" />)}
    <Lamp x={12} z={-5.6} glow={0.5} /><Vending x={-12.5} z={-6.4} c="#4a8ad8" />
    <Crowd frame={frame} guests={[{ x: 12, z: -3.6, dir: -1, speed: 0.01, s: 0.8, shirt: "#e8a8b8" }]} />
  </group>
);

// 2) 夕方の駐輪場(自転車の列・屋根・ヘルメット・夕焼け)
const BikeParking: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#9a9aa0" />{sunnySky(frame)}{farHills("#c89a8a", "#e0b098")}
    <Sph p={[-12, 6, -44]} r={5} c="#ffd08a" e="#ff9a4a" ei={1.1} />
    <Box p={[0, 3.2, -6.4]} s={[24, 0.2, 5]} c="#6a8aa8" />
    {[-11, -4, 4, 11].map((x) => <Cyl key={x} p={[x, 1.6, -4.2]} rt={0.1} h={3.2} c="#5a5a62" />)}
    {[-9, -7, -5, -3, -1, 1, 3, 5, 7, 9].map((x, i) => <Bicycle key={x} x={x} z={-6} ry={Math.PI / 2} c={["#e24a5a", "#2a6ab0", "#f0c040", "#5a9a6a", "#8a5aa8"][i % 5]} basket={i % 3 === 0} />)}
    <Box p={[13, 1.6, -7]} s={[0.1, 2.6, 2.2]} c="#2a4a8a" /><Box p={[13, 3.2, -7]} s={[0.12, 0.7, 2.2]} c="#f4f4f4" />
    <Tree x={-14} z={-9} s={1.4} /><Lamp x={8} z={-3.4} glow={0.3} />
    <Crowd frame={frame} guests={[{ x: -3, z: -3.6, ry: 0.3, s: 0.8, shirt: "#9ab8d8" }]} />
  </group>
);

// 3) ケーキ屋さん(ショーケース・ケーキ・リボン・小さな看板)
const CakeShop: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#fbe4ea" floor="#f4e8dc" trim="#e8a8b8" />
    <Box p={[0, 1.0, -5.6]} s={[14, 2.0, 1.8]} c="#fff8f0" /><Box p={[0, 2.2, -5.4]} s={[13.6, 1.2, 1.5]} c="#dff2fb" op={0.5} />
    {Array.from({ length: 9 }).map((_, i) => <group key={i}><Cyl p={[-6 + i * 1.5, 1.7, -5.4]} rt={0.4} h={0.5} c={["#fff2f4", "#f4d8a8", "#7a4a30", "#f8c8d8"][i % 4]} /><Sph p={[-6 + i * 1.5, 2.05, -5.4]} r={0.15} c={["#e24a5a", "#e8c040", "#6a2a30"][i % 3]} /></group>)}
    <Box p={[-10, 3.4, -8.7]} s={[4, 3, 0.06]} c="#fff0f4" /><Box p={[-10, 3.4, -8.62]} s={[3.4, 2.4, 0.04]} c="#f8c8d8" />
    <Box p={[8, 5.4, -8.7]} s={[6.4, 1.2, 0.06]} c="#e8a8b8" e="#ffd0dc" ei={0.4} />
    <Box p={[8, 2.2, -8.4]} s={[3.2, 4, 0.5]} c="#c8a070" />{[0, 1, 2].map((r) => <Box key={r} p={[8, 1.2 + r * 1.2, -8.1]} s={[3, 0.5, 0.1]} c={["#f8c8d8", "#fff2c0", "#d8f0d8"][r]} />)}
    <Pend x={-4} z={-5} c="#ffb0c8" /><Pend x={5} z={-5} c="#ffb0c8" />
    <Box p={[12.5, 0.6, -3.8]} s={[1.2, 1.2, 1.2]} c="#f8e0e8" /><Cyl p={[12.5, 1.4, -3.8]} rt={0.4} h={0.3} c="#fff" />
    <Crowd frame={frame} guests={[{ x: -8, z: -3.8, ry: 0.4, s: 0.85, shirt: "#e8a8b8" }]} />
  </group>
);

// 4) 動物園の入口(ゲート・キリンのモニュメント・風船・チケット窓口)
const ZooGate: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#c8c090" />{sunnySky(frame)}{farHills("#8cc08c", "#a8d0a0")}
    <Box p={[-5, 3.6, -9]} s={[1.6, 7.2, 1.6]} c="#c8905a" /><Box p={[5, 3.6, -9]} s={[1.6, 7.2, 1.6]} c="#c8905a" /><Box p={[0, 7.2, -9]} s={[13, 1.6, 1.8]} c="#5a9a4a" />
    <Box p={[0, 7.2, -8.05]} s={[9, 0.9, 0.06]} c="#fff8d0" />
    <group position={[11, 0, -8]}><Cyl p={[0, 2.2, 0]} rt={0.5} h={4.4} c="#f0c040" /><Sph p={[0.3, 4.9, 0]} r={0.55} c="#f0c040" /><Box p={[0.9, 4.9, 0]} s={[0.7, 0.4, 0.4]} c="#e8b030" />{[0, 1, 2, 3, 4, 5].map((k) => <Sph key={k} p={[(k % 2) * 0.4 - 0.2, 1 + k * 0.6, 0.52]} r={0.18} c="#a8682a" />)}</group>
    <Box p={[-11, 1.4, -6.4]} s={[4, 2.8, 2]} c="#e8d8b8" /><Box p={[-11, 3.1, -6.4]} s={[4.6, 0.5, 2.6]} c="#c0392b" /><Box p={[-11, 1.8, -5.35]} s={[2.4, 1.1, 0.06]} c="#bfe0f5" />
    <Fence x1={-16} x2={-8} z={-4.4} h={1.0} c="#a8764a" /><Fence x1={8} x2={16} z={-4.4} h={1.0} c="#a8764a" />
    <Tree x={-15} z={-9} s={1.7} /><Tree x={15} z={-10} s={1.5} />
    {[-2, 0.4, 2.8].map((x, i) => <Sph key={i} p={[x + Math.sin(frame * 0.04 + i) * 0.1, 5 + i * 0.3, -4]} r={0.45} c={["#ff6f9a", "#ffd45e", "#7fd8ff"][i]} />)}
    <Crowd frame={frame} guests={[{ x: -2, z: -3.3, ry: 0.2, s: 0.7, shirt: "#ffb88a" }, { x: 12, z: -3.4, dir: -1, speed: 0.01, s: 0.8, shirt: "#8ac0a0" }]} />
  </group>
);

// 5) いちご農園のハウス(畝・赤い実・白いビニール・かご)
const StrawberryHouse: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#8a6a4a" />
    <Box p={[0, 4, -10]} s={[40, 8, 0.2]} c="#f4f8fa" op={0.85} />
    {[-12, -4, 4, 12].map((x) => <Cyl key={x} p={[x, 3.6, -9.8]} rt={0.1} h={7.2} c="#8a9298" />)}
    <Box p={[0, 8, -6]} s={[40, 0.3, 8]} c="#eaf2f6" op={0.8} />
    {[-10, -4, 4, 10].map((x, i) => <group key={x}><Box p={[x, 0.5, -6.4]} s={[5, 0.9, 1.2]} c="#6a4a30" />{Array.from({ length: 8 }).map((_, k) => <group key={k}><Sph p={[x - 2.1 + k * 0.6, 1.0, -6.1]} r={0.2} c="#4f9a4e" sc={[1.6, 0.8, 1]} /><Sph p={[x - 2.1 + k * 0.6, 0.85, -5.7]} r={0.12} c={rnd(i * 8 + k) > 0.3 ? "#e23a4a" : "#fff0f0"} /></group>)}</group>)}
    <Cyl p={[-1, 0.3, -4.4]} rt={0.5} h={0.6} c="#c8a070" /><Sph p={[-1, 0.7, -4.4]} r={0.3} c="#e23a4a" />
    <Box p={[12, 1.4, -5]} s={[0.1, 1.6, 1.4]} c="#f4f4e8" /><Box p={[12, 1.8, -4.94]} s={[0.04, 0.5, 1.0]} c="#e23a4a" />
    <Pend x={-6} z={-5} c="#fff8c0" /><Pend x={6} z={-5} c="#fff8c0" />
    <Crowd frame={frame} guests={[{ x: 8.5, z: -4.4, ry: Math.PI, s: 0.8, shirt: "#e8a8b8" }]} />
  </group>
);

// 6) 竹林の小道(緑の竹・石畳・灯り・ひかりの筋)
const BambooPath: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#9a9a88" /><Box p={[0, 6, -42]} s={[120, 30, 0.2]} c="#cfe8d0" />
    {Array.from({ length: 26 }).map((_, i) => <Cyl key={i} p={[-18 + i * 1.45 + rnd(i) * 0.6, 6, -10 - rnd(i * 3) * 6]} rt={0.14} h={12} c={["#5a9a52", "#4a8a4a", "#6aaa5a"][i % 3]} />)}
    {Array.from({ length: 26 }).map((_, i) => <Box key={i} p={[-18 + i * 1.45 + rnd(i) * 0.6, 5.5 + (i % 4), -10 - rnd(i * 3) * 6]} s={[0.4, 0.04, 0.4]} c="#3a7a3a" />)}
    <Box p={[0, 0.03, -4.8]} s={[40, 0.04, 2.6]} c="#c8c0a8" />{Array.from({ length: 12 }).map((_, i) => <Box key={i} p={[-13 + i * 2.4, 0.06, -4.8]} s={[1.6, 0.03, 1.8]} c="#b8b098" />)}
    {[-9, 0, 9].map((x) => <group key={x}><Box p={[x, 0.55, -7]} s={[0.5, 1.1, 0.5]} c="#8a8a8a" /><Box p={[x, 1.3, -7]} s={[0.4, 0.4, 0.4]} c="#fff2c2" e="#ffd37a" ei={1.0} /></group>)}
    {Array.from({ length: 5 }).map((_, i) => <Box key={i} p={[-10 + i * 5 + Math.sin(frame * 0.01 + i) * 0.3, 6, -8]} s={[0.25, 12, 0.02]} c="#f8f4c0" op={0.25} rot={[0, 0, 0.3]} />)}
    <Bench x={11} z={-5.8} w={2.4} />
    <Crowd frame={frame} guests={[{ x: -12, z: -3.4, dir: 1, speed: 0.008, s: 0.8, shirt: "#9ab8d8" }]} />
  </group>
);

// 7) 鍋料理の個室(掘りごたつ・湯気・のれん・障子)
const HotpotRoom: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#d8b88a" floor="#b08a5a" trim="#5a3a22" />
    {[-12, -4, 4, 12].map((x) => <group key={x}><Box p={[x, 3.4, -8.7]} s={[5.4, 4.6, 0.06]} c="#f4ecd8" e="#fff0c0" ei={0.3} />{[-1.8, 0, 1.8].map((d) => <Box key={d} p={[x + d, 3.4, -8.64]} s={[0.05, 4.6, 0.04]} c="#5a3a22" />)}{[1.6, 3.4, 5.2].map((d) => <Box key={d} p={[x, d, -8.64]} s={[5.4, 0.05, 0.04]} c="#5a3a22" />)}</group>)}
    <Box p={[0, 0.6, -5.4]} s={[7, 0.2, 2.4]} c="#6a4a30" /><Cyl p={[0, 0.85, -5.4]} rt={0.7} h={0.3} c="#2a2a30" /><Cyl p={[0, 1.02, -5.4]} rt={0.6} h={0.05} c="#e8a050" />
    <Steam x={0} y={1.1} z={-5.4} frame={frame} n={5} /><Steam x={0.5} y={1.1} z={-5.4} frame={frame + 12} n={4} />
    {[-2.8, 2.8].map((x) => <Box key={x} p={[x, 0.9, -4.6]} s={[0.7, 0.14, 0.7]} c="#c0392b" />)}
    <Box p={[-12, 6.6, -5]} s={[4, 1.1, 0.06]} c="#2a4a8a" /><Box p={[11, 6.6, -5]} s={[4, 1.1, 0.06]} c="#c0392b" />
    <Pend x={-5} z={-5.4} c="#ff8a4a" /><Pend x={5} z={-5.4} c="#ff8a4a" /><Ceil xs={[-10, -3, 4, 11]} />
    <Crowd frame={frame} guests={[{ x: 9, z: -4.6, ry: Math.PI, s: 0.85, shirt: "#8ac0a0" }]} />
  </group>
);

// 8) 旅館の部屋(畳・座卓・床の間・窓の外の庭)
const RyokanRoom: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#e8dcc0" floor="#b8b078" trim="#4a3220" />
    {Array.from({ length: 7 }).map((_, i) => <Box key={i} p={[-12 + i * 4, 0.04, -4.6]} s={[3.8, 0.04, 6]} c={i % 2 ? "#a8a868" : "#b4b474"} />)}
    <Win x={-8} y={4.2} z={-8.7} w={8} h={4.4} c="#bfe6c8" e={0.5} fr="#4a3220" />
    <Sph p={[-8, 3.4, -8.8]} r={1.4} c="#6aaa5a" sc={[1.4, 1, 0.3]} /><Cyl p={[-9.6, 2.4, -8.8]} rt={0.12} h={2.4} c="#6a4a30" />
    <Box p={[8, 3.4, -8.5]} s={[5, 5.4, 0.3]} c="#c8a070" /><Box p={[8, 4, -8.3]} s={[1.6, 3.2, 0.05]} c="#f4ecd8" /><Box p={[8, 4, -8.25]} s={[0.15, 2.6, 0.04]} c="#2a2a2a" />
    <Cyl p={[10, 1.2, -8]} rt={0.35} h={0.5} c="#5a7aa8" /><Cyl p={[10, 1.7, -8]} rt={0.12} h={0.7} c="#5a7aa8" />
    <Box p={[0, 0.6, -5]} s={[4, 0.14, 2]} c="#6a4a30" />{[-1.6, 1.6].map((x) => <Box key={x} p={[x, 0.2, -5]} s={[0.12, 0.4, 0.12]} c="#6a4a30" />)}
    <Cyl p={[-0.6, 0.78, -5]} rt={0.22} h={0.18} c="#f4f4f4" /><Cyl p={[0.6, 0.78, -5]} rt={0.22} h={0.18} c="#e8c040" />
    {[-5, 5].map((x) => <Box key={x} p={[x, 0.18, -4]} s={[1, 0.3, 1]} c="#8a4a5a" />)}
    <Pend x={0} z={-5.4} c="#fff2c0" />
    <Crowd frame={frame} guests={[{ x: 13, z: -4.4, ry: -0.6, s: 0.8, shirt: "#e8a8b8" }]} />
  </group>
);

// 9) お城のお堀(石垣・天守・白鳥ボート・桜)
const CastleMoat: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#c8c0a0" />{sunnySky(frame)}{farHills("#9ac0a0", "#b8d4b8")}
    <Box p={[0, 3, -16]} s={[26, 6, 4]} c="#8a8a90" />{[0, 1, 2, 3, 4, 5].map((r) => <Box key={r} p={[0, 0.7 + r, -13.95]} s={[26, 0.04, 0.04]} c="#6a6a70" />)}
    <Box p={[0, 8, -16]} s={[9, 4, 6]} c="#f4f0e4" /><Box p={[0, 10.4, -16]} s={[11, 0.9, 7.4]} c="#3a4a5a" /><Box p={[0, 12.4, -16]} s={[6, 3, 4]} c="#f4f0e4" /><Box p={[0, 14.2, -16]} s={[8, 0.8, 5.4]} c="#3a4a5a" />
    <Box p={[0, 0.02, -8]} s={[44, 0.04, 6]} c="#7ab8d8" e="#7ab8d8" ei={0.3} />
    {[0, 1].map((i) => <group key={i}><Sph p={[-5 + i * 9 + Math.sin(frame * 0.02 + i) * 1.2, 0.3, -7.6]} r={0.7} c="#fff" sc={[1.6, 0.7, 1]} /><Sph p={[-4 + i * 9 + Math.sin(frame * 0.02 + i) * 1.2, 1.1, -7.6]} r={0.28} c="#fff" /></group>)}
    {[-13, -7, 8, 13].map((x, i) => <group key={x}><Cyl p={[x, 1.8, -5]} rt={0.25} h={3.6} c="#5a4630" /><Sph p={[x, 4.4, -5]} r={2.2} c="#f8c8d8" sc={[1.3, 1, 1]} /></group>)}
    {Array.from({ length: 24 }).map((_, i) => <Box key={i} p={[-16 + rnd(i) * 32, 8 - ((frame * (0.02 + rnd(i + 2) * 0.02) + rnd(i * 5) * 8) % 8), -3 - rnd(i * 7) * 3]} s={[0.15, 0.02, 0.15]} c="#fbd0dc" rot={[frame * 0.05 + i, 0, 0.4]} />)}
    <Fence x1={-6} x2={6} z={-4.8} h={0.9} c="#8a7a68" /><Bench x={11} z={-4.2} w={2.4} />
    <Crowd frame={frame} guests={[{ x: -10, z: -3.4, dir: 1, speed: 0.01, s: 0.8, shirt: "#9ab8d8" }]} />
  </group>
);

// 10) 劇場のロビー(赤いカーペット・ポスター・シャンデリア・ソファ)
const TheaterFoyer: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#5a1a2a" floor="#3a2a30" trim="#c8a050" />
    <Box p={[0, 0.04, -4.4]} s={[40, 0.04, 3.4]} c="#a82a3a" />
    {[-12, -4, 4, 12].map((x, i) => <group key={x}><Box p={[x, 4.2, -8.7]} s={[3.2, 4.4, 0.08]} c={["#2a3a6a", "#6a2a5a", "#2a5a5a", "#6a5a2a"][i]} /><Box p={[x, 4.2, -8.62]} s={[2.6, 3.6, 0.04]} c={["#e8c070", "#f0a0b8", "#a0d8e8", "#f4e0a0"][i]} e={["#e8c070", "#f0a0b8", "#a0d8e8", "#f4e0a0"][i]} ei={0.25} /></group>)}
    <Cyl p={[0, 7.4, -5]} rt={0.04} h={1.4} c="#c8a050" />{[0, 1, 2, 3, 4, 5].map((k) => <Sph key={k} p={[Math.cos(k) * 1.2, 6.5 + (k % 2) * 0.2, -5 + Math.sin(k) * 0.6]} r={0.22} c="#fff2c2" e="#ffd37a" ei={1.8} />)}
    <Box p={[-9, 0.4, -6]} s={[4, 0.8, 1.4]} c="#7a2a3a" /><Box p={[-9, 1.1, -6.5]} s={[4, 0.8, 0.3]} c="#7a2a3a" />
    <Box p={[11, 1.2, -6.2]} s={[3.4, 2.4, 0.8]} c="#4a3a30" /><Box p={[11, 2.6, -6.2]} s={[3.6, 0.3, 1]} c="#c8a050" />
    {[-14, 14].map((x) => <Cyl key={x} p={[x, 1.8, -7.6]} rt={0.4} h={3.6} c="#e8dcc8" />)}
    <Pend x={-6} z={-5.6} c="#ffd37a" /><Pend x={7} z={-5.6} c="#ffd37a" />
    <Crowd frame={frame} guests={[{ x: 8.5, z: -4.2, ry: Math.PI, s: 0.85, shirt: "#9a8ac0" }, { x: -13, z: -3.4, dir: 1, speed: 0.008, s: 0.8, shirt: "#e8a8b8" }]} />
  </group>
);

// 11) 猫カフェ(キャットタワー・猫・クッション・窓)
const CatCafe: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#f4e8d4" floor="#d8b88a" trim="#a87a4a" />
    <Win x={-8} y={4.4} z={-8.7} w={5} h={3.4} c="#cfe8f8" e={0.5} fr="#a87a4a" />
    <Cyl p={[7, 2.6, -6.6]} rt={0.18} h={5.2} c="#c8a070" />{[1.2, 2.8, 4.4].map((y, i) => <Box key={y} p={[7 + (i % 2) * 0.6 - 0.3, y, -6.6]} s={[2, 0.16, 1.4]} c="#e8d0a8" />)}
    {[[7, 1.4], [7.4, 3.0], [6.8, 4.6]].map(([x, y], i) => <group key={i}><Sph p={[x, y + 0.2, -6.6]} r={0.34} c={["#f4a050", "#4a4a4a", "#f4f4f4"][i]} sc={[1.3, 0.8, 1]} /><Sph p={[x + 0.3, y + 0.4, -6.6]} r={0.18} c={["#f4a050", "#4a4a4a", "#f4f4f4"][i]} /></group>)}
    <Box p={[-1, 0.6, -5.4]} s={[4, 0.14, 1.8]} c="#a87a4a" />{[-2.8, 0.8].map((x) => <Box key={x} p={[x, 0.3, -5.4]} s={[0.12, 0.6, 0.12]} c="#a87a4a" />)}
    <Sph p={[-1.8, 0.88, -5.4]} r={0.28} c="#8a8a90" sc={[1.4, 0.8, 1]} />
    {[[-5, "#f8b8c8"], [-3, "#b8d8f8"], [4, "#f8e0a0"]].map(([x, c]) => <Box key={x as number} p={[x as number, 0.18, -4]} s={[0.9, 0.3, 0.9]} c={c as string} />)}
    <Box p={[12, 3.4, -8.5]} s={[3, 4, 0.1]} c="#fff" /><Sph p={[12, 3.6, -8.4]} r={0.8} c="#f4a050" sc={[1, 1, 0.1]} />
    <Pend x={-3} z={-5.6} /><Pend x={3} z={-5.6} />
    <Crowd frame={frame} guests={[{ x: 10.5, z: -4.2, ry: Math.PI, s: 0.85, shirt: "#8ac0a0" }]} />
  </group>
);

// 12) 文房具店(ノート棚・ペン立て・色えんぴつ・レジ)
const StationeryShop: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#f4f0e4" floor="#c8b894" trim="#8a6a4a" />
    {[-12, -4, 4].map((x, i) => <group key={x}><Box p={[x, 3.2, -8.5]} s={[6.4, 5.6, 0.6]} c="#a87a4a" />{[0, 1, 2, 3].map((r) => <group key={r}><Box p={[x, 1.2 + r * 1.3, -8.15]} s={[6.2, 0.08, 0.4]} c="#6a4a30" />{Array.from({ length: 8 }).map((_, k) => <Box key={k} p={[x - 2.6 + k * 0.74, 1.7 + r * 1.3, -8.15]} s={[0.5, 0.8, 0.3]} c={["#f8b8c8", "#b8d8f8", "#f8e0a0", "#c8e8c0", "#d8c0f0"][(i + r + k) % 5]} />)}</group>)}</group>)}
    <Box p={[-3, 1.0, -4.6]} s={[3.6, 2.0, 1.2]} c="#c8a070" />{Array.from({ length: 10 }).map((_, k) => <Cyl key={k} p={[-4.4 + k * 0.3, 2.25, -4.6]} rt={0.05} h={0.6} c={["#e24a5a", "#2a6ab0", "#f0c040", "#5a9a6a", "#8a5aa8"][k % 5]} />)}
    <Box p={[10, 1.1, -5.2]} s={[4, 2.2, 1.4]} c="#6a4a30" /><Box p={[10, 2.3, -5.2]} s={[4.2, 0.2, 1.6]} c="#e8d8b8" /><Box p={[11, 2.8, -5.2]} s={[0.9, 0.7, 0.6]} c="#2a2a32" />
    <Box p={[13.4, 1.8, -7]} s={[0.1, 3.6, 1.6]} c="#e8d0a8" />
    <Pend x={-7} z={-5.2} c="#ffe8a0" /><Pend x={3} z={-5.2} c="#ffe8a0" />
    <Crowd frame={frame} guests={[{ x: 6.5, z: -3.8, ry: Math.PI, s: 0.85, shirt: "#e8a8b8" }]} />
  </group>
);

// 13) 夜景の展望駐車場(車・フェンス・街の灯り・月)
const OverlookParking: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#3a3a46" /><Stars frame={frame} n={50} /><Moon x={12} y={18} />
    <Skyline z={-30} n={18} seed={33} c="#20204a" lit={1.0} h0={4} />
    {Array.from({ length: 30 }).map((_, i) => <Sph key={i} p={[-18 + i * 1.2, 0.6 + rnd(i) * 1.6, -20]} r={0.1} c={["#ffe9a8", "#ff9a6a", "#9ad8ff"][i % 3]} e="#ffe9a8" ei={1.6} />)}
    <Box p={[0, 0.9, -8]} s={[44, 0.4, 0.4]} c="#6a6a7a" /><Fence x1={-20} x2={20} z={-8} h={1.2} c="#8a8a9a" />
    {Array.from({ length: 8 }).map((_, i) => <Box key={i} p={[-16 + i * 4.4, 0.03, -4.2]} s={[0.12, 0.02, 3.2]} c="#e8e8f0" />)}
    <Car x={-9} z={-5.4} c="#e8a8b8" ry={Math.PI} lights /><Car x={-1} z={-5.6} c="#3a5a8a" ry={Math.PI} /><Car x={11} z={-5.4} c="#e8e8f0" ry={Math.PI} lights />
    <Lamp x={5} z={-6} glow={0.6} /><Lamp x={-14} z={-6} glow={0.6} />
    <Vending x={15} z={-6.6} c="#ff8a4a" />
    <Crowd frame={frame} guests={[{ x: 7, z: -3.6, ry: 0.4, s: 0.8, shirt: "#9a8ac0" }]} />
  </group>
);

// 14) 風車と花畑(白い風車・回る羽根・チューリップ畑・青空)
const WindmillField: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#8aba6a" />{sunnySky(frame)}{farHills("#9ac8a0", "#bcdcc0")}
    {["#e24a5a", "#f4d040", "#ff8ab0", "#f4f4f4"].map((c, i) => <Box key={c} p={[0, 0.06, -14 + i * 2.6]} s={[44, 0.1, 1.4]} c={c} />)}
    {Array.from({ length: 60 }).map((_, i) => <Sph key={i} p={[-20 + (i % 20) * 2, 0.25, -6 - Math.floor(i / 20) * 2.2]} r={0.18} c={["#e24a5a", "#f4d040", "#ff8ab0", "#f4f4f4"][i % 4]} />)}
    <Cone p={[-8, 4, -18]} r={2.6} h={8} c="#f4f0e4" seg={10} /><Cone p={[-8, 8.6, -18]} r={2.4} h={1.6} c="#8a5a3a" />
    <group position={[-8, 7.6, -16.2]} rotation={[0, 0, frame * 0.03]}>{[0, 1, 2, 3].map((k) => <Box key={k} p={[0, 0, 0]} s={[0.5, 7, 0.08]} c="#e8e0d0" rot={[0, 0, (k * Math.PI) / 2]} />)}<Sph p={[0, 0, 0.1]} r={0.4} c="#8a5a3a" /></group>
    <Cone p={[12, 2.4, -20]} r={1.8} h={5} c="#f4f0e4" seg={10} /><Cone p={[12, 5.4, -20]} r={1.7} h={1.2} c="#8a5a3a" />
    <Box p={[8, 0.4, -4.6]} s={[2.6, 0.12, 0.6]} c="#c8a070" /><Box p={[8, 0.8, -4.4]} s={[2.6, 0.5, 0.1]} c="#c8a070" />
    <Cloud x={-12} y={16} z={-38} s={2} frame={frame} /><Cloud x={10} y={20} z={-40} s={2.4} frame={frame} />
    <Crowd frame={frame} guests={[{ x: -12, z: -3.6, dir: 1, speed: 0.01, s: 0.8, shirt: "#ffb88a" }]} />
  </group>
);

// 15) かき氷の屋台(氷の機械・シロップ・風鈴・夏空)
const KakigoriStall: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#c8b890" />{sunnySky(frame)}{farHills("#7ab8d0", "#a8d4e4")}
    <Box p={[0, 1.2, -6.4]} s={[7, 2.4, 2.2]} c="#c8a070" /><Box p={[0, 3.4, -6.4]} s={[8, 0.3, 3]} c="#4ab8d8" />{[-3, -1, 1, 3].map((x, i) => <Box key={x} p={[x, 3.15, -4.9]} s={[2, 0.5, 0.06]} c={i % 2 ? "#fff" : "#4ab8d8"} />)}
    <Box p={[-1.6, 2.7, -6]} s={[0.9, 0.9, 0.9]} c="#e8e8f0" /><Cone p={[-1.6, 3.4, -6]} r={0.4} h={0.5} c="#f4f8ff" />
    {["#e24a5a", "#4ab8d8", "#f4d040", "#5a9a6a"].map((c, i) => <Cyl key={i} p={[0.4 + i * 0.5, 2.7, -6]} rt={0.14} h={0.6} c={c} />)}
    <Box p={[0, 4.6, -6.3]} s={[4.6, 1.1, 0.08]} c="#fff" /><Box p={[0, 4.6, -6.25]} s={[4.2, 0.7, 0.05]} c="#4ab8d8" />
    {[-5, 5].map((x, i) => <group key={x}><Cyl p={[x, 4.2, -4.6]} rt={0.01} h={0.8} c="#aaa" /><Sph p={[x, 3.6 + Math.sin(frame * 0.08 + i) * 0.04, -4.6]} r={0.28} c="#bfe8ff" e="#bfe8ff" ei={0.4} /></group>)}
    <Bunting x1={-10} x2={10} y={5.8} z={-5.4} />
    <Bench x={-9} z={-4.6} w={2.4} /><Tree x={13} z={-8} s={1.6} />
    <Crowd frame={frame} guests={[{ x: 5.4, z: -4.2, ry: Math.PI, s: 0.8, shirt: "#e8a8b8" }, { x: 12, z: -3.4, dir: -1, speed: 0.01, s: 0.8, shirt: "#8ac0a0" }]} />
  </group>
);

// 16) 七夕の商店街(笹飾り・短冊・提灯・アーケード)
const TanabataStreet: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#a8a09a" />{sunnySky(frame)}
    <Box p={[0, 8.4, -6]} s={[44, 0.3, 6]} c="#8a98a8" />{[-14, -5, 5, 14].map((x) => <Cyl key={x} p={[x, 4.2, -8]} rt={0.18} h={8.4} c="#6a7280" />)}
    {[-16, -7, 2, 11].map((x, i) => <group key={x}><Box p={[x, 2.6, -10]} s={[6, 5.2, 2.4]} c={["#e8d8c0", "#d8e0e8", "#e8c8c8", "#d8e8d0"][i]} /><Box p={[x, 1.8, -8.75]} s={[3.6, 2.4, 0.06]} c="#bfe0f5" /></group>)}
    {[-10, -2, 6, 13].map((x, i) => <group key={x}><Cyl p={[x, 3, -5.4]} rt={0.05} h={6} c="#5a8a4a" rot={[0, 0, 0.08]} />{Array.from({ length: 6 }).map((_, k) => <Box key={k} p={[x + Math.sin(frame * 0.05 + k + i) * 0.1, 1.2 + k * 0.8, -5.2]} s={[0.3, 0.9, 0.02]} c={["#ff8ab0", "#ffe04a", "#7fd8ff", "#c8a8f8", "#8ae0a0"][k % 5]} />)}</group>)}
    {[-8, 0, 8].map((x, i) => <Lantern key={x} x={x} y={6.8} z={-5} c={["#ff5a3a", "#ff8ab0", "#ffe04a"][i]} s={1.0} />)}
    <Bin x={-12.5} z={-4.4} /><Planter x={14.5} z={-4.4} />
    <Crowd frame={frame} guests={[{ x: -13, z: -3.2, dir: 1, speed: 0.01, s: 0.8, shirt: "#e8a8b8" }, { x: 12, z: -3.4, dir: -1, speed: 0.008, s: 0.8, shirt: "#9ab8d8" }]} />
  </group>
);

// 17) カード売り場(グリーティングカードの棚・リボン・小さなギフト)
const CardShop: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#fdf2e8" floor="#d8c8a8" trim="#e8a8b8" />
    {[-12, -5, 2].map((x, i) => <group key={x}><Box p={[x, 3.2, -8.5]} s={[6, 5.6, 0.5]} c="#f4e0d0" />{[0, 1, 2, 3].map((r) => <group key={r}>{Array.from({ length: 6 }).map((_, k) => <Box key={k} p={[x - 2.3 + k * 0.92, 1.5 + r * 1.3, -8.2]} s={[0.7, 1.0, 0.06]} c={["#ff9ab8", "#ffd45e", "#7fd8ff", "#b69cff", "#7fe0a0", "#fff"][(i + r + k) % 6]} />)}</group>)}</group>)}
    <Box p={[9, 1.0, -6]} s={[4, 2.0, 1.2]} c="#c8a070" />{[0, 1, 2].map((k) => <Box key={k} p={[7.8 + k * 1.2, 2.25, -6]} s={[0.8, 0.5, 0.8]} c={["#ff9ab8", "#7fd8ff", "#ffd45e"][k]} />)}
    {[0, 1, 2].map((k) => <Box key={k} p={[7.8 + k * 1.2, 2.25, -5.58]} s={[0.1, 0.5, 0.04]} c="#e24a5a" />)}
    <Box p={[-3, 0.7, -4.8]} s={[3, 1.4, 1]} c="#e8d0b8" /><Box p={[-3, 1.5, -4.8]} s={[1.6, 0.18, 0.7]} c="#fff" rot={[0, 0.2, 0]} />
    <Pend x={-8} z={-5.2} c="#ffb0c8" /><Pend x={4} z={-5.2} c="#ffb0c8" />
    {Array.from({ length: 6 }).map((_, i) => <Box key={i} p={[-9 + i * 2.8, 6.4 + Math.sin(frame * 0.04 + i) * 0.08, -6]} s={[0.4, 0.4, 0.04]} c={["#ff6f9a", "#ffd45e", "#7fd8ff"][i % 3]} rot={[0, 0, 0.785]} />)}
    <Crowd frame={frame} guests={[{ x: 12, z: -4.2, ry: -0.6, s: 0.85, shirt: "#9a8ac0" }]} />
  </group>
);

// 18) 湖畔の桟橋(木の桟橋・ボート・朝もや・山)
const LakesideDock: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#7ab0c8" /><Box p={[0, 8, -42]} s={[120, 30, 0.2]} c="#dcecf6" />
    <Sph p={[-14, -2, -34]} r={13} c="#7a9ab0" sc={[2.4, 1, 1]} /><Sph p={[16, -3, -38]} r={14} c="#6a8aa4" sc={[2.4, 1, 1]} />
    <Box p={[0, 1.6, -26]} s={[120, 3, 0.2]} c="#f4f8fa" op={0.55} />
    <Box p={[0, 0.5, -4.4]} s={[30, 0.2, 3]} c="#a8825a" />{Array.from({ length: 14 }).map((_, i) => <Box key={i} p={[-14.5 + i * 2.2, 0.62, -4.4]} s={[0.06, 0.04, 3]} c="#7a5a3a" />)}
    {[-14, -7, 0, 7, 14].map((x) => <Cyl key={x} p={[x, 0.2, -2.8]} rt={0.1} h={1.2} c="#5a4630" />)}
    <group position={[-7 + Math.sin(frame * 0.03) * 0.15, 0, -9]}><Box p={[0, 0.3, 0]} s={[3.4, 0.5, 1.2]} c="#e8e8f0" /><Box p={[0, 0.58, 0.62]} s={[3.4, 0.1, 0.1]} c="#2a6ab0" /></group>
    <group position={[8 + Math.sin(frame * 0.03 + 2) * 0.15, 0, -11]}><Box p={[0, 0.3, 0]} s={[3, 0.5, 1.1]} c="#f4d8a8" /></group>
    {Array.from({ length: 8 }).map((_, i) => <Box key={i} p={[-16 + i * 4.6, 0.03, -14 - (i % 3) * 3]} s={[3, 0.02, 0.05]} c="#bfe0f5" e="#bfe0f5" ei={0.4} />)}
    <Tree x={-17} z={-6} s={1.8} pine /><Tree x={17} z={-6.5} s={1.6} pine />
    <Lamp x={10} z={-5} glow={0.3} /><Bench x={-10} z={-5.8} w={2.4} />
    <Crowd frame={frame} guests={[{ x: 12.5, z: -3.6, ry: -0.4, s: 0.8, shirt: "#ffb88a" }]} />
  </group>
);

export const P10_PLACES = ["station_rain_exit", "bike_parking", "cake_shop", "zoo_gate", "strawberry_house", "bamboo_path", "hotpot_room", "ryokan_room", "castle_moat", "theater_foyer", "cat_cafe", "stationery_shop", "overlook_parking", "windmill_field", "kakigori_stall", "tanabata_street", "card_shop", "lakeside_dock"] as const;
export type P10Place = (typeof P10_PLACES)[number];

type Look = { bg: string; fog: string; amb: number; ambColor: string; dir: number; dirColor: string; dirPos: V3 };
const NIGHT = (bg: string, amb = 0.95): Look => ({ bg, fog: bg, amb, ambColor: "#b0b8ff", dir: 1.1, dirColor: "#dfe4ff", dirPos: [0, 8, 12] });
const INDOOR = (bg: string, ambColor: string, dirColor: string): Look => ({ bg, fog: bg, amb: 1.0, ambColor, dir: 1.0, dirColor, dirPos: [0, 7, 11] });
const DUSK = (bg: string, fog: string): Look => ({ bg, fog, amb: 0.95, ambColor: "#ffd9c0", dir: 1.2, dirColor: "#ffb888", dirPos: [8, 7, 10] });
const DAY = (bg: string, fog: string): Look => ({ bg, fog, amb: 1.0, ambColor: "#ffffff", dir: 1.4, dirColor: "#fff6e0", dirPos: [-6, 12, 10] });
export const P10_LOOK: Record<P10Place, Look> = {
  station_rain_exit: { bg: "#8a94a4", fog: "#9aa4b4", amb: 0.95, ambColor: "#e8f0ff", dir: 0.9, dirColor: "#dfe8f4", dirPos: [0, 10, 10] },
  bike_parking: DUSK("#f0b098", "#f4c0a8"),
  cake_shop: INDOOR("#fbe4ea", "#fff0f4", "#fff8f0"),
  zoo_gate: DAY("#a8d8fa", "#d0eafa"),
  strawberry_house: DAY("#e8f4f8", "#f4f8fa"),
  bamboo_path: { bg: "#cfe8d0", fog: "#d8ecd8", amb: 0.95, ambColor: "#f0ffe8", dir: 1.1, dirColor: "#f8f4c0", dirPos: [-6, 12, 8] },
  hotpot_room: INDOOR("#5a3a22", "#ffe0b0", "#ffe8c8"),
  ryokan_room: INDOOR("#e8dcc0", "#fff4e0", "#fff8e8"),
  castle_moat: DAY("#a8d8fa", "#d0eafa"),
  theater_foyer: INDOOR("#2a1018", "#ffd8b0", "#ffe8c8"),
  cat_cafe: INDOOR("#f4e8d4", "#fff4e0", "#fff8ec"),
  stationery_shop: INDOOR("#f4f0e4", "#ffffff", "#fff8ec"),
  overlook_parking: NIGHT("#0c0c26", 0.95),
  windmill_field: DAY("#a8d8fa", "#d0eafa"),
  kakigori_stall: DAY("#9ad8f8", "#c8eafa"),
  tanabata_street: DAY("#bfe6fa", "#dcf0fa"),
  card_shop: INDOOR("#fdf2e8", "#fff4f0", "#fff8f0"),
  lakeside_dock: { bg: "#dcecf6", fog: "#e4f0f8", amb: 1.0, ambColor: "#f0f8ff", dir: 1.0, dirColor: "#fff0d8", dirPos: [8, 8, 10] },
};
export const Backdrop10: React.FC<{ place: P10Place; frame: number }> = ({ place, frame }) => {
  switch (place) {
    case "station_rain_exit": return <StationRainExit frame={frame} />;
    case "bike_parking": return <BikeParking frame={frame} />;
    case "cake_shop": return <CakeShop frame={frame} />;
    case "zoo_gate": return <ZooGate frame={frame} />;
    case "strawberry_house": return <StrawberryHouse frame={frame} />;
    case "bamboo_path": return <BambooPath frame={frame} />;
    case "hotpot_room": return <HotpotRoom frame={frame} />;
    case "ryokan_room": return <RyokanRoom frame={frame} />;
    case "castle_moat": return <CastleMoat frame={frame} />;
    case "theater_foyer": return <TheaterFoyer frame={frame} />;
    case "cat_cafe": return <CatCafe frame={frame} />;
    case "stationery_shop": return <StationeryShop frame={frame} />;
    case "overlook_parking": return <OverlookParking frame={frame} />;
    case "windmill_field": return <WindmillField frame={frame} />;
    case "kakigori_stall": return <KakigoriStall frame={frame} />;
    case "tanabata_street": return <TanabataStreet frame={frame} />;
    case "card_shop": return <CardShop frame={frame} />;
    case "lakeside_dock": return <LakesideDock frame={frame} />;
  }
};
