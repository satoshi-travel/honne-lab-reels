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
  "title": "スマホを机に置くと、どうなる？",
  "fps": 30,
  "durationSec": 69.217,
  "pairCount": 10,
  "matchStart": 0.2,
  "matchEnd": 2.6,
  "note": "心理学の研究の紹介です(個人差があります)",
  "sources": [
    "Przybylski & Weinstein (2013) Can you connect with me now? How the presence of mobile communication technology influences face-to-face conversation quality. Journal of Social and Personal Relationships, 30(3), 237-246 (論文本文で確認)"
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
      "t": 4.053,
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
      "t": 4.087,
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
      "t": 9.626,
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
      "t": 9.66,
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
      "t": 14.913,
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
      "t": 14.947,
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
      "t": 17.667,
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
      "t": 17.701,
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
      "t": 20.211,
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
      "t": 20.245,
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
      "t": 22.394,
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
      "t": 22.428,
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
      "t": 27.817,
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
      "t": 27.851,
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
      "t": 33.292,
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
      "t": 33.326,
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
      "t": 35.993,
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
      "t": 36.027,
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
      "t": 40.931,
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
      "t": 40.965,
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
      "t": 45.09,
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
      "t": 45.124,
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
      "t": 50.046,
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
      "t": 50.08,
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
      "t": 52.902,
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
      "t": 52.936,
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
      "t": 56.67,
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
      "t": 56.704,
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
      "t": 59.123,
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
      "t": 59.157,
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
      "t": 62.701,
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
      "t": 62.735,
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
      "t": 66.129,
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
      "t": 66.163,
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
      "t": 69.183,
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
      "end": 4.087,
      "caption": "デート中、スマホを\n[[机に置いて]]いない？",
      "narration": "デート中、スマホを、テーブルに置いたままにしていませんか？",
      "audioSec": 4.007,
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
        "place": "window_table_cafe"
      }
    },
    {
      "id": "e02",
      "start": 4.087,
      "end": 9.66,
      "caption": "置くだけで\n[[親密さが下がる]]？",
      "narration": "実は、置いてあるだけで、相手との親密さが下がりやすい、という研究があります。",
      "audioSec": 5.533,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.33,
              2.23
            ]
          }
        ],
        "place": "diner_booth_night"
      }
    },
    {
      "id": "e03",
      "start": 9.66,
      "end": 14.947,
      "caption": "対象は\n[[初対面の二人組]]",
      "narration": "調べたのは、初めて会った二人組です。実験は、二つ行われました。",
      "audioSec": 5.247,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.26,
              2.16
            ]
          }
        ],
        "place": "candle_bistro_corner"
      },
      "stat": {
        "big": "74人・68人",
        "lines": [
          "初対面の二人組(2つの実験)"
        ]
      }
    },
    {
      "id": "e04",
      "start": 14.947,
      "end": 17.701,
      "caption": "二人に\n[[話してもらう]]",
      "narration": "二人に、個室で、話してもらいました。",
      "audioSec": 2.714,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.19,
              2.09
            ]
          }
        ],
        "place": "ramen_shop_counter"
      }
    },
    {
      "id": "e05",
      "start": 17.701,
      "end": 20.245,
      "caption": "近くの机に\n[[スマホ]]を置く組",
      "narration": "近くの机に、スマホを置いた組と、",
      "audioSec": 2.504,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.12,
              2.02
            ]
          }
        ],
        "place": "pancake_parlor"
      }
    },
    {
      "id": "e06",
      "start": 20.245,
      "end": 22.428,
      "caption": "[[ノート]]を置く組を\n比べる",
      "narration": "ノートを置いた組を、比べました。",
      "audioSec": 2.144,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.05,
              1.95
            ]
          }
        ],
        "place": "gallery_bench_quiet"
      }
    },
    {
      "id": "e07",
      "start": 22.428,
      "end": 27.851,
      "caption": "スマホがある組は\n[[親密さが低め]]",
      "narration": "結果、スマホがあった組のほうが、相手との親密さを、低く感じていました。",
      "audioSec": 5.383,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.98,
              1.88
            ]
          }
        ],
        "place": "giraffe_path"
      }
    },
    {
      "id": "e08",
      "start": 27.851,
      "end": 33.326,
      "caption": "大事な話ほど\n[[差が出た]]",
      "narration": "とくに、この一年で、いちばん大事だった出来事を話す時に、差が出ました。",
      "audioSec": 5.435,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.91,
              1.81
            ]
          }
        ],
        "place": "sea_wall_sunset"
      }
    },
    {
      "id": "e09",
      "start": 33.326,
      "end": 36.027,
      "caption": "軽い雑談では\n[[差なし]]",
      "narration": "軽い雑談では、差は見られませんでした。",
      "audioSec": 2.661,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.84,
              1.74
            ]
          }
        ],
        "place": "lantern_alley_night"
      }
    },
    {
      "id": "e10",
      "start": 36.027,
      "end": 40.965,
      "caption": "[[信頼]]や[[共感]]も\n低め",
      "narration": "大事な話では、信頼や、わかってもらえた感覚も、低めでした。",
      "audioSec": 4.898,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.77,
              1.67
            ]
          }
        ],
        "place": "greenhouse_cafe"
      }
    },
    {
      "id": "e11",
      "start": 40.965,
      "end": 45.124,
      "caption": "男の[[あるある]]",
      "narration": "男は、つい、スマホを、手元に置きがちと言われます。",
      "audioSec": 4.118,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.7,
              1.6
            ],
            "talk": "L"
          }
        ],
        "place": "hotel_lobby_sofa"
      }
    },
    {
      "id": "e12",
      "start": 45.124,
      "end": 50.08,
      "caption": "大事な話の時は\n[[カバンにしまう]]",
      "narration": "だから、大事な話をする時は、スマホを、カバンにしまってみましょう。",
      "audioSec": 4.917,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.63,
              1.53
            ]
          }
        ],
        "place": "bookcafe_loft"
      }
    },
    {
      "id": "e13",
      "start": 50.08,
      "end": 52.936,
      "caption": "ただし\n[[全体の傾向]]",
      "narration": "ただし、これは、全体の傾向です。",
      "audioSec": 2.816,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.56,
              1.46
            ]
          }
        ],
        "place": "tram_stop_dusk"
      }
    },
    {
      "id": "e14",
      "start": 52.936,
      "end": 56.704,
      "caption": "恋人どうしでは\n[[ありません]]",
      "narration": "対象は、初対面どうしで、恋人どうしではありません。",
      "audioSec": 3.728,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.49,
              1.39
            ]
          }
        ],
        "place": "canal_walk_evening"
      }
    },
    {
      "id": "e15",
      "start": 56.704,
      "end": 59.157,
      "caption": "なぜ下がるかは\n[[分からない]]",
      "narration": "なぜ下がるのかまでは、分かっていません。",
      "audioSec": 2.412,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.42,
              1.32
            ]
          }
        ],
        "place": "dessert_bar_neon"
      }
    },
    {
      "id": "e16",
      "start": 59.157,
      "end": 62.735,
      "caption": "測ったのは\n本人の[[感じ方]]",
      "narration": "測ったのは、行動ではなく、本人の感じ方です。",
      "audioSec": 3.539,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.35,
              1.25
            ]
          }
        ],
        "place": "mountain_hut_terrace"
      }
    },
    {
      "id": "e17",
      "start": 62.735,
      "end": 66.163,
      "caption": "デート中、スマホは\n[[どこに置く]]？",
      "narration": "あなたは、デート中、スマホをどこに置きますか？",
      "audioSec": 3.387,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.28,
              1.18
            ]
          }
        ],
        "place": "snow_lodge_window"
      }
    },
    {
      "id": "e18",
      "start": 66.163,
      "end": 69.217,
      "caption": "[[コメント]]で教えてね",
      "narration": "コメントで、教えてくださいね。",
      "audioSec": 2.114,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.21,
              1.11
            ]
          }
        ],
        "place": "night_market_stall"
      }
    }
  ]
};
