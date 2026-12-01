import React from "react";
import { AbsoluteFill } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Scene3D } from "./Scene3D";
import { Overlay } from "./Overlay";
import type { VideoScript } from "./script";

export const WIDTH = 1080;
export const HEIGHT = 1920;

export const Video: React.FC<{ script: VideoScript }> = ({ script }) => (
  <AbsoluteFill style={{ backgroundColor: "#a8d4f6" }}>
    <ThreeCanvas
      width={WIDTH}
      height={HEIGHT}
      shadows
      camera={{ fov: 42, position: [0, 8, 15], near: 0.1, far: 200 }}
    >
      <Scene3D script={script} />
    </ThreeCanvas>
    <Overlay script={script} />
  </AbsoluteFill>
);
