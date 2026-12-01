// 台本(script.ts)から、音を付けるのに必要なタイミングを JSON で書き出す。
// 使い方: npx tsx scripts/export-events.ts > out/events.json
import { script } from "../src/script";
import { buildLayout } from "../src/layout";

const layout = buildLayout(script);

const events = {
  title: script.title,
  durationSec: script.durationSec,
  // ペア成立の瞬間(効果音を鳴らす時刻・秒)
  popTimes: script.scenes.every((s) => s.cafe) ? [] : layout.pairs.map((p) => Number(p.arriveSec.toFixed(3))),
  // 場面の開始時刻(ナレーション音声を置く時刻・秒)
  scenes: script.scenes.map((s) => ({
    id: s.id,
    start: s.start,
    end: s.end,
    narration: s.narration,
  })),
};

console.log(JSON.stringify(events, null, 2));
