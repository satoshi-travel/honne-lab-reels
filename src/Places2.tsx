// 20261204_001「ジェットコースターの後」用の、作り込んだ場所セット。
// ルール: 場所は動画ごとに新しく作る(使い回さない)。小道具の部品(木・ベンチ・自販機など)は共通で使ってよい。
import React, { useMemo } from "react";
import * as THREE from "three";
import { Doll } from "./Doll";

type V3 = [number, number, number];
const mod = (a: number, n: number) => ((a % n) + n) % n;
const rnd = (i: number) => mod(Math.sin(i * 127.1 + 311.7) * 43758.5453, 1);
const SKINS = ["#f6d1b1", "#f9dcc4", "#e8bf9a"];
const HAIRS = ["#4a3426", "#1f1a17", "#7a4a2a", "#2a2a38", "#a0643a"];
const SHIRTS = ["#ef7fa6", "#3b8be0", "#f2c14e", "#6cc08b", "#b58be8", "#ff8a5e", "#5ec7d6", "#e45a5a", "#8fd46a"];

// ---------- 基本部品 ----------
const Box: React.FC<{ p: V3; s: V3; c: string; r?: number; e?: string; ei?: number; rot?: V3; op?: number }> = ({ p, s, c, r, e, ei, rot, op }) => (
  <mesh position={p} rotation={rot}>
    <boxGeometry args={s} />
    <meshStandardMaterial color={c} roughness={r ?? 0.85} emissive={e ?? "#000000"} emissiveIntensity={ei ?? 0} transparent={op !== undefined} opacity={op ?? 1} />
  </mesh>
);
const Cyl: React.FC<{ p: V3; rt: number; rb?: number; h: number; c: string; seg?: number; rot?: V3; e?: string; ei?: number }> = ({ p, rt, rb, h, c, seg, rot, e, ei }) => (
  <mesh position={p} rotation={rot}>
    <cylinderGeometry args={[rt, rb ?? rt, h, seg ?? 14]} />
    <meshStandardMaterial color={c} roughness={0.8} emissive={e ?? "#000000"} emissiveIntensity={ei ?? 0} />
  </mesh>
);
const Sph: React.FC<{ p: V3; r: number; c: string; sc?: V3; e?: string; ei?: number }> = ({ p, r, c, sc, e, ei }) => (
  <mesh position={p} scale={sc}>
    <sphereGeometry args={[r, 14, 12]} />
    <meshStandardMaterial color={c} roughness={0.8} emissive={e ?? "#000000"} emissiveIntensity={ei ?? 0} />
  </mesh>
);
const Cone: React.FC<{ p: V3; r: number; h: number; c: string; seg?: number }> = ({ p, r, h, c, seg }) => (
  <mesh position={p}>
    <coneGeometry args={[r, h, seg ?? 12]} />
    <meshStandardMaterial color={c} roughness={0.85} />
  </mesh>
);
const Ground: React.FC<{ c: string; y?: number; size?: number }> = ({ c, y = 0, size = 160 }) => (
  <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, y, 0]} receiveShadow>
    <planeGeometry args={[size, size]} />
    <meshStandardMaterial color={c} roughness={1} />
  </mesh>
);

// ---------- 小道具 ----------
const Tree: React.FC<{ x: number; z: number; s?: number; c?: string; pine?: boolean }> = ({ x, z, s = 1, c = "#5fae5a", pine }) => (
  <group position={[x, 0, z]} scale={s}>
    <Cyl p={[0, 0.9, 0]} rt={0.14} rb={0.2} h={1.8} c="#7a5230" />
    {pine ? (
      <>
        <Cone p={[0, 2.2, 0]} r={1.2} h={1.8} c={c} />
        <Cone p={[0, 3.2, 0]} r={0.9} h={1.6} c={c} />
        <Cone p={[0, 4.1, 0]} r={0.6} h={1.4} c={c} />
      </>
    ) : (
      <>
        <Sph p={[0, 2.4, 0]} r={1.2} c={c} />
        <Sph p={[-0.8, 2.0, 0.2]} r={0.85} c={c} />
        <Sph p={[0.8, 2.1, -0.1]} r={0.9} c={c} />
        <Sph p={[0.1, 3.1, 0.1]} r={0.8} c={c} />
      </>
    )}
  </group>
);
const Hedge: React.FC<{ x: number; z: number; w: number; h?: number; c?: string }> = ({ x, z, w, h = 0.9, c = "#4f9a4e" }) => (
  <group position={[x, 0, z]}>
    <Box p={[0, h / 2, 0]} s={[w, h, 0.9]} c={c} />
    {Array.from({ length: Math.floor(w / 0.7) }).map((_, i) => (
      <Sph key={i} p={[-w / 2 + 0.35 + i * 0.7, h, 0]} r={0.45} c={c} />
    ))}
  </group>
);
const FlowerBed: React.FC<{ x: number; z: number; w?: number; seed?: number }> = ({ x, z, w = 2.4, seed = 0 }) => (
  <group position={[x, 0, z]}>
    <Box p={[0, 0.12, 0]} s={[w, 0.24, 0.9]} c="#9a6a45" />
    <Box p={[0, 0.27, 0]} s={[w - 0.1, 0.1, 0.8]} c="#5a3a24" />
    {Array.from({ length: Math.floor(w * 5) }).map((_, i) => (
      <Sph key={i} p={[-w / 2 + 0.15 + (i * w) / Math.floor(w * 5), 0.42 + rnd(i + seed) * 0.12, -0.25 + rnd(i * 3 + seed) * 0.5]} r={0.12} c={["#ff6f9a", "#ffd45e", "#ffffff", "#b69cff", "#ff9a5e"][i % 5]} />
    ))}
  </group>
);
const Bench: React.FC<{ x: number; z: number; w?: number; ry?: number }> = ({ x, z, w = 2.6, ry = 0 }) => (
  <group position={[x, 0, z]} rotation={[0, ry, 0]}>
    <Box p={[0, 0.36, 0]} s={[w, 0.12, 0.9]} c="#b9824f" />
    <Box p={[0, 0.78, -0.42]} s={[w, 0.7, 0.1]} c="#a8723f" />
    <Box p={[0, 0.5, -0.42]} s={[w, 0.06, 0.1]} c="#8f5f35" />
    {[-1, 1].map((sd) => (
      <group key={sd}>
        <Box p={[sd * (w / 2 - 0.1), 0.18, 0]} s={[0.1, 0.36, 0.8]} c="#3d3d46" />
        <Box p={[sd * (w / 2 - 0.1), 0.55, -0.4]} s={[0.1, 0.9, 0.1]} c="#3d3d46" />
      </group>
    ))}
  </group>
);
const Vending: React.FC<{ x: number; z: number; c?: string; ry?: number }> = ({ x, z, c = "#e24a5a", ry = 0 }) => (
  <group position={[x, 0, z]} rotation={[0, ry, 0]}>
    <Box p={[0, 1.0, 0]} s={[1.0, 2.0, 0.8]} c={c} />
    <Box p={[0, 1.35, 0.41]} s={[0.8, 0.9, 0.03]} c="#d7f1ff" e="#9ad0ff" ei={0.5} />
    {[0, 1, 2].map((row) =>
      [0, 1, 2, 3].map((col) => (
        <Box key={row * 4 + col} p={[-0.3 + col * 0.2, 1.65 - row * 0.28, 0.43]} s={[0.12, 0.2, 0.03]} c={["#ff8a3a", "#7fd8ff", "#ffd45e", "#7fe08a", "#ff6f9a"][(row + col) % 5]} />
      ))
    )}
    <Box p={[0, 0.5, 0.41]} s={[0.5, 0.18, 0.03]} c="#2a2a2a" />
    <Box p={[0.3, 0.15, 0.41]} s={[0.3, 0.2, 0.03]} c="#222" />
    <Box p={[0, 2.03, 0]} s={[1.04, 0.1, 0.84]} c="#ffffff" />
  </group>
);
const Bin: React.FC<{ x: number; z: number; c?: string }> = ({ x, z, c = "#4a8f6a" }) => (
  <group position={[x, 0, z]}>
    <Cyl p={[0, 0.45, 0]} rt={0.32} rb={0.27} h={0.9} c={c} />
    <Cyl p={[0, 0.94, 0]} rt={0.34} rb={0.34} h={0.1} c="#d8d8d8" />
    <Box p={[0, 0.7, 0.3]} s={[0.3, 0.12, 0.03]} c="#1c1c1c" />
  </group>
);
const Lamp: React.FC<{ x: number; z: number; glow?: number; h?: number }> = ({ x, z, glow = 0.4, h = 3.6 }) => (
  <group position={[x, 0, z]}>
    <Cyl p={[0, h / 2, 0]} rt={0.06} rb={0.09} h={h} c="#3a3f4a" />
    <Cyl p={[0, 0.15, 0]} rt={0.2} rb={0.24} h={0.3} c="#3a3f4a" />
    <Sph p={[0, h + 0.15, 0]} r={0.28} c="#fff2c2" e="#ffd37a" ei={glow * 3} />
    <Cyl p={[0, h + 0.4, 0]} rt={0.05} rb={0.34} h={0.18} c="#3a3f4a" />
  </group>
);
const Balloons: React.FC<{ x: number; z: number; frame: number; n?: number }> = ({ x, z, frame, n = 7 }) => (
  <group position={[x, 0, z]}>
    {Array.from({ length: n }).map((_, i) => {
      const a = (i / n) * Math.PI * 2;
      const bx = Math.cos(a) * 0.45;
      const by = 2.2 + rnd(i) * 0.8 + Math.sin(frame * 0.05 + i) * 0.08;
      return (
        <group key={i}>
          <Sph p={[bx, by, Math.sin(a) * 0.3]} r={0.3} c={["#ff6f9a", "#7fd8ff", "#ffd45e", "#b69cff", "#7fe08a", "#ff8a5e"][i % 6]} sc={[1, 1.2, 1]} />
          <Cyl p={[bx / 2, by / 2 - 0.25, Math.sin(a) * 0.15]} rt={0.008} h={by - 0.4} c="#eeeeee" seg={4} />
        </group>
      );
    })}
  </group>
);
const Kiosk: React.FC<{ x: number; z: number; c1?: string; c2?: string; w?: number; ry?: number }> = ({ x, z, c1 = "#ff6f9a", c2 = "#ffffff", w = 2.6, ry = 0 }) => (
  <group position={[x, 0, z]} rotation={[0, ry, 0]}>
    <Box p={[0, 0.55, 0]} s={[w, 1.1, 1.4]} c="#f4e4c8" />
    <Box p={[0, 1.15, 0.45]} s={[w + 0.1, 0.12, 0.7]} c="#b9824f" />
    {[-1, 1].map((sd) => (
      <Box key={sd} p={[sd * (w / 2), 1.6, -0.5]} s={[0.1, 2.2, 0.1]} c="#e8e0d0" />
    ))}
    {Array.from({ length: 8 }).map((_, i) => (
      <Box key={i} p={[-w / 2 - 0.05 + ((i + 0.5) * (w + 0.1)) / 8, 2.62 - 0.0, 0.2]} s={[(w + 0.1) / 8, 0.1, 1.5]} c={i % 2 ? c2 : c1} rot={[0.35, 0, 0]} />
    ))}
    {Array.from({ length: 3 }).map((_, i) => (
      <group key={i} position={[-0.7 + i * 0.7, 1.3, 0.5]}>
        <Cone p={[0, 0.0, 0]} r={0.14} h={0.4} c="#e8b86a" />
        <Sph p={[0, 0.3, 0]} r={0.18} c={["#ff9ac0", "#fff3c0", "#9ad8ff"][i]} />
      </group>
    ))}
    <Box p={[0, 2.05, 0.74]} s={[w * 0.5, 0.35, 0.04]} c="#fff7e0" />
  </group>
);
const Bunting: React.FC<{ x1: number; x2: number; y: number; z: number; sag?: number; n?: number }> = ({ x1, x2, y, z, sag = 0.5, n = 14 }) => (
  <group>
    {Array.from({ length: n }).map((_, i) => {
      const u = (i + 0.5) / n;
      const x = x1 + (x2 - x1) * u;
      const yy = y - Math.sin(u * Math.PI) * sag;
      return <Cone key={i} p={[x, yy - 0.18, z]} r={0.16} h={0.4} c={["#ff6f9a", "#ffd45e", "#7fd8ff", "#7fe08a", "#b69cff"][i % 5]} seg={3} />;
    })}
    <Box p={[(x1 + x2) / 2, y - sag * 0.55, z]} s={[Math.abs(x2 - x1), 0.025, 0.025]} c="#555" />
  </group>
);
const Fence: React.FC<{ x1: number; x2: number; z: number; h?: number; c?: string }> = ({ x1, x2, z, h = 1.0, c = "#e8e8f0" }) => {
  const n = Math.max(2, Math.round(Math.abs(x2 - x1) / 0.8));
  return (
    <group>
      {Array.from({ length: n + 1 }).map((_, i) => (
        <Box key={i} p={[x1 + ((x2 - x1) * i) / n, h / 2, z]} s={[0.07, h, 0.07]} c={c} />
      ))}
      <Box p={[(x1 + x2) / 2, h, z]} s={[Math.abs(x2 - x1), 0.07, 0.07]} c={c} />
      <Box p={[(x1 + x2) / 2, h * 0.55, z]} s={[Math.abs(x2 - x1), 0.05, 0.05]} c={c} />
    </group>
  );
};
const Cloud: React.FC<{ x: number; y: number; z: number; s?: number; frame: number; c?: string }> = ({ x, y, z, s = 1, frame, c = "#ffffff" }) => (
  <group position={[mod(x + frame * 0.006 + 40, 80) - 40, y, z]} scale={s}>
    <Sph p={[0, 0, 0]} r={1.6} c={c} sc={[1.5, 0.8, 1]} />
    <Sph p={[1.8, -0.1, 0]} r={1.2} c={c} sc={[1.4, 0.8, 1]} />
    <Sph p={[-1.8, -0.15, 0]} r={1.1} c={c} sc={[1.4, 0.8, 1]} />
    <Sph p={[0.4, 0.5, 0]} r={1.1} c={c} sc={[1.2, 0.9, 1]} />
  </group>
);

