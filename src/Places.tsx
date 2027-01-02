import React from "react";
import { Doll, Heart } from "./Doll";
import { easeInOutCubic } from "./layout";
import type { CafePair, SceneDef } from "./script";
import { Backdrop3, P3_LOOK, P3_PLACES, type P3Place } from "./Places3";
import { Backdrop25, P25_LOOK, P25_PLACES, type P25Place } from "./Places25";
import { Backdrop26, P26_LOOK, P26_PLACES, type P26Place } from "./Places26";
import { Backdrop27, P27_LOOK, P27_PLACES, type P27Place } from "./Places27";
import { Backdrop30, P30_LOOK, P30_PLACES, type P30Place } from "./Places30";
import { Backdrop31, P31_LOOK, P31_PLACES, type P31Place } from "./Places31";
import { Backdrop29, P29_LOOK, P29_PLACES, type P29Place } from "./Places29";
import { Backdrop28, P28_LOOK, P28_PLACES, type P28Place } from "./Places28";
import { Backdrop24, P24_LOOK, P24_PLACES, type P24Place } from "./Places24";
import { Backdrop23, P23_LOOK, P23_PLACES, type P23Place } from "./Places23";
import { Backdrop22, P22_LOOK, P22_PLACES, type P22Place } from "./Places22";
import { Backdrop21, P21_LOOK, P21_PLACES, type P21Place } from "./Places21";
import { Backdrop20, P20_LOOK, P20_PLACES, type P20Place } from "./Places20";
import { Backdrop19, P19_LOOK, P19_PLACES, type P19Place } from "./Places19";
import { Backdrop18, P18_LOOK, P18_PLACES, type P18Place } from "./Places18";
import { Backdrop17, P17_LOOK, P17_PLACES, type P17Place } from "./Places17";
import { Backdrop16, P16_LOOK, P16_PLACES, type P16Place } from "./Places16";
import { Backdrop15, P15_LOOK, P15_PLACES, type P15Place } from "./Places15";
import { Backdrop14, P14_LOOK, P14_PLACES, type P14Place } from "./Places14";
import { Backdrop13, P13_LOOK, P13_PLACES, type P13Place } from "./Places13";
import { Backdrop12, P12_LOOK, P12_PLACES, type P12Place } from "./Places12";
import { Backdrop11, P11_LOOK, P11_PLACES, type P11Place } from "./Places11";
import { Backdrop10, P10_LOOK, P10_PLACES, type P10Place } from "./Places10";
import { Backdrop9, P9_LOOK, P9_PLACES, type P9Place } from "./Places9";
import { Backdrop8, P8_LOOK, P8_PLACES, type P8Place } from "./Places8";
import { Backdrop7, P7_LOOK, P7_PLACES, type P7Place } from "./Places7";
import { Backdrop6, P6_LOOK, P6_PLACES, type P6Place } from "./Places6";
import { Backdrop5, P5_LOOK, P5_PLACES, type P5Place } from "./Places5";
import { Backdrop4, P4_LOOK, P4_PLACES, type P4Place } from "./Places4";
import { Backdrop2, CoasterCart, NEW_LOOK, NEW_PLACES, NEW_STAGE, type NewPlace } from "./Places2";

export type Place = "cafe" | "street" | "dinner" | "bar" | "sunset" | "night" | "park" | "aquarium" | "rain" | "fireworks" | NewPlace | P3Place | P4Place | P5Place | P6Place | P7Place | P8Place | P9Place | P10Place | P11Place | P12Place | P13Place | P14Place | P15Place | P16Place | P17Place | P18Place | P19Place | P20Place | P21Place | P22Place | P23Place | P24Place | P25Place | P26Place | P27Place | P28Place | P29Place | P30Place | P31Place;

