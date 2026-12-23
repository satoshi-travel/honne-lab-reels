// 20261225_001「好きな人を褒めたら、引かれる？」用の場所セット(18か所・すべて新しい場所)。
import React from "react";
import { Box, Cyl, Sph, Cone, Ground, Tree, Lamp, Cloud, Crowd, Bench, Hedge, FlowerBed, Fence, Bunting, farHills } from "./Places2";
import { Stars, Lantern, Skyline, Moon } from "./Places3";
import { Room, Win, Pend, Ceil, Steam } from "./Places7";

type V3 = [number, number, number];
const G = (x: number, z: number, ry: number, shirt: string, s = 0.85) => ({ x, z, ry, s, shirt });

// 1 カフェ前の秋の歩道: 丸テーブル・落ち葉・看板・街路樹・向かいの店
const SidewalkCafeAutumn: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#d8c8a8" /><Box p={[0, 6, -34]} s={[120, 44, 0.5]} c="#cfe6f4" /><Cloud x={-8} y={12} z={-28} s={2} frame={frame} />
    <Box p={[0, 0.03, -6]} s={[40, 0.06, 4]} c="#c8b898" />
    <Box p={[2, 2.6, -11]} s={[11, 5.2, 3]} c="#e8d0b0" /><Box p={[2, 5.4, -9.8]} s={[11.6, 0.5, 1.6]} c="#8a4a3a" /><Box p={[2, 1.6, -9.46]} s={[5, 2.4, 0.05]} c="#bfe4f8" /><Box p={[-4.4, 1.5, -9.46]} s={[1.4, 2.6, 0.05]} c="#6a4a2a" /><Box p={[2, 3.6, -9.4]} s={[4, 0.7, 0.05]} c="#2a3a4a" />
    {[-4, 5].map((x, i) => <group key={x}><Cyl p={[x, 0.55, -6.2]} rt={0.1} h={1.1} c="#5a4a3a" /><Cyl p={[x, 1.15, -6.2]} rt={0.75} h={0.1} c="#f4ecdc" /><Cyl p={[x + 0.2, 1.35, -6.2]} rt={0.2} h={0.35} c="#fff" /><Steam x={x + 0.2} y={1.7} z={-6.2} frame={frame + i * 9} /></group>)}
    <Tree x={-9} z={-8} s={1.9} c="#e8a838" /><Tree x={10} z={-9} s={1.7} c="#d8682a" />{[0, 1, 2, 3, 4, 5].map((k) => <Sph key={k} p={[-3 + k * 1.6, 0.06, -4.2 + (k % 2) * 0.8]} r={0.22} c={["#e8a838", "#d8682a", "#c8481a"][k % 3]} sc={[1, 0.2, 1]} />)}
    <Box p={[-1, 0.9, -4.6]} s={[0.9, 1.5, 0.1]} c="#2a3a4a" /><Box p={[-1, 1.1, -4.54]} s={[0.7, 0.9, 0.02]} c="#f8f4e8" />
  </group>
);

// 2 ブティック: 服の並ぶラック・試着室・マネキン・天井の照明
const BoutiqueClothesRack: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#f6eee8" floor="#cdb9a2" trim="#a88a76" /><Ceil />
    {[-8, -3].map((x) => <group key={x}><Box p={[x, 2.2, -8.4]} s={[4.2, 0.1, 0.1]} c="#c8c8d0" />{[0, 1, 2, 3, 4, 5].map((k) => <Box key={k} p={[x - 1.6 + k * 0.64, 1.4, -8.4]} s={[0.1, 1.6, 0.5]} c={["#e8584a", "#4a7ab8", "#f8d84a", "#f8a8c8", "#5aa86a", "#e8e0d0"][(k + (x < -5 ? 0 : 3)) % 6]} />)}</group>)}
    <Box p={[8.5, 2.4, -8.2]} s={[3, 4.8, 0.3]} c="#e8d8c8" /><Box p={[8.5, 2.2, -8.0]} s={[2.4, 2.8, 0.05]} c="#cfe4ee" e="#cfe4ee" ei={0.3} />
    <Cyl p={[3.6, 1.5, -6.6]} rt={0.12} h={3} c="#5a4a3a" /><Cyl p={[3.6, 2.5, -6.6]} rt={0.5} rb={0.35} h={1.3} c="#f8a8c8" /><Sph p={[3.6, 3.4, -6.6]} r={0.28} c="#e8dcd0" /><Cyl p={[3.6, 0.05, -6.6]} rt={0.7} h={0.1} c="#3a3a40" />
    <Box p={[0, 0.5, -5.4]} s={[3, 0.3, 1.2]} c="#8a6a5a" />{[-1, 0, 1].map((k) => <Box key={k} p={[k * 0.9, 0.78, -5.4]} s={[0.7, 0.18, 0.5]} c={["#e8584a", "#fff", "#4a7ab8"][k + 1]} />)}<Pend x={-4} z={-5} c="#ffe8c8" /><Pend x={5} z={-5} c="#ffe8c8" />
  </group>
);

