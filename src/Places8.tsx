// 20261212_001「嬉しい報告への返し方」用の場所セット(18か所・すべて新しい場所)。
// 各場所に: 空/遠景・中景・手前の小道具・人の気配 を入れる。
import React from "react";
import { Box, Cyl, Sph, Cone, Ground, Tree, Hedge, Bench, Vending, Bin, Lamp, Kiosk, Bunting, Fence, Cloud, Crowd, sunnySky, farHills } from "./Places2";
import { Bld, Skyline, Stars, Moon, Lantern, Planter, Bicycle, rnd } from "./Places3";
import { Room, Win, Pend, Ceil, Steam } from "./Places7";

type V3 = [number, number, number];

// 1) 夕焼けの歩道橋(下に線路と電車、遠くに街)
const FootbridgeDusk: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#6a5a6a" />
    <Sph p={[-6, 5, -46]} r={6} c="#ffd08a" e="#ff9a4a" ei={1.4} />
    <Cloud x={-14} y={14} z={-40} s={2.2} frame={frame} c="#ffc0a0" /><Cloud x={12} y={18} z={-42} s={2.6} frame={frame} c="#f4a8a0" />
    <Skyline z={-34} n={12} seed={7} c="#6a5078" lit={0.5} h0={5} />
    <Box p={[0, 0.05, -12]} s={[60, 0.1, 6]} c="#4a4048" />
    {[-1, 0, 1].map((k) => <Box key={k} p={[0, 0.14, -13.5 + k * 1.4]} s={[60, 0.05, 0.12]} c="#b0a8b0" />)}
    {Array.from({ length: 30 }).map((_, i) => <Box key={i} p={[-29 + i * 2, 0.1, -12]} s={[0.4, 0.06, 4]} c="#5a4a40" />)}
    {(() => { const x = ((frame * 0.12 + 40) % 90) - 45; return <group>{[0, 1, 2].map((k) => <group key={k}><Box p={[x - k * 4.3, 1.5, -12.5]} s={[4.1, 2.6, 2.2]} c="#e8e4dc" /><Box p={[x - k * 4.3, 2.0, -11.35]} s={[3.4, 0.9, 0.05]} c="#ffe9a8" e="#ffe9a8" ei={0.9} /><Box p={[x - k * 4.3, 0.9, -11.38]} s={[4.1, 0.35, 0.05]} c="#e24a5a" /></group>)}</group>; })()}
    {[-22, -10, 2, 14, 26].map((x) => <group key={x}><Cyl p={[x, 4.5, -8.5]} rt={0.1} h={9} c="#4a4a52" /><Box p={[x, 8.6, -8.5]} s={[2.4, 0.1, 0.1]} c="#4a4a52" /></group>)}
    <Box p={[0, 0.06, -3.2]} s={[44, 0.12, 3.4]} c="#a08a7a" /><Fence x1={-20} x2={20} z={-4.9} h={1.3} c="#c8c0c8" />
    <Box p={[0, 0.08, -3.2]} s={[44, 0.04, 0.12]} c="#e8d8a8" />
    <Lamp x={-8} z={-5.2} glow={0.5} /><Lamp x={9} z={-5.2} glow={0.5} />
    <Crowd frame={frame} guests={[{ x: 0, z: -3.4, dir: 1, speed: 0.012, s: 0.8, shirt: "#9a8ac0" }]} />
  </group>
);

// 2) 夜のコインランドリー(洗濯機の列・ベンチ・かご)
const Laundromat: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#e8f0f0" floor="#8a9aa0" trim="#4a6a78" />
    <Win x={-10} y={5} z={-8.7} w={5} h={3.2} c="#10143a" e={0.4} fr="#4a6a78" />
    {Array.from({ length: 6 }).map((_, i) => <group key={i}>
      <Box p={[-1 + i * 2.6, 1.3, -8]} s={[2.2, 2.6, 1.6]} c={i % 2 ? "#f4f4f8" : "#dcecf8"} />
      <Cyl p={[-1 + i * 2.6, 1.4, -7.15]} rt={0.8} h={0.2} c="#aab4c0" rot={[Math.PI / 2, 0, 0]} />
      <Cyl p={[-1 + i * 2.6, 1.4, -7.05]} rt={0.62} h={0.1} c={["#7fd8ff", "#ffb0c0", "#ffe08a"][i % 3]} rot={[Math.PI / 2, 0, frame * 0.05 * (i % 2 ? 1 : -1)]} e={["#7fd8ff", "#ffb0c0", "#ffe08a"][i % 3]} ei={0.4} />
      <Box p={[-1 + i * 2.6, 2.3, -7.18]} s={[1.6, 0.25, 0.04]} c="#2a3a4a" e="#6aff9a" ei={0.7} />
    </group>)}
    <Box p={[-7, 0.35, -6.4]} s={[4.2, 0.12, 1.0]} c="#d8d0c0" /><Box p={[-7, 0.2, -6.4]} s={[4, 0.4, 0.8]} c="#8a7a68" />
    <Box p={[-5.2, 1.2, -6.4]} s={[0.9, 0.7, 0.7]} c="#f08ab0" /><Box p={[-8.4, 1.0, -6.4]} s={[0.9, 0.5, 0.7]} c="#7ab0f0" />
    <Vending x={-13.5} z={-8} c="#4a8ad8" />
    <Box p={[12, 3.5, -8.6]} s={[3, 1.6, 0.06]} c="#fff8e0" /><Box p={[12, 3.5, -8.55]} s={[2.4, 0.2, 0.04]} c="#e24a5a" />
    <Ceil xs={[-10, -3, 4, 11]} />
    <Crowd frame={frame} guests={[{ x: 8.5, z: -5.2, ry: Math.PI, s: 0.85, shirt: "#8ac0a0" }]} />
  </group>
);

