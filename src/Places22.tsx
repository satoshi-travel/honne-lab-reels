// 20261226_001「プレゼントは高いほど喜ばれる？」用の場所セット(18か所・すべて新しい場所)。
import React from "react";
import { Box, Cyl, Sph, Cone, Ground, Tree, Lamp, Cloud, Bench, Hedge, FlowerBed, Fence, Bunting, farHills } from "./Places2";
import { Stars, Lantern, Skyline, Moon } from "./Places3";
import { Room, Win, Pend, Ceil, Steam } from "./Places7";

type V3 = [number, number, number];
const COL = ["#e8584a", "#4a7ab8", "#f8d84a", "#f8a8c8", "#5aa86a", "#e8e0d0", "#b58be8"];

// 1 デパートのギフト売り場: 包装済みの箱の棚・リボン・案内板・天井照明
const DepartmentGiftFloor: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#f8f0ea" floor="#d8c8b8" trim="#a88a76" /><Ceil />
    {[0, 1, 2].map((k) => <group key={k}><Box p={[-8 + k * 8, 2.4, -8.4]} s={[5.4, 0.12, 0.8]} c="#e8d8c8" /><Box p={[-8 + k * 8, 4.2, -8.4]} s={[5.4, 0.12, 0.8]} c="#e8d8c8" />{[0, 1, 2, 3].map((m) => <Box key={m} p={[-9.6 + k * 8 + m * 1.1, 3.0, -8.3]} s={[0.8, 0.8, 0.6]} c={COL[(k + m) % 7]} />)}{[0, 1, 2, 3].map((m) => <Box key={m} p={[-9.6 + k * 8 + m * 1.1, 4.8, -8.3]} s={[0.8, 0.7, 0.6]} c={COL[(k + m + 3) % 7]} />)}</group>)}
    <Box p={[0, 6.8, -8.5]} s={[6, 0.9, 0.1]} c="#8a3a4a" /><Box p={[0, 0.5, -5.4]} s={[7, 1.0, 1.6]} c="#f4ece0" />{[-2, 0, 2].map((x, i) => <Box key={x} p={[x, 1.25, -5.4]} s={[0.9, 0.5, 0.7]} c={COL[i + 1]} />)}<Pend x={-4} z={-5} c="#ffe8c8" /><Pend x={4} z={-5} c="#ffe8c8" />
  </group>
);
// 2 宝石店のショーケース: ガラスケース・ビロードの台・指輪・スポットライト
const JewelryCaseBoutique: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#2a2230" floor="#3a3040" trim="#8a6a4a" />
    {[-6, 0, 6].map((x) => <group key={x}><Box p={[x, 0.9, -6]} s={[4.2, 1.8, 1.8]} c="#1a1420" /><Box p={[x, 2.0, -6]} s={[4.0, 0.7, 1.6]} c="#cfe4f0" op={0.35} />{[-1, 0, 1].map((m) => <group key={m}><Cyl p={[x + m * 1.1, 1.9, -6]} rt={0.18} h={0.22} c="#7a1a3a" /><Sph p={[x + m * 1.1, 2.2, -6]} r={0.1} c="#ffffff" e="#cfe8ff" ei={1.4 + Math.sin(frame * 0.2 + m + x)} /></group>)}<Cone p={[x, 6.4, -4.6]} r={0.5} h={0.7} c="#d8b84a" /></group>)}
    <Box p={[0, 4.4, -8.6]} s={[10, 2.4, 0.1]} c="#1a1420" e="#3a2a4a" ei={0.4} /><Sph p={[9, 3.2, -7]} r={0.6} c="#d8b84a" e="#d8b84a" ei={0.3} /><Box p={[-10, 2.4, -7.2]} s={[1.2, 4.8, 1.2]} c="#4a2a3a" />
  </group>
);
// 3 手づくりマーケット: テント屋台・小物の並ぶ台・旗・かごを持つ人の気配
const HandmadeCraftMarket: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#d8d0b8" /><Box p={[0, 6, -34]} s={[120, 44, 0.5]} c="#c8e4f6" /><Cloud x={8} y={12} z={-28} s={2} frame={frame} />{farHills("#a8c8a8", "#b8d8b8")}
    {[-7, 0, 7].map((x, i) => <group key={x}><Box p={[x - 2, 1.5, -8]} s={[0.15, 3, 0.15]} c="#8a6a4a" /><Box p={[x + 2, 1.5, -8]} s={[0.15, 3, 0.15]} c="#8a6a4a" /><Box p={[x, 3.2, -8]} s={[4.6, 0.3, 2.6]} c={["#e8584a", "#4a7ab8", "#f8d84a"][i]} /><Box p={[x, 1.0, -7.6]} s={[3.6, 0.9, 1.4]} c="#e8d8c0" />{[0, 1, 2, 3].map((m) => <Sph key={m} p={[x - 1.3 + m * 0.85, 1.6, -7.6]} r={0.25} c={COL[(m + i) % 7]} />)}</group>)}
    <Bunting x1={-12} x2={12} y={5.4} z={-9.4} sag={0.6} /><Tree x={-12} z={-6} s={1.6} /><Tree x={12} z={-6} s={1.7} c="#e8a838" /><Cyl p={[-3.5, 0.5, -4.6]} rt={0.5} rb={0.4} h={1.0} c="#c8a070" /><Sph p={[-3.5, 1.2, -4.6]} r={0.4} c="#f8a8c8" />
  </group>
);
// 4 花屋の店先: バケツの切り花・ひさし・看板・ブリキのじょうろ
const FlowerShopBucket: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#d8d4c8" /><Box p={[0, 6, -34]} s={[120, 44, 0.5]} c="#d4ecf6" /><Box p={[0, 3.2, -9]} s={[16, 6.4, 0.5]} c="#f4ecdc" /><Box p={[0, 6.6, -8.4]} s={[16.6, 0.5, 1.6]} c="#3a7a4a" /><Box p={[0, 5.6, -8.6]} s={[5, 1.0, 0.1]} c="#f4f0e4" /><Box p={[0, 2.0, -8.7]} s={[5, 3.2, 0.06]} c="#cfe4ee" />
    {[-6, -3, 0, 3, 6].map((x, i) => <group key={x}><Cyl p={[x, 0.55, -6]} rt={0.7} rb={0.55} h={1.1} c="#9aa0a8" />{[0, 1, 2, 3, 4].map((m) => <Sph key={m} p={[x - 0.4 + m * 0.2, 1.5 + (m % 2) * 0.25, -6]} r={0.22} c={COL[(i + m) % 7]} />)}</group>)}
    <Cyl p={[9, 0.5, -5]} rt={0.4} rb={0.3} h={1.0} c="#7ab0d0" /><Box p={[9.5, 0.8, -5]} s={[0.7, 0.1, 0.1]} c="#7ab0d0" /><Tree x={-11} z={-7} s={1.5} /><Lamp x={11} z={-6} glow={0.3} />
  </group>
);
// 5 チョコレート店のカウンター: 並ぶ小箱・ガラスケース・金の看板
const ChocolateShopCounter: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#f2e4d4" floor="#8a6a50" trim="#5a3a2a" /><Ceil />
    <Box p={[0, 1.0, -6]} s={[16, 2.0, 1.8]} c="#5a3a2a" /><Box p={[0, 2.3, -6]} s={[15.4, 0.7, 1.6]} c="#d8ecf4" op={0.4} />{Array.from({ length: 10 }).map((_, k) => <Box key={k} p={[-7 + k * 1.55, 2.1, -6]} s={[0.7, 0.35, 0.7]} c={["#4a2a1a", "#8a5a3a", "#d8b090", "#f8e8d8"][k % 4]} />)}
    <Box p={[0, 5.4, -8.5]} s={[9, 1.4, 0.15]} c="#3a2418" /><Box p={[0, 5.4, -8.4]} s={[7, 0.5, 0.05]} c="#d8b84a" e="#d8b84a" ei={0.5} /><Box p={[-8, 3.4, -8.4]} s={[3, 4, 0.3]} c="#e8d0b8" />{[0, 1, 2].map((k) => <Box key={k} p={[-8, 2.2 + k * 1.2, -8.2]} s={[2.4, 0.7, 0.4]} c={COL[(k * 2 + 1) % 7]} />)}<Pend x={-4} z={-5} c="#ffd8a0" /><Pend x={4} z={-5} c="#ffd8a0" />
  </group>
);
// 6 文房具店の通路: ノートの棚・万年筆ケース・カラフルな背表紙
const StationeryShopAisle: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#f4f4ee" floor="#c8c0b0" trim="#8a8270" /><Ceil />
    {[0, 1, 2, 3].map((k) => <group key={k}><Box p={[-8, 1.2 + k * 1.4, -8.3]} s={[8, 0.1, 0.7]} c="#d8d0c0" />{Array.from({ length: 12 }).map((_, m) => <Box key={m} p={[-11.4 + m * 0.62, 1.7 + k * 1.4, -8.3]} s={[0.4, 0.8, 0.5]} c={COL[(k + m) % 7]} />)}</group>)}
    <Box p={[6, 1.0, -6.4]} s={[5, 2.0, 1.8]} c="#4a4038" /><Box p={[6, 2.1, -6.4]} s={[4.6, 0.4, 1.6]} c="#d8ecf4" op={0.4} />{[0, 1, 2, 3].map((k) => <Box key={k} p={[4.6 + k * 0.9, 2.05, -6.4]} s={[0.1, 0.1, 0.8]} c={["#1a1a2a", "#7a1a2a", "#1a4a3a", "#d8b84a"][k]} />)}<Pend x={-3} z={-5} c="#fff4e0" /><Pend x={5} z={-5} c="#fff4e0" /><Cyl p={[-2, 0.5, -4.8]} rt={0.5} h={1.0} c="#c85a4a" />
  </group>
);
// 7 レコード店: 箱型の棚に並ぶレコード・壁のジャケット・ターンテーブル
const RecordShopCrates: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#3a2a28" floor="#5a4438" trim="#2a1a18" />
    {Array.from({ length: 12 }).map((_, k) => <Box key={k} p={[-11 + (k % 6) * 1.7, 4.8 + Math.floor(k / 6) * 1.7, -8.4]} s={[1.5, 1.5, 0.08]} c={COL[(k * 3) % 7]} />)}
    {[-5, 0, 5].map((x) => <group key={x}><Box p={[x, 0.7, -6.2]} s={[3.4, 1.4, 1.2]} c="#8a6a4a" />{Array.from({ length: 9 }).map((_, m) => <Box key={m} p={[x - 1.4 + m * 0.35, 1.7, -6.2]} s={[0.08, 0.9, 0.9]} c={["#1a1a1a", "#e8584a", "#f4f0e0", "#4a7ab8"][m % 4]} />)}</group>)}
    <Box p={[9, 1.1, -6.2]} s={[2.6, 0.5, 1.8]} c="#2a2a30" /><Cyl p={[9, 1.4, -6.2]} rt={0.7} h={0.08} c="#101010" /><Cyl p={[9, 1.45, -6.2]} rt={0.18} h={0.08} c="#e8584a" /><Pend x={-3} z={-4.6} c="#ffb860" /><Pend x={4} z={-4.6} c="#ffb860" />
  </group>
);
// 8 朝のパン屋: ガラス窓・トレイのパン・のれん・店先の黒板
const BakeryMorning: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#d8d0c0" /><Box p={[0, 6, -34]} s={[120, 44, 0.5]} c="#ffe8cc" /><Cloud x={-8} y={12} z={-28} s={2} frame={frame} c="#fff4e4" />
    <Box p={[0, 3.0, -9]} s={[14, 6, 0.5]} c="#f2d8b0" /><Box p={[0, 6.3, -8.4]} s={[14.6, 0.6, 1.6]} c="#a8582a" /><Win x={-3} y={2.6} z={-8.7} w={5} h={2.6} c="#fff0d0" e={0.7} fr="#6a4a2a" />{[0, 1, 2, 3, 4].map((k) => <Sph key={k} p={[-5 + k * 1.0, 1.7, -8.4]} r={0.32} c="#c8883a" sc={[1.3, 0.7, 1]} />)}<Steam x={-3} y={2.0} z={-8.4} frame={frame} />
    <Box p={[5.4, 2.0, -8.7]} s={[1.8, 3.6, 0.1]} c="#7a4a2a" /><Box p={[9, 1.4, -5.4]} s={[1.5, 2.2, 0.15]} c="#2a3a32" /><Box p={[9, 1.6, -5.3]} s={[1.1, 1.3, 0.03]} c="#f4f0e4" /><Tree x={-11} z={-7} s={1.5} c="#e8a838" /><Lamp x={11} z={-7} glow={0.2} />
  </group>
);
// 9 夕方のベランダ: 手すり・植木鉢・物干し・遠くの街と夕焼け
const BalconyApartmentEvening: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#8a8a90" /><Box p={[0, 6, -34]} s={[120, 44, 0.5]} c="#f4b890" /><Cloud x={-10} y={11} z={-28} s={2.2} frame={frame} c="#ffd8c0" /><Skyline z={-24} n={16} seed={9} c="#6a5a7a" lit={0.5} h0={1.4} />
    <Box p={[0, 1.0, -5]} s={[24, 0.12, 0.12]} c="#d8d8de" />{Array.from({ length: 13 }).map((_, k) => <Cyl key={k} p={[-12 + k * 2, 0.5, -5]} rt={0.05} h={1.0} c="#d8d8de" />)}<Box p={[0, 0.05, -5]} s={[24, 0.1, 3]} c="#b8a898" />
    {[-7, 7].map((x, i) => <group key={x}><Cyl p={[x, 0.4, -5.2]} rt={0.4} rb={0.3} h={0.8} c="#c8785a" /><Sph p={[x, 1.1, -5.2]} r={0.5} c={["#4f9a4e", "#f87aa8"][i]} /></group>)}
    <Box p={[0, 3.8, -6.4]} s={[10, 0.08, 0.08]} c="#6a6a72" />{[0, 1, 2].map((k) => <Box key={k} p={[-3 + k * 2.6, 3.0, -6.4]} s={[1.6, 1.6, 0.04]} c={["#f4f0e0", "#8ac0e8", "#f8a8c8"][k]} />)}
  </group>
);
// 10 夜の部屋のソファ: ランプ・本棚・ブランケット・窓の夜景
const LivingRoomSofaNight: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#3a3448" floor="#5a4a44" trim="#2a2438" />
    <Win x={-6} y={4.2} z={-8.7} w={5} h={3.6} c="#1a2448" e={0.6} fr="#8a7a6a" /><Skyline z={-9.0} n={8} seed={3} c="#2a3258" lit={1.0} h0={1.0} />
    <Box p={[6, 3.0, -8.5]} s={[4, 5.6, 0.5]} c="#6a4a38" />{[0, 1, 2, 3].map((k) => <group key={k}>{[0, 1, 2, 3, 4, 5].map((m) => <Box key={m} p={[4.6 + m * 0.5, 1.2 + k * 1.3, -8.1]} s={[0.35, 0.9, 0.4]} c={COL[(k + m) % 7]} />)}</group>)}
    <Box p={[0, 0.5, -6]} s={[6, 1.0, 2]} c="#6a8aa8" /><Box p={[0, 1.4, -6.8]} s={[6, 1.6, 0.5]} c="#6a8aa8" /><Box p={[-1.4, 1.1, -5.6]} s={[1.6, 0.2, 1.2]} c="#e8a8a0" /><Cyl p={[-5, 1.4, -5]} rt={0.05} h={2.8} c="#444" /><Cone p={[-5, 3.0, -5]} r={0.6} h={0.6} c="#ffd890" /><Sph p={[-5, 2.8, -5]} r={0.2} c="#fff2c2" e="#ffd37a" ei={2.2} />
  </group>
);
// 11 夜のキッチン: 調理台・鍋の湯気・吊り戸棚・窓
const KitchenCookingNight: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#f4ecdc" floor="#a89a88" trim="#7a6a58" /><Ceil />
    <Box p={[-4, 1.0, -8.2]} s={[14, 2.0, 1.4]} c="#e8e0d0" /><Box p={[-4, 2.05, -8.2]} s={[14, 0.12, 1.5]} c="#8a8a90" /><Box p={[-4, 5.4, -8.4]} s={[14, 1.6, 0.8]} c="#c8a878" />
    <Cyl p={[-6, 2.5, -8.2]} rt={0.7} h={0.9} c="#b8bcc4" /><Steam x={-6} y={3.1} z={-8.2} frame={frame} n={4} /><Cyl p={[-2.5, 2.35, -8.2]} rt={0.5} h={0.5} c="#c8584a" /><Box p={[0.6, 2.2, -8.2]} s={[1.4, 0.1, 0.8]} c="#a07a50" />{[0, 1, 2].map((k) => <Sph key={k} p={[0.2 + k * 0.5, 2.4, -8.2]} r={0.2} c={["#e8584a", "#5aa86a", "#f8d84a"][k]} />)}
    <Win x={8} y={4.0} z={-8.7} w={3.6} h={3} c="#1a2448" e={0.5} fr="#7a6a58" /><Box p={[7, 1.4, -5.4]} s={[3.4, 0.2, 1.6]} c="#d8c8a8" /><Pend x={0} z={-5} c="#ffe0a0" />
  </group>
);
// 12 夕方の屋上庭園: 花壇・ベンチ・手すり・遠い街と夕焼け
const RooftopGardenDusk: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#b8a898" /><Box p={[0, 6, -34]} s={[120, 44, 0.5]} c="#f0a07a" /><Cloud x={8} y={12} z={-28} s={2.4} frame={frame} c="#ffd0b0" /><Skyline z={-22} n={18} seed={5} c="#6a4a6a" lit={0.6} h0={1.6} />
    <Fence x1={-14} x2={14} z={-9} h={1.4} c="#6a6a72" /><Bench x={-6} z={-6} w={2.6} /><FlowerBed x={4} z={-6} w={3.6} seed={7} /><FlowerBed x={9} z={-6} w={3} seed={3} /><Hedge x={-11} z={-6.5} w={3.2} h={1.2} /><Tree x={11} z={-8} s={1.3} c="#d8682a" /><Bunting x1={-10} x2={2} y={4.2} z={-7} sag={0.5} /><Lamp x={0} z={-7.4} glow={0.6} />
  </group>
);
// 13 夕方のバス停: 屋根つきの待合・時刻表・ベンチ・歩道の街灯
const BusStopEvening: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#8a8e96" /><Box p={[0, 6, -34]} s={[120, 44, 0.5]} c="#f4b890" /><Cloud x={-6} y={11} z={-28} s={2} frame={frame} c="#ffd8c0" /><Box p={[0, 0.03, -8]} s={[40, 0.06, 6]} c="#5a5e66" />{Array.from({ length: 8 }).map((_, k) => <Box key={k} p={[-14 + k * 4, 0.07, -8]} s={[2, 0.04, 0.2]} c="#f4f0d8" />)}
    <Box p={[0, 3.4, -5.6]} s={[7, 0.25, 2.4]} c="#3a6aa8" /><Box p={[-3.3, 1.7, -5.6]} s={[0.15, 3.4, 0.15]} c="#c8c8d0" /><Box p={[3.3, 1.7, -5.6]} s={[0.15, 3.4, 0.15]} c="#c8c8d0" /><Box p={[0, 1.8, -6.7]} s={[7, 3.2, 0.1]} c="#cfe4ee" op={0.4} /><Box p={[-2.4, 1.9, -6.6]} s={[1.0, 1.4, 0.04]} c="#f4f0e4" /><Bench x={0.6} z={-5.6} w={2.8} />
    <Cyl p={[6.4, 1.8, -5]} rt={0.06} h={3.6} c="#6a6a72" /><Cyl p={[6.4, 3.5, -5]} rt={0.5} h={0.1} c="#d8302a" rot={[1.57, 0, 0]} /><Lamp x={-8} z={-4.6} glow={0.7} /><Tree x={10} z={-9} s={1.6} c="#d8682a" />
  </group>
);
// 14 川沿いの自転車道: 川面・並木・橋・自転車置き場
const RiversideCyclingPath: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#b8d0a0" /><Box p={[0, 6, -34]} s={[120, 44, 0.5]} c="#bfe4f8" /><Cloud x={-10} y={12} z={-28} s={2.2} frame={frame} />{farHills("#a8c8a8", "#b8d8b8")}
    <Box p={[0, 0.04, -11]} s={[60, 0.08, 7]} c="#7ab0d8" op={0.95} />{[0, 1, 2, 3, 4].map((k) => <Box key={k} p={[-10 + k * 5 + Math.sin(frame * 0.05 + k) * 0.4, 0.1, -11]} s={[2, 0.02, 0.1]} c="#e8f4fc" />)}
    <Box p={[0, 0.03, -5.4]} s={[40, 0.06, 2.4]} c="#d8b8a0" /><Box p={[0, 1.6, -14.4]} s={[18, 0.4, 1.8]} c="#a8a8b0" />{[-7, 0, 7].map((x) => <Cyl key={x} p={[x, 0.8, -14.4]} rt={0.35} h={1.6} c="#8a8a92" />)}
    {[-11, -6, 6, 11].map((x, i) => <Tree key={x} x={x} z={-8} s={1.5 + (i % 2) * 0.3} c={i % 2 ? "#e8a838" : "#5fae5a"} />)}<Box p={[3, 0.5, -4]} s={[1.6, 0.05, 0.05]} c="#c8c8d0" /><Cyl p={[2.4, 0.4, -4]} rt={0.4} h={0.05} c="#2a2a30" rot={[1.57, 0, 0]} /><Cyl p={[3.6, 0.4, -4]} rt={0.4} h={0.05} c="#2a2a30" rot={[1.57, 0, 0]} />
  </group>
);
// 15 温室の植物園: ガラスの屋根・ヤシの木・花の鉢・小道
const GreenhouseBotanical: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#c8c0a8" /><Box p={[0, 6, -34]} s={[120, 44, 0.5]} c="#d8f0e4" />{[-12, -6, 0, 6, 12].map((x) => <Box key={x} p={[x, 6, -12]} s={[0.2, 12, 0.2]} c="#f4f4f0" />)}<Box p={[0, 11.6, -12]} s={[30, 0.2, 0.2]} c="#f4f4f0" /><Box p={[0, 6, -12.2]} s={[30, 12, 0.05]} c="#e4f8ee" op={0.3} />
    {[-9, 9].map((x) => <group key={x}><Cyl p={[x, 3, -7.6]} rt={0.2} rb={0.28} h={6} c="#7a5a3a" />{[0, 1, 2, 3, 4].map((k) => <Cone key={k} p={[x + Math.cos(k * 1.3) * 1.4, 6.2, -7.6 + Math.sin(k * 1.3) * 1.4]} r={0.5} h={2.4} c="#3f8a4a" />)}</group>)}
    <Box p={[0, 0.04, -5.2]} s={[26, 0.08, 1.8]} c="#e0d4b8" />{[-5, -1.5, 2, 5.5].map((x, i) => <group key={x}><Cyl p={[x, 0.45, -8]} rt={0.5} rb={0.4} h={0.9} c="#c8785a" /><Sph p={[x, 1.2, -8]} r={0.6} c={["#f87aa8", "#f8d84a", "#e8584a", "#b58be8"][i]} /></group>)}<Bench x={-2} z={-4.2} w={2.6} />
  </group>
);
// 16 陶芸教室の工房: ろくろ・棚の器・粘土の台・窓
const PotteryKilnWorkshop: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#ece0d0" floor="#a8947c" trim="#6a5a46" />
    <Box p={[-6, 3.0, -8.4]} s={[7, 0.12, 0.8]} c="#a07a52" /><Box p={[-6, 4.6, -8.4]} s={[7, 0.12, 0.8]} c="#a07a52" />{[0, 1, 2, 3, 4].map((k) => <group key={k}><Cyl p={[-8.6 + k * 1.3, 3.4, -8.3]} rt={0.4} rb={0.28} h={0.7} c={["#e8d8c0", "#4a7ab8", "#c8785a", "#f4f0e4", "#5a8a6a"][k]} /><Cyl p={[-8.6 + k * 1.3, 5.0, -8.3]} rt={0.3} rb={0.42} h={0.7} c={["#c8785a", "#e8d8c0", "#5a8a6a", "#4a7ab8", "#f4f0e4"][k]} /></group>)}
    <Win x={8} y={4.4} z={-8.7} w={4.2} h={3.4} c="#cfe8f6" e={0.7} fr="#6a5a46" />
    <Box p={[0, 0.6, -6]} s={[2.4, 1.2, 1.6]} c="#8a6a50" /><Cyl p={[0, 1.3, -6]} rt={0.7} h={0.16} c="#c8c8d0" /><Sph p={[0, 1.6, -6]} r={0.4} c="#b8785a" sc={[1, 0.8, 1]} /><Box p={[-5, 0.5, -5]} s={[3, 1.0, 1.4]} c="#a07a52" /><Sph p={[-5.6, 1.2, -5]} r={0.4} c="#c8a888" /><Pend x={-2} z={-4.6} c="#fff0d0" /><Pend x={4} z={-4.6} c="#fff0d0" />
  </group>
);
// 17 夜市の屋台通り: 提灯・屋台の並び・湯気・夜空
const NightMarketStalls: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#3a3a44" /><Box p={[0, 7, -32]} s={[120, 44, 0.5]} c="#14183a" /><Stars n={20} frame={frame} y0={12} />
    {[-8, 0, 8].map((x, i) => <group key={x}><Box p={[x, 1.0, -8]} s={[5, 2.0, 2]} c="#6a4a38" /><Box p={[x, 3.6, -8]} s={[5.4, 0.3, 2.6]} c={["#d8302a", "#f8a838", "#2aa85a"][i]} /><Box p={[x - 2.5, 2.4, -8]} s={[0.12, 4, 0.12]} c="#8a8a92" /><Box p={[x + 2.5, 2.4, -8]} s={[0.12, 4, 0.12]} c="#8a8a92" /><Steam x={x} y={2.1} z={-8} frame={frame + i * 7} /></group>)}
    {[-12, -6, -2, 2, 6, 12].map((x, i) => <Lantern key={x} x={x} y={4.8 + (i % 2) * 0.5} z={-6} c={["#ff9a3a", "#ff4a3a"][i % 2]} />)}<Bunting x1={-14} x2={14} y={6.2} z={-6.4} sag={0.7} /><Lamp x={-4} z={-4.8} glow={0.6} /><Lamp x={4} z={-4.8} glow={0.6} />
  </group>
);
// 18 岬の灯台の夜: 灯台・崖・海・星と月
const LighthouseCliffNight: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#3a4a3a" /><Box p={[0, 7, -34]} s={[120, 44, 0.5]} c="#0e1430" /><Stars n={32} frame={frame} y0={11} /><Moon x={10} y={13} />
    <Box p={[0, 0.1, -20]} s={[80, 0.2, 20]} c="#16285a" op={0.95} />{[0, 1, 2, 3].map((k) => <Box key={k} p={[8 + k * 1.2, 0.25, -16 - k * 1.4]} s={[0.8, 0.03, 0.08]} c="#e8e8f4" op={0.7} />)}
    <Cyl p={[-8, 3.4, -9]} rt={0.9} rb={1.4} h={6.8} c="#f4f0e8" /><Cyl p={[-8, 5.0, -9]} rt={1.0} rb={1.0} h={0.8} c="#d8302a" /><Cyl p={[-8, 7.4, -9]} rt={0.9} h={0.9} c="#ffe8a0" e="#ffe8a0" ei={1.8} /><Cone p={[-8, 8.4, -9]} r={1.1} h={1.0} c="#2a2a30" />
    <Box p={[-12, 6, -9]} s={[7, 0.3, 1.6]} c="#ffe8a0" op={0.18} /><Fence x1={-4} x2={10} z={-6} h={1.0} c="#c8c8d0" /><Bench x={3} z={-4.8} w={2.6} /><Lamp x={7} z={-5} glow={0.6} />
  </group>
);