export const PLACE_LOOK: Record<string, { bg: string; fog: string; amb: number; ambColor: string; dir: number; dirColor: string; dirPos: [number, number, number] }> = {
  cafe: { bg: "#a8d4f6", fog: "#cfe6f7", amb: 0.85, ambColor: "#ffffff", dir: 1.5, dirColor: "#ffffff", dirPos: [7, 14, 9] },
  street: { bg: "#ff9a6b", fog: "#ffb48a", amb: 0.75, ambColor: "#ffd9b8", dir: 1.5, dirColor: "#ffb36b", dirPos: [-10, 5, 8] },
  dinner: { bg: "#2a1810", fog: "#2a1810", amb: 0.85, ambColor: "#ffd9a8", dir: 1.0, dirColor: "#ffc27a", dirPos: [0, 6, 10] },
  bar: { bg: "#0e1230", fog: "#0e1230", amb: 1.0, ambColor: "#b8baff", dir: 1.4, dirColor: "#ffd0e6", dirPos: [0, 6, 12] },
  sunset: { bg: "#ff8f5e", fog: "#ffa77a", amb: 1.0, ambColor: "#ffd0aa", dir: 1.2, dirColor: "#ffc090", dirPos: [4, 6, 10] },
  park: { bg: "#f0a08a", fog: "#f3b7a0", amb: 0.95, ambColor: "#ffe0c8", dir: 1.2, dirColor: "#ffc79a", dirPos: [6, 8, 10] },
  aquarium: { bg: "#06183a", fog: "#0a2850", amb: 0.9, ambColor: "#9ad0ff", dir: 1.1, dirColor: "#bfe6ff", dirPos: [0, 6, 12] },
  rain: { bg: "#6d7f9c", fog: "#8a9ab4", amb: 0.95, ambColor: "#d4dff0", dir: 1.0, dirColor: "#e6eeff", dirPos: [0, 8, 10] },
  fireworks: { bg: "#070a24", fog: "#0d1236", amb: 0.95, ambColor: "#b0b8ff", dir: 1.1, dirColor: "#ffd9f0", dirPos: [0, 8, 12] },
  night: { bg: "#0b1030", fog: "#141b4a", amb: 1.0, ambColor: "#a8b4ff", dir: 1.3, dirColor: "#c4ccff", dirPos: [0, 6, 12] },
};
Object.assign(PLACE_LOOK, NEW_LOOK);
Object.assign(PLACE_LOOK, P3_LOOK);
Object.assign(PLACE_LOOK, P4_LOOK);
Object.assign(PLACE_LOOK, P5_LOOK);
Object.assign(PLACE_LOOK, P6_LOOK);
Object.assign(PLACE_LOOK, P7_LOOK);
Object.assign(PLACE_LOOK, P8_LOOK);
Object.assign(PLACE_LOOK, P9_LOOK);
Object.assign(PLACE_LOOK, P10_LOOK);
Object.assign(PLACE_LOOK, P11_LOOK);
Object.assign(PLACE_LOOK, P12_LOOK);
Object.assign(PLACE_LOOK, P13_LOOK);
Object.assign(PLACE_LOOK, P14_LOOK);
Object.assign(PLACE_LOOK, P15_LOOK);
Object.assign(PLACE_LOOK, P16_LOOK);
Object.assign(PLACE_LOOK, P17_LOOK);
Object.assign(PLACE_LOOK, P18_LOOK);
Object.assign(PLACE_LOOK, P19_LOOK);
Object.assign(PLACE_LOOK, P20_LOOK);
Object.assign(PLACE_LOOK, P21_LOOK);
Object.assign(PLACE_LOOK, P22_LOOK);
Object.assign(PLACE_LOOK, P23_LOOK);
Object.assign(PLACE_LOOK, P24_LOOK);
Object.assign(PLACE_LOOK, P25_LOOK);
Object.assign(PLACE_LOOK, P26_LOOK);
Object.assign(PLACE_LOOK, P27_LOOK);
Object.assign(PLACE_LOOK, P28_LOOK);
Object.assign(PLACE_LOOK, P29_LOOK);
Object.assign(PLACE_LOOK, P30_LOOK);
Object.assign(PLACE_LOOK, P31_LOOK);

const mod = (a: number, n: number) => ((a % n) + n) % n;

const Floor: React.FC<{ color: string; size?: number }> = ({ color, size = 120 }) => (
  <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
    <planeGeometry args={[size, size]} />
    <meshStandardMaterial color={color} roughness={0.95} />
  </mesh>
);

