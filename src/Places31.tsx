// 20270104_001「深い話は引かれる?初対面でも深い話のほうが楽しい研究」用の場所セット(18か所・すべて新しい場所)。
import React from "react";
import { Box, Cyl, Sph, Cone, Ground, Tree, Lamp, Cloud, Bench, Fence, farHills } from "./Places2";
import { Stars, Skyline } from "./Places3";
import { Room, Win, Pend, Ceil, Steam } from "./Places7";

type V3 = [number, number, number];
const COL = ["#e8584a", "#4a7ab8", "#f8d84a", "#f8a8c8", "#5aa86a", "#e8e0d0", "#b58be8"];
const SKY = (c: string) => <Box p={[0, 6, -34]} s={[120, 44, 0.5]} c={c} />;

// 1 ビストロの窓際の席: 窓の夜景・キャンドル・ワイン・ペンダント
const BistroWindowTable: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#5a3a32" floor="#3a2622" trim="#2a1a16" /><Ceil />
    <Win x={-6} y={4.2} z={-8.7} w={5} h={3.6} c="#1c2450" e={0.5} fr="#3a2a22" />{[-8, -6.6, -5.2, -3.8].map((x, i) => <Box key={x} p={[x, 3 + (i % 2), -8.6]} s={[0.5, 1.4 + (i % 3) * 0.5, 0.05]} c="#ffd890" e="#ffd890" ei={0.6} />)}
    <Cyl p={[0, 1.0, -5.4]} rt={1.6} h={0.14} c="#e8dcc8" /><Cyl p={[0, 0.5, -5.4]} rt={0.18} h={1.0} c="#5a4a3a" /><Cyl p={[0, 1.5, -5.4]} rt={0.14} h={0.7} c="#f8f4ec" /><Sph p={[0, 2.0, -5.4]} r={0.16} c="#ffb040" e="#ffb040" ei={1.4} />
    <Cyl p={[-0.9, 1.4, -5.2]} rt={0.16} h={0.5} c="#8a2a3a" /><Cyl p={[0.9, 1.4, -5.2]} rt={0.16} h={0.5} c="#8a2a3a" /><Pend x={6} z={-5} c="#ffd890" /><Box p={[8.5, 2.4, -8.5]} s={[2.4, 3.6, 0.3]} c="#7a4a3a" />
  </group>
);
// 2 雨の軒下: 雨・庇・傘立て・店の扉の灯り
const RainyEavesEntrance: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#3a4254" />{SKY("#4a5468")}<Cloud x={-8} y={12} z={-28} s={3} frame={frame} />
    <Box p={[0, 3, -8]} s={[16, 6, 1.0]} c="#6a6e7a" /><Box p={[0, 4.2, -6.2]} s={[16, 0.3, 3.2]} c="#3a3e4a" rot={[0.12, 0, 0]} /><Box p={[-2, 2.0, -7.4]} s={[2.8, 3.8, 0.1]} c="#ffd890" e="#ffd890" ei={0.7} />
    <Cyl p={[5, 0.8, -6.6]} rt={0.5} h={1.6} c="#8a8a92" />{[0, 1, 2].map((k) => <Cone key={k} p={[5 + (k - 1) * 0.3, 2.0, -6.6]} r={0.3} h={1.0} c={COL[(k * 2 + 1) % 7]} />)}
    {Array.from({ length: 30 }).map((_, k) => <Box key={k} p={[-12 + (k * 1.7) % 24, 10 - ((frame * 0.5 + k * 3.1) % 10), -3 - (k % 6) * 0.8]} s={[0.04, 0.5, 0.04]} c="#bcd4f0" />)}<Lamp x={9} z={-5} glow={0.6} />
  </group>
);
// 3 カフェの丸テーブルと質問カード: カード・カップ・観葉植物
const CardDeckCafeTable: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#f3e8d6" floor="#b8926a" trim="#7a5a3a" /><Ceil />
    <Cyl p={[0, 1.1, -5.4]} rt={2.2} h={0.16} c="#e8d6b8" /><Cyl p={[0, 0.55, -5.4]} rt={0.22} h={1.1} c="#6a4a32" />
    {[0, 1, 2, 3, 4].map((k) => <Box key={k} p={[-1.2 + k * 0.6, 1.24, -5.2 + (k % 2) * 0.3]} s={[0.5, 0.03, 0.7]} c={COL[(k * 2 + 3) % 7]} rot={[0, 0.25 * (k - 2), 0]} />)}
    <Cyl p={[1.6, 1.4, -5.8]} rt={0.24} h={0.4} c="#f8f4ec" /><Steam x={1.6} y={1.8} z={-5.8} frame={frame} /><Box p={[8.5, 0.8, -7]} s={[1.2, 1.6, 1.2]} c="#8a5a3a" /><Sph p={[8.5, 2.4, -7]} r={1.1} c="#4a9a5a" /><Win x={-8} y={4.6} z={-8.7} w={3.4} h={3.2} c="#fde8c0" />
  </group>
);
// 4 二人ずつ並ぶ教室の机: 机のペア・黒板・時計
const PairedDesksClassroom: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#dfe8dc" floor="#b8a888" trim="#7a6a4a" /><Ceil />
    <Box p={[0, 4.2, -8.6]} s={[12, 3.4, 0.15]} c="#2e5a4a" /><Box p={[0, 2.4, -8.4]} s={[12, 0.2, 0.3]} c="#8a6a4a" />{[-7, -2.3, 2.4, 7].map((x) => <group key={x}><Box p={[x, 1.1, -5]} s={[2.4, 0.16, 1.2]} c="#c8a070" /><Box p={[x - 0.9, 0.55, -5]} s={[0.12, 1.1, 1.0]} c="#7a5a3a" /><Box p={[x + 0.9, 0.55, -5]} s={[0.12, 1.1, 1.0]} c="#7a5a3a" /></group>)}
    <Cyl p={[9, 6.2, -8.4]} rt={0.9} h={0.12} c="#f8f4ec" rot={[1.57, 0, 0]} /><Box p={[9, 6.2, -8.3]} s={[0.06, 0.7, 0.04]} c="#2a2a32" rot={[0, 0, frame * 0.02]} />
  </group>
);
// 5 受付のクリップボード机: カウンター・ボード・観葉植物・案内札
const ReceptionClipboardDesk: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#eef2f6" floor="#c4c8d0" trim="#8a94a4" /><Ceil />
    <Box p={[0, 1.1, -6]} s={[11, 2.2, 1.6]} c="#8aa0b8" /><Box p={[0, 2.25, -6]} s={[11.4, 0.16, 1.9]} c="#e8e0d0" />{[-3, -0.5, 2].map((x, i) => <Box key={x} p={[x, 2.4, -5.8]} s={[0.9, 0.06, 1.2]} c={COL[(i * 3 + 1) % 7]} rot={[0, 0.2 * i, 0]} />)}
    <Box p={[-8, 3, -8.5]} s={[3, 1.4, 0.1]} c="#4a7ab8" /><Box p={[-8, 3, -8.4]} s={[2.4, 0.3, 0.05]} c="#f8f8f8" /><Box p={[8.6, 0.8, -6.8]} s={[1.2, 1.6, 1.2]} c="#6a6e7a" /><Sph p={[8.6, 2.2, -6.8]} r={1.0} c="#5aa86a" /><Pend x={-4} z={-3.6} c="#f4faff" /><Pend x={4} z={-3.6} c="#f4faff" />
  </group>
);
// 6 天気予報のテレビがあるラウンジ: テレビ・太陽と雲のマーク・ソファ
const WeatherTvLounge: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#cdd8e4" floor="#8a94a4" trim="#5a6a7a" /><Ceil />
    <Box p={[0, 3.6, -8.5]} s={[7, 4, 0.3]} c="#22283a" /><Box p={[0, 3.6, -8.3]} s={[6.4, 3.4, 0.05]} c="#8ac8f8" e="#8ac8f8" ei={0.6} /><Sph p={[-1.6, 4.2, -8.2]} r={0.7} c="#ffd040" e="#ffd040" ei={1.0} /><Sph p={[0.6, 3.8, -8.2]} r={0.6} c="#ffffff" /><Sph p={[1.3, 3.7, -8.2]} r={0.7} c="#ffffff" />
    <Box p={[-5, 0.8, -5.4]} s={[4.6, 1.0, 2]} c="#7a6aa8" /><Box p={[-5, 1.8, -6.2]} s={[4.6, 1.4, 0.5]} c="#6a5a98" /><Box p={[6, 0.5, -5]} s={[2.4, 1.0, 2.4]} c="#8a6a4a" /><Cyl p={[6, 1.3, -5]} rt={0.4} h={0.5} c="#f8f4ec" />
  </group>
);
// 7 ティッシュ箱のやわらかい部屋: ソファ・クッション・ティッシュ・ランプ
const SoftTissueLounge: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#f2d8e0" floor="#b88a98" trim="#8a5a6a" /><Ceil />
    <Box p={[0, 0.9, -7]} s={[9, 1.2, 2.4]} c="#f8f0f4" /><Box p={[0, 2.1, -7.9]} s={[9, 2.2, 0.6]} c="#ead8e2" />{[-3, 0, 3].map((x, i) => <Box key={x} p={[x, 1.9, -6.6]} s={[1.2, 1.2, 0.4]} c={COL[(i * 2 + 3) % 7]} rot={[0, 0.25, 0.15]} />)}
    <Box p={[5.4, 0.7, -4.4]} s={[1.8, 1.4, 1.4]} c="#8a6a5a" /><Box p={[5.4, 1.6, -4.4]} s={[1.0, 0.4, 0.6]} c="#ffffff" /><Box p={[5.4, 1.95, -4.4]} s={[0.5, 0.3, 0.05]} c="#ffffff" rot={[0, 0, 0.4]} />
    <Cyl p={[-7.5, 3, -7]} rt={0.08} h={6} c="#8a8a92" /><Cone p={[-7.5, 6.2, -7]} r={1.3} h={1.1} c="#ffd8b0" /><Box p={[8, 4, -8.6]} s={[3, 2.4, 0.1]} c="#f8f8f8" />
  </group>
);
// 8 パーティションで仕切られたブース: 衝立・椅子・ヘッドホン・ランプ
const PartitionBoothsHall: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#e8ecf2" floor="#a8b0bc" trim="#6a7a8a" /><Ceil />
    {[-6, 0, 6].map((x, i) => <group key={x}><Box p={[x - 2, 2.2, -6.6]} s={[0.2, 4.4, 2.6]} c="#8aa0c0" /><Box p={[x + 2, 2.2, -6.6]} s={[0.2, 4.4, 2.6]} c="#8aa0c0" /><Box p={[x, 1.1, -7.2]} s={[2.6, 0.14, 1.2]} c="#e8e0d0" /><Box p={[x, 2.0, -7.6]} s={[1.2, 1.0, 0.1]} c="#2a3a5a" /><Box p={[x, 2.0, -7.52]} s={[1.0, 0.8, 0.05]} c="#8ac8f8" e="#8ac8f8" ei={0.5} /><Box p={[x, 0.7, -5.6]} s={[0.9, 0.14, 0.9]} c={COL[(i * 2 + 1) % 7]} /></group>)}
    <Box p={[0, 6.6, -8.5]} s={[12, 0.6, 0.1]} c="#4a7ab8" /><Pend x={0} z={-4} c="#f4faff" />
  </group>
);
// 9 午後の庭のあずま屋: 屋根・柱・ベンチ・花壇
const GardenGazeboAfternoon: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#8ab46a" />{SKY("#bfe4fa")}<Cloud x={-10} y={12} z={-28} s={2.4} frame={frame} />{farHills("#8aa87a", "#a8c48a")}
    {[-3.4, 3.4].map((x) => [-7.4, -4.6].map((z) => <Cyl key={x + "_" + z} p={[x, 2.2, z]} rt={0.18} h={4.4} c="#f4ecdc" />))}<Cone p={[0, 5.2, -6]} r={5.2} h={2.0} c="#b04a3a" /><Box p={[0, 0.4, -6]} s={[7.4, 0.3, 3.6]} c="#c8b090" /><Bench x={0} z={-7.2} />
    {[-8, -6.4, 7, 8.6].map((x, i) => <Sph key={x} p={[x, 0.5, -4]} r={0.5} c={COL[(i * 2 + 3) % 7]} />)}<Tree x={-10} z={-8} s={1.8} /><Tree x={11} z={-9} s={1.6} />
  </group>
);
// 10 夕方の公園のシーソー: シーソー・砂場・ブランコ
const SeesawPlaygroundDusk: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#b8a070" />{SKY("#f8a878")}<Sph p={[-6, 6, -30]} r={3} c="#ffd890" e="#ffd890" ei={1.2} /><Cloud x={8} y={11} z={-28} s={2.4} frame={frame} />
    <Box p={[0, 1.6, -5.6]} s={[9, 0.3, 1.0]} c="#e8584a" rot={[0, 0, 0.12 * Math.sin(frame * 0.05)]} /><Box p={[0, 0.8, -5.6]} s={[0.4, 1.6, 0.8]} c="#5a4a3a" />
    {[-9, -6].map((x) => <group key={x}><Box p={[x, 2.4, -8]} s={[0.2, 4.8, 0.2]} c="#8a8a92" /><Box p={[x, 0.9, -8]} s={[1.2, 0.14, 0.8]} c="#4a7ab8" /></group>)}<Box p={[-7.5, 4.8, -8]} s={[4, 0.2, 0.2]} c="#8a8a92" /><Box p={[8, 0.3, -6]} s={[4, 0.5, 4]} c="#e8d8a8" /><Tree x={11} z={-11} s={1.8} /><Fence x1={-12} x2={12} z={-12} />
  </group>
);
// 11 夜の広場のメリーゴーランド: 回転する屋根・馬・電球
const CarouselPlazaNight: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#4a4a5a" />{SKY("#1a2048")}<Stars n={22} frame={frame} y0={11} />
    <Cyl p={[0, 0.3, -9]} rt={4.4} h={0.5} c="#8a4a5a" /><Cyl p={[0, 3.2, -9]} rt={0.3} h={6} c="#f4ecdc" /><Cone p={[0, 6.6, -9]} r={4.8} h={1.6} c="#e8584a" />
    {[0, 1, 2, 3, 4, 5].map((k) => { const a = k * 1.047 + frame * 0.02; return <group key={k}><Cyl p={[Math.cos(a) * 3, 1.8, -9 + Math.sin(a) * 1.4]} rt={0.05} h={2.6} c="#ffd890" /><Sph p={[Math.cos(a) * 3, 1.3, -9 + Math.sin(a) * 1.4]} r={0.5} c={COL[k % 7]} /></group>; })}
    {[-3, -1, 1, 3].map((x) => <Sph key={x} p={[x * 1.2, 5.8, -6.2]} r={0.14} c="#fff0b0" e="#fff0b0" ei={1.4} />)}<Lamp x={-9} z={-5} glow={0.8} /><Lamp x={9} z={-5} glow={0.8} />
  </group>
);
// 12 二つの扉がある廊下: 左右の扉・案内灯・カーペット
const TwoDoorsCorridor: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#e8dcd0" floor="#7a4a4a" trim="#5a3a32" /><Ceil />
    <Box p={[0, 0.16, -5]} s={[5, 0.06, 8]} c="#c88a8a" />{[-6, 6].map((x, i) => <group key={x}><Box p={[x, 2.6, -8.5]} s={[3, 5, 0.3]} c={i === 0 ? "#4a7ab8" : "#e8a84a"} /><Box p={[x, 2.6, -8.3]} s={[2.6, 4.6, 0.1]} c={i === 0 ? "#6a9ad8" : "#f8c868"} /><Sph p={[x + 1, 2.4, -8.2]} r={0.14} c="#f8f4ec" /><Box p={[x, 5.6, -8.4]} s={[1.6, 0.5, 0.1]} c="#f8f8f8" e="#f8f8f8" ei={0.4} /></group>)}
    <Pend x={-3} z={-4} c="#fff0d0" /><Pend x={3} z={-4} c="#fff0d0" /><Box p={[0, 3, -8.6]} s={[2, 3, 0.1]} c="#a8c8e0" />
  </group>
);
// 13 提灯の並ぶ夜の橋: 橋・欄干・提灯・水面
const LanternBridgeNight: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#2a3448" />{SKY("#161c40")}<Stars n={24} frame={frame} y0={11} /><Box p={[0, 0.06, -14]} s={[60, 0.06, 12]} c="#2a4a78" op={0.85} />
    <Box p={[0, 1.0, -6]} s={[24, 0.4, 3.4]} c="#8a6a4a" />{[-10, -6, -2, 2, 6, 10].map((x, i) => <group key={x}><Box p={[x, 1.8, -7.6]} s={[0.2, 1.4, 0.2]} c="#5a4030" /><Sph p={[x, 3.2, -7.6]} r={0.5} c={i % 2 ? "#e8584a" : "#ffb040"} e={i % 2 ? "#e8584a" : "#ffb040"} ei={1.2} /></group>)}
    <Box p={[0, 2.3, -7.6]} s={[24, 0.14, 0.14]} c="#5a4030" /><Skyline z={-24} n={12} seed={5} c="#2a3258" lit={0.6} h0={1.5} />
  </group>
);
// 14 夕方の路面電車の停留所: 屋根・時刻表・線路・電柱
const TramStopEvening: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#6a6e7a" />{SKY("#f0a890")}<Cloud x={-9} y={11} z={-28} s={2.6} frame={frame} />
    <Box p={[0, 0.1, -11]} s={[40, 0.08, 0.2]} c="#8a8a92" /><Box p={[0, 0.1, -12.2]} s={[40, 0.08, 0.2]} c="#8a8a92" />
    <Box p={[-2, 0.5, -6]} s={[8, 0.5, 3]} c="#b8bcc4" />{[-5.6, 1.6].map((x) => <Cyl key={x} p={[x, 2.4, -6.8]} rt={0.1} h={3.8} c="#4a5a6a" />)}<Box p={[-2, 4.4, -6]} s={[8.6, 0.24, 3.4]} c="#4a7ab8" /><Box p={[-2, 2.2, -7.5]} s={[3, 2.2, 0.08]} c="#f8f8f8" /><Box p={[-2, 3.0, -7.44]} s={[2.4, 0.2, 0.05]} c="#e8584a" />
    <Cyl p={[7, 4, -9]} rt={0.14} h={8} c="#5a5a62" /><Box p={[7, 7.8, -9]} s={[3, 0.1, 0.1]} c="#5a5a62" /><Bench x={-2} z={-5} />
  </group>
);
// 15 窓辺の書庫の棚: 高い棚・脚立・机のランプ
const ArchiveShelvesWindow: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#d8cdb8" floor="#8a6a4a" trim="#5a4030" /><Ceil />
    {[-8, -4, 0, 4].map((x) => <group key={x}><Box p={[x, 3.6, -8.2]} s={[3.2, 7.2, 0.9]} c="#6a4a32" />{[0, 1, 2, 3, 4].map((k) => <Box key={k} p={[x, 1.0 + k * 1.3, -7.7]} s={[2.8, 0.9, 0.3]} c={COL[(k + (x > 0 ? 3 : 0)) % 7]} />)}</group>)}
    <Win x={8.4} y={4.4} z={-8.7} w={2.6} h={4} c="#fff0c8" e={0.7} /><Box p={[-2, 2.0, -5.4]} s={[0.14, 4, 0.14]} c="#8a6a4a" rot={[0, 0, 0.25]} /><Box p={[-1.4, 2.0, -5.4]} s={[0.14, 4, 0.14]} c="#8a6a4a" rot={[0, 0, 0.25]} /><Box p={[5, 1.1, -5]} s={[3, 0.16, 1.4]} c="#c8a070" /><Cone p={[5.6, 2.0, -5]} r={0.5} h={0.5} c="#4a9a5a" />
  </group>
);
// 16 夕焼けの屋上庭園: プランター・フェンス・遠くの街
const RooftopGardenSunset: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#a8a8a0" />{SKY("#f49a70")}<Sph p={[5, 4, -30]} r={3.6} c="#ffd890" e="#ffd890" ei={1.2} /><Skyline z={-22} n={14} seed={7} c="#8a6a7a" lit={0.3} h0={2} />
    <Fence x1={-12} x2={12} z={-9} />{[-8, -4, 4, 8].map((x, i) => <group key={x}><Box p={[x, 0.5, -6.6]} s={[2.2, 1.0, 1.2]} c="#8a5a3a" /><Sph p={[x, 1.5, -6.6]} r={0.9} c={i % 2 ? "#5aa86a" : "#f8a8c8"} /></group>)}<Bench x={0} z={-5.4} /><Lamp x={-11} z={-5} glow={0.6} />
  </group>
);
// 17 星空の丘のベンチ: 丘・一本の木・星・遠い街の灯
const HillBenchStarry: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#2a3a3a" />{SKY("#0e1232")}<Stars n={34} frame={frame} y0={9} />
    <Box p={[0, 0.6, -8]} s={[30, 1.2, 8]} c="#33483e" rot={[0.06, 0, 0]} /><Tree x={7} z={-8} s={2.2} /><Bench x={-1} z={-5.6} /><Skyline z={-26} n={16} seed={2} c="#1e2650" lit={0.8} h0={0.8} /><Lamp x={-8} z={-5} glow={0.6} />
    {[-3, 0, 3].map((x) => <Sph key={x} p={[x * 3, 0.5 + Math.abs(Math.sin(frame * 0.07 + x)) * 0.6, -9]} r={0.08} c="#e8f8a0" e="#e8f8a0" ei={1.6} />)}
  </group>
);
// 18 光のトンネルの遊歩道: イルミネーションのアーチ・並木
const LightTunnelWalkNight: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#3a3e4a" />{SKY("#12163a")}<Stars n={18} frame={frame} y0={11} />
    {[0, 1, 2, 3, 4].map((k) => <group key={k}>{[-5, 5].map((x) => <Cyl key={x} p={[x, 2.4, -4 - k * 2.2]} rt={0.1} h={4.8} c="#8a8a92" />)}<Box p={[0, 5.0, -4 - k * 2.2]} s={[10.4, 0.14, 0.14]} c="#8a8a92" />{[-4, -2, 0, 2, 4].map((x, i) => <Sph key={x} p={[x, 4.8 + (i % 2) * 0.1, -4 - k * 2.2]} r={0.14} c={(k + i + Math.floor(frame / 12)) % 2 ? "#fff0b0" : "#ffb8d8"} e="#fff0b0" ei={1.3} />)}</group>)}
    <Tree x={-9} z={-9} s={1.6} /><Tree x={9} z={-9} s={1.6} />
  </group>
);

