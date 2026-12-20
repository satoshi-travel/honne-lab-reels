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
  "title": "一緒に寝ると、眠りは変わる？",
  "fps": 30,
  "durationSec": 76.09,
  "pairCount": 10,
  "matchStart": 0.2,
  "matchEnd": 2.6,
  "note": "心理学の研究の紹介です(個人差があります)",
  "sources": [
    "Drews, Wallot, Brysch, Berger-Johannsen, Weinhold, Mitkidis, Baier, Lechinger, Roepstorff & Göder (2020) Bed-Sharing in Couples Is Associated With Increased and Stabilized REM Sleep and Sleep-Stage Synchronization. Frontiers in Psychiatry, 11 (本文で確認)"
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
      "t": 4.157,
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
      "t": 4.191,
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
      "t": 10.283,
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
      "t": 10.317,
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
      "t": 13.893,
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
      "t": 13.927,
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
      "t": 18.4,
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
      "t": 18.434,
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
      "t": 22.042,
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
      "t": 22.076,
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
      "t": 27.382,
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
      "t": 27.416,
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
      "t": 31.198,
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
      "t": 31.232,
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
      "t": 35.246,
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
      "t": 35.28,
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
      "t": 41.193,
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
      "t": 41.227,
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
      "t": 44.934,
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
      "t": 44.968,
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
      "t": 49.427,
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
      "t": 49.461,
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
      "t": 54.306,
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
      "t": 54.34,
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
      "t": 57.162,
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
      "t": 57.196,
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
      "t": 59.674,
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
      "t": 59.708,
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
      "t": 64.584,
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
      "t": 64.618,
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
      "t": 68.793,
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
      "t": 68.827,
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
      "t": 73.001,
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
      "t": 73.035,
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
      "t": 76.056,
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
    }
  ],
  "scenes": [
    {
      "id": "e01",
      "start": 0.0,
      "end": 4.191,
      "caption": "一緒に寝ると\n[[眠り]]は変わる？",
      "narration": "好きな人と、一緒に寝ると、眠りは変わると思いますか？",
      "audioSec": 4.111,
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
        "place": "bedroom_lamp_night"
      }
    },
    {
      "id": "e02",
      "start": 4.191,
      "end": 10.317,
      "caption": "並んで寝た夜は\n[[夢を見やすい眠り]]が増えた",
      "narration": "実は、並んで寝た夜は、夢を見やすい眠りが、増えていた、という研究があります。",
      "audioSec": 6.087,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.33,
              2.23
            ]
          }
        ],
        "place": "sleeper_train_cabin"
      }
    },
    {
      "id": "e03",
      "start": 10.317,
      "end": 13.927,
      "caption": "若い[[恋人]]どうし\n[[12組]]",
      "narration": "調べたのは、若い恋人どうし、十二組です。",
      "audioSec": 3.57,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.26,
              2.16
            ]
          }
        ],
        "place": "hotel_room_city_night"
      },
      "stat": {
        "big": "12組",
        "lines": [
          "若い恋人どうし"
        ]
      }
    },
    {
      "id": "e04",
      "start": 13.927,
      "end": 18.434,
      "caption": "ベッドを[[並べた夜]]と\n[[別々の夜]]を比べた",
      "narration": "ベッドを並べて寝る夜と、別々の部屋で寝る夜を、比べました。",
      "audioSec": 4.467,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.19,
              2.09
            ]
          }
        ],
        "place": "ryokan_futon_room"
      }
    },
    {
      "id": "e05",
      "start": 18.434,
      "end": 22.076,
      "caption": "眠りを[[機械]]で\n一晩中測った",
      "narration": "眠りの段階は、一晩中、機械で測っています。",
      "audioSec": 3.602,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.12,
              2.02
            ]
          }
        ],
        "place": "sleep_lab_room"
      }
    },
    {
      "id": "e06",
      "start": 22.076,
      "end": 27.416,
      "caption": "夢を見やすい眠りが\n[[約1割]]多め",
      "narration": "二人で寝た夜は、夢を見やすい眠りの割合が、約一割、多めでした。",
      "audioSec": 5.3,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.05,
              1.95
            ]
          }
        ],
        "place": "camper_van_night"
      },
      "stat": {
        "big": "23%と21%",
        "lines": [
          "一晩の眠りに占める割合"
        ]
      }
    },
    {
      "id": "e07",
      "start": 27.416,
      "end": 31.232,
      "caption": "その眠りが\n[[途切れにくい]]",
      "narration": "その眠りが、途中で途切れる回数も、少なめでした。",
      "audioSec": 3.776,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.98,
              1.88
            ]
          }
        ],
        "place": "tent_starry_field"
      }
    },
    {
      "id": "e08",
      "start": 31.232,
      "end": 35.28,
      "caption": "二人の眠りの[[段階]]が\n[[重なる]]時間も長め",
      "narration": "二人の眠りの段階が、同じになる時間も、長めでした。",
      "audioSec": 4.008,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.91,
              1.81
            ]
          }
        ],
        "place": "hammock_lake_dusk"
      },
      "stat": {
        "big": "47%と37%",
        "lines": [
          "眠りの段階が同じ時間"
        ]
      }
    },
    {
      "id": "e09",
      "start": 35.28,
      "end": 41.227,
      "caption": "[[深い眠り]]の量や\n[[朝の自己評価]]は差なし",
      "narration": "ただし、深い眠りの量や、ぐっすり眠れたかの自己評価には、差はありませんでした。",
      "audioSec": 5.907,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.84,
              1.74
            ]
          }
        ],
        "place": "morning_bedroom_curtain"
      }
    },
    {
      "id": "e10",
      "start": 41.227,
      "end": 44.968,
      "caption": "体の動きは\n[[二人のほうが多め]]",
      "narration": "体の動きは、二人で寝た夜のほうが、多めでした。",
      "audioSec": 3.701,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.77,
              1.67
            ]
          }
        ],
        "place": "sofa_movie_night"
      }
    },
    {
      "id": "e11",
      "start": 44.968,
      "end": 49.461,
      "caption": "眠りの質が[[上がる]]とは\n言えない",
      "narration": "なので、一緒に寝ると、眠りの質が上がる、とは言えません。",
      "audioSec": 4.453,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.7,
              1.6
            ]
          }
        ],
        "place": "bedding_shop_aisle"
      }
    },
    {
      "id": "e12",
      "start": 49.461,
      "end": 54.34,
      "caption": "今夜は[[おやすみ]]を\n言い合ってから寝てみる",
      "narration": "ひとつの提案として、今夜は、おやすみを言い合ってから、寝てみましょう。",
      "audioSec": 4.839,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.63,
              1.53
            ],
            "hearts": true
          }
        ],
        "place": "fireplace_lodge_lounge"
      }
    },
    {
      "id": "e13",
      "start": 54.34,
      "end": 57.196,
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
        "place": "ferry_deck_night"
      }
    },
    {
      "id": "e14",
      "start": 57.196,
      "end": 59.708,
      "caption": "[[12組]]だけの\n小さな研究",
      "narration": "十二組だけの、小さな研究です。",
      "audioSec": 2.472,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.49,
              1.39
            ]
          }
        ],
        "place": "observatory_dome"
      }
    },
    {
      "id": "e15",
      "start": 59.708,
      "end": 64.618,
      "caption": "[[若くて健康]]な人が\n[[実験室]]で寝た結果",
      "narration": "若くて健康な人たちが、実験室で寝た結果で、自宅とは限りません。",
      "audioSec": 4.87,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.42,
              1.32
            ]
          }
        ],
        "place": "rooftop_stargazing"
      }
    },
    {
      "id": "e16",
      "start": 64.618,
      "end": 68.827,
      "caption": "夢を見やすい眠りが\n増えた[[意味]]は未調査",
      "narration": "夢を見やすい眠りが増えて、何が良いのかは、調べていません。",
      "audioSec": 4.169,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.35,
              1.25
            ]
          }
        ],
        "place": "night_market_lane"
      }
    },
    {
      "id": "e17",
      "start": 68.827,
      "end": 73.035,
      "caption": "あなたは\n[[一緒に寝る派]]？",
      "narration": "あなたは、誰かと一緒に寝る派ですか？ 一人で寝る派ですか？",
      "audioSec": 4.169,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.28,
              1.18
            ]
          }
        ],
        "place": "lakeside_cabin_porch"
      }
    },
    {
      "id": "e18",
      "start": 73.035,
      "end": 76.09,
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
        "place": "breakfast_balcony_morning"
      }
    }
  ]
};
