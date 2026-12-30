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
  "title": "気になる人に自分から行く？待つ？動いた側は相手に惹かれやすい研究",
  "fps": 30,
  "durationSec": 100.092,
  "pairCount": 10,
  "matchStart": 0.2,
  "matchEnd": 2.6,
  "note": "心理学の研究の紹介です(個人差があります)",
  "sources": [
    "Finkel & Eastwick (2009) Arbitrary social norms influence sex differences in romantic selectivity. Psychological Science, 20(10), 1290-1295 (PubMedの要約と学会プレスリリースで確認)"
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
      "t": 6.319,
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
      "t": 6.353,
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
      "t": 12.019,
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
      "t": 12.053,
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
      "t": 18.915,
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
      "t": 18.949,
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
      "t": 23.43,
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
      "t": 23.464,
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
      "t": 28.351,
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
      "t": 28.385,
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
      "t": 34.361,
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
      "t": 34.395,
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
      "t": 40.381,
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
      "t": 40.415,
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
      "t": 44.956,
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
      "t": 44.99,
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
      "t": 51.538,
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
      "t": 51.572,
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
      "t": 59.889,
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
      "t": 59.923,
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
      "t": 64.286,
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
      "t": 64.32,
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
      "t": 71.081,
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
      "t": 71.115,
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
      "t": 75.568,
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
      "t": 75.602,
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
      "t": 82.164,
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
      "t": 82.198,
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
      "t": 87.498,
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
      "t": 87.532,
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
      "t": 92.48,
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
      "t": 92.514,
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
      "t": 94.634,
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
      "t": 94.668,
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
      "t": 100.058,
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
      "end": 6.353,
      "caption": "気になる人に\n[[自分から]]行く？",
      "narration": "パーティーで、気になる人を見つけた。自分から、話しかけに行く？それとも、待つ？",
      "audioSec": 6.273,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.4,
              2.3
            ]
          }
        ],
        "place": "rooftop_party_buffet"
      }
    },
    {
      "id": "e02",
      "start": 6.353,
      "end": 12.053,
      "caption": "[[動いた側]]が\n惹かれやすい？",
      "narration": "実は、自分から動いた側のほうが、相手に惹かれやすかった、という研究があります。",
      "audioSec": 5.66,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.33,
              2.23
            ]
          }
        ],
        "place": "river_stepping_stones"
      }
    },
    {
      "id": "e03",
      "start": 12.053,
      "end": 18.949,
      "caption": "[[350人]]の\n短い会話の実験",
      "narration": "大学生、三百五十人が、四分ずつ、次々と会話をする、イベントに参加しました。",
      "audioSec": 6.856,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.26,
              2.16
            ]
          }
        ],
        "place": "stopwatch_bell_desk"
      },
      "stat": {
        "big": "350人",
        "lines": [
          "大学生・4分ずつの会話",
          "席を移動する側/待つ側"
        ]
      }
    },
    {
      "id": "e04",
      "start": 18.949,
      "end": 23.464,
      "caption": "男性が動く日",
      "narration": "あるイベントでは、男性が席を移動して、女性は座って待ちました。",
      "audioSec": 4.475,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.19,
              2.09
            ]
          }
        ],
        "place": "rotating_seat_corridor"
      }
    },
    {
      "id": "e05",
      "start": 23.464,
      "end": 28.385,
      "caption": "女性が動く日",
      "narration": "別のイベントでは、逆でした。女性が移動して、男性が待ちました。",
      "audioSec": 4.881,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.12,
              2.02
            ]
          }
        ],
        "place": "matchmaking_hall_tables"
      }
    },
    {
      "id": "e06",
      "start": 28.385,
      "end": 34.395,
      "caption": "会話のあとで\n[[気持ち]]を回答",
      "narration": "会話のあとに、相手への、恋愛的な気持ちと、また会いたいかを、答えてもらいました。",
      "audioSec": 5.97,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.05,
              1.95
            ]
          }
        ],
        "place": "questionnaire_clipboard_room"
      }
    },
    {
      "id": "e07",
      "start": 34.395,
      "end": 40.415,
      "caption": "動いた側は\n気持ちが[[強め]]",
      "narration": "すると、席を移動して、会いに行った側のほうが、相手への気持ちが、強めでした。",
      "audioSec": 5.98,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.98,
              1.88
            ]
          }
        ],
        "place": "tulip_field_path"
      }
    },
    {
      "id": "e08",
      "start": 40.415,
      "end": 44.99,
      "caption": "また会いたいも\n[[動いた側]]が多め",
      "narration": "また会いたい、と答える人も、動いた側のほうが、多めでした。",
      "audioSec": 4.535,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.91,
              1.81
            ]
          }
        ],
        "place": "seat_card_entrance"
      }
    },
    {
      "id": "e09",
      "start": 44.99,
      "end": 51.572,
      "caption": "動くと\n[[選り好み]]が減る",
      "narration": "動いた側は、相手を、あまり選り好みしませんでした。男性も、女性も、同じでした。",
      "audioSec": 6.542,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.84,
              1.74
            ]
          }
        ],
        "place": "crowded_standing_bar"
      }
    },
    {
      "id": "e10",
      "start": 51.572,
      "end": 59.923,
      "caption": "男女の差が\n[[なくなった]]",
      "narration": "いつもは、男性のほうが、選り好みしない傾向です。でも、女性が動いたイベントでは、その差が、なくなりました。",
      "audioSec": 8.311,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.77,
              1.67
            ]
          }
        ],
        "place": "sports_day_relay_track"
      }
    },
    {
      "id": "e11",
      "start": 59.923,
      "end": 64.32,
      "caption": "理由は\n[[自信]]かも",
      "narration": "研究者は、動くことで、自信がつくから、と考えています。",
      "audioSec": 4.357,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.7,
              1.6
            ]
          }
        ],
        "place": "hilltop_stone_stairs_dusk"
      }
    },
    {
      "id": "e12",
      "start": 64.32,
      "end": 71.115,
      "caption": "気になる人には\n[[ひと言]]から",
      "narration": "気になる人がいたら、自分から、ひと言、声をかけてみる。これは、制作側の提案です。",
      "audioSec": 6.755,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.63,
              1.53
            ]
          }
        ],
        "place": "strolling_aisle_bookfair"
      }
    },
    {
      "id": "e13",
      "start": 71.115,
      "end": 75.602,
      "caption": "男性は[[動く役]]を\n期待されがち",
      "narration": "男性は、自分から動く役を、期待されがち、と言われます。",
      "audioSec": 4.447,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.56,
              1.46
            ]
          }
        ],
        "place": "escalator_mall_hall"
      }
    },
    {
      "id": "e14",
      "start": 75.602,
      "end": 82.198,
      "caption": "[[大学生]]の短い会話",
      "narration": "ただし、大学生の、短い会話の実験です。付き合っている二人の結果では、ありません。",
      "audioSec": 6.556,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.49,
              1.39
            ]
          }
        ],
        "place": "bus_aisle_morning_seat"
      }
    },
    {
      "id": "e15",
      "start": 82.198,
      "end": 87.532,
      "caption": "[[言い切れない]]",
      "narration": "気持ちは、自分で答えたものです。人や場面で、結果は変わるかもしれません。",
      "audioSec": 5.294,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.42,
              1.32
            ]
          }
        ],
        "place": "sofa_corner_waiting"
      }
    },
    {
      "id": "e16",
      "start": 87.532,
      "end": 92.514,
      "caption": "自分から行く派？\n[[待つ]]派？",
      "narration": "あなたは、気になる人に、自分から行く派？それとも、待つ派？",
      "audioSec": 4.941,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.35,
              1.25
            ]
          }
        ],
        "place": "picnic_kite_hill"
      }
    },
    {
      "id": "e17",
      "start": 92.514,
      "end": 94.668,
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
        "place": "cherry_blossom_gate_night"
      }
    },
    {
      "id": "e18",
      "start": 94.668,
      "end": 100.092,
      "caption": "最後まで\n[[ありがとう]]",
      "narration": "最後まで、見てくれて、ありがとう。今年も、よろしくね。",
      "audioSec": 4.484,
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
        "place": "hatsumode_shrine_morning"
      }
    }
  ]
};
