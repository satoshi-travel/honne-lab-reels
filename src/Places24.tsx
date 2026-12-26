// 20261228_001「追いかけたくなる=好き?」用の場所セット(18か所・すべて新しい場所)。
import React from "react";
import { Box, Cyl, Sph, Cone, Ground, Tree, Lamp, Cloud, Bench, Hedge, FlowerBed, Fence, Bunting, farHills } from "./Places2";
import { Stars, Lantern, Skyline, Moon } from "./Places3";
import { Room, Win, Pend, Ceil, Steam } from "./Places7";

type V3 = [number, number, number];
const COL = ["#e8584a", "#4a7ab8", "#f8d84a", "#f8a8c8", "#5aa86a", "#e8e0d0", "#b58be8"];
const SKY = (c: string) => <Box p={[0, 6, -34]} s={[120, 44, 0.5]} c={c} />;

// 1 雨の窓辺のカフェ席: 雨だれの窓・マグ・伏せたスマホ・観葉植物
const WindowSeatRainyCafe: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#d8d4cc" floor="#8a7a66" trim="#5a4a3a" /><Ceil />
    <Win x={0} y={4.4} z={-8.7} w={14} h={4.6} c="#a8b4c4" e={0.6} fr="#5a4a3a" />
    {Array.from({ length: 22 }).map((_, k) => <Box key={k} p={[-6.6 + (k % 11) * 1.32, 6.4 - ((frame * 0.35 + k * 1.3) % 4.2), -8.5]} s={[0.05, 0.4, 0.03]} c="#e8f0ff" op={0.8} />)}
    <Box p={[0, 1.6, -6.2]} s={[9, 0.18, 1.6]} c="#a07a52" /><Box p={[-3.4, 0.8, -6.2]} s={[0.25, 1.6, 1.2]} c="#7a5a3a" /><Box p={[3.4, 0.8, -6.2]} s={[0.25, 1.6, 1.2]} c="#7a5a3a" />
    <Cyl p={[-1.2, 1.9, -6.2]} rt={0.3} h={0.45} c="#f4f0e8" /><Steam x={-1.2} y={2.3} z={-6.2} frame={frame} n={3} /><Box p={[1.4, 1.72, -6.2]} s={[0.7, 0.06, 1.2]} c="#2a2a32" /><Cyl p={[-8, 0.7, -6.8]} rt={0.7} rb={0.55} h={1.4} c="#e8e0d0" /><Sph p={[-8, 2.0, -6.8]} r={0.9} c="#4f9a4e" /><Pend x={-3} z={-5} c="#ffe8c0" /><Pend x={3} z={-5} c="#ffe8c0" />
  </group>
);
// 2 書店の平台コーナー: 平積みの本・棚・ポスター・脚立
const BookshopPosterCorner: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#efe6d6" floor="#9a7e5e" trim="#5a4430" /><Ceil />
    {[-9, -3, 3, 9].map((x) => <group key={x}><Box p={[x, 3.0, -8.4]} s={[4.6, 6.0, 0.9]} c="#8a6a46" />{[0, 1, 2, 3].map((k) => <group key={k}>{[0, 1, 2, 3, 4].map((m) => <Box key={m} p={[x - 1.7 + m * 0.85, 1.0 + k * 1.4, -7.9]} s={[0.6, 1.0, 0.5]} c={COL[(k + m + Math.abs(x)) % 7]} />)}</group>)}</group>)}
    <Box p={[0, 0.7, -5.4]} s={[7, 0.8, 2.6]} c="#a88a62" />{[0, 1, 2, 3, 4, 5].map((k) => <Box key={k} p={[-2.6 + k * 1.05, 1.2, -5.4]} s={[0.8, 0.22, 1.2]} c={COL[k % 7]} />)}<Box p={[9, 5.2, -8.0]} s={[2.4, 3.2, 0.08]} c="#f8d8e0" /><Pend x={-4} z={-4.6} c="#fff0d0" /><Pend x={4} z={-4.6} c="#fff0d0" />
  </group>
);
// 3 午後の陶芸教室: ろくろ・棚の器・粘土の台・窓
const PotteryStudioAfternoon: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#e8dcc8" floor="#b8a488" trim="#7a6446" /><Ceil />
    <Box p={[-4, 4.0, -8.4]} s={[8, 0.2, 1.0]} c="#8a6a46" />{[0, 1, 2, 3, 4, 5, 6].map((k) => <Cyl key={k} p={[-7.4 + k * 1.1, 4.5, -8.3]} rt={0.35 + (k % 3) * 0.06} rb={0.25} h={0.8} c={COL[(k + 1) % 7]} />)}
    <Cyl p={[-2, 1.2, -6]} rt={1.0} h={0.14} c="#8a8a92" /><Cyl p={[-2, 0.6, -6]} rt={0.3} h={1.2} c="#6a6a72" /><Cyl p={[-2, 1.6, -6]} rt={0.4} rb={0.6} h={0.7} c="#c8785a" />
    <Box p={[5, 1.0, -6.2]} s={[5, 0.2, 2]} c="#a88a62" /><Sph p={[4, 1.5, -6.2]} r={0.5} c="#b8684a" sc={[1.4, 0.8, 1]} /><Win x={8} y={4.6} z={-8.7} w={4} h={3.4} c="#fff0c8" e={0.9} fr="#7a6446" /><Pend x={1} z={-4.8} c="#fff4d8" />
  </group>
);
// 4 大学の掲示板ホール: 掲示板・貼り紙・ベンチ・出入口
const CampusNoticeboardHall: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#e6e8ec" floor="#a8a8b0" trim="#6a6a74" /><Ceil />
    <Box p={[-3, 3.6, -8.5]} s={[11, 4.6, 0.16]} c="#a88a62" />{Array.from({ length: 16 }).map((_, k) => <Box key={k} p={[-7.4 + (k % 8) * 1.3, 4.6 - Math.floor(k / 8) * 1.8, -8.35]} s={[1.0, 1.3, 0.03]} c={COL[(k * 3) % 7]} rot={[0, 0, ((k % 3) - 1) * 0.06]} />)}
    <Box p={[8, 2.4, -8.5]} s={[3, 4.8, 0.2]} c="#7aa8c8" /><Box p={[8, 2.4, -8.35]} s={[0.06, 4.6, 0.1]} c="#4a6a88" /><Bench x={-4} z={-5.4} w={3.4} /><Box p={[4, 0.5, -5.4]} s={[1.6, 1.0, 0.8]} c="#5a7a9a" /><Pend x={-5} z={-4.8} c="#ffffff" /><Pend x={3} z={-4.8} c="#ffffff" />
  </group>
);
// 5 スピードデートの丸テーブル: 並ぶ小さな丸テーブル・花・ベル・横断幕
const SpeedDateRoundTables: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#f2e4e0" floor="#b89a86" trim="#8a6a58" /><Ceil />
    {[-8, -2.7, 2.7, 8].map((x, i) => <group key={x}><Cyl p={[x, 1.0, -6.4]} rt={1.1} h={0.12} c="#f8f4ec" /><Cyl p={[x, 0.5, -6.4]} rt={0.12} h={1.0} c="#7a6a5a" /><Cyl p={[x, 1.3, -6.4]} rt={0.12} h={0.4} c="#e8f0f0" /><Sph p={[x, 1.65, -6.4]} r={0.22} c={COL[(i * 2 + 3) % 7]} />{[-1.5, 1.5].map((dx) => <Cyl key={dx} p={[x + dx, 0.5, -6.4]} rt={0.4} h={0.1} c="#8a5a4a" />)}</group>)}
    <Box p={[0, 6.0, -8.5]} s={[14, 1.2, 0.1]} c="#e8788a" /><Box p={[0, 6.0, -8.42]} s={[12, 0.5, 0.05]} c="#fff0f4" /><Cyl p={[10, 1.0, -8]} rt={0.35} h={0.5} c="#e8c040" /><Bunting x1={-12} x2={12} y={7.2} z={-8} sag={0.8} /><Pend x={-5} z={-4.8} c="#ffe0e8" /><Pend x={5} z={-4.8} c="#ffe0e8" />
  </group>
);
// 6 映画館のロビー: ポスター・売店・ポップコーン機・赤い絨毯
const CinemaLobbyPopcorn: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#3a2a3a" floor="#8a2a3a" trim="#2a1a2a" /><Ceil />
    {[-9, -5, -1].map((x, i) => <Box key={x} p={[x, 4.0, -8.5]} s={[2.8, 4.0, 0.1]} c={COL[(i * 2 + 1) % 7]} e={COL[(i * 2 + 1) % 7]} ei={0.4} />)}
    <Box p={[6, 1.2, -8.0]} s={[6, 2.4, 1.6]} c="#d8d4cc" /><Box p={[6, 2.5, -8.0]} s={[6, 0.14, 1.8]} c="#4a4a52" /><Box p={[6, 4.4, -8.4]} s={[5, 1.0, 0.1]} c="#1a1a22" e="#ffd84a" ei={0.9} />
    <Box p={[2.2, 1.5, -6.4]} s={[1.4, 3.0, 1.2]} c="#c83a3a" /><Box p={[2.2, 2.6, -5.78]} s={[1.0, 1.2, 0.06]} c="#fff4d0" e="#ffe8a0" ei={0.7} />{[0, 1, 2, 3, 4].map((k) => <Sph key={k} p={[2.2 + Math.sin(k) * 0.3, 3.2 + k * 0.1, -6.4]} r={0.2} c="#fff0c0" />)}<Pend x={-3} z={-4.8} c="#ffc8a0" />
  </group>
);
// 7 川沿いの自転車道: 川・土手・自転車・遠い橋
const RiversideBikePath: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#b8d498" />{SKY("#cfe8f8")}<Cloud x={-10} y={12} z={-28} s={2.2} frame={frame} />{farHills("#a8c8b8", "#b8d8c8")}
    <Box p={[0, 0.04, -14]} s={[80, 0.06, 8]} c="#7ab8d8" /><Box p={[0, 0.06, -12]} s={[80, 0.04, 0.3]} c="#e8f4ff" op={0.7} /><Box p={[0, 0.03, -6.6]} s={[40, 0.06, 2.4]} c="#d8c4a0" />
    <Box p={[8, 2.0, -14]} s={[14, 0.5, 1.2]} c="#8a8a92" />{[3, 8, 13].map((x) => <Cyl key={x} p={[x, 1.0, -14]} rt={0.3} h={2.0} c="#6a6a72" />)}
    <Cyl p={[-5, 0.5, -5.2]} rt={0.5} h={0.08} c="#1a1a22" rot={[1.57, 0, 0]} /><Cyl p={[-3.6, 0.5, -5.2]} rt={0.5} h={0.08} c="#1a1a22" rot={[1.57, 0, 0]} /><Box p={[-4.3, 1.0, -5.2]} s={[1.5, 0.08, 0.08]} c="#e8584a" />
    <Tree x={-11} z={-9} s={1.6} c="#e8a838" /><Tree x={12} z={-8} s={1.5} /><Lamp x={3} z={-5} glow={0.2} /><FlowerBed x={-1} z={-4.4} w={3} seed={6} />
  </group>
);
// 8 朝の花市場: 花のバケツ・屋根のテント・木箱・朝の光
const FlowerMarketMorning: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#d8d0c0" />{SKY("#d8ecf8")}<Cloud x={9} y={12} z={-28} s={2} frame={frame} />
    {[-8, 0, 8].map((x, i) => <group key={x}><Box p={[x, 4.6, -8.4]} s={[6.6, 0.2, 3.2]} c={["#e8584a", "#f8d84a", "#5aa86a"][i]} rot={[0.18, 0, 0]} />{[-3, 3].map((dx) => <Cyl key={dx} p={[x + dx, 2.3, -7]} rt={0.1} h={4.6} c="#7a5a3a" />)}<Box p={[x, 1.0, -7.6]} s={[5.6, 1.0, 1.4]} c="#a88a62" />{[0, 1, 2, 3, 4].map((k) => <group key={k}><Cyl p={[x - 2.2 + k * 1.1, 1.7, -7.6]} rt={0.38} rb={0.3} h={0.6} c="#c8d4d8" /><Sph p={[x - 2.2 + k * 1.1, 2.2, -7.6]} r={0.42} c={COL[(k + i * 2) % 7]} /></group>)}</group>)}
    <Box p={[-3, 0.3, -4.8]} s={[1.2, 0.6, 0.9]} c="#b89870" /><Box p={[3.4, 0.3, -4.6]} s={[1.2, 0.6, 0.9]} c="#b89870" /><Sph p={[-3, 0.8, -4.8]} r={0.4} c="#f8a8c8" /><Sph p={[3.4, 0.8, -4.6]} r={0.4} c="#f8d84a" />
  </group>
);
// 9 夕暮れのバス停: 屋根つきバス停・時刻表・街灯・遠いバス
const BusStopDusk: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#8a8a92" />{SKY("#f8b898")}<Sph p={[8, 3.6, -30]} r={3} c="#fff0b0" e="#ffd890" ei={1.2} /><Skyline z={-22} n={14} seed={3} c="#7a6a88" lit={0.4} h0={2} />
    <Box p={[0, 0.05, -6.6]} s={[40, 0.08, 2.4]} c="#6a6a72" /><Box p={[0, 0.1, -3.6]} s={[40, 0.06, 0.2]} c="#f8f4e8" />
    <Box p={[-2, 3.4, -6.2]} s={[5, 0.2, 2.2]} c="#4a7ab8" />{[-4.4, 0.4].map((x) => <Cyl key={x} p={[x, 1.7, -6.2]} rt={0.08} h={3.4} c="#6a6a72" />)}<Bench x={-2} z={-6.4} w={3} /><Box p={[3.4, 2.6, -6.4]} s={[0.9, 1.5, 0.1]} c="#f4f0e8" /><Box p={[3.4, 3.4, -6.34]} s={[0.7, 0.3, 0.04]} c="#e8584a" />
    <Box p={[12, 1.6, -9]} s={[6, 2.6, 2]} c="#e8584a" /><Box p={[12, 2.0, -7.98]} s={[5, 1.0, 0.05]} c="#cfe6f6" /><Lamp x={6} z={-5.4} glow={0.7} />
  </group>
);
// 10 ゲームセンターのクレーン機: 並ぶクレーン機・ぬいぐるみ・光るネオン
const ArcadeClawMachines: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#2a2a4a" floor="#3a3a5a" trim="#1a1a30" /><Ceil />
    {[-9, -4.5, 0, 4.5, 9].map((x, i) => <group key={x}><Box p={[x, 2.2, -7.8]} s={[3.2, 4.4, 2.4]} c={COL[(i * 2) % 7]} e={COL[(i * 2) % 7]} ei={0.25} /><Box p={[x, 2.8, -6.58]} s={[2.5, 2.4, 0.06]} c="#cfe6f6" op={0.55} />{[0, 1, 2, 3].map((k) => <Sph key={k} p={[x - 0.9 + k * 0.6, 1.9 + (k % 2) * 0.4, -7.2]} r={0.3} c={COL[(k + i + 3) % 7]} />)}<Box p={[x, 3.4 + Math.sin(frame * 0.05 + i) * 0.2, -7.2]} s={[0.06, 0.8, 0.06]} c="#8a8a92" /></group>)}
    <Box p={[0, 6.6, -8.4]} s={[18, 1.0, 0.1]} c="#ff4aa8" e="#ff4aa8" ei={0.9 + Math.sin(frame * 0.15) * 0.3} /><Pend x={-5} z={-4.6} c="#c8a8ff" /><Pend x={5} z={-4.6} c="#a8d8ff" />
  </group>
);
// 11 茶室の庭: 縁側・飛び石・竹垣・つくばい
const TeaRoomGardenWalk: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#b8c8a0" />{SKY("#e0eee4")}<Cloud x={-8} y={12} z={-28} s={2} frame={frame} />
    <Box p={[0, 1.2, -9]} s={[16, 2.4, 1.6]} c="#f0e8d4" /><Box p={[0, 2.6, -9]} s={[17, 0.5, 2.2]} c="#6a4a3a" />{[-6, -2, 2, 6].map((x) => <Box key={x} p={[x, 1.1, -8.18]} s={[2.6, 2.0, 0.06]} c="#f8f4e4" />)}
    {[0, 1, 2, 3, 4].map((k) => <Cyl key={k} p={[-6 + k * 2.6, 0.06, -5.6 + (k % 2) * 0.5]} rt={0.7} h={0.1} c="#9a9aa2" />)}<Fence x1={-12} x2={-6} z={-11} h={1.8} c="#b8a870" /><Cyl p={[8, 0.5, -6]} rt={0.5} rb={0.6} h={1.0} c="#8a8a92" /><Cyl p={[8.4, 1.3, -6]} rt={0.05} h={0.8} c="#b8883a" rot={[0, 0, 0.9]} /><Tree x={11} z={-10} s={1.8} c="#d84a3a" /><Hedge x={-3} z={-12} w={5} h={1.4} />
  </group>
);
// 12 夜の寝室の窓辺: ベッド・枕・カーテン・月明かり
const BedroomWindowNight: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#3a4260" floor="#4a3a3a" trim="#2a2a40" /><Ceil />
    <Win x={4} y={4.6} z={-8.7} w={5} h={4.4} c="#a8b8e8" e={0.7} fr="#2a2a40" /><Moon x={4} y={5} /><Box p={[0.2, 4.6, -8.3]} s={[0.1, 4.4, 0.05]} c="#2a2a40" /><Box p={[7.6, 4.6, -8.2]} s={[1.0, 5.6, 0.2]} c="#d8788a" /><Box p={[0.6, 4.6, -8.2]} s={[1.0, 5.6, 0.2]} c="#d8788a" />
    <Box p={[-4, 0.8, -7]} s={[7, 1.0, 3.4]} c="#e8e0d8" /><Box p={[-4, 1.6, -7]} s={[7, 0.6, 3.4]} c="#8a98c8" /><Box p={[-6.8, 1.6, -7]} s={[1.6, 0.4, 1.4]} c="#f4f0ec" /><Box p={[-8.4, 1.4, -7]} s={[0.4, 2.8, 3.6]} c="#6a4a3a" /><Cyl p={[0.2, 1.1, -7.6]} rt={0.5} h={0.12} c="#8a6a4a" /><Sph p={[0.2, 1.6, -7.6]} r={0.3} c="#fff0c0" e="#fff0c0" ei={1.0 + Math.sin(frame * 0.05) * 0.1} /><Pend x={-2} z={-4.8} c="#6a78b8" />
  </group>
);
// 13 大学の中庭の噴水: 噴水・レンガの道・大学の建物・秋の木
const UniversityCourtyardFountain: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#c8c0a8" />{SKY("#cfe6f6")}<Cloud x={10} y={12} z={-28} s={2.2} frame={frame} />
    <Box p={[0, 5.0, -14]} s={[34, 10, 3]} c="#b8785a" />{[-12, -8, -4, 0, 4, 8, 12].map((x) => <Win key={x} x={x} y={5.4} z={-12.4} w={1.8} h={2.6} c="#cfe6f6" e={0.5} fr="#6a4a3a" />)}<Box p={[0, 10.6, -14]} s={[36, 1.2, 3.4]} c="#7a4a3a" />
    <Cyl p={[0, 0.5, -7]} rt={2.6} h={1.0} c="#b8b8c0" /><Cyl p={[0, 0.7, -7]} rt={2.2} h={0.9} c="#7ab8d8" /><Cyl p={[0, 1.8, -7]} rt={0.3} h={2.2} c="#b8b8c0" />{Array.from({ length: 8 }).map((_, k) => <Sph key={k} p={[Math.cos(k) * (0.4 + (frame * 0.05 + k) % 1), 2.8 + Math.sin(frame * 0.2 + k) * 0.2, -7 + Math.sin(k) * 0.4]} r={0.1} c="#e8f4ff" />)}
    <Tree x={-10} z={-6} s={1.6} c="#e8a838" /><Tree x={10} z={-6} s={1.6} c="#d8683a" /><Bench x={-5} z={-4.6} w={2.6} /><Bench x={5} z={-4.6} w={2.6} />
  </group>
);
// 14 公園のチェス広場: 大きなチェス盤・駒・観戦ベンチ・木
const ChessPlazaPark: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#b8d498" />{SKY("#c8e6f8")}<Cloud x={-9} y={12} z={-28} s={2} frame={frame} />{farHills("#a8c8a8", "#b8d8b8")}
    {Array.from({ length: 36 }).map((_, k) => <Box key={k} p={[-3.75 + (k % 6) * 1.5, 0.06, -7.8 + Math.floor(k / 6) * 1.5 - 3.6]} s={[1.5, 0.1, 1.5]} c={(k + Math.floor(k / 6)) % 2 ? "#3a3a42" : "#f0ece0"} />)}
    {[0, 1, 2, 3].map((k) => <group key={k}><Cyl p={[-2.2 + k * 1.5, 0.7, -7.4]} rt={0.3} rb={0.4} h={1.2} c="#2a2a32" /><Sph p={[-2.2 + k * 1.5, 1.5, -7.4]} r={0.3} c="#2a2a32" /></group>)}{[0, 1, 2].map((k) => <group key={k}><Cyl p={[-1.4 + k * 1.5, 0.7, -10.4]} rt={0.3} rb={0.4} h={1.2} c="#f4f0e4" /><Cone p={[-1.4 + k * 1.5, 1.7, -10.4]} r={0.3} h={0.6} c="#f4f0e4" /></group>)}
    <Bench x={-8} z={-6} w={3} /><Bench x={8} z={-6} w={3} /><Tree x={-12} z={-10} s={1.7} /><Tree x={12} z={-11} s={1.6} c="#e8a838" /><Hedge x={0} z={-14} w={8} h={1.2} />
  </group>
);
// 15 研究棟の廊下: ポスター・扉の名札・ロッカー・長い廊下
const LabCorridorPosters: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#e8ecee" floor="#b8bcc0" trim="#7a8084" /><Ceil />
    {[-9, -5, -1, 3].map((x, i) => <Box key={x} p={[x, 3.6, -8.5]} s={[3, 4.0, 0.06]} c={COL[(i * 3 + 1) % 7]} />)}{[-9, -5, -1, 3].map((x, i) => <group key={x}><Box p={[x, 4.3, -8.44]} s={[2.2, 0.6, 0.03]} c="#ffffff" /><Box p={[x - 0.4, 3.2, -8.44]} s={[0.9, 1.4, 0.03]} c="#f4f4f8" /><Box p={[x + 0.7, 3.2, -8.44]} s={[0.9, 1.4, 0.03]} c="#f4f4f8" /></group>)}
    <Box p={[8.6, 2.6, -8.4]} s={[2.2, 5.2, 0.9]} c="#6a8098" />{[0, 1, 2].map((k) => <Box key={k} p={[8.6, 1.0 + k * 1.6, -7.93]} s={[1.8, 1.3, 0.04]} c="#5a7088" />)}<Box p={[0, 0.06, -6]} s={[20, 0.04, 1.4]} c="#d8dce0" /><Pend x={-6} z={-5} c="#ffffff" /><Pend x={0} z={-5} c="#ffffff" /><Pend x={6} z={-5} c="#ffffff" />
  </group>
);
// 16 二つの扉の廊下: 赤い扉と青い扉・足元の照明・壁の絵
const TwoDoorsHallway: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#ece4dc" floor="#a89c90" trim="#6a5e52" /><Ceil />
    <Box p={[-5, 3.0, -8.5]} s={[3.2, 6.0, 0.2]} c="#e8584a" e="#e8584a" ei={0.35 + Math.sin(frame * 0.2) * 0.2} /><Box p={[-5, 3.0, -8.35]} s={[2.6, 5.4, 0.06]} c="#c84438" /><Sph p={[-3.8, 3.0, -8.2]} r={0.14} c="#f8d84a" />
    <Box p={[5, 3.0, -8.5]} s={[3.2, 6.0, 0.2]} c="#4a8ab8" /><Box p={[5, 3.0, -8.35]} s={[2.6, 5.4, 0.06]} c="#3a7098" /><Sph p={[3.8, 3.0, -8.2]} r={0.14} c="#f8d84a" />
    <Box p={[0, 4.6, -8.45]} s={[2.4, 1.8, 0.06]} c="#f8f0e0" /><Box p={[0, 4.6, -8.4]} s={[1.8, 1.2, 0.04]} c="#b8c8d8" /><Box p={[-8.6, 1.8, -8.3]} s={[1.2, 3.6, 0.4]} c="#7a5a3a" /><Cyl p={[8.8, 0.7, -6.8]} rt={0.5} rb={0.4} h={1.4} c="#e8e0d0" /><Sph p={[8.8, 1.9, -6.8]} r={0.7} c="#5aa86a" /><Pend x={-2} z={-4.8} c="#fff0d8" /><Pend x={2} z={-4.8} c="#fff0d8" />
  </group>
);
// 17 温泉街の夜の通り: 提灯・足湯・湯けむり・木造の旅館
const HotSpringStreetEvening: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#6a6870" />{SKY("#2a3058")}<Stars n={16} frame={frame} y0={13} /><Moon x={12} y={12} />
    {[-9, 0, 9].map((x, i) => <group key={x}><Box p={[x, 3.4, -10]} s={[7, 6.8, 3.4]} c={["#8a6a4a", "#7a5a3a", "#9a7a5a"][i]} /><Box p={[x, 7.2, -10]} s={[8.4, 0.7, 4.4]} c="#3a2a2a" />{[-2, 0, 2].map((dx) => <Win key={dx} x={x + dx} y={3.6} z={-8.24} w={1.2} h={1.8} c="#ffd890" e={0.9} fr="#4a3a2a" />)}</group>)}
    <Lantern x={-5} y={4.4} z={-6.4} c="#ff5a4a" /><Lantern x={0} y={4.6} z={-6.4} c="#ff9a3a" /><Lantern x={5} y={4.4} z={-6.4} c="#ff5a4a" /><Bunting x1={-14} x2={14} y={5.8} z={-6.8} sag={0.7} />
    <Box p={[0, 0.3, -5]} s={[5, 0.6, 1.6]} c="#a07a52" /><Box p={[0, 0.5, -5]} s={[4.4, 0.3, 1.2]} c="#88c8e0" />{Array.from({ length: 6 }).map((_, k) => <Sph key={k} p={[-1.6 + k * 0.7, 1.2 + ((frame * 0.03 + k * 0.4) % 2), -5 + Math.sin(frame * 0.05 + k) * 0.2]} r={0.25} c="#f4f8ff" />)}
  </group>
);
// 18 夜の連絡船のデッキ: 手すり・救命浮き輪・海・遠い港の灯り
const NightFerryDeck: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Box p={[0, 0.02, -14]} s={[120, 0.1, 40]} c="#1a2a4a" />{SKY("#161c3a")}<Stars n={24} frame={frame} y0={11} /><Moon x={-10} y={12} />
    {Array.from({ length: 12 }).map((_, k) => <Sph key={k} p={[-14 + k * 2.6, 0.5 + Math.sin(frame * 0.05 + k) * 0.1, -18 - (k % 3) * 2]} r={0.2} c="#ffd890" e="#ffd890" ei={1.5} />)}
    <Box p={[0, 0.2, -6.4]} s={[30, 0.4, 4]} c="#8a7a68" /><Box p={[0, 1.8, -8.2]} s={[30, 0.12, 0.12]} c="#e8e8f0" />{[-12, -8, -4, 0, 4, 8, 12].map((x) => <Cyl key={x} p={[x, 1.0, -8.2]} rt={0.06} h={1.8} c="#e8e8f0" />)}
    <Cyl p={[6, 1.4, -8.0]} rt={0.7} h={0.2} c="#e8584a" rot={[1.57, 0, 0]} /><Cyl p={[6, 1.4, -7.88]} rt={0.4} h={0.22} c="#f4f0e8" rot={[1.57, 0, 0]} /><Box p={[-8, 2.6, -5.6]} s={[4, 4.4, 2]} c="#d8d8e0" /><Box p={[-8, 3.4, -4.58]} s={[3, 1.2, 0.06]} c="#ffe8b0" e="#ffe8b0" ei={0.9} /><Lamp x={0} z={-5} glow={0.8} h={3.2} />
  </group>
);