// 歩く/立つお客さん(背景の人形)
type G = { x: number; z: number; dir?: number; speed?: number; shirt?: string; hair?: string; s?: number; ry?: number; wave?: number };
const Crowd: React.FC<{ guests: G[]; frame: number; range?: number }> = ({ guests, frame, range = 14 }) => (
  <>
    {guests.map((g, i) => {
      const sp = g.speed ?? 0;
      const dir = g.dir ?? 1;
      const x = sp > 0 ? mod(g.x + dir * sp * frame + range, range * 2) - range : g.x;
      const ry = sp > 0 ? (dir > 0 ? Math.PI / 2 : -Math.PI / 2) : g.ry ?? 0;
      return (
        <Doll
          key={i}
          look={{ shirt: g.shirt ?? SHIRTS[i % SHIRTS.length], hair: g.hair ?? HAIRS[i % HAIRS.length], skin: SKINS[i % 3] }}
          pose={{ position: [x, 0, g.z], rotationY: ry, walk: frame * 0.3 + i * 1.7, moving: sp > 0, wave: g.wave ?? 0, nod: 0 }}
          scale={g.s ?? 1}
        />
      );
    })}
  </>
);

// ---------- 乗り物 ----------
const FerrisWheel: React.FC<{ x: number; z: number; r?: number; frame: number; lights?: boolean }> = ({ x, z, r = 5, frame, lights }) => {
  const N = 14;
  const rot = frame * 0.0045;
  const cy = r + 1.6;
  return (
    <group position={[x, 0, z]}>
      {/* 支柱 */}
      {[-1, 1].map((sd) => (
        <group key={sd}>
          <Box p={[sd * r * 0.32, cy / 2, 0.5]} s={[0.28, cy + 0.6, 0.28]} c="#e8e8f0" rot={[0, 0, sd * -0.2]} />
          <Box p={[sd * r * 0.32, cy / 2, -0.5]} s={[0.28, cy + 0.6, 0.28]} c="#e8e8f0" rot={[0, 0, sd * -0.2]} />
        </group>
      ))}
      <Box p={[0, 0.2, 0]} s={[r * 1.3, 0.4, 1.8]} c="#c9c9d8" />
      <group position={[0, cy, 0]}>
        <Cyl p={[0, 0, 0]} rt={0.5} h={1.2} c="#ff6f9a" rot={[Math.PI / 2, 0, 0]} />
        <mesh>
          <torusGeometry args={[r, 0.1, 8, 56]} />
          <meshStandardMaterial color="#ffffff" roughness={0.6} />
        </mesh>
        <mesh>
          <torusGeometry args={[r * 0.55, 0.07, 8, 40]} />
          <meshStandardMaterial color="#ffd45e" roughness={0.6} />
        </mesh>
        <group rotation={[0, 0, rot]}>
          {Array.from({ length: N }).map((_, i) => {
            const a = (i / N) * Math.PI * 2;
            return (
              <group key={i}>
                <Box p={[Math.cos(a) * r * 0.5, Math.sin(a) * r * 0.5, 0]} s={[r, 0.07, 0.07]} c="#ffffff" rot={[0, 0, a]} />
                <group position={[Math.cos(a) * r, Math.sin(a) * r, 0]} rotation={[0, 0, -rot]}>
                  <Cyl p={[0, -0.1, 0]} rt={0.03} h={0.3} c="#999" />
                  <Box p={[0, -0.75, 0]} s={[1.0, 0.8, 0.9]} c={["#ff6f9a", "#ffd45e", "#7fd8ff", "#7fe08a", "#b69cff", "#ff9a5e", "#ffffff"][i % 7]} />
                  <Box p={[0, -0.7, 0.46]} s={[0.78, 0.38, 0.03]} c="#d7f1ff" e="#9ad0ff" ei={0.4} />
                  <Cone p={[0, -0.2, 0]} r={0.7} h={0.3} c="#ffffff" seg={4} />
                </group>
              </group>
            );
          })}
          {lights &&
            Array.from({ length: 28 }).map((_, i) => {
              const a = (i / 28) * Math.PI * 2;
              return <Sph key={i} p={[Math.cos(a) * r, Math.sin(a) * r, 0.12]} r={0.13} c="#fff0a0" e={i % 2 ? "#ff7ab0" : "#ffd45e"} ei={2.4} />;
            })}
        </group>
      </group>
    </group>
  );
};
const Carousel: React.FC<{ x: number; z: number; s?: number; frame: number; lights?: boolean }> = ({ x, z, s = 1, frame, lights }) => (
  <group position={[x, 0, z]} scale={s}>
    <Cyl p={[0, 0.25, 0]} rt={3.1} h={0.5} c="#ffc4d8" seg={32} />
    <Cyl p={[0, 0.55, 0]} rt={2.9} h={0.12} c="#ffe9a8" seg={32} />
    <Cyl p={[0, 2.0, 0]} rt={0.35} h={3.3} c="#ffd45e" />
    <group rotation={[0, frame * 0.012, 0]}>
      {Array.from({ length: 8 }).map((_, i) => {
        const a = (i / 8) * Math.PI * 2;
        const px = Math.cos(a) * 2.1;
        const pz = Math.sin(a) * 2.1;
        const bob = Math.sin(frame * 0.09 + i * 1.3) * 0.18;
        return (
          <group key={i} position={[px, 0, pz]} rotation={[0, -a, 0]}>
            <Cyl p={[0, 1.9, 0]} rt={0.04} h={3.2} c="#ffe28a" />
            <group position={[0, 1.2 + bob, 0]}>
              <Box p={[0, 0, 0]} s={[0.9, 0.45, 0.35]} c={["#ffffff", "#ffd0e0", "#d0e8ff", "#fff0b0"][i % 4]} />
              <Sph p={[0.5, 0.35, 0]} r={0.26} c={["#ffffff", "#ffd0e0", "#d0e8ff", "#fff0b0"][i % 4]} />
              <Box p={[-0.45, 0.08, 0]} s={[0.1, 0.3, 0.1]} c="#ff9ac0" rot={[0, 0, 0.5]} />
              <Box p={[0.3, -0.4, 0.1]} s={[0.1, 0.4, 0.1]} c="#e8e8e8" />
              <Box p={[-0.3, -0.4, 0.1]} s={[0.1, 0.4, 0.1]} c="#e8e8e8" />
            </group>
          </group>
        );
      })}
    </group>
    <Cyl p={[0, 3.9, 0]} rt={3.4} rb={3.4} h={0.25} c="#ff6f9a" seg={32} />
    <Cone p={[0, 4.9, 0]} r={3.3} h={1.8} c="#e24a5a" seg={32} />
    <Cone p={[0, 5.9, 0]} r={0.3} h={0.8} c="#ffd45e" seg={8} />
    {lights &&
      Array.from({ length: 20 }).map((_, i) => {
        const a = (i / 20) * Math.PI * 2;
        return <Sph key={i} p={[Math.cos(a) * 3.35, 3.7, Math.sin(a) * 3.35]} r={0.12} c="#fff0a0" e="#ffd45e" ei={2.2} />;
      })}
  </group>
);
const DropTower: React.FC<{ x: number; z: number; frame: number; h?: number }> = ({ x, z, frame, h = 13 }) => {
  const ph = (Math.sin(frame * 0.035) + 1) / 2;
  const ry = 2.2 + ph * (h - 4.5);
  return (
    <group position={[x, 0, z]}>
      {Array.from({ length: 7 }).map((_, i) => (
        <Cyl key={i} p={[0, (i + 0.5) * (h / 7), 0]} rt={0.55} rb={0.6} h={h / 7} c={i % 2 ? "#ffffff" : "#4a7fd8"} seg={16} />
      ))}
      <Cyl p={[0, h + 0.5, 0]} rt={0.1} rb={0.7} h={1.2} c="#e24a5a" seg={16} />
      <group position={[0, ry, 0]}>
        <Cyl p={[0, 0, 0]} rt={1.5} h={0.25} c="#ffd45e" seg={20} />
        {Array.from({ length: 6 }).map((_, i) => {
          const a = (i / 6) * Math.PI * 2;
          return (
            <group key={i} position={[Math.cos(a) * 1.35, -0.45, Math.sin(a) * 1.35]}>
              <Box p={[0, 0, 0]} s={[0.55, 0.6, 0.5]} c={["#ff6f9a", "#7fd8ff", "#ffd45e"][i % 3]} />
              <Sph p={[0, 0.5, 0]} r={0.2} c={SKINS[i % 3]} />
            </group>
          );
        })}
      </group>
    </group>
  );
};