// 夕方の街(後ろが流れて歩いている感じ)
const Street: React.FC<{ frame: number }> = ({ frame }) => {
  const sp = frame * 0.075;
  return (
    <group>
      <Floor color="#7d7d86" />
      <mesh position={[0, 0.02, -2.4]} receiveShadow>
        <boxGeometry args={[80, 0.04, 2.2]} />
        <meshStandardMaterial color="#c9c3b8" roughness={0.9} />
      </mesh>
      {/* 夕日 */}
      <mesh position={[-14, 5, -40]}>
        <sphereGeometry args={[5, 24, 24]} />
        <meshStandardMaterial color="#ffe3a0" emissive="#ffd27a" emissiveIntensity={1.4} />
      </mesh>
      {/* 建物(ゆっくり流れる) */}
      {Array.from({ length: 9 }).map((_, i) => {
        const x = mod(i * 6 - sp * 0.55 + 27, 54) - 27;
        const h = 5 + ((i * 7) % 5) * 1.3;
        return (
          <group key={i} position={[x, 0, -7.5]}>
            <mesh position={[0, h / 2, 0]}>
              <boxGeometry args={[5, h, 3.5]} />
              <meshStandardMaterial color={["#e8c7a8", "#c7b6c9", "#d9a88f", "#b9c0d6"][i % 4]} roughness={0.95} />
            </mesh>
            {[0, 1, 2].map((r) =>
              [-1.5, 0, 1.5].map((c) => (
                <mesh key={r * 3 + c} position={[c, 1.6 + r * 1.5, 1.78]}>
                  <boxGeometry args={[0.8, 0.8, 0.05]} />
                  <meshStandardMaterial color="#ffe08a" emissive="#ffd060" emissiveIntensity={0.8} />
                </mesh>
              )),
            )}
          </group>
        );
      })}
      {/* 街灯(手前で速く流れる) */}
      {Array.from({ length: 8 }).map((_, i) => {
        const x = mod(i * 6 - sp * 1.6 + 24, 48) - 24;
        return (
          <group key={i} position={[x, 0, -3.5]}>
            <mesh position={[0, 2.2, 0]}>
              <cylinderGeometry args={[0.05, 0.07, 4.4, 8]} />
              <meshStandardMaterial color="#3a3a44" />
            </mesh>
            <mesh position={[0, 4.5, 0]}>
              <sphereGeometry args={[0.3, 12, 12]} />
              <meshStandardMaterial color="#fff2c2" emissive="#ffd37a" emissiveIntensity={1.2} />
            </mesh>
          </group>
        );
      })}
      {/* 街路樹 */}
      {Array.from({ length: 6 }).map((_, i) => {
        const x = mod(i * 8 - sp * 1.2 + 24, 48) - 24;
        return (
          <group key={i} position={[x + 2, 0, -3]}>
            <mesh position={[0, 0.9, 0]}>
              <cylinderGeometry args={[0.12, 0.16, 1.8, 8]} />
              <meshStandardMaterial color="#6b4a32" />
            </mesh>
            <mesh position={[0, 2.5, 0]}>
              <sphereGeometry args={[0.95, 14, 14]} />
              <meshStandardMaterial color="#d98a55" roughness={0.9} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
};

// レストランの夜ごはん
const Dinner: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Floor color="#4a2f22" />
    <mesh position={[0, 5, -7]}>
      <boxGeometry args={[40, 10, 0.3]} />
      <meshStandardMaterial color="#5a3426" roughness={1} />
    </mesh>
    {[-6, 6].map((x, i) => (
      <mesh key={i} position={[x, 3.4, -6.8]}>
        <boxGeometry args={[3, 3.6, 0.1]} />
        <meshStandardMaterial color="#1b2a55" emissive="#2a3f86" emissiveIntensity={0.5} />
      </mesh>
    ))}
    {[-4.5, 0, 4.5].map((x, i) => (
      <group key={i} position={[x, 6, -3]}>
        <mesh position={[0, 0.9, 0]}>
          <cylinderGeometry args={[0.02, 0.02, 1.8, 6]} />
          <meshStandardMaterial color="#333" />
        </mesh>
        <mesh>
          <sphereGeometry args={[0.35, 16, 16]} />
          <meshStandardMaterial color="#ffd48a" emissive="#ffb85a" emissiveIntensity={1.1} />
        </mesh>
      </group>
    ))}
    {/* 背景のぼんやり灯り */}
    {Array.from({ length: 10 }).map((_, i) => (
      <mesh key={i} position={[-9 + i * 2, 1.6 + (i % 3) * 0.7, -6]}>
        <sphereGeometry args={[0.18, 10, 10]} />
        <meshStandardMaterial color="#ffd89a" emissive="#ffc46a" emissiveIntensity={1.2} />
      </mesh>
    ))}
    <pointLight position={[0, 1.4, 0]} intensity={4} distance={7} color="#ffb260" />
  </group>
);

export const DinnerTable: React.FC<{ z: number; frame: number }> = ({ z, frame }) => (
  <group position={[0, 0, z]}>
    <mesh position={[0, 0.36, 0]} castShadow>
      <cylinderGeometry args={[0.08, 0.08, 0.72, 12]} />
      <meshStandardMaterial color="#3b2418" />
    </mesh>
    <mesh position={[0, 0.74, 0]} castShadow receiveShadow>
      <cylinderGeometry args={[0.62, 0.62, 0.06, 28]} />
      <meshStandardMaterial color="#f4ead8" roughness={0.8} />
    </mesh>
    {/* 皿とワイン */}
    {[-0.25, 0.25].map((x, i) => (
      <group key={i} position={[x, 0.78, 0.05]}>
        <mesh>
          <cylinderGeometry args={[0.15, 0.15, 0.03, 20]} />
          <meshStandardMaterial color="#ffffff" />
        </mesh>
        <mesh position={[0, 0.03, 0]}>
          <sphereGeometry args={[0.07, 10, 10]} />
          <meshStandardMaterial color="#c97a3a" />
        </mesh>
        <mesh position={[0.18 * (i ? 1 : -1), 0.1, -0.1]}>
          <cylinderGeometry args={[0.045, 0.035, 0.18, 12]} />
          <meshStandardMaterial color="#e8d8ff" transparent opacity={0.85} />
        </mesh>
      </group>
    ))}
    {/* キャンドル(ゆらぐ) */}
    <mesh position={[0, 0.88, 0]}>
      <cylinderGeometry args={[0.04, 0.04, 0.22, 10]} />
      <meshStandardMaterial color="#fff4e0" />
    </mesh>
    <mesh position={[0, 1.04 + Math.sin(frame * 0.4) * 0.01, 0]} scale={[1, 1.5 + Math.sin(frame * 0.5) * 0.15, 1]}>
      <sphereGeometry args={[0.04, 10, 10]} />
      <meshStandardMaterial color="#ffd36a" emissive="#ffb030" emissiveIntensity={2.5} />
    </mesh>
    <pointLight position={[0, 1.25, 0]} intensity={2.2} distance={5} color="#ffbb70" />
  </group>
);

// 夜のバー(カウンターと瓶の棚、ネオン)
const Bar: React.FC<{ frame: number }> = ({ frame }) => {
  const bottles = ["#ff7fb0", "#7fd3ff", "#ffd27f", "#9fe89f", "#c9a0ff", "#ff9a7a"];
  return (
    <group>
      <Floor color="#171a38" />
      <mesh position={[0, 5, -7]}>
        <boxGeometry args={[40, 10, 0.3]} />
        <meshStandardMaterial color="#10143a" roughness={1} />
      </mesh>
      {/* 棚と瓶 */}
      {[2.2, 3.4].map((y, r) => (
        <group key={r}>
          <mesh position={[0, y, -6.5]}>
            <boxGeometry args={[18, 0.08, 0.7]} />
            <meshStandardMaterial color="#4a3426" />
          </mesh>
          {Array.from({ length: 14 }).map((_, i) => (
            <mesh key={i} position={[-8 + i * 1.23, y + 0.4, -6.5]}>
              <cylinderGeometry args={[0.13, 0.17, 0.75, 10]} />
              <meshStandardMaterial
                color={bottles[(i + r * 2) % bottles.length]}
                emissive={bottles[(i + r * 2) % bottles.length]}
                emissiveIntensity={0.55}
                transparent
                opacity={0.9}
              />
            </mesh>
          ))}
        </group>
      ))}
      {/* カウンター */}
      <mesh position={[0, 0.55, -4.6]} castShadow receiveShadow>
        <boxGeometry args={[22, 1.1, 1.1]} />
        <meshStandardMaterial color="#2b1d18" roughness={0.6} />
      </mesh>
      <mesh position={[0, 1.12, -4.6]}>
        <boxGeometry args={[22, 0.08, 1.3]} />
        <meshStandardMaterial color="#6a4a3a" roughness={0.4} />
      </mesh>
      {/* ネオン */}
      <mesh position={[5.5, 5.4, -6.7]}>
        <boxGeometry args={[4.2, 0.35, 0.08]} />
        <meshStandardMaterial color="#ff6fb8" emissive="#ff4fa0" emissiveIntensity={2 + Math.sin(frame * 0.2) * 0.3} />
      </mesh>
      <mesh position={[-5.5, 5.0, -6.7]}>
        <boxGeometry args={[0.35, 2.4, 0.08]} />
        <meshStandardMaterial color="#6fd6ff" emissive="#3fbfff" emissiveIntensity={2} />
      </mesh>
      {/* 吊りライト */}
      {[-6, -2, 2, 6].map((x, i) => (
        <mesh key={i} position={[x, 5.6, -3]}>
          <sphereGeometry args={[0.3, 14, 14]} />
          <meshStandardMaterial color="#ffd9a0" emissive="#ffb868" emissiveIntensity={1.3} />
        </mesh>
      ))}
      <pointLight position={[0, 4, -2]} intensity={3} distance={12} color="#ff9ad0" />
    </group>
  );
};

// 夕焼けの海辺(後ろ姿で眺める)
const Sunset: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Floor color="#c9a272" />
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, -26]}>
      <planeGeometry args={[140, 40]} />
      <meshStandardMaterial color="#e87a6a" emissive="#ff8a5a" emissiveIntensity={0.55} roughness={0.35} />
    </mesh>
    <mesh position={[0, 2.8, -40]}>
      <sphereGeometry args={[4.4, 32, 32]} />
      <meshStandardMaterial color="#fff1b8" emissive="#ffb347" emissiveIntensity={2.2} />
    </mesh>
    {/* 海面の光の道 */}
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.03, -24]}>
      <planeGeometry args={[3.2, 34]} />
      <meshStandardMaterial color="#ffd89a" emissive="#ffc46a" emissiveIntensity={1.1 + Math.sin(frame * 0.15) * 0.15} transparent opacity={0.65} />
    </mesh>
    {/* 空の帯 */}
    <mesh position={[0, 12, -48]}>
      <planeGeometry args={[140, 18]} />
      <meshStandardMaterial color="#ff7f9a" emissive="#ff6f8a" emissiveIntensity={0.5} />
    </mesh>
    {/* 手すり */}
    <mesh position={[0, 0.5, -3.2]}>
      <boxGeometry args={[30, 0.08, 0.1]} />
      <meshStandardMaterial color="#4a3a32" />
    </mesh>
    {Array.from({ length: 16 }).map((_, i) => (
      <mesh key={i} position={[-14 + i * 1.87, 0.25, -3.2]}>
        <boxGeometry args={[0.08, 0.5, 0.08]} />
        <meshStandardMaterial color="#4a3a32" />
      </mesh>
    ))}
    {/* 遠くの鳥 */}
    {[0, 1, 2].map((i) => (
      <mesh key={i} position={[mod(i * 6 + frame * 0.04, 24) - 12, 6 + i * 0.7, -30]} scale={[1, 0.25, 0.1]}>
        <sphereGeometry args={[0.35, 8, 8]} />
        <meshStandardMaterial color="#5a3a4a" />
      </mesh>
    ))}
  </group>
);

