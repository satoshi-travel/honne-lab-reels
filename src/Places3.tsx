// 20261205_001「見つめ合い」用の場所セット(18か所・すべて別の場所)。
// ルール: 1カットごとに別の場所。各場所は「何が見えるか」を決めて作る(空・遠景・中景・手前の小道具・人の気配)。
import React from "react";
import { Box, Cyl, Sph, Cone, Ground, Tree, Hedge, Bench, Vending, Bin, Lamp, Kiosk, Bunting, Fence, Cloud, Crowd, sunnySky, farHills } from "./Places2";

type V3 = [number, number, number];
const mod = (a: number, n: number) => ((a % n) + n) % n;
const rnd = (i: number) => mod(Math.sin(i * 127.1 + 311.7) * 43758.5453, 1);

// ---------- 共通の小部品 ----------
const Bld: React.FC<{ x: number; z: number; w: number; h: number; d?: number; c: string; wc?: string; lit?: number; roof?: string }> = ({ x, z, w, h, d = 3.5, c, wc = "#bfe0ff", lit = 0, roof }) => {
  const cols = Math.max(1, Math.floor(w / 1.3));
  const rows = Math.max(1, Math.floor((h - 1) / 1.5));
  return (
    <group position={[x, 0, z]}>
      <Box p={[0, h / 2, 0]} s={[w, h, d]} c={c} />
      {roof && <Box p={[0, h + 0.15, 0]} s={[w + 0.3, 0.3, d + 0.3]} c={roof} />}
      {Array.from({ length: rows }).map((_, r) =>
        Array.from({ length: cols }).map((__, k) => (
          <Box key={r * 100 + k} p={[-w / 2 + (k + 0.5) * (w / cols), 1.4 + r * 1.5, d / 2 + 0.02]} s={[0.7, 0.8, 0.04]} c={wc} e={lit ? "#ffd98a" : "#000000"} ei={lit ? (((r * 7 + k * 3) % 3) === 0 ? 0.15 : lit) : 0} />
        ))
      )}
    </group>
  );
};
const Skyline: React.FC<{ z: number; n?: number; seed?: number; c?: string; lit?: number; h0?: number }> = ({ z, n = 12, seed = 0, c = "#8a93b8", lit = 0, h0 = 6 }) => (
  <group>
    {Array.from({ length: n }).map((_, i) => (
      <Bld key={i} x={-34 + i * (68 / n) + rnd(i * 5 + seed) * 2} z={z - rnd(i + seed * 2) * 4} w={3 + rnd(i + seed) * 3} h={h0 + rnd(i * 3 + seed) * 10} d={3} c={c} wc={lit ? "#ffe9a8" : "#dbe8ff"} lit={lit} />
    ))}
  </group>
);
const Stars: React.FC<{ n?: number; frame: number; y0?: number; z?: number }> = ({ n = 50, frame, y0 = 9, z = -42 }) => (
  <group>
    {Array.from({ length: n }).map((_, i) => (
      <Sph key={i} p={[-34 + rnd(i) * 68, y0 + rnd(i * 3 + 1) * 22, z - rnd(i * 7) * 6]} r={0.12 + rnd(i * 5) * 0.1} c="#ffffff" e="#ffffff" ei={1.2 + Math.sin(frame * 0.1 + i) * 0.7} />
    ))}
  </group>
);
const Moon: React.FC<{ x: number; y: number }> = ({ x, y }) => <Sph p={[x, y, -44]} r={2.4} c="#fff8d8" e="#fff2b0" ei={1.4} />;
const Lantern: React.FC<{ x: number; y: number; z: number; c?: string; s?: number }> = ({ x, y, z, c = "#ff5a4a", s = 1 }) => (
  <group position={[x, y, z]} scale={s}>
    <Cyl p={[0, 0.35, 0]} rt={0.01} h={0.5} c="#444" seg={4} />
    <Sph p={[0, 0, 0]} r={0.32} c={c} sc={[0.9, 1.15, 0.9]} e={c} ei={1.5} />
    <Cyl p={[0, 0.34, 0]} rt={0.12} h={0.06} c="#2a2a2a" />
    <Cyl p={[0, -0.36, 0]} rt={0.1} h={0.06} c="#2a2a2a" />
  </group>
);
const Planter: React.FC<{ x: number; z: number; c?: string; s?: number }> = ({ x, z, c = "#5fae5a", s = 1 }) => (
  <group position={[x, 0, z]} scale={s}>
    <Cyl p={[0, 0.3, 0]} rt={0.34} rb={0.26} h={0.6} c="#b86a46" />
    <Sph p={[0, 0.85, 0]} r={0.5} c={c} />
    <Sph p={[0.25, 1.1, 0.05]} r={0.3} c={c} />
  </group>
);
const Bicycle: React.FC<{ x: number; z: number; ry?: number; c?: string; basket?: boolean }> = ({ x, z, ry = 0, c = "#e24a5a", basket }) => (
  <group position={[x, 0, z]} rotation={[0, ry, 0]}>
    {[-0.6, 0.6].map((dx) => (
      <mesh key={dx} position={[dx, 0.38, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.36, 0.04, 8, 18]} />
        <meshStandardMaterial color="#2a2a2a" />
      </mesh>
    ))}
    <Box p={[0, 0.7, 0]} s={[1.1, 0.06, 0.06]} c={c} />
    <Box p={[-0.35, 0.55, 0]} s={[0.06, 0.4, 0.06]} c={c} rot={[0, 0, 0.5]} />
    <Box p={[0.5, 0.95, 0]} s={[0.06, 0.5, 0.06]} c={c} />
    <Box p={[0.5, 1.2, 0]} s={[0.05, 0.05, 0.5]} c="#333" />
    <Box p={[-0.45, 0.95, 0]} s={[0.35, 0.07, 0.2]} c="#333" />
    {basket && <Box p={[0.75, 0.95, 0]} s={[0.3, 0.25, 0.4]} c="#c89a5a" />}
  </group>
);
const Car: React.FC<{ x: number; z: number; c: string; ry?: number; lights?: boolean }> = ({ x, z, c, ry = 0, lights }) => (
  <group position={[x, 0, z]} rotation={[0, ry, 0]}>
    <Box p={[0, 0.6, 0]} s={[3.2, 0.8, 1.5]} c={c} />
    <Box p={[-0.1, 1.2, 0]} s={[1.8, 0.6, 1.3]} c={c} />
    <Box p={[-0.1, 1.22, 0]} s={[1.6, 0.45, 1.34]} c="#bfe0f5" e={lights ? "#ffe9a8" : "#000000"} ei={lights ? 0.4 : 0} />
    {[-1, 1].map((sx) => [-1, 1].map((sz) => <Cyl key={sx * 3 + sz} p={[sx * 1.0, 0.28, sz * 0.78]} rt={0.3} h={0.2} c="#222" rot={[Math.PI / 2, 0, 0]} />))}
    <Box p={[1.62, 0.65, 0.45]} s={[0.05, 0.18, 0.28]} c="#fff6c8" e="#fff2a0" ei={lights ? 2 : 0.3} />
    <Box p={[1.62, 0.65, -0.45]} s={[0.05, 0.18, 0.28]} c="#fff6c8" e="#fff2a0" ei={lights ? 2 : 0.3} />
  </group>
);
const Stripe: React.FC<{ x: number; y: number; z: number; w: number; h?: number; c: string; e?: number }> = ({ x, y, z, w, h = 0.25, c, e = 0 }) => (
  <Box p={[x, y, z]} s={[w, h, 0.06]} c={c} e={c} ei={e} />
);

// ---------- 1) 朝の駅の改札前 ----------
const StationGate: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#d6d0c4" />
    {Array.from({ length: 12 }).map((_, i) => <Box key={i} p={[-22 + i * 4, 0.02, -3]} s={[0.05, 0.02, 14]} c="#c4bdae" />)}
    {sunnySky(frame)}
    {farHills("#9ccf9a", "#88c08a")}
    {/* 駅舎 */}
    <Box p={[0, 3.6, -11]} s={[26, 7.2, 3]} c="#f1e8d6" />
    <Box p={[0, 7.4, -11]} s={[27, 0.5, 3.4]} c="#7a6a5a" />
    {[-9, -3, 3, 9].map((x) => <Box key={x} p={[x, 3.4, -9.45]} s={[3.2, 4.4, 0.1]} c="#bfe0f5" e="#9ad0ff" ei={0.3} />)}
    <Cyl p={[0, 6.0, -9.4]} rt={1.0} h={0.15} c="#ffffff" rot={[Math.PI / 2, 0, 0]} />
    <Box p={[0, 6.0, -9.3]} s={[0.07, 0.8, 0.05]} c="#222" />
    <Box p={[0.25, 6.1, -9.3]} s={[0.6, 0.06, 0.05]} c="#222" rot={[0, 0, 0.6]} />
    {/* 改札機 */}
    {[-5.4, -3.6, -1.8, 1.8, 3.6, 5.4].map((x, i) => (
      <group key={x} position={[x, 0, -4.6]}>
        <Box p={[0, 0.6, 0]} s={[0.5, 1.2, 1.4]} c="#9aa0ae" />
        <Box p={[0, 1.25, 0]} s={[0.4, 0.12, 1.2]} c="#2f6fd0" e="#5fa0ff" ei={0.6} />
        <Box p={[0, 1.0, 0.72]} s={[0.04, 0.4, 0.04]} c={i % 2 ? "#3ad06a" : "#e24a5a"} e={i % 2 ? "#3ad06a" : "#e24a5a"} ei={1.2} />
      </group>
    ))}
    {/* 時刻表・案内板 */}
    <Box p={[-7, 1.4, -4]} s={[0.12, 2.8, 0.12]} c="#555" />
    <Box p={[-7, 2.6, -3.95]} s={[2.4, 1.4, 0.12]} c="#1c2a44" />
    {[0, 1, 2, 3].map((r) => <Stripe key={r} x={-7} y={3.0 - r * 0.28} z={-3.87} w={2.0} h={0.1} c={["#ffd45e", "#7fe08a", "#7fd8ff", "#ff9ac0"][r]} e={0.8} />)}
    <Vending x={7.4} z={-4} c="#4aa0e2" />
    <Vending x={8.5} z={-4} c="#e24a5a" />
    <Bin x={6.4} z={-3.6} />
    <Planter x={-8.4} z={-3.2} />
    <Crowd frame={frame} range={14} guests={[{ x: -8, z: -6.8, dir: 1, speed: 0.016 }, { x: 6, z: -7.4, dir: -1, speed: 0.014, s: 0.9 }, { x: -2, z: -8, dir: 1, speed: 0.011, s: 0.7 }, { x: 4, z: -6.2, ry: Math.PI, s: 1.0 }]} />
    <Tree x={-12} z={-8} s={1.4} />
    <Tree x={12.5} z={-8.5} s={1.3} c="#6cbf62" />
  </group>
);