// コースターのレール(背景用・奥行きzに配置)
const KEYS: [number, number][] = [[-17, 1.4], [-13, 2.2], [-9.5, 9.5], [-7.8, 10.4], [-6, 9.0], [-3.6, 2.4], [-1, 2.0], [1.6, 6.4], [3.6, 6.8], [5.6, 3.0], [8, 1.8], [11, 5.0], [13.2, 4.6], [17, 1.4]];
const profile = (x: number) => {
  for (let i = 0; i < KEYS.length - 1; i++) {
    const [x0, y0] = KEYS[i];
    const [x1, y1] = KEYS[i + 1];
    if (x >= x0 && x <= x1) {
      const u = (x - x0) / (x1 - x0);
      const s = u * u * (3 - 2 * u);
      return y0 + (y1 - y0) * s;
    }
  }
  return 1.4;
};
const CoasterTrack: React.FC<{ z: number; frame: number; color?: string; speed?: number; cars?: number; scale?: number }> = ({ z, frame, color = "#e24a5a", speed = 0.16, cars = 3, scale = 1 }) => {
  const step = 0.5;
  const segs = useMemo(() => {
    const out: { x: number; y: number; len: number; ang: number }[] = [];
    for (let x = -17; x < 17 - step; x += step) {
      const y0 = profile(x);
      const y1 = profile(x + step);
      out.push({ x: x + step / 2, y: (y0 + y1) / 2, len: Math.hypot(step, y1 - y0) + 0.02, ang: Math.atan2(y1 - y0, step) });
    }
    return out;
  }, []);
  const head = -16 + ((frame * speed) % 32);
  return (
    <group position={[0, 0, z]} scale={[1, scale, 1]}>
      {segs.map((sg, i) => (
        <group key={i} position={[sg.x, sg.y, 0]} rotation={[0, 0, sg.ang]}>
          {[-0.38, 0.38].map((o) => (
            <Box key={o} p={[0, 0, o]} s={[sg.len, 0.12, 0.1]} c={color} />
          ))}
          <Box p={[0, -0.12, 0]} s={[sg.len, 0.12, 0.2]} c="#f4efe6" />
          {i % 2 === 0 && <Box p={[0, -0.04, 0]} s={[0.1, 0.06, 0.95]} c="#8a8a98" />}
        </group>
      ))}
      {segs.map((sg, i) =>
        i % 4 === 0 ? (
          <group key={`s${i}`}>
            <Box p={[sg.x, (sg.y - 0.2) / 2, 0.3]} s={[0.14, sg.y - 0.2, 0.14]} c="#f4efe6" />
            <Box p={[sg.x, (sg.y - 0.2) / 2, -0.3]} s={[0.14, sg.y - 0.2, 0.14]} c="#f4efe6" />
            {sg.y > 4 && <Box p={[sg.x, sg.y * 0.45, 0]} s={[0.08, 0.08, 0.7]} c="#d8d8e4" />}
          </group>
        ) : null
      )}
      {/* 走る列車(乗っている人が手を上げている) */}
      {Array.from({ length: cars }).map((_, k) => {
        const cx = head - k * 1.45;
        if (cx < -16.5 || cx > 16.5) return null;
        const y = profile(cx) + 0.34;
        const ang = Math.atan2(profile(cx + 0.3) - profile(cx - 0.3), 0.6);
        return (
          <group key={k} position={[cx, y, 0]} rotation={[0, 0, ang]}>
            <Box p={[0, 0, 0]} s={[1.25, 0.42, 0.95]} c={["#ffd45e", "#7fd8ff", "#ff9ac0"][k % 3]} />
            <Box p={[0.55, 0.15, 0]} s={[0.16, 0.5, 1.0]} c="#ffffff" />
            {[-0.25, 0.25].map((o, j) => (
              <Doll key={j} look={{ shirt: SHIRTS[(k * 2 + j) % SHIRTS.length], hair: HAIRS[(k + j) % 5], skin: SKINS[j] }} pose={{ position: [-0.05, 0.1, o * 1.4], rotationY: Math.PI / 2, walk: frame * 0.5 + k, moving: false, wave: 1, nod: 0 }} scale={0.5} />
            ))}
          </group>
        );
      })}
    </group>
  );
};