// 3 美容室: 大きな鏡の並ぶ席・シャンプー台・観葉植物・ドライヤー
const HairSalonMirror: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#eef0f2" floor="#2a2a30" trim="#8a8a92" /><Ceil />
    {[-6.5, -2, 2.5, 7].map((x) => <group key={x}><Box p={[x, 3.2, -8.5]} s={[3.2, 3.6, 0.12]} c="#d8eaf4" e="#d8eaf4" ei={0.35} /><Box p={[x, 3.2, -8.58]} s={[3.5, 3.9, 0.06]} c="#2a2a30" /><Box p={[x, 1.2, -8.2]} s={[3, 0.12, 0.7]} c="#f4f4f4" />{[0, 1, 2].map((m) => <Cyl key={m} p={[x - 1 + m * 1, 1.5, -8.2]} rt={0.12} h={0.4} c={["#f87aa8", "#4ab0e0", "#f8d84a"][m]} />)}</group>)}
    <Cyl p={[-10, 0.9, -5]} rt={0.5} h={1.8} c="#e8584a" /><Box p={[-10, 2.0, -5.3]} s={[0.9, 0.5, 0.2]} c="#2a2a30" /><Box p={[10.5, 1.4, -6]} s={[1.6, 2.8, 1.6]} c="#d8d8de" />
    <Cyl p={[10.5, 3.3, -6]} rt={0.5} h={0.5} c="#8a6a4a" /><Sph p={[10.5, 4.0, -6]} r={0.8} c="#4f9a4e" /><Sph p={[10.1, 4.3, -6]} r={0.6} c="#5fae5a" /><Pend x={0} z={-4.6} c="#fff4e0" />
  </group>
);

// 4 オフィスの階段の踊り場: 大きな窓・手すり・消火器・非常口の緑のサイン
const OfficeStairwellWindow: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#e4e8ea" floor="#9aa0a6" trim="#6a7078" /><Ceil />
    <Win x={0} y={4.4} z={-8.7} w={7} h={3.6} c="#cfe8f6" e={0.8} fr="#6a7078" /><Box p={[0, 4.4, -8.6]} s={[0.12, 3.6, 0.06]} c="#6a7078" /><Box p={[0, 4.4, -8.6]} s={[7, 0.12, 0.06]} c="#6a7078" />
    {[0, 1, 2, 3].map((k) => <Box key={k} p={[-9 + k * 1.1, 0.3 + k * 0.3, -7]} s={[1.1, 0.3, 1.8]} c="#b0b6bc" />)}<Box p={[-6.5, 2.4, -7.8]} s={[5, 0.1, 0.1]} c="#c8c8d0" rot={[0, 0, 0.45]} />
    <Box p={[9, 5.6, -8.5]} s={[1.6, 0.8, 0.1]} c="#2aa85a" e="#2aa85a" ei={0.9} /><Cyl p={[7.5, 0.7, -8]} rt={0.22} h={1.4} c="#d8302a" /><Box p={[5, 2.6, -8.55]} s={[1.0, 1.4, 0.05]} c="#f4f4f0" /><Sph p={[-10.5, 0.7, -5.5]} r={0.7} c="#4f9a4e" /><Pend x={-3} z={-5} c="#f4f8ff" />
  </group>
);

// 5 靴屋: 壁一面の靴棚・試し履きのベンチ・鏡・箱の山
const ShoeStoreBench: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#f2ece4" floor="#b89a78" trim="#7a5a42" /><Ceil />
    <Box p={[-4, 3, -8.6]} s={[11, 5, 0.4]} c="#a07a52" />{[0, 1, 2, 3].map((k) => <group key={k}>{[0, 1, 2, 3, 4].map((m) => <Box key={m} p={[-8.4 + m * 2.1, 1.1 + k * 1.2, -8.2]} s={[1.2, 0.45, 0.5]} c={["#e8584a", "#2a3a4a", "#f4f0e8", "#c8a070", "#f8a8c8", "#4a7ab8"][(k + m) % 6]} />)}</group>)}
    <Box p={[7, 2.6, -8.4]} s={[2.4, 3.2, 0.1]} c="#cfe4ee" e="#cfe4ee" ei={0.3} /><Box p={[7, 2.6, -8.5]} s={[2.7, 3.5, 0.06]} c="#5a4a3a" />
    <Box p={[0, 0.45, -5.6]} s={[4, 0.5, 1.2]} c="#4a6a8a" />{[0, 1, 2, 3].map((k) => <Box key={k} p={[9 + (k % 2) * 0.1, 0.35 + k * 0.5, -5.6]} s={[1.5, 0.45, 1]} c={["#e8d8c0", "#c8a070"][k % 2]} />)}<Pend x={-4} z={-5} c="#ffe0b0" /><Pend x={4} z={-5} c="#ffe0b0" />
  </group>
);

