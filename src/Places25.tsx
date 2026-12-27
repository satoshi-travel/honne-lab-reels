// 20261229_001「会話の沈黙」用の場所セット(18か所・すべて新しい場所)。
import React from "react";
import { Box, Cyl, Sph, Cone, Ground, Tree, Lamp, Cloud, Bench, Hedge, FlowerBed, Fence, Bunting, farHills } from "./Places2";
import { Stars, Lantern, Skyline, Moon } from "./Places3";
import { Room, Win, Pend, Ceil, Steam } from "./Places7";

type V3 = [number, number, number];
const COL = ["#e8584a", "#4a7ab8", "#f8d84a", "#f8a8c8", "#5aa86a", "#e8e0d0", "#b58be8"];
const SKY = (c: string) => <Box p={[0, 6, -34]} s={[120, 44, 0.5]} c={c} />;

// 1 居酒屋のカウンター: 赤ちょうちん・お品書き・徳利・カウンター
const IzakayaCounterNight: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#5a3a2a" floor="#3a2a22" trim="#2a1a14" /><Ceil />
    <Box p={[0, 1.6, -6.4]} s={[18, 0.25, 1.8]} c="#a07a52" /><Box p={[0, 0.8, -6.4]} s={[18, 1.6, 1.4]} c="#6a4a32" />
    {[-7, -3.5, 0, 3.5, 7].map((x, i) => <group key={x}><Box p={[x, 5.0, -8.4]} s={[1.2, 3.0, 0.06]} c="#f4ecd8" /><Box p={[x, 5.0, -8.34]} s={[0.4, 2.4, 0.04]} c="#2a1a14" /></group>)}
    <Lantern x={-9} y={5.4} z={-6.8} c="#ff4a3a" /><Lantern x={9} y={5.4} z={-6.8} c="#ff4a3a" />
    {[-2.2, -0.8, 0.6].map((x, i) => <group key={x}><Cyl p={[x, 2.0, -6.4]} rt={0.14} rb={0.22} h={0.6} c="#e8e0d0" /><Cyl p={[x + 0.8, 1.85, -6.2]} rt={0.18} h={0.3} c="#c8785a" /></group>)}
    <Box p={[6, 1.9, -6.4]} s={[1.2, 0.3, 0.8]} c="#d8d0c0" /><Steam x={6} y={2.2} z={-6.4} frame={frame} n={3} /><Pend x={-4} z={-4.8} c="#ffc890" /><Pend x={4} z={-4.8} c="#ffc890" />
  </group>
);
// 2 夕方の駅のホーム: 電光掲示板・黄色い線・ベンチ・遠い電車
const TrainPlatformEvening: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#8a8a92" />{SKY("#f8c8a0")}<Sph p={[-10, 4.4, -30]} r={3} c="#fff0b0" e="#ffd890" ei={1.1} /><Skyline z={-22} n={14} seed={7} c="#7a6a88" lit={0.4} h0={2} />
    <Box p={[0, 0.1, -3.8]} s={[40, 0.06, 0.3]} c="#f8d84a" /><Box p={[0, 0.04, -14]} s={[40, 0.2, 5]} c="#4a4a52" /><Box p={[0, 0.2, -13.4]} s={[40, 0.08, 0.2]} c="#c8c8d0" />
    <Box p={[10, 1.8, -17]} s={[18, 3.2, 2.4]} c="#d8dce4" /><Box p={[10, 2.4, -15.78]} s={[16, 1.0, 0.05]} c="#8ab8d8" /><Box p={[10, 1.0, -15.78]} s={[16, 0.2, 0.05]} c="#4a8a5a" />
    <Box p={[-6, 5.6, -7]} s={[5, 0.2, 3]} c="#6a6a72" />{[-8, -4].map((x) => <Cyl key={x} p={[x, 2.8, -7]} rt={0.1} h={5.6} c="#5a5a62" />)}<Box p={[-6, 4.6, -6.4]} s={[2.6, 0.8, 0.1]} c="#1a1a22" e="#ff9a3a" ei={0.8} /><Bench x={-6} z={-6} w={3} /><Lamp x={4} z={-5} glow={0.6} />
  </group>
);
// 3 屋根裏の読書ロフト: 斜めの天井・はしご・本の山・小窓
const ReadingLoftAttic: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#e0cca8" floor="#8a6a4a" trim="#5a3a2a" /><Ceil />
    <Box p={[-8, 6.4, -7.6]} s={[10, 0.3, 4]} c="#6a4a32" rot={[0, 0, 0.35]} /><Box p={[8, 6.4, -7.6]} s={[10, 0.3, 4]} c="#6a4a32" rot={[0, 0, -0.35]} />
    <Win x={0} y={4.2} z={-8.7} w={3} h={3} c="#cfe6f8" e={0.7} fr="#5a3a2a" />
    {[-1.4, 1.4].map((x) => <Box key={x} p={[x + 7.4, 3.0, -6.6]} s={[0.12, 6.0, 0.12]} c="#a07a52" />)}{[0, 1, 2, 3, 4, 5].map((k) => <Box key={k} p={[7.4, 0.8 + k * 1.0, -6.6]} s={[2.8, 0.1, 0.12]} c="#a07a52" />)}
    {[-8, -5.4].map((x, i) => <group key={x}>{[0, 1, 2, 3, 4].map((k) => <Box key={k} p={[x + (k % 2) * 0.1, 0.3 + k * 0.4, -6.2]} s={[1.8 - k * 0.1, 0.35, 1.2]} c={COL[(k * 2 + i) % 7]} />)}</group>)}
    <Box p={[-1, 0.5, -5.4]} s={[5, 1.0, 2.4]} c="#d8788a" /><Box p={[-2.6, 1.2, -5.4]} s={[1.4, 0.5, 1.4]} c="#f4f0ec" /><Cyl p={[3.2, 1.0, -5.6]} rt={0.4} h={0.1} c="#8a6a4a" /><Cyl p={[3.2, 1.8, -5.6]} rt={0.04} h={1.6} c="#8a6a4a" /><Sph p={[3.2, 2.7, -5.6]} r={0.4} c="#fff0c0" e="#fff0c0" ei={1} /><Pend x={-3} z={-4.2} c="#fff4d0" />
  </group>
);
// 4 プラネタリウムのロビー: 銀河のポスター・丸いドーム・星のオブジェ
const PlanetariumDomeLobby: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#1a1a3a" floor="#2a2a4a" trim="#0a0a22" /><Ceil />
    <Sph p={[0, 0, -9]} r={7} c="#2a3a6a" sc={[1.4, 0.9, 0.4]} e="#4a5aa8" ei={0.4} />
    {Array.from({ length: 22 }).map((_, k) => <Sph key={k} p={[-9 + (k * 5.3) % 18, 1.2 + (k * 2.7) % 6, -8.4]} r={0.07 + (k % 3) * 0.03} c="#fff8d8" e="#fff8d8" ei={1 + Math.sin(frame * 0.1 + k) * 0.6} />)}
    <Sph p={[-8, 3.4, -7]} r={1.3} c="#e8a838" e="#e8a838" ei={0.5} /><Cyl p={[-8, 3.4, -7]} rt={2.0} h={0.06} c="#c8b878" rot={[1.2, 0, 0.3]} /><Sph p={[8.4, 2.6, -7]} r={0.9} c="#7ab8d8" e="#7ab8d8" ei={0.4} />
    <Box p={[0, 0.5, -5.4]} s={[7, 1.0, 1.4]} c="#3a3a5a" /><Box p={[0, 1.1, -5.4]} s={[6.6, 0.12, 1.2]} c="#f8d84a" e="#f8d84a" ei={0.5} /><Pend x={-4} z={-4.6} c="#a8b8ff" /><Pend x={4} z={-4.6} c="#a8b8ff" />
  </group>
);
// 5 屋上のビアガーデン: 提灯・丸テーブル・遠い街の夜景
const RooftopBeerGarden: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#6a6a74" />{SKY("#2a3058")}<Stars n={14} frame={frame} y0={13} /><Skyline z={-24} n={18} seed={11} c="#2a2a4a" lit={0.9} h0={3} />
    <Bunting x1={-14} x2={14} y={6.2} z={-6.4} sag={0.8} /><Lantern x={-8} y={5} z={-6.4} c="#ffb83a" /><Lantern x={0} y={5.2} z={-6.4} c="#ffb83a" /><Lantern x={8} y={5} z={-6.4} c="#ffb83a" />
    {[-7, 0, 7].map((x, i) => <group key={x}><Cyl p={[x, 1.2, -7.6]} rt={1.1} h={0.12} c="#e8e0d0" /><Cyl p={[x, 0.6, -7.6]} rt={0.12} h={1.2} c="#5a5a62" /><Cyl p={[x - 0.3, 1.5, -7.6]} rt={0.2} h={0.5} c="#f8d84a" /><Cyl p={[x + 0.4, 1.5, -7.6]} rt={0.2} h={0.5} c="#f8d84a" /></group>)}
    <Fence x1={-14} x2={14} z={-11} h={1.6} c="#8a8a92" /><Box p={[11, 1.0, -5]} s={[2, 2.0, 1.2]} c="#4a4a52" /><Lamp x={-11} z={-5} glow={0.5} />
  </group>
);
// 6 銭湯の入口ロビー: げた箱・のれん・牛乳の冷蔵庫・番台
const SentoLobbyLockers: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#e8dcc0" floor="#a8a090" trim="#6a5a46" /><Ceil />
    {[-9, -4.5].map((x) => <group key={x}><Box p={[x, 2.4, -8.4]} s={[4, 4.8, 0.8]} c="#a07a52" />{[0, 1, 2, 3].map((r) => <group key={r}>{[0, 1, 2].map((c) => <Box key={c} p={[x - 1.2 + c * 1.2, 0.8 + r * 1.1, -7.96]} s={[1.0, 0.9, 0.05]} c={(r + c) % 2 ? "#c8a878" : "#b8946a"} />)}</group>)}</group>)}
    <Box p={[2, 5.6, -8.4]} s={[7, 2.4, 0.1]} c="#2a4a8a" /><Box p={[2, 5.6, -8.34]} s={[3, 1.2, 0.04]} c="#f8f4e8" />
    <Box p={[8, 1.6, -7.6]} s={[3, 3.2, 1.4]} c="#e8ecf0" /><Box p={[8, 1.8, -6.88]} s={[2.4, 2.2, 0.05]} c="#cfe6f6" op={0.6} />{[0, 1, 2].map((k) => <Cyl key={k} p={[7.2 + k * 0.8, 1.2, -7.2]} rt={0.16} h={0.5} c="#f8f4ec" />)}
    <Box p={[-1, 1.2, -5.6]} s={[4.4, 2.4, 1.6]} c="#8a5a3a" /><Box p={[-1, 2.5, -5.6]} s={[4.8, 0.2, 2.0]} c="#6a3a2a" /><Bench x={5} z={-5} w={3} /><Pend x={-3} z={-4} c="#ffe8c0" /><Pend x={4} z={-4} c="#ffe8c0" />
  </group>
);
// 7 回転寿司のカウンター: レーンを流れる皿・のれん・湯のみ
const SushiConveyorBar: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#f2e8d8" floor="#a88a62" trim="#6a4a32" /><Ceil />
    <Box p={[0, 1.4, -6.6]} s={[22, 0.2, 1.8]} c="#c8a878" /><Box p={[0, 1.65, -6.6]} s={[22, 0.12, 0.9]} c="#d8d8e0" />
    {Array.from({ length: 10 }).map((_, k) => <group key={k}><Cyl p={[-10 + ((k * 2.2 + frame * 0.05) % 22), 1.78, -6.6]} rt={0.4} h={0.06} c={COL[k % 7]} /><Box p={[-10 + ((k * 2.2 + frame * 0.05) % 22), 1.95, -6.6]} s={[0.5, 0.2, 0.26]} c={k % 2 ? "#f8a090" : "#f4f0e0"} /></group>)}
    {[-6, 0, 6].map((x) => <Box key={x} p={[x, 5.6, -8.4]} s={[4.4, 1.6, 0.1]} c="#2a3a6a" />)}<Box p={[0, 3.4, -8.4]} s={[18, 1.0, 0.08]} c="#e8584a" /><Cyl p={[-3, 2.0, -5.9]} rt={0.18} h={0.3} c="#5aa86a" /><Cyl p={[3, 2.0, -5.9]} rt={0.18} h={0.3} c="#5aa86a" /><Pend x={-4} z={-4.6} c="#fff0d0" /><Pend x={4} z={-4.6} c="#fff0d0" />
  </group>
);
// 8 山小屋のポーチ: 丸太の壁・朝の山・湯気のマグ
const MountainHutPorch: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#a8b890" />{SKY("#cfe6f8")}<Cloud x={-8} y={12} z={-28} s={2.2} frame={frame} />{farHills("#8aa8b8", "#a8c4d0")}<Box p={[-12, 6, -30]} s={[22, 12, 2]} c="#9ab4c8" rot={[0, 0, 0.5]} /><Box p={[12, 5, -28]} s={[18, 10, 2]} c="#8aa4b8" rot={[0, 0, -0.5]} />
    <Box p={[0, 3.0, -8.6]} s={[22, 6.0, 0.8]} c="#8a5a3a" />{Array.from({ length: 6 }).map((_, k) => <Box key={k} p={[0, 0.7 + k * 1.0, -8.12]} s={[22, 0.12, 0.1]} c="#6a4228" />)}<Win x={-6} y={3.4} z={-8.1} w={3} h={2.4} c="#ffe8b0" e={0.7} fr="#4a2a1a" />
    <Box p={[0, 0.2, -5.6]} s={[22, 0.4, 3]} c="#a88a62" /><Bench x={5} z={-6.4} w={3.2} /><Cyl p={[4, 1.2, -6.4]} rt={0.16} h={0.3} c="#e84a3a" /><Steam x={4} y={1.5} z={-6.4} frame={frame} n={3} /><Tree x={-12} z={-10} s={1.9} /><Tree x={13} z={-11} s={1.8} />
  </group>
);
// 9 ロープウェイの駅: ゴンドラ・ワイヤー・山の景色
const RopewayGondolaStation: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#b0b8a0" />{SKY("#d0e8f8")}<Cloud x={9} y={13} z={-28} s={2.2} frame={frame} />{farHills("#98b4c4", "#b0c8d4")}
    <Box p={[0, 5.4, -10]} s={[34, 0.08, 0.08]} c="#3a3a42" />{[-8, 3, 12].map((x, i) => <group key={x}><Box p={[x, 4.2, -10]} s={[0.08, 2.0, 0.08]} c="#3a3a42" /><Box p={[x, 3.0, -10]} s={[2.4, 1.8, 1.8]} c={["#e8584a", "#4a7ab8", "#f8d84a"][i]} /><Box p={[x, 3.2, -9.08]} s={[1.8, 0.9, 0.05]} c="#cfe6f6" /></group>)}
    <Box p={[-10, 3.4, -7]} s={[6, 6.8, 4]} c="#c8b8a0" /><Box p={[-10, 7.2, -7]} s={[7, 0.8, 5]} c="#7a4a3a" /><Box p={[-10, 2.0, -4.96]} s={[2, 3.2, 0.1]} c="#5a4a3a" /><Fence x1={-6} x2={14} z={-5} h={1.2} c="#8a6a4a" /><Lamp x={5} z={-4.6} glow={0.2} />
  </group>
);
// 10 ボウリング場: レーン・ピン・ボール返し・ネオン
const BowlingAlleyLanes: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#2a2a5a" floor="#6a4a32" trim="#1a1a3a" /><Ceil />
    {[-6, 0, 6].map((x, i) => <group key={x}><Box p={[x, 0.08, -9]} s={[3.6, 0.1, 10]} c="#d8a868" /><Box p={[x, 0.2, -11.4]} s={[3.8, 0.3, 0.6]} c="#2a2a32" />{[0, 1, 2, 3].map((k) => <Cone key={k} p={[x - 0.6 + k * 0.4, 0.7, -12]} r={0.14} h={0.7} c="#f8f4ec" />)}</group>)}
    <Box p={[0, 6.4, -8.4]} s={[20, 1.0, 0.1]} c="#4a8aff" e="#4a8aff" ei={0.9 + Math.sin(frame * 0.12) * 0.3} /><Box p={[0, 5.2, -8.4]} s={[14, 0.5, 0.1]} c="#ff4aa8" e="#ff4aa8" ei={0.8} />
    <Box p={[0, 0.9, -5.2]} s={[10, 1.2, 1.2]} c="#3a3a4a" />{[-3, 0, 3].map((x, i) => <Sph key={x} p={[x, 1.8, -5.2]} r={0.45} c={COL[(i * 2 + 1) % 7]} />)}<Pend x={-4} z={-4} c="#a8c8ff" /><Pend x={4} z={-4} c="#ffa8d8" />
  </group>
);
// 11 蓮の池の木道: 蓮の葉・木道・橋の欄干・朝もや
const LotusPondBoardwalk: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#a8c890" />{SKY("#e0f0f0")}<Cloud x={8} y={12} z={-28} s={2.2} frame={frame} />{farHills("#a8c4b8", "#c0d8cc")}
    <Box p={[0, 0.04, -12]} s={[60, 0.08, 14]} c="#5a9a9a" />{Array.from({ length: 16 }).map((_, k) => <group key={k}><Cyl p={[-12 + (k * 3.3) % 24, 0.12, -9 - (k % 4) * 2]} rt={0.8} h={0.06} c="#3a8a5a" />{k % 3 === 0 ? <Sph p={[-12 + (k * 3.3) % 24, 0.5, -9 - (k % 4) * 2]} r={0.25} c="#f8a8c8" /> : null}</group>)}
    <Box p={[0, 0.5, -6.4]} s={[30, 0.2, 2.2]} c="#a07a52" />{[-12, -6, 0, 6, 12].map((x) => <Cyl key={x} p={[x, 0.1, -6.4]} rt={0.12} h={1.0} c="#6a4a32" />)}<Fence x1={-14} x2={14} z={-7.4} h={1.0} c="#8a6a4a" /><Tree x={-12} z={-13} s={1.9} /><Tree x={12} z={-13} s={1.8} c="#e8a838" />
  </group>
);
// 12 カラオケの廊下: ネオン・小窓つきの扉・マイクの看板
const KaraokeCorridor: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#3a1a4a" floor="#2a1a3a" trim="#1a0a2a" /><Ceil />
    {[-9, -4.5, 0, 4.5, 9].map((x, i) => <group key={x}><Box p={[x, 2.6, -8.5]} s={[2.4, 5.0, 0.2]} c="#5a2a6a" /><Box p={[x, 3.4, -8.38]} s={[0.9, 1.0, 0.04]} c={COL[(i * 3) % 7]} e={COL[(i * 3) % 7]} ei={0.7 + Math.sin(frame * 0.1 + i) * 0.3} /><Sph p={[x + 0.8, 2.4, -8.3]} r={0.1} c="#f8d84a" /></group>)}
    <Box p={[0, 6.4, -8.4]} s={[10, 0.8, 0.1]} c="#ff4aa8" e="#ff4aa8" ei={1.0} /><Box p={[-8, 0.6, -5]} s={[1.4, 1.2, 1.4]} c="#6a3a7a" /><Cyl p={[8, 1.1, -5]} rt={0.5} rb={0.4} h={2.2} c="#7a5a8a" /><Pend x={-4} z={-4.4} c="#ff9ad8" /><Pend x={4} z={-4.4} c="#9ad8ff" />
  </group>
);
// 13 朝のパン屋のカウンター: パンの棚・トレー・看板
const BakeryMorningCounter: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#f8ecd8" floor="#c8a878" trim="#8a6a46" /><Ceil />
    <Box p={[0, 1.0, -6.2]} s={[16, 2.0, 1.6]} c="#e8d4b0" /><Box p={[0, 2.1, -6.2]} s={[16, 0.14, 1.8]} c="#a07a52" />
    {[-6, -3, 0, 3, 6].map((x, i) => <group key={x}><Box p={[x, 2.3, -6.2]} s={[2.0, 0.08, 1.2]} c="#c8c8d0" /><Sph p={[x - 0.4, 2.6, -6.2]} r={0.38} c="#d89a52" sc={[1.3, 0.8, 1]} /><Sph p={[x + 0.4, 2.6, -6.2]} r={0.34} c="#c8803a" sc={[1.3, 0.8, 1]} /></group>)}
    <Box p={[0, 5.4, -8.4]} s={[14, 3.4, 0.1]} c="#5a3a2a" /><Box p={[0, 5.6, -8.34]} s={[10, 1.2, 0.04]} c="#fff4d8" />{[-5, 0, 5].map((x) => <Cyl key={x} p={[x, 4.2, -8.2]} rt={0.5} h={0.12} c="#e8c890" />)}<Win x={9} y={4.6} z={-8.7} w={3.4} h={3.6} c="#fff8d8" e={0.9} fr="#8a6a46" /><Pend x={-3} z={-4.4} c="#fff0c8" /><Pend x={3} z={-4.4} c="#fff0c8" />
  </group>
);
// 14 岬の灯台の小道: 白い灯台・海・崖の草・柵
const LighthouseCliffPath: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#a8c890" />{SKY("#bfe0f8")}<Cloud x={-10} y={12} z={-28} s={2.4} frame={frame} />
    <Box p={[0, 0.03, -20]} s={[120, 0.1, 22]} c="#4a8ac8" />{Array.from({ length: 8 }).map((_, k) => <Box key={k} p={[-14 + k * 4, 0.1, -16 - (k % 3)]} s={[2, 0.05, 0.2]} c="#e8f4ff" op={0.8} />)}
    <Cyl p={[8, 5.0, -10]} rt={1.1} rb={1.6} h={10} c="#f8f4ec" /><Cyl p={[8, 3.0, -10]} rt={1.34} rb={1.4} h={1.0} c="#e8584a" /><Cyl p={[8, 6.6, -10]} rt={1.2} h={0.9} c="#e8584a" /><Sph p={[8, 10.4, -10]} r={1.1} c="#fff0b0" e="#fff0b0" ei={0.9} />
    <Box p={[-2, 0.04, -6]} s={[24, 0.06, 1.8]} c="#d8c8a0" rot={[0, 0.1, 0]} /><Fence x1={-14} x2={2} z={-8} h={1.2} c="#8a6a4a" /><Hedge x={-8} z={-10} w={4} h={1.0} /><FlowerBed x={-3} z={-4.4} w={3} seed={9} />
  </group>
);
// 15 アイスリンクの縁: 氷の面・フェンス・照明・ベンチ
const IceRinkSide: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#dce8f4" floor="#e8f4ff" trim="#7a8a9a" /><Ceil />
    <Box p={[0, 0.1, -9]} s={[26, 0.12, 6]} c="#cfe8f8" e="#cfe8f8" ei={0.2} />{[-8, -2, 4, 10].map((x, i) => <Box key={x} p={[x, 0.14, -9 + (i % 2) * 1.2]} s={[3.2, 0.03, 0.08]} c="#f8ffff" rot={[0, 0.3 * (i - 1.5), 0]} />)}
    <Box p={[0, 1.0, -6.0]} s={[26, 1.4, 0.2]} c="#f4f8fc" /><Box p={[0, 1.8, -6.0]} s={[26, 0.12, 0.3]} c="#4a7ab8" /><Bench x={-5} z={-5.0} w={3.4} /><Bench x={5} z={-5.0} w={3.4} />
    {[-9, 0, 9].map((x) => <Cyl key={x} p={[x, 6.4, -8]} rt={0.5} h={0.3} c="#fff8e0" e="#fff8e0" ei={1} />)}<Box p={[0, 4.6, -11.6]} s={[26, 2.4, 0.1]} c="#7aa8d8" /><Pend x={-6} z={-4} c="#e8f4ff" /><Pend x={6} z={-4} c="#e8f4ff" />
  </group>
);
// 16 神社の縁日の参道: 鳥居・屋台・提灯・石灯籠
const ShrineFestivalAlley: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#6a6a62" />{SKY("#1a1a3a")}<Stars n={10} frame={frame} y0={13} />
    {[-11, -5].map((x, i) => <group key={x}><Box p={[x, 1.2, -8]} s={[4.2, 2.4, 2]} c={COL[(i * 3 + 2) % 7]} /><Box p={[x, 3.6, -8]} s={[4.6, 0.3, 2.6]} c="#f8f4e8" rot={[0.15, 0, 0]} />{[0, 1, 2].map((k) => <Sph key={k} p={[x - 1.2 + k * 1.2, 3.2, -6.6]} r={0.12} c="#fff0b0" e="#fff0b0" ei={1.4} />)}<Steam x={x} y={2.8} z={-6.9} frame={frame} n={2} /></group>)}
    <Box p={[3, 5.6, -9]} s={[9, 0.5, 0.6]} c="#d83a2a" /><Box p={[3, 4.6, -9]} s={[7, 0.3, 0.4]} c="#d83a2a" />{[-0.6, 6.6].map((x) => <Cyl key={x} p={[x, 2.8, -9]} rt={0.35} h={5.6} c="#d83a2a" />)}
    <Cyl p={[10, 0.8, -6.4]} rt={0.5} rb={0.6} h={1.6} c="#a8a8b0" /><Box p={[10, 2.0, -6.4]} s={[1.6, 0.8, 1.6]} c="#a8a8b0" /><Box p={[10, 2.4, -6.4]} s={[0.8, 0.4, 0.8]} c="#ffd890" e="#ffd890" ei={0.9} />
    <Bunting x1={-14} x2={14} y={6.8} z={-5.8} sag={0.9} /><Lantern x={-2} y={5} z={-5.8} c="#ff5a4a" /><Lantern x={6} y={5} z={-5.8} c="#ff5a4a" />
  </group>
);
// 17 雪の駅前広場: 雪・イルミの木・時計塔・ベンチ
const SnowyStationSquare: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#f0f4f8" />{SKY("#b8c8e0")}<Cloud x={-9} y={12} z={-28} s={2.4} frame={frame} />
    <Box p={[0, 3.6, -13]} s={[16, 7.2, 3]} c="#c8a898" /><Box p={[0, 7.6, -13]} s={[17, 0.8, 3.6]} c="#8a5a4a" /><Box p={[0, 9.6, -13]} s={[3, 4.0, 3]} c="#b8988a" /><Cyl p={[0, 10.6, -11.4]} rt={0.9} h={0.12} c="#f8f4e8" rot={[1.57, 0, 0]} />{[-5, 5].map((x) => <Win key={x} x={x} y={3.6} z={-11.44} w={2.2} h={2.6} c="#ffe8b0" e={0.8} fr="#6a4a3a" />)}
    <Tree x={-8} z={-7} s={1.8} c="#4f8a5e" /><Tree x={8} z={-7} s={1.8} c="#4f8a5e" />{[-8, 8].map((x) => <group key={x}>{[0, 1, 2, 3, 4, 5].map((k) => <Sph key={k} p={[x + Math.sin(k * 2.1) * 0.9, 1.6 + k * 0.5, -7 + Math.cos(k * 2.1) * 0.8]} r={0.1} c={COL[k % 7]} e={COL[k % 7]} ei={1.4} />)}</group>)}
    {Array.from({ length: 24 }).map((_, k) => <Sph key={k} p={[-12 + (k * 3.7) % 24, 10 - ((frame * 0.05 + k * 1.3) % 10), -4 - (k % 4)]} r={0.1} c="#ffffff" />)}<Bench x={-3} z={-4.8} w={3} /><Lamp x={4} z={-5} glow={0.6} />
  </group>
);
// 18 朝焼けの浜の桟橋: 木の桟橋・朝日・波・ボート
const SunriseBeachPier: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Box p={[0, 0.02, -16]} s={[120, 0.1, 30]} c="#7ab0d8" />{SKY("#f8c0a8")}<Sph p={[0, 2.6, -30]} r={4} c="#fff0b0" e="#ffd890" ei={1.4} /><Cloud x={-10} y={11} z={-28} s={2.4} frame={frame} /><Cloud x={10} y={9} z={-28} s={2} frame={frame} />
    <Box p={[0, 0.16, -22]} s={[3, 0.04, 20]} c="#ffe8b0" op={0.7} />
    <Box p={[0, 0.5, -9]} s={[3.4, 0.2, 18]} c="#a07a52" />{[0, 1, 2, 3, 4, 5].map((k) => <group key={k}><Cyl p={[-1.6, 0.0, -2 - k * 2.8]} rt={0.14} h={1.6} c="#6a4a32" /><Cyl p={[1.6, 0.0, -2 - k * 2.8]} rt={0.14} h={1.6} c="#6a4a32" /></group>)}
    <Box p={[8, 0.3, -12]} s={[3.4, 0.5, 1.2]} c="#e8e0d0" /><Box p={[8, 1.0, -12]} s={[0.08, 1.6, 0.08]} c="#6a4a32" /><Cone p={[8.6, 1.2, -12]} r={0.7} h={1.2} c="#f8f4ec" /><Lamp x={-3} z={-5} glow={0.4} />
  </group>
);