// 3) 縁側(障子・庭の松と石灯籠・風鈴・お茶)
const Engawa: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#b8a888" />{sunnySky(frame)}{farHills("#9cc2a0", "#b4d4b0")}
    <Box p={[0, 0.5, -8.4]} s={[40, 1.0, 3.6]} c="#a8764a" />
    {Array.from({ length: 14 }).map((_, i) => <Box key={i} p={[-15 + i * 2.3, 1.02, -8.4]} s={[0.05, 0.02, 3.6]} c="#8a5a36" />)}
    {[-12, -4, 4, 12].map((x) => <group key={x}><Box p={[x, 3.6, -10.4]} s={[7.4, 5.0, 0.15]} c="#fffdf4" />{[0, 1, 2, 3, 4].map((k) => <Box key={k} p={[x - 3 + k * 1.5, 3.6, -10.3]} s={[0.06, 5.0, 0.05]} c="#8a6a46" />)}{[0, 1, 2, 3].map((k) => <Box key={"h" + k} p={[x, 1.7 + k * 1.3, -10.3]} s={[7.4, 0.06, 0.05]} c="#8a6a46" />)}</group>)}
    <Box p={[0, 6.4, -9]} s={[40, 0.5, 4.2]} c="#5a3a22" />
    <Tree x={-9} z={-3.4} s={1.6} pine /><Tree x={11} z={-3.2} s={1.3} c="#e8603a" />
    <Box p={[-3.6, 0.35, -3.4]} s={[0.9, 0.7, 0.9]} c="#a8a8a0" /><Box p={[-3.6, 0.95, -3.4]} s={[0.5, 0.5, 0.5]} c="#8a8a84" /><Box p={[-3.6, 1.35, -3.4]} s={[1.1, 0.2, 1.1]} c="#a8a8a0" /><Cone p={[-3.6, 1.7, -3.4]} r={0.7} h={0.5} c="#8a8a84" seg={4} />
    {Array.from({ length: 5 }).map((_, i) => <Sph key={i} p={[-1 + i * 1.6, 0.06, -2.4 - (i % 2) * 0.8]} r={0.34} c="#b8b0a0" sc={[1.2, 0.4, 1]} />)}
    <group position={[5.6, 5.4, -6.6]} rotation={[0, 0, Math.sin(frame * 0.09) * 0.12]}><Cyl p={[0, -0.2, 0]} rt={0.01} h={0.4} c="#888" seg={4} /><Sph p={[0, -0.6, 0]} r={0.3} c="#bfe8ff" sc={[1, 0.8, 1]} /><Box p={[0, -1.2, 0]} s={[0.04, 0.8, 0.02]} c="#ffd0e0" /></group>
    <Box p={[8.6, 1.08, -7]} s={[1.6, 0.1, 1.0]} c="#4a3a2a" /><Cyl p={[8.2, 1.3, -7]} rt={0.18} h={0.3} c="#f4f4f4" /><Cyl p={[8.9, 1.3, -7]} rt={0.18} h={0.3} c="#f4f4f4" /><Steam x={8.2} y={1.5} z={-7} frame={frame} n={2} />
  </group>
);

// 4) 図書館の閲覧室(高い本棚・緑のランプの机・はしご・地球儀)
const LibraryRoom: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#7a5a3a" floor="#8a6a48" trim="#3a2412" />
    {[-12, -6, 0, 6, 12].map((x, i) => <group key={x}>
      <Box p={[x, 3.6, -8.4]} s={[4.6, 7.2, 0.8]} c="#5a3a22" />
      {[0, 1, 2, 3, 4].map((r) => <group key={r}><Box p={[x, 1.2 + r * 1.3, -7.95]} s={[4.2, 0.08, 0.5]} c="#8a6a46" />{Array.from({ length: 9 }).map((__, k) => <Box key={k} p={[x - 1.8 + k * 0.45, 1.65 + r * 1.3, -7.95]} s={[0.32, 0.72 + rnd(i * 50 + r * 9 + k) * 0.2, 0.4]} c={["#8a2a3a", "#2a5a8a", "#4a8a5a", "#c8a040", "#6a4a8a"][(k + r + i) % 5]} />)}</group>)}
    </group>)}
    <Box p={[-3, 3.6, -7.4]} s={[0.1, 7, 0.1]} c="#c8a878" rot={[0, 0, 0.12]} /><Box p={[-2.5, 3.6, -7.4]} s={[0.1, 7, 0.1]} c="#c8a878" rot={[0, 0, 0.12]} />
    {[-5, 6].map((x) => <group key={x}><Box p={[x, 0.85, -5.4]} s={[4.2, 0.14, 1.8]} c="#a8825a" />{[-1.9, 1.9].map((dx) => <Box key={dx} p={[x + dx, 0.4, -5.4]} s={[0.12, 0.8, 1.6]} c="#6a4a2a" />)}<Cyl p={[x - 1, 1.5, -5.4]} rt={0.4} rb={0.1} h={0.5} c="#2a7a4a" e="#ffe08a" ei={0.5} /><Box p={[x + 0.6, 0.98, -5.4]} s={[0.9, 0.06, 0.7]} c="#f8f4e8" /></group>)}
    <Sph p={[11, 1.3, -4.6]} r={0.55} c="#4a7ac8" /><Cyl p={[11, 0.4, -4.6]} rt={0.1} rb={0.3} h={0.8} c="#8a6a46" />
    <Pend x={-9} z={-4} c="#2a7a4a" /><Pend x={1} z={-4} c="#2a7a4a" /><Pend x={9} z={-4} c="#2a7a4a" />
    <Crowd frame={frame} guests={[{ x: -5, z: -4.2, ry: Math.PI, s: 0.8, shirt: "#e8c8a0" }]} />
  </group>
);

// 5) アイスリンク(白い氷・フェンス・観客席・照明)
const IceRink: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#dff0fa" />
    <Box p={[0, 4, -16]} s={[50, 8, 0.4]} c="#2a4a7a" /><Box p={[0, 3, -15.7]} s={[40, 0.5, 0.05]} c="#ffe08a" e="#ffe08a" ei={0.7} />
    {Array.from({ length: 5 }).map((_, r) => <Box key={r} p={[0, 0.5 + r * 0.55, -13.2 - r * 0.7]} s={[40, 0.4, 0.8]} c={r % 2 ? "#e24a5a" : "#3b8be0"} />)}
    <Fence x1={-18} x2={18} z={-9.2} h={1.2} c="#f4f4f4" /><Box p={[0, 1.2, -9.2]} s={[36, 0.1, 0.2]} c="#e24a5a" />
    {[-12, -4, 4, 12].map((x) => <group key={x}><Cyl p={[x, 9.4, -9]} rt={0.05} h={2} c="#444" /><Box p={[x, 8.3, -9]} s={[2.4, 0.3, 0.8]} c="#ffffff" e="#e8f4ff" ei={1.6} /></group>)}
    {Array.from({ length: 4 }).map((_, i) => <Box key={i} p={[-10 + i * 7, 0.01, -3 + (i % 2)]} s={[3.5, 0.01, 0.06]} c="#bcd8ea" rot={[0, 0.12 * (i - 1.5), 0]} />)}
    <Crowd frame={frame} guests={[{ x: -8, z: -6.4, dir: 1, speed: 0.016, s: 0.8, shirt: "#e24a5a" }, { x: 6, z: -7.2, dir: -1, speed: 0.012, s: 0.75, shirt: "#ffb04a" }, { x: 12, z: -12, ry: 0, s: 0.8, shirt: "#9ab8d8" }]} />
  </group>
);