// ---------- 2) 電車の中 ----------
const TrainInside: React.FC<{ frame: number }> = ({ frame }) => {
  const off = (frame * 0.18) % 16;
  return (
    <group>
      <Box p={[0, -0.05, -3]} s={[40, 0.1, 18]} c="#8e93a6" />
      <Box p={[0, 5.2, -3]} s={[40, 0.2, 18]} c="#f4f4f8" />
      <Box p={[0, 3.0, -4.9]} s={[40, 6, 0.2]} c="#e9ecf2" />
      {/* 窓と外の景色(流れる) */}
      <Box p={[0, 3.0, -5.2]} s={[40, 1.9, 0.1]} c="#a8dcf8" />
      {Array.from({ length: 7 }).map((_, i) => {
        const x = mod(i * 6 - off * 2 + 20, 42) - 21;
        return <Bld key={i} x={x} z={-5.6} w={3.2 + rnd(i) * 2} h={2 + rnd(i * 3) * 3} d={1} c={["#e8c7a8", "#c7b6c9", "#d9a88f", "#b9c0d6"][i % 4]} wc="#ffffff" />;
      })}
      {Array.from({ length: 9 }).map((_, i) => <Box key={i} p={[-18 + i * 4.5, 1.9, -4.72]} s={[1.4, 3.4, 0.16]} c="#e9ecf2" />)}
      <Box p={[0, 1.0, -4.72]} s={[40, 1.4, 0.16]} c="#d8dde8" />
      <Box p={[0, 4.4, -4.72]} s={[40, 0.9, 0.16]} c="#e9ecf2" />
      {/* 路線図と広告 */}
      <Box p={[-4, 4.4, -4.62]} s={[5.4, 0.55, 0.05]} c="#ffffff" />
      {Array.from({ length: 8 }).map((_, i) => <Sph key={i} p={[-6.4 + i * 0.7, 4.4, -4.58]} r={0.09} c={i === 3 ? "#e24a5a" : "#3b8be0"} />)}
      <Box p={[4.5, 4.4, -4.62]} s={[3.6, 0.6, 0.05]} c="#ffd45e" />
      <Box p={[8.5, 4.4, -4.62]} s={[2.4, 0.6, 0.05]} c="#ff9ac0" />
      {/* 長いシート */}
      {Array.from({ length: 5 }).map((_, i) => (
        <group key={i} position={[-14 + i * 7, 0, -3.9]}>
          <Box p={[0, 0.55, 0]} s={[6.6, 0.3, 1.0]} c={["#3b8be0", "#2f74c4"][i % 2]} />
          <Box p={[0, 1.15, -0.45]} s={[6.6, 0.9, 0.15]} c={["#2f74c4", "#3b8be0"][i % 2]} />
          <Box p={[0, 0.2, 0.1]} s={[6.6, 0.4, 0.7]} c="#6a6e80" />
        </group>
      ))}
      {/* 手すりとつり革(ゆれる) */}
      <Cyl p={[0, 4.0, -1.4]} rt={0.05} h={40} c="#c9ccd6" rot={[0, 0, Math.PI / 2]} />
      {Array.from({ length: 16 }).map((_, i) => (
        <group key={i} position={[-15 + i * 2, 4.0, -1.4]} rotation={[0, 0, Math.sin(frame * 0.09 + i * 0.5) * 0.05]}>
          <Cyl p={[0, -0.35, 0]} rt={0.01} h={0.7} c="#999" seg={4} />
          <mesh position={[0, -0.8, 0]}><torusGeometry args={[0.16, 0.025, 6, 14]} /><meshStandardMaterial color="#f2c14e" /></mesh>
        </group>
      ))}
      {[-4.5, 4.5].map((x) => <Cyl key={x} p={[x, 2.4, -1.6]} rt={0.05} h={4.8} c="#c9ccd6" />)}
      <Box p={[0, 4.95, -2]} s={[34, 0.08, 0.3]} c="#ffffff" e="#ffffff" ei={0.8} />
      <Crowd frame={frame} guests={[{ x: -6.5, z: -2.6, ry: 0.3, s: 1.0 }, { x: 6.8, z: -2.8, ry: -0.3, s: 0.95 }, { x: 9.5, z: -2.4, ry: -0.4, s: 1.0 }]} />
    </group>
  );
};

// ---------- 3) 本屋さん ----------
const Bookstore: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Box p={[0, -0.05, -4]} s={[44, 0.1, 22]} c="#b88a5a" />
    {Array.from({ length: 10 }).map((_, i) => <Box key={i} p={[-18 + i * 4, 0.01, -4]} s={[0.05, 0.02, 22]} c="#a07848" />)}
    <Box p={[0, 3.2, -9]} s={[44, 6.4, 0.3]} c="#efe2cc" />
    <Box p={[0, 5.9, -4]} s={[44, 0.2, 22]} c="#f6efe0" />
    {/* 奥の大きな本棚 */}
    <Box p={[0, 2.6, -8.5]} s={[24, 5.2, 0.7]} c="#6e4a2c" />
    {Array.from({ length: 5 }).map((_, r) => (
      <group key={r}>
        <Box p={[0, 0.5 + r * 1.0, -8.1]} s={[23.4, 0.08, 0.8]} c="#4f3320" />
        {Array.from({ length: 22 }).map((__, k) => {
          const h = 0.6 + rnd(r * 31 + k) * 0.3;
          return <Box key={k} p={[-11 + k * 1.06 + rnd(k + r) * 0.2, 0.55 + r * 1.0 + h / 2, -8.0]} s={[0.3 + rnd(k * 3 + r) * 0.4, h, 0.5]} c={["#e24a5a", "#3b8be0", "#f2c14e", "#6cc08b", "#b58be8", "#ff8a5e", "#f4f0e6", "#5ec7d6"][(k * 3 + r * 5) % 8]} />;
        })}
      </group>
    ))}
    <Box p={[0, 5.4, -8.0]} s={[8, 0.7, 0.1]} c="#fff2c8" e="#ffe6a0" ei={0.5} />
    {/* 横の棚 */}
    {[-7.5, 7.5].map((x, s) => (
      <group key={x} position={[x, 0, -3.6]}>
        <Box p={[0, 1.2, 0]} s={[0.8, 2.4, 3.4]} c="#7a5230" />
        {[0, 1, 2].map((r) => Array.from({ length: 7 }).map((__, k) => (
          <Box key={r * 10 + k} p={[s ? -0.42 : 0.42, 0.5 + r * 0.7, -1.4 + k * 0.45]} s={[0.1, 0.5, 0.3]} c={["#ff9ac0", "#7fd8ff", "#ffd45e", "#7fe08a", "#b69cff"][(k + r) % 5]} />
        )))}
      </group>
    ))}
    {/* 平台(新刊) */}
    <group position={[4.2, 0, -2.6]}>
      <Box p={[0, 0.55, 0]} s={[2.6, 0.1, 1.6]} c="#8a5a34" />
      <Box p={[0, 0.27, 0]} s={[2.4, 0.55, 1.4]} c="#6e4a2c" />
      {[-0.8, 0, 0.8].map((x, i) => (
        <group key={i}>
          <Box p={[x, 0.8, 0]} s={[0.6, 0.4, 0.8]} c={["#ff8a5e", "#5ec7d6", "#f2c14e"][i]} />
          <Box p={[x, 1.05, 0]} s={[0.55, 0.1, 0.75]} c="#fff" />
        </group>
      ))}
    </group>
    {/* はしご */}
    {[-1, 1].map((s) => <Box key={s} p={[-2.7 + s * 0.3, 2.0, -7.6]} s={[0.06, 4.2, 0.06]} c="#a07848" rot={[0.08, 0, 0]} />)}
    {[0.8, 1.6, 2.4, 3.2].map((y) => <Box key={y} p={[-2.7, y, -7.55]} s={[0.6, 0.05, 0.08]} c="#a07848" />)}
    {/* ペンダントライト */}
    {[-5, 0, 5].map((x) => (
      <group key={x}>
        <Cyl p={[x, 5.1, -3]} rt={0.01} h={1.6} c="#444" seg={4} />
        <Cone p={[x, 4.2, -3]} r={0.5} h={0.4} c="#2f6a4a" />
        <Sph p={[x, 4.05, -3]} r={0.2} c="#fff2c2" e="#ffd37a" ei={2.2} />
      </group>
    ))}
    <Box p={[-2, 0.02, -2.4]} s={[4, 0.03, 2.6]} c="#a23a3a" />
    <Crowd frame={frame} guests={[{ x: -5.6, z: -6.6, ry: Math.PI, s: 1.0 }, { x: 8.8, z: -5.8, ry: Math.PI - 0.5, s: 0.95 }, { x: -9.5, z: -2.6, ry: 0.9, s: 0.9 }]} />
  </group>
);