// 6 コーヒー焙煎所: 大きな焙煎機・豆の袋・カウンター・黒板メニュー
const CoffeeRoasteryBar: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#d8c8b4" floor="#6a5444" trim="#3a2a22" /><Ceil />
    <Cyl p={[-8, 2.4, -7.4]} rt={1.3} h={3.6} c="#4a4a52" /><Sph p={[-8, 4.6, -7.4]} r={1.4} c="#5a5a64" /><Cyl p={[-6.2, 3.2, -7.4]} rt={0.2} h={4.4} c="#8a8a92" /><Steam x={-8} y={6.2} z={-7.4} frame={frame} />
    {[-3, 0].map((x) => <group key={x}>{[0, 1].map((k) => <Box key={k} p={[x + k * 1.2, 0.55, -8.2]} s={[1, 1.1, 0.7]} c={["#c8a070", "#a07a52"][k]} />)}</group>)}
    <Box p={[5, 1.0, -6.2]} s={[9, 0.2, 1.6]} c="#8a5a3a" /><Box p={[5, 0.5, -6.2]} s={[9, 1.0, 1.4]} c="#3a2a22" />{[2.5, 5, 7.5].map((x, i) => <Cyl key={x} p={[x, 1.3, -6.2]} rt={0.24} h={0.5} c={["#fff", "#f4e0a0", "#fff"][i]} />)}<Steam x={5} y={1.7} z={-6.2} frame={frame + 7} />
    <Box p={[5, 4.6, -8.5]} s={[6, 2.4, 0.15]} c="#1a2220" />{[0, 1, 2].map((k) => <Box key={k} p={[5, 5.2 - k * 0.6, -8.4]} s={[4.4 - k * 0.7, 0.1, 0.02]} c="#f4f0e0" />)}<Pend x={5} z={-4.6} c="#ffd890" /><Pend x={-3} z={-4.6} c="#ffd890" />
  </group>
);

// 7 学生街の坂の階段の路地: 石段・古い塀・提灯・鉢植え・自転車
const StoneStepsAlley: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#b8a890" /><Box p={[0, 6, -34]} s={[120, 44, 0.5]} c="#e0eef6" /><Cloud x={7} y={12} z={-28} s={2} frame={frame} />
    {[0, 1, 2, 3, 4].map((k) => <Box key={k} p={[0, 0.15 + k * 0.3, -7 - k * 0.9]} s={[7, 0.3, 1.0]} c={["#a09a90", "#9a948a"][k % 2]} />)}
    <Box p={[-6.4, 2.6, -9]} s={[1, 5.2, 8]} c="#d8cdb8" /><Box p={[6.4, 2.6, -9]} s={[1, 5.2, 8]} c="#c8b8a0" /><Box p={[-6.4, 5.4, -9]} s={[1.4, 0.4, 8.4]} c="#6a5a4a" /><Box p={[6.4, 5.4, -9]} s={[1.4, 0.4, 8.4]} c="#6a5a4a" />
    <Lantern x={-4.6} y={3.4} z={-6.6} c="#ff9a3a" /><Lantern x={4.6} y={3.4} z={-6.6} c="#ff9a3a" />{[-5, 5].map((x, i) => <group key={x}><Cyl p={[x, 0.4, -5.6]} rt={0.4} rb={0.3} h={0.8} c="#c8785a" /><Sph p={[x, 1.1, -5.6]} r={0.5} c={["#4f9a4e", "#f87aa8"][i]} /></group>)}
    <Cyl p={[-8, 0.5, -7]} rt={0.35} h={0.1} c="#2a2a2a" rot={[0, 0, 1.57]} /><Box p={[-8, 0.8, -7]} s={[0.1, 0.9, 0.7]} c="#4a7ab8" /><Sph p={[0, 4.2, -18]} r={1.4} c="#f4fbff" e="#f4fbff" ei={0.4} />
  </group>
);

