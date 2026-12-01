import React from "react";
import { Composition } from "remotion";
import { HEIGHT, Video, WIDTH } from "./Video";
import { script } from "./script";
import { Banner, Icon } from "./Brand";

// 台本の整合性チェック: 動画の長さは台本から決まる(30秒固定ではない)。
// 場面が連続していない、動画の長さを超えている場合は、書き出し前にここで止める。
const validate = () => {
  const last = script.scenes[script.scenes.length - 1];
  if (last.end > script.durationSec + 1e-6) {
    throw new Error(`最後の場面(${last.end}s)が durationSec(${script.durationSec}s)を超えています`);
  }
  for (let i = 1; i < script.scenes.length; i++) {
    if (script.scenes[i].start < script.scenes[i - 1].end - 1e-6 - 0.6) {
      throw new Error(`場面 ${script.scenes[i].id} が前の場面と大きく重なっています`);
    }
  }
};

export const Root: React.FC = () => {
  validate();
  return (
  <>
  <Composition id="Icon" component={Icon} width={1080} height={1080} fps={30} durationInFrames={1} />
  <Composition id="Banner" component={Banner} width={2560} height={1440} fps={30} durationInFrames={1} />
  <Composition
    id="LovePsych"
    component={Video}
    width={WIDTH}
    height={HEIGHT}
    fps={script.fps}
    durationInFrames={Math.round(script.durationSec * script.fps)}
    defaultProps={{ script }}
  />
  </>
  );
};