// 夜景(ビルの灯りを眺める)
const Night: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Floor color="#222640" />
    {Array.from({ length: 22 }).map((_, i) => {
      const h = 4 + ((i * 37) % 11) * 1.4;
      const x = -30 + i * 2.8;
      return (
        <group key={i} position={[x, 0, -22 - ((i * 5) % 4)]}>
          <mesh position={[0, h / 2, 0]}>
            <boxGeometry args={[2.3, h, 2.3]} />
            <meshStandardMaterial color="#1a2048" roughness={0.9} />
          </mesh>
          {Array.from({ length: Math.floor(h / 1.2) }).map((_, r) =>
            [-0.6, 0.6].map((c) => (
              <mesh key={r * 2 + c} position={[c, 0.8 + r * 1.2, 1.16]}>
                <boxGeometry args={[0.5, 0.5, 0.04]} />
                <meshStandardMaterial
                  color={(i + r + (c > 0 ? 1 : 0)) % 3 === 0 ? "#2a3060" : "#ffe08a"}
                  emissive={(i + r + (c > 0 ? 1 : 0)) % 3 === 0 ? "#000000" : "#ffd060"}
                  emissiveIntensity={0.9}
                />
              </mesh>
            )),
          )}
        </group>
      );
    })}
    <mesh position={[8, 22, -40]}>
      <sphereGeometry args={[1.6, 20, 20]} />
      <meshStandardMaterial color="#fffbe0" emissive="#fff3b0" emissiveIntensity={1.6} />
    </mesh>
    {/* 手すり */}
    <mesh position={[0, 0.55, -3.2]}>
      <boxGeometry args={[30, 0.08, 0.1]} />
      <meshStandardMaterial color="#8a8fb8" />
    </mesh>
    {Array.from({ length: 16 }).map((_, i) => (
      <mesh key={i} position={[-14 + i * 1.87, 0.28, -3.2]}>
        <boxGeometry args={[0.08, 0.55, 0.08]} />
        <meshStandardMaterial color="#8a8fb8" />
      </mesh>
    ))}
    {/* 星 */}
    {Array.from({ length: 40 }).map((_, i) => (
      <mesh key={i} position={[-28 + ((i * 53) % 56), 14 + ((i * 17) % 14), -45]}>
        <sphereGeometry args={[0.08 + ((i * 7) % 3) * 0.04, 6, 6]} />
        <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={1 + 0.5 * Math.sin(frame * 0.1 + i)} />
      </mesh>
    ))}
  </group>
);