// 8 大学の時計塔の門: 時計塔・レンガの門柱・並木・掲示板・自転車置き場
const CampusClockTowerGate: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#c8d8a8" /><Box p={[0, 6, -34]} s={[120, 44, 0.5]} c="#bfe4f8" /><Cloud x={-8} y={12} z={-28} s={2.2} frame={frame} />{farHills("#a8c8a8", "#b8d8b8")}
    <Box p={[0, 5, -13]} s={[3.4, 10, 3.4]} c="#a8584a" /><Box p={[0, 9.4, -13]} s={[3.8, 0.5, 3.8]} c="#7a3a2a" /><Cone p={[0, 11, -13]} r={2.4} h={2.6} c="#3a4a5a" /><Cyl p={[0, 7.6, -11.2]} rt={1.0} h={0.12} c="#f8f4e8" rot={[1.57, 0, 0]} /><Box p={[0, 7.6, -11.1]} s={[0.1, 0.8, 0.05]} c="#2a2a30" /><Box p={[0.2, 7.5, -11.1]} s={[0.5, 0.1, 0.05]} c="#2a2a30" />
    {[-5.6, 5.6].map((x) => <group key={x}><Box p={[x, 1.8, -7.6]} s={[1.6, 3.6, 1.6]} c="#b8685a" /><Box p={[x, 3.7, -7.6]} s={[1.9, 0.3, 1.9]} c="#d8c8b0" /></group>)}
    <Box p={[0, 4.6, -7.6]} s={[11, 0.5, 0.5]} c="#2a2a30" />{[-9, 9].map((x, i) => <Tree key={x} x={x} z={-9} s={1.9} c={["#e8a838", "#d8682a"][i]} />)}<Box p={[-11, 1.4, -5]} s={[2.4, 1.6, 0.15]} c="#8a6a4a" /><Box p={[-11, 1.5, -4.9]} s={[2, 1.2, 0.03]} c="#f4f0e0" />
  </group>
);

// 9 小さな礼拝堂の中庭: 白い壁・鐘・アーチ・バラの花壇・噴水
const ChapelCourtyard: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#e4e0d4" /><Box p={[0, 6, -34]} s={[120, 44, 0.5]} c="#c8e4f6" /><Cloud x={8} y={12} z={-28} s={2} frame={frame} />
    <Box p={[0, 3.4, -12]} s={[8, 6.8, 3.2]} c="#f6f2ea" /><Cone p={[0, 7.8, -12]} r={5.2} h={2.2} c="#a8584a" /><Box p={[0, 9.6, -12]} s={[1.4, 3, 1.4]} c="#f6f2ea" /><Cone p={[0, 11.8, -12]} r={1.1} h={1.6} c="#a8584a" /><Box p={[0, 2.0, -10.34]} s={[2, 3.6, 0.05]} c="#6a4a2a" /><Box p={[-2.6, 3.8, -10.4]} s={[1, 2, 0.05]} c="#8ab8e8" />
    {[-7, 7].map((x) => <group key={x}><Box p={[x, 1.8, -8]} s={[0.5, 3.6, 0.5]} c="#f6f2ea" /><Box p={[x * 0.5, 3.8, -8]} s={[x > 0 ? 7 : 7, 0.5, 0.5]} c="#f6f2ea" /></group>)}
    <Cyl p={[0, 0.4, -6.4]} rt={1.5} h={0.8} c="#c8c8d0" /><Cyl p={[0, 0.82, -6.4]} rt={1.3} h={0.05} c="#8ac8e8" /><Cyl p={[0, 1.2, -6.4]} rt={0.18} h={1.2} c="#d8d8de" /><FlowerBed x={-6} z={-5} w={3} seed={2} /><FlowerBed x={6} z={-5} w={3} seed={5} /><Hedge x={-11} z={-9} w={5} /><Hedge x={11} z={-9} w={5} />
  </group>
);

// 10 夕方のスケートパーク: ランプ・スロープ・フェンス・落書き壁・ベンチ
const SkateParkDusk: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#8a8a92" /><Box p={[0, 6, -34]} s={[120, 44, 0.5]} c="#f0a07a" /><Sph p={[9, 4, -38]} r={4} c="#ffd890" e="#ffb860" ei={1.1} /><Skyline z={-26} n={12} seed={8} c="#6a5a7a" lit={0.3} h0={3} />
    <Box p={[-6, 0.9, -9]} s={[6, 1.8, 3]} c="#b8b8c0" /><Box p={[-6, 1.0, -7.4]} s={[6, 0.2, 1.6]} c="#a8a8b0" rot={[0.5, 0, 0]} /><Box p={[5, 0.45, -8]} s={[6, 0.9, 1]} c="#c8c8d0" /><Box p={[5, 0.95, -8]} s={[6, 0.1, 0.3]} c="#e8584a" /><Box p={[0, 0.3, -6]} s={[2.4, 0.6, 1.4]} c="#a8a8b0" />
    <Box p={[0, 3, -12]} s={[26, 6, 0.4]} c="#7a7a84" />{[-8, -3, 2, 8].map((x, i) => <Sph key={x} p={[x, 3.4 + (i % 2), -11.7]} r={0.9} c={["#f87aa8", "#4ab0e0", "#f8d84a", "#5aa86a"][i]} sc={[1.6, 0.7, 0.1]} />)}
    <Fence x1={-14} x2={14} z={-14} h={2.2} c="#6a6a72" /><Bench x={-10} z={-5} w={2.6} /><Lamp x={11} z={-6} glow={0.3} />
  </group>
);