export const P22_PLACES = ["department_gift_floor", "jewelry_case_boutique", "handmade_craft_market", "flower_shop_bucket", "chocolate_shop_counter", "stationery_shop_aisle", "record_shop_crates", "bakery_morning", "balcony_apartment_evening", "living_room_sofa_night", "kitchen_cooking_night", "rooftop_garden_dusk", "bus_stop_evening", "riverside_cycling_path", "greenhouse_botanical", "pottery_kiln_workshop", "night_market_stalls", "lighthouse_cliff_night"] as const;
export type P22Place = (typeof P22_PLACES)[number];

type Look = { bg: string; fog: string; amb: number; ambColor: string; dir: number; dirColor: string; dirPos: V3 };
const NIGHT = (bg: string, amb = 0.95): Look => ({ bg, fog: bg, amb, ambColor: "#b0b8ff", dir: 1.1, dirColor: "#dfe4ff", dirPos: [0, 8, 12] });
const INDOOR = (bg: string, ambColor: string, dirColor: string): Look => ({ bg, fog: bg, amb: 1.0, ambColor, dir: 1.0, dirColor, dirPos: [0, 7, 11] });
const DAY = (bg: string, fog: string): Look => ({ bg, fog, amb: 1.0, ambColor: "#ffffff", dir: 1.4, dirColor: "#fff6e0", dirPos: [-6, 12, 10] });
const DUSK = (bg: string): Look => ({ bg, fog: bg, amb: 1.0, ambColor: "#ffd8c0", dir: 1.2, dirColor: "#ffc890", dirPos: [-8, 6, 10] });
export const P22_LOOK: Record<P22Place, Look> = {
  department_gift_floor: INDOOR("#f8f0ea", "#fff6ee", "#ffffff"),
  jewelry_case_boutique: INDOOR("#2a2230", "#e8d8f0", "#ffe8d0"),
  handmade_craft_market: DAY("#c8e4f6", "#e4f2fa"),
  flower_shop_bucket: DAY("#d4ecf6", "#eaf6fa"),
  chocolate_shop_counter: INDOOR("#f2e4d4", "#ffeedd", "#ffe8d0"),
  stationery_shop_aisle: INDOOR("#f4f4ee", "#fffff8", "#ffffff"),
  record_shop_crates: INDOOR("#3a2a28", "#ffd8b0", "#ffc890"),
  bakery_morning: DAY("#ffe8cc", "#fff0dc"),
  balcony_apartment_evening: DUSK("#f4b890"),
  living_room_sofa_night: INDOOR("#3a3448", "#d8d0ff", "#ffe0c0"),
  kitchen_cooking_night: INDOOR("#f4ecdc", "#fff4e4", "#ffffff"),
  rooftop_garden_dusk: DUSK("#f0a07a"),
  bus_stop_evening: DUSK("#f4b890"),
  riverside_cycling_path: DAY("#bfe4f8", "#e0f2fc"),
  greenhouse_botanical: DAY("#d8f0e4", "#eaf8f0"),
  pottery_kiln_workshop: INDOOR("#ece0d0", "#fff2e0", "#ffffff"),
  night_market_stalls: NIGHT("#14183a", 1.0),
  lighthouse_cliff_night: NIGHT("#0e1430", 1.05),
};
export const Backdrop22: React.FC<{ place: P22Place; frame: number }> = ({ place, frame }) => {
  switch (place) {
    case "department_gift_floor": return <DepartmentGiftFloor frame={frame} />;
    case "jewelry_case_boutique": return <JewelryCaseBoutique frame={frame} />;
    case "handmade_craft_market": return <HandmadeCraftMarket frame={frame} />;
    case "flower_shop_bucket": return <FlowerShopBucket frame={frame} />;
    case "chocolate_shop_counter": return <ChocolateShopCounter frame={frame} />;
    case "stationery_shop_aisle": return <StationeryShopAisle frame={frame} />;
    case "record_shop_crates": return <RecordShopCrates frame={frame} />;
    case "bakery_morning": return <BakeryMorning frame={frame} />;
    case "balcony_apartment_evening": return <BalconyApartmentEvening frame={frame} />;
    case "living_room_sofa_night": return <LivingRoomSofaNight frame={frame} />;
    case "kitchen_cooking_night": return <KitchenCookingNight frame={frame} />;
    case "rooftop_garden_dusk": return <RooftopGardenDusk frame={frame} />;
    case "bus_stop_evening": return <BusStopEvening frame={frame} />;
    case "riverside_cycling_path": return <RiversideCyclingPath frame={frame} />;
    case "greenhouse_botanical": return <GreenhouseBotanical frame={frame} />;
    case "pottery_kiln_workshop": return <PotteryKilnWorkshop frame={frame} />;
    case "night_market_stalls": return <NightMarketStalls frame={frame} />;
    case "lighthouse_cliff_night": return <LighthouseCliffNight frame={frame} />;
  }
};
