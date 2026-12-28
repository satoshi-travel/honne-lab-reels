// 20261230_001「ありがとうを伝えると」用の場所セット(18か所・すべて新しい場所)。
import React from "react";
import { Box, Cyl, Sph, Cone, Ground, Tree, Lamp, Cloud, Bench, Hedge, FlowerBed, Fence, Bunting, farHills } from "./Places2";
import { Stars, Lantern, Skyline, Moon } from "./Places3";
import { Room, Win, Pend, Ceil, Steam } from "./Places7";

type V3 = [number, number, number];
const COL = ["#e8584a", "#4a7ab8", "#f8d84a", "#f8a8c8", "#5aa86a", "#e8e0d0", "#b58be8"];
const SKY = (c: string) => <Box p={[0, 6, -34]} s={[120, 44, 0.5]} c={c} />;

// 1 朝の台所のカウンター: トースター・パン・マーマレード・窓の朝日
const BreakfastNookToast: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#fbf0d8" floor="#c8a878" trim="#8a6a4a" /><Ceil />
    <Win x={-5} y={4} z={-8.7} w={3.4} h={3} c="#fff4c8" e={0.9} fr="#8a6a4a" /><Sph p={[-5, 4, -8.5]} r={0.7} c="#fff0a0" e="#ffe070" ei={1.2} />
    <Box p={[3, 1.5, -7.2]} s={[14, 0.25, 2.2]} c="#e8d8b8" /><Box p={[3, 0.7, -7.2]} s={[14, 1.4, 2.0]} c="#c8785a" />
    <Box p={[0, 2.0, -7.2]} s={[1.8, 0.8, 1.0]} c="#c8c8d0" /><Box p={[0, 2.5, -7.2]} s={[1.5, 0.12, 0.8]} c="#9a9aa4" /><Box p={[-0.4, 2.7, -7.2]} s={[0.7, 0.7, 0.14]} c="#e8c070" />
    <Cyl p={[3.5, 2.0, -7]} rt={0.35} h={0.6} c="#f8a038" /><Cyl p={[4.6, 2.0, -7]} rt={0.3} h={0.5} c="#5aa86a" /><Cyl p={[6, 2.0, -7]} rt={0.25} h={0.5} c="#f8f4ec" /><Steam x={6} y={2.4} z={-7} frame={frame} n={3} />
    <Box p={[-7.5, 3.4, -8.5]} s={[2.6, 0.12, 0.7]} c="#a07a52" /><Cyl p={[-8, 3.7, -8.4]} rt={0.2} h={0.5} c="#e84a3a" /><Cyl p={[-7, 3.7, -8.4]} rt={0.2} h={0.5} c="#4a7ab8" /><Pend x={-2} z={-4.4} c="#fff4d0" /><Pend x={5} z={-4.4} c="#fff4d0" />
  </group>
);
// 2 雨の夕方の路面電車の停留所: 屋根・時刻表・水たまり・遠い電車
const TramStopRainDusk: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#6a6e7a" />{SKY("#8a90a8")}<Skyline z={-24} n={14} seed={3} c="#5a5e72" lit={0.5} h0={2} />
    <Box p={[0, 0.06, -9]} s={[40, 0.05, 0.4]} c="#c8c8d0" /><Box p={[0, 0.06, -10.4]} s={[40, 0.05, 0.4]} c="#c8c8d0" /><Box p={[9, 1.6, -13]} s={[8, 2.8, 2.2]} c="#e8584a" /><Box p={[9, 2.2, -11.88]} s={[7, 0.9, 0.05]} c="#cfe6f8" op={0.8} />
    <Box p={[-4, 4.4, -6.4]} s={[7, 0.2, 2.4]} c="#4a5a6a" />{[-7, -1].map((x) => <Cyl key={x} p={[x, 2.2, -6.4]} rt={0.1} h={4.4} c="#3a4a5a" />)}<Box p={[-6.2, 2.6, -6.3]} s={[1.2, 1.6, 0.08]} c="#f4f0e0" /><Bench x={-3} z={-6} w={3} />
    {[-9, 1, 5].map((x, i) => <Cyl key={x} p={[x, 0.03, -4.4 + i * 0.5]} rt={1.1 + i * 0.2} h={0.03} c="#9ab0cc" />)}<Lamp x={6} z={-5} glow={0.5} />
    {Array.from({ length: 22 }).map((_, k) => <Box key={k} p={[-14 + (k * 1.3) % 28, 8 - ((frame * 0.5 + k * 3.7) % 9), -5]} s={[0.04, 0.5, 0.04]} c="#dce8f8" op={0.6} />)}
  </group>
);
// 3 花屋の店先: バケツの花・日よけ・黒板・自転車
const FloristShopFront: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#b8b0a0" />{SKY("#cfe6f8")}<Cloud x={8} y={12} z={-26} s={2} frame={frame} />
    <Box p={[0, 3.2, -9]} s={[24, 6.4, 0.8]} c="#f4e4d0" /><Box p={[0, 5.2, -7.6]} s={[16, 0.2, 2.6]} c="#5aa86a" rot={[0.25, 0, 0]} />{[0, 1, 2, 3, 4, 5, 6, 7].map((k) => <Box key={k} p={[-7 + k * 2, 5.0, -7.5]} s={[1, 0.06, 2.6]} c="#f8f4ec" rot={[0.25, 0, 0]} />)}
    <Win x={4} y={2.8} z={-8.5} w={4.4} h={3} c="#fff0d8" e={0.4} fr="#5a3a2a" />
    {[-7, -4.6, -2.2, 0.2].map((x, i) => <group key={x}><Cyl p={[x, 0.6, -6]} rt={0.5} rb={0.38} h={1.2} c="#9aa4b0" /><Sph p={[x, 1.5, -6]} r={0.7} c={COL[(i * 2) % 7]} /><Sph p={[x + 0.3, 1.8, -6.2]} r={0.4} c={COL[(i * 2 + 3) % 7]} /></group>)}
    <Box p={[7.6, 1.2, -5.4]} s={[2.0, 2.4, 0.2]} c="#2a3a3a" /><Box p={[7.6, 2.2, -5.28]} s={[1.5, 0.12, 0.04]} c="#f8f4ec" /><Cyl p={[10.4, 0.7, -5.4]} rt={0.7} h={0.08} c="#3a3a42" rot={[0, 0, 1.57]} /><Cyl p={[11.8, 0.7, -5.4]} rt={0.7} h={0.08} c="#3a3a42" rot={[0, 0, 1.57]} />
  </group>
);
// 4 夜のコインランドリー: 並ぶ洗濯機・丸い窓・ベンチ・かご
const LaundromatEvening: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#e8f0f2" floor="#c8d0d4" trim="#8a9aa4" /><Ceil />
    {[-9, -6, -3, 0, 3].map((x, i) => <group key={x}><Box p={[x, 2.0, -8.2]} s={[2.6, 4.0, 1.6]} c="#f4f6f8" /><Cyl p={[x, 2.2, -7.36]} rt={0.9} h={0.1} c="#6a7a8a" rot={[1.57, 0, 0]} /><Cyl p={[x, 2.2, -7.3]} rt={0.7} h={0.08} c={COL[(i + 1) % 7]} rot={[1.57, 0, 0]} e={COL[(i + 1) % 7]} ei={0.3 + 0.25 * Math.sin(frame * 0.2 + i)} /><Box p={[x, 3.6, -7.3]} s={[1.6, 0.3, 0.05]} c="#4a7ab8" /></group>)}
    <Box p={[8, 2.4, -8.2]} s={[4, 4.8, 1.6]} c="#fff4a8" e="#fff4a8" ei={0.5} /><Bench x={-1} z={-5} w={4} /><Box p={[5.4, 0.4, -4.8]} s={[1.4, 0.8, 1.0]} c="#f8a8c8" /><Box p={[6.8, 0.4, -4.8]} s={[1.2, 0.7, 0.9]} c="#8ab8d8" /><Pend x={-5} z={-4} c="#fff8e0" /><Pend x={3} z={-4} c="#fff8e0" />
  </group>
);
// 5 傘屋のアーケード: 色とりどりの傘・アーケードの屋根・店の看板
const UmbrellaShopArcade: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#c0b8a8" /><Box p={[0, 6, -34]} s={[120, 44, 0.5]} c="#d8d4e0" />
    <Box p={[0, 7, -7]} s={[34, 0.3, 7]} c="#8a8a98" />{[-12, -4, 4, 12].map((x) => <Box key={x} p={[x, 3.5, -3.8]} s={[0.3, 7, 0.3]} c="#6a6a78" />)}
    <Box p={[0, 3.0, -9.4]} s={[28, 6, 0.8]} c="#e8d8c0" /><Box p={[-4, 5.6, -8.9]} s={[7, 1.2, 0.1]} c="#2a3a6a" /><Box p={[-4, 5.6, -8.84]} s={[3, 0.5, 0.04]} c="#f8f4e8" />
    {[-11, -8.4, -5.8, -3.2, -0.6, 2, 4.6, 7.2, 9.8].map((x, i) => <group key={x}><Cyl p={[x, 1.6, -7.4]} rt={0.04} h={2.4} c="#5a5a62" /><Cone p={[x, 3.1, -7.4]} r={1.2} h={0.7} c={COL[i % 7]} /></group>)}
    <Bunting x1={-14} x2={14} y={6.3} z={-4.4} sag={0.5} /><Lamp x={-14} z={-3.4} glow={0.3} />
  </group>
);
// 6 夜のラーメン屋台: のれん・赤ちょうちん・湯気・丸いす
const RamenYatayaNight: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#4a4a52" />{SKY("#14183a")}<Stars n={14} frame={frame} y0={13} /><Skyline z={-24} n={16} seed={9} c="#22223e" lit={0.8} h0={3} />
    <Box p={[0, 2.0, -7]} s={[9, 4.0, 3]} c="#8a5a3a" /><Box p={[0, 4.4, -7]} s={[10, 0.4, 3.6]} c="#c83a2a" /><Box p={[0, 1.6, -5.4]} s={[8.6, 0.2, 0.6]} c="#d8b888" />
    {[-3, -1, 1, 3].map((x) => <Box key={x} p={[x, 3.4, -5.4]} s={[1.5, 1.4, 0.06]} c="#f4ecd8" />)}<Lantern x={-5} y={4.2} z={-5} c="#ff4a3a" /><Lantern x={5} y={4.2} z={-5} c="#ff4a3a" /><Steam x={-1} y={2.2} z={-7} frame={frame} n={4} /><Steam x={2} y={2.2} z={-7} frame={frame} n={3} />
    {[-3, -1, 1, 3].map((x) => <Cyl key={x} p={[x, 0.5, -4]} rt={0.4} h={0.9} c="#e84a3a" />)}<Lamp x={-9} z={-5} glow={0.4} /><Moon x={10} y={11} />
  </group>
);
// 7 ガラス工房の窓辺: 吹きガラスの棚・炉の光・作業台
const GlassBlowingStudio: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#d8d0c4" floor="#7a7268" trim="#4a423a" /><Ceil />
    <Box p={[-6, 2.2, -8.4]} s={[4, 4.4, 1.4]} c="#3a3430" /><Box p={[-6, 1.8, -7.66]} s={[2.0, 1.6, 0.06]} c="#ff8a2a" e="#ff7a1a" ei={0.9 + 0.3 * Math.sin(frame * 0.3)} /><Box p={[-6, 1.8, -7.6]} s={[1.0, 0.8, 0.04]} c="#fff0a0" e="#ffe070" ei={1.2} />
    <Box p={[3, 2.8, -8.5]} s={[9, 0.15, 1.0]} c="#8a6a4a" /><Box p={[3, 4.6, -8.5]} s={[9, 0.15, 1.0]} c="#8a6a4a" />{[0, 1, 2, 3, 4, 5].map((k) => <group key={k}><Sph p={[-0.6 + k * 1.4, 3.3, -8.5]} r={0.46} c={COL[k % 7]} e={COL[k % 7]} ei={0.2} /><Cyl p={[-0.6 + k * 1.4, 5.2, -8.5]} rt={0.25} rb={0.4} h={0.7} c={COL[(k + 3) % 7]} e={COL[(k + 3) % 7]} ei={0.2} /></group>)}
    <Box p={[2, 0.9, -5.6]} s={[7, 0.2, 1.6]} c="#a07a52" /><Box p={[-1, 0.4, -5.6]} s={[0.2, 0.8, 1.4]} c="#6a4a32" /><Box p={[5, 0.4, -5.6]} s={[0.2, 0.8, 1.4]} c="#6a4a32" /><Cyl p={[2, 1.4, -5.6]} rt={0.12} h={1.6} c="#8a8a92" rot={[0, 0, 1.57]} /><Pend x={-3} z={-4.2} c="#ffd8a0" />
  </group>
);
// 8 川沿いのサイクリングロード: 川・土手・並木・自転車
const RiverbankCyclingRoad: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#8ab870" />{SKY("#bfe0f8")}<Cloud x={-10} y={12} z={-28} s={2.4} frame={frame} /><Cloud x={9} y={10} z={-28} s={1.8} frame={frame} />{farHills("#8ab8a8", "#a8cab8")}
    <Box p={[0, 0.02, -18]} s={[120, 0.1, 8]} c="#6aa8d8" /><Box p={[0, 0.06, -14.4]} s={[120, 0.3, 0.8]} c="#d8d0b8" />{[-10, -4, 2, 8, 14].map((x, i) => <Box key={x} p={[x, 0.08, -18 + (i % 2)]} s={[2.4, 0.04, 0.2]} c="#e8f4fc" op={0.7} />)}
    <Box p={[0, 0.08, -8]} s={[120, 0.14, 3]} c="#c88a6a" /><Box p={[0, 0.17, -8]} s={[120, 0.02, 0.1]} c="#f8f4ec" />
    {[-12, -6, 0, 6, 12].map((x, i) => <Tree key={x} x={x} z={-11.5} s={1.5 + (i % 2) * 0.3} c="#7ac86a" />)}<Cyl p={[-3, 0.7, -6]} rt={0.7} h={0.08} c="#3a3a42" rot={[0, 0, 1.57]} /><Cyl p={[-1.6, 0.7, -6]} rt={0.7} h={0.08} c="#3a3a42" rot={[0, 0, 1.57]} /><Box p={[-2.3, 1.1, -6]} s={[1.6, 0.1, 0.1]} c="#e8584a" />
  </group>
);
// 9 夕方の薬局のカウンター: 棚・緑の十字・袋・待合いす
const PharmacyCounterEvening: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#eef6f0" floor="#d8e0d8" trim="#8aa098" /><Ceil />
    {[-8, -3, 2].map((x, i) => <group key={x}><Box p={[x, 3.0, -8.6]} s={[4.2, 5.0, 0.6]} c="#c8d4cc" />{[0, 1, 2, 3].map((r) => <group key={r}>{[0, 1, 2].map((c) => <Box key={c} p={[x - 1.2 + c * 1.2, 1.2 + r * 1.1, -8.2]} s={[0.8, 0.7, 0.3]} c={COL[(r + c + i) % 7]} />)}</group>)}</group>)}
    <Box p={[8, 4.6, -8.6]} s={[3, 3, 0.2]} c="#f8f8f8" /><Box p={[8, 4.6, -8.45]} s={[2.0, 0.6, 0.06]} c="#2aa85a" /><Box p={[8, 4.6, -8.44]} s={[0.6, 2.0, 0.06]} c="#2aa85a" />
    <Box p={[1, 1.1, -5.6]} s={[11, 0.25, 1.6]} c="#f4f4f0" /><Box p={[1, 0.5, -5.6]} s={[11, 1.0, 1.4]} c="#b8cfc0" /><Box p={[-2, 1.5, -5.6]} s={[0.9, 0.5, 0.06]} c="#e8d8b8" /><Box p={[4, 1.4, -5.6]} s={[1.0, 0.4, 0.7]} c="#fff4e0" /><Bench x={-8} z={-4.6} w={3.4} /><Pend x={-4} z={-4} c="#ffe8c0" /><Pend x={4} z={-4} c="#ffe8c0" />
  </group>
);
// 10 観覧車のふもと: 大きな観覧車・ゲート・夕焼け
const FerrisWheelBase: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#c8b8a8" />{SKY("#f8b898")}<Sph p={[8, 3, -30]} r={4.4} c="#fff0b0" e="#ffd890" ei={1.4} /><Cloud x={-10} y={11} z={-28} s={2.4} frame={frame} />
    <Cyl p={[0, 7, -16]} rt={7} h={0.2} c="#e8e0d8" rot={[1.57, 0, 0]} /><Cyl p={[0, 7, -15.9]} rt={6.5} h={0.1} c="#f8c8a0" rot={[1.57, 0, 0]} /><Box p={[-3, 3.4, -16]} s={[0.3, 7, 0.3]} c="#e8e0d8" rot={[0, 0, 0.3]} /><Box p={[3, 3.4, -16]} s={[0.3, 7, 0.3]} c="#e8e0d8" rot={[0, 0, -0.3]} />
    {Array.from({ length: 10 }).map((_, k) => { const a = k * 0.628 + frame * 0.004; return <Box key={k} p={[Math.cos(a) * 6.8, 7 + Math.sin(a) * 6.8, -15.6]} s={[1.0, 0.9, 0.9]} c={COL[k % 7]} />; })}
    <Box p={[-8, 2.4, -7]} s={[5, 4.8, 0.3]} c="#e8584a" /><Box p={[-8, 5.2, -7]} s={[6, 0.8, 0.4]} c="#f8d84a" /><Box p={[-8, 1.0, -6.84]} s={[1.6, 2.0, 0.05]} c="#4a3a2a" /><Bunting x1={-12} x2={12} y={6.2} z={-4.6} sag={0.6} /><Fence x1={-6} x2={14} z={-6} h={1.1} c="#f8f4ec" /><Lamp x={8} z={-4.4} glow={0.5} />
  </group>
);
// 11 温泉街の石段: 提灯・湯けむり・足湯・浴衣の色
const OnsenStreetSteps: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#7a7a82" />{SKY("#2a2a58")}<Stars n={12} frame={frame} y0={13} /><Moon x={-10} y={11} />
    {[0, 1, 2, 3, 4].map((k) => <Box key={k} p={[0, 0.2 + k * 0.4, -4 - k * 1.1]} s={[8, 0.4, 1.2]} c={k % 2 ? "#a8a8b0" : "#98989f"} />)}
    {[-10, 10].map((x) => <group key={x}><Box p={[x, 3.4, -8]} s={[5, 6.8, 3]} c="#8a5a3a" /><Box p={[x, 7.2, -8]} s={[6, 0.7, 4]} c="#3a3a42" /><Box p={[x, 2.4, -6.46]} s={[3, 3.2, 0.06]} c="#ffd890" e="#ffd890" ei={0.5} /></group>)}
    {[-5, -2.5, 2.5, 5].map((x, i) => <Lantern key={x} x={x} y={3.8 + (i % 2) * 0.4} z={-6} c="#ffb83a" />)}<Steam x={-6} y={0.8} z={-11} frame={frame} n={4} /><Steam x={7} y={0.8} z={-11} frame={frame} n={4} /><Box p={[7, 0.3, -4]} s={[3, 0.6, 1.6]} c="#c8a878" /><Box p={[7, 0.62, -4]} s={[2.4, 0.05, 1.0]} c="#8ad8e8" />
  </group>
);
// 12 茶室の縁側: 畳・障子・庭の苔・茶碗
const TeaHouseTatami: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#e8dcc0" floor="#c8bc84" trim="#6a5a3a" /><Ceil />
    {[-8, -4, 0, 4].map((x) => <group key={x}><Box p={[x, 3.2, -8.6]} s={[3.6, 5.4, 0.15]} c="#f8f4e4" op={0.95} />{[0, 1, 2].map((k) => <Box key={k} p={[x, 1.2 + k * 1.8, -8.5]} s={[3.6, 0.08, 0.1]} c="#6a4a32" />)}</group>)}
    <Box p={[9, 3.4, -8.6]} s={[3.4, 5.6, 0.3]} c="#a88a62" /><Box p={[9, 4.2, -8.4]} s={[1.6, 2.4, 0.06]} c="#f4ecd8" /><Box p={[9, 4.2, -8.36]} s={[0.4, 1.8, 0.04]} c="#2a1a14" />
    <Box p={[0, 0.5, -5.2]} s={[5, 0.25, 2.4]} c="#5a3a2a" /><Cyl p={[-1, 0.8, -5.2]} rt={0.32} rb={0.22} h={0.3} c="#2a5a4a" /><Cyl p={[1, 0.8, -5.2]} rt={0.32} rb={0.22} h={0.3} c="#2a5a4a" /><Cyl p={[0, 0.85, -5.2]} rt={0.4} h={0.4} c="#5a5a62" /><Steam x={0} y={1.2} z={-5.2} frame={frame} n={3} /><Pend x={-5} z={-4} c="#ffe8b8" /><Pend x={5} z={-4} c="#ffe8b8" />
  </group>
);
// 13 小籠包の屋台: 蒸籠・赤いのれん・提灯・湯気
const DumplingSteamerStall: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#5a5a62" />{SKY("#20183a")}<Stars n={12} frame={frame} y0={13} /><Skyline z={-24} n={14} seed={5} c="#2a2244" lit={0.9} h0={3} />
    <Box p={[0, 1.2, -7]} s={[12, 2.4, 2.4]} c="#a83a2a" /><Box p={[0, 2.5, -7]} s={[12.4, 0.2, 2.8]} c="#e8d8b8" />{[-3.6, 0, 3.6].map((x) => <group key={x}>{[0, 1, 2].map((k) => <Cyl key={k} p={[x, 2.8 + k * 0.45, -7]} rt={1.0} h={0.4} c="#c8a060" />)}<Steam x={x} y={4.2} z={-7} frame={frame} n={3} /></group>)}
    <Box p={[0, 6.0, -8.4]} s={[14, 2.4, 0.2]} c="#c83a2a" /><Box p={[0, 6.0, -8.28]} s={[6, 1.2, 0.04]} c="#f8d84a" />{[-6, -2, 2, 6].map((x) => <Lantern key={x} x={x} y={4.6} z={-5.2} c="#ff4a3a" />)}{[-4, 0, 4].map((x) => <Cyl key={x} p={[x, 0.45, -4.4]} rt={0.38} h={0.9} c="#4a7ab8" />)}
  </group>
);
// 14 丘の上の展望デッキ: 望遠鏡・手すり・星空・遠い街灯り
const ObservatoryHillDeck: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#3a4a5a" />{SKY("#101838")}<Stars n={26} frame={frame} y0={12} /><Moon x={11} y={12} /><Skyline z={-26} n={20} seed={13} c="#1e2444" lit={1.0} h0={2} />
    <Box p={[0, 0.3, -7]} s={[24, 0.6, 5]} c="#6a5a4a" /><Box p={[0, 1.3, -9.4]} s={[24, 0.12, 0.12]} c="#8a8a92" />{[-10, -5, 0, 5, 10].map((x) => <Box key={x} p={[x, 0.9, -9.4]} s={[0.1, 1.2, 0.1]} c="#8a8a92" />)}
    <Cyl p={[7, 1.0, -6]} rt={0.05} h={2} c="#6a6a72" rot={[0, 0, 0.25]} /><Cyl p={[7.6, 2.3, -6]} rt={0.28} h={2.0} c="#e8e8f0" rot={[0, 0, 1.2]} /><Cyl p={[-8, 4.6, -6]} rt={0.1} h={9.2} c="#3a3a42" /><Sph p={[-8, 9.4, -6]} r={0.6} c="#fff0b0" e="#fff0b0" ei={1.1} /><Bench x={-3} z={-6.6} w={3.2} />
  </group>
);
// 15 果樹園のピクニック: りんごの木・レジャーシート・かご
const OrchardPicnicBlanket: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#98c870" />{SKY("#c8e6fa")}<Cloud x={-8} y={12} z={-28} s={2.2} frame={frame} />{farHills("#88b878", "#a8d098")}
    {[-12, -6, 7, 13].map((x, i) => <group key={x}><Cyl p={[x, 1.2, -9 - (i % 2)]} rt={0.3} h={2.4} c="#7a5a3a" /><Sph p={[x, 3.6, -9 - (i % 2)]} r={2.0} c="#5fae5a" />{[0, 1, 2, 3].map((k) => <Sph key={k} p={[x - 1.1 + k * 0.7, 3.2 + (k % 2) * 0.8, -7.2 - (i % 2)]} r={0.18} c="#e8402a" />)}</group>)}
    <Box p={[0, 0.04, -5.4]} s={[6, 0.05, 4]} c="#e8584a" /><Box p={[0, 0.07, -5.4]} s={[1.4, 0.04, 4]} c="#f8f4ec" /><Cyl p={[2, 0.4, -5]} rt={0.5} rb={0.7} h={0.7} c="#c8985a" /><Sph p={[1, 0.3, -6]} r={0.22} c="#e8402a" /><Sph p={[1.5, 0.3, -6.2]} r={0.22} c="#e8402a" /><FlowerBed x={-7} z={-4.4} w={3} seed={4} /><Fence x1={-14} x2={14} z={-13} h={1.0} c="#a07a52" />
  </group>
);
// 16 港のクレーンと岸壁: コンテナ・クレーン・かもめ・夕空
const HarborCraneDock: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#8a8a92" /><Box p={[0, 0.02, -20]} s={[120, 0.1, 18]} c="#5a88b0" />{SKY("#f8c8a8")}<Sph p={[-10, 3, -30]} r={4} c="#fff0b0" e="#ffd890" ei={1.3} />
    {[0, 1, 2].map((k) => <Box key={k} p={[-9 + k * 2.4, 0.8, -9]} s={[2.2, 1.6, 1.4]} c={COL[(k * 2) % 7]} />)}{[0, 1].map((k) => <Box key={k} p={[-7.8 + k * 2.4, 2.4, -9]} s={[2.2, 1.6, 1.4]} c={COL[(k * 2 + 3) % 7]} />)}
    <Box p={[8, 5.6, -13]} s={[0.5, 11.2, 0.5]} c="#e8584a" /><Box p={[11, 5.6, -13]} s={[0.5, 11.2, 0.5]} c="#e8584a" /><Box p={[6, 11.2, -13]} s={[16, 0.5, 0.6]} c="#e8584a" /><Box p={[3.4, 9, -13]} s={[0.05, 4, 0.05]} c="#3a3a42" /><Box p={[3.4, 6.8, -13]} s={[1.4, 0.8, 1.0]} c="#4a7ab8" />
    <Box p={[0, 0.4, -4.6]} s={[26, 0.2, 0.3]} c="#f8d84a" />{[-10, 0, 10].map((x) => <Cyl key={x} p={[x, 0.5, -5]} rt={0.22} h={0.5} c="#3a3a42" />)}<Lamp x={12} z={-4} glow={0.3} /><Bench x={-6} z={-4.4} w={3} />
  </group>
);
// 17 ギフトラッピングのカウンター: リボン・包装紙・ギフト箱・ハサミ
const GiftWrapCounter: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#fdeef0" floor="#e8d8c8" trim="#c88a98" /><Ceil />
    {[0, 1, 2, 3, 4, 5].map((k) => <Cyl key={k} p={[-9 + k * 1.1, 4.4, -8.6]} rt={0.5} h={0.5} c={COL[k % 7]} rot={[1.57, 0, 0]} />)}<Box p={[-6.4, 3.6, -8.6]} s={[7, 0.12, 0.5]} c="#a07a52" />
    <Box p={[0, 1.4, -6.4]} s={[12, 0.25, 2.4]} c="#f4ecd8" /><Box p={[0, 0.7, -6.4]} s={[12, 1.4, 2.2]} c="#e8a8b8" />
    <Box p={[-2, 2.0, -6.4]} s={[1.6, 1.2, 1.6]} c="#e8584a" /><Box p={[-2, 2.0, -6.4]} s={[0.2, 1.24, 1.64]} c="#f8d84a" /><Box p={[0.6, 1.8, -6.4]} s={[1.2, 0.8, 1.2]} c="#4a7ab8" /><Box p={[0.6, 1.8, -6.4]} s={[1.24, 0.14, 1.24]} c="#f8f4ec" /><Box p={[3, 1.7, -6.4]} s={[1.6, 0.6, 1.0]} c="#b58be8" />
    <Cyl p={[5, 1.8, -6.4]} rt={0.3} h={0.4} c="#f8a8c8" rot={[1.57, 0, 0]} /><Box p={[5.6, 1.6, -6]} s={[0.8, 0.05, 0.2]} c="#c8c8d0" rot={[0, 0.6, 0]} /><Pend x={-4} z={-4.2} c="#fff0f0" /><Pend x={4} z={-4.2} c="#fff0f0" />
  </group>
);
// 18 屋上の洗濯物と夜明け: 物干し・シーツ・朝焼け・給水塔
const RooftopLaundryDawn: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#a8a8b0" />{SKY("#f8b8a0")}<Sph p={[0, 2.4, -30]} r={4.4} c="#fff0b0" e="#ffd890" ei={1.5} /><Cloud x={-10} y={10} z={-28} s={2} frame={frame} /><Cloud x={10} y={12} z={-28} s={1.8} frame={frame} /><Skyline z={-22} n={16} seed={21} c="#8a7a98" lit={0.2} h0={2} />
    {[-9, 9].map((x) => <Cyl key={x} p={[x, 2.4, -7]} rt={0.1} h={4.8} c="#5a5a62" />)}<Box p={[0, 4.6, -7]} s={[18, 0.06, 0.06]} c="#5a5a62" />
    {[-6, -2.5, 1, 4.5].map((x, i) => <Box key={x} p={[x + Math.sin(frame * 0.05 + i) * 0.1, 3.4, -7]} s={[2.4, 2.4, 0.06]} c={i % 2 ? "#f8f4ec" : "#cfe6f8"} />)}
    <Cyl p={[-11, 3.4, -12]} rt={1.6} h={2.4} c="#6a8a9a" /><Cone p={[-11, 5.2, -12]} r={1.8} h={1.2} c="#4a5a6a" />{[-12.2, -9.8].map((x) => <Cyl key={x} p={[x, 1.1, -12]} rt={0.12} h={2.2} c="#4a5a6a" />)}<Box p={[0, 0.4, -4.4]} s={[22, 0.8, 0.3]} c="#8a8a92" /><Box p={[6, 0.5, -5]} s={[1.6, 1, 1.2]} c="#c8785a" />
  </group>
);