// 11 ギフトの包装カウンター: リボンの壁・包装紙のロール・箱の山・ベル
const GiftWrappingCounter: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#fbeee8" floor="#d8c0b0" trim="#a87a6a" /><Ceil />
    <Box p={[-6.5, 3.4, -8.5]} s={[6, 4.4, 0.3]} c="#e8d0c0" />{[0, 1, 2, 3, 4, 5].map((k) => <Cyl key={k} p={[-9 + k * 1.0, 3.4 + (k % 3) * 0.8 - 0.8, -8.2]} rt={0.38} h={0.3} c={["#e8584a", "#f8d84a", "#4a7ab8", "#f87aa8", "#5aa86a", "#a84ae8"][k]} rot={[1.57, 0, 0]} />)}
    <Box p={[2, 1.0, -6.4]} s={[9, 0.2, 1.8]} c="#a07a52" /><Box p={[2, 0.5, -6.4]} s={[9, 1, 1.6]} c="#f4e8dc" />{[0, 1, 2].map((k) => <group key={k}><Box p={[-0.5 + k * 1.6, 1.4, -6.4]} s={[1.0, 0.6, 0.9]} c={["#f87aa8", "#4a7ab8", "#f8d84a"][k]} /><Box p={[-0.5 + k * 1.6, 1.4, -6.4]} s={[1.04, 0.62, 0.15]} c="#fff" /></group>)}
    <Cyl p={[5.4, 1.3, -6.2]} rt={0.35} rb={0.45} h={0.3} c="#d8b84a" /><Sph p={[5.4, 1.5, -6.2]} r={0.2} c="#f8d84a" />{[0, 1, 2].map((k) => <Box key={k} p={[9, 0.6 + k * 0.9, -7.4]} s={[2, 0.8, 1.6]} c={["#e8d8c0", "#f8a8c8", "#c8e0d0"][k]} />)}<Pend x={-2} z={-4.6} c="#ffe8d0" /><Pend x={5} z={-4.6} c="#ffe8d0" />
  </group>
);

// 12 仕立て屋のウィンドウ: 布のロール・ミシン・マネキン・メジャー
const TailorShopWindow: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#e8e0d4" floor="#8a6a4a" trim="#5a4030" /><Ceil />
    <Box p={[-7, 3, -8.5]} s={[5, 5, 0.4]} c="#7a5a3a" />{[0, 1, 2, 3].map((k) => <group key={k}>{[0, 1, 2].map((m) => <Cyl key={m} p={[-8.4 + m * 1.4, 1.3 + k * 1.1, -8.1]} rt={0.4} h={0.9} c={["#a83a3a", "#2a4a7a", "#d8c8a0", "#4a6a4a", "#6a4a7a", "#e8a838"][(k * 3 + m) % 6]} rot={[1.57, 0, 0]} />)}</group>)}
    <Box p={[2, 0.9, -6.4]} s={[4.6, 0.2, 1.8]} c="#a07a52" /><Box p={[2, 1.5, -6.6]} s={[1.2, 1, 0.6]} c="#1a1a20" /><Box p={[2.5, 2.2, -6.6]} s={[0.15, 0.7, 0.15]} c="#c8c8d0" /><Sph p={[1.6, 1.3, -6.1]} r={0.3} c="#f8d8e0" />
    {[6.6, 9.4].map((x, i) => <group key={x}><Cyl p={[x, 1.6, -6.6]} rt={0.1} h={3.2} c="#5a4a3a" /><Cyl p={[x, 2.8, -6.6]} rt={0.55} rb={0.4} h={1.4} c={["#2a3a5a", "#6a2a3a"][i]} /><Sph p={[x, 3.7, -6.6]} r={0.3} c="#e8dcd0" /></group>)}
    <Box p={[-1, 4.4, -8.5]} s={[3, 0.5, 0.05]} c="#e8c84a" /><Pend x={2} z={-4.6} c="#ffe0b0" /><Pend x={-5} z={-4.6} c="#ffe0b0" />
  </group>
);

// 13 紅葉のトンネル道: 赤とオレンジの並木・落ち葉の絨毯・ベンチ・街灯
const MapleTunnelWalk: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#d8a878" /><Box p={[0, 6, -34]} s={[120, 44, 0.5]} c="#d8ecf4" />
    {[-12, -8, -4].map((z, i) => <group key={z}><Tree x={-6.5} z={-6 + i * -3.4} s={2.2} c="#d8481a" /><Tree x={6.5} z={-6 + i * -3.4} s={2.2} c={["#e8a838", "#c8381a", "#e8681a"][i]} /></group>)}
    <Box p={[0, 0.03, -8]} s={[7, 0.06, 40]} c="#c89868" />{[0, 1, 2, 3, 4, 5, 6, 7].map((k) => <Sph key={k} p={[-2.6 + (k % 4) * 1.8, 0.07, -4 - k * 0.9]} r={0.26} c={["#e8681a", "#c8381a", "#e8a838"][k % 3]} sc={[1, 0.2, 1]} />)}
    <Bench x={-3.4} z={-6} w={2.6} /><Lamp x={3.6} z={-6.4} glow={0.2} /><Cloud x={-9} y={12} z={-28} s={2} frame={frame} />
  </group>
);