// ---------- 手前のジェットコースターの座席(主役の2人が乗る) ----------
export const CoasterCart: React.FC<{ frame: number }> = ({ frame }) => {
  const sh = Math.sin(frame * 1.1) * 0.012;
  return (
    <group position={[0, sh, 0.05]}>
      {/* 車体 */}
      <Box p={[0, 0.32, 0.0]} s={[2.5, 0.5, 2.0]} c="#e24a5a" />
      <Box p={[0, 0.25, 1.25]} s={[2.3, 0.4, 0.7]} c="#e24a5a" rot={[0.25, 0, 0]} />
      <Sph p={[0, 0.3, 1.6]} r={0.4} c="#ffd45e" sc={[1.3, 0.5, 0.5]} />
      <Box p={[0, 0.58, 0.05]} s={[2.54, 0.06, 2.04]} c="#ffd45e" />
      {/* 座席・背もたれ */}
      <Box p={[0, 0.7, -0.5]} s={[2.3, 1.0, 0.25]} c="#2b3a67" />
      <Box p={[0, 0.5, -0.1]} s={[2.2, 0.12, 0.9]} c="#3a4a85" />
      {/* 安全バー */}
      <Box p={[0, 0.86, 0.5]} s={[2.1, 0.1, 0.1]} c="#e8e8f0" />
      {[-0.55, 0.55].map((x) => (
        <Box key={x} p={[x, 0.68, 0.5]} s={[0.08, 0.38, 0.08]} c="#e8e8f0" />
      ))}
      {/* 車輪 */}
      {[-1.2, 1.2].map((x) =>
        [-0.7, 0.8].map((z) => <Cyl key={`${x}${z}`} p={[x, 0.05, z]} rt={0.18} h={0.14} c="#333" rot={[0, 0, Math.PI / 2]} />)
      )}
      {/* 後ろの車両(他のお客さん) */}
      <group position={[0, 0, -2.5]}>
        <Box p={[0, 0.32, 0]} s={[2.5, 0.5, 2.0]} c="#ffd45e" />
        <Box p={[0, 0.7, -0.5]} s={[2.3, 1.0, 0.25]} c="#2b3a67" />
        <Box p={[0, 0.86, 0.5]} s={[2.1, 0.1, 0.1]} c="#e8e8f0" />
        {[-0.8, 0, 0.8].map((x, i) => (
          <Doll key={i} look={{ shirt: SHIRTS[(i + 3) % 9], hair: HAIRS[i % 5], skin: SKINS[i % 3] }} pose={{ position: [x, 0.42, 0.0], rotationY: 0, walk: frame * 0.5 + i, moving: false, wave: 1, nod: 0 }} scale={0.95} />
        ))}
        <Box p={[0, 0.32, -2.5]} s={[2.5, 0.5, 2.0]} c="#7fd8ff" />
      </group>
    </group>
  );
};

// ---------- 場所ごとの配置 ----------
const sunnySky = (frame: number) => (
  <>
    <Sph p={[10, 17, -45]} r={3.5} c="#fff6c8" e="#fff2a0" ei={1.6} />
    <Cloud x={-12} y={17} z={-38} s={2.2} frame={frame} />
    <Cloud x={8} y={21} z={-42} s={2.6} frame={frame} />
    <Cloud x={24} y={14} z={-36} s={1.8} frame={frame} />
    <Cloud x={-30} y={22} z={-40} s={2.4} frame={frame} />
  </>
);
const farHills = (c1: string, c2: string) => (
  <>
    {[-30, -16, -2, 14, 28].map((x, i) => (
      <Sph key={i} p={[x, -4, -48]} r={14 + (i % 2) * 4} c={i % 2 ? c1 : c2} sc={[1.8, 0.8, 0.6]} />
    ))}
  </>
);

// 1) コースターに乗っている(高い所。後ろに他のアトラクション、下に遊園地)
const CoasterRide: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    {sunnySky(frame)}
    <group position={[0, -5, 0]}>
      <Ground c="#d8c3a0" />
      {farHills("#8fcf9a", "#7fc08c")}
      <CoasterTrack z={-12} frame={frame} color="#3b8be0" speed={0.13} cars={3} scale={1.25} />
      <CoasterTrack z={-19} frame={frame + 140} color="#ff8a5e" speed={0.1} cars={3} scale={1.5} />
      <FerrisWheel x={-6} z={-26} r={6} frame={frame} />
      <DropTower x={9} z={-22} frame={frame} />
      <Carousel x={-12} z={-14} s={0.9} frame={frame} />
      <Carousel x={13} z={-12} s={0.7} frame={frame} />
      <Tree x={4} z={-8} s={1.6} />
      <Tree x={-5} z={-7} s={1.5} c="#6cbf62" />
      <Tree x={-16} z={-9} s={1.2} c="#f2a0b8" />
      <Hedge x={-9} z={-5} w={6} />
      <Hedge x={10} z={-5} w={6} />
      <FlowerBed x={-7} z={-3} w={3} />
      <FlowerBed x={7.5} z={-3} w={3} seed={9} />
      <Kiosk x={-10} z={-8} c1="#ffd45e" />
      <Balloons x={-7.5} z={-6} frame={frame} n={8} />
      <Lamp x={6} z={-5} glow={0.3} />
      <Lamp x={-3} z={-5} glow={0.3} />
      <Crowd
        frame={frame}
        range={14}
        guests={[
          { x: -8, z: -5.6, dir: 1, speed: 0.012 },
          { x: 2, z: -6.2, dir: -1, speed: 0.01, s: 0.7 },
          { x: 8, z: -4.4, dir: 1, speed: 0.013 },
          { x: -2, z: -4.2, ry: 0.3, s: 0.9 },
          { x: -1, z: -4.2, ry: -0.3, s: 0.65 },
        ]}
      />
    </group>
    {/* 乗っているレール: 手前の軌道と高い支柱(足元が高い) */}
    <group position={[0, 0, 0.05]}>
      {Array.from({ length: 22 }).map((_, i) => (
        <Box key={i} p={[0, -0.12, -22 + i * 1.2]} s={[2.9, 0.1, 0.24]} c="#8a8a98" />
      ))}
      {[-1.1, 1.1].map((x) => (
        <Box key={x} p={[x, -0.03, -9]} s={[0.14, 0.14, 28]} c="#f4efe6" />
      ))}
      {[-18, -12, -6, -1].map((z) => (
        <group key={z}>
          {[-1.0, 1.0].map((x) => (
            <Box key={x} p={[x, -2.8, z]} s={[0.22, 5.2, 0.22]} c="#f4efe6" />
          ))}
          <Box p={[0, -2.4, z]} s={[2.0, 0.12, 0.12]} c="#d8d8e4" />
          <Box p={[0, -4.0, z]} s={[2.0, 0.12, 0.12]} c="#d8d8e4" />
        </group>
      ))}
    </group>
  </group>
);

const AMUSE_GUESTS: G[] = [
  { x: -9, z: -6.2, dir: 1, speed: 0.012 },
  { x: -3, z: -6.8, dir: -1, speed: 0.01, s: 0.7 },
  { x: 2, z: -5.8, dir: 1, speed: 0.014 },
  { x: 7, z: -6.4, dir: -1, speed: 0.011 },
  { x: 5, z: -4.4, ry: 0.5, s: 0.95 },
  { x: 6.1, z: -4.4, ry: -0.5, s: 0.7 },
  { x: -7.5, z: -4.2, ry: -0.4 },
  { x: -6.5, z: -4.1, ry: 0.4, s: 0.9 },
];

// 2) 降りた後の乗り場の出口(自販機・植木・他のお客さん・ゲート・観覧車)
const AmuseExit: React.FC<{ frame: number; dusk?: boolean }> = ({ frame, dusk }) => {
  const g = dusk ? 1 : 0.35;
  return (
    <group>
      <Ground c={dusk ? "#c9a58e" : "#e8d2b0"} />
      {/* 舗装のライン */}
      {Array.from({ length: 10 }).map((_, i) => (
        <Box key={i} p={[-18 + i * 4, 0.012, -3]} s={[0.06, 0.02, 14]} c={dusk ? "#b0907a" : "#d4bd98"} />
      ))}
      {dusk ? (
        <>
          <Sph p={[-14, 6, -44]} r={5} c="#ffd0a0" e="#ffb070" ei={1.6} />
          <Cloud x={-8} y={15} z={-38} s={2.4} frame={frame} c="#ffd6c8" />
          <Cloud x={14} y={19} z={-40} s={2.6} frame={frame} c="#f6c0c8" />
        </>
      ) : (
        sunnySky(frame)
      )}
      {farHills(dusk ? "#8a6f8f" : "#8fcf9a", dusk ? "#7a5f80" : "#7fc08c")}
      <FerrisWheel x={-5} z={-17} r={5.8} frame={frame} lights={dusk} />
      <DropTower x={9} z={-20} frame={frame} />
      <CoasterTrack z={-10} frame={frame} color="#e24a5a" speed={0.15} cars={3} />
      {/* 出口ゲート */}
      <group position={[3.6, 0, -4.5]}>
        {[-1.6, 1.6].map((x) => (
          <group key={x}>
            <Box p={[x, 1.6, 0]} s={[0.5, 3.2, 0.5]} c="#f4e4c8" />
            <Sph p={[x, 3.4, 0]} r={0.35} c="#ffd45e" />
          </group>
        ))}
        <Box p={[0, 3.35, 0]} s={[3.9, 0.5, 0.5]} c="#3b8be0" />
        <Box p={[0, 3.35, 0.27]} s={[2.6, 0.32, 0.04]} c="#ffffff" />
        <Box p={[-0.7, 3.35, 0.3]} s={[0.4, 0.16, 0.03]} c="#e24a5a" />
        <Box p={[0.1, 3.35, 0.3]} s={[0.8, 0.16, 0.03]} c="#3b8be0" />
        <Box p={[0.9, 3.35, 0.3]} s={[0.4, 0.16, 0.03]} c="#ffd45e" />
        {Array.from({ length: 7 }).map((_, i) => (
          <Sph key={i} p={[-1.5 + i * 0.5, 3.68, 0.1]} r={0.09} c="#fff0a0" e="#ffd45e" ei={g * 3} />
        ))}
        <Box p={[0, 0.5, -0.2]} s={[2.4, 0.08, 1.2]} c="#b34a56" />
      </group>
      <Fence x1={1.3} x2={-1.2} z={-4.5} h={1.0} c="#ffffff" />
      {/* 自販機・ゴミ箱・ベンチ */}
      <Vending x={-3.4} z={-3.4} c="#e24a5a" />
      <Vending x={-2.3} z={-3.4} c="#3b8be0" />
      <Bin x={-1.2} z={-3.2} />
      <Bench x={6.2} z={-2.6} w={2.2} />
      {/* 植木 */}
      <Tree x={-7.5} z={-4.2} s={1.15} />
      <Tree x={8.6} z={-5.4} s={1.3} c="#6cbf62" />
      <Tree x={-10.5} z={-8} s={1.1} />
      <Hedge x={-6} z={-3.0} w={3.2} />
      <FlowerBed x={-8.5} z={-2.0} w={2.6} />
      <FlowerBed x={1.2} z={-2.2} w={2.2} seed={5} />
      <Lamp x={-5} z={-2.6} glow={g} />
      <Lamp x={9.5} z={-3.0} glow={g} />
      <Bunting x1={-5} x2={9.5} y={3.5} z={-2.8} sag={0.7} n={20} />
      <Kiosk x={-10.5} z={-5.5} c1="#7fd8ff" c2="#ffffff" />
      <Balloons x={-8.7} z={-3.2} frame={frame} n={9} />
      <Crowd guests={AMUSE_GUESTS} frame={frame} range={16} />
    </group>
  );
};