// 6) 路面電車の停留所(屋根つきホーム・レール・電車・架線)
const TramStop: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#8a8a90" />{sunnySky(frame)}
    <Bld x={-14} z={-22} w={8} h={11} c="#e8c8a0" wc="#9ac8e8" roof="#a86a4a" /><Bld x={-3} z={-24} w={7} h={14} c="#c8d4e0" /><Bld x={9} z={-22} w={9} h={10} c="#e8b8a0" roof="#8a5a4a" /><Bld x={21} z={-24} w={7} h={13} c="#d8e0c8" />
    <Box p={[0, 0.04, -9]} s={[50, 0.08, 4]} c="#5a5a62" />{[-8.8, -9.2].map((z) => <Box key={z} p={[0, 0.12, z + 0.1]} s={[50, 0.05, 0.1]} c="#d0d0d8" />)}
    {(() => { const x = ((frame * 0.03 + 30) % 80) - 40; return <group><Box p={[x, 1.7, -9]} s={[6.4, 2.8, 2.2]} c="#3a9a6a" /><Box p={[x, 2.2, -7.88]} s={[5.6, 1.1, 0.05]} c="#bfe8ff" /><Box p={[x, 0.9, -7.88]} s={[6.4, 0.2, 0.05]} c="#f4f0d8" /><Box p={[x, 3.4, -9]} s={[0.1, 0.6, 0.1]} c="#333" /></group>; })()}
    {[-16, -6, 4, 14].map((x) => <Box key={x} p={[x, 4.6, -9]} s={[0.1, 0.1, 0.1]} c="#333" />)}
    <Box p={[0, 5.2, -9]} s={[60, 0.04, 0.04]} c="#333" />
    <Box p={[0, 0.14, -4.8]} s={[14, 0.28, 3]} c="#c8c0b0" /><Box p={[0, 3.2, -4.8]} s={[14.6, 0.2, 3.4]} c="#3a9a6a" />{[-6.6, 6.6].map((x) => <Box key={x} p={[x, 1.7, -3.4]} s={[0.14, 3.0, 0.14]} c="#4a4a52" />)}
    <Bench x={-2} z={-5} w={3} /><Cyl p={[8.5, 1.6, -5]} rt={0.06} h={3.2} c="#4a4a52" /><Box p={[8.5, 3.0, -5]} s={[1.6, 0.9, 0.1]} c="#fff8e0" /><Box p={[8.5, 3.0, -4.94]} s={[1.2, 0.3, 0.04]} c="#3a9a6a" />
    <Crowd frame={frame} guests={[{ x: -5, z: -4.6, ry: Math.PI, s: 0.85, shirt: "#e8a8b8" }, { x: 5, z: -4.4, ry: Math.PI, s: 0.85, shirt: "#9ab8d8" }]} />
  </group>
);

// 7) ピクニックの丘(チェックのレジャーシート・バスケット・風船・凧)
const PicnicHill: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#7ec06a" />{sunnySky(frame)}{farHills("#8cc08c", "#a4d4a0")}
    <Sph p={[0, -6, -14]} r={12} c="#8ad070" sc={[2.6, 0.7, 1]} /><Sph p={[16, -5, -20]} r={10} c="#76bc62" sc={[2.2, 0.6, 1]} />
    <Tree x={-14} z={-12} s={2} c="#4fa050" /><Tree x={14} z={-11} s={1.7} c="#6fc060" />
    {Array.from({ length: 6 }).map((_, i) => Array.from({ length: 6 }).map((__, k) => <Box key={i * 6 + k} p={[-3 + i * 0.9, 0.03, -5.8 + k * 0.7]} s={[0.9, 0.03, 0.7]} c={(i + k) % 2 ? "#e24a5a" : "#fff4f4"} />))}
    <Box p={[-1.2, 0.35, -5.2]} s={[0.9, 0.5, 0.6]} c="#b9824f" /><Sph p={[0.8, 0.3, -4.4]} r={0.25} c="#e24a5a" /><Sph p={[1.3, 0.28, -4.6]} r={0.22} c="#ffd45e" />
    {[[-9, "#ff6f9a"], [-7.4, "#ffd45e"], [8, "#7fd8ff"], [9.6, "#b69cff"]].map(([x, c], i) => <group key={i}><Sph p={[x as number, 4.6 + Math.sin(frame * 0.05 + i) * 0.3, -6]} r={0.7} c={c as string} sc={[1, 1.2, 1]} /><Box p={[x as number, 2.4 + Math.sin(frame * 0.05 + i) * 0.3, -6]} s={[0.02, 3.6, 0.02]} c="#eee" /></group>)}
    <Box p={[11, 11 + Math.sin(frame * 0.03) * 0.6, -14]} s={[1.4, 1.4, 0.05]} c="#ff5a4a" rot={[0, 0, Math.PI / 4]} />
    <Bunting x1={-14} x2={14} y={6} z={-9} sag={0.8} n={22} />
    <Crowd frame={frame} guests={[{ x: -12, z: -8, ry: 0.4, s: 0.8, shirt: "#ffb88a" }, { x: 12, z: -7, ry: -0.4, s: 0.8, shirt: "#8ac0a0" }]} />
  </group>
);