// ---------- 4) 商店街(アーケード) ----------
const Shotengai: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#b5aca0" />
    {Array.from({ length: 14 }).map((_, i) => <Box key={i} p={[-24 + i * 3.6, 0.02, -4]} s={[0.05, 0.02, 18]} c="#a19888" />)}
    {Array.from({ length: 5 }).map((_, i) => <Box key={i} p={[0, 0.02, -1 - i * 2.6]} s={[60, 0.02, 0.05]} c="#a19888" />)}
    {/* 屋根のアーチ */}
    <Box p={[0, 7.2, -5]} s={[50, 0.2, 18]} c="#cfe4f0" op={0.55} />
    {[-4, -8, -12].map((z) => <Box key={z} p={[0, 7.0, z]} s={[50, 0.18, 0.25]} c="#6a7080" />)}
    {[-16, -8, 0, 8, 16].map((x) => <Box key={x} p={[x, 7.0, -5]} s={[0.2, 0.18, 16]} c="#6a7080" />)}
    {/* 店が並ぶ */}
    {[-9.6, -4.8, 0, 4.8, 9.6].map((x, i) => (
      <group key={x} position={[x, 0, -7]}>
        <Box p={[0, 2.4, 0]} s={[4.6, 4.8, 1.6]} c={["#f7d9c4", "#d9e8c4", "#f4e4a8", "#cfe0f2", "#f2c8d4"][i]} />
        <Box p={[0, 1.4, 0.82]} s={[3.6, 1.8, 0.06]} c="#fff6dc" e="#ffe9a8" ei={0.4} />
        <Box p={[0, 3.35, 1.1]} s={[4.6, 0.12, 1.0]} c={["#e24a5a", "#3a9a5a", "#e2a23a", "#3b8be0", "#d05a9a"][i]} rot={[0.45, 0, 0]} />
        <Box p={[0, 4.4, 0.85]} s={[3.0, 0.7, 0.08]} c="#3a2a22" />
        <Box p={[0, 4.4, 0.9]} s={[2.7, 0.5, 0.05]} c="#fff2c8" e="#fff2a0" ei={0.5} />
        {i === 0 && [-1.2, 0, 1.2].map((dx, k) => <Sph key={k} p={[dx, 0.55, 1.5]} r={0.3} c={["#e24a5a", "#f2a33a", "#6cc04a"][k]} />)}
        {i === 2 && [-1.2, 0, 1.2].map((dx, k) => <Box key={k} p={[dx, 0.4, 1.5]} s={[0.8, 0.6, 0.6]} c="#c89a5a" />)}
      </group>
    ))}
    {/* 提灯と旗 */}
    {Array.from({ length: 9 }).map((_, i) => <Lantern key={i} x={-10 + i * 2.5} y={5.5 - Math.sin((i / 8) * Math.PI) * 0.3} z={-2.6} c={i % 2 ? "#ff5a4a" : "#ffd45e"} s={0.8} />)}
    <Bunting x1={-12} x2={12} y={6.2} z={-1.6} sag={0.8} n={26} />
    <Bicycle x={6.4} z={-3.8} basket />
    <Bicycle x={-6.8} z={-4.2} ry={Math.PI} c="#3b8be0" />
    <Vending x={-3.6} z={-5.6} c="#ffd45e" />
    <Crowd frame={frame} range={14} guests={[{ x: -10, z: -4.6, dir: 1, speed: 0.013 }, { x: 4, z: -5.0, dir: -1, speed: 0.012, s: 0.9 }, { x: 11, z: -3.4, dir: -1, speed: 0.01, s: 0.75 }, { x: 0, z: -5.2, dir: 1, speed: 0.009, s: 0.65 }]} />
  </group>
);

// ---------- 5) パン屋さんの店先 ----------
const Bakery: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#c9b8a4" />
    {Array.from({ length: 24 }).map((_, i) => <Box key={i} p={[-12 + i, 0.02, -3]} s={[0.04, 0.02, 10]} c="#b8a58e" />)}
    {sunnySky(frame)}
    {farHills("#a8d49a", "#92c68a")}
    <Box p={[0, 3, -6]} s={[17, 6, 2.6]} c="#f7c9cf" />
    <Box p={[0, 6.2, -6]} s={[17.5, 0.5, 3]} c="#a86a4a" />
    <Box p={[-3.5, 1.9, -4.66]} s={[6, 2.6, 0.08]} c="#fff2dc" e="#ffe6b8" ei={0.5} />
    <Box p={[-3.5, 3.3, -4.7]} s={[6.4, 0.2, 0.1]} c="#a86a4a" />
    <Box p={[-3.5, 0.6, -4.62]} s={[6.4, 0.9, 0.12]} c="#a86a4a" />
    {/* ガラスの向こうのパン */}
    {Array.from({ length: 8 }).map((_, i) => <Sph key={i} p={[-6 + i * 0.8, 1.35, -4.5]} r={0.26} c={["#c8843a", "#d99a4a", "#b06a2a"][i % 3]} sc={[1.2, 0.8, 1]} />)}
    {Array.from({ length: 5 }).map((_, i) => <Cyl key={i} p={[-5.4 + i * 1.1, 2.1, -4.5]} rt={0.14} h={1.0} c="#d9a04a" rot={[0, 0, 1.2]} />)}
    {/* ドア */}
    <Box p={[3.6, 1.5, -4.66]} s={[1.8, 3.0, 0.1]} c="#7a4a2a" />
    <Box p={[3.6, 1.9, -4.6]} s={[1.2, 1.4, 0.05]} c="#fff2dc" e="#ffe6b8" ei={0.5} />
    <Sph p={[4.3, 1.4, -4.55]} r={0.07} c="#e8c26a" />
    {/* ひさし */}
    {Array.from({ length: 12 }).map((_, i) => <Box key={i} p={[-7.2 + i * 1.2, 3.9, -3.7]} s={[1.2, 0.1, 1.9]} c={i % 2 ? "#ffffff" : "#e24a5a"} rot={[0.4, 0, 0]} />)}
    <Box p={[-1, 5.0, -4.6]} s={[4.2, 1.0, 0.1]} c="#fff7e0" />
    <Sph p={[-1, 5.0, -4.52]} r={0.3} c="#d99a4a" sc={[1.4, 0.8, 0.3]} />
    {/* 黒板の看板 */}
    <group position={[-8.2, 0, -2.4]}>
      <Box p={[0, 0.7, 0]} s={[1.1, 1.4, 0.08]} c="#2a3a34" rot={[-0.12, 0, 0]} />
      <Box p={[0, 0.7, 0.04]} s={[0.9, 0.2, 0.02]} c="#ffffff" />
      <Box p={[0, 0.4, 0.04]} s={[0.7, 0.1, 0.02]} c="#ffd45e" />
    </group>
    <Bicycle x={7.4} z={-3.2} ry={-0.3} c="#6cc08b" basket />
    <Planter x={6} z={-4.2} />
    <Planter x={-7.5} z={-4.3} c="#7fd08a" s={0.9} />
    <Tree x={-11} z={-5} s={1.3} c="#f2a0b8" />
    <Tree x={11.5} z={-5} s={1.2} />
    <Crowd frame={frame} guests={[{ x: 2.2, z: -3.2, ry: 0.2, s: 0.95 }, { x: 5.2, z: -3.4, ry: -0.2, s: 0.9 }, { x: -9.5, z: -3.2, ry: 0.4, s: 0.85 }]} />
  </group>
);