// 3) 遊園地内のベンチ(座って休む)
const AmuseBench: React.FC<{ frame: number; dusk?: boolean }> = ({ frame, dusk }) => {
  const g = dusk ? 1 : 0.35;
  return (
    <group>
      <Ground c={dusk ? "#7aa86a" : "#9bd47a"} />
      <Box p={[0, 0.015, 2]} s={[60, 0.03, 8]} c={dusk ? "#c9a58e" : "#e8d2b0"} />
      {Array.from({ length: 30 }).map((_, i) => (
        <Box key={i} p={[-29 + i * 2, 0.035, 2]} s={[0.05, 0.02, 8]} c={dusk ? "#b0907a" : "#d4bd98"} />
      ))}
      {Array.from({ length: 6 }).map((_, i) => (
        <Box key={i} p={[0, 0.035, -1.5 + i * 1.4]} s={[60, 0.02, 0.05]} c={dusk ? "#b0907a" : "#d4bd98"} />
      ))}
      <Box p={[0, 0.015, -6]} s={[60, 0.03, 4]} c={dusk ? "#c9a58e" : "#e8d2b0"} />
      {dusk ? (
        <>
          <Sph p={[12, 5, -44]} r={5} c="#ffd0a0" e="#ffb070" ei={1.6} />
          <Cloud x={-6} y={16} z={-38} s={2.4} frame={frame} c="#ffd6c8" />
        </>
      ) : (
        sunnySky(frame)
      )}
      {farHills(dusk ? "#8a6f8f" : "#8fcf9a", dusk ? "#7a5f80" : "#7fc08c")}
      <Bench x={0} z={-0.1} w={2.8} />
      {/* ベンチの後ろの植え込みと木 */}
      <Hedge x={-4.6} z={-1.7} w={5.4} />
      <Hedge x={4.6} z={-1.7} w={5.4} />
      <Tree x={-6.2} z={-3.0} s={1.3} />
      <Tree x={6.4} z={-3.2} s={1.4} c="#6cbf62" />
      <Tree x={2.4} z={-3.4} s={1.0} c="#f2a0b8" />
      {/* 横の自販機・ゴミ箱・ランプ */}
      <Vending x={-3.5} z={-0.9} c="#ffd45e" />
      <Vending x={-2.4} z={-0.9} c="#7fd8ff" />
      <Bin x={3.3} z={-0.5} />
      <Lamp x={3.9} z={-1.2} glow={g} />
      <Lamp x={-5} z={-1.2} glow={g} />
      <FlowerBed x={5.5} z={1.6} w={2.4} seed={3} />
      {/* 奥の道を歩くお客さん */}
      <Crowd
        frame={frame}
        range={14}
        guests={[
          { x: -10, z: -6.5, dir: 1, speed: 0.013 },
          { x: -5, z: -6.0, dir: 1, speed: 0.013, s: 0.7 },
          { x: 3, z: -6.8, dir: -1, speed: 0.011 },
          { x: 8, z: -6.2, dir: -1, speed: 0.012, s: 0.9 },
          { x: -1.5, z: -5.6, dir: 1, speed: 0.009, s: 0.65 },
        ]}
      />
      <Balloons x={9} z={-5} frame={frame} n={8} />
      {/* アトラクション */}
      <Carousel x={0} z={-14} s={1.15} frame={frame} lights={dusk} />
      <FerrisWheel x={-10} z={-22} r={6} frame={frame} lights={dusk} />
      <DropTower x={11} z={-20} frame={frame} />
      <CoasterTrack z={-30} frame={frame} color="#3b8be0" speed={0.12} cars={3} scale={1.6} />
      <Kiosk x={8} z={-9.5} c1="#ff9a5e" c2="#ffffff" />
      <Bunting x1={-8} x2={8} y={4.2} z={-8.5} sag={0.9} n={22} />
    </group>
  );
};

// 4) 歩いている(背景が流れる)
const AmuseWalk: React.FC<{ frame: number }> = ({ frame }) => {
  const P = 16;
  const off = (frame * 0.06) % P;
  return (
    <group>
      <Ground c="#9bd47a" />
      <Box p={[0, 0.015, -0.5]} s={[120, 0.03, 8]} c="#efdcb8" />
      {Array.from({ length: 30 }).map((_, i) => (
        <Box key={i} p={[mod(-60 + i * 4 - off * 1.0, 120) - 60, 0.03, -0.5]} s={[0.05, 0.02, 8]} c="#dcc59a" />
      ))}
      {sunnySky(frame)}
      {farHills("#8fcf9a", "#7fc08c")}
      <FerrisWheel x={-4 - (frame * 0.004) % 1} z={-24} r={6.5} frame={frame} />
      <CoasterTrack z={-16} frame={frame} color="#e24a5a" speed={0.14} cars={3} scale={1.3} />
      <DropTower x={12} z={-26} frame={frame} />
      {[-1, 0, 1, 2].map((k) => {
        const ox = k * P - off;
        return (
          <group key={k} position={[ox, 0, 0]}>
            {/* 奥側: お店・植木・ランプ */}
            <Kiosk x={-5} z={-4.6} c1={k % 2 ? "#ff6f9a" : "#7fd8ff"} c2="#ffffff" />
            <Balloons x={-2.6} z={-4.0} frame={frame} n={8} />
            <Tree x={2} z={-4.8} s={1.2} c={k % 2 ? "#6cbf62" : "#f2a0b8"} />
            <Hedge x={5.5} z={-4.4} w={4} />
            <Kiosk x={9.5} z={-4.6} c1="#ffd45e" c2="#ffffff" ry={0} />
            <Lamp x={0} z={-3.6} glow={0.3} />
            <Lamp x={8} z={-3.6} glow={0.3} />
            <Bunting x1={0} x2={8} y={3.6} z={-3.4} sag={0.7} n={12} />
            <FlowerBed x={-9} z={-3.2} w={2.4} seed={k} />
            <Vending x={12.2} z={-4.0} c="#3b8be0" />
            {/* 手前側: ベンチ・植え込み */}
            <Hedge x={-6} z={-1.8} w={4.5} h={0.6} />
          </group>
        );
      })}
      <Carousel x={-2} z={-13} s={1.1} frame={frame} />
      <Crowd
        frame={frame}
        range={20}
        guests={[
          { x: -12, z: -2.4, dir: -1, speed: 0.055 },
          { x: -6, z: -1.6, dir: -1, speed: 0.058, s: 0.7 },
          { x: 4, z: -2.8, dir: -1, speed: 0.052 },
          { x: 11, z: -2.0, dir: -1, speed: 0.06, s: 0.95 },
          { x: -2, z: -3.4, dir: 1, speed: 0.07 },
          { x: 8, z: -3.0, dir: 1, speed: 0.066, s: 0.75 },
        ]}
      />
    </group>
  );
};