export const P26_PLACES = ["breakfast_nook_toast", "tram_stop_rain_dusk", "florist_shop_front", "laundromat_evening", "umbrella_shop_arcade", "ramen_yatai_night", "glass_blowing_studio", "riverbank_cycling_road", "pharmacy_counter_evening", "ferris_wheel_base", "onsen_street_steps", "tea_house_tatami", "dumpling_steamer_stall", "observatory_hill_deck", "orchard_picnic_blanket", "harbor_crane_dock", "gift_wrap_counter", "rooftop_laundry_dawn"] as const;
export type P26Place = (typeof P26_PLACES)[number];

type Look = { bg: string; fog: string; amb: number; ambColor: string; dir: number; dirColor: string; dirPos: V3 };
const NIGHT = (bg: string, amb = 0.95): Look => ({ bg, fog: bg, amb, ambColor: "#b0b8ff", dir: 1.1, dirColor: "#dfe4ff", dirPos: [0, 8, 12] });
const INDOOR = (bg: string, ambColor: string, dirColor: string): Look => ({ bg, fog: bg, amb: 1.0, ambColor, dir: 1.0, dirColor, dirPos: [0, 7, 11] });
const DAY = (bg: string, fog: string): Look => ({ bg, fog, amb: 1.0, ambColor: "#ffffff", dir: 1.4, dirColor: "#fff6e0", dirPos: [-6, 12, 10] });
const DUSK = (bg: string): Look => ({ bg, fog: bg, amb: 1.0, ambColor: "#ffd8c0", dir: 1.2, dirColor: "#ffc890", dirPos: [-8, 6, 10] });
export const P26_LOOK: Record<P26Place, Look> = {
  breakfast_nook_toast: INDOOR("#fbf0d8", "#fff4dc", "#fff8e8"),
  tram_stop_rain_dusk: DUSK("#8a90a8"),
  florist_shop_front: DAY("#cfe6f8", "#e4f2fc"),
  laundromat_evening: INDOOR("#e8f0f2", "#f4f8fc", "#ffffff"),
  umbrella_shop_arcade: DAY("#d8d4e0", "#e8e6ee"),
  ramen_yatai_night: NIGHT("#14183a", 1.0),
  glass_blowing_studio: INDOOR("#d8d0c4", "#ffe8d0", "#fff0e0"),
  riverbank_cycling_road: DAY("#bfe0f8", "#e0f0fc"),
  pharmacy_counter_evening: INDOOR("#eef6f0", "#f4fff8", "#ffffff"),
  ferris_wheel_base: DUSK("#f8b898"),
  onsen_street_steps: NIGHT("#2a2a58", 1.0),
  tea_house_tatami: INDOOR("#e8dcc0", "#fff2d8", "#fff4e0"),
  dumpling_steamer_stall: NIGHT("#20183a", 1.0),
  observatory_hill_deck: NIGHT("#101838", 1.05),
  orchard_picnic_blanket: DAY("#c8e6fa", "#e4f4fc"),
  harbor_crane_dock: DUSK("#f8c8a8"),
  gift_wrap_counter: INDOOR("#fdeef0", "#fff4f4", "#ffffff"),
  rooftop_laundry_dawn: DUSK("#f8b8a0"),
};
export const Backdrop26: React.FC<{ place: P26Place; frame: number }> = ({ place, frame }) => {
  switch (place) {
    case "breakfast_nook_toast": return <BreakfastNookToast frame={frame} />;
    case "tram_stop_rain_dusk": return <TramStopRainDusk frame={frame} />;
    case "florist_shop_front": return <FloristShopFront frame={frame} />;
    case "laundromat_evening": return <LaundromatEvening frame={frame} />;
    case "umbrella_shop_arcade": return <UmbrellaShopArcade frame={frame} />;
    case "ramen_yatai_night": return <RamenYatayaNight frame={frame} />;
    case "glass_blowing_studio": return <GlassBlowingStudio frame={frame} />;
    case "riverbank_cycling_road": return <RiverbankCyclingRoad frame={frame} />;
    case "pharmacy_counter_evening": return <PharmacyCounterEvening frame={frame} />;
    case "ferris_wheel_base": return <FerrisWheelBase frame={frame} />;
    case "onsen_street_steps": return <OnsenStreetSteps frame={frame} />;
    case "tea_house_tatami": return <TeaHouseTatami frame={frame} />;
    case "dumpling_steamer_stall": return <DumplingSteamerStall frame={frame} />;
    case "observatory_hill_deck": return <ObservatoryHillDeck frame={frame} />;
    case "orchard_picnic_blanket": return <OrchardPicnicBlanket frame={frame} />;
    case "harbor_crane_dock": return <HarborCraneDock frame={frame} />;
    case "gift_wrap_counter": return <GiftWrapCounter frame={frame} />;
    case "rooftop_laundry_dawn": return <RooftopLaundryDawn frame={frame} />;
  }
};
