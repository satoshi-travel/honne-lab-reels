import React from "react";
import * as THREE from "three";

export type DollLook = {
  shirt: string;
  hair: string;
  skin: string;
};

export type DollPose = {
  position: [number, number, number];
  rotationY: number;
  walk: number; // 歩きの位相(ラジアン)。0なら立ち止まり
  moving: boolean;
  wave: number; // 0〜1 手を上げる度合い
  nod?: number; // 0〜1 うなずく度合い(頭が上下する)
  lean?: number; // 後ろへのけぞる角度(ラジアン)
};

// 球と円柱だけで作る丸い人形。外部の3Dモデルは使わない。
export const Doll: React.FC<{ look: DollLook; pose: DollPose; scale?: number }> = ({
  look,
  pose,
  scale = 1,
}) => {
  const swing = pose.moving ? Math.sin(pose.walk) * 0.7 : 0;
  const bob = (pose.moving ? Math.abs(Math.sin(pose.walk)) * 0.09 : 0) + (pose.nod ?? 0) * Math.abs(Math.sin(pose.walk * 0.6)) * 0.07;
  const waveAngle = pose.wave * (2.4 + Math.sin(pose.walk * 0.9) * 0.25);

  return (
    <group
      position={[pose.position[0], pose.position[1] + bob, pose.position[2]]}
      rotation={[-(pose.lean ?? 0), pose.rotationY, 0]}
      scale={scale}
    >
      {/* 胴体 */}
      <mesh position={[0, 0.55, 0]} castShadow>
        <cylinderGeometry args={[0.26, 0.31, 0.78, 20]} />
        <meshStandardMaterial color={look.shirt} roughness={0.7} />
      </mesh>
      {/* 下半身 */}
      <mesh position={[0, 0.1, 0]} castShadow>
        <cylinderGeometry args={[0.3, 0.3, 0.22, 20]} />
        <meshStandardMaterial color="#2b3a67" roughness={0.8} />
      </mesh>
      {/* 頭 */}
      <mesh position={[0, 1.2, 0]} castShadow>
        <sphereGeometry args={[0.36, 24, 24]} />
        <meshStandardMaterial color={look.skin} roughness={0.6} />
      </mesh>
      {/* 髪(上半分) */}
      <mesh position={[0, 1.24, -0.02]} castShadow>
        <sphereGeometry args={[0.385, 24, 24, 0, Math.PI * 2, 0, Math.PI * 0.52]} />
        <meshStandardMaterial color={look.hair} roughness={0.9} />
      </mesh>
      {/* 目 */}
      <mesh position={[-0.12, 1.2, 0.33]}>
        <sphereGeometry args={[0.04, 10, 10]} />
        <meshStandardMaterial color="#1a1a1a" />
      </mesh>
      <mesh position={[0.12, 1.2, 0.33]}>
        <sphereGeometry args={[0.04, 10, 10]} />
        <meshStandardMaterial color="#1a1a1a" />
      </mesh>
      {/* 腕(左は振る、右は手を振る) */}
      <group position={[-0.34, 0.85, 0]} rotation={[swing, 0, 0.12]}>
        <mesh position={[0, -0.28, 0]} castShadow>
          <cylinderGeometry args={[0.07, 0.07, 0.56, 10]} />
          <meshStandardMaterial color={look.skin} roughness={0.6} />
        </mesh>
      </group>
      <group position={[0.34, 0.85, 0]} rotation={[-swing, 0, -0.12 - waveAngle * 0.35]}>
        <mesh position={[0, -0.28, 0]} castShadow>
          <cylinderGeometry args={[0.07, 0.07, 0.56, 10]} />
          <meshStandardMaterial color={look.skin} roughness={0.6} />
        </mesh>
      </group>
    </group>
  );
};

// ハート(ペア成立の印)
const heartShape = (() => {
  const s = new THREE.Shape();
  s.moveTo(0, 0.25);
  s.bezierCurveTo(0, 0.25, -0.05, 0, -0.25, 0);
  s.bezierCurveTo(-0.55, 0, -0.55, 0.35, -0.55, 0.35);
  s.bezierCurveTo(-0.55, 0.55, -0.35, 0.77, 0, 0.95);
  s.bezierCurveTo(0.35, 0.77, 0.55, 0.55, 0.55, 0.35);
  s.bezierCurveTo(0.55, 0.35, 0.55, 0, 0.25, 0);
  s.bezierCurveTo(0.1, 0, 0, 0.25, 0, 0.25);
  return s;
})();

export const Heart: React.FC<{
  position: [number, number, number];
  size: number;
  color?: string;
}> = ({ position, size, color = "#ff5f8f" }) => (
  <mesh position={position} scale={size} rotation={[Math.PI, 0, 0]}>
    <extrudeGeometry args={[heartShape, { depth: 0.18, bevelEnabled: true, bevelSize: 0.04, bevelThickness: 0.04, bevelSegments: 2 }]} />
    <meshStandardMaterial color={color} roughness={0.4} emissive={color} emissiveIntensity={0.25} />
  </mesh>
);
