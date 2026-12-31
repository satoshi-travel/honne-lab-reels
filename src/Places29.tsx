// 20270102_001「彼のシャツのにおいで落ち着くのはなぜ?」用の場所セット(18か所・すべて新しい場所)。
import React from "react";
import { Box, Cyl, Sph, Cone, Ground, Tree, Lamp, Cloud, Bench, Hedge, FlowerBed, Fence, Bunting, farHills } from "./Places2";
import { Stars, Lantern, Skyline, Moon } from "./Places3";
import { Room, Win, Pend, Ceil, Steam } from "./Places7";

type V3 = [number, number, number];
const COL = ["#e8584a", "#4a7ab8", "#f8d84a", "#f8a8c8", "#5aa86a", "#e8e0d0", "#b58be8"];
const SKY = (c: string) => <Box p={[0, 6, -34]} s={[120, 44, 0.5]} c={c} />;

// 1 クローゼットのシャツ棚: 棚・畳んだシャツ・ハンガーの列
const ClosetShirtShelf: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#f4ece4" floor="#a89478" trim="#6a5238" /><Ceil />
    <Box p={[-4, 3.4, -8.3]} s={[10, 6.4, 0.9]} c="#c8a878" />{[0, 1, 2, 3].map((k) => <Box key={k} p={[-4, 1.2 + k * 1.5, -7.8]} s={[9.2, 0.12, 0.8]} c="#8a6a4a" />)}
    {[0, 1, 2, 3, 4].map((k) => <Box key={k} p={[-7.6 + k * 1.7, 1.6, -7.8]} s={[1.3, 0.7, 0.7]} c={COL[(k * 2) % 7]} />)}{[0, 1, 2, 3].map((k) => <Box key={k} p={[-7 + k * 1.9, 3.1, -7.8]} s={[1.4, 0.7, 0.7]} c={COL[(k * 3 + 1) % 7]} />)}
    <Box p={[7, 5.6, -7]} s={[5, 0.1, 0.1]} c="#8a8a92" />{[0, 1, 2, 3, 4].map((k) => <Box key={k} p={[5.2 + k * 0.8, 4.6, -7]} s={[0.5, 1.9, 0.12]} c={COL[(k + 3) % 7]} />)}<Pend x={-3} z={-4.4} c="#fff4e0" />
  </group>
);
// 2 朝のベランダの洗濯物: 物干し・シーツ・朝の空
const LaundryBalconyMorning: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#b8b0a0" />{SKY("#cfe8fa")}<Cloud x={-9} y={12} z={-28} s={2.4} frame={frame} /><Skyline z={-24} n={12} seed={9} c="#9ab4cc" lit={0.1} h0={2} />
    <Box p={[0, 5.6, -7]} s={[15, 0.12, 0.12]} c="#8a8a92" />{[-7, 7].map((x) => <Cyl key={x} p={[x, 2.8, -7]} rt={0.1} h={5.6} c="#8a8a92" />)}
    {[0, 1, 2].map((k) => <Box key={k} p={[-5 + k * 2.2, 4.4 + Math.sin(frame * 0.06 + k) * 0.05, -7]} s={[1.6, 2.2, 0.06]} c={COL[(k * 2 + 5) % 7]} />)}<Box p={[4.6, 4.2, -7]} s={[2.4, 2.8, 0.06]} c="#ffffff" /><Box p={[0, 0.5, -3.4]} s={[18, 1.0, 0.2]} c="#6a6a72" />
  </group>
);
// 3 パン屋のオーブン前: カウンター・焼きたてのパン・湯気
const BakeryOvenCounter: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#f8ecd8" floor="#b88a62" trim="#7a5238" /><Ceil />
    <Box p={[-3, 1.2, -6.4]} s={[10, 0.2, 1.8]} c="#a07a52" /><Box p={[-3, 0.6, -6.4]} s={[10, 1.2, 1.6]} c="#6a4a32" />{[0, 1, 2, 3, 4, 5].map((k) => <Sph key={k} p={[-6.8 + k * 1.5, 1.6, -6.4]} r={0.45} c="#d8a050" sc={[1.3, 0.8, 1]} />)}
    <Box p={[7, 3.2, -8.3]} s={[4, 4.6, 0.8]} c="#5a5a62" /><Box p={[7, 3.0, -7.85]} s={[3, 2.4, 0.1]} c="#ff9a3a" e="#ff9a3a" ei={0.7} /><Steam x={-1} y={2} z={-6.4} frame={frame} /><Pend x={-3} z={-4.4} c="#fff0d0" />
  </group>
);
// 4 コインランドリー: 並ぶ乾燥機・回る窓・ベンチ
const LaundryRoomDryer: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#eef6fa" floor="#b8c0c8" trim="#6a7a8a" /><Ceil />
    {[-8, -4.4, -0.8, 2.8, 6.4].map((x, i) => <group key={x}><Box p={[x, 2.2, -8]} s={[3.2, 4.4, 1.4]} c="#d8dce4" /><Cyl p={[x, 2.4, -7.2]} rt={1.0} h={0.2} c="#4a5a6a" rot={[1.57, 0, 0]} /><Sph p={[x + Math.sin(frame * 0.1 + i) * 0.2, 2.4, -7.0]} r={0.5} c={COL[(i * 2 + 1) % 7]} /></group>)}
    <Bench x={0} z={-4.6} /><Box p={[9, 1.4, -5.4]} s={[1.4, 1.2, 1.4]} c="#e8584a" /><Pend x={0} z={-3.6} c="#f4fcff" />
  </group>
);
// 5 香水売り場: ガラス棚・瓶・ライト
const PerfumeCounter: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#f8f0f4" floor="#d8ccd0" trim="#b08898" /><Ceil />
    {[-6, 0, 6].map((x) => <group key={x}><Box p={[x, 1.2, -6.6]} s={[4.4, 2.4, 1.6]} c="#ffffff" op={0.55} />{[0, 1, 2].map((k) => <Cyl key={k} p={[x - 1.4 + k * 1.4, 2.7, -6.6]} rt={0.3} h={0.8} c={COL[(k * 2 + (x > 0 ? 1 : 3)) % 7]} />)}</group>)}
    <Box p={[0, 5.4, -8.5]} s={[12, 0.8, 0.1]} c="#f8a8c8" /><Pend x={-5} z={-4.4} c="#fff4fa" /><Pend x={5} z={-4.4} c="#fff4fa" />
  </group>
);
// 6 花屋の店先: バケツの花・日よけ・黒板
const FlowerShopFront: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#c8c0b0" />{SKY("#cfe8fa")}<Box p={[0, 6.2, -8]} s={[16, 0.5, 3]} c="#5aa86a" rot={[0.25, 0, 0]} />{[-6, -2, 2, 6].map((x, i) => <group key={x}><Cyl p={[x, 0.8, -6]} rt={0.8} rb={0.65} h={1.6} c="#b8c0c8" />{[0, 1, 2, 3].map((k) => <Sph key={k} p={[x - 0.6 + k * 0.4, 1.9 + (k % 2) * 0.3, -6]} r={0.4} c={COL[(i * 2 + k) % 7]} />)}</group>)}
    <Box p={[10, 2.4, -6]} s={[2.4, 3.2, 0.2]} c="#2a3a32" /><Box p={[10, 3, -5.88]} s={[1.8, 0.2, 0.05]} c="#f8f4ec" /><Box p={[-12, 3, -9]} s={[0.4, 6, 0.4]} c="#6a4a32" />
  </group>
);
// 7 オフィスのエレベーター前: 扉・階数表示・観葉植物
const ElevatorOfficeLobby: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#eef0f4" floor="#c0c4cc" trim="#6a6a7a" /><Ceil />
    {[-2.4, 2.4].map((x) => <Box key={x} p={[x, 2.8, -8.5]} s={[4.4, 5.6, 0.2]} c="#b8bcc8" />)}<Box p={[0, 6.0, -8.3]} s={[2.4, 0.7, 0.1]} c="#2a2a32" /><Box p={[0, 6.0, -8.22]} s={[1.0, 0.3, 0.05]} c="#ff9a3a" e="#ff9a3a" ei={0.8} />
    <Box p={[-9, 3, -8.4]} s={[4, 2, 0.1]} c="#2a4a6a" /><Cyl p={[8.4, 0.9, -7]} rt={0.6} rb={0.45} h={1.8} c="#e8e0d0" /><Sph p={[8.4, 2.7, -7]} r={1.3} c="#5aa86a" /><Pend x={0} z={-4.4} c="#f8faff" />
  </group>
);
// 8 試験会場: 並ぶ机・時計・黒板
const ExamDeskHall: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#f0f0e8" floor="#b0a898" trim="#6a6a5a" /><Ceil />
    {[0, 1, 2].map((r) => [-6, -2, 2, 6].map((x) => <group key={r + "_" + x}><Box p={[x, 0.9, -4.6 - r * 1.8]} s={[2, 0.1, 1.1]} c="#c8a878" /><Box p={[x, 0.45, -4.6 - r * 1.8]} s={[1.8, 0.9, 0.1]} c="#6a4a32" /></group>))}
    <Box p={[0, 4.4, -8.6]} s={[9, 3.4, 0.1]} c="#2a4a3a" /><Cyl p={[7.6, 6.2, -8.5]} rt={0.7} h={0.12} c="#f8f4ec" rot={[1.57, 0, 0]} /><Box p={[7.6, 6.2, -8.4]} s={[0.05, 0.6, 0.04]} c="#2a2a32" rot={[0, 0, frame * 0.01]} />
  </group>
);
// 9 雨の夕方のバス停: 屋根・ベンチ・水たまり・街灯
const RainyBusStopEvening: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#6a6e7a" />{SKY("#5a6078")}<Cloud x={-8} y={11} z={-26} s={2.6} frame={frame} />
    <Box p={[0, 4.4, -6]} s={[6, 0.2, 2.4]} c="#4a7ab8" />{[-2.8, 2.8].map((x) => <Cyl key={x} p={[x, 2.2, -6]} rt={0.1} h={4.4} c="#8a8a92" />)}<Bench x={0} z={-6.4} /><Box p={[6, 3, -7]} s={[0.1, 4, 0.1]} c="#8a8a92" /><Box p={[6, 5, -7]} s={[2, 1, 0.1]} c="#e8584a" />
    <Box p={[-5, 0.03, -3]} s={[3, 0.04, 1.6]} c="#8a9ab8" op={0.8} /><Lamp x={-9} z={-5} glow={0.6} />{[0, 1, 2, 3, 4, 5, 6, 7].map((k) => <Box key={k} p={[-9 + k * 2.6, 6 - ((frame * 0.5 + k * 3) % 6), -4]} s={[0.04, 0.5, 0.04]} c="#cfe0f8" />)}
  </group>
);
// 10 非常階段の踊り場: 手すり・窓・段
const PhoneCallStairwell: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#e4e8ec" floor="#a8acb4" trim="#5a6070" /><Ceil />
    {[0, 1, 2, 3, 4].map((k) => <Box key={k} p={[-8 + k * 1.2, 0.3 + k * 0.5, -7.6]} s={[1.2, 0.5, 1.8]} c="#c0c4cc" />)}<Box p={[-5, 2.6, -6.6]} s={[6, 0.1, 0.1]} c="#5a5a62" rot={[0, 0, 0.38]} />
    <Win x={5} y={4.2} z={-8.7} w={3.4} h={3.6} c="#cfe6f8" /><Box p={[9.6, 3, -8.5]} s={[0.8, 2, 0.2]} c="#e8584a" /><Pend x={2} z={-4.4} c="#f4f8ff" />
  </group>
);
// 11 マフラー売り場: 色の列・鏡・冬の店内
const WinterScarfShop: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#f4ece8" floor="#a88c78" trim="#7a5a48" /><Ceil />
    {[0, 1, 2].map((r) => [0, 1, 2, 3, 4, 5, 6].map((k) => <Box key={r + "_" + k} p={[-8.4 + k * 2.2, 5.2 - r * 1.5, -8.4]} s={[1.5, 1.2, 0.3]} c={COL[(k + r * 3) % 7]} />))}
    <Box p={[8, 3.2, -6.4]} s={[2.4, 4.4, 0.2]} c="#d8e8f4" op={0.85} /><Box p={[8, 3.2, -6.5]} s={[2.7, 4.7, 0.1]} c="#a07a52" /><Cyl p={[-3, 1.2, -5.2]} rt={0.1} h={2.4} c="#8a6a4a" /><Sph p={[-3, 2.6, -5.2]} r={0.5} c="#e8e0d0" /><Pend x={-2} z={-4.4} c="#fff0d8" />
  </group>
);
// 12 夜の寝室の枕: ベッド・枕・ランプ・窓の月
const PillowBedroomNight: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#3a3858" floor="#5a4a48" trim="#2a2848" /><Ceil />
    <Box p={[-1, 1.0, -6.6]} s={[9, 1.0, 3.6]} c="#8a98c8" /><Box p={[-1, 2.0, -8.3]} s={[9, 3, 0.3]} c="#5a4a68" />{[-3.4, -0.4, 2.6].map((x) => <Box key={x} p={[x, 1.8, -7.4]} s={[2.2, 0.5, 1.2]} c="#f4ecf4" />)}<Box p={[-3.4, 2.2, -7.2]} s={[1.6, 0.4, 1.0]} c="#4a7ab8" />
    <Box p={[7, 0.9, -7]} s={[1.6, 1.8, 1.6]} c="#6a4a32" /><Sph p={[7, 2.2, -7]} r={0.6} c="#ffe8a8" e="#ffd888" ei={1.2} /><Win x={-8} y={5} z={-8.7} w={3} h={3} c="#1c2048" /><Moon x={-8} y={5.4} />
  </group>
);
// 13 屋上の物干し場の夕方: シャツの列・夕焼け・給水タンク
const ClotheslineRooftopSunset: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#a09890" />{SKY("#f8a878")}<Sph p={[8, 3, -30]} r={4.6} c="#fff0b0" e="#ffb878" ei={1.5} /><Skyline z={-22} n={14} seed={5} c="#7a5a7a" lit={0.3} h0={2} />
    <Box p={[0, 5.2, -7]} s={[16, 0.1, 0.1]} c="#8a8a92" />{[-8, 8].map((x) => <Cyl key={x} p={[x, 2.6, -7]} rt={0.1} h={5.2} c="#8a8a92" />)}{[0, 1, 2, 3, 4].map((k) => <Box key={k} p={[-6 + k * 2.6 + Math.sin(frame * 0.05 + k) * 0.1, 4, -7]} s={[1.4, 2.4, 0.08]} c={COL[(k * 2) % 7]} />)}
    <Cyl p={[-11, 3, -12]} rt={1.6} h={4} c="#8a8a92" /><Fence x1={-14} x2={14} z={-4} />
  </group>
);
// 14 発表の壇上: 演台・スクリーン・客席
const PresentationPodiumStage: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#22283a" floor="#3a3a4a" trim="#12141e" /><Ceil />
    <Box p={[0, 4.6, -8.5]} s={[11, 5.4, 0.2]} c="#f4f8ff" /><Box p={[-2, 5.4, -8.35]} s={[3, 0.4, 0.05]} c="#4a7ab8" /><Box p={[2, 4.2, -8.35]} s={[4, 0.2, 0.05]} c="#e8584a" />
    <Box p={[0, 0.7, -5.6]} s={[2.4, 1.4, 1.2]} c="#8a6a4a" /><Box p={[0, 1.5, -5.6]} s={[0.4, 0.1, 0.3]} c="#2a2a32" />{[-8, 8].map((x) => <Cyl key={x} p={[x, 0.9, -6]} rt={0.5} h={1.8} c="#2a2a38" />)}<Pend x={0} z={-4.4} c="#fff8e8" />
  </group>
);
// 15 朝の駅のホーム: 電車・ベンチ・案内板
const TrainPlatformRush: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#b8b8c0" />{SKY("#d8ecfa")}<Cloud x={9} y={12} z={-28} s={2.4} frame={frame} />
    <Box p={[0, 0.1, -4]} s={[40, 0.2, 0.3]} c="#f8d84a" /><Box p={[0, 2.4, -12]} s={[26, 3.6, 3]} c="#e8eef4" />{[-9, -4.5, 0, 4.5, 9].map((x) => <Box key={x} p={[x, 3, -10.4]} s={[2.6, 1.6, 0.1]} c="#6aa8d8" />)}<Box p={[0, 1.2, -10.4]} s={[26, 0.3, 0.1]} c="#4a7ab8" />
    <Box p={[8, 4.4, -6]} s={[0.15, 5, 0.15]} c="#6a6a72" /><Box p={[8, 6.4, -6]} s={[3, 1, 0.2]} c="#2a4a8a" /><Bench x={-8} z={-5.4} />
  </group>
);
// 16 夜のキャンプのテント: テント・焚き火・星
const CampingTentNight: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#4a5a4a" />{SKY("#12183a")}<Stars n={34} frame={frame} y0={10} /><Moon x={9} y={13} />{farHills("#1c2a3a", "#243448")}
    <Cone p={[-5, 2, -9]} r={3.4} h={4} c="#e8584a" /><Box p={[-5, 1.3, -6.9]} s={[1.2, 2.2, 0.05]} c="#2a1810" />
    <Sph p={[1.6, 0.8, -5]} r={0.6} c="#ff9a3a" e="#ff9a3a" ei={1.2} sc={[1, 1.3 + Math.sin(frame * 0.4) * 0.1, 1]} />{[0, 1, 2].map((k) => <Cyl key={k} p={[1.6 + Math.cos(k * 2.1) * 1.0, 0.2, -5 + Math.sin(k * 2.1) * 1.0]} rt={0.12} h={0.8} c="#6a4a32" rot={[1.2, k, 0]} />)}<Tree x={11} z={-9} s={1.8} /><Tree x={-12} z={-8} s={1.6} />
  </group>
);
// 17 朝のキッチンのトースト: 窓の朝日・トースター・マグ
const MorningKitchenToast: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#fbf4e4" floor="#c8a878" trim="#8a6a4a" /><Ceil />
    <Box p={[-1, 1.4, -7]} s={[12, 0.2, 2.2]} c="#e8e0d0" /><Box p={[-1, 0.7, -7]} s={[12, 1.4, 2]} c="#a07a52" /><Box p={[-4, 1.9, -7]} s={[1.6, 0.8, 1.0]} c="#b8bcc4" /><Box p={[-4, 2.4, -7]} s={[0.8, 0.1, 0.5]} c="#d8a050" />
    <Cyl p={[0, 1.8, -7]} rt={0.3} h={0.5} c="#4a7ab8" /><Cyl p={[1.2, 1.8, -7]} rt={0.3} h={0.5} c="#f8a8c8" /><Steam x={0} y={2.2} z={-7} frame={frame} /><Win x={6} y={4.6} z={-8.7} w={3.6} h={3.4} c="#ffeec0" /><Pend x={-1} z={-4.4} c="#fff4d8" />
  </group>
);
// 18 夕方の出窓のブランケット席: 窓・ブランケット・クッション・街の灯
const CozyWindowSeatEvening: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#f0e4d8" floor="#a88c70" trim="#6a5238" /><Ceil />
    <Win x={0} y={4.6} z={-8.7} w={9} h={4.4} c="#f8b890" /><Skyline z={-9.2} n={10} seed={2} c="#7a5a6a" lit={0.5} h0={0.6} /><Box p={[0, 1.0, -7.4]} s={[10, 1.0, 2]} c="#c8a878" />
    <Box p={[-2, 1.7, -7.2]} s={[4, 0.4, 1.6]} c="#e8584a" rot={[0, 0.1, 0]} />{[-4, 3].map((x, i) => <Box key={x} p={[x, 1.9, -7.4]} s={[1.0, 1.0, 0.4]} c={COL[(i * 3 + 1) % 7]} rot={[0, 0.3, 0.2]} />)}<Lamp x={7} z={-6} glow={0.7} />
  </group>
);