// 夕方の公園(ベンチ、並木、落ち葉)
const Park: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Floor color="#8fb36a" />
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, -1]}>
      <planeGeometry args={[60, 3]} />
      <meshStandardMaterial color="#d9c6a0" roughness={1} />
    </mesh>
    {/* ベンチ */}
    <group position={[0, 0, -2.3]}>
      <mesh position={[0, 0.55, 0]} castShadow>
        <boxGeometry args={[3, 0.12, 0.8]} />
        <meshStandardMaterial color="#8a5a3a" />
      </mesh>
      <mesh position={[0, 1.05, -0.4]} castShadow>
        <boxGeometry args={[3, 0.7, 0.1]} />
        <meshStandardMaterial color="#8a5a3a" />
      </mesh>
      {[-1.3, 1.3].map((x, i) => (
        <mesh key={i} position={[x, 0.27, 0]}>
          <boxGeometry args={[0.12, 0.55, 0.7]} />
          <meshStandardMaterial color="#3a3a44" />
        </mesh>
      ))}
    </group>
    {/* 並木 */}
    {Array.from({ length: 10 }).map((_, i) => (
      <group key={i} position={[-18 + i * 4, 0, -6 - (i % 2) * 2.5]}>
        <mesh position={[0, 1.4, 0]}>
          <cylinderGeometry args={[0.18, 0.25, 2.8, 8]} />
          <meshStandardMaterial color="#6b4a32" />
        </mesh>
        <mesh position={[0, 3.6, 0]}>
          <sphereGeometry args={[1.7, 16, 16]} />
          <meshStandardMaterial color={["#e8a04a", "#d9703a", "#f0c060"][i % 3]} roughness={0.9} />
        </mesh>
      </group>
    ))}
    {/* 街灯 */}
    {[-7, 7].map((x, i) => (
      <group key={i} position={[x, 0, -3.5]}>
        <mesh position={[0, 2.2, 0]}>
          <cylinderGeometry args={[0.05, 0.07, 4.4, 8]} />
          <meshStandardMaterial color="#3a3a44" />
        </mesh>
        <mesh position={[0, 4.5, 0]}>
          <sphereGeometry args={[0.32, 12, 12]} />
          <meshStandardMaterial color="#fff2c2" emissive="#ffd37a" emissiveIntensity={1.3} />
        </mesh>
      </group>
    ))}
    {/* 夕日 */}
    <mesh position={[10, 6, -40]}>
      <sphereGeometry args={[4.5, 24, 24]} />
      <meshStandardMaterial color="#ffe3a0" emissive="#ffc46a" emissiveIntensity={1.4} />
    </mesh>
    {/* 落ち葉 */}
    {Array.from({ length: 26 }).map((_, i) => (
      <mesh
        key={i}
        position={[-10 + ((i * 37) % 20) + Math.sin(frame * 0.05 + i) * 0.6, mod(9 - frame * 0.04 - i * 0.7, 9), -1 - ((i * 13) % 6)]}
        rotation={[frame * 0.05 + i, frame * 0.04, 0]}
      >
        <boxGeometry args={[0.16, 0.02, 0.11]} />
        <meshStandardMaterial color={["#e8923a", "#d9603a", "#f0b84a"][i % 3]} />
      </mesh>
    ))}
  </group>
);

