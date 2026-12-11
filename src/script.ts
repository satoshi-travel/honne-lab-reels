// 台本データ: 動画1本 = このJSON1つ。ネタを変えるときはここだけ差し替える。
// caption 内の [[...]] は黄色の強調表示になる。

export type Vec3 = [number, number, number];

export type CameraKey = { t: number; pos: Vec3; look: Vec3; fov: number };

// 数値は「実際にペアが成立した数」から自動計算する(layout.ts の pairsMade)
export type CafePair = {
  gap: [number, number]; // 2人の距離(この場面の最初→最後)
  talk?: "L" | "R" | "both" | "none";
  z?: number; // 奥行き位置(2組を並べるとき)
  hearts?: boolean;
  shirtL?: string;
  shirtR?: string;
};
export type CafeDef = { pairs: CafePair[]; table?: boolean; place?: string };
export type Bubble = { who: "L" | "R"; text: string };

export type Counter = { label: string; unit: string };

export type SceneDef = {
  id: string;
  start: number; // 秒
  end: number; // 秒
  caption: string;
  narration: string; // 後で音声合成に渡す文
  counter?: Counter;
  source?: string; // 画面下の出典表示(任意)
  stat?: { big?: string; lines: string[] }; // 画面下の数字・比較カード(任意)
  cafe?: CafeDef; // 2人が向かい合うシーン(指定すると広場ではなくカフェを表示)
  bubbles?: Bubble[]; // 画面下の吹き出し(左右の人形のセリフ)
  audioSec?: number; // 音声の長さ(自動計算)
};

export type VideoScript = {
  title: string;
  fps: number;
  durationSec: number;
  pairCount: number;
  // ペアが歩き出す区間(秒)
  matchStart: number;
  matchEnd: number;
  note: string; // 画面隅の注釈
  sources: string[]; // 公開前に必ず確認する出典(未確認)
  cameraKeys: CameraKey[];
  scenes: SceneDef[];
};