// 5) アトラクションの待ち行列(ゲート・柵・並ぶお客さん)
const AmuseQueue: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#e8d2b0" />
    {Array.from({ length: 12 }).map((_, i) => (
      <Box key={i} p={[-22 + i * 4, 0.012, -4]} s={[0.06, 0.02, 20]} c="#d4bd98" />
    ))}
    {sunnySky(frame)}
    {farHills("#8fcf9a", "#7fc08c")}
    <CoasterTrack z={-13} frame={frame} color="#e24a5a" speed={0.16} cars={3} scale={1.3} />
    <DropTower x={-10} z={-20} frame={frame} />
    <FerrisWheel x={9} z={-24} r={6} frame={frame} />
    {/* 入口ゲート(大きなアーチ) */}
    <group position={[0, 0, -6.5]}>
      {[-3, 3].map((x) => (
        <group key={x}>
          <Box p={[x, 2.2, 0]} s={[0.8, 4.4, 0.8]} c="#f4e4c8" />
          <Box p={[x, 4.5, 0]} s={[1.1, 0.3, 1.1]} c="#e24a5a" />
          <Sph p={[x, 5.0, 0]} r={0.4} c="#ffd45e" />
        </group>
      ))}
      <mesh position={[0, 4.4, 0]}>
        <torusGeometry args={[3, 0.25, 8, 28, Math.PI]} />
        <meshStandardMaterial color="#3b8be0" roughness={0.7} />
      </mesh>
      <Box p={[0, 4.4, 0]} s={[3.2, 0.9, 0.2]} c="#ffd45e" />
      <Box p={[-0.8, 4.4, 0.12]} s={[0.5, 0.5, 0.04]} c="#e24a5a" />
      <Box p={[0, 4.4, 0.12]} s={[0.9, 0.18, 0.04]} c="#3b8be0" />
      <Box p={[0.9, 4.4, 0.12]} s={[0.5, 0.5, 0.04]} c="#7fd8ff" />
      {Array.from({ length: 11 }).map((_, i) => {
        const a = (i / 10) * Math.PI;
        return <Sph key={i} p={[Math.cos(a) * 3, 4.4 + Math.sin(a) * 3, 0.3]} r={0.11} c="#fff0a0" e="#ffd45e" ei={1.4} />;
      })}
    </group>
    {/* 身長制限の看板 */}
    <group position={[5.2, 0, -3.2]}>
      <Cyl p={[0, 1.2, 0]} rt={0.05} h={2.4} c="#555" />
      <Box p={[0, 2.2, 0]} s={[1.3, 1.5, 0.08]} c="#ffffff" />
      <Box p={[0, 2.2, 0.05]} s={[1.1, 1.3, 0.02]} c="#ffe9a8" />
      <Sph p={[0, 2.5, 0.08]} r={0.22} c="#f6d1b1" />
      <Box p={[0, 2.1, 0.08]} s={[0.3, 0.5, 0.02]} c="#e45a5a" />
      <Box p={[0, 1.75, 0.08]} s={[1.0, 0.05, 0.02]} c="#3b8be0" />
    </group>
    {/* 待ち時間ボード */}
    <group position={[-5.4, 0, -3.2]}>
      <Cyl p={[-0.5, 1.2, 0]} rt={0.05} h={2.4} c="#555" />
      <Cyl p={[0.5, 1.2, 0]} rt={0.05} h={2.4} c="#555" />
      <Box p={[0, 2.0, 0]} s={[1.5, 0.9, 0.08]} c="#2b3a67" />
      {[0, 1, 2, 3].map((i) => (
        <Box key={i} p={[-0.45 + i * 0.3, 2.0, 0.06]} s={[0.2, 0.5, 0.02]} c={i < 3 ? "#ffd45e" : "#555"} />
      ))}
    </group>
    {/* 待ち行列の柵(ジグザグ) */}
    <Fence x1={-6} x2={-1.5} z={-4.6} c="#ffffff" />
    <Fence x1={1.5} x2={6} z={-4.6} c="#ffffff" />
    <Fence x1={-6} x2={6} z={-2.6} c="#ffffff" />
    <Box p={[-6, 0.5, -3.6]} s={[0.07, 1.0, 2.0]} c="#ffffff" />
    <Box p={[6, 0.5, -3.6]} s={[0.07, 1.0, 2.0]} c="#ffffff" />
    {/* 並んでいる人たち */}
    <Crowd
      frame={frame}
      guests={[
        { x: -4.4, z: -3.6, ry: 0.5 },
        { x: -3.3, z: -3.7, ry: 0.2, s: 0.7 },
        { x: -2.2, z: -3.5, ry: -0.3 },
        { x: 2.0, z: -3.7, ry: 0.3, s: 0.95 },
        { x: 3.1, z: -3.6, ry: -0.2 },
        { x: 4.4, z: -3.6, ry: -0.5, s: 0.7 },
        { x: -9, z: -2.6, dir: 1, speed: 0.012 },
        { x: 9, z: -5.4, dir: -1, speed: 0.011 },
      ]}
    />
    <Lamp x={-8} z={-3.2} glow={0.3} />
    <Lamp x={8} z={-3.2} glow={0.3} />
    <Bunting x1={-8} x2={8} y={3.9} z={-3.0} sag={0.8} n={22} />
    <Tree x={-10} z={-6} s={1.3} />
    <Tree x={11} z={-7} s={1.2} c="#6cbf62" />
    <Hedge x={-8} z={-1.2} w={3} h={0.7} />
    <Hedge x={8} z={-1.2} w={3} h={0.7} />
    <Balloons x={-10} z={-2.2} frame={frame} n={8} />
  </group>
);

// 6) 高くて揺れる吊り橋(谷の上)
const BridgeHigh: React.FC<{ frame: number }> = ({ frame }) => {
  const L = 36;
  const sway = Math.sin(frame * 0.11);
  const planks = Array.from({ length: 44 });
  const VY = -14; // 谷底の高さ
  return (
    <group>
      {/* 谷底: 川と岩と森(橋よりずっと下) */}
      <Ground c="#3f7a4a" y={VY} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, VY + 0.08, -16]}>
        <planeGeometry args={[140, 6]} />
        <meshStandardMaterial color="#4aa8d8" roughness={0.3} emissive="#2a78a8" emissiveIntensity={0.3} />
      </mesh>
      {Array.from({ length: 18 }).map((_, i) => (
        <Sph key={i} p={[-34 + i * 4 + rnd(i) * 2, VY + 0.2, -14 + rnd(i * 5) * 3 - (i % 2) * 4.5]} r={0.7 + rnd(i * 3) * 0.7} c="#8a8a8a" sc={[1.3, 0.7, 1]} />
      ))}
      {Array.from({ length: 36 }).map((_, i) => (
        <Tree key={i} x={-36 + i * 2.1 + rnd(i) * 1.5} z={-11 - rnd(i * 7) * 3 - (i % 3) * 6.5 - (i % 2 ? 8 : 0)} s={2.6} pine c={i % 2 ? "#2f7a4a" : "#3a8a52"} />
      ))}
      {/* 向こう側の谷の壁(岩と森) */}
      <Box p={[0, VY / 2 - 0.5, -30]} s={[90, -VY + 1, 10]} c="#4f7a52" />
      <Box p={[0, VY / 2 + 3, -34]} s={[90, -VY + 6, 8]} c="#46704a" />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -9, -14]}><planeGeometry args={[140, 60]} /><meshBasicMaterial color="#e8f2fa" transparent opacity={0.45} depthWrite={false} /></mesh>
      <Box p={[0, 6, -34.2]} s={[90, 1.2, 8.2]} c="#6cb35a" />
      {Array.from({ length: 22 }).map((_, i) => (
        <Tree key={i} x={-34 + i * 3.2 + rnd(i * 2) * 2} z={-30 + rnd(i) * 3} s={2.2} pine c={i % 2 ? "#2f7a4a" : "#3f8f56"} />
      ))}
      {/* 両岸の崖と橋のたもと */}
      {[-1, 1].map((sd) => (
        <group key={sd} position={[sd * 24, 0, -1]}>
          <Box p={[0, VY / 2, 0]} s={[14, -VY, 20]} c="#8c7a64" />
          <Box p={[sd * -3.5, VY / 2 + 3, 0]} s={[7, -VY - 6, 20]} c="#7a6a56" />
          <Box p={[0, -0.25, 0]} s={[14, 0.5, 20]} c="#6cb35a" />
          {Array.from({ length: 6 }).map((_, i) => (
            <Sph key={i} p={[sd * (-2 + rnd(i) * 4), 0.5, -8 + i * 3.4]} r={0.9 + rnd(i * 2) * 0.5} c="#5fae5a" sc={[1.3, 0.8, 1.1]} />
          ))}
        </group>
      ))}
      {/* 遠くの雪山 */}
      {[-34, -16, 2, 20, 36].map((x, i) => (
        <group key={i} position={[x, 4, -52]}>
          <Cone p={[0, 12, 0]} r={14 + (i % 2) * 4} h={24 + (i % 3) * 5} c={["#7a9ab0", "#6a8aa4", "#8aa6ba"][i % 3]} seg={6} />
          <Cone p={[0, 20.5 + (i % 3) * 2.5, 0]} r={4.4} h={7.4} c="#ffffff" seg={6} />
        </group>
      ))}
      <Sph p={[-14, 22, -50]} r={3.2} c="#fff6c8" e="#fff2a0" ei={1.6} />
      <Cloud x={-16} y={16} z={-40} s={2.4} frame={frame} />
      <Cloud x={6} y={22} z={-44} s={2.8} frame={frame} />
      <Cloud x={26} y={14} z={-38} s={2.0} frame={frame} />
      {/* 橋(ゆれる) */}
      <group rotation={[0, 0, sway * 0.012]} position={[0, 0, sway * 0.04]}>
        {planks.map((_, i) => (
          <Box key={i} p={[-L / 2 + i * (L / 43), -0.08 + Math.sin(frame * 0.14 + i * 0.55) * 0.05, 0]} s={[0.55, 0.14, 3.0]} c={i % 3 ? "#b88a55" : "#a87a48"} rot={[0, 0, Math.sin(frame * 0.14 + i * 0.55) * 0.05]} />
        ))}
        {[-1.45, 1.45].map((z) => (
          <group key={z}>
            {Array.from({ length: 36 }).map((_, i) => {
              const u = i / 35;
              const x = -L / 2 + u * L;
              const dip = Math.sin(u * Math.PI) * 0.55;
              return <Box key={i} p={[x, 1.8 - dip, z]} s={[L / 35 + 0.05, 0.08, 0.08]} c="#e8d8b8" />;
            })}
            {Array.from({ length: 36 }).map((_, i) => {
              const u = i / 35;
              const x = -L / 2 + u * L;
              const dip = Math.sin(u * Math.PI) * 0.55;
              return <Box key={`l${i}`} p={[x, (1.8 - dip) / 2 - 0.1, z]} s={[0.04, 1.8 - dip, 0.04]} c="#d8c8a0" />;
            })}
            <Box p={[0, -0.2, z * 0.98]} s={[L, 0.09, 0.09]} c="#cbb68a" />
          </group>
        ))}
      </group>
      {[-1, 1].map((sd) => (
        <group key={sd} position={[sd * (L / 2 + 0.6), 0, 0]}>
          {[-1.45, 1.45].map((z) => (
            <Box key={z} p={[0, 1.4, z]} s={[0.4, 2.8, 0.4]} c="#7a5230" />
          ))}
          <Box p={[0, 2.6, 0]} s={[0.4, 0.3, 3.4]} c="#7a5230" />
        </group>
      ))}
    </group>
  );
};