export const P25_PLACES = ["izakaya_counter_night", "train_platform_evening", "reading_loft_attic", "planetarium_dome_lobby", "rooftop_beer_garden", "sento_lobby_lockers", "sushi_conveyor_bar", "mountain_hut_porch", "ropeway_gondola_station", "bowling_alley_lanes", "lotus_pond_boardwalk", "karaoke_corridor", "bakery_morning_counter", "lighthouse_cliff_path", "ice_rink_side", "shrine_festival_alley", "snowy_station_square", "sunrise_beach_pier"] as const;
export type P25Place = (typeof P25_PLACES)[number];

type Look = { bg: string; fog: string; amb: number; ambColor: string; dir: number; dirColor: string; dirPos: V3 };
const NIGHT = (bg: string, amb = 0.95): Look => ({ bg, fog: bg, amb, ambColor: "#b0b8ff", dir: 1.1, dirColor: "#dfe4ff", dirPos: [0, 8, 12] });
const INDOOR = (bg: string, ambColor: string, dirColor: string): Look => ({ bg, fog: bg, amb: 1.0, ambColor, dir: 1.0, dirColor, dirPos: [0, 7, 11] });
const DAY = (bg: string, fog: string): Look => ({ bg, fog, amb: 1.0, ambColor: "#ffffff", dir: 1.4, dirColor: "#fff6e0", dirPos: [-6, 12, 10] });
const DUSK = (bg: string): Look => ({ bg, fog: bg, amb: 1.0, ambColor: "#ffd8c0", dir: 1.2, dirColor: "#ffc890", dirPos: [-8, 6, 10] });
export const P25_LOOK: Record<P25Place, Look> = {
  izakaya_counter_night: INDOOR("#5a3a2a", "#ffd8b8", "#ffe0c0"),
  train_platform_evening: DUSK("#f8c8a0"),
  reading_loft_attic: INDOOR("#e8dcc4", "#fff2dc", "#fff4e0"),
  planetarium_dome_lobby: NIGHT("#1a1a3a", 1.05),
  rooftop_beer_garden: NIGHT("#2a3058", 1.0),
  sento_lobby_lockers: INDOOR("#e8f0f4", "#f4f8fc", "#ffffff"),
  sushi_conveyor_bar: INDOOR("#f2e8d8", "#fff4e0", "#fff8ec"),
  mountain_hut_porch: DAY("#cfe6f8", "#e4f2fc"),
  ropeway_gondola_station: DAY("#d0e8f8", "#e8f4fc"),
  bowling_alley_lanes: NIGHT("#2a2a5a", 1.05),
  lotus_pond_boardwalk: INDOOR("#d8ecd8", "#f0fff0", "#fffff0"),
  karaoke_corridor: NIGHT("#3a1a4a", 1.05),
  bakery_morning_counter: INDOOR("#f8ecd8", "#fff4e0", "#fff8e8"),
  lighthouse_cliff_path: DAY("#bfe0f8", "#e0f0fc"),
  ice_rink_side: INDOOR("#dce8f4", "#f0f8ff", "#ffffff"),
  shrine_festival_alley: NIGHT("#1a1a3a", 1.0),
  snowy_station_square: DAY("#b8c8e0", "#dce6f2"),
  sunrise_beach_pier: DUSK("#f8c0a8"),
};
export const Backdrop25: React.FC<{ place: P25Place; frame: number }> = ({ place, frame }) => {
  switch (place) {
    case "izakaya_counter_night": return <IzakayaCounterNight frame={frame} />;
    case "train_platform_evening": return <TrainPlatformEvening frame={frame} />;
    case "reading_loft_attic": return <ReadingLoftAttic frame={frame} />;
    case "planetarium_dome_lobby": return <PlanetariumDomeLobby frame={frame} />;
    case "rooftop_beer_garden": return <RooftopBeerGarden frame={frame} />;
    case "sento_lobby_lockers": return <SentoLobbyLockers frame={frame} />;
    case "sushi_conveyor_bar": return <SushiConveyorBar frame={frame} />;
    case "mountain_hut_porch": return <MountainHutPorch frame={frame} />;
    case "ropeway_gondola_station": return <RopewayGondolaStation frame={frame} />;
    case "bowling_alley_lanes": return <BowlingAlleyLanes frame={frame} />;
    case "lotus_pond_boardwalk": return <LotusPondBoardwalk frame={frame} />;
    case "karaoke_corridor": return <KaraokeCorridor frame={frame} />;
    case "bakery_morning_counter": return <BakeryMorningCounter frame={frame} />;
    case "lighthouse_cliff_path": return <LighthouseCliffPath frame={frame} />;
    case "ice_rink_side": return <IceRinkSide frame={frame} />;
    case "shrine_festival_alley": return <ShrineFestivalAlley frame={frame} />;
    case "snowy_station_square": return <SnowyStationSquare frame={frame} />;
    case "sunrise_beach_pier": return <SunriseBeachPier frame={frame} />;
  }
};