// 8) 雪の夜(降る雪・雪だるま・白い杉・あかりの家)
const SnowNight: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#eef4fa" /><Stars frame={frame} n={40} /><Moon x={14} y={17} />
    {[-16, -6, 5, 16].map((x, i) => <group key={x}><Box p={[x, 2.2, -18 - (i % 2) * 3]} s={[6, 4.4, 4]} c="#b8a89a" /><Box p={[x, 5.0, -18 - (i % 2) * 3]} s={[6.8, 1.4, 4.6]} c="#f4f8fc" /><Box p={[x - 1, 2.4, -15.9 - (i % 2) * 3]} s={[1.2, 1.2, 0.05]} c="#ffd98a" e="#ffd98a" ei={1.2} /><Box p={[x + 1.6, 2.4, -15.9 - (i % 2) * 3]} s={[1.2, 1.2, 0.05]} c="#ffd98a" e="#ffd98a" ei={1.0} /></group>)}
    {[-11, 1, 11, 20, -21].map((x, i) => <group key={x} position={[x, 0, -11 - (i % 2) * 2]}><Cone p={[0, 2.4, 0]} r={1.5} h={4} c="#2a5a4a" /><Cone p={[0, 3.2, 0]} r={1.1} h={2.2} c="#f4f8fc" /></group>)}
    <Sph p={[8, 0.7, -5]} r={0.8} c="#ffffff" /><Sph p={[8, 1.7, -5]} r={0.55} c="#ffffff" /><Cone p={[8, 1.72, -4.5]} r={0.08} h={0.4} c="#ff8a3a" /><Box p={[8, 2.3, -5]} s={[0.8, 0.12, 0.4]} c="#e24a5a" />
    <Lamp x={-7} z={-6} glow={0.9} /><Lamp x={14} z={-6} glow={0.9} />
    {Array.from({ length: 60 }).map((_, i) => <Sph key={i} p={[-24 + rnd(i) * 48, 18 - ((frame * (0.05 + rnd(i + 5) * 0.05) + rnd(i * 3) * 18) % 18), -2 - rnd(i * 7) * 16]} r={0.1} c="#ffffff" e="#ffffff" ei={0.8} />)}
    <Crowd frame={frame} guests={[{ x: -2, z: -8, ry: Math.PI / 2, s: 0.8, shirt: "#e24a5a" }]} />
  </group>
);

// 9) 霧の桟橋(木の桟橋・ロープ・小舟・ぼんやりした灯台)
const FoggyPier: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#8a9aa8" />
    <Box p={[0, -0.05, -20]} s={[120, 0.1, 40]} c="#7a8a9a" />
    <Cyl p={[18, 6, -34]} rt={1.2} rb={1.6} h={12} c="#c8ccd4" /><Sph p={[18, 12.5, -34]} r={1.2} c="#fff2c2" e="#ffd37a" ei={1.2} />
    <Box p={[0, 0.5, -6]} s={[44, 0.25, 4.4]} c="#8a6a4a" />{Array.from({ length: 16 }).map((_, i) => <Box key={i} p={[-18 + i * 2.4, 0.64, -6]} s={[0.06, 0.02, 4.4]} c="#5a4a36" />)}
    {[-16, -8, 0, 8, 16].map((x) => <group key={x}><Cyl p={[x, 1.4, -8]} rt={0.18} h={2.0} c="#5a4a36" /><Cyl p={[x, 1.4, -4]} rt={0.18} h={1.4} c="#5a4a36" /></group>)}
    <Box p={[0, 1.8, -8]} s={[32, 0.05, 0.05]} c="#e8dcc0" />
    {[-12, -2, 9].map((x, i) => <group key={x} position={[x, Math.sin(frame * 0.05 + i) * 0.05, -13 - i * 2]}><Box p={[0, 0.2, 0]} s={[3, 0.5, 1.2]} c={["#e24a5a", "#3b8be0", "#f4f4f4"][i]} /><Cyl p={[0, 2.0, 0]} rt={0.05} h={3} c="#ddd" /><Box p={[0.6, 2.2, 0]} s={[1.2, 1.6, 0.03]} c="#f4f4f4" /></group>)}
    <Lantern x={-9} y={3.4} z={-6} c="#ffb04a" s={1.3} /><Lantern x={7} y={3.4} z={-6} c="#ffb04a" s={1.3} />
    {Array.from({ length: 5 }).map((_, i) => <Sph key={i} p={[-18 + i * 9 + Math.sin(frame * 0.01 + i) * 2, 3.2 + (i % 2), -10 - i]} r={3} c="#e8eef4" sc={[2.4, 0.5, 0.4]} e="#e8eef4" ei={0.2} />)}
    <Crowd frame={frame} guests={[{ x: 12, z: -4.6, ry: Math.PI, s: 0.8, shirt: "#f0c04a" }]} />
  </group>
);

// 10) ゲームセンター(クレーンゲームの列・ネオン・縞のカーペット)
const Arcade: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#1a1030" floor="#2a2048" trim="#ff4a9a" />
    {Array.from({ length: 12 }).map((_, i) => <Box key={i} p={[-16 + i * 3, 0.02, -4]} s={[0.15, 0.02, 14]} c={["#6a4aff", "#ff4a9a", "#4affd8"][i % 3]} e={["#6a4aff", "#ff4a9a", "#4affd8"][i % 3]} ei={0.4} />)}
    {Array.from({ length: 5 }).map((_, i) => <group key={i}>
      <Box p={[-12 + i * 5.6, 1.6, -8]} s={[3.2, 3.2, 2.2]} c={["#e24a5a", "#3b8be0", "#e8a33a", "#7a4ad8", "#3aa86a"][i]} />
      <Box p={[-12 + i * 5.6, 2.1, -6.88]} s={[2.6, 1.8, 0.06]} c="#bfe8ff" op={0.45} />
      {Array.from({ length: 7 }).map((__, k) => <Sph key={k} p={[-13.1 + i * 5.6 + (k % 4) * 0.7, 1.4 + Math.floor(k / 4) * 0.5, -7.2]} r={0.3} c={["#ff6f9a", "#ffd45e", "#7fd8ff", "#b6ff9c"][(k + i) % 4]} />)}
      <Box p={[-12 + i * 5.6, 3.5, -8]} s={[3.2, 0.5, 2.2]} c="#ffe08a" e="#ffe08a" ei={0.9} />
    </group>)}
    <Box p={[0, 7, -8.5]} s={[30, 0.4, 0.1]} c="#ff4a9a" e="#ff4a9a" ei={1.2 + Math.sin(frame * 0.2) * 0.4} /><Box p={[0, 6.2, -8.5]} s={[22, 0.3, 0.1]} c="#4affd8" e="#4affd8" ei={1.0} />
    <Ceil xs={[-10, -3, 4, 11]} />
    <Crowd frame={frame} guests={[{ x: -6.5, z: -5.2, ry: Math.PI, s: 0.85, shirt: "#e8a8e8" }, { x: 10, z: -5.4, ry: Math.PI, s: 0.85, shirt: "#9ae0c8" }]} />
  </group>
);