// ---------- 6) 花屋さん ----------
const FlowerShop: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#d8cfc0" />
    {Array.from({ length: 12 }).map((_, i) => <Box key={i} p={[0, 0.02, -2.4 - i * 0.9]} s={[40, 0.02, 0.05]} c="#c7bda9" />)}
    {sunnySky(frame)}
    {farHills("#9fd49a", "#8cc68a")}
    <Box p={[0, 3, -7]} s={[19, 6, 2.4]} c="#cfe8d8" />
    <Box p={[0, 3.6, -5.76]} s={[8, 3.6, 0.1]} c="#fff6ee" e="#ffffff" ei={0.25} />
    <Box p={[-6.5, 3.2, -5.76]} s={[2.4, 2.6, 0.08]} c="#bfe0f5" />
    <Box p={[6.5, 3.2, -5.76]} s={[2.4, 2.6, 0.08]} c="#bfe0f5" />
    {/* 緑のひさし */}
    {Array.from({ length: 14 }).map((_, i) => <Box key={i} p={[-7.8 + i * 1.2, 4.6, -5.0]} s={[1.2, 0.1, 1.9]} c={i % 2 ? "#3a9a5a" : "#2f7a48"} rot={[0.35, 0, 0]} />)}
    <Box p={[0, 5.5, -5.7]} s={[5, 0.9, 0.12]} c="#3a2a22" />
    <Box p={[0, 5.5, -5.62]} s={[4.6, 0.65, 0.05]} c="#ffd0e0" />
    {/* 段になった花棚 */}
    {[0, 1, 2].map((st) => (
      <group key={st}>
        <Box p={[0, 0.35 + st * 0.55, -4.4 - st * 0.3]} s={[11 - st, 0.14, 0.9]} c="#a07848" />
        <Box p={[0, 0.17 + st * 0.27, -4.4 - st * 0.3]} s={[10.8 - st, 0.35 + st * 0.55, 0.8]} c="#8a6038" />
        {Array.from({ length: 9 - st }).map((__, k) => (
          <group key={k} position={[-4.2 + st * 0.5 + k * 1.0, 0.42 + st * 0.55, -4.4 - st * 0.3]}>
            <Cyl p={[0, 0.2, 0]} rt={0.24} rb={0.2} h={0.4} c="#8aa0b8" />
            {[0, 1, 2, 3].map((q) => <Sph key={q} p={[(q - 1.5) * 0.14, 0.55 + rnd(k + q + st) * 0.25, (q % 2) * 0.08]} r={0.15} c={["#ff6f9a", "#ffd45e", "#ffffff", "#b69cff", "#ff9a5e", "#ff4a6a"][(k + q + st) % 6]} />)}
          </group>
        ))}
      </group>
    ))}
    {/* つるした鉢 */}
    {[-5, -2, 2, 5].map((x, i) => (
      <group key={x}>
        <Cyl p={[x, 4.2, -5.0]} rt={0.01} h={0.8} c="#555" seg={4} />
        <Sph p={[x, 3.7, -5.0]} r={0.4} c="#5fae5a" sc={[1, 0.7, 1]} />
        {[0, 1, 2].map((q) => <Sph key={q} p={[x + (q - 1) * 0.22, 3.85, -4.85]} r={0.12} c={["#ff6f9a", "#ffd45e", "#b69cff"][(q + i) % 3]} />)}
      </group>
    ))}
    {/* 木箱とバケツ */}
    {[-8.4, 8.4].map((x, i) => (
      <group key={x} position={[x, 0, -3.8]}>
        <Box p={[0, 0.3, 0]} s={[1.2, 0.6, 0.9]} c="#b9824f" />
        {[0, 1, 2].map((q) => <Sph key={q} p={[(q - 1) * 0.34, 0.75, 0]} r={0.22} c={["#ff6f9a", "#ffffff", "#ffd45e"][(q + i) % 3]} />)}
      </group>
    ))}
    <Bunting x1={-9} x2={9} y={6.4} z={-4.2} sag={0.6} n={20} />
    <Crowd frame={frame} guests={[{ x: 9.8, z: -2.8, ry: -0.5, s: 0.9 }, { x: -10, z: -3.0, ry: 0.5, s: 0.95 }]} />
  </group>
);

// ---------- 7) 映画館のロビー ----------
const CinemaLobby: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Box p={[0, -0.05, -4]} s={[44, 0.1, 22]} c="#5a1a2a" />
    {Array.from({ length: 9 }).map((_, i) => <Box key={i} p={[-16 + i * 4, 0.01, -4]} s={[1.6, 0.02, 22]} c="#6e2438" />)}
    <Box p={[0, 3.2, -9]} s={[44, 6.4, 0.3]} c="#2a1420" />
    <Box p={[0, 6.0, -4]} s={[44, 0.2, 22]} c="#1a0c14" />
    {/* ポスター */}
    {[-10, -6, -2, 2, 6, 10].map((x, i) => (
      <group key={x}>
        <Box p={[x, 3.4, -8.8]} s={[2.0, 3.0, 0.1]} c="#111" />
        <Box p={[x, 3.4, -8.72]} s={[1.8, 2.8, 0.05]} c={["#ff6f9a", "#5ec7d6", "#f2c14e", "#b58be8", "#6cc08b", "#ff8a5e"][i]} e={["#ff6f9a", "#5ec7d6", "#f2c14e", "#b58be8", "#6cc08b", "#ff8a5e"][i]} ei={0.7} />
        <Sph p={[x, 3.7, -8.66]} r={0.4} c="#fff" e="#ffffff" ei={0.5} sc={[1, 1, 0.2]} />
        <Box p={[x, 2.5, -8.66]} s={[1.2, 0.2, 0.03]} c="#fff" />
      </group>
    ))}
    <Box p={[0, 5.4, -8.7]} s={[9, 0.5, 0.1]} c="#ff3a8a" e="#ff3a8a" ei={1.6} />
    {/* ポップコーン売り場 */}
    <group position={[-6.2, 0, -5.2]}>
      <Box p={[0, 0.6, 0]} s={[4.4, 1.2, 1.4]} c="#e24a5a" />
      <Box p={[0, 1.25, 0]} s={[4.6, 0.12, 1.5]} c="#fff6dc" />
      <Box p={[-1.2, 2.0, -0.2]} s={[1.2, 1.4, 0.9]} c="#ffe9a8" e="#ffd45e" ei={0.7} />
      {Array.from({ length: 8 }).map((_, i) => <Sph key={i} p={[-1.6 + (i % 4) * 0.28, 1.6 + Math.floor(i / 4) * 0.5, -0.1]} r={0.14} c="#fff6dc" />)}
      {Array.from({ length: 6 }).map((_, i) => <Cyl key={i} p={[0.4 + i * 0.35, 1.6, 0.1]} rt={0.14} rb={0.1} h={0.4} c={i % 2 ? "#e24a5a" : "#ffffff"} />)}
      <Box p={[0, 3.2, 0.1]} s={[4.6, 0.7, 0.08]} c="#fff2c8" e="#ffe6a0" ei={0.8} />
    </group>
    {/* 券売機 */}
    {[5.4, 6.9].map((x, i) => (
      <group key={x} position={[x, 0, -5.4]}>
        <Box p={[0, 1.1, 0]} s={[1.2, 2.2, 0.8]} c="#2a2f44" />
        <Box p={[0, 1.6, 0.42]} s={[0.9, 0.8, 0.03]} c="#7fd8ff" e="#7fd8ff" ei={0.9} />
        <Box p={[0, 0.9, 0.42]} s={[0.6, 0.15, 0.03]} c="#ffd45e" e="#ffd45e" ei={0.8} />
      </group>
    ))}
    {/* 金のポールとロープ */}
    {[-3, -1, 1, 3].map((x) => <Cyl key={x} p={[x, 0.55, -2.6]} rt={0.05} h={1.1} c="#e8c26a" />)}
    {[-3, -1, 1].map((x) => <Box key={x} p={[x + 1, 0.95, -2.6]} s={[2, 0.06, 0.06]} c="#a22a3a" />)}
    {Array.from({ length: 9 }).map((_, i) => <Sph key={i} p={[-9 + i * 2.2, 5.7, -3]} r={0.16} c="#fff2c2" e="#ffd37a" ei={2.4} />)}
    <Crowd frame={frame} guests={[{ x: 1.8, z: -4.4, ry: Math.PI - 0.3, s: 0.95 }, { x: -2.8, z: -4.2, ry: Math.PI + 0.3, s: 1.0 }, { x: 9.5, z: -2.4, ry: -0.6, s: 0.9 }]} />
  </group>
);

// ---------- 8) 横断歩道の信号待ち ----------
const Crosswalk: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#8d9099" />
    <Box p={[0, 0.02, -8.5]} s={[60, 0.04, 7]} c="#4a4d56" />
    {Array.from({ length: 12 }).map((_, i) => <Box key={i} p={[-6.6 + i * 1.2, 0.05, -8.5]} s={[0.6, 0.02, 6.4]} c="#f4f4f4" />)}
    {Array.from({ length: 10 }).map((_, i) => <Box key={i} p={[-25 + i * 5.5, 0.05, -8.5]} s={[2.4, 0.02, 0.12]} c="#e8d86a" />)}
    <Box p={[0, 0.1, -5]} s={[60, 0.2, 0.4]} c="#bdbfc8" />
    <Cloud x={-10} y={20} z={-40} s={2.6} frame={frame} c="#f2f4f8" />
    <Cloud x={14} y={24} z={-42} s={3} frame={frame} c="#e8ecf2" />
    <Skyline z={-22} n={9} seed={3} c="#aab4cc" h0={9} />
    <Bld x={-12} z={-14} w={9} h={14} c="#c7ccd8" wc="#9ad0f0" />
    <Bld x={11} z={-14} w={9} h={11} c="#d9d0c4" wc="#9ad0f0" />
    <Bld x={-1} z={-16} w={7} h={17} c="#b5bccb" wc="#bfe0ff" />
    {/* 信号 */}
    <Cyl p={[4.6, 2.2, -4.6]} rt={0.09} h={4.4} c="#3a3f4a" />
    <Box p={[4.6, 4.5, -4.6]} s={[0.5, 1.5, 0.4]} c="#2a2f3a" />
    <Sph p={[4.6, 4.95, -4.38]} r={0.17} c="#e24a5a" e="#ff3a3a" ei={2.2} />
    <Sph p={[4.6, 4.5, -4.38]} r={0.17} c="#555" />
    <Sph p={[4.6, 4.05, -4.38]} r={0.17} c="#355" />
    <Box p={[3.6, 3.0, -4.45]} s={[0.6, 0.8, 0.12]} c="#2a2f3a" />
    <Box p={[3.6, 3.15, -4.37]} s={[0.3, 0.3, 0.03]} c="#ff3a3a" e="#ff3a3a" ei={1.6} />
    <Box p={[-4.8, 3.2, -4.6]} s={[0.08, 6.4, 0.08]} c="#3a3f4a" />
    <Box p={[-4.8, 5.7, -4.45]} s={[1.2, 0.8, 0.1]} c="#2f6fd0" />
    {/* 走る車 */}
    <Car x={-30 + ((frame * 0.22) % 60)} z={-10} c="#e24a5a" ry={0} />
    <Car x={26 - ((frame * 0.17 + 20) % 60)} z={-7} c="#f2f2f2" ry={Math.PI} />
    <Lamp x={-8} z={-4} glow={0.2} />
    <Lamp x={9} z={-4} glow={0.2} />
    <Bin x={7.4} z={-3.4} c="#5a6a8a" />
    <Crowd frame={frame} guests={[{ x: -5.6, z: -3.2, ry: Math.PI - 0.2, s: 1.0 }, { x: -3.8, z: -3.4, ry: Math.PI + 0.2, s: 0.9 }, { x: 5.6, z: -3.0, ry: Math.PI + 0.3, s: 0.95 }]} />
  </group>
);