// 水族館(大きな水槽を眺める)
const Aquarium: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Floor color="#0c1c3a" />
    <mesh position={[0, 4.5, -9]}>
      <boxGeometry args={[34, 9, 0.3]} />
      <meshStandardMaterial color="#1b6fb0" emissive="#2a8fd8" emissiveIntensity={0.9} />
    </mesh>
    {/* 光の筋 */}
    {[-9, -4, 1, 6, 11].map((x, i) => (
      <mesh key={i} position={[x + Math.sin(frame * 0.02 + i) * 0.8, 5, -8.8]} rotation={[0, 0, 0.25]}>
        <boxGeometry args={[0.7, 9, 0.05]} />
        <meshStandardMaterial color="#bfe9ff" emissive="#bfe9ff" emissiveIntensity={0.6} transparent opacity={0.35} />
      </mesh>
    ))}
    {/* 魚 */}
    {Array.from({ length: 14 }).map((_, i) => {
      const dir = i % 2 ? 1 : -1;
      const x = mod(i * 3.7 + frame * 0.03 * dir * (0.6 + (i % 3) * 0.3), 36) - 18;
      const y = 1.6 + ((i * 29) % 70) / 12 + Math.sin(frame * 0.05 + i) * 0.2;
      return (
        <group key={i} position={[x, y, -8.4 + (i % 3) * 0.2]} scale={[dir, 1, 1]}>
          <mesh scale={[1.3, 0.7, 0.4]}>
            <sphereGeometry args={[0.35, 12, 12]} />
            <meshStandardMaterial color={["#ffb347", "#ff7a7a", "#ffe45a", "#7affc9"][i % 4]} emissive={["#ffb347", "#ff7a7a", "#ffe45a", "#7affc9"][i % 4]} emissiveIntensity={0.4} />
          </mesh>
          <mesh position={[-0.5, 0, 0]} rotation={[0, 0, Math.PI / 4]} scale={[1, 1, 0.3]}>
            <coneGeometry args={[0.22, 0.4, 3]} />
            <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={0.3} />
          </mesh>
        </group>
      );
    })}
    {/* くらげ */}
    {[-6, 3, 9].map((x, i) => (
      <mesh key={i} position={[x, 3 + Math.sin(frame * 0.04 + i * 2) * 0.8, -8.2]} scale={[1, 0.8, 1]}>
        <sphereGeometry args={[0.55, 14, 14, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color="#ffd0f0" emissive="#ff9ae0" emissiveIntensity={0.9} transparent opacity={0.75} />
      </mesh>
    ))}
    {/* 泡 */}
    {Array.from({ length: 24 }).map((_, i) => (
      <mesh key={i} position={[-12 + ((i * 41) % 24), mod(frame * 0.03 + i * 0.9, 9), -8]}>
        <sphereGeometry args={[0.08 + ((i * 7) % 3) * 0.03, 8, 8]} />
        <meshStandardMaterial color="#e8f6ff" emissive="#bfe9ff" emissiveIntensity={0.6} transparent opacity={0.6} />
      </mesh>
    ))}
    {/* 手前の手すり */}
    <mesh position={[0, 0.55, -3.5]}>
      <boxGeometry args={[30, 0.08, 0.1]} />
      <meshStandardMaterial color="#8fb4d8" />
    </mesh>
  </group>
);

// 雨の夕方(傘の下)
const Rain: React.FC<{ frame: number }> = ({ frame }) => (
  <group>
    <Floor color="#4a5568" />
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 1]}>
      <planeGeometry args={[40, 9]} />
      <meshStandardMaterial color="#5b6678" roughness={0.25} />
    </mesh>
    {Array.from({ length: 8 }).map((_, i) => (
      <group key={i} position={[-21 + i * 6.2, 0, -7.5]}>
        <mesh position={[0, 3.5 + (i % 3) * 1.2, 0]}>
          <boxGeometry args={[5, 7 + (i % 3) * 2.4, 3.5]} />
          <meshStandardMaterial color={["#53607a", "#6a5a7a", "#4a6a7a"][i % 3]} roughness={0.95} />
        </mesh>
        {[0, 1, 2].map((r) => (
          <mesh key={r} position={[0, 1.6 + r * 1.8, 1.78]}>
            <boxGeometry args={[3, 0.8, 0.05]} />
            <meshStandardMaterial color="#ffe08a" emissive="#ffd060" emissiveIntensity={0.7} />
          </mesh>
        ))}
      </group>
    ))}
    {[-8, 0, 8].map((x, i) => (
      <group key={i} position={[x, 0, -3.5]}>
        <mesh position={[0, 2.2, 0]}>
          <cylinderGeometry args={[0.05, 0.07, 4.4, 8]} />
          <meshStandardMaterial color="#2f3440" />
        </mesh>
        <mesh position={[0, 4.5, 0]}>
          <sphereGeometry args={[0.34, 12, 12]} />
          <meshStandardMaterial color="#fff2c2" emissive="#ffd37a" emissiveIntensity={1.4} />
        </mesh>
      </group>
    ))}
    {/* 雨 */}
    {Array.from({ length: 160 }).map((_, i) => (
      <mesh
        key={i}
        position={[-12 + ((i * 53) % 24), mod(10 - frame * 0.55 - ((i * 17) % 10), 10), -2 + ((i * 29) % 9) * 0.7]}
        rotation={[0, 0, 0.12]}
      >
        <boxGeometry args={[0.018, 0.5, 0.018]} />
        <meshStandardMaterial color="#e6f0ff" emissive="#e6f0ff" emissiveIntensity={0.5} transparent opacity={0.7} />
      </mesh>
    ))}
  </group>
);

export const Umbrella: React.FC<{ z: number }> = ({ z }) => (
  <group position={[0, 0, z]}>
    <mesh position={[0, 2.55, 0]} castShadow>
      <sphereGeometry args={[1.6, 28, 16, 0, Math.PI * 2, 0, Math.PI / 2.4]} />
      <meshStandardMaterial color="#e24a5a" roughness={0.6} side={2} />
    </mesh>
    <mesh position={[0, 1.7, 0]}>
      <cylinderGeometry args={[0.025, 0.025, 1.7, 8]} />
      <meshStandardMaterial color="#2a2a2a" />
    </mesh>
  </group>
);

// 花火大会(夜空に花火が上がる)
const Fireworks: React.FC<{ frame: number }> = ({ frame }) => {
  const COLORS = ["#ff6fa8", "#ffd45e", "#7fd8ff", "#b69cff", "#ff9a5e"];
  return (
    <group>
      <Floor color="#1a1f3a" />
      {/* 川面の光 */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.03, -12]}>
        <planeGeometry args={[60, 14]} />
        <meshStandardMaterial color="#1b2a5a" emissive="#2a3c8a" emissiveIntensity={0.5} />
      </mesh>
      {/* 花火(周期的に開く) */}
      {[0, 1, 2, 3].map((k) => {
        const period = 70;
        const ph = (((frame + k * 19) % period) + period) % period;
        const cx = -9 + k * 6 + Math.sin(k * 2.1) * 1.5;
        const cy = 8 + ((k * 5) % 3);
        const r = ph < 12 ? 0.2 : Math.min(3.6, (ph - 12) * 0.12);
        const rise = ph < 12 ? -((12 - ph) * 0.9) : 0;
        const fade = ph < 12 ? 1 : Math.max(0.05, 1 - (ph - 12) / 52);
        const col = COLORS[(k + Math.floor((frame + k * 19) / period)) % COLORS.length];
        return (
          <group key={k} position={[cx, cy + rise, -16]}>
            {Array.from({ length: 22 }).map((_, i) => {
              const a = (i / 22) * Math.PI * 2;
              return (
                <mesh key={i} position={[Math.cos(a) * r, Math.sin(a) * r - (ph > 12 ? (ph - 12) * 0.012 * (ph - 12) * 0.05 : 0), 0]}>
                  <sphereGeometry args={[0.2, 6, 6]} />
                  <meshStandardMaterial color={col} emissive={col} emissiveIntensity={2.2 * fade} transparent opacity={fade} />
                </mesh>
              );
            })}
          </group>
        );
      })}
      {/* 屋台の提灯 */}
      {Array.from({ length: 9 }).map((_, i) => (
        <group key={i} position={[-16 + i * 4, 0, -9]}>
          <mesh position={[0, 0.8, 0]}>
            <boxGeometry args={[2.4, 1.6, 1.6]} />
            <meshStandardMaterial color={["#c94f4f", "#e8c06a", "#4f7fc9"][i % 3]} roughness={0.9} />
          </mesh>
          <mesh position={[0, 2.2, 0.9]}>
            <sphereGeometry args={[0.3, 10, 10]} />
            <meshStandardMaterial color="#ff8a5e" emissive="#ff6a3a" emissiveIntensity={1.4 + 0.3 * Math.sin(frame * 0.1 + i)} />
          </mesh>
        </group>
      ))}
    </group>
  );
};

