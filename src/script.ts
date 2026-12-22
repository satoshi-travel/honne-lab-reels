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
  "title": "久しぶりの連絡、電話とメールどっち？",
  "fps": 30,
  "durationSec": 71.964,
  "pairCount": 10,
  "matchStart": 0.2,
  "matchEnd": 2.6,
  "note": "心理学の研究の紹介です(個人差があります)",
  "sources": [
    "Kumar & Epley (2021) It's surprisingly nice to hear you: Misunderstanding the impact of communication media can lead to suboptimal choices of how to connect with others. Journal of Experimental Psychology: General (実験1の論文本文で確認)"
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
      "t": 6.026,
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
      "t": 6.06,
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
      "t": 11.149,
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
      "t": 11.183,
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
      "t": 14.274,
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
      "t": 14.308,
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
      "t": 18.276,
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
      "t": 18.31,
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
      "t": 22.077,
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
      "t": 22.111,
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
      "t": 25.368,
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
      "t": 25.402,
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
      "t": 29.335,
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
      "t": 29.369,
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
      "t": 32.583,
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
      "t": 32.617,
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
      "t": 37.352,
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
      "t": 37.386,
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
      "t": 41.105,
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
      "t": 41.139,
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
      "t": 48.936,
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
      "t": 48.97,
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
      "t": 51.792,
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
      "t": 51.826,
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
      "t": 55.61,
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
      "t": 55.644,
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
      "t": 59.079,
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
      "t": 59.113,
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
      "t": 62.014,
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
      "t": 62.048,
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
      "t": 64.713,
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
      "t": 64.747,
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
      "t": 68.876,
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
      "t": 68.91,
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
      "t": 71.93,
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
      "end": 6.06,
      "caption": "好きな人に\n久しぶりの連絡は\n[[電話]]とメール？",
      "narration": "久しぶりに、連絡したい人がいます。メールと電話、どっちが距離が縮まると思いますか？",
      "audioSec": 5.98,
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
        "place": "study_desk_night_glow"
      }
    },
    {
      "id": "e02",
      "start": 6.06,
      "end": 11.183,
      "caption": "[[電話]]のほうが\nつながりが強め",
      "narration": "実は、電話で話したほうが、つながりが強かった、という研究があります。",
      "audioSec": 5.083,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.33,
              2.23
            ]
          }
        ],
        "place": "commuter_train_morning"
      }
    },
    {
      "id": "e03",
      "start": 11.183,
      "end": 14.308,
      "caption": "[[大学生200人]]の実験",
      "narration": "調べたのは、大学生、二百人です。",
      "audioSec": 3.085,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.26,
              2.16
            ]
          }
        ],
        "place": "campus_cafeteria_noon"
      },
      "stat": {
        "big": "200人",
        "lines": [
          "大学生"
        ]
      }
    },
    {
      "id": "e04",
      "start": 14.308,
      "end": 18.31,
      "caption": "数年ぶりの\n[[昔の友だち]]に連絡",
      "narration": "数年ぶりの、昔の友だちに、連絡してもらいました。",
      "audioSec": 3.962,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.19,
              2.09
            ]
          }
        ],
        "place": "school_corridor_lockers"
      }
    },
    {
      "id": "e05",
      "start": 18.31,
      "end": 22.111,
      "caption": "電話かメールか\n[[くじ]]で決めた",
      "narration": "電話にするか、メールにするかは、くじ引きで決めました。",
      "audioSec": 3.761,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.12,
              2.02
            ]
          }
        ],
        "place": "mailbox_street_corner"
      }
    },
    {
      "id": "e06",
      "start": 22.111,
      "end": 25.402,
      "caption": "一週間後に答えたのは\n[[103人]]",
      "narration": "一週間後の調査に答えたのは、百三人でした。",
      "audioSec": 3.251,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.05,
              1.95
            ]
          }
        ],
        "place": "dormitory_lounge_evening"
      },
      "stat": {
        "big": "103人",
        "lines": [
          "一週間後に回答"
        ]
      }
    },
    {
      "id": "e07",
      "start": 25.402,
      "end": 29.369,
      "caption": "電話の人のほうが\n[[少し高め]]",
      "narration": "電話の人のほうが、つながりの強さが、少し高めでした。",
      "audioSec": 3.926,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.98,
              1.88
            ]
          }
        ],
        "place": "hot_cocoa_stand_winter"
      },
      "stat": {
        "big": "5.3と4.6",
        "lines": [
          "つながりの強さ(9点満点)"
        ]
      }
    },
    {
      "id": "e08",
      "start": 29.369,
      "end": 32.617,
      "caption": "[[気まずさ]]は\nほぼ同じ",
      "narration": "気まずさは、電話もメールも、ほぼ同じでした。",
      "audioSec": 3.208,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.91,
              1.81
            ]
          }
        ],
        "place": "rooftop_water_tower_dusk"
      },
      "stat": {
        "big": "5.6と5.5",
        "lines": [
          "気まずさ(9点満点)"
        ]
      }
    },
    {
      "id": "e09",
      "start": 32.617,
      "end": 37.386,
      "caption": "でも始める前は\n[[電話が気まずい]]予想",
      "narration": "でも、始める前は、電話のほうが気まずいと、予想していました。",
      "audioSec": 4.729,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.84,
              1.74
            ]
          }
        ],
        "place": "pet_shop_window"
      }
    },
    {
      "id": "e10",
      "start": 37.386,
      "end": 41.139,
      "caption": "電話なら距離が\n縮まる、とは[[言い切れない]]",
      "narration": "ただ、電話をすれば距離が縮まる、とは言い切れません。",
      "audioSec": 3.713,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.77,
              1.67
            ]
          }
        ],
        "place": "cycling_road_dawn"
      }
    },
    {
      "id": "e11",
      "start": 41.139,
      "end": 48.97,
      "caption": "短い電話を\n[[かけてみる]]",
      "narration": "ひとつの提案として、気になる人に、短い電話をかけてみる。気まずさは、思ったほど、変わらないかもしれません。",
      "audioSec": 7.791,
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
        "place": "charging_cafe_counter"
      }
    },
    {
      "id": "e12",
      "start": 48.97,
      "end": 51.826,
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
        "place": "art_supply_store"
      }
    },
    {
      "id": "e13",
      "start": 51.826,
      "end": 55.644,
      "caption": "[[昔の友だち]]の話で\n恋の相手ではない",
      "narration": "昔の友だちへの連絡の結果で、恋の相手ではありません。",
      "audioSec": 3.778,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.56,
              1.46
            ]
          }
        ],
        "place": "level_crossing_sunset"
      }
    },
    {
      "id": "e14",
      "start": 55.644,
      "end": 59.113,
      "caption": "答えた[[103人]]の\n小さな研究",
      "narration": "答えた、百三人だけの、小さな研究です。",
      "audioSec": 3.429,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.49,
              1.39
            ]
          }
        ],
        "place": "pool_bleachers_indoor"
      }
    },
    {
      "id": "e15",
      "start": 59.113,
      "end": 62.048,
      "caption": "差は[[それほど大きく]]\nありません",
      "narration": "電話の差は、それほど、大きくありません。",
      "audioSec": 2.894,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.42,
              1.32
            ]
          }
        ],
        "place": "night_bus_terminal"
      }
    },
    {
      "id": "e16",
      "start": 62.048,
      "end": 64.747,
      "caption": "[[声のおかげ]]かは\nわからない",
      "narration": "声のおかげかどうかは、はっきりしていません。",
      "audioSec": 2.659,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.35,
              1.25
            ]
          }
        ],
        "place": "temple_garden_bench"
      }
    },
    {
      "id": "e17",
      "start": 64.747,
      "end": 68.91,
      "caption": "あなたは\n[[電話派]]？[[メール派]]？",
      "narration": "あなたは、電話派ですか？ それとも、メール派ですか？",
      "audioSec": 4.123,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.28,
              1.18
            ]
          }
        ],
        "place": "christmas_market_square"
      }
    },
    {
      "id": "e18",
      "start": 68.91,
      "end": 71.964,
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
        "place": "sunrise_cafe_terrace"
      }
    }
  ]
};