export const P24_PLACES = ["window_seat_rainy_cafe", "bookshop_poster_corner", "pottery_studio_afternoon", "campus_noticeboard_hall", "speed_date_round_tables", "cinema_lobby_popcorn", "riverside_bike_path", "flower_market_morning", "bus_stop_dusk", "arcade_claw_machines", "tea_room_garden_walk", "bedroom_window_night", "university_courtyard_fountain", "chess_plaza_park", "lab_corridor_posters", "two_doors_hallway", "hot_spring_street_evening", "night_ferry_deck"] as const;
export type P24Place = (typeof P24_PLACES)[number];

type Look = { bg: string; fog: string; amb: number; ambColor: string; dir: number; dirColor: string; dirPos: V3 };
const NIGHT = (bg: string, amb = 0.95): Look => ({ bg, fog: bg, amb, ambColor: "#b0b8ff", dir: 1.1, dirColor: "#dfe4ff", dirPos: [0, 8, 12] });
const INDOOR = (bg: string, ambColor: string, dirColor: string): Look => ({ bg, fog: bg, amb: 1.0, ambColor, dir: 1.0, dirColor, dirPos: [0, 7, 11] });
const DAY = (bg: string, fog: string): Look => ({ bg, fog, amb: 1.0, ambColor: "#ffffff", dir: 1.4, dirColor: "#fff6e0", dirPos: [-6, 12, 10] });
const DUSK = (bg: string): Look => ({ bg, fog: bg, amb: 1.0, ambColor: "#ffd8c0", dir: 1.2, dirColor: "#ffc890", dirPos: [-8, 6, 10] });
export const P24_LOOK: Record<P24Place, Look> = {
  window_seat_rainy_cafe: INDOOR("#d8d4cc", "#e8eef8", "#f0f4ff"),
  bookshop_poster_corner: INDOOR("#efe6d6", "#fff2dc", "#fff4e0"),
  pottery_studio_afternoon: INDOOR("#e8dcc8", "#fff0d8", "#fff4d0"),
  campus_noticeboard_hall: INDOOR("#e6e8ec", "#f4f6fa", "#ffffff"),
  speed_date_round_tables: INDOOR("#f2e4e0", "#ffeef0", "#fff4f0"),
  cinema_lobby_popcorn: INDOOR("#3a2a3a", "#ffd8c8", "#ffe0d0"),
  riverside_bike_path: DAY("#cfe8f8", "#e4f4fc"),
  flower_market_morning: DAY("#d8ecf8", "#eef6fc"),
  bus_stop_dusk: DUSK("#f8b898"),
  arcade_claw_machines: NIGHT("#2a2a4a", 1.05),
  tea_room_garden_walk: DAY("#e0eee4", "#f0f8f2"),
  bedroom_window_night: NIGHT("#3a4260", 1.0),
  university_courtyard_fountain: DAY("#cfe6f6", "#e8f4fa"),
  chess_plaza_park: DAY("#c8e6f8", "#e4f2fc"),
  lab_corridor_posters: INDOOR("#e8ecee", "#f4f8fa", "#ffffff"),
  two_doors_hallway: INDOOR("#ece4dc", "#fff4e8", "#ffffff"),
  hot_spring_street_evening: NIGHT("#2a3058", 1.0),
  night_ferry_deck: NIGHT("#161c3a", 1.05),
};
export const Backdrop24: React.FC<{ place: P24Place; frame: number }> = ({ place, frame }) => {
  switch (place) {
    case "window_seat_rainy_cafe": return <WindowSeatRainyCafe frame={frame} />;
    case "bookshop_poster_corner": return <BookshopPosterCorner frame={frame} />;
    case "pottery_studio_afternoon": return <PotteryStudioAfternoon frame={frame} />;
    case "campus_noticeboard_hall": return <CampusNoticeboardHall frame={frame} />;
    case "speed_date_round_tables": return <SpeedDateRoundTables frame={frame} />;
    case "cinema_lobby_popcorn": return <CinemaLobbyPopcorn frame={frame} />;
    case "riverside_bike_path": return <RiversideBikePath frame={frame} />;
    case "flower_market_morning": return <FlowerMarketMorning frame={frame} />;
    case "bus_stop_dusk": return <BusStopDusk frame={frame} />;
    case "arcade_claw_machines": return <ArcadeClawMachines frame={frame} />;
    case "tea_room_garden_walk": return <TeaRoomGardenWalk frame={frame} />;
    case "bedroom_window_night": return <BedroomWindowNight frame={frame} />;
    case "university_courtyard_fountain": return <UniversityCourtyardFountain frame={frame} />;
    case "chess_plaza_park": return <ChessPlazaPark frame={frame} />;
    case "lab_corridor_posters": return <LabCorridorPosters frame={frame} />;
    case "two_doors_hallway": return <TwoDoorsHallway frame={frame} />;
    case "hot_spring_street_evening": return <HotSpringStreetEvening frame={frame} />;
    case "night_ferry_deck": return <NightFerryDeck frame={frame} />;
  }
};