// ---------- 9) 銀杏並木の道 ----------
const GinkgoPath: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#d8c48a" />
    <Box p={[0, 0.02, -4]} s={[60, 0.03, 4.4]} c="#cdbb92" />
    {Array.from({ length: 30 }).map((_, i) => <Box key={i} p={[-29 + i * 2, 0.04, -4]} s={[0.05, 0.02, 4.4]} c="#b8a578" />)}
    <Sph p={[-8, 14, -46]} r={3.4} c="#fff0c0" e="#ffe6a0" ei={1.5} />
    <Cloud x={6} y={20} z={-40} s={2.4} frame={frame} c="#fff6e0" />
    <Cloud x={-20} y={17} z={-38} s={2} frame={frame} c="#fff0d6" />
    {farHills("#d8b25a", "#c9a24a")}
    {[-11, -7, -3, 3, 7, 11].map((x, i) => <Tree key={x} x={x} z={-7.4 - (i % 2) * 1.2} s={1.9} c={i % 2 ? "#f5c842" : "#f0b030"} />)}
    {[-9, -1, 5, 9.5].map((x, i) => <Tree key={x} x={x} z={-12.5} s={2.2} c={i % 2 ? "#f2c035" : "#e8a828"} />)}
    {/* 道に落ちた葉 */}
    {Array.from({ length: 26 }).map((_, i) => <Box key={i} p={[-9 + rnd(i) * 18, 0.05, -2.5 - rnd(i * 5) * 3.4]} s={[0.3, 0.02, 0.2]} c={["#f5c842", "#e8a828", "#f2d05a"][i % 3]} rot={[0, rnd(i * 3) * 3, 0]} />)}
    {/* ひらひら舞う葉 */}
    {Array.from({ length: 22 }).map((_, i) => {
      const y = mod(7 - frame * (0.03 + rnd(i) * 0.02) + rnd(i * 7) * 7, 7);
      return <Box key={i} p={[-9 + rnd(i * 3) * 18 + Math.sin(frame * 0.05 + i) * 0.6, y, -3 - rnd(i * 5) * 4]} s={[0.22, 0.03, 0.16]} c={["#f5c842", "#e8a828"][i % 2]} rot={[frame * 0.04 + i, frame * 0.03, 0]} />;
    })}
    <Bench x={-5.4} z={-5.8} w={2.4} />
    <Bench x={7.2} z={-5.6} w={2.4} />
    <Lamp x={-8} z={-5.2} glow={0.2} />
    <Lamp x={3.5} z={-5.2} glow={0.2} />
    <Fence x1={-12} x2={12} z={-6.6} h={0.7} c="#b9a27a" />
    <Crowd frame={frame} range={14} guests={[{ x: -10, z: -4.6, dir: 1, speed: 0.01 }, { x: 8, z: -4.4, dir: -1, speed: 0.011, s: 0.85 }]} />
  </group>
);

// ---------- 10) 夕方の川沿い ----------
const Riverside: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#8a8a7e" />
    <Box p={[0, 0.02, -2.4]} s={[60, 0.04, 3.6]} c="#c9b8a0" />
    <Box p={[0, 0.4, -5.0]} s={[60, 0.8, 0.8]} c="#a39a8a" />
    <Box p={[0, -0.3, -20]} s={[80, 0.2, 28]} c="#d68a7a" e="#ffb08a" ei={0.35} />
    {Array.from({ length: 14 }).map((_, i) => <Box key={i} p={[mod(-22 + i * 3.4 + frame * 0.01, 44) - 22, -0.18, -8 - (i % 6) * 3.4]} s={[1.8, 0.02, 0.07]} c="#ffe3c0" e="#ffd0a0" ei={0.8} />)}
    <Sph p={[10, 5, -46]} r={5} c="#ffd0a0" e="#ffb070" ei={1.7} />
    <Cloud x={-4} y={15} z={-38} s={2.4} frame={frame} c="#ffd6c8" />
    <Cloud x={20} y={11} z={-40} s={2} frame={frame} c="#ffc8b8" />
    <Skyline z={-36} n={14} seed={5} c="#7a5f80" lit={0.5} h0={5} />
    {/* 川にかかる橋 */}
    <Box p={[0, 2.2, -24]} s={[60, 0.5, 2.2]} c="#8a7a8a" />
    {[-18, -10, -2, 6, 14, 22].map((x) => <Box key={x} p={[x, 1.0, -24]} s={[0.8, 2.2, 1.6]} c="#7a6a7a" />)}
    {[-18, -6, 6, 18].map((x) => <Box key={x} p={[x, 3.6, -24]} s={[0.1, 2.2, 0.1]} c="#6a5a6a" />)}
    {/* 川に浮かぶ小舟 */}
    <group position={[-6 + ((frame * 0.02) % 4), -0.1, -12]}>
      <Box p={[0, 0.15, 0]} s={[2.4, 0.3, 0.9]} c="#7a4a2a" />
      <Box p={[0.6, 0.6, 0]} s={[0.1, 0.9, 0.1]} c="#ddd" />
      <Sph p={[-0.8, 0.5, 0]} r={0.14} c="#fff2c2" e="#ffd37a" ei={2} />
    </group>
    <Fence x1={-12} x2={12} z={-5.1} h={1.1} c="#6a6a7a" />
    {[-9, 8.5].map((x, i) => <Tree key={x} x={x} z={-4.2} s={1.5} c={i ? "#7fa860" : "#8fb86a"} />)}
    <Lamp x={-3.5} z={-4.4} glow={0.9} />
    <Lamp x={5} z={-4.4} glow={0.9} />
    <Bench x={-6.6} z={-3.6} w={2.4} ry={0} />
    <Crowd frame={frame} range={14} guests={[{ x: -10, z: -2.6, dir: 1, speed: 0.02 }, { x: 8, z: -3.0, dir: -1, speed: 0.012, s: 0.9 }]} />
  </group>
);

// ---------- 11) 神社の鳥居と石段 ----------
const Shrine: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#cfc7b4" />
    {Array.from({ length: 16 }).map((_, i) => <Box key={i} p={[-9 + i * 1.2, 0.02, -2.5 - rnd(i) * 1.5]} s={[0.6, 0.02, 0.4]} c="#bdb59f" />)}
    <Box p={[0, 0.0, -4]} s={[60, 0.04, 3]} c="#bfb6a0" />
    <Cloud x={-10} y={20} z={-40} s={2.4} frame={frame} c="#f4f6f4" />
    <FarHillsGreen />
    {/* 鳥居 */}
    {[-2.7, 2.7].map((x) => <Cyl key={x} p={[x, 2.4, -5]} rt={0.26} rb={0.3} h={4.8} c="#d8402a" />)}
    <Box p={[0, 4.6, -5]} s={[7.8, 0.4, 0.5]} c="#d8402a" />
    <Box p={[0, 4.95, -5]} s={[8.6, 0.25, 0.6]} c="#2a2a2a" />
    <Box p={[0, 3.7, -5]} s={[6.2, 0.28, 0.3]} c="#d8402a" />
    <Box p={[0, 4.2, -5]} s={[0.5, 0.7, 0.3]} c="#2a2a2a" />
    <Box p={[-1.2, 3.35, -4.9]} s={[0.1, 0.5, 0.04]} c="#ffffff" />
    <Box p={[0, 3.35, -4.9]} s={[0.1, 0.5, 0.04]} c="#ffffff" />
    <Box p={[1.2, 3.35, -4.9]} s={[0.1, 0.5, 0.04]} c="#ffffff" />
    {/* 石灯籠 */}
    {[-5.8, 5.8].map((x) => (
      <group key={x} position={[x, 0, -4.6]}>
        <Box p={[0, 0.3, 0]} s={[0.9, 0.6, 0.9]} c="#9a9a96" />
        <Cyl p={[0, 1.1, 0]} rt={0.2} h={1.0} c="#a8a8a2" />
        <Box p={[0, 1.8, 0]} s={[0.9, 0.7, 0.9]} c="#b4b4ae" />
        <Box p={[0, 1.8, 0.46]} s={[0.4, 0.4, 0.04]} c="#ffe6a0" e="#ffd37a" ei={0.7} />
        <Cone p={[0, 2.4, 0]} r={0.85} h={0.5} c="#8a8a86" seg={4} />
      </group>
    ))}
    {/* 石段と奥の本殿 */}
    {Array.from({ length: 7 }).map((_, i) => <Box key={i} p={[0, 0.15 + i * 0.3, -7.4 - i * 0.9]} s={[5.4, 0.3 + i * 0.3, 0.9]} c={i % 2 ? "#aaa8a0" : "#b4b2aa"} />)}
    <Box p={[0, 3.4, -14.5]} s={[5.6, 2.2, 3]} c="#8a5a3a" />
    <Box p={[0, 4.9, -14.5]} s={[7.4, 0.9, 4.2]} c="#3a3a3e" rot={[0, 0, 0]} />
    <Box p={[0, 3.2, -12.94]} s={[2.0, 1.8, 0.1]} c="#5a3a22" />
    {[-13, -9.5, -6.5, 6.5, 9.5, 13].map((x, i) => <Tree key={x} x={x} z={-9 - (i % 3) * 3} s={2.2 + (i % 2) * 0.5} c="#2f6a42" pine />)}
    <Crowd frame={frame} guests={[{ x: -8, z: -3.2, ry: 0.4, s: 0.9 }, { x: 8.5, z: -2.8, ry: -0.5, s: 0.95 }]} />
  </group>
);
const FarHillsGreen: React.FC = () => (
  <>
    {[-30, -14, 2, 18, 32].map((x, i) => <Sph key={i} p={[x, -4, -48]} r={15 + (i % 2) * 4} c={i % 2 ? "#6a9a72" : "#5a8a62"} sc={[1.8, 0.9, 0.6]} />)}
  </>
);

