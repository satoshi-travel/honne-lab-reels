import React from "react";
import { AbsoluteFill } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Doll, Heart } from "./Doll";

const FONT = '"Noto Sans CJK JP", "Noto Sans JP", sans-serif';

// アカウントのアイコン/ヘッダー用。動画と同じ丸い人形で統一する。
const Pair: React.FC<{ gap: number }> = ({ gap }) => (
  <>
    <ambientLight intensity={0.95} />
    <directionalLight position={[4, 8, 8]} intensity={1.4} />
    <Doll look={{ shirt: "#ef7fa6", hair: "#4a3426", skin: "#f6d1b1" }} pose={{ position: [-gap / 2, 0, 0], rotationY: Math.PI / 2 - 0.85, walk: 0, moving: false, wave: 0.25 }} />
    <Doll look={{ shirt: "#3b8be0", hair: "#1f1a17", skin: "#f9dcc4" }} pose={{ position: [gap / 2, 0, 0], rotationY: -Math.PI / 2 + 0.85, walk: 0, moving: false, wave: 0 }} />
    <Heart position={[0, 2.25, 0]} size={0.62} />
  </>
);

export const Icon: React.FC = () => (
  <AbsoluteFill style={{ background: "linear-gradient(160deg,#ffe3ec 0%,#fff6ea 100%)" }}>
    <ThreeCanvas width={1080} height={1080} camera={{ fov: 32, position: [0, 1.4, 5.6] }} onCreated={({ camera }) => camera.lookAt(0, 1.0, 0)}>
      <Pair gap={1.5} />
    </ThreeCanvas>
  </AbsoluteFill>
);

export const Banner: React.FC = () => (
  <AbsoluteFill style={{ background: "linear-gradient(120deg,#ffe3ec 0%,#fff6ea 55%,#dff0ff 100%)", fontFamily: FONT }}>
    {/* 重要部分はYouTubeの「全デバイスで見える領域」(中央 1546x423)に収める */}
    <div style={{ position: "absolute", left: 0, width: 2560, top: 560, textAlign: "center" }}>
      <div style={{ fontSize: 150, fontWeight: 900, color: "#2a2a3a", letterSpacing: 6 }}>彼の本音ラボ</div>
      <div style={{ fontSize: 56, fontWeight: 700, color: "#e0527f", marginTop: 14 }}>恋愛心理学を、3Dでやさしく解説</div>
    </div>
    <div style={{ position: "absolute", left: 0, top: 0, width: 700, height: 1440 }}>
      <ThreeCanvas width={700} height={1440} camera={{ fov: 30, position: [0, 1.4, 11] }} onCreated={({ camera }) => camera.lookAt(0, 1.0, 0)}>
        <Pair gap={1.3} />
      </ThreeCanvas>
    </div>
    <div style={{ position: "absolute", right: 0, top: 0, width: 700, height: 1440 }}>
      <ThreeCanvas width={700} height={1440} camera={{ fov: 30, position: [0, 1.4, 11] }} onCreated={({ camera }) => camera.lookAt(0, 1.0, 0)}>
        <Pair gap={1.3} />
      </ThreeCanvas>
    </div>
  </AbsoluteFill>
);
