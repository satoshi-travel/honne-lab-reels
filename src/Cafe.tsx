import React from "react";
import { Doll } from "./Doll";
import { Heart } from "./Doll";
import { easeInOutCubic } from "./layout";
import type { CafePair, SceneDef } from "./script";

const SKIN = ["#f6d1b1", "#f9dcc4"];

// 2人が向かい合う室内。距離(gap)で「心の距離」を見せる。
const Table: React.FC<{ z: number }> = ({ z }) => (
  <group position={[0, 0, z]}>
    <mesh position={[0, 0.36, 0]} castShadow>
      <cylinderGeometry args={[0.07, 0.07, 0.72, 12]} />
      <meshStandardMaterial color="#8a6a4a" />
    </mesh>
    <mesh position={[0, 0.74, 0]} castShadow receiveShadow>
      <cylinderGeometry args={[0.55, 0.55, 0.06, 28]} />
      <meshStandardMaterial color="#c99a67" roughness={0.7} />
    </mesh>
    {[-0.2, 0.2].map((x, i) => (
      <mesh key={i} position={[x, 0.86, 0]} castShadow>
        <cylinderGeometry args={[0.08, 0.065, 0.14, 14]} />
        <meshStandardMaterial color="#fffaf0" roughness={0.5} />
      </mesh>
    ))}
  </group>
);

const Room: React.FC = () => (
  <group>
    <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <planeGeometry args={[60, 60]} />
      <meshStandardMaterial color="#c79a68" roughness={0.9} />
    </mesh>
    <mesh position={[0, 5, -7]}>
      <boxGeometry args={[40, 10, 0.3]} />
      <meshStandardMaterial color="#fff3df" emissive="#fff3df" emissiveIntensity={0.25} roughness={1} />
    </mesh>
    {/* 窓 */}
    {[-5, 0, 5].map((x, i) => (
      <mesh key={i} position={[x, 3.6, -6.8]}>
        <boxGeometry args={[3, 3.2, 0.1]} />
        <meshStandardMaterial color="#bfe0f7" emissive="#bfe0f7" emissiveIntensity={0.35} />
      </mesh>
    ))}
    {/* 吊りランプ */}
    {[-6, 0, 6].map((x, i) => (
      <group key={i} position={[x, 6.2, -2]}>
        <mesh position={[0, 0.9, 0]}>
          <cylinderGeometry args={[0.02, 0.02, 1.8, 6]} />
          <meshStandardMaterial color="#555" />
        </mesh>
        <mesh>
          <sphereGeometry args={[0.38, 16, 16]} />
          <meshStandardMaterial color="#ffe9a8" emissive="#ffd979" emissiveIntensity={0.8} />
        </mesh>
      </group>
    ))}
    {/* 観葉植物 */}
    {[-8, 8].map((x, i) => (
      <group key={i} position={[x, 0, -4]}>
        <mesh position={[0, 0.5, 0]} castShadow>
          <cylinderGeometry args={[0.5, 0.4, 1, 12]} />
          <meshStandardMaterial color="#b4694a" />
        </mesh>
        <mesh position={[0, 1.8, 0]} castShadow>
          <sphereGeometry args={[0.95, 14, 14]} />
          <meshStandardMaterial color="#5fae55" roughness={0.9} />
        </mesh>
      </group>
    ))}
  </group>
);

export const CafeStage: React.FC<{ scene: SceneDef; t: number; frame: number }> = ({
  scene,
  t,
  frame,
}) => {
  const cafe = scene.cafe!;
  const p = Math.min(1, Math.max(0, (t - scene.start) / Math.max(0.1, scene.end - scene.start)));
  const e = easeInOutCubic(p);
  return (
    <>
      <Room />
      {cafe.pairs.map((pr: CafePair, k: number) => {
        const z = pr.z ?? 0;
        const gap = pr.gap[0] + (pr.gap[1] - pr.gap[0]) * e;
        const talk = pr.talk ?? "none";
        const nearing = pr.gap[1] < pr.gap[0];
        const sp = (who: "L" | "R") => talk === "both" || talk === who;
        // 話す側は少し手を動かし、聞く側はうなずく
        const speakerWave = (who: "L" | "R") => (sp(who) ? 0.22 + 0.1 * Math.sin(frame * 0.35) : 0);
        const nod = (who: "L" | "R") => (talk !== "none" && !sp(who) ? 1 : talk === "both" ? 0.6 : 0);
        const back = !nearing && pr.gap[1] - pr.gap[0] > 0.8; // 距離が開く=のけぞる
        return (
          <group key={k}>
            {cafe.table !== false && gap >= 1.5 && <Table z={z} />}
            <Doll
              look={{ shirt: pr.shirtL ?? "#ef7fa6", hair: "#4a3426", skin: SKIN[0] }}
              pose={{
                position: [-gap / 2, 0, z],
                rotationY: Math.PI / 2 - 0.35,
                walk: frame * 0.3,
                moving: false,
                wave: speakerWave("L"),
                nod: nod("L"),
              }}
            />
            <Doll
              look={{ shirt: pr.shirtR ?? "#3b8be0", hair: "#1f1a17", skin: SKIN[1] }}
              pose={{
                position: [gap / 2, 0, z],
                rotationY: -Math.PI / 2 + 0.35,
                walk: frame * 0.3 + 1.3,
                moving: false,
                wave: speakerWave("R"),
                nod: nod("R"),
                lean: back ? 0.18 * e : 0,
              }}
            />
            {pr.hearts && (
              <Heart
                position={[0, 2.3 + Math.sin(frame * 0.12) * 0.08, z]}
                size={0.5 * Math.min(1, Math.max(0, (t - scene.start) / 0.35))}
              />
            )}
          </group>
        );
      })}
    </>
  );
};
