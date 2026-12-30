// 20270101_001「自分から近づく側は、相手を好きになりやすい？」用の場所セット(18か所・すべて新しい場所)。
import React from "react";
import { Box, Cyl, Sph, Cone, Ground, Tree, Lamp, Cloud, Bench, Hedge, FlowerBed, Fence, Bunting, farHills } from "./Places2";
import { Stars, Lantern, Skyline, Moon } from "./Places3";
import { Room, Win, Pend, Ceil, Steam } from "./Places7";

type V3 = [number, number, number];
const COL = ["#e8584a", "#4a7ab8", "#f8d84a", "#f8a8c8", "#5aa86a", "#e8e0d0", "#b58be8"];
const SKY = (c: string) => <Box p={[0, 6, -34]} s={[120, 44, 0.5]} c={c} />;
const Table: React.FC<{ x: number; z: number; c?: string }> = ({ x, z, c = "#f8f4ec" }) => (
  <group><Cyl p={[x, 1.0, z]} rt={1.1} h={0.12} c={c} /><Cyl p={[x, 0.5, z]} rt={0.12} h={1.0} c="#6a4a32" /><Sph p={[x + 0.3, 1.25, z]} r={0.18} c="#e8584a" /></group>
);

// 1 屋上パーティーの立食テーブル: 料理・ガーランド・夜景
const RooftopPartyBuffet: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#8a8a96" />{SKY("#2a2850")}<Stars n={26} frame={frame} y0={11} /><Skyline z={-24} n={14} seed={3} c="#1e2240" lit={0.8} h0={3} />
    <Box p={[-4, 1.1, -7]} s={[7, 0.2, 1.8]} c="#f8f4ec" />{[0, 1, 2, 3, 4].map((k) => <Sph key={k} p={[-6.4 + k * 1.2, 1.5, -7]} r={0.4} c={COL[(k * 2) % 7]} />)}
    <Bunting x1={-12} x2={12} y={7} z={-8} />{[-9, 9].map((x) => <Lamp key={x} x={x} z={-6} glow={0.6} />)}<Table x={6} z={-5} /><Table x={9} z={-8} />
  </group>
);
// 2 お見合いイベントの会場: 丸テーブルが並ぶホール・横断幕
const MatchmakingHallTables: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#f8ecf0" floor="#c8b0a0" trim="#b88a98" /><Ceil />
    <Box p={[0, 6.6, -8.5]} s={[10, 1.4, 0.1]} c="#f8a8c8" />{[-6, -3, 0, 3, 6].map((x, i) => <Sph key={x} p={[x, 6.6, -8.4]} r={0.28} c={COL[(i * 3) % 7]} />)}
    {[-8, -3, 2, 7].map((x, i) => <Table key={x} x={x} z={-6 + (i % 2) * 1.6} c={i % 2 ? "#fbe8ec" : "#f8f4ec"} />)}<Pend x={-4} z={-4.4} c="#fff4f4" /><Pend x={4} z={-4.4} c="#fff4f4" />
  </group>
);
// 3 受付の席札: 受付デスク・名札・花
const SeatCardEntrance: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#f4ece0" floor="#a89478" trim="#6a5a42" /><Ceil />
    <Box p={[0, 1.0, -6.4]} s={[8, 2.0, 1.6]} c="#a07a52" />{[0, 1, 2, 3, 4, 5].map((k) => <Box key={k} p={[-3.5 + k * 1.4, 2.3, -6.4]} s={[0.8, 0.5, 0.06]} c={COL[(k + 1) % 7]} rot={[-0.3, 0, 0]} />)}
    <Cyl p={[5.4, 2.4, -6.4]} rt={0.4} rb={0.3} h={0.8} c="#4a7ab8" /><Sph p={[5.4, 3.1, -6.4]} r={0.6} c="#f8a8c8" /><Box p={[-8, 3.2, -8.5]} s={[0.1, 4.4, 2.4]} c="#e8584a" />
  </group>
);
// 4 席を動く廊下: 床の矢印・回る席の番号札
const RotatingSeatCorridor: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#eef4f8" floor="#b8b0a0" trim="#6a7a8a" /><Ceil />
    {[0, 1, 2, 3, 4].map((k) => <group key={k}><Box p={[-8 + k * 4, 0.12, -5.4]} s={[2, 0.05, 0.5]} c="#e8584a" /><Box p={[-6.2 + k * 4, 0.14, -5.4]} s={[0.7, 0.06, 0.7]} c="#e8584a" rot={[0, 0.785, 0]} /></group>)}
    {[-6, -2, 2, 6].map((x, i) => <group key={x}><Box p={[x, 3.4, -8.6]} s={[1.6, 1.6, 0.1]} c={COL[(i * 2) % 7]} /><Box p={[x, 3.4, -8.52]} s={[0.8, 0.8, 0.05]} c="#ffffff" /></group>)}<Pend x={0} z={-4.4} c="#fff8e8" />
  </group>
);
// 5 ベルのタイマー机: ストップウォッチ・ベル・砂時計
const StopwatchBellDesk: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#f0ecf8" floor="#b0a8b8" trim="#6a5a8a" /><Ceil />
    <Box p={[0, 1.0, -6.4]} s={[8, 0.2, 2.4]} c="#a07a52" />{[-2, 2].map((x) => <Cyl key={x} p={[x, 0.4, -6.4]} rt={0.14} h={0.8} c="#6a4a32" />)}
    <Cyl p={[-2.4, 1.5, -6.4]} rt={0.6} h={0.2} c="#f8f4ec" rot={[1.2, 0, 0]} /><Cyl p={[-2.4, 2.0, -6.5]} rt={0.12} h={0.3} c="#8a8a92" /><Sph p={[2, 1.5, -6.4]} r={0.6} c="#f8d84a" sc={[1, 0.7, 1]} /><Sph p={[2, 2.1, -6.4]} r={0.15} c="#8a8a92" />
    <Box p={[5.6, 1.7, -6.4]} s={[0.5, 1.4, 0.5]} c="#b8d8f0" op={0.8} /><Box p={[-8, 4, -8.6]} s={[5, 3, 0.1]} c="#fffaf0" />
  </group>
);
// 6 アンケート記入の部屋: 机・クリップボード・ペン
const QuestionnaireClipboardRoom: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#f4f4ec" floor="#b8b0a0" trim="#7a7a6a" /><Ceil />
    {[-7, -2.4, 2.4, 7].map((x, i) => <group key={x}><Box p={[x, 1.0, -6]} s={[3, 0.15, 1.8]} c="#c8a878" /><Box p={[x - 1.2, 0.5, -6]} s={[0.12, 1, 1.4]} c="#6a4a32" /><Box p={[x + 1.2, 0.5, -6]} s={[0.12, 1, 1.4]} c="#6a4a32" /><Box p={[x, 1.2, -6]} s={[0.9, 0.06, 1.2]} c="#f8f4ec" rot={[0, 0.2 * (i - 1.5), 0]} /></group>)}
    <Box p={[0, 4.6, -8.6]} s={[9, 3.4, 0.1]} c="#2a4a3a" /><Box p={[-3, 4.8, -8.5]} s={[2, 0.1, 0.05]} c="#f8f4ec" /><Box p={[1, 4.4, -8.5]} s={[3, 0.1, 0.05]} c="#f8f4ec" />
  </group>
);
// 7 混み合う立ち飲みバー: 高いカウンター・酒瓶の棚・ネオン
const CrowdedStandingBar: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#3a2a3a" floor="#4a3a3a" trim="#1a1220" /><Ceil />
    <Box p={[-4, 3.4, -8.6]} s={[10, 4.6, 0.3]} c="#5a3a4a" />{[0, 1, 2, 3, 4, 5, 6, 7].map((k) => <Cyl key={k} p={[-8.4 + k * 1.2, 4.2 + (k % 2) * 0.8, -8.3]} rt={0.18} h={0.9} c={COL[(k + 2) % 7]} />)}
    <Box p={[0, 1.6, -5.4]} s={[14, 0.2, 1.2]} c="#a07a52" /><Box p={[0, 0.8, -5.4]} s={[14, 1.6, 0.3]} c="#6a4a32" />{[-5, 0, 5].map((x, i) => <Sph key={x} p={[x, 2.0, -5.4]} r={0.25} c={COL[i * 2]} />)}
    <Box p={[8, 5.6, -8.4]} s={[2.4, 0.7, 0.1]} c="#ff5ab8" e="#ff5ab8" ei={0.9} /><Pend x={-3} z={-4} c="#ffd0b8" /><Pend x={3} z={-4} c="#ffd0b8" />
  </group>
);
// 8 席で待つソファの角: ソファ・観葉植物・雑誌
const SofaCornerWaiting: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#f0e8dc" floor="#a88c70" trim="#6a5238" /><Ceil />
    <Box p={[-3, 0.9, -6.4]} s={[6, 1.0, 2.2]} c="#7a98b8" /><Box p={[-3, 1.9, -7.3]} s={[6, 1.4, 0.5]} c="#6a88a8" /><Box p={[-6.2, 1.4, -6.4]} s={[0.5, 1.4, 2.2]} c="#6a88a8" /><Box p={[0.2, 1.4, -6.4]} s={[0.5, 1.4, 2.2]} c="#6a88a8" />
    <Box p={[3.4, 0.5, -5]} s={[2.4, 0.18, 1.4]} c="#c8a878" />{[0, 1].map((k) => <Box key={k} p={[3.2 + k * 0.5, 0.65, -5]} s={[0.8, 0.05, 0.6]} c={COL[k * 3]} rot={[0, k * 0.4, 0]} />)}
    <Cyl p={[8, 1.0, -7]} rt={0.7} rb={0.5} h={2} c="#c8584a" /><Sph p={[8, 3, -7]} r={1.4} c="#5aa86a" /><Win x={-4} y={5} z={-8.7} w={4} h={3} c="#cfe6f8" /><Pend x={-3} z={-4.4} c="#fff0d0" />
  </group>
);
// 9 モールの吹き抜けエスカレーター
const EscalatorMallHall: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#f4f4f8" floor="#d0ccc8" trim="#8a8aa0" /><Ceil />
    <Box p={[-3, 3, -7]} s={[10, 0.4, 2]} c="#8a8a98" rot={[0, 0, 0.5]} />{[0, 1, 2, 3, 4, 5, 6, 7].map((k) => <Box key={k} p={[-7 + k * 1.2, 0.9 + k * 0.58, -7]} s={[1.0, 0.1, 1.6]} c="#b8b8c4" />)}
    <Box p={[-3, 5.6, -7.9]} s={[10, 0.1, 0.1]} c="#2a2a32" /><Box p={[8, 3.4, -8.4]} s={[4, 5.4, 0.2]} c="#e8584a" /><Box p={[8, 4, -8.28]} s={[3, 1.6, 0.05]} c="#fff8d8" /><Pend x={0} z={-4.4} c="#f8f8ff" />
  </group>
);
// 10 ブックフェアの通路: 本棚・平台・のぼり
const StrollingAisleBookfair: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#f2eadc" floor="#b8a488" trim="#7a5a3a" /><Ceil />
    {[-8, -3, 8].map((x) => <group key={x}><Box p={[x, 3, -8]} s={[3.6, 6, 1]} c="#8a6a4a" />{[0, 1, 2, 3].map((k) => <Box key={k} p={[x, 1 + k * 1.4, -7.45]} s={[3.2, 0.9, 0.1]} c={COL[(k * 2 + (x > 0 ? 1 : 0)) % 7]} />)}</group>)}
    <Box p={[2.6, 0.7, -5.4]} s={[3, 1.4, 1.6]} c="#c8a878" />{[0, 1, 2, 3].map((k) => <Box key={k} p={[1.6 + k * 0.7, 1.5, -5.4]} s={[0.5, 0.12, 0.7]} c={COL[(k * 3) % 7]} />)}
    <Box p={[-0.2, 4.4, -8.4]} s={[0.1, 5, 0.1]} c="#6a6a72" /><Box p={[-0.2 + 0.6, 5.2, -8.4]} s={[1.2, 2.6, 0.05]} c="#e8584a" />
  </group>
);
// 11 運動会のリレーのコース: トラック・バトン・万国旗
const SportsDayRelayTrack: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#c8845a" />{SKY("#bfe0f8")}<Cloud x={-10} y={12} z={-28} s={2.2} frame={frame} />
    {[-6, -3, 0, 3, 6].map((z, i) => <Box key={z} p={[0, 0.06, -4 - i * 1.2]} s={[30, 0.04, 0.12]} c="#f8f4ec" />)}<Box p={[-6, 0.1, -6]} s={[0.12, 0.04, 6]} c="#f8f4ec" />
    <Bunting x1={-14} x2={14} y={7} z={-12} /><Box p={[9, 1.4, -8]} s={[2.4, 2.8, 0.2]} c="#5aa86a" /><Box p={[9, 3.2, -8]} s={[3, 0.5, 0.2]} c="#f8d84a" /><Fence x1={-13} x2={-7} z={-10} /><Tree x={13} z={-12} s={1.4} />
  </group>
);
// 12 朝のバスの通路側: 座席・吊り革・窓の街
const BusAisleMorningSeat: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#e8eef4" floor="#8a8a92" trim="#4a5a6a" /><Ceil />
    <Win x={-6} y={4} z={-8.7} w={4} h={2.8} c="#cfe6f8" /><Win x={2} y={4} z={-8.7} w={4} h={2.8} c="#d8ecf8" /><Win x={9} y={4} z={-8.7} w={3} h={2.8} c="#cfe6f8" />
    {[-7, -3.5, 0, 3.5, 7].map((x, i) => <group key={x}><Box p={[x, 1.2, -6.2]} s={[2.2, 0.5, 1.6]} c={i % 2 ? "#4a7ab8" : "#5a8ac8"} /><Box p={[x, 2.2, -6.9]} s={[2.2, 1.8, 0.4]} c="#4a7ab8" /></group>)}
    {[-5, 0, 5].map((x) => <group key={x}><Box p={[x, 6, -5]} s={[0.05, 1.6, 0.05]} c="#8a8a92" /><Cyl p={[x, 5, -5]} rt={0.4} h={0.1} c="#f8d84a" rot={[1.57, 0, 0]} /></group>)}
  </group>
);
// 13 チューリップ畑の小道: 色の列・風車・遠い山
const TulipFieldPath: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#8ac07a" />{SKY("#cfe8fa")}{farHills("#8ab8a8", "#a8d0bc")}<Cloud x={9} y={12} z={-28} s={2.4} frame={frame} />
    <Box p={[0, 0.03, -6]} s={[3, 0.04, 14]} c="#e8d8b8" />{[-1, 1].map((s) => [0, 1, 2, 3, 4].map((k) => <Box key={s + "_" + k} p={[s * (3 + k * 1.1), 0.5, -4 - k * 1.2]} s={[1.6, 1, 8 - k]} c={COL[(k * 2 + (s > 0 ? 1 : 0)) % 7]} op={0.95} />))}
    <Cyl p={[-12, 3, -16]} rt={0.5} rb={0.8} h={6} c="#f4ecdc" /><Box p={[-12, 6, -15.6]} s={[0.2, 5, 0.1]} c="#a07a52" rot={[0, 0, frame * 0.04]} /><Box p={[-12, 6, -15.6]} s={[5, 0.2, 0.1]} c="#a07a52" rot={[0, 0, frame * 0.04]} />
  </group>
);
// 14 夕暮れの丘の石段: 長い石段・手すり・遠い街
const HilltopStoneStairsDusk: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#a89878" />{SKY("#f8b890")}<Sph p={[8, 4, -30]} r={4.4} c="#fff0b0" e="#ffc080" ei={1.4} /><Skyline z={-24} n={12} seed={7} c="#a86a7a" lit={0.2} h0={2} />
    {[0, 1, 2, 3, 4, 5, 6].map((k) => <Box key={k} p={[0, 0.2 + k * 0.4, -3 - k * 1.1]} s={[9, 0.4, 1.2]} c={k % 2 ? "#b8b0a0" : "#a8a090"} />)}
    {[-4.8, 4.8].map((x) => <Box key={x} p={[x, 2.2, -7]} s={[0.12, 0.12, 8]} c="#5a5a62" rot={[0.35, 0, 0]} />)}<Lamp x={-8} z={-6} glow={0.3} /><Tree x={11} z={-10} s={1.6} />
  </group>
);
// 15 夜桜の門: 桜・提灯・石の門
const CherryBlossomGateNight: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#7a7a8a" />{SKY("#1c2048")}<Stars n={24} frame={frame} y0={12} /><Moon x={-10} y={12} />
    {[-4, 4].map((x) => <Box key={x} p={[x, 3, -9]} s={[1.2, 6, 1.2]} c="#8a8a92" />)}<Box p={[0, 6.4, -9]} s={[11, 1.0, 1.6]} c="#6a6a72" />
    {[-12, -8, 8, 12].map((x, i) => <group key={x}><Cyl p={[x, 2.4, -8]} rt={0.3} h={4.8} c="#5a4234" /><Sph p={[x, 5.8, -8]} r={3.2} c="#f8c8dc" /><Sph p={[x + 1.2, 5, -8.4]} r={2.2} c="#f4b0cc" /></group>)}
    {[-7, -5.4, 5.4, 7].map((x) => <Lantern key={x} x={x} y={4.4} z={-6} c="#ffb8c8" />)}
  </group>
);
// 16 川の飛び石: 水面・丸い石・両岸
const RiverSteppingStones: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#8ab870" />{SKY("#bfe0f8")}{farHills("#7a98b8", "#9ab4cc")}<Cloud x={-8} y={12} z={-28} s={2.2} frame={frame} />
    <Box p={[0, 0.03, -8]} s={[120, 0.1, 6]} c="#6aa8d8" />{[0, 1, 2, 3, 4, 5].map((k) => <Cyl key={k} p={[-7.5 + k * 3 + Math.sin(k) * 0.3, 0.2, -8 + (k % 2) * 0.8]} rt={0.8} h={0.3} c="#a8a8a0" />)}
    {[-9, -4, 3, 9].map((x, i) => <Box key={x} p={[x, 0.08, -8.5 + (i % 2)]} s={[1.8, 0.04, 0.2]} c="#e8f4fc" op={0.7} />)}<Tree x={-12} z={-5} s={1.6} /><Tree x={12} z={-4} s={1.5} /><FlowerBed x={0} z={-3} w={4} seed={4} />
  </group>
);
// 17 凧揚げの丘: 空の凧・草の丘・ピクニックシート
const PicnicKiteHill: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#9ad080" />{SKY("#b8e0fa")}{farHills("#8ac8a8", "#a8d8bc")}<Cloud x={10} y={13} z={-28} s={2.6} frame={frame} />
    {[0, 1, 2].map((k) => <group key={k}><Box p={[-6 + k * 6 + Math.sin(frame * 0.05 + k) * 0.6, 9 + k * 0.8, -16]} s={[1.6, 1.6, 0.05]} c={COL[(k * 2) % 7]} rot={[0, 0, 0.785]} /><Box p={[-6 + k * 6, 6, -16]} s={[0.03, 5, 0.03]} c="#f8f4ec" /></group>)}
    <Box p={[-3, 0.05, -5]} s={[4, 0.06, 3]} c="#e8584a" /><Box p={[-3, 0.1, -5]} s={[1.6, 0.04, 1.6]} c="#f8f4ec" /><Sph p={[-1.8, 0.4, -5.4]} r={0.35} c="#f8d84a" /><Tree x={11} z={-9} s={1.6} />
  </group>
);
// 18 初詣の朝の神社: 鳥居・朝日・参道の行列
const HatsumodeShrineMorning: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#b8b0a0" />{SKY("#ffd8b0")}<Sph p={[0, 5, -32]} r={5} c="#fff4c0" e="#ffd890" ei={1.6} /><Cloud x={-10} y={12} z={-28} s={2.4} frame={frame} />
    {[-4, 4].map((x) => <Cyl key={x} p={[x, 3.6, -10]} rt={0.4} h={7.2} c="#e8584a" />)}<Box p={[0, 7.4, -10]} s={[12, 0.6, 0.8]} c="#2a2a32" /><Box p={[0, 6.2, -10]} s={[9, 0.4, 0.5]} c="#e8584a" />
    <Box p={[0, 0.04, -5]} s={[5, 0.04, 14]} c="#d8d0c0" />{[-8, 8].map((x) => [0, 1, 2].map((k) => <Cyl key={x + "_" + k} p={[x, 0.9, -4 - k * 2.4]} rt={0.5} h={1.8} c="#8a8a92" />))}
    {[-12, 12].map((x) => <Tree key={x} x={x} z={-7} s={1.8} />)}<Lantern x={-6} y={3.4} z={-6} c="#ffb83a" /><Lantern x={6} y={3.4} z={-6} c="#ffb83a" />
  </group>
);