export const PlaceBackdrop: React.FC<{ place: Place; frame: number }> = ({ place, frame }) => {
  switch (place) {
    case "street":
      return <Street frame={frame} />;
    case "dinner":
      return <Dinner frame={frame} />;
    case "bar":
      return <Bar frame={frame} />;
    case "sunset":
      return <Sunset frame={frame} />;
    case "night":
      return <Night frame={frame} />;
    case "park":
      return <Park frame={frame} />;
    case "aquarium":
      return <Aquarium frame={frame} />;
    case "rain":
      return <Rain frame={frame} />;
    case "fireworks":
      return <Fireworks frame={frame} />;
    default:
      if ((P25_PLACES as readonly string[]).includes(place)) return <Backdrop25 place={place as P25Place} frame={frame} />;
      if ((P27_PLACES as readonly string[]).includes(place)) return <Backdrop27 place={place as P27Place} frame={frame} />;
      if ((P28_PLACES as readonly string[]).includes(place)) return <Backdrop28 place={place as P28Place} frame={frame} />;
      if ((P29_PLACES as readonly string[]).includes(place)) return <Backdrop29 place={place as P29Place} frame={frame} />;
      if ((P30_PLACES as readonly string[]).includes(place)) return <Backdrop30 place={place as P30Place} frame={frame} />;
      if ((P31_PLACES as readonly string[]).includes(place)) return <Backdrop31 place={place as P31Place} frame={frame} />;
      if ((P26_PLACES as readonly string[]).includes(place)) return <Backdrop26 place={place as P26Place} frame={frame} />;
      if ((P24_PLACES as readonly string[]).includes(place)) return <Backdrop24 place={place as P24Place} frame={frame} />;
      if ((P23_PLACES as readonly string[]).includes(place)) return <Backdrop23 place={place as P23Place} frame={frame} />;
      if ((P22_PLACES as readonly string[]).includes(place)) return <Backdrop22 place={place as P22Place} frame={frame} />;
      if ((P21_PLACES as readonly string[]).includes(place)) return <Backdrop21 place={place as P21Place} frame={frame} />;
      if ((P20_PLACES as readonly string[]).includes(place)) return <Backdrop20 place={place as P20Place} frame={frame} />;
      if ((P19_PLACES as readonly string[]).includes(place)) return <Backdrop19 place={place as P19Place} frame={frame} />;
      if ((P18_PLACES as readonly string[]).includes(place)) return <Backdrop18 place={place as P18Place} frame={frame} />;
      if ((P17_PLACES as readonly string[]).includes(place)) return <Backdrop17 place={place as P17Place} frame={frame} />;
      if ((P16_PLACES as readonly string[]).includes(place)) return <Backdrop16 place={place as P16Place} frame={frame} />;
      if ((P15_PLACES as readonly string[]).includes(place)) return <Backdrop15 place={place as P15Place} frame={frame} />;
      if ((P14_PLACES as readonly string[]).includes(place)) return <Backdrop14 place={place as P14Place} frame={frame} />;
      if ((P13_PLACES as readonly string[]).includes(place)) return <Backdrop13 place={place as P13Place} frame={frame} />;
      if ((P12_PLACES as readonly string[]).includes(place)) return <Backdrop12 place={place as P12Place} frame={frame} />;
      if ((P11_PLACES as readonly string[]).includes(place)) return <Backdrop11 place={place as P11Place} frame={frame} />;
      if ((P10_PLACES as readonly string[]).includes(place)) return <Backdrop10 place={place as P10Place} frame={frame} />;
      if ((P9_PLACES as readonly string[]).includes(place)) return <Backdrop9 place={place as P9Place} frame={frame} />;
      if ((P8_PLACES as readonly string[]).includes(place)) return <Backdrop8 place={place as P8Place} frame={frame} />;
      if ((P7_PLACES as readonly string[]).includes(place)) return <Backdrop7 place={place as P7Place} frame={frame} />;
      if ((P6_PLACES as readonly string[]).includes(place)) return <Backdrop6 place={place as P6Place} frame={frame} />;
      if ((P5_PLACES as readonly string[]).includes(place)) return <Backdrop5 place={place as P5Place} frame={frame} />;
      if ((P4_PLACES as readonly string[]).includes(place)) return <Backdrop4 place={place as P4Place} frame={frame} />;
      if ((P3_PLACES as readonly string[]).includes(place)) return <Backdrop3 place={place as P3Place} frame={frame} />;
      return (NEW_PLACES as readonly string[]).includes(place) ? <Backdrop2 place={place as NewPlace} frame={frame} /> : null;
  }
};

const SKIN = ["#f6d1b1", "#f9dcc4"];