// ---------- 12) 夜の屋台通り ----------
const Yatai: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#3b3340" />
    {Array.from({ length: 16 }).map((_, i) => <Box key={i} p={[-16 + i * 2.2, 0.02, -3.5]} s={[0.4, 0.02, 0.4]} c="#4a4252" />)}
    <Stars n={34} frame={frame} y0={13} />
    <Moon x={-14} y={17} />
    {[-14, -7, 0, 7, 14].map((x, i) => <Tree key={x} x={x} z={-14} s={2.2} c="#1f4a38" pine={i % 2 === 0} />)}
    {[-8.4, -2.8, 2.8, 8.4].map((x, i) => (
      <group key={x} position={[x, 0, -6.4]}>
        <Kiosk x={0} z={0} c1={["#e24a5a", "#3b8be0", "#f2c14e", "#3a9a5a"][i]} c2="#ffffff" w={4.0} />
        <Lantern x={-1.4} y={3.3} z={0.5} c={i % 2 ? "#ffd45e" : "#ff5a4a"} s={0.7} />
        <Lantern x={0} y={3.4} z={0.5} c="#ff5a4a" s={0.7} />
        <Lantern x={1.4} y={3.3} z={0.5} c={i % 2 ? "#ff5a4a" : "#ffd45e"} s={0.7} />
      </group>
    ))}
    {Array.from({ length: 6 }).map((_, i) => <Sph key={i} p={[-7.2 + (i % 3) * 0.3, 1.8 + ((frame * 0.02 + i * 0.4) % 1.6), -5.2]} r={0.2 + (i % 2) * 0.1} c="#ffffff" sc={[1, 0.8, 1]} />)}
    {Array.from({ length: 28 }).map((_, i) => <Sph key={i} p={[-12 + i * 0.9, 4.9 - Math.sin((i / 27) * Math.PI * 3) * 0.18, -3.2]} r={0.12} c="#ffd45e" e="#ffd45e" ei={2} />)}
    <Bunting x1={-12} x2={12} y={5.7} z={-4.2} sag={0.7} n={26} />
    <Box p={[-2.8, 0.45, -4.2]} s={[1.2, 0.5, 0.8]} c="#3b8be0" e="#7fd8ff" ei={0.4} />
    <Crowd frame={frame} range={14} guests={[{ x: -10, z: -3.4, dir: 1, speed: 0.011 }, { x: 5, z: -3.6, dir: -1, speed: 0.01, s: 0.85 }, { x: 11, z: -3.0, dir: -1, speed: 0.012, s: 0.7 }, { x: -3, z: -3.8, dir: 1, speed: 0.009, s: 0.65 }]} />
  </group>
);

// ---------- 13) 夜のコンビニの前 ----------
const Konbini: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#4a4d56" />
    {[-9, -4.5, 0, 4.5, 9].map((x) => <Box key={x} p={[x, 0.03, -3]} s={[0.1, 0.02, 3.2]} c="#e8e8e8" />)}
    <Box p={[0, 0.02, -10]} s={[60, 0.04, 6]} c="#3a3d46" />
    {Array.from({ length: 10 }).map((_, i) => <Box key={i} p={[-24 + i * 5.4, 0.05, -10]} s={[2.4, 0.02, 0.12]} c="#e8d86a" />)}
    <Stars n={40} frame={frame} y0={12} />
    <Moon x={16} y={16} />
    <Skyline z={-30} n={10} seed={8} c="#2a3050" lit={0.9} h0={7} />
    {/* 店 */}
    <Box p={[0, 2.2, -6.6]} s={[14, 4.4, 2.6]} c="#f2f2f4" />
    <Box p={[0, 1.7, -5.28]} s={[11.4, 2.8, 0.08]} c="#e9fbff" e="#e9fbff" ei={1.2} />
    {[0, 1, 2].map((r) => Array.from({ length: 12 }).map((__, k) => <Box key={r * 20 + k} p={[-5.2 + k * 0.95, 0.8 + r * 0.7, -5.2]} s={[0.55, 0.4, 0.1]} c={["#ff6f9a", "#5ec7d6", "#ffd45e", "#7fe08a", "#ff9a5e"][(k + r * 2) % 5]} />))}
    <Box p={[0, 3.9, -5.3]} s={[14.2, 0.35, 0.3]} c="#2a9a5a" e="#2ac07a" ei={1.2} />
    <Box p={[0, 3.5, -5.3]} s={[14.2, 0.2, 0.3]} c="#ff8a2a" e="#ff8a2a" ei={1.0} />
    <Box p={[0, 3.25, -5.3]} s={[14.2, 0.12, 0.3]} c="#ffffff" e="#ffffff" ei={1.0} />
    <Box p={[6.2, 4.7, -5.4]} s={[2.6, 0.9, 0.12]} c="#ffffff" e="#ffffff" ei={1.4} />
    <Box p={[-6.8, 1.2, -5.2]} s={[0.9, 2.4, 0.06]} c="#ffffff" e="#ffffff" ei={0.6} />
    {/* 駐輪場・自販機 */}
    {Array.from({ length: 5 }).map((_, i) => <Bicycle key={i} x={-8.6 + i * 0.7} z={-3.6} ry={Math.PI / 2} c={["#e24a5a", "#3b8be0", "#f2c14e", "#6cc08b", "#b58be8"][i]} />)}
    <Vending x={7.6} z={-4.2} c="#4aa0e2" />
    <Vending x={8.7} z={-4.2} c="#e24a5a" />
    <Bin x={6.6} z={-3.8} />
    <Lamp x={-5.6} z={-3.4} glow={1.0} />
    <Car x={-14 + ((frame * 0.16) % 34)} z={-9.4} c="#2a3a5a" lights />
    <Crowd frame={frame} guests={[{ x: -3.4, z: -4.2, ry: 0.2, s: 0.9 }]} />
  </group>
);

// ---------- 14) ビルの屋上 ----------
const Rooftop: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Box p={[0, -0.05, -4]} s={[44, 0.1, 18]} c="#6a6e80" />
    {Array.from({ length: 14 }).map((_, i) => <Box key={i} p={[-18 + i * 2.8, 0.01, -4]} s={[0.05, 0.02, 18]} c="#585c6e" />)}
    <Stars n={60} frame={frame} y0={10} />
    <Moon x={-12} y={17} />
    <Box p={[0, 0.55, -8]} s={[40, 1.1, 0.5]} c="#8a8ea0" />
    <Fence x1={-16} x2={16} z={-8} h={2.2} c="#b8bccc" />
    <Skyline z={-18} n={13} seed={2} c="#1c2244" lit={1.0} h0={7} />
    <Skyline z={-30} n={14} seed={9} c="#161c3a" lit={0.8} h0={12} />
    <group position={[12, 0, -26]}>
      <Box p={[0, 11, 0]} s={[1.0, 22, 1.0]} c="#2a3050" />
      <Sph p={[0, 22.4, 0]} r={0.35} c="#ff3a3a" e="#ff3a3a" ei={1 + Math.sin(frame * 0.2) * 1.0} />
    </group>
    {/* 貯水タンクと室外機 */}
    <group position={[-8.4, 0, -6]}>
      {[-0.7, 0.7].map((x) => <Cyl key={x} p={[x, 0.8, 0]} rt={0.07} h={1.6} c="#555" />)}
      <Cyl p={[0, 2.2, 0]} rt={1.1} h={1.6} c="#c9d0dc" />
      <Cone p={[0, 3.3, 0]} r={1.15} h={0.5} c="#9aa4b4" />
    </group>
    {[-5, -3.6].map((x) => <Box key={x} p={[x, 0.5, -6.6]} s={[1.2, 1.0, 0.8]} c="#d0d4de" />)}
    {/* 電飾 */}
    {[-8, 8].map((x) => <Cyl key={x} p={[x, 1.9, -3]} rt={0.06} h={3.8} c="#444" />)}
    {Array.from({ length: 24 }).map((_, i) => <Sph key={i} p={[-8 + i * (16 / 23), 3.7 - Math.sin((i / 23) * Math.PI) * 0.55, -3]} r={0.11} c="#ffe9a8" e="#ffd37a" ei={2.0 + Math.sin(frame * 0.12 + i) * 0.5} />)}
    {/* デッキチェア */}
    {[5.2, 7.0].map((x) => (
      <group key={x} position={[x, 0, -4.8]} rotation={[0, -0.3, 0]}>
        <Box p={[0, 0.3, 0]} s={[0.9, 0.08, 1.7]} c="#f2c14e" rot={[0.2, 0, 0]} />
        <Box p={[0, 0.6, -0.8]} s={[0.9, 0.08, 0.8]} c="#f2c14e" rot={[-0.9, 0, 0]} />
      </group>
    ))}
    <Planter x={-4.4} z={-5} c="#4a9a6a" />
    <Planter x={3.2} z={-6.2} c="#5fae5a" s={1.1} />
  </group>
);