// 7) 低くて安定した橋(小川の上の頑丈な木の橋)
const BridgeLow: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Ground c="#8fd07a" />
    {/* 小川(手前に流れてくる)と川岸 */}
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.03, 0]}>
      <planeGeometry args={[3.6, 120]} />
      <meshStandardMaterial color="#6cc4e8" roughness={0.25} emissive="#3a8ab8" emissiveIntensity={0.3} />
    </mesh>
    {[-1, 1].map((sd) => (
      <Box key={sd} p={[sd * 1.95, 0.08, 0]} s={[0.5, 0.18, 120]} c="#b8a888" />
    ))}
    {Array.from({ length: 12 }).map((_, i) => (
      <Box key={i} p={[((i * 37) % 7) / 4 - 0.8, 0.06, -26 + i * 5 + ((frame * 0.03) % 5)]} s={[0.9, 0.02, 0.12]} c="#ffffff" op={0.6} />
    ))}
    {Array.from({ length: 16 }).map((_, i) => (
      <Sph key={i} p={[(i % 2 ? 1 : -1) * (2.3 + rnd(i) * 0.5), 0.15, -14 + i * 1.7]} r={0.28 + rnd(i * 3) * 0.3} c="#9a9a9a" sc={[1.2, 0.6, 1]} />
    ))}
    {Array.from({ length: 12 }).map((_, i) => (
      <Cyl key={i} p={[(i % 2 ? 1 : -1) * (2.2 + rnd(i * 2) * 0.4), 0.45, -10 + i * 1.5]} rt={0.02} h={0.9} c="#7a9a4a" seg={4} />
    ))}
    {/* 橋: 低くて太い梁・厚い床板・石の橋台 */}
    <group>
      <Box p={[0, 0.82, 0]} s={[7.2, 0.28, 3.4]} c="#b88a55" />
      {[-1.4, 0, 1.4].map((z) => (
        <Box key={z} p={[0, 0.5, z]} s={[7.2, 0.34, 0.34]} c="#8f5f35" />
      ))}
      {Array.from({ length: 14 }).map((_, i) => (
        <Box key={i} p={[-3.25 + i * 0.5, 0.97, 0]} s={[0.03, 0.03, 3.4]} c="#7a5230" />
      ))}
      {/* 橋脚(川の中にしっかり立つ) */}
      {[-1.3, 1.3].map((x) =>
        [-1.4, 1.4].map((z) => <Box key={`${x}${z}`} p={[x, 0.25, z]} s={[0.4, 0.6, 0.4]} c="#7a5230" />)
      )}
      {/* 手すり(低め・太い) */}
      {[-1.6, 1.6].map((z) => (
        <group key={z}>
          <Box p={[0, 1.55, z]} s={[7.2, 0.14, 0.2]} c="#9a6a40" />
          <Box p={[0, 1.2, z]} s={[7.2, 0.1, 0.14]} c="#9a6a40" />
          {Array.from({ length: 7 }).map((_, i) => (
            <Box key={i} p={[-3.3 + i * 1.1, 1.2, z]} s={[0.18, 0.95, 0.18]} c="#7a5230" />
          ))}
        </group>
      ))}
      {/* 石の橋台 */}
      {[-1, 1].map((sd) => (
        <group key={sd} position={[sd * 4.0, 0, 0]}>
          <Box p={[0, 0.45, 0]} s={[1.6, 0.9, 3.8]} c="#a8a49a" />
          <Box p={[0, 0.95, 0]} s={[1.7, 0.12, 3.9]} c="#c0bcb0" />
          {Array.from({ length: 3 }).map((_, i) => (
            <Box key={i} p={[0, 0.2 + i * 0.28, 1.91]} s={[1.5, 0.03, 0.03]} c="#8a867c" />
          ))}
        </group>
      ))}
    </group>
    {/* 橋の両側の遊歩道 */}
    <Box p={[-9, 0.02, 0]} s={[8, 0.04, 2.2]} c="#efdcb8" />
    <Box p={[9, 0.02, 0]} s={[8, 0.04, 2.2]} c="#efdcb8" />
    {/* 周りの景色 */}
    <Tree x={-6} z={-4.5} s={1.3} />
    <Tree x={7} z={-5} s={1.5} c="#6cbf62" />
    <Tree x={-11} z={-8} s={1.4} c="#f2a0b8" />
    <Tree x={12} z={-9} s={1.2} />
    <Tree x={-3.5} z={-9} s={1.0} c="#6cbf62" />
    <FlowerBed x={-5.5} z={2.8} w={3} />
    <FlowerBed x={6} z={3.2} w={3} seed={4} />
    <Lamp x={-3.7} z={-2.2} glow={0.2} h={3.0} />
    <Lamp x={3.7} z={-2.2} glow={0.2} h={3.0} />
    <Bench x={7.5} z={-2.6} w={2.2} />
    <Bin x={-7.5} z={-2.2} />
    <Fence x1={-12} x2={-6} z={-3.4} />
    <Box p={[-16, 2.2, -14]} s={[4, 3.2, 3.5]} c="#f4e4c8" />
    <Cone p={[-16, 4.9, -14]} r={3.4} h={2.2} c="#e24a5a" seg={4} />
    <Box p={[-16, 1.6, -12.2]} s={[0.8, 1.4, 0.05]} c="#8f5f35" />
    {sunnySky(frame)}
    {farHills("#8fcf9a", "#7fc08c")}
    {[-24, -8, 10, 26].map((x, i) => (
      <Sph key={i} p={[x, -3, -30]} r={9} c={["#7fc08c", "#6fb07c", "#8fd09a", "#7fc08c"][i]} sc={[1.6, 0.9, 1]} />
    ))}
  </group>
);

