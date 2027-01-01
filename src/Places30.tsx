// 20270103_001「会話・電話の切り時」用の場所セット(18か所・すべて新しい場所)。
import React from "react";
import { Box, Cyl, Sph, Cone, Ground, Tree, Lamp, Cloud, Bench, Hedge, FlowerBed, Fence, farHills } from "./Places2";
import { Stars, Skyline, Moon } from "./Places3";
import { Room, Win, Pend, Ceil, Steam } from "./Places7";

type V3 = [number, number, number];
const COL = ["#e8584a", "#4a7ab8", "#f8d84a", "#f8a8c8", "#5aa86a", "#e8e0d0", "#b58be8"];
const SKY = (c: string) => <Box p={[0, 6, -34]} s={[120, 44, 0.5]} c={c} />;

// 1 夜のソファ(電話): ソファ・クッション・フロアランプ・スマホの光
const SofaPhoneNight: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#3e3a5a" floor="#6a5a6a" trim="#2a2640" /><Ceil />
    <Box p={[-2, 1.0, -7]} s={[9, 1.2, 2.4]} c="#b06a7a" /><Box p={[-2, 2.2, -7.9]} s={[9, 2.2, 0.6]} c="#a05a6a" />{[-5, 0.5].map((x, i) => <Box key={x} p={[x, 1.9, -6.6]} s={[1.2, 1.2, 0.4]} c={COL[(i * 3 + 2) % 7]} rot={[0, 0.3, 0.2]} />)}
    <Cyl p={[7, 3, -7]} rt={0.08} h={6} c="#8a8a92" /><Cone p={[7, 6.2, -7]} r={1.4} h={1.2} c="#ffd890" /><Box p={[-9, 2.6, -8.6]} s={[3.6, 2.6, 0.1]} c="#22283a" /><Box p={[-9, 2.6, -8.5]} s={[3.0, 2.0, 0.05]} c="#ffb860" e="#ffb860" ei={0.4} /><Box p={[1, 0.6, -4.6]} s={[3, 0.2, 2]} c="#8a6a4a" />
  </group>
);
// 2 改札前の別れ際: 改札機・路線図・時計
const StationGateFarewell: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#e8ecf0" floor="#b8bcc4" trim="#6a7a8a" /><Ceil />
    {[-5, -1.6, 1.8, 5.2].map((x) => <group key={x}><Box p={[x, 0.9, -6.2]} s={[1.0, 1.8, 2.4]} c="#8a94a4" /><Box p={[x, 1.9, -6.2]} s={[0.8, 0.1, 0.8]} c="#4ab8a8" e="#4ab8a8" ei={0.6} /></group>)}
    <Box p={[-8, 5.2, -8.6]} s={[7, 3, 0.1]} c="#f8f8f8" /><Box p={[-8, 5.6, -8.5]} s={[6, 0.16, 0.05]} c="#4a7ab8" /><Box p={[-8, 4.8, -8.5]} s={[5, 0.16, 0.05]} c="#e8584a" /><Cyl p={[8, 6.2, -8.5]} rt={0.8} h={0.12} c="#f8f4ec" rot={[1.57, 0, 0]} /><Box p={[8, 6.2, -8.4]} s={[0.06, 0.7, 0.04]} c="#2a2a32" rot={[0, 0, frame * 0.02]} /><Pend x={0} z={-4.2} c="#f4faff" />
  </group>
);
// 3 深夜のラーメンカウンター: 暖簾・湯気・丼
const RamenCounterLate: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#8a5a3a" floor="#4a3a2a" trim="#2a1a10" /><Ceil />
    <Box p={[0, 1.2, -6.2]} s={[16, 0.2, 2.4]} c="#c8a070" /><Box p={[0, 0.6, -6.2]} s={[16, 1.2, 2.2]} c="#5a3a22" />{[-4, 0, 4].map((x, i) => <group key={x}><Cyl p={[x, 1.5, -6.2]} rt={0.6} rb={0.4} h={0.5} c="#f8f4ec" /><Steam x={x} y={2} z={-6.2} frame={frame + i * 7} /></group>)}
    {[-6, -2, 2, 6].map((x) => <Box key={x} p={[x, 6, -8.4]} s={[2.4, 2.4, 0.1]} c="#e8584a" />)}<Box p={[0, 4.6, -8.6]} s={[16, 0.5, 0.1]} c="#2a1a10" /><Pend x={-5} z={-4.4} c="#ffd890" /><Pend x={5} z={-4.4} c="#ffd890" />
  </group>
);
// 4 夕方の書店の角: 本棚・平台・絵本
const BookstoreCornerEvening: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#efe6d4" floor="#a8845c" trim="#6a4a32" /><Ceil />
    {[-7, -2.5, 2, 6.5].map((x) => <group key={x}><Box p={[x, 3, -8.2]} s={[3.6, 6, 0.9]} c="#8a6a4a" />{[0, 1, 2, 3].map((k) => <Box key={k} p={[x, 1.0 + k * 1.4, -7.7]} s={[3.2, 0.9, 0.3]} c={COL[(k + (x > 0 ? 2 : 0)) % 7]} />)}</group>)}
    <Box p={[-3, 0.7, -4.6]} s={[5, 1.4, 2]} c="#c8a070" />{[0, 1, 2, 3].map((k) => <Box key={k} p={[-4.6 + k * 1.1, 1.5, -4.6]} s={[0.8, 0.2, 1.0]} c={COL[(k * 2) % 7]} rot={[0, 0.2 * k, 0]} />)}<Win x={9} y={4.4} z={-8.7} w={2.4} h={3.4} c="#f8c890" /><Pend x={-3} z={-3.6} c="#fff0d0" />
  </group>
);
// 5 研究室の二つの椅子: 白い部屋・机・録音マイク・時計
const LabTwoChairs: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#f4f6f8" floor="#c8ccd2" trim="#8a94a4" /><Ceil />
    <Box p={[0, 0.9, -5]} s={[3.4, 0.14, 1.6]} c="#e8e0d0" />{[-1.8, 1.8].map((x) => <group key={x}><Box p={[x * 1.9, 0.8, -4]} s={[1.0, 0.16, 1.0]} c="#4a7ab8" /><Box p={[x * 1.9, 1.5, -4.6]} s={[1.0, 1.3, 0.14]} c="#4a7ab8" /></group>)}
    <Cyl p={[0, 1.2, -5]} rt={0.16} h={0.5} c="#2a2a32" /><Cyl p={[7, 5.4, -8.5]} rt={1.0} h={0.14} c="#f8f4ec" rot={[1.57, 0, 0]} /><Box p={[7, 5.4, -8.4]} s={[0.06, 0.9, 0.04]} c="#2a2a32" rot={[0, 0, frame * 0.02]} /><Box p={[-8, 3.2, -8.6]} s={[4, 2.6, 0.1]} c="#dfe8f0" /><Box p={[-10, 1.2, -6]} s={[1.4, 2.4, 1.2]} c="#b8bcc8" />
  </group>
);
// 6 ノートパソコンのアンケート: 机・ノートPC・コーヒー・付箋
const SurveyLaptopDesk: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#eaf0f4" floor="#b8a890" trim="#6a7a8a" /><Ceil />
    <Box p={[0, 1.1, -6]} s={[10, 0.2, 3]} c="#c8a070" /><Box p={[-4.4, 0.55, -6]} s={[0.3, 1.1, 2.6]} c="#8a6a4a" /><Box p={[4.4, 0.55, -6]} s={[0.3, 1.1, 2.6]} c="#8a6a4a" />
    <Box p={[-1, 1.3, -6]} s={[2.6, 0.12, 1.8]} c="#b8bcc4" /><Box p={[-1, 2.5, -6.9]} s={[2.6, 2.2, 0.1]} c="#2a3a5a" rot={[-0.2, 0, 0]} /><Box p={[-1, 2.5, -6.83]} s={[2.2, 1.8, 0.05]} c="#8ac8f8" e="#8ac8f8" ei={0.5} rot={[-0.2, 0, 0]} />
    <Cyl p={[2.6, 1.6, -5.8]} rt={0.3} h={0.5} c="#f8f4ec" /><Steam x={2.6} y={2} z={-5.8} frame={frame} />{[0, 1, 2].map((k) => <Box key={k} p={[-8 + k * 1.1, 4.6, -8.6]} s={[0.8, 0.8, 0.05]} c={COL[(k * 2 + 2) % 7]} />)}<Win x={8} y={4.4} z={-8.7} w={3} h={3} c="#cfe8fa" />
  </group>
);
// 7 コンビニの店先: ガラス・看板・自販機・駐輪
const ConvenienceStoreFront: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#5a5e6a" />{SKY("#1e2440")}<Stars n={20} frame={frame} y0={11} />
    <Box p={[-2, 3, -8]} s={[13, 6, 1.2]} c="#f4f4f4" /><Box p={[-2, 5.4, -7.3]} s={[13, 1.0, 0.2]} c="#4ab8a8" /><Box p={[-2, 2.6, -7.3]} s={[9, 3.4, 0.1]} c="#fff4c8" e="#fff4c8" ei={0.8} /><Box p={[-6, 2.0, -7.2]} s={[0.1, 3.0, 0.1]} c="#8a8a92" />
    <Box p={[8.4, 2, -6.4]} s={[2.2, 4, 1.4]} c="#e8584a" /><Box p={[8.4, 2.6, -5.68]} s={[1.6, 2.2, 0.05]} c="#fff4c8" e="#fff4c8" ei={0.7} />{[0, 1, 2, 3].map((k) => <Cyl key={k} p={[-1 + k * 0.7, 0.5, -4]} rt={0.5} h={0.08} c="#8a8a92" rot={[0, 0, 1.57]} />)}<Lamp x={-11} z={-5} glow={0.7} />
  </group>
);
// 8 夕暮れの川べりのベンチ: 川面・橋・並木
const RiversideBenchDusk: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#8a9a6a" />{SKY("#f8b080")}<Cloud x={-10} y={12} z={-28} s={2.6} frame={frame} />{farHills("#8a9a7a", "#a0b08a")}
    <Box p={[0, 0.04, -12]} s={[60, 0.06, 10]} c="#e89a78" op={0.85} /><Box p={[6, 2.2, -16]} s={[18, 0.5, 1.6]} c="#6a5a5a" />{[0, 1, 2].map((k) => <Box key={k} p={[-1 + k * 6, 1.0, -16]} s={[0.6, 2.2, 1.4]} c="#6a5a5a" />)}
    <Bench x={0} z={-5.4} /><Tree x={-8} z={-6} s={1.6} /><Tree x={9} z={-7} s={1.8} /><Lamp x={5} z={-5} glow={0.5} />
  </group>
);
// 9 映画館のロビーの出口: ポスター・ポップコーン・扉
const CinemaLobbyExit: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#3a2438" floor="#6a2a3a" trim="#2a1428" /><Ceil />
    {[-8, -4.4, -0.8].map((x, i) => <Box key={x} p={[x, 3.6, -8.5]} s={[2.4, 3.4, 0.1]} c={COL[(i * 2 + 1) % 7]} />)}<Box p={[6, 2.6, -8.4]} s={[3.6, 5, 0.3]} c="#2a1420" /><Box p={[6, 5.4, -8.2]} s={[3, 0.5, 0.1]} c="#f8d84a" e="#f8d84a" ei={0.8} />
    <Box p={[-7, 1.0, -5]} s={[2.2, 2, 1.4]} c="#e8584a" />{[0, 1, 2].map((k) => <Sph key={k} p={[-7.6 + k * 0.6, 2.2, -5]} r={0.3} c="#f8f0d0" />)}<Pend x={-3} z={-4} c="#ffd0a0" />
  </group>
);
// 10 夜の展望台: 柵・夜景・望遠鏡
const ObservationDeckNight: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#3a3a4a" />{SKY("#10163a")}<Stars n={40} frame={frame} y0={10} /><Moon x={-10} y={13} /><Skyline z={-22} n={22} seed={5} c="#2a3252" lit={0.8} h0={1.5} />
    <Box p={[0, 1.2, -6]} s={[24, 0.14, 0.14]} c="#9aa0b0" />{[-10, -5, 0, 5, 10].map((x) => <Cyl key={x} p={[x, 0.6, -6]} rt={0.08} h={1.2} c="#9aa0b0" />)}<Cyl p={[7, 1.4, -5]} rt={0.1} h={2.8} c="#6a6a72" /><Cyl p={[7, 3, -5]} rt={0.35} h={1.6} c="#4a5a7a" rot={[0.9, 0, 0]} /><Lamp x={-8} z={-5} glow={0.6} />
  </group>
);
// 11 夕方の公園の噴水: 噴水・ベンチ・鳩・並木
const ParkFountainDusk: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#a8b88a" />{SKY("#f8c8a0")}<Cloud x={9} y={12} z={-28} s={2.4} frame={frame} />
    <Cyl p={[0, 0.4, -8]} rt={3.4} h={0.8} c="#c8ccd2" /><Cyl p={[0, 0.7, -8]} rt={2.8} h={0.3} c="#8ac8e8" /><Cyl p={[0, 2, -8]} rt={0.3} h={3} c="#c8ccd2" />{[0, 1, 2, 3, 4, 5].map((k) => <Sph key={k} p={[Math.cos(k) * 0.9, 3.4 - ((frame * 0.08 + k) % 1) * 0.8, -8 + Math.sin(k) * 0.9]} r={0.15} c="#dff4ff" />)}
    <Bench x={-6} z={-4.6} /><Bench x={6} z={-4.6} /><Tree x={-11} z={-8} s={1.8} /><Tree x={11} z={-8} s={1.6} /><FlowerBed x={0} z={-4} />
  </group>
);
// 12 夜のベランダ(電話): 手すり・鉢植え・夜空・部屋の灯
const BalconyNightCall: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#4a4a56" />{SKY("#161c40")}<Stars n={30} frame={frame} y0={9} /><Moon x={8} y={12} /><Skyline z={-20} n={16} seed={8} c="#262e52" lit={0.7} h0={1.2} />
    <Box p={[0, 1.6, -5.4]} s={[18, 0.14, 0.14]} c="#8a8a92" />{[-8, -4, 0, 4, 8].map((x) => <Cyl key={x} p={[x, 0.8, -5.4]} rt={0.07} h={1.6} c="#8a8a92" />)}
    {[-6, 6].map((x) => <group key={x}><Cyl p={[x, 0.5, -6.6]} rt={0.5} rb={0.4} h={1} c="#b06a4a" /><Sph p={[x, 1.5, -6.6]} r={0.7} c="#5aa86a" /></group>)}<Win x={0} y={4.2} z={-8.7} w={5} h={4} c="#ffd890" />
  </group>
);
// 13 夜の電車の窓: 窓・吊り革・流れる街の灯
const TrainWindowNight: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#d8dce4" floor="#7a7a8a" trim="#4a4a5a" /><Ceil />
    {[-6, 0, 6].map((x) => <group key={x}><Box p={[x, 3.6, -8.6]} s={[4.6, 3, 0.1]} c="#10163a" />{[0, 1, 2, 3, 4].map((k) => <Box key={k} p={[x - 2 + ((k * 1.3 + frame * 0.08) % 4.2), 3.2 + (k % 2) * 0.6, -8.5]} s={[0.2, 0.2, 0.05]} c="#ffd890" e="#ffd890" ei={0.9} />)}</group>)}
    <Box p={[0, 1.0, -7.4]} s={[18, 0.5, 1.2]} c="#4a7ab8" />{[-7, -3.5, 0, 3.5, 7].map((x) => <group key={x}><Box p={[x, 5.6, -6]} s={[0.05, 1.0, 0.05]} c="#8a8a92" /><Cyl p={[x, 4.9, -6]} rt={0.35} h={0.08} c="#f8d84a" rot={[1.57, 0, 0]} /></group>)}
  </group>
);
// 14 カフェテラスの時計: テラス席・大きな時計・日よけ
const CafeTerraceClock: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#c8b89a" />{SKY("#cfe8fa")}<Cloud x={-8} y={12} z={-26} s={2.2} frame={frame} />
    <Box p={[0, 5.4, -8]} s={[16, 0.4, 3]} c="#e8584a" rot={[0.2, 0, 0]} />{[-6, 0, 6].map((x) => <group key={x}><Cyl p={[x, 1.0, -5.6]} rt={0.9} h={0.1} c="#f8f4ec" /><Cyl p={[x, 0.5, -5.6]} rt={0.1} h={1} c="#6a6a72" /></group>)}
    <Box p={[9, 3.4, -8.6]} s={[0.4, 6.6, 0.4]} c="#3a3a42" /><Cyl p={[9, 6.4, -8.4]} rt={1.3} h={0.2} c="#f8f4ec" rot={[1.57, 0, 0]} /><Box p={[9, 6.4, -8.25]} s={[0.07, 1.0, 0.04]} c="#2a2a32" rot={[0, 0, frame * 0.02]} /><Box p={[-9, 1.4, -8.4]} s={[3, 2.8, 0.2]} c="#2a3a32" />
  </group>
);
// 15 昼のキャンパスの芝生: 芝・校舎・木・自転車
const CampusLawnNoon: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#8aba6a" />{SKY("#bfe4fa")}<Cloud x={6} y={12} z={-28} s={2.8} frame={frame} />
    <Box p={[0, 3.6, -16]} s={[26, 7.2, 3]} c="#d8c8a8" />{[-9, -4.5, 0, 4.5, 9].map((x) => <Box key={x} p={[x, 4, -14.4]} s={[1.8, 2.6, 0.1]} c="#8ac8e8" />)}<Box p={[0, 7.8, -16]} s={[5, 1.6, 2.6]} c="#a85a4a" />
    <Tree x={-8} z={-8} s={2.0} /><Tree x={8} z={-9} s={1.8} /><Hedge x={0} z={-5} w={8} /><Box p={[3, 0.5, -6]} s={[1.6, 0.05, 0.6]} c="#8a8a92" />
  </group>
);
// 16 図書館の閲覧室の窓辺: 本棚・机・ランプ(名前を変えて別の場所)
const QuietStudyHall: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#ece4d4" floor="#8a6a4a" trim="#5a4030" /><Ceil />
    <Box p={[0, 1.0, -6]} s={[12, 0.2, 2.4]} c="#c8a070" />{[-4, 0, 4].map((x, i) => <group key={x}><Box p={[x, 1.4, -6]} s={[1.6, 0.4, 1.0]} c={COL[(i * 2 + 4) % 7]} /><Cyl p={[x + 1.2, 1.4, -5.6]} rt={0.1} h={0.7} c="#3a3a42" /><Cone p={[x + 1.2, 2.0, -5.6]} r={0.5} h={0.4} c="#4a9a6a" /></group>)}
    <Win x={-8} y={4.4} z={-8.7} w={4} h={4.4} c="#ffe8b8" /><Box p={[7, 3.4, -8.3]} s={[5, 6.4, 0.9]} c="#8a6a4a" />{[0, 1, 2, 3].map((k) => <Box key={k} p={[7, 1.2 + k * 1.4, -7.8]} s={[4.4, 0.9, 0.3]} c={COL[(k * 3) % 7]} />)}
  </group>
);
// 17 夕焼けの桟橋の先: 桟橋・海・灯台
const SunsetPierEnd: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Box p={[0, 0.04, -14]} s={[80, 0.06, 30]} c="#e8906a" op={0.9} />{SKY("#f8a070")}<Sph p={[4, 5, -30]} r={3.4} c="#ffd890" e="#ffd890" ei={1.2} /><Cloud x={-10} y={11} z={-28} s={2.6} frame={frame} />
    <Box p={[0, 0.5, -6]} s={[4, 0.3, 16]} c="#8a6a4a" />{[0, 1, 2, 3].map((k) => <Cyl key={k} p={[-2, 0.2, -12 + k * 3]} rt={0.14} h={1.4} c="#5a4030" />)}<Cyl p={[9, 3, -18]} rt={0.9} rb={1.3} h={6} c="#f8f4ec" /><Cone p={[9, 6.6, -18]} r={1.2} h={1.2} c="#e8584a" />
  </group>
);
// 18 雪の夜の街灯: 雪・街灯・ベンチ・並木
const SnowyStreetLampNight: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#eef2f8" />{SKY("#1c2244")}<Stars n={24} frame={frame} y0={11} /><Skyline z={-22} n={14} seed={3} c="#323a60" lit={0.6} h0={1.5} />
    <Lamp x={-6} z={-5} glow={0.9} /><Lamp x={7} z={-6} glow={0.9} /><Bench x={0} z={-5.6} /><Tree x={-11} z={-9} s={1.8} /><Tree x={11} z={-9} s={1.6} /><Fence x1={-12} x2={12} z={-10} />
    {Array.from({ length: 26 }).map((_, k) => <Sph key={k} p={[-12 + (k * 1.93) % 24, 9 - ((frame * 0.07 + k * 1.7) % 9), -3 - (k % 5) * 1.6]} r={0.12} c="#ffffff" />)}
  </group>
);