// 14 ジュースバー: 果物の並ぶカウンター・ミキサー・色とりどりのカップ・メニュー板
const JuiceBarCounter: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#f2f8ee" floor="#d8e0c8" trim="#6a9a5a" /><Ceil />
    <Box p={[0, 1.0, -6.4]} s={[13, 0.2, 1.8]} c="#e8d8b0" /><Box p={[0, 0.5, -6.4]} s={[13, 1, 1.6]} c="#5aa86a" />{[-4.6, -2.3, 0, 2.3, 4.6].map((x, i) => <group key={x}><Cyl p={[x, 1.4, -6.4]} rt={0.3} rb={0.22} h={0.7} c={["#ff8a3a", "#e8584a", "#f8d84a", "#7ac85a", "#c84a9a"][i]} op={0.9} /></group>)}
    <Box p={[7.6, 1.5, -6.6]} s={[0.7, 1, 0.7]} c="#d8d8de" /><Cyl p={[7.6, 2.4, -6.6]} rt={0.3} rb={0.38} h={0.9} c="#cfe8f6" />
    <Box p={[0, 4.6, -8.5]} s={[9, 3, 0.15]} c="#1e2e24" />{[0, 1, 2].map((k) => <Box key={k} p={[-2 + k * 0.4, 5.4 - k * 0.7, -8.4]} s={[3.6 - k * 0.3, 0.12, 0.02]} c="#f4f8e8" />)}{[-8, 8].map((x) => <Box key={x} p={[x, 2.6, -8.3]} s={[2.4, 4.4, 0.5]} c="#c8a070" />)}{[0, 1, 2].map((k) => <Sph key={k} p={[-8.6 + k * 0.8, 1.2 + k * 1.2, -7.9]} r={0.4} c={["#ff8a3a", "#e8584a", "#f8d84a"][k]} />)}<Pend x={-3} z={-4.6} c="#f4ffe8" /><Pend x={3} z={-4.6} c="#f4ffe8" />
  </group>
);

// 15 夜のローラーリンク: ミラーボール・光の床・手すり・ライトの帯
const RollerRinkDisco: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#1a1a3a" floor="#2a2a4a" trim="#6a2a8a" />
    {[0, 1, 2, 3, 4, 5, 6, 7].map((k) => <Box key={k} p={[-10.5 + k * 3, 0.03, -6.4 + (k % 2) * 1.6]} s={[2.8, 0.05, 1.5]} c={["#f87aa8", "#4ab0e0", "#f8d84a", "#7ac85a"][k % 4]} e={["#f87aa8", "#4ab0e0", "#f8d84a", "#7ac85a"][k % 4]} ei={0.6 + 0.4 * Math.sin(frame * 0.2 + k)} />)}
    <Cyl p={[0, 6.2, -5]} rt={0.02} h={3} c="#aaa" /><Sph p={[0, 4.6, -5]} r={0.9} c="#e8e8f4" e="#cfd8ff" ei={0.9} />{[0, 1, 2, 3, 4, 5].map((k) => <Sph key={k} p={[Math.cos(k + frame * 0.05) * 5, 3 + (k % 3) * 0.8, -9]} r={0.25} c={["#f87aa8", "#4ab0e0", "#f8d84a"][k % 3]} e={["#f87aa8", "#4ab0e0", "#f8d84a"][k % 3]} ei={1.2} />)}
    <Box p={[0, 0.9, -8.2]} s={[24, 0.1, 0.1]} c="#e8e8f4" />{[-10, -5, 0, 5, 10].map((x) => <Cyl key={x} p={[x, 0.45, -8.2]} rt={0.05} h={0.9} c="#e8e8f4" />)}<Box p={[-9, 2.6, -8.4]} s={[3, 1.6, 0.1]} c="#10101c" e="#4ab0e0" ei={0.5} />
  </group>
);

