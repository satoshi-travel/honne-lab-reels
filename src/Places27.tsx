// 20261231_001「彼を理想に近いと見る人は満足が下がりにくい」用の場所セット(18か所・すべて新しい場所)。
import React from "react";
import { Box, Cyl, Sph, Cone, Ground, Tree, Lamp, Cloud, Bench, Hedge, FlowerBed, Fence, Bunting, farHills } from "./Places2";
import { Stars, Lantern, Skyline, Moon } from "./Places3";
import { Room, Win, Pend, Ceil, Steam } from "./Places7";

type V3 = [number, number, number];
const COL = ["#e8584a", "#4a7ab8", "#f8d84a", "#f8a8c8", "#5aa86a", "#e8e0d0", "#b58be8"];
const SKY = (c: string) => <Box p={[0, 6, -34]} s={[120, 44, 0.5]} c={c} />;

// 1 夕方の玄関: 脱ぎっぱなしの靴・傘立て・靴箱・夕日の窓
const GenkanShoesEvening: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#f4e8d4" floor="#b89a78" trim="#7a5a3a" /><Ceil />
    <Box p={[-6, 2.6, -8.4]} s={[5, 5.2, 1.2]} c="#a07a52" />{[0, 1, 2].map((k) => <Box key={k} p={[-6, 1.2 + k * 1.4, -7.76]} s={[4.6, 0.08, 0.06]} c="#6a4a32" />)}
    <Win x={5} y={4} z={-8.7} w={3.2} h={3.4} c="#ffb878" e={0.9} fr="#7a5a3a" /><Sph p={[5, 3.6, -8.5]} r={0.8} c="#fff0b0" e="#ffc860" ei={1.2} />
    <Box p={[0, 0.12, -5.6]} s={[7, 0.1, 2.6]} c="#8a7a68" />{[-1.6, -0.6, 0.8, 1.8].map((x, i) => <Box key={x} p={[x, 0.35, -5.4 + (i % 2) * 0.5]} s={[0.9, 0.4, 0.5]} c={COL[(i * 2) % 7]} rot={[0, 0.4 * (i - 1.5), 0]} />)}
    <Cyl p={[3.6, 0.9, -6]} rt={0.5} h={1.8} c="#4a5a6a" /><Cyl p={[3.4, 2.2, -6]} rt={0.05} h={1.6} c="#e8584a" rot={[0, 0, 0.3]} /><Pend x={-2} z={-4.4} c="#fff0d0" />
  </group>
);
// 2 湖の桟橋: 木の桟橋・ボート・水面・遠い山
const LakesideBoatDock: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#8ab870" />{SKY("#bfe0f8")}{farHills("#7a98b8", "#9ab4cc")}<Cloud x={-9} y={12} z={-28} s={2.2} frame={frame} />
    <Box p={[0, 0.02, -14]} s={[120, 0.1, 18]} c="#6aa8d8" />{[-10, -3, 4, 11].map((x, i) => <Box key={x} p={[x, 0.08, -12 + (i % 2) * 2]} s={[2.6, 0.04, 0.2]} c="#e8f4fc" op={0.7} />)}
    <Box p={[0, 0.5, -7]} s={[4, 0.2, 9]} c="#a07a52" />{[-1.6, 1.6].map((x) => [-10, -7, -4].map((z) => <Cyl key={x + "_" + z} p={[x, 0.2, z]} rt={0.14} h={1.0} c="#6a4a32" />))}
    <Box p={[5, 0.4, -10]} s={[3.6, 0.5, 1.4]} c="#e8584a" rot={[0, 0.2, 0]} /><Box p={[5, 0.7, -10]} s={[3.2, 0.1, 1.0]} c="#f8f4ec" rot={[0, 0.2, 0]} /><Cyl p={[-7, 1.1, -8]} rt={0.1} h={2.2} c="#6a4a32" /><Lamp x={-7} z={-6} glow={0.2} />
  </group>
);
// 3 教会の庭: 白い椅子・花のアーチ・小さな礼拝堂
const ChapelGarden: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#8ac07a" />{SKY("#d4ecfa")}<Cloud x={10} y={12} z={-26} s={2} frame={frame} />
    <Box p={[0, 3.0, -14]} s={[8, 6, 5]} c="#f8f4ec" /><Box p={[0, 6.6, -14]} s={[8.8, 0.5, 5.6]} c="#c8584a" /><Cone p={[0, 8.8, -14]} r={2.6} h={4} c="#c8584a" seg={4} /><Box p={[0, 2.2, -11.46]} s={[2.0, 3.2, 0.1]} c="#7a5a3a" />
    {[-1, 1].map((s) => <Box key={s} p={[s * 1.6, 2.6, -6]} s={[0.25, 5.2, 0.25]} c="#f8f4ec" />)}<Box p={[0, 5.3, -6]} s={[3.8, 0.3, 0.3]} c="#f8f4ec" />{[0, 1, 2, 3, 4, 5].map((k) => <Sph key={k} p={[(k % 2 ? 1.6 : -1.6), 1.2 + k * 0.7, -6]} r={0.36} c={COL[(k * 3) % 7]} />)}
    {[-7, -4.4, 4.4, 7].map((x) => [-4, -2].map((z) => <Box key={x + "_" + z} p={[x, 0.7, z]} s={[1.6, 1.4, 0.8]} c="#f8f4ec" />))}<Hedge x={-12} z={-10} w={6} /><Hedge x={12} z={-10} w={6} /><Tree x={-9} z={-16} s={1.6} />
  </group>
);
// 4 役所の階段: 石段・旗・花束・大きな扉
const RegistryOfficeSteps: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#c8c4bc" />{SKY("#cfe6f8")}<Cloud x={-8} y={11} z={-26} s={2} frame={frame} />
    <Box p={[0, 4.4, -13]} s={[22, 8.8, 4]} c="#e8dcc8" />{[-6, -2, 2, 6].map((x) => <Cyl key={x} p={[x, 3.4, -10.6]} rt={0.5} h={6.8} c="#f4ecdc" />)}<Box p={[0, 7.2, -10.6]} s={[16, 1.0, 1.2]} c="#d8ccb4" /><Box p={[0, 1.8, -10.9]} s={[2.4, 3.6, 0.1]} c="#5a3a2a" />
    {[0, 1, 2, 3].map((k) => <Box key={k} p={[0, 0.15 + k * 0.3, -9.4 + k * 0.9]} s={[12 - k * 0.6, 0.3, 1.2]} c={k % 2 ? "#b8b4ac" : "#a8a49c"} />)}
    {[-9, 9].map((x) => <group key={x}><Cyl p={[x, 3.4, -9]} rt={0.08} h={6.8} c="#6a6a72" /><Box p={[x + 0.8, 6.4, -9]} s={[1.5, 0.9, 0.05]} c={x < 0 ? "#e8584a" : "#4a7ab8"} /></group>)}<Sph p={[-3, 0.5, -5.6]} r={0.5} c="#f8a8c8" /><Sph p={[-2.5, 0.7, -5.7]} r={0.4} c="#f8f4ec" />
  </group>
);
// 5 ブティックの試着室: 鏡・ハンガーラック・カーテン・靴
const FittingRoomBoutique: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#fbeef0" floor="#d8c0b0" trim="#b88a98" /><Ceil />
    <Box p={[-4, 3.6, -8.6]} s={[4.2, 5.6, 0.12]} c="#e8f4f8" e="#e8f4f8" ei={0.3} /><Box p={[-4, 3.6, -8.7]} s={[4.6, 6.0, 0.1]} c="#a07a52" />
    <Cyl p={[5, 4.2, -8]} rt={0.06} h={8} c="#8a8a92" rot={[0, 0, 1.57]} />{[0, 1, 2, 3, 4, 5].map((k) => <Box key={k} p={[1.4 + k * 1.3, 3.2, -8]} s={[0.8, 2.0, 0.2]} c={COL[(k + 2) % 7]} />)}
    <Box p={[9, 3.6, -7.6]} s={[2.6, 6.4, 0.3]} c="#f8a8c8" />{[0, 1, 2].map((k) => <Box key={k} p={[1 + k * 1.4, 0.3, -5.4]} s={[1.0, 0.4, 0.5]} c={COL[(k * 2 + 1) % 7]} />)}<Pend x={-2} z={-4.4} c="#fff4f4" />
  </group>
);
// 6 イチョウ並木の落ち葉道: 黄色い並木・落ち葉・ベンチ
const GinkgoLeafAvenue: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#c8a868" />{SKY("#f8dcb0")}<Cloud x={-10} y={12} z={-28} s={2.2} frame={frame} />
    {[-14, -8, 8, 14].map((x, i) => <group key={x}><Cyl p={[x, 2.4, -9]} rt={0.4} h={4.8} c="#6a4a32" /><Sph p={[x, 6.2, -9]} r={3.4} c="#f8c83a" sc={[1, 0.9, 1]} /><Sph p={[x + 1.4, 5.2, -9.4]} r={2.4} c="#f8a830" /></group>)}
    {Array.from({ length: 18 }).map((_, k) => <Box key={k} p={[-12 + ((k * 1.7) % 24), 7 - ((frame * 0.04 + k * 0.7) % 7), -6 - (k % 3)]} s={[0.3, 0.04, 0.3]} c="#f8c83a" rot={[0.6, frame * 0.05 + k, 0]} />)}
    {Array.from({ length: 22 }).map((_, k) => <Box key={k} p={[-10 + ((k * 1.1) % 20), 0.05, -7 + (k % 4) * 0.8]} s={[0.4, 0.03, 0.4]} c={k % 2 ? "#f8c83a" : "#e8982a"} rot={[0, k, 0]} />)}<Bench x={3} z={-6} w={3} />
  </group>
);
// 7 気球の野原: 大きな気球・草原・遠い雲
const HotAirBalloonField: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#9ad080" />{SKY("#b8e0fa")}{farHills("#8ac8a8", "#a8d8bc")}<Cloud x={-10} y={13} z={-28} s={2.6} frame={frame} /><Cloud x={10} y={10} z={-28} s={2} frame={frame} />
    <Sph p={[0, 8 + Math.sin(frame * 0.03) * 0.3, -14]} r={4.2} c="#e8584a" sc={[1, 1.1, 1]} /><Box p={[0, 8, -9.9]} s={[0.5, 8, 0.1]} c="#f8f4ec" /><Box p={[0, 3.4 + Math.sin(frame * 0.03) * 0.3, -14]} s={[1.4, 1.0, 1.4]} c="#a07a52" />
    <Sph p={[9, 6, -18]} r={2.4} c="#f8d84a" /><Sph p={[-9, 7, -20]} r={2.2} c="#4a7ab8" /><FlowerBed x={-6} z={-5} w={3} seed={2} /><FlowerBed x={6} z={-5} w={3} seed={5} /><Tree x={-12} z={-10} s={1.4} />
  </group>
);
// 8 夕暮れの公園の遊具: ブランコ・すべり台・空のベンチ
const EmptyPlaygroundDusk: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#c8b898" />{SKY("#f8b898")}<Sph p={[-8, 3, -30]} r={4} c="#fff0b0" e="#ffd890" ei={1.4} /><Cloud x={8} y={11} z={-28} s={2} frame={frame} />
    {[-5, -1].map((x) => <Cyl key={x} p={[x, 2.2, -7]} rt={0.1} h={4.4} c="#8a8a92" rot={[0, 0, x < -3 ? 0.18 : -0.18]} />)}<Box p={[-3, 4.4, -7]} s={[5, 0.18, 0.18]} c="#8a8a92" />{[-4, -2].map((x, i) => <group key={x}><Box p={[x, 2.4, -7]} s={[0.04, 3.6, 0.04]} c="#4a4a52" /><Box p={[x + Math.sin(frame * 0.05 + i) * 0.3, 0.8, -7]} s={[0.9, 0.12, 0.5]} c={COL[i * 2]} /></group>)}
    <Box p={[5, 1.6, -8]} s={[0.4, 3.2, 1.6]} c="#e8584a" rot={[0, 0, 0.4]} /><Box p={[7, 2.4, -8]} s={[2.4, 0.2, 1.6]} c="#f8d84a" /><Box p={[6.4, 1.6, -8]} s={[0.2, 3.2, 0.2]} c="#8a8a92" /><Bench x={-10} z={-5} w={3} /><Lamp x={11} z={-6} glow={0.4} /><Tree x={13} z={-12} s={1.4} />
  </group>
);
// 9 美術館の肖像画の壁: 額縁・スポットライト・ベンチ
const PortraitGalleryWall: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#e8e4dc" floor="#8a7a6a" trim="#5a4a3a" /><Ceil />
    {[-8, -2.4, 3.2, 8.4].map((x, i) => <group key={x}><Box p={[x, 4.2, -8.7]} s={[3.2, 4, 0.2]} c="#c8a24a" /><Box p={[x, 4.2, -8.58]} s={[2.7, 3.5, 0.06]} c={["#cfe6f8", "#f8dcc8", "#d8e8c8", "#e8d4f0"][i]} /><Sph p={[x, 4.7, -8.5]} r={0.6} c="#e8b898" /><Cyl p={[x, 3.3, -8.5]} rt={0.5} rb={0.9} h={1.4} c={COL[(i * 2 + 1) % 7]} /><Box p={[x, 7, -7]} s={[0.5, 0.3, 0.5]} c="#2a2a32" e="#fff8d8" ei={0.6} /></group>)}
    <Bench x={0} z={-4.6} w={4} /><Box p={[7, 0.5, -4.6]} s={[0.2, 1.0, 0.2]} c="#c8a24a" /><Box p={[9.4, 0.5, -4.6]} s={[0.2, 1.0, 0.2]} c="#c8a24a" /><Box p={[8.2, 0.9, -4.6]} s={[2.4, 0.08, 0.08]} c="#e8584a" />
  </group>
);
// 10 陶芸のアトリエ: ろくろ・粘土・並ぶ器の棚
const PotteryWheelAtelier: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#ece0cc" floor="#a89478" trim="#6a5a42" /><Ceil />
    <Box p={[-5, 2.4, -8.4]} s={[9, 0.15, 1.2]} c="#8a6a4a" /><Box p={[-5, 4.4, -8.4]} s={[9, 0.15, 1.2]} c="#8a6a4a" />{[0, 1, 2, 3, 4, 5].map((k) => <group key={k}><Cyl p={[-8.6 + k * 1.4, 2.9, -8.4]} rt={0.4} rb={0.28} h={0.8} c={COL[(k + 3) % 7]} /><Cyl p={[-8.6 + k * 1.4, 4.9, -8.4]} rt={0.32} rb={0.4} h={0.7} c={COL[(k * 2) % 7]} /></group>)}
    <Box p={[4, 0.9, -6]} s={[2.6, 1.8, 2]} c="#7a6a5a" /><Cyl p={[4, 1.95, -6]} rt={0.9} h={0.12} c="#c8b8a0" /><Cyl p={[4, 2.5, -6]} rt={0.4} rb={0.5} h={1.0} c="#c87858" /><Box p={[8, 0.7, -6]} s={[2, 1.4, 1.6]} c="#a08a6a" /><Pend x={0} z={-4.4} c="#fff0d0" />
  </group>
);
// 11 ベランダの植木鉢: 緑・物干し・夕方の街
const BalconyHerbGarden: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#b8a898" />{SKY("#f8c8a0")}<Skyline z={-26} n={14} seed={5} c="#a8849a" lit={0.2} h0={3} /><Sph p={[6, 3, -34]} r={4.6} c="#fff0b0" e="#ffc880" ei={1.4} />
    <Box p={[0, 1.0, -7]} s={[18, 0.2, 3]} c="#8a8a92" /><Box p={[0, 2.0, -5.6]} s={[18, 0.12, 0.12]} c="#6a6a72" />{Array.from({ length: 10 }).map((_, k) => <Box key={k} p={[-8 + k * 1.8, 1.5, -5.6]} s={[0.1, 1.0, 0.1]} c="#6a6a72" />)}
    {[-6, -3, 0, 3, 6].map((x, i) => <group key={x}><Cyl p={[x, 1.4, -7]} rt={0.5} rb={0.38} h={0.8} c={COL[(i * 2 + 1) % 7]} /><Sph p={[x, 2.1, -7]} r={0.6} c="#5aa86a" /><Sph p={[x + 0.3, 2.4, -7.1]} r={0.4} c="#7ac86a" /></group>)}
    <Box p={[-9, 4.4, -7.2]} s={[0.06, 5, 0.06]} c="#5a5a62" /><Box p={[-4, 6.4, -7.2]} s={[10, 0.06, 0.06]} c="#5a5a62" />{[-7, -4, -1].map((x, i) => <Box key={x} p={[x + Math.sin(frame * 0.05 + i) * 0.1, 5.6, -7.2]} s={[1.6, 1.6, 0.05]} c={i % 2 ? "#f8f4ec" : "#cfe6f8"} />)}
  </group>
);
// 12 夜のガレージ: 車・工具の壁・作業灯
const GarageWorkshopNight: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#b8bcc4" floor="#6a6e76" trim="#3a3e46" /><Ceil />
    <Box p={[-6, 3.6, -8.6]} s={[7, 4.6, 0.2]} c="#8a8e96" />{[0, 1, 2, 3, 4, 5].map((k) => <Box key={k} p={[-8.6 + k * 1.0, 4 + (k % 2) * 0.8, -8.4]} s={[0.12, 1.0, 0.1]} c={COL[(k + 1) % 7]} />)}
    <Box p={[4, 1.0, -7]} s={[8, 1.4, 3.2]} c="#4a7ab8" /><Box p={[4.4, 2.1, -7]} s={[4.4, 1.0, 3.0]} c="#cfe6f8" op={0.85} />{[0, 8].map((dx) => <Cyl key={dx} p={[0.4 + dx, 0.5, -5.4]} rt={0.6} h={0.5} c="#2a2a32" rot={[1.57, 0, 0]} />)}
    <Box p={[-9, 1.0, -5.4]} s={[2.4, 2, 1.2]} c="#c8584a" /><Lamp x={11} z={-6} glow={0.6} /><Pend x={-2} z={-4.4} c="#fff8d8" /><Pend x={5} z={-4.4} c="#fff8d8" />
  </group>
);
// 13 雪の山小屋: 雪・小屋・窓の灯り・もみの木
const SnowCabinWindow: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#f4f8fc" />{SKY("#1c2448")}<Stars n={30} frame={frame} y0={11} /><Moon x={10} y={12} />
    <Box p={[0, 2.4, -11]} s={[9, 4.8, 5]} c="#8a5a3a" /><Box p={[0, 5.6, -11]} s={[10, 0.6, 5.8]} c="#f8f8fc" rot={[0, 0, 0]} /><Cone p={[0, 7.0, -11]} r={5.2} h={2.4} c="#f4f8fc" seg={4} /><Win x={-2} y={2.6} z={-8.4} w={2} h={2} c="#ffd890" e={0.9} fr="#4a2a1a" /><Win x={2.4} y={2.6} z={-8.4} w={2} h={2} c="#ffd890" e={0.9} fr="#4a2a1a" />
    {[-9, -6, 7, 10].map((x, i) => <group key={x}><Cone p={[x, 3.4, -9]} r={1.8} h={4} c="#2a5a4a" /><Cone p={[x, 5.2, -9]} r={1.2} h={2.4} c="#f4f8fc" /></group>)}
    {Array.from({ length: 28 }).map((_, k) => <Sph key={k} p={[-13 + ((k * 1.9) % 26), 9 - ((frame * 0.06 + k * 1.1) % 10), -5 - (k % 3)]} r={0.07} c="#ffffff" />)}
  </group>
);
// 14 夕焼けの分かれ道: 道しるべ・畑・長い影
const SignpostCrossroads: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#a8b878" />{SKY("#f8a888")}<Sph p={[0, 3, -32]} r={4.6} c="#fff0b0" e="#ffc070" ei={1.4} />{farHills("#a87a8a", "#c8948a")}<Cloud x={-10} y={11} z={-28} s={2.2} frame={frame} /><Cloud x={10} y={13} z={-28} s={1.8} frame={frame} />
    <Box p={[0, 0.06, -10]} s={[3, 0.06, 16]} c="#c8a878" rot={[0, 0, 0]} /><Box p={[-6, 0.06, -9]} s={[12, 0.06, 2.4]} c="#c8a878" rot={[0, 0.2, 0]} /><Box p={[6, 0.06, -9]} s={[12, 0.06, 2.4]} c="#c8a878" rot={[0, -0.2, 0]} />
    <Cyl p={[0, 2.2, -7]} rt={0.14} h={4.4} c="#6a4a32" /><Box p={[-1.0, 3.8, -6.9]} s={[2.2, 0.6, 0.1]} c="#e8d8b0" rot={[0, 0, 0.1]} /><Box p={[1.0, 3.0, -6.9]} s={[2.2, 0.6, 0.1]} c="#e8d8b0" rot={[0, 0, -0.1]} />
    {[-11, -8, 8, 11].map((x, i) => <Box key={x} p={[x, 0.5, -14 + (i % 2) * 2]} s={[2.6, 1.0, 1.8]} c={i % 2 ? "#d8b84a" : "#c8a83a"} />)}<Tree x={-13} z={-10} s={1.5} />
  </group>
);
// 15 図書室の勉強机: 本棚・机・スタンド・積んだ本
const LibraryStudyCorner: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#e0d4bc" floor="#8a6a4a" trim="#4a3220" /><Ceil />
    {[-8, -3, 2, 7].map((x) => <group key={x}><Box p={[x, 3.6, -8.6]} s={[4.2, 7, 0.8]} c="#7a5a3a" />{[0, 1, 2, 3, 4].map((r) => <group key={r}>{[0, 1, 2, 3, 4, 5].map((c) => <Box key={c} p={[x - 1.6 + c * 0.64, 0.9 + r * 1.3, -8.1]} s={[0.5, 1.0, 0.3]} c={COL[(r * 3 + c) % 7]} />)}</group>)}</group>)}
    <Box p={[0, 1.2, -5.2]} s={[8, 0.25, 2.6]} c="#a07a52" />{[-3.4, 3.4].map((x) => <Box key={x} p={[x, 0.6, -5.2]} s={[0.3, 1.2, 2.2]} c="#6a4a32" />)}<Box p={[-1, 1.6, -5.2]} s={[1.6, 0.5, 1.2]} c="#e84a3a" /><Box p={[-1, 2.0, -5.2]} s={[1.4, 0.4, 1.0]} c="#4a7ab8" /><Cyl p={[2.4, 2.0, -5.2]} rt={0.05} h={1.6} c="#2a2a32" /><Cone p={[2.4, 2.9, -5.2]} r={0.6} h={0.5} c="#2a8a5a" />
  </group>
);
// 16 夜のレコードバー: レコード棚・ターンテーブル・ソファ
const RecordListeningBar: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#3a2a3a" floor="#4a3a3a" trim="#2a1a2a" /><Ceil xs={[-6, 6]} />
    <Box p={[-7, 3.4, -8.6]} s={[5, 5.6, 0.8]} c="#5a3a2a" />{[0, 1, 2, 3].map((r) => <group key={r}>{[0, 1, 2, 3, 4].map((c) => <Box key={c} p={[-9 + c * 0.9, 1.6 + r * 1.2, -8.1]} s={[0.75, 1.0, 0.1]} c={COL[(r + c * 2) % 7]} />)}</group>)}
    <Box p={[3, 1.2, -7]} s={[4, 0.3, 2.4]} c="#8a5a3a" /><Box p={[3, 0.6, -7]} s={[3.8, 1.2, 2.2]} c="#2a2a32" /><Cyl p={[3, 1.5, -7]} rt={0.9} h={0.08} c="#1a1a22" /><Cyl p={[3, 1.56, -7]} rt={0.3} h={0.04} c="#e8584a" /><Box p={[0.6, 2.4, -7.4]} s={[1.2, 2.4, 1.2]} c="#3a3a42" /><Box p={[5.6, 2.4, -7.4]} s={[1.2, 2.4, 1.2]} c="#3a3a42" />
    <Box p={[9, 1.0, -5.4]} s={[3.2, 2, 1.8]} c="#b84a5a" /><Pend x={-2} z={-4.4} c="#ffb878" /><Pend x={5} z={-4.4} c="#ffb878" />
  </group>
);
// 17 年の瀬の神社: 鳥居・提灯・屋台・たき火
const ShrineLanternYear: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#8a8a92" />{SKY("#14183a")}<Stars n={26} frame={frame} y0={12} /><Moon x={-10} y={12} />
    {[-4, 4].map((x) => <Cyl key={x} p={[x, 3.6, -9]} rt={0.4} h={7.2} c="#e8584a" />)}<Box p={[0, 7.4, -9]} s={[12, 0.6, 0.8]} c="#2a2a32" /><Box p={[0, 6.2, -9]} s={[9, 0.4, 0.5]} c="#e8584a" />
    {[-9, -6, 6, 9].map((x, i) => <Lantern key={x} x={x} y={3.6 + (i % 2) * 0.3} z={-6} c="#ffb83a" />)}<Box p={[-12, 1.6, -7]} s={[3.4, 3.2, 2.4]} c="#8a5a3a" /><Box p={[-12, 3.6, -7]} s={[4, 0.5, 3]} c="#c83a2a" /><Box p={[12, 1.6, -7]} s={[3.4, 3.2, 2.4]} c="#8a5a3a" /><Box p={[12, 3.6, -7]} s={[4, 0.5, 3]} c="#c83a2a" />
    <Cyl p={[0, 0.3, -5.4]} rt={0.6} h={0.5} c="#4a4a52" /><Sph p={[0, 0.9 + Math.sin(frame * 0.4) * 0.1, -5.4]} r={0.4} c="#ff8a2a" e="#ff7a1a" ei={1.0} /><Steam x={0} y={1.2} z={-5.4} frame={frame} n={3} />
  </group>
);
// 18 年越しの広場: 大時計・イルミネーション・星空
const CountdownClockSquare: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#8a8a98" />{SKY("#0e1230")}<Stars n={40} frame={frame} y0={11} /><Skyline z={-24} n={16} seed={11} c="#1e2240" lit={0.9} h0={3} />
    <Cyl p={[0, 4, -12]} rt={0.7} h={8} c="#4a4a58" /><Cyl p={[0, 9.4, -11.6]} rt={2.6} h={0.5} c="#f4ecd8" rot={[1.57, 0, 0]} e="#fff8e0" ei={0.4} /><Box p={[0, 9.8, -11.3]} s={[0.12, 1.8, 0.05]} c="#2a2a32" /><Box p={[0.5, 9.4, -11.3]} s={[1.2, 0.12, 0.05]} c="#2a2a32" rot={[0, 0, 0.5]} />
    {Array.from({ length: 8 }).map((_, k) => <Sph key={k} p={[-14 + k * 4, 6.6 + (k % 2) * 0.5, -7]} r={0.2} c={COL[k % 7]} e={COL[k % 7]} ei={0.6 + 0.3 * Math.sin(frame * 0.2 + k)} />)}<Bunting x1={-14} x2={14} y={6.4} z={-7} sag={0.7} /><Lamp x={-9} z={-5} glow={0.5} /><Lamp x={9} z={-5} glow={0.5} /><Bench x={-3} z={-5.4} w={3} />
  </group>
);