// 11) 温室(ガラスの屋根・ヤシと花・小さな噴水)
const Greenhouse: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#d8c8a8" />
    <Box p={[0, 10, -10]} s={[44, 0.3, 14]} c="#bfe8d8" op={0.35} />
    {Array.from({ length: 9 }).map((_, i) => <Box key={i} p={[-20 + i * 5, 5, -10.6]} s={[0.15, 10, 0.15]} c="#f4f4f4" />)}
    {[0, 1, 2].map((r) => <Box key={r} p={[0, 2 + r * 3.4, -10.6]} s={[44, 0.1, 0.1]} c="#f4f4f4" />)}
    <Box p={[0, 5, -10.8]} s={[44, 10, 0.05]} c="#cfeedd" op={0.3} />
    {[-14, -6, 12, 18].map((x, i) => <group key={x} position={[x, 0, -8.4]}><Cyl p={[0, 2.2, 0]} rt={0.18} rb={0.26} h={4.4} c="#8a6a46" />{[0, 1, 2, 3, 4, 5].map((k) => <Box key={k} p={[Math.cos(k * 1.05) * 1.1, 4.6 - (k % 2) * 0.3, Math.sin(k * 1.05) * 0.4]} s={[2.4, 0.1, 0.6]} c={i % 2 ? "#3a9a4a" : "#4aaa5a"} rot={[0, k * 1.05, 0.5 - (k % 2) * 0.5]} />)}</group>)}
    {Array.from({ length: 14 }).map((_, i) => <group key={i}><Cyl p={[-18 + i * 2.7, 0.3, -6.4]} rt={0.3} rb={0.24} h={0.6} c="#b86a46" /><Sph p={[-18 + i * 2.7, 0.8, -6.4]} r={0.35} c={["#ff6f9a", "#ffd45e", "#b69cff", "#ff8a4a", "#ffffff"][i % 5]} /></group>)}
    <Cyl p={[2, 0.35, -5.6]} rt={1.5} h={0.7} c="#c8c8c0" /><Cyl p={[2, 0.72, -5.6]} rt={1.3} h={0.1} c="#7ad0f0" /><Cyl p={[2, 1.3, -5.6]} rt={0.12} h={1.2} c="#c8c8c0" />
    {Array.from({ length: 6 }).map((_, i) => <Sph key={i} p={[2 + Math.sin(i * 1.4) * 0.6, 1.9 - ((frame * 0.02 + i / 6) % 1) * 0.9, -5.6 + Math.cos(i * 1.4) * 0.6]} r={0.06} c="#bfeaff" e="#bfeaff" ei={0.6} />)}
    <Bench x={-10} z={-5} w={3} /><Cyl p={[8, 6.6, -6]} rt={0.01} h={1.2} c="#444" seg={4} /><Cyl p={[8, 5.8, -6]} rt={0.4} rb={0.26} h={0.6} c="#b86a46" /><Sph p={[8, 5.4, -6]} r={0.6} c="#4aaa5a" />
    <Crowd frame={frame} guests={[{ x: -3, z: -3.6, dir: 1, speed: 0.01, s: 0.8, shirt: "#e8b86a" }]} />
  </group>
);

// 12) 朝のベランダ(物干し・植木鉢・街並み・鳥)
const BalconyMorning: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#b8aa98" />{sunnySky(frame)}
    <Skyline z={-30} n={14} seed={3} c="#b8c4d8" lit={0} h0={6} />
    <Bld x={-12} z={-14} w={7} h={9} c="#e8d8c0" roof="#a86a4a" /><Bld x={12} z={-15} w={8} h={11} c="#d8e0d0" />
    <Box p={[0, 0.12, -6]} s={[44, 0.24, 5.4]} c="#c8b8a0" /><Box p={[0, 1.2, -8.6]} s={[44, 0.1, 0.12]} c="#f4f4f4" />{Array.from({ length: 30 }).map((_, i) => <Box key={i} p={[-20 + i * 1.4, 0.65, -8.6]} s={[0.06, 1.1, 0.06]} c="#f4f4f4" />)}
    <Box p={[0, 4.6, -8.2]} s={[26, 0.05, 0.05]} c="#8a8a8a" />{[-10, -6, -2, 2, 6, 10].map((x, i) => <Box key={x} p={[x, 3.9 + Math.sin(frame * 0.05 + i) * 0.04, -8.2]} s={[2.0, 1.4, 0.06]} c={["#ffffff", "#bfe0ff", "#ffd0e0", "#fff2a0", "#c8f0d0", "#ffffff"][i]} />)}
    {[-15, 15].map((x) => <Cyl key={x} p={[x, 2.4, -8.2]} rt={0.1} h={4.8} c="#8a8a8a" />)}
    <Planter x={-17} z={-7} c="#4aaa5a" s={1.4} /><Planter x={17} z={-7} c="#ff8aa8" s={1.3} /><Planter x={-14} z={-7.4} c="#5fbf6a" />
    <Box p={[12, 0.6, -6.4]} s={[2, 0.12, 2]} c="#a8825a" /><Box p={[12, 1.2, -6.4]} s={[1.2, 0.08, 1.2]} c="#a8825a" /><Cyl p={[12, 0.9, -6.4]} rt={0.5} h={0.04} c="#f4f0e8" />
    {[0, 1, 2].map((i) => <group key={i} position={[(((frame * 0.03 + i * 20) % 60) - 30), 12 + i * 2 + Math.sin(frame * 0.2 + i) * 0.3, -20]}><Box p={[-0.3, 0, 0]} s={[0.6, 0.06, 0.1]} c="#333" rot={[0, 0, 0.5 + Math.sin(frame * 0.4 + i) * 0.4]} /><Box p={[0.3, 0, 0]} s={[0.6, 0.06, 0.1]} c="#333" rot={[0, 0, -0.5 - Math.sin(frame * 0.4 + i) * 0.4]} /></group>)}
    <Crowd frame={frame} guests={[{ x: 5, z: -5.2, ry: Math.PI, s: 0.9, shirt: "#fff2d8" }]} />
  </group>
);

