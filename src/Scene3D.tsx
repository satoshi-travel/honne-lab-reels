import { CafeStage } from "./Cafe";
import { PlaceStage, PLACE_LOOK, type Place } from "./Places";
import React, { useMemo } from "react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { Doll, Heart } from "./Doll";
import { angleLerp, buildLayout, easeInOutCubic } from "./layout";
import type { VideoScript } from "./script";

const CameraRig: React.FC<{ script: VideoScript }> = ({ script }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const camera = useThree((s) => s.camera) as THREE.PerspectiveCamera;
  const t = frame / fps;
  const keys = script.cameraKeys;
  const times = keys.map((k) => k.t);
  const opts = {
    extrapolateLeft: "clamp" as const,
    extrapolateRight: "clamp" as const,
    easing: Easing.inOut(Easing.cubic),
  };
  const val = (pick: (k: (typeof keys)[number]) => number) =>
    interpolate(t, times, keys.map(pick), opts);

  camera.position.set(val((k) => k.pos[0]), val((k) => k.pos[1]), val((k) => k.pos[2]));
  camera.fov = val((k) => k.fov);
  camera.lookAt(val((k) => k.look[0]), val((k) => k.look[1]), val((k) => k.look[2]));
  camera.updateProjectionMatrix();
  return null;
};

// 背景の木と建物(奥行きを出すための低ポリ)
const Backdrop: React.FC = () => {
  const items = useMemo(() => {
    const out: { kind: "tree" | "building"; x: number; z: number; s: number; c: string }[] = [];
    for (let i = 0; i < 26; i++) {
      const a = (i / 26) * Math.PI * 2;
      const r = 15 + ((i * 7) % 5);
      out.push({
        kind: "tree",
        x: Math.cos(a) * r,
        z: Math.sin(a) * r * 0.9 - 2,
        s: 0.9 + ((i * 13) % 7) / 10,
        c: i % 3 === 0 ? "#5aa84a" : "#6fbf5c",
      });
    }
    const colors = ["#e9e4d8", "#d8e2ee", "#f1dfc9", "#dfe8d8"];
    for (let i = 0; i < 9; i++) {
      out.push({
        kind: "building",
        x: -22 + i * 5.5,
        z: -26 - ((i * 5) % 4),
        s: 4 + ((i * 17) % 6),
        c: colors[i % colors.length],
      });
    }
    return out;
  }, []);

  return (
    <group>
      {items.map((it, i) =>
        it.kind === "tree" ? (
          <group key={i} position={[it.x, 0, it.z]} scale={it.s}>
            <mesh position={[0, 0.5, 0]} castShadow>
              <cylinderGeometry args={[0.15, 0.2, 1, 8]} />
              <meshStandardMaterial color="#7a5a3a" />
            </mesh>
            <mesh position={[0, 1.7, 0]} castShadow>
              <coneGeometry args={[0.9, 2, 8]} />
              <meshStandardMaterial color={it.c} roughness={0.9} />
            </mesh>
          </group>
        ) : (
          <mesh key={i} position={[it.x, it.s / 2, it.z]}>
            <boxGeometry args={[4.2, it.s, 3.6]} />
            <meshStandardMaterial color={it.c} roughness={0.95} />
          </mesh>
        ),
      )}
    </group>
  );
};

export const Scene3D: React.FC<{ script: VideoScript }> = ({ script }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const layout = useMemo(() => buildLayout(script), [script]);
  const cur = [...script.scenes].reverse().find((sc) => t >= sc.start) ?? script.scenes[0];
  const cafe = !!cur.cafe;
  const place: Place = (cur.cafe?.place as Place) ?? "cafe";
  const look = PLACE_LOOK[place];

  return (
    <>
      <color attach="background" args={[look.bg]} />
      <fog attach="fog" args={[look.fog, 28, 60]} />
      <CameraRig script={script} />
      <ambientLight intensity={look.amb} color={look.ambColor} />
      <directionalLight
        position={look.dirPos}
        color={look.dirColor}
        intensity={look.dir}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-left={-14}
        shadow-camera-right={14}
        shadow-camera-top={14}
        shadow-camera-bottom={-14}
        shadow-camera-near={1}
        shadow-camera-far={45}
      />

      {cafe && place === "cafe" && <CafeStage scene={cur} t={t} frame={frame} />}
      {cafe && place !== "cafe" && <PlaceStage scene={cur} t={t} frame={frame} place={place} />}
      {!cafe && (<>
      {/* 地面と広場 */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[120, 120]} />
        <meshStandardMaterial color="#b9dc9a" roughness={1} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]} receiveShadow>
        <circleGeometry args={[7.2, 64]} />
        <meshStandardMaterial color="#efe3c6" roughness={1} />
      </mesh>
      <Backdrop />

      {layout.dolls.map((d, i) => {
        const pair = layout.pairs[d.pair];
        const raw = (t - pair.startSec) / pair.durSec;
        const p = Math.min(1, Math.max(0, raw));
        const e = easeInOutCubic(p);
        const x = d.start[0] + (d.slot[0] - d.start[0]) * e;
        const z = d.start[2] + (d.slot[2] - d.start[2]) * e;
        const moving = p > 0 && p < 1;
        const moveDir = Math.atan2(d.slot[0] - d.start[0], d.slot[2] - d.start[2]);
        // 向かい合いつつ、顔がカメラ側から少し見えるように 0.6rad だけ手前へ向ける
        const finalDir = d.side === 0 ? Math.PI / 2 - 0.6 : -Math.PI / 2 + 0.6;
        let rot = d.initialRotY;
        if (p > 0) {
          const turn = Math.min(1, Math.max(0, (p - 0.82) / 0.18));
          rot = angleLerp(angleLerp(d.initialRotY, moveDir, Math.min(1, p * 12)), finalDir, turn);
        }
        return (
          <Doll
            key={i}
            look={d.look}
            pose={{
              position: [x, 0, z],
              rotationY: rot,
              walk: frame * 0.5 + d.phase,
              moving,
              wave: p >= 1 ? 1 : 0,
            }}
          />
        );
      })}

      {/* ペア成立のハート */}
      {layout.pairs.map((pr, k) => {
        const since = t - pr.arriveSec;
        if (since < 0) return null;
        const pop = Math.min(1, since / 0.35);
        const overshoot = 1 + Math.sin(pop * Math.PI) * 0.35;
        const size = 0.55 * pop * overshoot;
        const bob = Math.sin(frame * 0.12 + k) * 0.08;
        return (
          <Heart key={k} position={[pr.center[0], 2.35 + bob, pr.center[2]]} size={size} />
        );
      })}
      </>)}
    </>
  );
};