export const script: VideoScript = {
  "title": "好きな人に、本音を少し話すと？",
  "fps": 30,
  "durationSec": 79.748,
  "pairCount": 10,
  "matchStart": 0.2,
  "matchEnd": 2.6,
  "note": "心理学の実験の紹介です(個人差があります)",
  "sources": [
    "Collins & Miller (1994) Self-disclosure and liking: a meta-analytic review. Psychological Bulletin, 116(3) (PubMed要旨で確認)"
  ],
  "cameraKeys": [
    {
      "t": 0.0,
      "pos": [
        0,
        2.6,
        11
      ],
      "look": [
        0,
        1.1,
        0
      ],
      "fov": 46
    },
    {
      "t": 5.828,
      "pos": [
        0,
        2.3,
        9.5
      ],
      "look": [
        0,
        1.1,
        0
      ],
      "fov": 46
    },
    {
      "t": 5.862,
      "pos": [
        0,
        1.9,
        8.4
      ],
      "look": [
        0,
        1.25,
        0
      ],
      "fov": 42
    },
    {
      "t": 9.575,
      "pos": [
        0,
        1.8,
        7.2
      ],
      "look": [
        0,
        1.25,
        0
      ],
      "fov": 42
    },
    {
      "t": 9.609,
      "pos": [
        0,
        3.4,
        16.5
      ],
      "look": [
        0,
        1.1,
        0
      ],
      "fov": 46
    },
    {
      "t": 15.03,
      "pos": [
        0,
        2.8,
        13.5
      ],
      "look": [
        0,
        1.1,
        0
      ],
      "fov": 46
    },
    {
      "t": 15.064,
      "pos": [
        5.5,
        2.2,
        9.5
      ],
      "look": [
        0,
        1.1,
        0
      ],
      "fov": 46
    },
    {
      "t": 18.103,
      "pos": [
        4.2,
        2.0,
        8.2
      ],
      "look": [
        0,
        1.1,
        0
      ],
      "fov": 44
    },
    {
      "t": 18.137,
      "pos": [
        0,
        2.6,
        11
      ],
      "look": [
        0,
        1.1,
        0
      ],
      "fov": 46
    },
    {
      "t": 20.292,
      "pos": [
        0,
        2.3,
        9.5
      ],
      "look": [
        0,
        1.1,
        0
      ],
      "fov": 46
    },
    {
      "t": 20.326,
      "pos": [
        0,
        1.9,
        8.4
      ],
      "look": [
        0,
        1.25,
        0
      ],
      "fov": 42
    },
    {
      "t": 24.185,
      "pos": [
        0,
        1.8,
        7.2
      ],
      "look": [
        0,
        1.25,
        0
      ],
      "fov": 42
    },
    {
      "t": 24.219,
      "pos": [
        5.5,
        2.2,
        9.5
      ],
      "look": [
        0,
        1.1,
        0
      ],
      "fov": 46
    },
    {
      "t": 28.526,
      "pos": [
        4.2,
        2.0,
        8.2
      ],
      "look": [
        0,
        1.1,
        0
      ],
      "fov": 44
    },
    {
      "t": 28.56,
      "pos": [
        0,
        2.6,
        11
      ],
      "look": [
        0,
        1.1,
        0
      ],
      "fov": 46
    },
    {
      "t": 34.302,
      "pos": [
        0,
        2.3,
        9.5
      ],
      "look": [
        0,
        1.1,
        0
      ],
      "fov": 46
    },
    {
      "t": 34.336,
      "pos": [
        0,
        1.9,
        8.4
      ],
      "look": [
        0,
        1.25,
        0
      ],
      "fov": 42
    },
    {
      "t": 38.591,
      "pos": [
        0,
        1.8,
        7.2
      ],
      "look": [
        0,
        1.25,
        0
      ],
      "fov": 42
    },
    {
      "t": 38.625,
      "pos": [
        5.5,
        2.2,
        9.5
      ],
      "look": [
        0,
        1.1,
        0
      ],
      "fov": 46
    },
    {
      "t": 44.951,
      "pos": [
        4.2,
        2.0,
        8.2
      ],
      "look": [
        0,
        1.1,
        0
      ],
      "fov": 44
    },
    {
      "t": 44.985,
      "pos": [
        0,
        2.6,
        11
      ],
      "look": [
        0,
        1.1,
        0
      ],
      "fov": 46
    },
    {
      "t": 50.782,
      "pos": [
        0,
        2.3,
        9.5
      ],
      "look": [
        0,
        1.1,
        0
      ],
      "fov": 46
    },
    {
      "t": 50.816,
      "pos": [
        0,
        1.9,
        8.4
      ],
      "look": [
        0,
        1.25,
        0
      ],
      "fov": 42
    },
    {
      "t": 55.932,
      "pos": [
        0,
        1.8,
        7.2
      ],
      "look": [
        0,
        1.25,
        0
      ],
      "fov": 42
    },
    {
      "t": 55.966,
      "pos": [
        5.5,
        2.2,
        9.5
      ],
      "look": [
        0,
        1.1,
        0
      ],
      "fov": 46
    },
    {
      "t": 59.619,
      "pos": [
        4.2,
        2.0,
        8.2
      ],
      "look": [
        0,
        1.1,
        0
      ],
      "fov": 44
    },
    {
      "t": 59.653,
      "pos": [
        0,
        3.4,
        16.5
      ],
      "look": [
        0,
        1.1,
        0
      ],
      "fov": 46
    },
    {
      "t": 63.157,
      "pos": [
        0,
        2.8,
        13.5
      ],
      "look": [
        0,
        1.1,
        0
      ],
      "fov": 46
    },
    {
      "t": 63.191,
      "pos": [
        0,
        1.9,
        8.4
      ],
      "look": [
        0,
        1.25,
        0
      ],
      "fov": 42
    },
    {
      "t": 68.926,
      "pos": [
        0,
        1.8,
        7.2
      ],
      "look": [
        0,
        1.25,
        0
      ],
      "fov": 42
    },
    {
      "t": 68.96,
      "pos": [
        0,
        2.6,
        11
      ],
      "look": [
        0,
        1.1,
        0
      ],
      "fov": 46
    },
    {
      "t": 72.317,
      "pos": [
        0,
        2.3,
        9.5
      ],
      "look": [
        0,
        1.1,
        0
      ],
      "fov": 46
    },
    {
      "t": 72.351,
      "pos": [
        5.5,
        2.2,
        9.5
      ],
      "look": [
        0,
        1.1,
        0
      ],
      "fov": 46
    },
    {
      "t": 76.659,
      "pos": [
        4.2,
        2.0,
        8.2
      ],
      "look": [
        0,
        1.1,
        0
      ],
      "fov": 44
    },
    {
      "t": 76.693,
      "pos": [
        0,
        2.6,
        11
      ],
      "look": [
        0,
        1.1,
        0
      ],
      "fov": 46
    },
    {
      "t": 79.714,
      "pos": [
        0,
        2.3,
        9.5
      ],
      "look": [
        0,
        1.1,
        0
      ],
      "fov": 46
    }
  ],
  "scenes": [
    {
      "id": "e01",
      "start": 0.0,
      "end": 5.862,
      "caption": "初めて二人で行った夜\n[[自分の話]]、どこまで？",
      "narration": "初めて二人で、ごはんに行った夜。あなたは、自分の話を、どこまでしますか？",
      "audioSec": 5.782,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.4,
              2.3
            ],
            "hearts": true
          }
        ],
        "place": "yatai"
      }
    },
    {
      "id": "e02",
      "start": 5.862,
      "end": 9.609,
      "caption": "[[天気]]や[[仕事]]の話だけ？",
      "narration": "天気や、仕事の話だけで、終わっていませんか？",
      "audioSec": 3.706,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.33,
              2.23
            ]
          }
        ],
        "place": "used_books"
      }
    },
    {
      "id": "e03",
      "start": 9.609,
      "end": 15.064,
      "caption": "少しの[[本音]]を話す人が\n好かれやすい？",
      "narration": "実は、少しだけ本音を話す人のほうが、好かれやすい、という研究があります。",
      "audioSec": 5.415,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.27,
              2.17
            ]
          }
        ],
        "place": "sento_front"
      }
    },
    {
      "id": "e04",
      "start": 15.064,
      "end": 18.137,
      "caption": "たくさんの研究を\n[[まとめて分析]]",
      "narration": "たくさんの研究を、まとめて分析した結果です。",
      "audioSec": 3.033,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.21,
              2.11
            ]
          }
        ],
        "place": "gondola"
      },
      "stat": {
        "big": "まとめて分析",
        "lines": [
          "自己開示と好意の研究"
        ]
      }
    },
    {
      "id": "e05",
      "start": 18.137,
      "end": 20.326,
      "caption": "分かったのは\n[[3つ]]の傾向",
      "narration": "分かったのは、3つの傾向です。",
      "audioSec": 2.149,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.14,
              2.04
            ]
          }
        ],
        "place": "observatory"
      },
      "stat": {
        "big": "3つの傾向",
        "lines": [
          "話す人・聞く人・その関係"
        ]
      }
    },
    {
      "id": "e06",
      "start": 20.326,
      "end": 24.219,
      "caption": "①少し深い話をする人は\n[[好かれやすい]]",
      "narration": "ひとつ目。少し踏み込んだ話をする人は、好かれやすい。",
      "audioSec": 3.853,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.07,
              1.97
            ]
          }
        ],
        "place": "sushi_belt"
      }
    },
    {
      "id": "e07",
      "start": 24.219,
      "end": 28.56,
      "caption": "②好きな相手ほど\n[[話しやすい]]",
      "narration": "ふたつ目。人は、好きな相手ほど、自分のことを話しやすい。",
      "audioSec": 4.301,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.01,
              1.91
            ]
          }
        ],
        "place": "ferris_wheel"
      }
    },
    {
      "id": "e08",
      "start": 28.56,
      "end": 34.336,
      "caption": "話してくれる男は\n[[気を許している]]サイン？",
      "narration": "つまり、自分の話をしてくれる男は、あなたに、気を許しているサインかもしれません。",
      "audioSec": 5.736,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.94,
              1.84
            ]
          }
        ],
        "place": "record_shop"
      }
    },
    {
      "id": "e09",
      "start": 34.336,
      "end": 38.625,
      "caption": "③話した人も\n[[相手を好きに]]なりやすい",
      "narration": "3つ目。話した人は、聞いてくれた相手を、好きになりやすい。",
      "audioSec": 4.249,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.88,
              1.78
            ]
          }
        ],
        "place": "ginkgo_road"
      }
    },
    {
      "id": "e10",
      "start": 38.625,
      "end": 44.985,
      "caption": "話すから好きになる\n[[好きだから話せる]]",
      "narration": "話すから、好きになる。好きだから、話せる。この流れが、研究で確認されました。",
      "audioSec": 6.32,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.81,
              1.71
            ]
          }
        ],
        "place": "karaoke_hall"
      }
    },
    {
      "id": "e11",
      "start": 44.985,
      "end": 50.816,
      "caption": "次のデートで\n[[ひとつだけ]]本音を",
      "narration": "だから、次のデートでは、最近ちょっと緊張したこと、をひとつ、話してみましょう。",
      "audioSec": 5.792,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.75,
              1.65
            ]
          }
        ],
        "place": "flower_shop"
      }
    },
    {
      "id": "e12",
      "start": 50.816,
      "end": 55.966,
      "caption": "重い話ではなく\n[[小さな本音]]を少し",
      "narration": "ポイントは、重い話ではなく、小さな本音を、少しだけ、です。",
      "audioSec": 5.11,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.68,
              1.58
            ]
          }
        ],
        "place": "rooftop_beer"
      }
    },
    {
      "id": "e13",
      "start": 55.966,
      "end": 59.653,
      "caption": "男の[[あるある]]",
      "narration": "男は、照れくさくて、仕事の話でごまかしがちです。",
      "audioSec": 3.646,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.62,
              1.52
            ],
            "talk": "L"
          }
        ],
        "place": "shrine_steps"
      }
    },
    {
      "id": "e14",
      "start": 59.653,
      "end": 63.191,
      "caption": "ただし、これは\n[[全体の傾向]]",
      "narration": "ただし、これは、全体の平均的な傾向です。",
      "audioSec": 3.498,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.55,
              1.45
            ]
          }
        ],
        "place": "planetarium"
      }
    },
    {
      "id": "e15",
      "start": 63.191,
      "end": 68.96,
      "caption": "方法・内容・性別で\n[[強さは変わる]]",
      "narration": "研究の方法や、話す内容、話す人の性別で、結果の強さは変わります。",
      "audioSec": 5.73,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.49,
              1.39
            ]
          }
        ],
        "place": "harbor_dusk"
      }
    },
    {
      "id": "e16",
      "start": 68.96,
      "end": 72.351,
      "caption": "どんな話でも\n好かれるわけでは[[ない]]",
      "narration": "どんな話でも好かれる、という意味では、ありません。",
      "audioSec": 3.35,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.42,
              1.32
            ]
          }
        ],
        "place": "boat_pond"
      }
    },
    {
      "id": "e17",
      "start": 72.351,
      "end": 76.693,
      "caption": "あなたの[[小さな本音]]は？",
      "narration": "あなたが、好きな人に話した、小さな本音は、なんですか？",
      "audioSec": 4.303,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.36,
              1.26
            ]
          }
        ],
        "place": "dawn_platform"
      }
    },
    {
      "id": "e18",
      "start": 76.693,
      "end": 79.748,
      "caption": "[[コメント]]で教えてね",
      "narration": "コメントで、教えてくださいね。",
      "audioSec": 2.114,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.29,
              1.19
            ]
          }
        ],
        "place": "wet_alley"
      }
    }
  ]
};