// 16 駅の切符売り場ホール: 路線図・券売機の列・時計・長い窓
const TicketHallStation: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#e8e4dc" floor="#b8b0a4" trim="#6a6a72" /><Ceil />
    <Box p={[-4, 4.6, -8.5]} s={[8, 3.4, 0.12]} c="#f8f8f4" />{[0, 1, 2, 3].map((k) => <Box key={k} p={[-6.6 + k * 1.8, 4.8 + (k % 2) * 0.4, -8.4]} s={[1.6, 0.1, 0.02]} c={["#e8584a", "#4a7ab8", "#5aa86a", "#f8a838"][k]} />)}
    <Cyl p={[7, 5.8, -8.3]} rt={0.8} h={0.15} c="#fff" rot={[1.57, 0, 0]} /><Box p={[7, 5.8, -8.2]} s={[0.08, 0.6, 0.04]} c="#2a2a30" />
    {[0, 1, 2, 3].map((k) => <group key={k}><Box p={[-9 + k * 2.2, 1.6, -7.6]} s={[1.6, 3.2, 0.9]} c="#c8d4e0" /><Box p={[-9 + k * 2.2, 2.2, -7.12]} s={[1.0, 0.8, 0.05]} c="#2a3a4a" e="#6aaaff" ei={0.5} /></group>)}
    <Box p={[7, 0.7, -6.4]} s={[2, 0.2, 1.2]} c="#8a7a68" /><Box p={[7, 0.35, -6.4]} s={[2, 0.7, 1]} c="#6a5a48" /><Win x={0} y={3.4} z={-8.7} w={0.1} h={0.1} c="#fff" e={0} /><Pend x={-3} z={-4.6} c="#fff8e8" /><Pend x={4} z={-4.6} c="#fff8e8" />
  </group>
);

// 17 展望タワーのロビー: 夜景の窓・双眼鏡・案内板・ベンチ
const ObservationTowerLobby: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Room wall="#1e2440" floor="#3a3a4a" trim="#6a7090" />
    <Box p={[0, 4.4, -8.6]} s={[22, 5.4, 0.1]} c="#0e1230" e="#1a2a5a" ei={0.4} /><Skyline z={-9.2} n={14} seed={4} c="#2a3258" lit={0.9} h0={1.6} /><Stars n={14} frame={frame} y0={5.4} z={-9.3} />
    {[-8, -4, 0, 4, 8].map((x) => <Box key={x} p={[x, 4.4, -8.5]} s={[0.15, 5.4, 0.15]} c="#6a7090" />)}<Box p={[0, 1.0, -8.2]} s={[22, 0.2, 0.9]} c="#3a4060" />
    {[-5, 5].map((x) => <group key={x}><Cyl p={[x, 0.8, -6.2]} rt={0.1} h={1.6} c="#8a8a92" /><Box p={[x, 1.8, -6.2]} s={[0.9, 0.5, 0.6]} c="#d8b84a" /><Cyl p={[x - 0.2, 1.8, -5.9]} rt={0.14} h={0.4} c="#2a2a30" rot={[1.57, 0, 0]} /></group>)}
    <Box p={[10, 2.6, -7.4]} s={[2.6, 3.4, 0.2]} c="#2a3258" /><Box p={[10, 2.8, -7.28]} s={[2.2, 2.6, 0.04]} c="#8ac0f0" e="#6aa0d8" ei={0.5} /><Box p={[0, 0.4, -4.6]} s={[4, 0.4, 1]} c="#6a4a3a" /><Pend x={-3} z={-4.6} c="#c8d4ff" /><Pend x={3} z={-4.6} c="#c8d4ff" />
  </group>
);

// 18 夜の港のクレーン: 巨大クレーン・コンテナ・海面の灯り・月
const HarborCraneNight: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#4a4e58" /><Box p={[0, 7, -32]} s={[120, 44, 0.5]} c="#101638" /><Stars n={30} frame={frame} y0={12} /><Moon x={-10} y={13} />
    <Box p={[0, 0.2, -14]} s={[60, 0.3, 14]} c="#1a2a5a" op={0.9} />{[0, 1, 2, 3, 4].map((k) => <Box key={k} p={[-10 + k * 4.6, 0.38, -14]} s={[0.8, 0.04, 8]} c="#ffd890" e="#ffd890" ei={0.6} op={0.7} />)}
    {[-8, -2].map((x, i) => <Box key={x} p={[x, 1.2 + (i % 2) * 0.1, -9.4]} s={[3.2, 2.4, 1.8]} c={["#e8584a", "#4a7ab8"][i]} />)}<Box p={[-5, 3.6, -9.4]} s={[3.2, 2.4, 1.8]} c="#5aa86a" />
    <Box p={[8, 5, -10]} s={[0.5, 10, 0.5]} c="#c8c8d0" /><Box p={[12, 5, -10]} s={[0.5, 10, 0.5]} c="#c8c8d0" /><Box p={[6, 10.2, -10]} s={[18, 0.6, 0.6]} c="#d8302a" /><Box p={[11, 10.8, -10]} s={[0.15, 1.2, 0.15]} c="#c8c8d0" /><Sph p={[3, 10.2, -10]} r={0.25} c="#ff3a2a" e="#ff3a2a" ei={Math.sin(frame * 0.2) > 0 ? 1.4 : 0.2} />
    <Lamp x={-6} z={-5.4} glow={0.7} /><Lamp x={5} z={-5.4} glow={0.7} /><Box p={[0, 0.8, -4.2]} s={[24, 0.12, 0.12]} c="#c8c8d0" />
  </group>
);

