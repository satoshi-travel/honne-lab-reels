// 20261227_001「最初そっけない人が、だんだん優しくなると?」用の場所セット(18か所・すべて新しい場所)。
import React from "react";
import { Box, Cyl, Sph, Cone, Ground, Tree, Lamp, Cloud, Bench, Hedge, FlowerBed, Fence, Bunting, farHills } from "./Places2";
import { Stars, Lantern, Skyline, Moon } from "./Places3";
import { Room, Win, Pend, Ceil, Steam } from "./Places7";

type V3 = [number, number, number];
const COL = ["#e8584a", "#4a7ab8", "#f8d84a", "#f8a8c8", "#5aa86a", "#e8e0d0", "#b58be8"];

// 1 朝の給湯室: 流し台・電気ポット・マグカップの棚・窓の朝日
const OfficePantryMorning: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#f2f0ea" floor="#c8c4b8" trim="#8a8678" /><Ceil />
    <Box p={[-4, 1.0, -8.2]} s={[10, 2.0, 1.4]} c="#e4e0d4" /><Box p={[-4, 2.05, -8.2]} s={[10, 0.12, 1.5]} c="#9a9aa2" /><Cyl p={[-6.5, 2.5, -8.2]} rt={0.5} h={0.9} c="#d8d8de" /><Steam x={-6.5} y={3.1} z={-8.2} frame={frame} n={3} />
    <Box p={[-4, 5.2, -8.4]} s={[10, 0.12, 0.8]} c="#a89a82" />{[0, 1, 2, 3, 4, 5].map((k) => <Cyl key={k} p={[-8 + k * 1.4, 5.55, -8.3]} rt={0.28} h={0.6} c={COL[k % 7]} />)}
    <Win x={8} y={4.2} z={-8.7} w={4} h={3.4} c="#fff2c8" e={0.9} fr="#7a6a58" /><Box p={[7, 1.0, -5.6]} s={[2.4, 2.0, 1.6]} c="#d8d4c8" /><Box p={[7, 2.15, -5.6]} s={[1.8, 0.3, 1.2]} c="#f4f0e4" /><Pend x={0} z={-5} c="#fffbe8" />
  </group>
);
// 2 エレベーターホール: 並ぶ扉・階数表示・観葉植物・ガラスの壁
const ElevatorHallLobby: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#e8e6e2" floor="#b8b4ac" trim="#6a6860" /><Ceil />
    {[-6, -2, 2, 6].map((x, i) => <group key={x}><Box p={[x, 2.6, -8.5]} s={[3.2, 5.2, 0.2]} c="#b8bcc4" /><Box p={[x, 2.6, -8.35]} s={[0.06, 5.0, 0.1]} c="#7a7e86" /><Box p={[x, 5.8, -8.4]} s={[1.0, 0.5, 0.1]} c="#1a1a22" e={i === 1 ? "#ff7a3a" : "#3a3a44"} ei={0.8 + Math.sin(frame * 0.12) * 0.3} /></group>)}
    <Cyl p={[-10, 0.7, -6.5]} rt={0.7} rb={0.55} h={1.4} c="#e8e0d0" /><Sph p={[-10, 2.0, -6.5]} r={0.9} c="#4f9a4e" /><Cyl p={[10, 0.7, -6.5]} rt={0.7} rb={0.55} h={1.4} c="#e8e0d0" /><Sph p={[10, 2.0, -6.5]} r={0.9} c="#5aa86a" /><Bench x={0} z={-5.2} w={3.4} /><Pend x={-4} z={-5} c="#ffffff" /><Pend x={4} z={-5} c="#ffffff" />
  </group>
);
// 3 階段の踊り場: 窓の光・手すり・掲示板・段差
const StairwellWindowLight: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#f0ece4" floor="#a8a49a" trim="#7a766c" />
    <Win x={-5} y={4.6} z={-8.7} w={4.4} h={4.8} c="#fff0c0" e={1.0} fr="#7a766c" /><Box p={[-5, 4.6, -8.2]} s={[0.1, 4.8, 0.05]} c="#7a766c" />{[0, 1, 2, 3].map((k) => <Box key={k} p={[5 + k * 1.3, 0.3 + k * 0.6, -7]} s={[1.3, 0.6 + k * 1.2, 2.4]} c="#c8c4b8" />)}
    <Box p={[5.6, 3.4, -8.4]} s={[3.2, 2.0, 0.1]} c="#8a6a4a" />{[0, 1, 2].map((k) => <Box key={k} p={[4.6 + k * 1.0, 3.5, -8.3]} s={[0.7, 0.9, 0.03]} c={COL[(k * 2) % 7]} />)}<Box p={[0, 1.0, -5.2]} s={[10, 0.1, 0.1]} c="#6a6a72" />{[-4, -2, 0, 2, 4].map((x) => <Cyl key={x} p={[x, 0.5, -5.2]} rt={0.05} h={1.0} c="#6a6a72" />)}<Pend x={2} z={-4.6} c="#fff8e0" />
  </group>
);
// 4 誰もいない階段教室: 段になった長机・黒板・窓・教壇
const LectureHallEmpty: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#eae4d4" floor="#8a7a62" trim="#5a4a38" /><Ceil />
    <Box p={[0, 3.6, -8.5]} s={[12, 3.6, 0.2]} c="#2a4a3a" /><Box p={[0, 1.6, -8.3]} s={[12, 0.15, 0.4]} c="#a07a52" />{[0, 1, 2].map((k) => <Box key={k} p={[0, 0.3 + k * 0.5, -5.4 - k * 1.1 + 2.2]} s={[16, 0.5, 1.2]} c={["#a88a68", "#9a7c5a", "#8a6c4c"][k]} />)}
    <Box p={[0, 1.2, -6.6]} s={[3.4, 1.2, 1.2]} c="#7a5a3a" />{[-9, 9].map((x) => <Win key={x} x={x} y={4.4} z={-8.7} w={2.6} h={3.2} c="#d8ecf8" e={0.7} fr="#5a4a38" />)}<Pend x={-5} z={-4.6} c="#fff6e0" /><Pend x={5} z={-4.6} c="#fff6e0" />
  </group>
);
// 5 防音ブースの実験室: 防音パネル・ヘッドホン・机・ガラス窓
const SoundBoothLab: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#4a5260" floor="#2a2e38" trim="#1a1e28" />
    {Array.from({ length: 10 }).map((_, k) => <Box key={k} p={[-10 + k * 2.2, 4.2, -8.5]} s={[1.8, 4.2, 0.2]} c={k % 2 ? "#5a6270" : "#3a4250"} />)}
    <Box p={[0, 1.0, -6]} s={[6, 0.15, 2]} c="#8a8a92" /><Box p={[-2.6, 0.5, -6]} s={[0.15, 1.0, 1.6]} c="#6a6a72" /><Box p={[2.6, 0.5, -6]} s={[0.15, 1.0, 1.6]} c="#6a6a72" />
    <Cyl p={[-0.6, 1.4, -6]} rt={0.5} rb={0.5} h={0.12} c="#1a1a22" rot={[0, 0, 1.57]} /><Cyl p={[0.6, 1.4, -6]} rt={0.5} rb={0.5} h={0.12} c="#1a1a22" rot={[0, 0, 1.57]} /><Box p={[0, 1.95, -6]} s={[1.6, 0.1, 0.12]} c="#1a1a22" />
    <Box p={[8, 3.6, -8.2]} s={[4, 2.8, 0.1]} c="#cfe4ee" op={0.4} /><Sph p={[8, 6.4, -8]} r={0.3} c="#e8584a" e="#e8584a" ei={1.2 + Math.sin(frame * 0.2)} /><Pend x={-4} z={-4.6} c="#c8d8ff" />
  </group>
);
// 6 四つ辻の道しるべ: 四方向の看板・草むら・遠くの丘
const FourWaySignpost: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#c8d8a8" /><Box p={[0, 6, -34]} s={[120, 44, 0.5]} c="#c4e4f8" /><Cloud x={-8} y={12} z={-28} s={2.2} frame={frame} />{farHills("#a8c8a8", "#b8d8b8")}
    <Box p={[0, 0.03, -7]} s={[40, 0.06, 2.2]} c="#d8c4a0" /><Box p={[0, 0.03, -12]} s={[2.2, 0.06, 12]} c="#d8c4a0" />
    <Cyl p={[0, 2.6, -7]} rt={0.14} h={5.2} c="#7a5a3a" />{[0, 1, 2, 3].map((k) => <Box key={k} p={[(k % 2 ? 1.0 : -1.0), 4.6 - k * 0.7, -7]} s={[2.0, 0.5, 0.08]} c={["#e8584a", "#4a7ab8", "#f8d84a", "#5aa86a"][k]} />)}
    <Tree x={-9} z={-9} s={1.5} /><Tree x={10} z={-10} s={1.7} c="#e8a838" /><Hedge x={-6} z={-4.4} w={3} h={0.8} /><FlowerBed x={6} z={-4.6} w={3} seed={4} />
  </group>
);
// 7 朝焼けの丘の道: 登り道・朝日・遠い街・草花
const SunriseHillPath: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#b8c890" /><Box p={[0, 6, -34]} s={[120, 44, 0.5]} c="#ffd0a0" /><Sph p={[2, 4.2, -30]} r={3} c="#fff0b0" e="#ffe8a0" ei={1.4} /><Cloud x={-10} y={10} z={-28} s={2.2} frame={frame} c="#ffe0c8" /><Skyline z={-24} n={14} seed={11} c="#8a6a7a" lit={0.3} h0={1.0} />
    <Box p={[0, 0.5, -9]} s={[30, 1.0, 5]} c="#a8b87a" /><Box p={[-2, 0.06, -6]} s={[2.0, 0.1, 7]} c="#d8c4a0" rot={[0, 0.25, 0]} />{[-9, -6, 6, 9, 12].map((x, i) => <FlowerBed key={x} x={x} z={-5.5 - (i % 2)} w={2.2} seed={i + 2} />)}<Tree x={-12} z={-10} s={1.6} c="#e89838" /><Lamp x={7} z={-7} glow={0.3} />
  </group>
);
// 8 苔むす寺の縁側: 木の縁側・座布団・苔の庭・灯籠
const MossTempleVeranda: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#7aa868" /><Box p={[0, 6, -34]} s={[120, 44, 0.5]} c="#d8ece0" /><Cloud x={8} y={12} z={-28} s={2} frame={frame} />
    <Box p={[0, 0.9, -5.4]} s={[18, 0.2, 3]} c="#a07a52" />{[-8, -4, 0, 4, 8].map((x) => <Cyl key={x} p={[x, 0.4, -4.2]} rt={0.14} h={0.8} c="#6a4a2a" />)}<Box p={[0, 3.6, -8]} s={[18, 0.4, 3]} c="#5a4a38" /><Box p={[0, 1.7, -8.4]} s={[18, 3.4, 0.2]} c="#f4ecd8" />
    {[-3, 3].map((x, i) => <Box key={x} p={[x, 1.08, -5.4]} s={[1.2, 0.16, 1.2]} c={["#c8584a", "#4a7a6a"][i]} />)}<Box p={[-1, 1.25, -5.4]} s={[0.6, 0.2, 0.6]} c="#e8e0d0" /><Cyl p={[9, 1.0, -9]} rt={0.5} rb={0.7} h={2.0} c="#9a9aa2" /><Cone p={[9, 2.4, -9]} r={0.9} h={0.8} c="#7a7a82" /><Tree x={-11} z={-9} s={1.7} c="#4f9a4e" /><Hedge x={-6} z={-11} w={4} h={1.2} />
  </group>
);
// 9 雨の傘屋の路地: 軒先の傘・濡れた石畳・提灯・細い路地
const UmbrellaShopAlley: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#6a6e78" /><Box p={[0, 6, -34]} s={[120, 44, 0.5]} c="#8a94a4" />
    <Box p={[-8, 4.0, -8.5]} s={[8, 8, 0.6]} c="#7a6a5a" /><Box p={[8, 4.0, -8.5]} s={[8, 8, 0.6]} c="#6a6a7a" />{[0, 1, 2, 3, 4, 5].map((k) => <group key={k}><Cyl p={[-10 + k * 1.2, 4.6, -8]} rt={0.7} rb={0.05} h={0.5} c={COL[k % 7]} /><Cyl p={[-10 + k * 1.2, 3.8, -8]} rt={0.03} h={1.2} c="#5a4a3a" /></group>)}
    <Box p={[0, 0.03, -6]} s={[24, 0.04, 6]} c="#5a5e68" op={0.95} />{Array.from({ length: 24 }).map((_, k) => <Box key={k} p={[-11 + (k % 8) * 3, 6 - ((frame * 0.5 + k * 3.7) % 6), -5 - (k % 3) * 1.4]} s={[0.04, 0.5, 0.04]} c="#dfe8f8" op={0.7} />)}
    <Lantern x={-4} y={4.2} z={-6} c="#ff9a3a" /><Lantern x={4} y={4.2} z={-6} c="#ff9a3a" /><Box p={[0, 3.2, -9.5]} s={[3, 0.8, 0.1]} c="#3a2a2a" />
  </group>
);
// 10 時計台の広場: 大時計・石畳・噴水・ベンチ
const ClockTowerSquare: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#d8d0c0" /><Box p={[0, 6, -34]} s={[120, 44, 0.5]} c="#c8e4f6" /><Cloud x={10} y={13} z={-28} s={2} frame={frame} />
    <Box p={[0, 4.6, -10]} s={[3.4, 9.2, 3.4]} c="#d8c4a8" /><Box p={[0, 10, -10]} s={[4, 1.4, 4]} c="#8a3a2a" /><Cone p={[0, 11.4, -10]} r={2.4} h={2} c="#6a2a1a" /><Cyl p={[0, 7.2, -8.2]} rt={1.1} h={0.2} c="#f8f4e8" rot={[1.57, 0, 0]} /><Box p={[0, 7.2, -8.05]} s={[0.1, 0.9, 0.05]} c="#2a2a2a" rot={[0, 0, frame * 0.002]} /><Box p={[0.3, 7.2, -8.05]} s={[0.6, 0.1, 0.05]} c="#2a2a2a" />
    <Cyl p={[7, 0.5, -6]} rt={1.6} h={1.0} c="#b8b8c0" /><Cyl p={[7, 1.5, -6]} rt={0.2} h={1.6} c="#b8b8c0" /><Box p={[7, 2.0, -6]} s={[0.1, 0.6, 0.1]} c="#a8d8f0" op={0.7} /><Bench x={-6} z={-5.4} w={2.8} /><Tree x={-12} z={-8} s={1.6} /><Lamp x={11} z={-5} glow={0.2} />
  </group>
);
// 11 玄関の靴棚: 並ぶ靴・傘立て・コート掛け・ドア窓
const GenkanShoeRack: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#f4eee2" floor="#b8a88e" trim="#7a6a54" /><Ceil />
    <Box p={[-5, 1.4, -8.3]} s={[6, 2.8, 0.9]} c="#a08460" />{[0, 1, 2].map((k) => <group key={k}>{[0, 1, 2].map((m) => <Box key={m} p={[-6.8 + m * 1.7, 0.6 + k * 0.9, -8.1]} s={[1.0, 0.3, 0.5]} c={COL[(k * 3 + m) % 7]} />)}</group>)}
    <Box p={[3, 5.0, -8.5]} s={[5, 0.2, 0.4]} c="#7a5a3a" />{[0, 1, 2, 3].map((k) => <Sph key={k} p={[1.4 + k * 1.1, 4.7, -8.3]} r={0.14} c="#4a3a2a" />)}<Box p={[2.4, 3.2, -8.55]} s={[1.8, 3, 0.1]} c="#5a7a8a" /><Cyl p={[8, 0.6, -7]} rt={0.55} rb={0.45} h={1.2} c="#6a6a72" />{[0, 1].map((k) => <Cyl key={k} p={[7.8 + k * 0.4, 1.6, -7]} rt={0.04} h={1.8} c={["#4a7ab8", "#e8584a"][k]} />)}<Win x={9.6} y={4} z={-8.7} w={1.6} h={3} c="#d8ecf8" e={0.7} fr="#7a6a54" /><Pend x={0} z={-4.6} c="#ffe8c0" />
  </group>
);
// 12 窓辺の勉強机: 机・スタンド・本の山・窓の夕空
const StudyDeskWindow: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#eee6dc" floor="#a8947c" trim="#6a5a46" />
    <Win x={4} y={4.6} z={-8.7} w={6} h={4} c="#f8c8a0" e={0.8} fr="#6a5a46" />
    <Box p={[-2, 1.7, -6.4]} s={[9, 0.2, 2.6]} c="#a07a52" />{[-6, 2].map((x) => <Box key={x} p={[x, 0.8, -6.4]} s={[0.3, 1.6, 2.2]} c="#8a6a46" />)}
    {[0, 1, 2, 3].map((k) => <Box key={k} p={[-5.2, 1.95 + k * 0.28, -6.4]} s={[1.6 - k * 0.1, 0.26, 1.1]} c={COL[(k + 2) % 7]} />)}<Cyl p={[0.4, 2.0, -6.8]} rt={0.4} h={0.1} c="#3a3a42" /><Cyl p={[0.4, 2.9, -6.8]} rt={0.05} h={1.8} c="#3a3a42" /><Cone p={[0.9, 3.8, -6.8]} r={0.6} h={0.5} c="#e8584a" /><Box p={[-1.8, 1.85, -6.2]} s={[2, 0.06, 1.4]} c="#f4f0e4" /><Box p={[-8, 4.4, -8.5]} s={[2.4, 3.2, 0.2]} c="#c8a878" />
  </group>
);
// 13 秋のいちょう並木: 黄色い木・落ち葉の道・ベンチ・街灯
const GinkgoAvenueAutumn: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#d8c890" /><Box p={[0, 6, -34]} s={[120, 44, 0.5]} c="#cfe6f4" /><Cloud x={-8} y={12} z={-28} s={2} frame={frame} />
    <Box p={[0, 0.03, -6]} s={[40, 0.06, 3]} c="#e8d098" />{[-13, -8, 8, 13].map((x, i) => <Tree key={x} x={x} z={-8.5} s={1.9} c={["#f8c828", "#e8a818"][i % 2]} />)}{Array.from({ length: 14 }).map((_, k) => <Box key={k} p={[-12 + k * 1.8, 6.4 - ((frame * 0.03 + k * 1.3) % 6.2), -6.5 + (k % 3) * 0.7]} s={[0.3, 0.04, 0.3]} c={["#f8c828", "#f0a020"][k % 2]} rot={[0.4, k, 0]} />)}
    <Bench x={-3} z={-4.8} w={2.8} /><Lamp x={5} z={-4.6} glow={0.2} /><Bench x={7} z={-5.2} w={2.4} />
  </group>
);
// 14 夜のコインランドリー: 並ぶ洗濯機・ベンチ・蛍光灯・窓の夜
const LaundromatNight: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#eef0f2" floor="#b8bcc0" trim="#7a7e84" /><Ceil />
    {[-8, -5, -2, 1, 4].map((x, i) => <group key={x}><Box p={[x, 1.7, -8.1]} s={[2.4, 3.4, 1.8]} c="#f4f4f6" /><Cyl p={[x, 1.9, -7.15]} rt={0.8} h={0.14} c="#6a7a8a" rot={[1.57, 0, 0]} /><Cyl p={[x, 1.9, -7.05]} rt={0.62} h={0.08} c={["#a8d0f0", "#f0d8a8", "#d0e8d0"][i % 3]} rot={[1.57, 0, 0]} e="#ffffff" ei={0.3 + 0.3 * Math.sin(frame * 0.1 + i)} /></group>)}
    <Win x={8.5} y={4} z={-8.7} w={3.4} h={3.2} c="#1a2448" e={0.5} fr="#7a7e84" /><Bench x={6} z={-5.4} w={3.2} /><Box p={[-3, 0.5, -5.2]} s={[2.4, 1.0, 1.4]} c="#d8d8de" /><Sph p={[-3, 1.2, -5.2]} r={0.5} c="#f8a8c8" sc={[1.4, 0.7, 1]} /><Box p={[0, 6.6, -5]} s={[8, 0.12, 0.3]} c="#ffffff" e="#ffffff" ei={1.4} />
  </group>
);
// 15 駅の改札: 改札機・電光掲示・柱・行き交う案内
const TicketGateStation: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#e4e6ea" floor="#a8aab0" trim="#6a6c72" /><Ceil />
    {[-6, -2, 2, 6].map((x) => <group key={x}><Box p={[x, 0.9, -6]} s={[0.9, 1.8, 2.2]} c="#8a8e98" /><Box p={[x, 1.9, -6]} s={[0.5, 0.2, 0.5]} c="#3a7aa8" e="#3a9ad8" ei={0.8} /></group>)}
    <Box p={[0, 6.2, -8.4]} s={[10, 1.0, 0.2]} c="#1a1a22" e="#ff9a3a" ei={0.7} />{[0, 1, 2, 3, 4].map((k) => <Box key={k} p={[-4 + k * 2, 6.2, -8.25]} s={[1.2, 0.2, 0.05]} c="#ffd890" />)}
    {[-10, 10].map((x) => <Box key={x} p={[x, 3.4, -7]} s={[1.4, 6.8, 1.4]} c="#c8cad0" />)}<Box p={[-10, 4.2, -6.2]} s={[1.0, 1.2, 0.05]} c="#f4f0e4" /><Pend x={-4} z={-4.6} c="#ffffff" /><Pend x={4} z={-4.6} c="#ffffff" />
  </group>
);
// 16 夕暮れの展望台: 手すり・望遠鏡・遠い街の灯・夕焼け
const ObservationDeckDusk: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#8a8a98" /><Box p={[0, 6, -34]} s={[120, 44, 0.5]} c="#f08a6a" /><Cloud x={-8} y={11} z={-28} s={2.4} frame={frame} c="#ffc0a0" /><Cloud x={9} y={13} z={-28} s={1.8} frame={frame} c="#ffd0b0" /><Skyline z={-24} n={22} seed={13} c="#5a4a6a" lit={0.9} h0={1.4} />
    <Fence x1={-14} x2={14} z={-8} h={1.3} c="#d8d8de" />{[-4, 5].map((x) => <group key={x}><Cyl p={[x, 1.0, -6.4]} rt={0.12} h={2.0} c="#5a5a62" /><Cyl p={[x + 0.2, 2.2, -6.4]} rt={0.28} h={1.1} c="#2a3a5a" rot={[0, 0, 0.9]} /></group>)}<Bench x={0} z={-5} w={3} /><Lamp x={-9} z={-5.6} glow={0.6} /><Lamp x={9} z={-5.6} glow={0.6} />
  </group>
);
// 17 港の桟橋の夕べ: 木の桟橋・係留ロープ・船・夕空の海
const HarborPierEvening: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#5a7a9a" /><Box p={[0, 6, -34]} s={[120, 44, 0.5]} c="#f4a888" /><Cloud x={6} y={11} z={-28} s={2.2} frame={frame} c="#ffd0b8" /><Box p={[0, 0.06, -18]} s={[80, 0.1, 22]} c="#4a6a9a" op={0.95} />{[0, 1, 2, 3].map((k) => <Box key={k} p={[-6 + k * 4 + Math.sin(frame * 0.05 + k) * 0.4, 0.14, -14 - (k % 2) * 3]} s={[1.6, 0.03, 0.1]} c="#ffe0c8" op={0.8} />)}
    <Box p={[0, 0.5, -6.4]} s={[22, 0.3, 3.4]} c="#8a6a4a" />{[-9, -4.5, 0, 4.5, 9].map((x) => <Cyl key={x} p={[x, 0.9, -5]} rt={0.14} h={1.1} c="#5a4a3a" />)}<Box p={[7, 0.8, -12]} s={[4, 0.8, 1.4]} c="#f4f0e4" /><Box p={[7, 2.0, -12]} s={[0.1, 2.6, 0.1]} c="#7a7a82" /><Box p={[7.8, 2.0, -12]} s={[1.6, 2.2, 0.04]} c="#f8f4ec" /><Lamp x={-6} z={-5} glow={0.5} /><Bench x={2} z={-5.2} w={2.6} />
  </group>
);
// 18 雪の夜の街灯: 降る雪・街灯・イルミネーションの木・白い道
const SnowyStreetLights: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#e8eef4" /><Box p={[0, 7, -32]} s={[120, 44, 0.5]} c="#1a2244" /><Stars n={14} frame={frame} y0={13} /><Moon x={-12} y={13} /><Skyline z={-22} n={14} seed={8} c="#2a3258" lit={1.0} h0={1.2} />
    {Array.from({ length: 36 }).map((_, k) => <Sph key={k} p={[-14 + (k % 12) * 2.5 + Math.sin(frame * 0.04 + k) * 0.4, 8 - ((frame * 0.06 + k * 1.7) % 8), -4 - (k % 4) * 1.6]} r={0.07} c="#ffffff" e="#ffffff" ei={1.2} />)}
    {[-8, 0, 8].map((x) => <Lamp key={x} x={x} z={-5.6} glow={0.9} />)}<Tree x={-11} z={-8} s={1.7} c="#e8f0f0" />{[0, 1, 2, 3, 4, 5].map((k) => <Sph key={k} p={[-11 + (k % 3) * 0.7 - 0.7, 2.4 + k * 0.5, -7.6]} r={0.1} c={["#ff6a6a", "#ffe86a", "#6aaaff"][k % 3]} e={["#ff6a6a", "#ffe86a", "#6aaaff"][k % 3]} ei={1.6} />)}<Bench x={4} z={-4.4} w={2.6} /><Bunting x1={-14} x2={14} y={5.4} z={-8} sag={0.7} />
  </group>
);