export const P30_PLACES = ["sofa_phone_night", "station_gate_farewell", "ramen_counter_late", "bookstore_corner_evening", "lab_two_chairs", "survey_laptop_desk", "convenience_store_front", "riverside_bench_dusk", "cinema_lobby_exit", "observation_deck_night", "park_fountain_dusk", "balcony_night_call", "train_window_night", "cafe_terrace_clock", "campus_lawn_noon", "quiet_study_hall", "sunset_pier_end", "snowy_street_lamp_night"] as const;
export type P30Place = (typeof P30_PLACES)[number];

type Look = { bg: string; fog: string; amb: number; ambColor: string; dir: number; dirColor: string; dirPos: V3 };
const NIGHT = (bg: string, amb = 0.95): Look => ({ bg, fog: bg, amb, ambColor: "#b0b8ff", dir: 1.1, dirColor: "#dfe4ff", dirPos: [0, 8, 12] });
const INDOOR = (bg: string, ambColor: string, dirColor: string): Look => ({ bg, fog: bg, amb: 1.0, ambColor, dir: 1.0, dirColor, dirPos: [0, 7, 11] });
const DAY = (bg: string, fog: string): Look => ({ bg, fog, amb: 1.0, ambColor: "#ffffff", dir: 1.4, dirColor: "#fff6e0", dirPos: [-6, 12, 10] });
const DUSK = (bg: string): Look => ({ bg, fog: bg, amb: 1.0, ambColor: "#ffd8c0", dir: 1.2, dirColor: "#ffc890", dirPos: [-8, 6, 10] });
export const P30_LOOK: Record<P30Place, Look> = {
  sofa_phone_night: INDOOR("#3e3a5a", "#d8c8ff", "#ffe8d0"),
  station_gate_farewell: INDOOR("#e8ecf0", "#f4f8ff", "#ffffff"),
  ramen_counter_late: INDOOR("#8a5a3a", "#ffe0b8", "#ffe8c8"),
  bookstore_corner_evening: INDOOR("#efe6d4", "#fff0d8", "#fff6e8"),
  lab_two_chairs: INDOOR("#f4f6f8", "#f8faff", "#ffffff"),
  survey_laptop_desk: INDOOR("#eaf0f4", "#f4f8ff", "#ffffff"),
  convenience_store_front: NIGHT("#1e2440", 1.0),
  riverside_bench_dusk: DUSK("#f8b080"),
  cinema_lobby_exit: INDOOR("#3a2438", "#ffd8e8", "#ffe0d0"),
  observation_deck_night: NIGHT("#10163a", 1.0),
  park_fountain_dusk: DUSK("#f8c8a0"),
  balcony_night_call: NIGHT("#161c40", 1.0),
  train_window_night: INDOOR("#d8dce4", "#f4f8ff", "#ffffff"),
  cafe_terrace_clock: DAY("#cfe8fa", "#e8f4fc"),
  campus_lawn_noon: DAY("#bfe4fa", "#e8f4fc"),
  quiet_study_hall: INDOOR("#ece4d4", "#fff4dc", "#fff8e8"),
  sunset_pier_end: DUSK("#f8a070"),
  snowy_street_lamp_night: NIGHT("#1c2244", 1.0),
};
export const Backdrop30: React.FC<{ place: P30Place; frame: number }> = ({ place, frame }) => {
  switch (place) {
    case "sofa_phone_night": return <SofaPhoneNight frame={frame} />;
    case "station_gate_farewell": return <StationGateFarewell frame={frame} />;
    case "ramen_counter_late": return <RamenCounterLate frame={frame} />;
    case "bookstore_corner_evening": return <BookstoreCornerEvening frame={frame} />;
    case "lab_two_chairs": return <LabTwoChairs frame={frame} />;
    case "survey_laptop_desk": return <SurveyLaptopDesk frame={frame} />;
    case "convenience_store_front": return <ConvenienceStoreFront frame={frame} />;
    case "riverside_bench_dusk": return <RiversideBenchDusk frame={frame} />;
    case "cinema_lobby_exit": return <CinemaLobbyExit frame={frame} />;
    case "observation_deck_night": return <ObservationDeckNight frame={frame} />;
    case "park_fountain_dusk": return <ParkFountainDusk frame={frame} />;
    case "balcony_night_call": return <BalconyNightCall frame={frame} />;
    case "train_window_night": return <TrainWindowNight frame={frame} />;
    case "cafe_terrace_clock": return <CafeTerraceClock frame={frame} />;
    case "campus_lawn_noon": return <CampusLawnNoon frame={frame} />;
    case "quiet_study_hall": return <QuietStudyHall frame={frame} />;
    case "sunset_pier_end": return <SunsetPierEnd frame={frame} />;
    case "snowy_street_lamp_night": return <SnowyStreetLampNight frame={frame} />;
  }
};