// 人形の配置(場所ごとに: 向かい合う/並んで歩く/並んで眺める)
export const PlaceStage: React.FC<{ scene: SceneDef; t: number; frame: number; place: Place }> = ({
  scene,
  t,
  frame,
  place,
}) => {
  const cafe = scene.cafe!;
  const p = Math.min(1, Math.max(0, (t - scene.start) / Math.max(0.1, scene.end - scene.start)));
  const e = easeInOutCubic(p);
  const ns = (P3_PLACES as readonly string[]).includes(place) || (P5_PLACES as readonly string[]).includes(place) || (P6_PLACES as readonly string[]).includes(place) || (P7_PLACES as readonly string[]).includes(place) || (P8_PLACES as readonly string[]).includes(place) || (P9_PLACES as readonly string[]).includes(place) || (P10_PLACES as readonly string[]).includes(place) || (P11_PLACES as readonly string[]).includes(place) || (P12_PLACES as readonly string[]).includes(place) || (P13_PLACES as readonly string[]).includes(place) || (P14_PLACES as readonly string[]).includes(place) || (P15_PLACES as readonly string[]).includes(place) || (P16_PLACES as readonly string[]).includes(place) || (P17_PLACES as readonly string[]).includes(place) || (P18_PLACES as readonly string[]).includes(place) || (P19_PLACES as readonly string[]).includes(place) || (P20_PLACES as readonly string[]).includes(place) || (P21_PLACES as readonly string[]).includes(place) || (P22_PLACES as readonly string[]).includes(place) || (P23_PLACES as readonly string[]).includes(place) || (P24_PLACES as readonly string[]).includes(place) || (P25_PLACES as readonly string[]).includes(place) || (P26_PLACES as readonly string[]).includes(place) || (P27_PLACES as readonly string[]).includes(place) || (P28_PLACES as readonly string[]).includes(place) || (P29_PLACES as readonly string[]).includes(place) || (P30_PLACES as readonly string[]).includes(place) || (P31_PLACES as readonly string[]).includes(place) || (P4_PLACES as readonly string[]).includes(place) ? { mode: "front" as const, y: 0 } : (NEW_PLACES as readonly string[]).includes(place) ? NEW_STAGE[place as NewPlace] : null;
  const mode: "face" | "walk" | "watch" | "close" | "cart" | "bench" | "front" = ns
    ? ns.mode
    : place === "street" ? "walk" : place === "sunset" || place === "night" || place === "aquarium" || place === "fireworks" ? "watch" : place === "rain" ? "close" : "face";
  const yOff = ns ? ns.y : 0;
  return (
    <>
      <PlaceBackdrop place={place} frame={frame} />
      {cafe.pairs.map((pr: CafePair, k: number) => {
        const z = pr.z ?? 0;
        const rawGap = pr.gap[0] + (pr.gap[1] - pr.gap[0]) * e;
        const talk = pr.talk ?? "none";
        const sp = (who: "L" | "R") => talk === "both" || talk === who;
        const wave = (who: "L" | "R") => (sp(who) ? 0.22 + 0.1 * Math.sin(frame * 0.35) : 0);
        const nod = (who: "L" | "R") => (talk !== "none" && !sp(who) ? 1 : talk === "both" ? 0.6 : 0);
        const gap = mode === "cart" ? 1.1 : mode === "bench" ? Math.max(0.85, Math.min(1.05, rawGap * 0.5)) : mode === "front" ? Math.max(1.0, Math.min(1.9, rawGap * 0.7)) : mode === "face" ? rawGap : mode === "close" ? Math.max(0.8, Math.min(1.2, rawGap * 0.5)) : Math.max(0.75, rawGap * 0.55);
        const wphase = frame * 0.28;
        const posL: [number, number, number] =
          mode === "walk" ? [-gap / 2, yOff, z + 0.1] : [-gap / 2, yOff, z];
        const posR: [number, number, number] =
          mode === "walk" ? [gap / 2, yOff, z - 0.1] : [gap / 2, yOff, z];
        const rotL = mode === "cart" ? 0 : mode === "bench" ? 0.25 : mode === "front" ? 0.35 : mode === "close" ? 0.3 : mode === "face" ? Math.PI / 2 - 0.35 : mode === "walk" ? Math.PI / 2 - 0.25 : Math.PI + 0.12;
        const rotR = mode === "cart" ? 0 : mode === "bench" ? -0.25 : mode === "front" ? -0.35 : mode === "close" ? -0.3 : mode === "face" ? -Math.PI / 2 + 0.35 : mode === "walk" ? Math.PI / 2 - 0.45 : Math.PI - 0.12;
        const moving = mode === "walk";
        return (
          <group key={k}>
            {place === "rain" && <Umbrella z={z} />}
            {mode === "cart" && <CoasterCart frame={frame} />}
            {(place === "bridge_high" || place === "bridge_low") && (
              <group position={[posL[0] + 0.32, yOff + 0.85, 0.38]} rotation={[-0.2, -0.3, 0]}>
                <mesh><boxGeometry args={[0.3, 0.4, 0.03]} /><meshStandardMaterial color="#ffffff" /></mesh>
                <mesh position={[0, 0.2, 0.02]}><boxGeometry args={[0.12, 0.06, 0.03]} /><meshStandardMaterial color="#8a8a98" /></mesh>
              </group>
            )}
            {place === "dinner" && rawGap >= 1.5 && <DinnerTable z={z} frame={frame} />}
            <Doll
              look={{ shirt: pr.shirtL ?? "#ef7fa6", hair: "#4a3426", skin: SKIN[0] }}
              pose={{ position: posL, rotationY: rotL, walk: wphase, moving, wave: moving ? 0 : wave("L"), nod: moving ? 0 : nod("L") }}
            />
            <Doll
              look={{ shirt: pr.shirtR ?? "#3b8be0", hair: "#1f1a17", skin: SKIN[1] }}
              pose={{ position: posR, rotationY: rotR, walk: wphase + 1.3, moving, wave: moving ? 0 : wave("R"), nod: moving ? 0 : nod("R") }}
            />
            {pr.hearts && (
              <Heart
                position={[0, 2.3 + yOff + Math.sin(frame * 0.12) * 0.08, z]}
                size={0.5 * Math.min(1, Math.max(0, (t - scene.start) / 0.35))}
              />
            )}
          </group>
        );
      })}
    </>
  );
};