// ---------- 15) プラネタリウム ----------
const Planetarium: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Box p={[0, -0.05, -4]} s={[44, 0.1, 22]} c="#241c3a" />
    <Box p={[0, 0.02, -12]} s={[18, 0.04, 18]} c="#2c2348" e="#6a4aff" ei={0.15} />
    <Stars n={90} frame={frame} y0={4} z={-14} />
    {Array.from({ length: 34 }).map((_, i) => <Sph key={i} p={[-13 + rnd(i * 9) * 26, 3 + rnd(i * 13) * 12, -8 - rnd(i * 4) * 10]} r={0.1 + rnd(i) * 0.12} c="#e8e0ff" e="#ffffff" ei={1.4 + Math.sin(frame * 0.11 + i * 2) * 0.8} />)}
    {[0, 1, 2].map((k) => <Box key={k} p={[-3 + k * 3, 8 + k * 0.6, -12]} s={[14, 0.9, 0.1]} c="#b58be8" e="#9a6aff" ei={0.5} rot={[0, 0, 0.5 - k * 0.18]} />)}
    {/* 中央の投影機 */}
    <group position={[0, 0, -9]}>
      <Cyl p={[0, 0.5, 0]} rt={0.5} rb={0.7} h={1.0} c="#2a2f44" />
      <Cyl p={[0, 1.4, 0]} rt={0.15} h={1.0} c="#3a4054" />
      <Sph p={[0, 2.1, 0]} r={0.55} c="#c9d0e8" e="#ffffff" ei={0.6} />
      <Sph p={[-0.8, 1.8, 0]} r={0.3} c="#c9d0e8" e="#ffffff" ei={0.6} />
      <Sph p={[0.8, 1.8, 0]} r={0.3} c="#c9d0e8" e="#ffffff" ei={0.6} />
    </group>
    {/* 放射状に並ぶ座席 */}
    {[0, 1, 2].map((row) => Array.from({ length: 9 + row * 2 }).map((_, k, arr) => {
      const a = ((k / (arr.length - 1)) - 0.5) * 2.2;
      const R = 7 + row * 2.0;
      return (
        <group key={row * 20 + k} position={[Math.sin(a) * R, 0, -9 + Math.cos(a) * R * 0.3 - R * 0.05 - 0.5]} rotation={[0, a * -0.4, 0]}>
          <Box p={[0, 0.4, 0]} s={[0.8, 0.3, 0.8]} c="#5a3a8a" />
          <Box p={[0, 0.95, -0.35]} s={[0.8, 1.0, 0.18]} c="#6a4a9a" rot={[0.35, 0, 0]} />
        </group>
      );
    }))}
    <Crowd frame={frame} guests={[{ x: -6.5, z: -5.0, ry: 0.2, s: 0.95 }, { x: 7.5, z: -4.6, ry: -0.2, s: 0.9 }]} />
  </group>
);

// ---------- 16) イルミネーションのトンネル ----------
const Illumination: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#1c2238" />
    <Box p={[0, 0.02, -10]} s={[6.4, 0.03, 26]} c="#2a3150" e="#ffd8a0" ei={0.12} />
    <Stars n={36} frame={frame} y0={13} />
    <Moon x={-16} y={18} />
    {/* 光のアーチ(奥へ続く) */}
    {Array.from({ length: 6 }).map((_, k) =>
      Array.from({ length: 15 }).map((__, i) => {
        const a = (i / 14) * Math.PI;
        const col = k % 2 ? "#ffd7a0" : "#ffb8d8";
        return <Sph key={k * 20 + i} p={[Math.cos(a) * 3.4, Math.sin(a) * 3.6 + 0.1, -2.8 - k * 3.4]} r={0.12} c={col} e={col} ei={2.0 + Math.sin(frame * 0.15 + i + k) * 0.8} />;
      })
    )}
    {Array.from({ length: 6 }).map((_, k) => <Box key={k} p={[0, 0.04, -2.8 - k * 3.4]} s={[6.8, 0.02, 0.1]} c="#ffd7a0" e="#ffd7a0" ei={0.9} />)}
    {/* 光の木 */}
    {[-9, -6.5, 6.5, 9].map((x, i) => (
      <group key={x} position={[x, 0, -6 - (i % 2) * 3]}>
        <Cone p={[0, 2.2, 0]} r={1.4} h={4.4} c="#1a3a30" />
        {Array.from({ length: 16 }).map((__, q) => <Sph key={q} p={[Math.cos(q * 2.4) * (1.1 - (q / 16) * 0.9), 0.6 + (q / 16) * 3.2, Math.sin(q * 2.4) * (1.1 - (q / 16) * 0.9)]} r={0.1} c={["#ffd7a0", "#ffb8d8", "#9ad8ff"][q % 3]} e={["#ffd7a0", "#ffb8d8", "#9ad8ff"][q % 3]} ei={1.8} />)}
      </group>
    ))}
    {/* 雪 */}
    {Array.from({ length: 24 }).map((_, i) => <Sph key={i} p={[-6 + rnd(i * 3) * 12 + Math.sin(frame * 0.04 + i) * 0.3, mod(7 - frame * (0.04 + rnd(i) * 0.03) + rnd(i * 7) * 7, 7), -1 - rnd(i * 5) * 9]} r={0.06} c="#ffffff" e="#ffffff" ei={1.2} />)}
    <Lamp x={-5} z={-3} glow={0.6} />
    <Lamp x={5} z={-3} glow={0.6} />
  </group>
);

// ---------- 17) 夜のバス停 ----------
const BusStop: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#4a4f5e" />
    <Box p={[0, 0.02, -9]} s={[60, 0.04, 6.4]} c="#2e313c" />
    {Array.from({ length: 10 }).map((_, i) => <Box key={i} p={[-24 + i * 5.4, 0.05, -9]} s={[2.4, 0.02, 0.12]} c="#e8d86a" />)}
    <Box p={[0, 0.1, -5.7]} s={[60, 0.2, 0.4]} c="#7a7f90" />
    <Stars n={44} frame={frame} y0={12} />
    <Moon x={12} y={17} />
    <Skyline z={-26} n={10} seed={4} c="#232a4a" lit={0.7} h0={6} />
    {/* 屋根つきの待合所 */}
    <group position={[-1.6, 0, -3.6]}>
      <Box p={[0, 3.2, 0]} s={[5.2, 0.14, 2.0]} c="#6a8ac0" rot={[-0.06, 0, 0]} />
      {[-2.5, 2.5].map((x) => <Cyl key={x} p={[x, 1.6, -0.9]} rt={0.05} h={3.2} c="#8a90a4" />)}
      <Box p={[0, 1.6, -0.95]} s={[4.9, 2.9, 0.05]} c="#bfe0f5" op={0.25} />
      <Box p={[-2.4, 1.6, 0]} s={[0.05, 2.9, 1.8]} c="#bfe0f5" op={0.25} />
      <Box p={[0, 3.0, -0.8]} s={[4.4, 0.18, 0.04]} c="#ffffff" e="#ffffff" ei={1.0} />
      <Bench x={0} z={-0.4} w={3.2} />
      <Box p={[1.6, 1.8, -0.9]} s={[1.2, 1.6, 0.05]} c="#ffffff" e="#e9fbff" ei={0.6} />
      {[0, 1, 2, 3].map((r) => <Box key={r} p={[1.6, 2.35 - r * 0.28, -0.86]} s={[1.0, 0.08, 0.02]} c="#3a3f4a" />)}
    </group>
    {/* バス停の標識 */}
    <Cyl p={[3.8, 1.5, -4.2]} rt={0.05} h={3.0} c="#8a90a4" />
    <Cyl p={[3.8, 3.1, -4.2]} rt={0.5} h={0.1} c="#e24a5a" rot={[Math.PI / 2, 0, 0]} e="#e24a5a" ei={0.3} />
    <Box p={[3.8, 2.4, -4.2]} s={[0.9, 0.5, 0.06]} c="#ffffff" e="#ffffff" ei={0.6} />
    {/* 来るバス */}
    <group position={[-26 + ((frame * 0.05) % 30), 0, -8.4]}>
      <Box p={[0, 1.5, 0]} s={[8, 2.6, 2.2]} c="#f4f4f6" />
      <Box p={[0, 0.7, 0]} s={[8.05, 0.9, 2.25]} c="#2f9a6a" />
      {Array.from({ length: 6 }).map((_, i) => <Box key={i} p={[-3 + i * 1.2, 1.9, 1.12]} s={[0.9, 0.8, 0.04]} c="#fff2c2" e="#ffe9a8" ei={1.1} />)}
      {[-2.6, 2.6].map((x) => <Cyl key={x} p={[x, 0.4, 1.1]} rt={0.42} h={0.3} c="#222" rot={[Math.PI / 2, 0, 0]} />)}
      <Box p={[4.02, 0.9, 0.7]} s={[0.05, 0.2, 0.35]} c="#fff6c8" e="#fff2a0" ei={2} />
    </group>
    <Lamp x={-6} z={-4.6} glow={1.0} />
    <Lamp x={7} z={-4.6} glow={1.0} />
    {Array.from({ length: 14 }).map((_, i) => <Box key={i} p={[-8 + rnd(i) * 16, 0.05, -2 - rnd(i * 3) * 3]} s={[0.25, 0.02, 0.18]} c={["#c89a4a", "#b06a2a"][i % 2]} rot={[0, rnd(i * 5) * 3, 0]} />)}
    <Vending x={8.4} z={-3.6} c="#3a9a5a" />
  </group>
);