// 13) 居酒屋のカウンター(赤ちょうちん・暖簾・一升瓶の棚・品書き)
const Izakaya: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#5a3a24" floor="#6a4a30" trim="#2a1608" />
    {Array.from({ length: 10 }).map((_, i) => <Box key={i} p={[-17 + i * 3.8, 4, -8.6]} s={[0.1, 7.6, 0.06]} c="#4a2e1a" />)}
    <Box p={[-8, 5.2, -8.5]} s={[8, 0.1, 0.5]} c="#8a6a46" /><Box p={[-8, 2.8, -8.5]} s={[8, 0.1, 0.5]} c="#8a6a46" />
    {Array.from({ length: 8 }).map((_, i) => <Cyl key={i} p={[-11 + i * 1.0, 5.9, -8.4]} rt={0.18} h={1.4} c={["#3a7a4a", "#f4f4e8", "#7a4a2a"][i % 3]} />)}
    {Array.from({ length: 8 }).map((_, i) => <Cyl key={i} p={[-11 + i * 1.0, 3.5, -8.4]} rt={0.16} h={1.2} c={["#c8a040", "#f4f4e8", "#3a5a8a"][i % 3]} />)}
    {[0, 1, 2, 3].map((i) => <Box key={i} p={[6 + (i % 2) * 2.6, 5.6 - Math.floor(i / 2) * 1.8, -8.5]} s={[2.2, 1.2, 0.05]} c="#f4ecd0" />)}
    <Box p={[0, 1.2, -5.8]} s={[22, 0.2, 1.8]} c="#a8825a" /><Box p={[0, 0.6, -5.8]} s={[21.6, 1.2, 1.6]} c="#4a2e1a" />
    {[-6, -3, 0, 3, 6, 9].map((x) => <Cyl key={x} p={[x, 0.75, -3.6]} rt={0.4} h={0.1} c="#6a2a1a" />)}
    {[-6, -3, 0, 3, 6, 9].map((x) => <Cyl key={"s" + x} p={[x, 0.4, -3.6]} rt={0.06} h={0.8} c="#3a2412" />)}
    <Box p={[-10, 7, -6]} s={[6, 1.3, 0.05]} c="#f4f4f4" /><Box p={[-10, 6.2, -6]} s={[1.2, 1.3, 0.05]} c="#2a3a6a" /><Box p={[-8.2, 6.2, -6]} s={[1.2, 1.3, 0.05]} c="#2a3a6a" /><Box p={[-11.8, 6.2, -6]} s={[1.2, 1.3, 0.05]} c="#2a3a6a" />
    {[-4, 2, 8, 13].map((x, i) => <Lantern key={x} x={x} y={6.4} z={-5} c="#ff3a2a" s={1.3 + (i % 2) * 0.2} />)}
    <Steam x={4} y={1.5} z={-5.8} frame={frame} n={3} />
    <Crowd frame={frame} guests={[{ x: -1.5, z: -7, ry: 0, s: 0.9, shirt: "#f4f4f4" }]} />
  </group>
);

// 14) ボウリング場(レーンとピン・ネオンの天井・スコア画面)
const BowlingAlley: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#14183a" floor="#2a2a4a" trim="#4affd8" />
    {[-9, -3, 3, 9].map((x, i) => <group key={x}>
      <Box p={[x, 0.06, -10]} s={[2.6, 0.12, 16]} c="#d8a868" />
      {[-1.4, 1.4].map((dx) => <Box key={dx} p={[x + dx, 0.08, -10]} s={[0.4, 0.14, 16]} c="#3a3a4a" />)}
      {[0, 1, 2, 3].map((r) => Array.from({ length: r + 1 }).map((__, k) => <Cyl key={r * 10 + k} p={[x + (k - r / 2) * 0.42, 0.5, -16 - r * 0.3]} rt={0.1} rb={0.14} h={0.9} c="#ffffff" />))}
      <Box p={[x, 6.4, -15]} s={[2.6, 1.4, 0.1]} c="#10143a" e={["#ff4a9a", "#4affd8", "#ffe04a", "#6a8aff"][i]} ei={0.9} />
      <Sph p={[x + 0.6, 0.3, -3.4]} r={0.3} c={["#e24a5a", "#3b8be0", "#3aa86a", "#e8a33a"][i]} />
    </group>)}
    <Box p={[0, 7.4, -8]} s={[36, 0.2, 0.2]} c="#ff4a9a" e="#ff4a9a" ei={1.3 + Math.sin(frame * 0.15) * 0.4} /><Box p={[0, 7.0, -4]} s={[36, 0.2, 0.2]} c="#4affd8" e="#4affd8" ei={1.1} />
    <Box p={[-15, 0.4, -4.4]} s={[3.6, 0.8, 1.2]} c="#e24a5a" /><Box p={[-15, 0.9, -4.4]} s={[3.6, 0.2, 1.2]} c="#f4f4f4" />
    <Crowd frame={frame} guests={[{ x: -6, z: -4.8, ry: Math.PI, s: 0.85, shirt: "#e8a8e8" }, { x: 12, z: -5, ry: Math.PI, s: 0.85, shirt: "#ffd45e" }]} />
  </group>
);

// 15) 理容室(鏡・回るサインポール・チェッカーの床)
const BarberShop: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#dfe8ec" floor="#f4f4f4" trim="#2a4a6a" />
    {Array.from({ length: 14 }).map((_, i) => Array.from({ length: 5 }).map((__, k) => (i + k) % 2 ? <Box key={i * 5 + k} p={[-18 + i * 2.8, 0.03, -8 + k * 2.2]} s={[2.8, 0.02, 2.2]} c="#2a3a4a" /> : null))}
    {[-8, 0, 8].map((x) => <group key={x}><Box p={[x, 4, -8.7]} s={[4.6, 4.4, 0.1]} c="#e8f4fa" e="#e8f4fa" ei={0.4} /><Box p={[x, 4, -8.62]} s={[4.9, 4.7, 0.05]} c="#8a6a46" op={0.0} />{[[-2.4, 0], [2.4, 0]].map(([dx], k) => <Box key={k} p={[x + (dx as number), 4, -8.62]} s={[0.15, 4.7, 0.08]} c="#8a6a46" />)}
      <Box p={[x, 0.5, -6.6]} s={[1.6, 0.9, 1.6]} c="#2a4a6a" /><Box p={[x, 1.5, -6.9]} s={[1.5, 1.4, 0.4]} c="#e24a5a" /><Box p={[x, 0.15, -6.6]} s={[1.8, 0.1, 1.8]} c="#8a8a90" /></group>)}
    <group position={[14, 0, -7]}><Cyl p={[0, 4.6, 0]} rt={0.5} h={3.6} c="#f4f4f4" />{Array.from({ length: 8 }).map((_, i) => <Box key={i} p={[0, 3.2 + ((i * 0.46 + frame * 0.012) % 3.4), 0.46]} s={[0.8, 0.26, 0.06]} c={i % 2 ? "#e24a5a" : "#2a5ad8"} rot={[0, 0, 0.5]} />)}<Sph p={[0, 6.6, 0]} r={0.55} c="#e8c040" /><Sph p={[0, 2.8, 0]} r={0.55} c="#e8c040" /></group>
    <Box p={[-14, 2.8, -8.4]} s={[3, 5.6, 0.6]} c="#8a6a46" />{[1, 2, 3, 4].map((r) => <Box key={r} p={[-14, r * 1.1, -8.0]} s={[2.8, 0.06, 0.4]} c="#c8a878" />)}
    <Pend x={-4} z={-4} c="#f4f4f4" /><Pend x={4} z={-4} c="#f4f4f4" />
    <Crowd frame={frame} guests={[{ x: -3, z: -5.2, ry: Math.PI, s: 0.85, shirt: "#2a4a6a" }]} />
  </group>
);