// 8) 夜景の展望テラス
const windowTexture = (seed: number) => {
  const cv = document.createElement("canvas");
  cv.width = 64;
  cv.height = 128;
  const ctx = cv.getContext("2d")!;
  ctx.fillStyle = "#000000";
  ctx.fillRect(0, 0, 64, 128);
  for (let y = 6; y < 124; y += 10) {
    for (let x = 6; x < 60; x += 9) {
      if (rnd(seed * 97 + y * 3 + x) > 0.38) {
        ctx.fillStyle = rnd(seed + x * y) > 0.5 ? "#ffe6a0" : "#fff6d8";
        ctx.fillRect(x, y, 5, 6);
      }
    }
  }
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
};
const Overlook: React.FC<{ frame: number }> = ({ frame }) => {
  const tex = useMemo(() => [windowTexture(1), windowTexture(2), windowTexture(3)], []);
  const blds = useMemo(
    () =>
      Array.from({ length: 46 }).map((_, i) => {
        const x = -34 + i * 1.5 + rnd(i) * 1.2;
        const z = -12 - rnd(i * 3) * 24;
        const w = 2.2 + rnd(i * 5) * 2.2;
        const h = 4 + rnd(i * 7) * 13 * (1 - Math.abs(x) / 70);
        return { x, z, w, h, t: i % 3 };
      }),
    []
  );
  return (
    <group>
      {/* 手前の展望台 */}
      <Ground c="#0a0e24" y={-30} />
      <Box p={[0, -0.5, 9]} s={[70, 1, 24]} c="#4a5070" />
      {Array.from({ length: 24 }).map((_, i) => (
        <Box key={i} p={[-30 + i * 2.6, 0.01, 9]} s={[0.06, 0.02, 24]} c="#6a72a0" />
      ))}
      {Array.from({ length: 9 }).map((_, i) => (
        <Box key={i} p={[0, 0.01, -2.2 + i * 1.6]} s={[70, 0.02, 0.06]} c="#6a72a0" />
      ))}
      {/* 頭上のイルミネーション */}
      {[-1, 0, 1].map((k) => (
        <group key={k}>
          {Array.from({ length: 26 }).map((_, i) => {
            const u = i / 25;
            return <Sph key={i} p={[-12 + u * 24, 4.3 - Math.sin(u * Math.PI) * 0.9 + k * 0.0, -1.2 + k * 3.2]} r={0.1} c="#fff0c0" e={i % 2 ? "#ff9ac0" : "#ffe08a"} ei={2.2} />;
          })}
        </group>
      ))}
      <Box p={[0, 0.55, -2.8]} s={[40, 0.9, 0.5]} c="#3a4060" />
      <Box p={[0, 1.2, -2.8]} s={[40, 0.1, 0.18]} c="#c8cde8" />
      {Array.from({ length: 24 }).map((_, i) => (
        <Box key={i} p={[-20 + i * 1.7, 1.55, -2.8]} s={[0.05, 0.7, 0.05]} c="#c8cde8" />
      ))}
      <Box p={[0, 1.95, -2.8]} s={[40, 0.06, 0.06]} c="#c8cde8" />
      {[-7, 0, 7].map((x) => (
        <Lamp key={x} x={x} z={-2.2} glow={0.9} h={3.4} />
      ))}
      <Bench x={-6} z={-1.4} w={2.2} />
      <Bench x={6.5} z={-1.4} w={2.2} />
      <Box p={[0, 1.1, -3.2]} s={[40, 0.1, 0.1]} c="#c8cde8" />
      {/* 空: 月と星 */}
      <mesh position={[10, 20, -50]}>
        <sphereGeometry args={[2.6, 20, 20]} />
        <meshBasicMaterial color="#fff6d0" fog={false} />
      </mesh>
      {Array.from({ length: 90 }).map((_, i) => (
        <mesh key={i} position={[-40 + rnd(i) * 80, 10 + rnd(i * 3) * 28, -50]}>
          <sphereGeometry args={[0.09 + rnd(i * 5) * 0.1, 6, 6]} />
          <meshBasicMaterial color="#ffffff" fog={false} />
        </mesh>
      ))}
      <group position={[0, -5.5, 0]}>
      {/* 街のビル(窓が光る) */}
      {blds.map((b, i) => (
        <group key={i} position={[b.x, 0, b.z]}>
          <mesh position={[0, b.h / 2 - 3, 0]}>
            <boxGeometry args={[b.w, b.h + 6, b.w]} />
            <meshStandardMaterial color="#1c2140" roughness={0.9} />
          </mesh>
          <mesh position={[0, b.h / 2 - 3, b.w / 2 + 0.02]}>
            <planeGeometry args={[b.w * 0.92, b.h + 5.5]} />
            <meshBasicMaterial map={tex[b.t]} fog={false} transparent blending={THREE.AdditiveBlending} depthWrite={false} />
          </mesh>
          {b.h > 12 && <Box p={[0, b.h + 0.4 - 3 + 3, 0]} s={[0.1, 1.2, 0.1]} c="#ff4a4a" e="#ff2020" ei={frame % 40 < 20 ? 2 : 0.2} />}
        </group>
      ))}
      {/* 赤白のタワー */}
      <group position={[4.5, 0, -22]}>
        {Array.from({ length: 6 }).map((_, i) => (
          <Cyl key={i} p={[0, 1.8 + i * 2.6, 0]} rt={1.0 - i * 0.14} rb={1.2 - i * 0.14} h={2.6} c={i % 2 ? "#ffffff" : "#ff5a3a"} e={i % 2 ? "#ffe9d0" : "#ff3a1a"} ei={0.35} seg={8} />
        ))}
        <Cyl p={[0, 7.4, 0]} rt={1.5} rb={1.3} h={0.6} c="#ff7a4a" e="#ffb070" ei={0.9} seg={8} />
        <Cyl p={[0, 17.6, 0]} rt={0.06} rb={0.25} h={3.2} c="#ffffff" />
        <Sph p={[0, 19.3, 0]} r={0.18} c="#ff4a4a" e="#ff2020" ei={frame % 30 < 15 ? 3 : 0.3} />
      </group>
      {/* 川(湾)とライトの反射、橋 */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.9, -7]}>
        <planeGeometry args={[120, 8]} />
        <meshStandardMaterial color="#10183a" roughness={0.2} emissive="#16204a" emissiveIntensity={0.4} />
      </mesh>
      {Array.from({ length: 34 }).map((_, i) => (
        <Box key={i} p={[-30 + i * 1.9, -0.85, -7 + ((i * 7) % 5) - 2]} s={[0.12, 0.02, 1.6]} c="#ffd9a0" e="#ffd27a" ei={1.4} op={0.7} />
      ))}
      {/* 道路を走る車のライト */}
      {Array.from({ length: 10 }).map((_, i) => (
        <Box key={i} p={[mod(-30 + i * 6.5 + frame * (i % 2 ? 0.09 : -0.07) + 40, 80) - 40, -0.2, -11 - (i % 2) * 1.2]} s={[0.5, 0.18, 0.28]} c={i % 2 ? "#ff5a4a" : "#fff4c0"} e={i % 2 ? "#ff2a1a" : "#fff0a0"} ei={2.4} />
      ))}
      {/* 吊り橋のライト列 */}
      {Array.from({ length: 22 }).map((_, i) => {
        const x = -16 + i * 1.5;
        const dip = 2.2 - Math.sin((i / 21) * Math.PI) * 2.0;
        return (
          <group key={i}>
            <Sph p={[x, 0.7 + dip + 0.5, -8.8]} r={0.1} c="#ffe6a0" e="#ffd27a" ei={2.4} />
            <Box p={[x, 0.2, -8.8]} s={[1.5, 0.12, 0.5]} c="#ffd9a0" e="#ffd27a" ei={0.8} />
          </group>
        );
      })}
      {[-16, 17].map((x) => (
        <Box key={x} p={[x, 2.4, -8.8]} s={[0.3, 5, 0.3]} c="#4a5070" />
      ))}
      </group>
    </group>
  );
};

export const NEW_PLACES = ["coaster_ride", "exit", "exit_dusk", "bench", "bench_dusk", "walk", "queue", "bridge_high", "bridge_low", "overlook"] as const;
export type NewPlace = (typeof NEW_PLACES)[number];

export const NEW_LOOK: Record<NewPlace, { bg: string; fog: string; amb: number; ambColor: string; dir: number; dirColor: string; dirPos: V3 }> = {
  coaster_ride: { bg: "#8fd0f4", fog: "#cfe9f8", amb: 0.95, ambColor: "#ffffff", dir: 1.4, dirColor: "#fff6e0", dirPos: [6, 14, 10] },
  exit: { bg: "#9fd6f6", fog: "#d4ecf9", amb: 0.95, ambColor: "#ffffff", dir: 1.4, dirColor: "#fff6e0", dirPos: [6, 14, 10] },
  exit_dusk: { bg: "#f2a07e", fog: "#f6b69a", amb: 0.9, ambColor: "#ffd9c0", dir: 1.2, dirColor: "#ffb888", dirPos: [-8, 7, 10] },
  bench: { bg: "#a4d8f6", fog: "#d4ecf9", amb: 0.95, ambColor: "#ffffff", dir: 1.4, dirColor: "#fff6e0", dirPos: [6, 14, 10] },
  bench_dusk: { bg: "#f0a98a", fog: "#f6bba2", amb: 0.9, ambColor: "#ffd9c0", dir: 1.2, dirColor: "#ffb888", dirPos: [8, 7, 10] },
  walk: { bg: "#9fd6f6", fog: "#d4ecf9", amb: 0.95, ambColor: "#ffffff", dir: 1.4, dirColor: "#fff6e0", dirPos: [-6, 14, 10] },
  queue: { bg: "#a0d8f6", fog: "#d4ecf9", amb: 0.95, ambColor: "#ffffff", dir: 1.4, dirColor: "#fff6e0", dirPos: [6, 14, 10] },
  bridge_high: { bg: "#8cc8ee", fog: "#bcdcf0", amb: 0.95, ambColor: "#eef6ff", dir: 1.4, dirColor: "#fff2d6", dirPos: [6, 14, 9] },
  bridge_low: { bg: "#9ad4f4", fog: "#d0eaf8", amb: 0.95, ambColor: "#ffffff", dir: 1.4, dirColor: "#fff6e0", dirPos: [6, 14, 9] },
  overlook: { bg: "#0a1030", fog: "#0e1638", amb: 0.8, ambColor: "#9aa4e8", dir: 0.9, dirColor: "#c8d0ff", dirPos: [0, 8, 12] },
};

export const Backdrop2: React.FC<{ place: NewPlace; frame: number }> = ({ place, frame }) => {
  switch (place) {
    case "coaster_ride":
      return <CoasterRide frame={frame} />;
    case "exit":
      return <AmuseExit frame={frame} />;
    case "exit_dusk":
      return <AmuseExit frame={frame} dusk />;
    case "bench":
      return <AmuseBench frame={frame} />;
    case "bench_dusk":
      return <AmuseBench frame={frame} dusk />;
    case "walk":
      return <AmuseWalk frame={frame} />;
    case "queue":
      return <AmuseQueue frame={frame} />;
    case "bridge_high":
      return <BridgeHigh frame={frame} />;
    case "bridge_low":
      return <BridgeLow frame={frame} />;
    case "overlook":
      return <Overlook frame={frame} />;
  }
};

// 主役2人の立ち方(場所ごと)
export const NEW_STAGE: Record<NewPlace, { mode: "cart" | "bench" | "front" | "walk" | "watch"; y: number }> = {
  coaster_ride: { mode: "cart", y: 0.5 },
  exit: { mode: "front", y: 0 },
  exit_dusk: { mode: "front", y: 0 },
  bench: { mode: "bench", y: 0.42 },
  bench_dusk: { mode: "bench", y: 0.42 },
  walk: { mode: "walk", y: 0 },
  queue: { mode: "front", y: 0 },
  bridge_high: { mode: "front", y: 0.0 },
  bridge_low: { mode: "front", y: 0.96 },
  overlook: { mode: "watch", y: 0 },
};

// 共通部品を他の場所セット(Places3.tsx など)から使えるようにする
export { Box, Cyl, Sph, Cone, Ground, Tree, Hedge, FlowerBed, Bench, Vending, Bin, Lamp, Balloons, Kiosk, Bunting, Fence, Cloud, Crowd, sunnySky, farHills };
export type { G };