export const P27_PLACES = ["genkan_shoes_evening", "lakeside_boat_dock", "chapel_garden_white", "registry_office_steps", "fitting_room_boutique", "ginkgo_leaf_avenue", "hot_air_balloon_field", "empty_playground_dusk", "portrait_gallery_wall", "pottery_wheel_atelier", "balcony_herb_garden", "garage_workshop_night", "snow_cabin_window", "signpost_crossroads_dusk", "library_study_corner", "record_listening_bar", "shrine_lantern_year_end", "countdown_clock_square"] as const;
export type P27Place = (typeof P27_PLACES)[number];

type Look = { bg: string; fog: string; amb: number; ambColor: string; dir: number; dirColor: string; dirPos: V3 };
const NIGHT = (bg: string, amb = 0.95): Look => ({ bg, fog: bg, amb, ambColor: "#b0b8ff", dir: 1.1, dirColor: "#dfe4ff", dirPos: [0, 8, 12] });
const INDOOR = (bg: string, ambColor: string, dirColor: string): Look => ({ bg, fog: bg, amb: 1.0, ambColor, dir: 1.0, dirColor, dirPos: [0, 7, 11] });
const DAY = (bg: string, fog: string): Look => ({ bg, fog, amb: 1.0, ambColor: "#ffffff", dir: 1.4, dirColor: "#fff6e0", dirPos: [-6, 12, 10] });
const DUSK = (bg: string): Look => ({ bg, fog: bg, amb: 1.0, ambColor: "#ffd8c0", dir: 1.2, dirColor: "#ffc890", dirPos: [-8, 6, 10] });
export const P27_LOOK: Record<P27Place, Look> = {
  genkan_shoes_evening: INDOOR("#f4e8d4", "#fff0dc", "#fff4e0"),
  lakeside_boat_dock: DAY("#bfe0f8", "#e0f0fc"),
  chapel_garden_white: DAY("#d4ecfa", "#e8f4fc"),
  registry_office_steps: DAY("#cfe6f8", "#e4f2fc"),
  fitting_room_boutique: INDOOR("#fbeef0", "#fff4f4", "#ffffff"),
  ginkgo_leaf_avenue: DUSK("#f8dcb0"),
  hot_air_balloon_field: DAY("#b8e0fa", "#e0f2fc"),
  empty_playground_dusk: DUSK("#f8b898"),
  portrait_gallery_wall: INDOOR("#e8e4dc", "#fffaf0", "#ffffff"),
  pottery_wheel_atelier: INDOOR("#ece0cc", "#fff2dc", "#fff6e8"),
  balcony_herb_garden: DUSK("#f8c8a0"),
  garage_workshop_night: INDOOR("#b8bcc4", "#e8ecf8", "#f4f6ff"),
  snow_cabin_window: NIGHT("#1c2448", 1.05),
  signpost_crossroads_dusk: DUSK("#f8a888"),
  library_study_corner: INDOOR("#e0d4bc", "#fff0d8", "#fff4e0"),
  record_listening_bar: INDOOR("#3a2a3a", "#ffd0b8", "#ffe0c8"),
  shrine_lantern_year_end: NIGHT("#14183a", 1.0),
  countdown_clock_square: NIGHT("#0e1230", 1.05),
};
export const Backdrop27: React.FC<{ place: P27Place; frame: number }> = ({ place, frame }) => {
  switch (place) {
    case "genkan_shoes_evening": return <GenkanShoesEvening frame={frame} />;
    case "lakeside_boat_dock": return <LakesideBoatDock frame={frame} />;
    case "chapel_garden_white": return <ChapelGarden frame={frame} />;
    case "registry_office_steps": return <RegistryOfficeSteps frame={frame} />;
    case "fitting_room_boutique": return <FittingRoomBoutique frame={frame} />;
    case "ginkgo_leaf_avenue": return <GinkgoLeafAvenue frame={frame} />;
    case "hot_air_balloon_field": return <HotAirBalloonField frame={frame} />;
    case "empty_playground_dusk": return <EmptyPlaygroundDusk frame={frame} />;
    case "portrait_gallery_wall": return <PortraitGalleryWall frame={frame} />;
    case "pottery_wheel_atelier": return <PotteryWheelAtelier frame={frame} />;
    case "balcony_herb_garden": return <BalconyHerbGarden frame={frame} />;
    case "garage_workshop_night": return <GarageWorkshopNight frame={frame} />;
    case "snow_cabin_window": return <SnowCabinWindow frame={frame} />;
    case "signpost_crossroads_dusk": return <SignpostCrossroads frame={frame} />;
    case "library_study_corner": return <LibraryStudyCorner frame={frame} />;
    case "record_listening_bar": return <RecordListeningBar frame={frame} />;
    case "shrine_lantern_year_end": return <ShrineLanternYear frame={frame} />;
    case "countdown_clock_square": return <CountdownClockSquare frame={frame} />;
  }
};