// 16) 美術館の展示室(額縁の絵・彫刻の台座・天窓の光・ベンチ)
const MuseumHall: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#f4f0e8" floor="#c8b8a0" trim="#e0d8c8" />
    {[[-12, "#3a6aa8", "#e8c040"], [-5, "#c8503a", "#f4e4c0"], [2, "#3aa88a", "#f4a8c0"], [9, "#6a4a8a", "#ffd080"]].map(([x, a, b], i) => <group key={i}>
      <Box p={[x as number, 4.4, -8.7]} s={[4.2, 3.4, 0.2]} c="#8a6a2a" /><Box p={[x as number, 4.4, -8.58]} s={[3.8, 3.0, 0.05]} c="#f8f4ea" />
      <Box p={[(x as number) - 0.6, 4.4, -8.52]} s={[2.0, 1.8, 0.04]} c={a as string} /><Sph p={[(x as number) + 0.8, 4.6, -8.5]} r={0.7} c={b as string} sc={[1, 1, 0.1]} />
      <Box p={[x as number, 2.2, -8.6]} s={[1.6, 0.3, 0.04]} c="#f4f4f4" />
    </group>)}
    <Box p={[14, 1.0, -7]} s={[1.6, 2.0, 1.6]} c="#f8f8f8" /><Sph p={[14, 2.7, -7]} r={0.7} c="#e8e4dc" sc={[0.9, 1.2, 0.9]} />
    <Box p={[-15, 0.8, -7]} s={[1.6, 1.6, 1.6]} c="#f8f8f8" /><Cone p={[-15, 2.3, -7]} r={0.7} h={1.5} c="#c8b8a0" />
    <Box p={[0, 9, -4]} s={[10, 0.1, 5]} c="#fff8d8" e="#fff8d8" ei={1.6} />
    <Box p={[0, 4.5, -4]} s={[0.1, 9, 0.1]} c="#fff8d8" op={0.0} />
    <Box p={[-4, 0.22, -4.8]} s={[4, 0.44, 1.2]} c="#2a2a3a" /><Box p={[7, 0.22, -4.8]} s={[4, 0.44, 1.2]} c="#2a2a3a" />
    {[-2, 4.5].map((x) => <Box key={x} p={[x, 0.01, -3]} s={[0.04, 0.02, 0.04]} c="#fff" />)}
    <Crowd frame={frame} guests={[{ x: -9, z: -5.6, ry: 0, s: 0.8, shirt: "#8a6aa8" }, { x: 5.5, z: -6, ry: 0, s: 0.8, shirt: "#6aa8a0" }]} />
  </group>
);

// 17) 灯台の崖(紅白の灯台・海・かもめ・草と柵)
const LighthouseCliff: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#7ab868" />{sunnySky(frame)}
    <Box p={[0, -0.3, -44]} s={[160, 0.2, 70]} c="#3a8ad0" />{Array.from({ length: 12 }).map((_, i) => <Box key={i} p={[-30 + i * 5.5 + Math.sin(frame * 0.03 + i) * 0.6, 0.0, -24 - (i % 4) * 5]} s={[2.4, 0.05, 0.14]} c="#ffffff" />)}
    <Box p={[0, 0.6, -14]} s={[60, 1.2, 14]} c="#9a8a70" op={0.0} />
    <group position={[-10, 0, -11]}>{[0, 1, 2, 3, 4].map((k) => <Cyl key={k} p={[0, 1.6 + k * 2.4, 0]} rt={1.4 - k * 0.1} rb={1.6 - k * 0.1} h={2.4} c={k % 2 ? "#e24a5a" : "#f8f8f8"} />)}<Cyl p={[0, 12.8, 0]} rt={1.6} h={0.3} c="#2a2a32" /><Box p={[0, 13.8, 0]} s={[1.6, 1.4, 1.6]} c="#fff6c0" e="#ffe08a" ei={1.2} /><Cone p={[0, 15.1, 0]} r={1.3} h={1.2} c="#e24a5a" /></group>
    <Box p={[10, 0.8, -8]} s={[16, 1.6, 6]} c="#a89a82" /><Box p={[10, 1.7, -8]} s={[16.4, 0.2, 6.4]} c="#7ab868" />
    <Fence x1={-8} x2={22} z={-5.4} h={0.9} c="#c8a878" />
    {[0, 1, 2, 3].map((i) => <group key={i} position={[(((frame * 0.05 + i * 12) % 50) - 20), 9 + i * 1.5 + Math.sin(frame * 0.1 + i) * 0.4, -18]}><Box p={[-0.4, 0, 0]} s={[0.9, 0.06, 0.2]} c="#fff" rot={[0, 0, 0.35 + Math.sin(frame * 0.3 + i) * 0.3]} /><Box p={[0.4, 0, 0]} s={[0.9, 0.06, 0.2]} c="#fff" rot={[0, 0, -0.35 - Math.sin(frame * 0.3 + i) * 0.3]} /></group>)}
    {Array.from({ length: 10 }).map((_, i) => <Sph key={i} p={[-16 + i * 3.4, 0.2, -4 - (i % 3) * 0.4]} r={0.3} c={["#ffd45e", "#ff8aa8", "#ffffff"][i % 3]} />)}
    <Crowd frame={frame} guests={[{ x: 14, z: -4.4, ry: Math.PI, s: 0.75, shirt: "#e8a8b8" }]} />
  </group>
);