export const P31_PLACES = ["bistro_window_table", "rainy_eaves_entrance", "card_deck_cafe_table", "paired_desks_classroom", "reception_clipboard_desk", "weather_tv_lounge", "soft_tissue_lounge", "partition_booths_hall", "garden_gazebo_afternoon", "seesaw_playground_dusk", "carousel_plaza_night", "two_doors_corridor", "lantern_bridge_night", "tram_stop_evening", "archive_shelves_window", "rooftop_garden_sunset", "hill_bench_starry", "light_tunnel_walk_night"] as const;
export type P31Place = (typeof P31_PLACES)[number];

type Look = { bg: string; fog: string; amb: number; ambColor: string; dir: number; dirColor: string; dirPos: V3 };
const NIGHT = (bg: string, amb = 0.95): Look => ({ bg, fog: bg, amb, ambColor: "#b0b8ff", dir: 1.1, dirColor: "#dfe4ff", dirPos: [0, 8, 12] });
const INDOOR = (bg: string, ambColor: string, dirColor: string): Look => ({ bg, fog: bg, amb: 1.0, ambColor, dir: 1.0, dirColor, dirPos: [0, 7, 11] });
const DAY = (bg: string, fog: string): Look => ({ bg, fog, amb: 1.0, ambColor: "#ffffff", dir: 1.4, dirColor: "#fff6e0", dirPos: [-6, 12, 10] });
const DUSK = (bg: string): Look => ({ bg, fog: bg, amb: 1.0, ambColor: "#ffd8c0", dir: 1.2, dirColor: "#ffc890", dirPos: [-8, 6, 10] });
export const P31_LOOK: Record<P31Place, Look> = {
  bistro_window_table: INDOOR("#5a3a32", "#ffd8b8", "#ffe0c0"),
  rainy_eaves_entrance: NIGHT("#4a5468", 1.05),
  card_deck_cafe_table: INDOOR("#f3e8d6", "#fff0d8", "#fff6e8"),
  paired_desks_classroom: INDOOR("#dfe8dc", "#f4f8ee", "#ffffff"),
  reception_clipboard_desk: INDOOR("#eef2f6", "#f8faff", "#ffffff"),
  weather_tv_lounge: INDOOR("#cdd8e4", "#f0f6ff", "#ffffff"),
  soft_tissue_lounge: INDOOR("#f2d8e0", "#ffe8f0", "#fff0f0"),
  partition_booths_hall: INDOOR("#e8ecf2", "#f4f8ff", "#ffffff"),
  garden_gazebo_afternoon: DAY("#bfe4fa", "#e8f4fc"),
  seesaw_playground_dusk: DUSK("#f8a878"),
  carousel_plaza_night: NIGHT("#1a2048", 1.0),
  two_doors_corridor: INDOOR("#e8dcd0", "#fff0e0", "#fff6ec"),
  lantern_bridge_night: NIGHT("#161c40", 1.0),
  tram_stop_evening: DUSK("#f0a890"),
  archive_shelves_window: INDOOR("#d8cdb8", "#fff0d0", "#fff4e0"),
  rooftop_garden_sunset: DUSK("#f49a70"),
  hill_bench_starry: NIGHT("#0e1232", 1.0),
  light_tunnel_walk_night: NIGHT("#12163a", 1.0),
};
export const Backdrop31: React.FC<{ place: P31Place; frame: number }> = ({ place, frame }) => {
  switch (place) {
    case "bistro_window_table": return <BistroWindowTable frame={frame} />;
    case "rainy_eaves_entrance": return <RainyEavesEntrance frame={frame} />;
    case "card_deck_cafe_table": return <CardDeckCafeTable frame={frame} />;
    case "paired_desks_classroom": return <PairedDesksClassroom frame={frame} />;
    case "reception_clipboard_desk": return <ReceptionClipboardDesk frame={frame} />;
    case "weather_tv_lounge": return <WeatherTvLounge frame={frame} />;
    case "soft_tissue_lounge": return <SoftTissueLounge frame={frame} />;
    case "partition_booths_hall": return <PartitionBoothsHall frame={frame} />;
    case "garden_gazebo_afternoon": return <GardenGazeboAfternoon frame={frame} />;
    case "seesaw_playground_dusk": return <SeesawPlaygroundDusk frame={frame} />;
    case "carousel_plaza_night": return <CarouselPlazaNight frame={frame} />;
    case "two_doors_corridor": return <TwoDoorsCorridor frame={frame} />;
    case "lantern_bridge_night": return <LanternBridgeNight frame={frame} />;
    case "tram_stop_evening": return <TramStopEvening frame={frame} />;
    case "archive_shelves_window": return <ArchiveShelvesWindow frame={frame} />;
    case "rooftop_garden_sunset": return <RooftopGardenSunset frame={frame} />;
    case "hill_bench_starry": return <HillBenchStarry frame={frame} />;
    case "light_tunnel_walk_night": return <LightTunnelWalkNight frame={frame} />;
  }
};
