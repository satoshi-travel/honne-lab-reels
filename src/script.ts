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
  "title": "ケンカのとき、「私たち」と言うと？",
  "fps": 30,
  "durationSec": 91.78,
  "pairCount": 10,
  "matchStart": 0.2,
  "matchEnd": 2.6,
  "note": "心理学の研究の紹介です(個人差があります)",
  "sources": [
    "Seider, Hirschberger, Nelson & Levenson (2009) We can work it out: Age differences in relational pronouns, physiology, and behavior in marital conflict. Psychology and Aging, 24(3), 604-613 (PMC本文で確認)"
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
      "t": 5.633,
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
      "t": 5.667,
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
      "t": 13.201,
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
      "t": 13.235,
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
      "t": 17.396,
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
      "t": 17.43,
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
      "t": 21.897,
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
      "t": 21.931,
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
      "t": 31.449,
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
      "t": 31.483,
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
      "t": 36.908,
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
      "t": 36.942,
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
      "t": 39.192,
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
      "t": 39.226,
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
      "t": 43.606,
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
      "t": 43.64,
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
      "t": 50.791,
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
      "t": 50.825,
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
      "t": 55.265,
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
      "t": 55.299,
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
      "t": 62.601,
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
      "t": 62.635,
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
      "t": 65.457,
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
      "t": 65.491,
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
      "t": 70.626,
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
      "t": 70.66,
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
      "t": 74.119,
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
      "t": 74.153,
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
      "t": 80.046,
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
      "t": 80.08,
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
      "t": 84.198,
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
      "t": 84.232,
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
      "t": 88.691,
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
      "t": 88.725,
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
      "t": 91.746,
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
      "end": 5.667,
      "caption": "ケンカのとき\n[[私たち]]と言うと？",
      "narration": "ケンカになったとき、「私たち」という言葉を使うと、何か変わると思いますか？",
      "audioSec": 5.587,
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
        "place": "kitchen_sink_dusk"
      }
    },
    {
      "id": "e02",
      "start": 5.667,
      "end": 13.235,
      "caption": "[[私たち]]が多い話し合いは\n相手が[[前向き]]",
      "narration": "実は、話し合いの中で、「私たち」が多いほど、相手の気持ちが前向きだった、という研究があります。",
      "audioSec": 7.528,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.33,
              2.23
            ]
          }
        ],
        "place": "station_platform_amber"
      }
    },
    {
      "id": "e03",
      "start": 13.235,
      "end": 17.43,
      "caption": "[[中年]]と[[高齢]]の夫婦\n[[154組]]",
      "narration": "調べたのは、中年と高齢の夫婦、百五十四組です。",
      "audioSec": 4.154,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.26,
              2.16
            ]
          }
        ],
        "place": "carpark_roof_sunset"
      },
      "stat": {
        "big": "154組",
        "lines": [
          "中年と高齢の夫婦"
        ]
      }
    },
    {
      "id": "e04",
      "start": 17.43,
      "end": 21.931,
      "caption": "意見がぶつかる話題を\n[[15分]]話し合い",
      "narration": "意見が分かれる話題について、十五分間、話し合ってもらいました。",
      "audioSec": 4.462,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.19,
              2.09
            ]
          }
        ],
        "place": "kotatsu_winter_room"
      }
    },
    {
      "id": "e05",
      "start": 21.931,
      "end": 31.483,
      "caption": "「[[私たち]]」と\n「私・あなた」を数えた",
      "narration": "その会話の中で、「私たち」という言葉と、「私」や「あなた」という言葉が、どれくらい出たかを、数えました。",
      "audioSec": 9.511,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.12,
              2.02
            ]
          }
        ],
        "place": "laundry_fold_room"
      }
    },
    {
      "id": "e06",
      "start": 31.483,
      "end": 36.942,
      "caption": "[[私たち]]が多いと\n相手の気持ちが[[前向き]]",
      "narration": "「私たち」の割合が高いほど、相手の前向きな気持ちが、多く見られました。",
      "audioSec": 5.419,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.05,
              1.95
            ]
          }
        ],
        "place": "supermarket_fresh_aisle"
      },
      "stat": {
        "big": "私たち多め",
        "lines": [
          "相手の前向きな気持ちが多め"
        ]
      }
    },
    {
      "id": "e07",
      "start": 36.942,
      "end": 39.226,
      "caption": "[[マイナス]]の気持ちは\n少なめ",
      "narration": "マイナスの気持ちは、少なめでした。",
      "audioSec": 2.244,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.98,
              1.88
            ]
          }
        ],
        "place": "stair_landing_light"
      }
    },
    {
      "id": "e08",
      "start": 39.226,
      "end": 43.64,
      "caption": "相手の[[体の反応]]も\n低め",
      "narration": "相手の、心拍や汗などの、体の反応も、低めでした。",
      "audioSec": 4.374,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.91,
              1.81
            ]
          }
        ],
        "place": "veranda_plants_evening"
      }
    },
    {
      "id": "e09",
      "start": 43.64,
      "end": 50.825,
      "caption": "「私」「あなた」が多いと\n[[マイナス]]が多め",
      "narration": "反対に、「私」や「あなた」が多いと、二人とも、マイナスの気持ちが多めでした。",
      "audioSec": 7.145,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.84,
              1.74
            ]
          }
        ],
        "place": "fishmarket_morning_stalls"
      },
      "stat": {
        "big": "私・あなた多め",
        "lines": [
          "二人ともマイナスの気持ちが多め"
        ]
      }
    },
    {
      "id": "e10",
      "start": 50.825,
      "end": 55.299,
      "caption": "[[高齢]]の夫婦のほうが\n「私たち」が多め",
      "narration": "「私たち」は、高齢の夫婦のほうが、多く使っていました。",
      "audioSec": 4.433,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.77,
              1.67
            ]
          }
        ],
        "place": "onsen_town_lobby"
      }
    },
    {
      "id": "e11",
      "start": 55.299,
      "end": 62.635,
      "caption": "「あなたは」より\n[[私たちは]]どうしよう",
      "narration": "ひとつの提案として、「あなたは」と言う代わりに、「私たちは、どうしようか」と、言ってみましょう。",
      "audioSec": 7.297,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.7,
              1.6
            ],
            "hearts": true
          }
        ],
        "place": "bike_parking_lot"
      }
    },
    {
      "id": "e12",
      "start": 62.635,
      "end": 65.491,
      "caption": "ただし\n[[全体の傾向]]",
      "narration": "ただし、これは、全体の傾向です。",
      "audioSec": 2.816,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.63,
              1.53
            ]
          }
        ],
        "place": "hardware_aisle"
      }
    },
    {
      "id": "e13",
      "start": 65.491,
      "end": 70.66,
      "caption": "「私たち」が[[原因]]とは\n言い切れない",
      "narration": "「私たち」と言ったから、うまくいった、と言い切ることは、できません。",
      "audioSec": 5.129,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.56,
              1.46
            ]
          }
        ],
        "place": "skating_rink_edge"
      }
    },
    {
      "id": "e14",
      "start": 70.66,
      "end": 74.153,
      "caption": "年代の差は\n[[世代の違い]]かも",
      "narration": "年代による差は、世代の違いによる可能性もあります。",
      "audioSec": 3.453,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.49,
              1.39
            ]
          }
        ],
        "place": "blossom_walkway"
      }
    },
    {
      "id": "e15",
      "start": 74.153,
      "end": 80.08,
      "caption": "長く連れ添った\n[[初婚]]の夫婦が対象",
      "narration": "対象は、長く連れ添った、初めての結婚の夫婦で、アメリカの一地域の人たちです。",
      "audioSec": 5.887,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.42,
              1.32
            ]
          }
        ],
        "place": "trailhead_sign"
      }
    },
    {
      "id": "e16",
      "start": 80.08,
      "end": 84.232,
      "caption": "[[夫婦]]の結果で\n恋人とは限らない",
      "narration": "結婚している夫婦の結果で、恋人どうしとは、限りません。",
      "audioSec": 4.112,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.35,
              1.25
            ]
          }
        ],
        "place": "pottery_workshop"
      }
    },
    {
      "id": "e17",
      "start": 84.232,
      "end": 88.725,
      "caption": "ケンカのとき\n最初の[[一言]]は？",
      "narration": "あなたは、ケンカのとき、最初に、どんな一言を言いますか？",
      "audioSec": 4.454,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.28,
              1.18
            ]
          }
        ],
        "place": "bowling_lane"
      }
    },
    {
      "id": "e18",
      "start": 88.725,
      "end": 91.78,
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
        "place": "lighthouse_pier"
      }
    }
  ]
};