// 18) 夜の浜辺のたき火(炎・丸太・星・月の道・テントとランタン)
const BonfireBeach: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#c8b48a" /><Stars frame={frame} n={80} /><Moon x={-12} y={14} />
    <Box p={[0, 0.0, -34]} s={[160, 0.2, 50]} c="#10204a" /><Box p={[-12, 0.02, -30]} s={[3, 0.04, 30]} c="#bfd0ff" e="#bfd0ff" ei={0.6} />
    {Array.from({ length: 8 }).map((_, i) => <Box key={i} p={[-30 + i * 8, 0.04, -14 - (i % 2) * 3]} s={[5 + (i % 3), 0.04, 0.2]} c="#e8f0ff" e="#e8f0ff" ei={0.4} />)}
    <Cyl p={[0, 0.9 + Math.sin(frame * 0.4) * 0.12, -6]} rt={0.02} rb={0.7} h={1.8} c="#ff8a2a" e="#ff6a1a" ei={1.8} /><Cyl p={[0.1, 0.8 + Math.sin(frame * 0.5 + 1) * 0.12, -6]} rt={0.02} rb={0.45} h={1.3} c="#ffd04a" e="#ffd04a" ei={2.2} />
    {[0, 1, 2, 3, 4].map((k) => <Cyl key={k} p={[Math.cos(k * 1.26) * 0.9, 0.25, -6 + Math.sin(k * 1.26) * 0.9]} rt={0.14} h={1.2} c="#5a3a22" rot={[0, 0, Math.PI / 2]} />)}
    {Array.from({ length: 10 }).map((_, i) => <Sph key={i} p={[Math.sin(i * 1.7) * 0.6, 1.4 + ((frame * 0.03 + i / 10) % 1) * 4, -6 + Math.cos(i * 1.3) * 0.5]} r={0.05} c="#ffd04a" e="#ffb04a" ei={1.6} />)}
    <Cone p={[12, 1.6, -9]} r={2.6} h={3.2} c="#e8a33a" seg={4} /><Box p={[12, 0.9, -7.2]} s={[1.2, 1.8, 0.05]} c="#2a2a32" e="#ffd98a" ei={0.6} />
    <Lantern x={9} y={3.4} z={-6} c="#ffb04a" s={1.2} /><Lantern x={15} y={3.4} z={-6} c="#ffb04a" s={1.2} />
    <Cyl p={[-8, 0.35, -5]} rt={0.4} h={0.7} c="#8a6a46" /><Cyl p={[-10, 0.35, -4]} rt={0.4} h={0.7} c="#8a6a46" />
    <Crowd frame={frame} guests={[{ x: -5, z: -7, ry: 1.2, s: 0.8, shirt: "#e8a8b8" }]} />
  </group>
);

export const P8_PLACES = ["footbridge_dusk", "laundromat", "engawa", "library_room", "ice_rink", "tram_stop", "picnic_hill", "snow_night", "foggy_pier", "arcade", "greenhouse", "balcony_morning", "izakaya", "bowling_alley", "barber_shop", "museum_hall", "lighthouse_cliff", "bonfire_beach"] as const;
export type P8Place = (typeof P8_PLACES)[number];

type Look = { bg: string; fog: string; amb: number; ambColor: string; dir: number; dirColor: string; dirPos: V3 };
const NIGHT = (bg: string, amb = 0.95): Look => ({ bg, fog: bg, amb, ambColor: "#b0b8ff", dir: 1.1, dirColor: "#dfe4ff", dirPos: [0, 8, 12] });
const INDOOR = (bg: string, ambColor: string, dirColor: string): Look => ({ bg, fog: bg, amb: 1.0, ambColor, dir: 1.0, dirColor, dirPos: [0, 7, 11] });
const DUSK = (bg: string, fog: string): Look => ({ bg, fog, amb: 0.95, ambColor: "#ffd9c0", dir: 1.2, dirColor: "#ffb888", dirPos: [8, 7, 10] });
const DAY = (bg: string, fog: string): Look => ({ bg, fog, amb: 1.0, ambColor: "#ffffff", dir: 1.4, dirColor: "#fff6e0", dirPos: [-6, 12, 10] });
export const P8_LOOK: Record<P8Place, Look> = {
  footbridge_dusk: DUSK("#f0a078", "#f4b890"),
  laundromat: INDOOR("#e8f0f0", "#eaffff", "#ffffff"),
  engawa: DAY("#bfe6fa", "#dcf0fa"),
  library_room: INDOOR("#7a5a3a", "#ffe8c0", "#fff0d8"),
  ice_rink: INDOOR("#cfe4f4", "#e8f4ff", "#ffffff"),
  tram_stop: DAY("#bfe6fa", "#dcf0fa"),
  picnic_hill: DAY("#a8d8fa", "#d0eafa"),
  snow_night: NIGHT("#101a3a", 1.1),
  foggy_pier: { bg: "#c8d0d8", fog: "#c8d0d8", amb: 1.05, ambColor: "#f0f4f8", dir: 0.9, dirColor: "#ffffff", dirPos: [0, 8, 12] },
  arcade: INDOOR("#1a1030", "#d0c0ff", "#ffd0f0"),
  greenhouse: DAY("#d8f0e4", "#e4f4ea"),
  balcony_morning: DAY("#c8e8fa", "#e0f2fa"),
  izakaya: INDOOR("#5a3a24", "#ffd8a8", "#ffe0b8"),
  bowling_alley: INDOOR("#14183a", "#b0c0ff", "#e0e8ff"),
  barber_shop: INDOOR("#dfe8ec", "#ffffff", "#ffffff"),
  museum_hall: INDOOR("#f4f0e8", "#ffffff", "#fff8ec"),
  lighthouse_cliff: DAY("#a8d8fa", "#d0eafa"),
  bonfire_beach: NIGHT("#0a1030", 0.9),
};
export const Backdrop8: React.FC<{ place: P8Place; frame: number }> = ({ place, frame }) => {
  switch (place) {
    case "footbridge_dusk": return <FootbridgeDusk frame={frame} />;
    case "laundromat": return <Laundromat frame={frame} />;
    case "engawa": return <Engawa frame={frame} />;
    case "library_room": return <LibraryRoom frame={frame} />;
    case "ice_rink": return <IceRink frame={frame} />;
    case "tram_stop": return <TramStop frame={frame} />;
    case "picnic_hill": return <PicnicHill frame={frame} />;
    case "snow_night": return <SnowNight frame={frame} />;
    case "foggy_pier": return <FoggyPier frame={frame} />;
    case "arcade": return <Arcade frame={frame} />;
    case "greenhouse": return <Greenhouse frame={frame} />;
    case "balcony_morning": return <BalconyMorning frame={frame} />;
    case "izakaya": return <Izakaya frame={frame} />;
    case "bowling_alley": return <BowlingAlley frame={frame} />;
    case "barber_shop": return <BarberShop frame={frame} />;
    case "museum_hall": return <MuseumHall frame={frame} />;
    case "lighthouse_cliff": return <LighthouseCliff frame={frame} />;
    case "bonfire_beach": return <BonfireBeach frame={frame} />;
  }
};