export const P29_PLACES = ["closet_shirt_shelf", "laundry_balcony_morning", "bakery_oven_counter", "laundry_room_dryer", "perfume_counter", "flower_shop_front", "elevator_office_lobby", "exam_desk_hall", "rainy_bus_stop_evening", "phone_call_stairwell", "winter_scarf_shop", "pillow_bedroom_night", "clothesline_rooftop_sunset", "presentation_podium_stage", "train_platform_rush", "camping_tent_night", "morning_kitchen_toast", "cozy_window_seat_evening"] as const;
export type P29Place = (typeof P29_PLACES)[number];

type Look = { bg: string; fog: string; amb: number; ambColor: string; dir: number; dirColor: string; dirPos: V3 };
const NIGHT = (bg: string, amb = 0.95): Look => ({ bg, fog: bg, amb, ambColor: "#b0b8ff", dir: 1.1, dirColor: "#dfe4ff", dirPos: [0, 8, 12] });
const INDOOR = (bg: string, ambColor: string, dirColor: string): Look => ({ bg, fog: bg, amb: 1.0, ambColor, dir: 1.0, dirColor, dirPos: [0, 7, 11] });
const DAY = (bg: string, fog: string): Look => ({ bg, fog, amb: 1.0, ambColor: "#ffffff", dir: 1.4, dirColor: "#fff6e0", dirPos: [-6, 12, 10] });
const DUSK = (bg: string): Look => ({ bg, fog: bg, amb: 1.0, ambColor: "#ffd8c0", dir: 1.2, dirColor: "#ffc890", dirPos: [-8, 6, 10] });
export const P29_LOOK: Record<P29Place, Look> = {
  closet_shirt_shelf: INDOOR("#f4ece4", "#fff2dc", "#fff6e8"),
  laundry_balcony_morning: DAY("#cfe8fa", "#e8f4fc"),
  bakery_oven_counter: INDOOR("#f8ecd8", "#fff0d0", "#fff4e0"),
  laundry_room_dryer: INDOOR("#eef6fa", "#f4fcff", "#ffffff"),
  perfume_counter: INDOOR("#f8f0f4", "#fff4fa", "#ffffff"),
  flower_shop_front: DAY("#cfe8fa", "#e8f4fc"),
  elevator_office_lobby: INDOOR("#eef0f4", "#f8faff", "#ffffff"),
  exam_desk_hall: INDOOR("#f0f0e8", "#fffff4", "#ffffff"),
  rainy_bus_stop_evening: DUSK("#5a6078"),
  phone_call_stairwell: INDOOR("#e4e8ec", "#f4f8ff", "#ffffff"),
  winter_scarf_shop: INDOOR("#f4ece8", "#fff0d8", "#fff6e8"),
  pillow_bedroom_night: NIGHT("#3a3858", 1.0),
  clothesline_rooftop_sunset: DUSK("#f8a878"),
  presentation_podium_stage: INDOOR("#22283a", "#c8d0ff", "#e8ecff"),
  train_platform_rush: DAY("#d8ecfa", "#e8f4fc"),
  camping_tent_night: NIGHT("#12183a", 1.0),
  morning_kitchen_toast: INDOOR("#fbf4e4", "#fff4d8", "#fff8e8"),
  cozy_window_seat_evening: DUSK("#f0e4d8"),
};
export const Backdrop29: React.FC<{ place: P29Place; frame: number }> = ({ place, frame }) => {
  switch (place) {
    case "closet_shirt_shelf": return <ClosetShirtShelf frame={frame} />;
    case "laundry_balcony_morning": return <LaundryBalconyMorning frame={frame} />;
    case "bakery_oven_counter": return <BakeryOvenCounter frame={frame} />;
    case "laundry_room_dryer": return <LaundryRoomDryer frame={frame} />;
    case "perfume_counter": return <PerfumeCounter frame={frame} />;
    case "flower_shop_front": return <FlowerShopFront frame={frame} />;
    case "elevator_office_lobby": return <ElevatorOfficeLobby frame={frame} />;
    case "exam_desk_hall": return <ExamDeskHall frame={frame} />;
    case "rainy_bus_stop_evening": return <RainyBusStopEvening frame={frame} />;
    case "phone_call_stairwell": return <PhoneCallStairwell frame={frame} />;
    case "winter_scarf_shop": return <WinterScarfShop frame={frame} />;
    case "pillow_bedroom_night": return <PillowBedroomNight frame={frame} />;
    case "clothesline_rooftop_sunset": return <ClotheslineRooftopSunset frame={frame} />;
    case "presentation_podium_stage": return <PresentationPodiumStage frame={frame} />;
    case "train_platform_rush": return <TrainPlatformRush frame={frame} />;
    case "camping_tent_night": return <CampingTentNight frame={frame} />;
    case "morning_kitchen_toast": return <MorningKitchenToast frame={frame} />;
    case "cozy_window_seat_evening": return <CozyWindowSeatEvening frame={frame} />;
  }
};
