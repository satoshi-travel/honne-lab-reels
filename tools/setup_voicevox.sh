#!/usr/bin/env bash
# クラウド(Linux)でVOICEVOXを使えるようにする。GitHubの公式配布物だけを取得する。
# 使い方: bash tools/setup_voicevox.sh   -> /opt/vv に環境を作る(約70MB)
set -euo pipefail
D=${VV_DIR:-/opt/vv}; mkdir -p $D/work && cd $D/work
V=0.17.1
[ -f core.whl ] || curl -sL -o core.whl https://github.com/VOICEVOX/voicevox_core/releases/download/$V/voicevox_core-$V-cp310-abi3-manylinux_2_34_x86_64.whl
[ -f ort.tgz ] || curl -sL -o ort.tgz https://github.com/VOICEVOX/onnxruntime-builder/releases/download/voicevox_onnxruntime-1.17.3/voicevox_onnxruntime-linux-x64-1.17.3.tgz
[ -f 0.vvm ] || curl -sL -o 0.vvm https://github.com/VOICEVOX/voicevox_vvm/releases/latest/download/0.vvm
[ -d ort ] || { mkdir ort; tar xzf ort.tgz -C ort --strip-components=1; }
[ -d $D/venv ] || python3 -m venv $D/venv
# whl は正しい名前でないとpipが受け付けない
cp -n core.whl voicevox_core-$V-cp310-abi3-manylinux_2_34_x86_64.whl
$D/venv/bin/pip -q install ./voicevox_core-$V-cp310-abi3-manylinux_2_34_x86_64.whl pyopenjtalk-plus numpy
echo "ok: $D"