// ---------- 18) 家(マンション)の前 ----------
const ApartmentGate: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#4e5260" />
    <Box p={[0, 0.02, -3.4]} s={[60, 0.03, 5.4]} c="#6a6e7c" />
    {Array.from({ length: 30 }).map((_, i) => <Box key={i} p={[-29 + i * 2, 0.04, -3.4]} s={[0.04, 0.02, 5.4]} c="#5e6270" />)}
    <Stars n={50} frame={frame} y0={13} />
    <Moon x={-13} y={18} />
    <Bld x={0} z={-10} w={15} h={10} d={3.2} c="#e6dcd0" wc="#ffe9a8" lit={0.9} roof="#8a7a6a" />
    <Bld x={-14} z={-12} w={9} h={8} d={3} c="#c9c4d8" wc="#ffe9a8" lit={0.8} />
    <Bld x={14} z={-12} w={9} h={12} d={3} c="#d4c8c0" wc="#ffe9a8" lit={0.8} />
    {/* 玄関 */}
    <Box p={[0, 1.7, -8.3]} s={[4.4, 3.4, 0.5]} c="#b8a58e" />
    <Box p={[0, 3.5, -7.8]} s={[5.0, 0.2, 1.6]} c="#6a5a4a" />
    <Box p={[0, 1.4, -8.0]} s={[2.0, 2.8, 0.1]} c="#7a4a2a" />
    <Box p={[0, 1.6, -7.94]} s={[1.5, 1.8, 0.05]} c="#ffe9a8" e="#ffd37a" ei={0.9} />
    <Sph p={[0, 3.2, -7.6]} r={0.22} c="#fff2c2" e="#ffd37a" ei={2.4} />
    {[0, 1, 2].map((i) => <Box key={i} p={[0, 0.1 + i * 0.1, -7.2 + i * 0.3]} s={[3.2 - i * 0.2, 0.2 - i * 0.0, 0.6]} c="#9a9a96" />)}
    {/* ポスト */}
    {[-4.4, -3.8, -3.2].map((x, i) => <Box key={x} p={[x, 1.0, -7.9]} s={[0.5, 0.6, 0.3]} c={["#c9ccd6", "#d8dce6", "#c9ccd6"][i]} />)}
    {/* 門柱と生け垣 */}
    {[-6.4, 6.4].map((x) => (
      <group key={x}>
        <Box p={[x, 0.9, -5.4]} s={[0.7, 1.8, 0.7]} c="#b8a58e" />
        <Sph p={[x, 2.0, -5.4]} r={0.22} c="#fff2c2" e="#ffd37a" ei={2.2} />
      </group>
    ))}
    <Hedge x={-9.2} z={-5.4} w={5.4} h={1.1} c="#3f7a48" />
    <Hedge x={9.2} z={-5.4} w={5.4} h={1.1} c="#3f7a48" />
    <Planter x={-2.8} z={-6.2} c="#4a9a6a" />
    <Planter x={2.8} z={-6.2} c="#ff8aa6" />
    <Bicycle x={7.2} z={-6.8} ry={Math.PI / 2} c="#f2c14e" basket />
    <Lamp x={-3.6} z={-3.2} glow={1.0} />
    {/* 座っている猫 */}
    <group position={[4.6, 0, -2.2]}>
      <Sph p={[0, 0.3, 0]} r={0.3} c="#f2a45a" sc={[1, 1.1, 1.1]} />
      <Sph p={[0.05, 0.72, 0.1]} r={0.22} c="#f2a45a" />
      <Cone p={[-0.1, 0.95, 0.1]} r={0.08} h={0.16} c="#f2a45a" seg={4} />
      <Cone p={[0.2, 0.95, 0.1]} r={0.08} h={0.16} c="#f2a45a" seg={4} />
      <Cyl p={[-0.35, 0.2, -0.1]} rt={0.05} h={0.5} c="#f2a45a" rot={[0, 0, 1.2 + Math.sin(frame * 0.1) * 0.2]} />
    </group>
  </group>
);

// ---------- 登録 ----------
export const P3_PLACES = ["station_gate", "train_inside", "bookstore", "shotengai", "bakery", "flower_shop", "cinema_lobby", "crosswalk", "ginkgo_path", "riverside", "shrine", "yatai", "konbini", "rooftop", "planetarium", "illumination", "bus_stop", "apartment_gate"] as const;
export type P3Place = (typeof P3_PLACES)[number];

type Look = { bg: string; fog: string; amb: number; ambColor: string; dir: number; dirColor: string; dirPos: V3 };
const DAY: Look = { bg: "#a8dcf8", fog: "#d4ecf9", amb: 0.95, ambColor: "#ffffff", dir: 1.4, dirColor: "#fff6e0", dirPos: [6, 14, 10] };
const NIGHT = (bg: string, amb = 0.95): Look => ({ bg, fog: bg, amb, ambColor: "#b0b8ff", dir: 1.1, dirColor: "#dfe4ff", dirPos: [0, 8, 12] });
const INDOOR = (bg: string, ambColor: string, dirColor: string): Look => ({ bg, fog: bg, amb: 1.0, ambColor, dir: 1.0, dirColor, dirPos: [0, 7, 11] });
export const P3_LOOK: Record<P3Place, Look> = {
  station_gate: { ...DAY, bg: "#b8e2f8", dirPos: [-6, 14, 10] },
  train_inside: INDOOR("#e9ecf2", "#ffffff", "#ffffff"),
  bookstore: INDOOR("#efe2cc", "#ffe9c8", "#fff2d6"),
  shotengai: { ...DAY, bg: "#cfe4f0", fog: "#dcecf4", amb: 1.0 },
  bakery: { ...DAY, bg: "#ffe2c8", fog: "#ffeadb", dirColor: "#ffe6c0" },
  flower_shop: { ...DAY, bg: "#c9ecd6", fog: "#dcf2e4" },
  cinema_lobby: INDOOR("#1a0c14", "#ffc8d8", "#ffd0c0"),
  crosswalk: { ...DAY, bg: "#dfe6ee", fog: "#e4eaf2", amb: 1.0, dir: 1.0 },
  ginkgo_path: { bg: "#fbe0a8", fog: "#fbe6b8", amb: 0.95, ambColor: "#fff0d0", dir: 1.3, dirColor: "#ffd890", dirPos: [-8, 9, 10] },
  riverside: { bg: "#f2a07e", fog: "#f6b69a", amb: 0.9, ambColor: "#ffd9c0", dir: 1.2, dirColor: "#ffb888", dirPos: [8, 7, 10] },
  shrine: { bg: "#dbe8dc", fog: "#e4eee4", amb: 0.95, ambColor: "#f2fff2", dir: 1.2, dirColor: "#fffbe0", dirPos: [4, 12, 10] },
  yatai: { bg: "#150f33", fog: "#1b1440", amb: 0.95, ambColor: "#ffc8a0", dir: 0.8, dirColor: "#ffd0b0", dirPos: [0, 7, 12] },
  konbini: NIGHT("#0d1330"),
  rooftop: NIGHT("#0a1030"),
  planetarium: { bg: "#0a0820", fog: "#120d30", amb: 0.8, ambColor: "#b8a8ff", dir: 0.9, dirColor: "#c8b8ff", dirPos: [0, 7, 12] },
  illumination: NIGHT("#070b24", 0.85),
  bus_stop: NIGHT("#0b1230"),
  apartment_gate: NIGHT("#0e1436", 1.0),
};
export const Backdrop3: React.FC<{ place: P3Place; frame: number }> = ({ place, frame }) => {
  switch (place) {
    case "station_gate": return <StationGate frame={frame} />;
    case "train_inside": return <TrainInside frame={frame} />;
    case "bookstore": return <Bookstore frame={frame} />;
    case "shotengai": return <Shotengai frame={frame} />;
    case "bakery": return <Bakery frame={frame} />;
    case "flower_shop": return <FlowerShop frame={frame} />;
    case "cinema_lobby": return <CinemaLobby frame={frame} />;
    case "crosswalk": return <Crosswalk frame={frame} />;
    case "ginkgo_path": return <GinkgoPath frame={frame} />;
    case "riverside": return <Riverside frame={frame} />;
    case "shrine": return <Shrine frame={frame} />;
    case "yatai": return <Yatai frame={frame} />;
    case "konbini": return <Konbini frame={frame} />;
    case "rooftop": return <Rooftop frame={frame} />;
    case "planetarium": return <Planetarium frame={frame} />;
    case "illumination": return <Illumination frame={frame} />;
    case "bus_stop": return <BusStop frame={frame} />;
    case "apartment_gate": return <ApartmentGate frame={frame} />;
  }
};
export { Bld, Skyline, Stars, Moon, Lantern, Planter, Bicycle, Car, Stripe, rnd };
