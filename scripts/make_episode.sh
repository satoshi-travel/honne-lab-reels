#!/usr/bin/env bash
# 1本の動画を台本(beats/*.json)から完成まで作る。
# 使い方: bash scripts/make_episode.sh beats/ask.json 20261203_001 ask
set -euo pipefail
BEATS=$1; ID=$2; SLUG=$3
cd "$(dirname "$0")/.."
export VV_DIR=${VV_DIR:-/tmp/vv}
mkdir -p out media
[ -d node_modules ] || npm ci
[ -x "$VV_DIR/venv/bin/python" ] || bash tools/setup_voicevox.sh
NAR=out/n_$ID; rm -rf "$NAR"
"$VV_DIR/venv/bin/python" tools/tts_voicevox.py "$BEATS" "$NAR"
python3 scripts/build_script.py "$BEATS" "$NAR"
npx tsx scripts/export-events.ts > "out/events_$ID.json"
DUR=$(python3 -c "import json;print(int(json.load(open('out/events_$ID.json'))['durationSec'])+2)")
python3 audio/make_audio.py --duration "$DUR" --out "out/audio_$ID"
# 注意: このサンドボックスでは --concurrency=2 だと画面が縦に繰り返される(分割)不具合が出る。
# 並列数1のプロセスを2つ(前半・後半)同時に走らせ、最後に結合する。
N=$(python3 -c "import json;print(round(json.load(open('out/events_$ID.json'))['durationSec']*30))")
H=$((N/2))
rm -f "out/rawA_$ID.mp4" "out/rawB_$ID.mp4"
npx remotion render src/index.ts LovePsych "out/rawA_$ID.mp4" --crf=18 --concurrency=1 --gl=swangle --frames=0-$((H-1)) > "out/renderA_$ID.log" 2>&1 &
PA=$!
npx remotion render src/index.ts LovePsych "out/rawB_$ID.mp4" --crf=18 --concurrency=1 --gl=swangle --frames=$H-$((N-1)) > "out/renderB_$ID.log" 2>&1 &
PB=$!
wait $PA; wait $PB
printf "file 'rawA_$ID.mp4'\nfile 'rawB_$ID.mp4'\n" > "out/concat_$ID.txt"
ffmpeg -v error -y -f concat -safe 0 -i "out/concat_$ID.txt" -c copy "out/raw_$ID.mp4"
python3 tools/check_tiling.py "out/raw_$ID.mp4" 1
python3 audio/mux.py --video "out/raw_$ID.mp4" --events "out/events_$ID.json" --audio "out/audio_$ID" --narration "$NAR" --out "out/mux_$ID.mp4" --narr-offset 0.02 --tick-volume 0.35 --bgm-volume 0.4
ffmpeg -v error -y -i "out/mux_$ID.mp4" -c:a copy -vf "scale=in_range=full:out_range=tv,format=yuv420p" -c:v libx264 -crf 18 -preset veryfast "media/${ID}_$SLUG.mp4"
python3 tools/check_tiling.py "media/${ID}_$SLUG.mp4" 1
echo "done: media/${ID}_$SLUG.mp4"