export const P23_PLACES = ["office_pantry_morning", "elevator_hall_lobby", "stairwell_window_light", "lecture_hall_empty", "sound_booth_lab", "four_way_signpost", "sunrise_hill_path", "moss_temple_veranda", "umbrella_shop_alley", "clock_tower_square", "genkan_shoe_rack", "study_desk_window", "ginkgo_avenue_autumn", "laundromat_night", "ticket_gate_station", "observation_deck_dusk", "harbor_pier_evening", "snowy_street_lights"] as const;
export type P23Place = (typeof P23_PLACES)[number];

type Look = { bg: string; fog: string; amb: number; ambColor: string; dir: number; dirColor: string; dirPos: V3 };
const NIGHT = (bg: string, amb = 0.95): Look => ({ bg, fog: bg, amb, ambColor: "#b0b8ff", dir: 1.1, dirColor: "#dfe4ff", dirPos: [0, 8, 12] });
const INDOOR = (bg: string, ambColor: string, dirColor: string): Look => ({ bg, fog: bg, amb: 1.0, ambColor, dir: 1.0, dirColor, dirPos: [0, 7, 11] });
const DAY = (bg: string, fog: string): Look => ({ bg, fog, amb: 1.0, ambColor: "#ffffff", dir: 1.4, dirColor: "#fff6e0", dirPos: [-6, 12, 10] });
const DUSK = (bg: string): Look => ({ bg, fog: bg, amb: 1.0, ambColor: "#ffd8c0", dir: 1.2, dirColor: "#ffc890", dirPos: [-8, 6, 10] });
export const P23_LOOK: Record<P23Place, Look> = {
  office_pantry_morning: INDOOR("#f2f0ea", "#fffbf0", "#ffffff"),
  elevator_hall_lobby: INDOOR("#e8e6e2", "#f4f4f8", "#ffffff"),
  stairwell_window_light: INDOOR("#f0ece4", "#fff6e0", "#fff0c8"),
  lecture_hall_empty: INDOOR("#eae4d4", "#fff4e0", "#ffffff"),
  sound_booth_lab: INDOOR("#4a5260", "#c8d4ff", "#e8eeff"),
  four_way_signpost: DAY("#c4e4f8", "#e0f2fc"),
  sunrise_hill_path: DUSK("#ffd0a0"),
  moss_temple_veranda: DAY("#d8ece0", "#eaf6ee"),
  umbrella_shop_alley: { bg: "#8a94a4", fog: "#8a94a4", amb: 0.95, ambColor: "#d8e0f0", dir: 0.9, dirColor: "#dfe8ff", dirPos: [0, 8, 12] },
  clock_tower_square: DAY("#c8e4f6", "#e4f2fa"),
  genkan_shoe_rack: INDOOR("#f4eee2", "#fff4e4", "#ffffff"),
  study_desk_window: INDOOR("#eee6dc", "#ffe8d0", "#ffd8b0"),
  ginkgo_avenue_autumn: DAY("#cfe6f4", "#eaf4f8"),
  laundromat_night: INDOOR("#eef0f2", "#f4f8ff", "#ffffff"),
  ticket_gate_station: INDOOR("#e4e6ea", "#f4f6fa", "#ffffff"),
  observation_deck_dusk: DUSK("#f08a6a"),
  harbor_pier_evening: DUSK("#f4a888"),
  snowy_street_lights: NIGHT("#1a2244", 1.05),
};
export const Backdrop23: React.FC<{ place: P23Place; frame: number }> = ({ place, frame }) => {
  switch (place) {
    case "office_pantry_morning": return <OfficePantryMorning frame={frame} />;
    case "elevator_hall_lobby": return <ElevatorHallLobby frame={frame} />;
    case "stairwell_window_light": return <StairwellWindowLight frame={frame} />;
    case "lecture_hall_empty": return <LectureHallEmpty frame={frame} />;
    case "sound_booth_lab": return <SoundBoothLab frame={frame} />;
    case "four_way_signpost": return <FourWaySignpost frame={frame} />;
    case "sunrise_hill_path": return <SunriseHillPath frame={frame} />;
    case "moss_temple_veranda": return <MossTempleVeranda frame={frame} />;
    case "umbrella_shop_alley": return <UmbrellaShopAlley frame={frame} />;
    case "clock_tower_square": return <ClockTowerSquare frame={frame} />;
    case "genkan_shoe_rack": return <GenkanShoeRack frame={frame} />;
    case "study_desk_window": return <StudyDeskWindow frame={frame} />;
    case "ginkgo_avenue_autumn": return <GinkgoAvenueAutumn frame={frame} />;
    case "laundromat_night": return <LaundromatNight frame={frame} />;
    case "ticket_gate_station": return <TicketGateStation frame={frame} />;
    case "observation_deck_dusk": return <ObservationDeckDusk frame={frame} />;
    case "harbor_pier_evening": return <HarborPierEvening frame={frame} />;
    case "snowy_street_lights": return <SnowyStreetLights frame={frame} />;
  }
};