export const P28_PLACES = ["rooftop_party_buffet", "matchmaking_hall_tables", "seat_card_entrance", "rotating_seat_corridor", "stopwatch_bell_desk", "questionnaire_clipboard_room", "crowded_standing_bar", "sofa_corner_waiting", "escalator_mall_hall", "strolling_aisle_bookfair", "sports_day_relay_track", "bus_aisle_morning_seat", "tulip_field_path", "hilltop_stone_stairs_dusk", "cherry_blossom_gate_night", "river_stepping_stones", "picnic_kite_hill", "hatsumode_shrine_morning"] as const;
export type P28Place = (typeof P28_PLACES)[number];

type Look = { bg: string; fog: string; amb: number; ambColor: string; dir: number; dirColor: string; dirPos: V3 };
const NIGHT = (bg: string, amb = 0.95): Look => ({ bg, fog: bg, amb, ambColor: "#b0b8ff", dir: 1.1, dirColor: "#dfe4ff", dirPos: [0, 8, 12] });
const INDOOR = (bg: string, ambColor: string, dirColor: string): Look => ({ bg, fog: bg, amb: 1.0, ambColor, dir: 1.0, dirColor, dirPos: [0, 7, 11] });
const DAY = (bg: string, fog: string): Look => ({ bg, fog, amb: 1.0, ambColor: "#ffffff", dir: 1.4, dirColor: "#fff6e0", dirPos: [-6, 12, 10] });
const DUSK = (bg: string): Look => ({ bg, fog: bg, amb: 1.0, ambColor: "#ffd8c0", dir: 1.2, dirColor: "#ffc890", dirPos: [-8, 6, 10] });
export const P28_LOOK: Record<P28Place, Look> = {
  rooftop_party_buffet: NIGHT("#2a2850", 1.0),
  matchmaking_hall_tables: INDOOR("#f8ecf0", "#fff4f4", "#ffffff"),
  seat_card_entrance: INDOOR("#f4ece0", "#fff2dc", "#fff6e8"),
  rotating_seat_corridor: INDOOR("#eef4f8", "#f4f8ff", "#ffffff"),
  stopwatch_bell_desk: INDOOR("#f0ecf8", "#f8f4ff", "#ffffff"),
  questionnaire_clipboard_room: INDOOR("#f4f4ec", "#fffff4", "#ffffff"),
  crowded_standing_bar: INDOOR("#3a2a3a", "#ffd0b8", "#ffe0c8"),
  sofa_corner_waiting: INDOOR("#f0e8dc", "#fff0d8", "#fff4e0"),
  escalator_mall_hall: INDOOR("#f4f4f8", "#fafaff", "#ffffff"),
  strolling_aisle_bookfair: INDOOR("#f2eadc", "#fff0d8", "#fff6e8"),
  sports_day_relay_track: DAY("#bfe0f8", "#e0f0fc"),
  bus_aisle_morning_seat: INDOOR("#e8eef4", "#f4f8ff", "#ffffff"),
  tulip_field_path: DAY("#cfe8fa", "#e8f4fc"),
  hilltop_stone_stairs_dusk: DUSK("#f8b890"),
  cherry_blossom_gate_night: NIGHT("#1c2048", 1.0),
  river_stepping_stones: DAY("#bfe0f8", "#e0f0fc"),
  picnic_kite_hill: DAY("#b8e0fa", "#e0f2fc"),
  hatsumode_shrine_morning: DUSK("#ffd8b0"),
};
export const Backdrop28: React.FC<{ place: P28Place; frame: number }> = ({ place, frame }) => {
  switch (place) {
    case "rooftop_party_buffet": return <RooftopPartyBuffet frame={frame} />;
    case "matchmaking_hall_tables": return <MatchmakingHallTables frame={frame} />;
    case "seat_card_entrance": return <SeatCardEntrance frame={frame} />;
    case "rotating_seat_corridor": return <RotatingSeatCorridor frame={frame} />;
    case "stopwatch_bell_desk": return <StopwatchBellDesk frame={frame} />;
    case "questionnaire_clipboard_room": return <QuestionnaireClipboardRoom frame={frame} />;
    case "crowded_standing_bar": return <CrowdedStandingBar frame={frame} />;
    case "sofa_corner_waiting": return <SofaCornerWaiting frame={frame} />;
    case "escalator_mall_hall": return <EscalatorMallHall frame={frame} />;
    case "strolling_aisle_bookfair": return <StrollingAisleBookfair frame={frame} />;
    case "sports_day_relay_track": return <SportsDayRelayTrack frame={frame} />;
    case "bus_aisle_morning_seat": return <BusAisleMorningSeat frame={frame} />;
    case "tulip_field_path": return <TulipFieldPath frame={frame} />;
    case "hilltop_stone_stairs_dusk": return <HilltopStoneStairsDusk frame={frame} />;
    case "cherry_blossom_gate_night": return <CherryBlossomGateNight frame={frame} />;
    case "river_stepping_stones": return <RiverSteppingStones frame={frame} />;
    case "picnic_kite_hill": return <PicnicKiteHill frame={frame} />;
    case "hatsumode_shrine_morning": return <HatsumodeShrineMorning frame={frame} />;
  }
};
