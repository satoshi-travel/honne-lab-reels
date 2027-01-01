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
  "title": "電話の切り時が分からない?会話は二人が望むタイミングで終わらない研究",
  "fps": 30,
  "durationSec": 96.048,
  "pairCount": 10,
  "matchStart": 0.2,
  "matchEnd": 2.6,
  "note": "心理学の研究の紹介です(個人差があります)",
  "sources": [
    "Mastroianni, Gilbert, Cooney & Wilson (2021) Do conversations end when people want them to? PNAS (PMCの論文本文で確認)"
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
      "t": 5.484,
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
      "t": 5.518,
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
      "t": 12.006,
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
      "t": 12.04,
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
      "t": 15.441,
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
      "t": 15.475,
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
      "t": 21.535,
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
      "t": 21.569,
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
      "t": 25.711,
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
      "t": 25.745,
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
      "t": 33.931,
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
      "t": 33.965,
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
      "t": 39.521,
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
      "t": 39.555,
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
      "t": 44.946,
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
      "t": 44.98,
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
      "t": 50.95,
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
      "t": 50.984,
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
      "t": 55.794,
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
      "t": 55.828,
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
      "t": 61.803,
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
      "t": 61.837,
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
      "t": 69.394,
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
      "t": 69.428,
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
      "t": 72.549,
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
      "t": 72.583,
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
      "t": 76.482,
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
      "t": 76.516,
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
      "t": 84.217,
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
      "t": 84.251,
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
      "t": 90.319,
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
      "t": 90.353,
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
      "t": 92.474,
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
      "t": 92.508,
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
      "t": 96.014,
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
    }
  ],
  "scenes": [
    {
      "id": "e01",
      "start": 0.0,
      "end": 5.518,
      "caption": "長電話、\n[[切り時]]が分からない",
      "narration": "楽しい電話なのに、切るタイミングが、分からない。そんな夜、ありませんか？",
      "audioSec": 5.438,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.4,
              2.3
            ]
          }
        ],
        "place": "sofa_phone_night"
      }
    },
    {
      "id": "e02",
      "start": 5.518,
      "end": 12.04,
      "caption": "実は\n[[ほぼ一致しない]]",
      "narration": "実は、会話が、二人の終わらせたいタイミングで終わることは、ほとんどない、という研究があります。",
      "audioSec": 6.483,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.33,
              2.23
            ]
          }
        ],
        "place": "station_gate_farewell"
      }
    },
    {
      "id": "e03",
      "start": 12.04,
      "end": 15.475,
      "caption": "[[932件]]の会話を\n調べた",
      "narration": "調べたのは、九百三十二件の、会話です。",
      "audioSec": 3.395,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.26,
              2.16
            ]
          }
        ],
        "place": "ramen_counter_late"
      },
      "stat": {
        "big": "932件",
        "lines": [
          "恋人・友人・家族との会話",
          "初対面どうしの会話"
        ]
      }
    },
    {
      "id": "e04",
      "start": 15.475,
      "end": 21.569,
      "caption": "1つ目は\n[[直近の会話]]",
      "narration": "一つは、恋人や友人、家族との、直近の会話を、思い出して答えるものです。",
      "audioSec": 6.053,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.19,
              2.09
            ]
          }
        ],
        "place": "bookstore_corner_evening"
      }
    },
    {
      "id": "e05",
      "start": 21.569,
      "end": 25.745,
      "caption": "2つ目は\n[[初対面の実験]]",
      "narration": "もう一つは、初めて会う二人が、研究室で話す実験です。",
      "audioSec": 4.136,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.12,
              2.02
            ]
          }
        ],
        "place": "lab_two_chairs"
      }
    },
    {
      "id": "e06",
      "start": 25.745,
      "end": 33.965,
      "caption": "いつ終わりたかったか\n[[答えた]]",
      "narration": "話したあとで、自分は、いつ終わりたかったか。相手は、いつ終わりたかったと思うか。それを、答えてもらいました。",
      "audioSec": 8.18,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.05,
              1.95
            ]
          }
        ],
        "place": "survey_laptop_desk"
      }
    },
    {
      "id": "e07",
      "start": 33.965,
      "end": 39.555,
      "caption": "同時に終わりたい\nは[[ほぼゼロ]]",
      "narration": "すると、二人が、同時に終わりたいと思っていた会話は、ほとんどありませんでした。",
      "audioSec": 5.551,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.98,
              1.88
            ]
          }
        ],
        "place": "convenience_store_front"
      }
    },
    {
      "id": "e08",
      "start": 39.555,
      "end": 44.98,
      "caption": "片方だけ\n[[終わりたかった]]",
      "narration": "片方だけが、そろそろ終わりたい、と思っていた会話は、少なくありませんでした。",
      "audioSec": 5.385,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.91,
              1.81
            ]
          }
        ],
        "place": "riverside_bench_dusk"
      }
    },
    {
      "id": "e09",
      "start": 44.98,
      "end": 50.984,
      "caption": "望んだ長さと\n[[半分ズレ]]",
      "narration": "望んだ長さと、実際の長さは、会話の、およそ半分も、ズレていました。",
      "audioSec": 5.964,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.84,
              1.74
            ]
          }
        ],
        "place": "cinema_lobby_exit"
      }
    },
    {
      "id": "e10",
      "start": 50.984,
      "end": 55.828,
      "caption": "相手の本音は\n[[分からない]]",
      "narration": "そして、相手が、いつ終わりたいのかは、ほとんど分かっていませんでした。",
      "audioSec": 4.804,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.77,
              1.67
            ]
          }
        ],
        "place": "observation_deck_night"
      }
    },
    {
      "id": "e11",
      "start": 55.828,
      "end": 61.837,
      "caption": "理由は\n[[言い出しにくい]]",
      "narration": "研究者は、終わりたい気持ちを、お互いに、言い出しにくいからだ、と考えています。",
      "audioSec": 5.969,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.7,
              1.6
            ]
          }
        ],
        "place": "park_fountain_dusk"
      }
    },
    {
      "id": "e12",
      "start": 61.837,
      "end": 69.428,
      "caption": "先に\n[[楽しかった、と]]",
      "narration": "そろそろ切るね、今日、楽しかった。そう、先に言ってみる。これは、制作側の提案です。",
      "audioSec": 7.551,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.63,
              1.53
            ]
          }
        ],
        "place": "balcony_night_call"
      }
    },
    {
      "id": "e13",
      "start": 69.428,
      "end": 72.583,
      "caption": "彼も\n[[言い出せない]]だけ？",
      "narration": "彼も、言い出せないだけ、かもしれませんね。",
      "audioSec": 3.115,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.56,
              1.46
            ]
          }
        ],
        "place": "train_window_night"
      }
    },
    {
      "id": "e14",
      "start": 72.583,
      "end": 76.516,
      "caption": "希望は\n[[自己申告]]",
      "narration": "ただし、会話の長さの希望は、自分で答えたものです。",
      "audioSec": 3.893,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.49,
              1.39
            ]
          }
        ],
        "place": "cafe_terrace_clock"
      }
    },
    {
      "id": "e15",
      "start": 76.516,
      "end": 84.251,
      "caption": "[[言い切れない]]",
      "narration": "参加者は、ネットの調査と、大学の研究に集まった人たちで、人や場面で、結果は変わるかもしれません。",
      "audioSec": 7.696,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.42,
              1.32
            ]
          }
        ],
        "place": "campus_lawn_noon"
      }
    },
    {
      "id": "e16",
      "start": 84.251,
      "end": 90.353,
      "caption": "あなたは\n[[自分から切る派]]？",
      "narration": "あなたは、電話を、自分から切る派？それとも、相手が切るのを、待つ派？",
      "audioSec": 6.062,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.35,
              1.25
            ]
          }
        ],
        "place": "quiet_study_hall"
      }
    },
    {
      "id": "e17",
      "start": 90.353,
      "end": 92.508,
      "caption": "[[コメント]]で\n教えてね",
      "narration": "コメントで、教えてくださいね。",
      "audioSec": 2.114,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.28,
              1.18
            ]
          }
        ],
        "place": "sunset_pier_end"
      }
    },
    {
      "id": "e18",
      "start": 92.508,
      "end": 96.048,
      "caption": "最後まで\n[[ありがとう]]",
      "narration": "最後まで、見てくれて、ありがとう。",
      "audioSec": 2.6,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.21,
              1.11
            ],
            "hearts": true
          }
        ],
        "place": "snowy_street_lamp_night"
      }
    }
  ]
};