export const P21_PLACES = ["sidewalk_cafe_autumn", "boutique_clothes_rack", "hair_salon_mirror", "office_stairwell_window", "shoe_store_bench", "coffee_roastery_bar", "stone_steps_alley", "campus_clock_tower_gate", "chapel_courtyard", "skate_park_dusk", "gift_wrapping_counter", "tailor_shop_window", "maple_tunnel_walk", "juice_bar_counter", "roller_rink_disco", "ticket_hall_station", "observation_tower_lobby", "harbor_crane_night"] as const;
export type P21Place = (typeof P21_PLACES)[number];

type Look = { bg: string; fog: string; amb: number; ambColor: string; dir: number; dirColor: string; dirPos: V3 };
const NIGHT = (bg: string, amb = 0.95): Look => ({ bg, fog: bg, amb, ambColor: "#b0b8ff", dir: 1.1, dirColor: "#dfe4ff", dirPos: [0, 8, 12] });
const INDOOR = (bg: string, ambColor: string, dirColor: string): Look => ({ bg, fog: bg, amb: 1.0, ambColor, dir: 1.0, dirColor, dirPos: [0, 7, 11] });
const DAY = (bg: string, fog: string): Look => ({ bg, fog, amb: 1.0, ambColor: "#ffffff", dir: 1.4, dirColor: "#fff6e0", dirPos: [-6, 12, 10] });
const DUSK = (bg: string): Look => ({ bg, fog: bg, amb: 1.0, ambColor: "#ffd8c0", dir: 1.2, dirColor: "#ffc890", dirPos: [-8, 6, 10] });
export const P21_LOOK: Record<P21Place, Look> = {
  sidewalk_cafe_autumn: DAY("#cfe6f4", "#e4f2fa"),
  boutique_clothes_rack: INDOOR("#f6eee8", "#fff6ee", "#ffffff"),
  hair_salon_mirror: INDOOR("#eef0f2", "#f4faff", "#ffffff"),
  office_stairwell_window: INDOOR("#e4e8ea", "#f4f8fc", "#ffffff"),
  shoe_store_bench: INDOOR("#f2ece4", "#fff4e4", "#ffffff"),
  coffee_roastery_bar: INDOOR("#d8c8b4", "#ffe4c0", "#ffd8a0"),
  stone_steps_alley: DAY("#e0eef6", "#eef6fa"),
  campus_clock_tower_gate: DAY("#bfe4f8", "#e0f2fc"),
  chapel_courtyard: DAY("#c8e4f6", "#e4f2fa"),
  skate_park_dusk: DUSK("#f0a07a"),
  gift_wrapping_counter: INDOOR("#fbeee8", "#fff2ea", "#ffffff"),
  tailor_shop_window: INDOOR("#e8e0d4", "#fff0dc", "#ffe8c8"),
  maple_tunnel_walk: DAY("#d8ecf4", "#f0e4d0"),
  juice_bar_counter: INDOOR("#f2f8ee", "#f8fff0", "#ffffff"),
  roller_rink_disco: NIGHT("#1a1a3a", 1.0),
  ticket_hall_station: INDOOR("#e8e4dc", "#fffaf0", "#ffffff"),
  observation_tower_lobby: NIGHT("#1e2440", 1.05),
  harbor_crane_night: NIGHT("#101638", 1.05),
};
export const Backdrop21: React.FC<{ place: P21Place; frame: number }> = ({ place, frame }) => {
  switch (place) {
    case "sidewalk_cafe_autumn": return <SidewalkCafeAutumn frame={frame} />;
    case "boutique_clothes_rack": return <BoutiqueClothesRack frame={frame} />;
    case "hair_salon_mirror": return <HairSalonMirror frame={frame} />;
    case "office_stairwell_window": return <OfficeStairwellWindow frame={frame} />;
    case "shoe_store_bench": return <ShoeStoreBench frame={frame} />;
    case "coffee_roastery_bar": return <CoffeeRoasteryBar frame={frame} />;
    case "stone_steps_alley": return <StoneStepsAlley frame={frame} />;
    case "campus_clock_tower_gate": return <CampusClockTowerGate frame={frame} />;
    case "chapel_courtyard": return <ChapelCourtyard frame={frame} />;
    case "skate_park_dusk": return <SkateParkDusk frame={frame} />;
    case "gift_wrapping_counter": return <GiftWrappingCounter frame={frame} />;
    case "tailor_shop_window": return <TailorShopWindow frame={frame} />;
    case "maple_tunnel_walk": return <MapleTunnelWalk frame={frame} />;
    case "juice_bar_counter": return <JuiceBarCounter frame={frame} />;
    case "roller_rink_disco": return <RollerRinkDisco frame={frame} />;
    case "ticket_hall_station": return <TicketHallStation frame={frame} />;
    case "observation_tower_lobby": return <ObservationTowerLobby frame={frame} />;
    case "harbor_crane_night": return <HarborCraneNight frame={frame} />;
  }
};
