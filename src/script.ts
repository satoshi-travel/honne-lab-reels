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
  "title": "初デートのあと、LINEはいつ送る？",
  "fps": 30,
  "durationSec": 73.858,
  "pairCount": 10,
  "matchStart": 0.2,
  "matchEnd": 2.6,
  "note": "心理学の実験の紹介です(個人差があります)",
  "sources": [
    "Teichmann, Petrowsky, Boecker, Soliman & Loschelder (2026) How the timing of texting triggers romantic interest after the first date. Journal of Social and Personal Relationships, 43(2), 570-593 (要旨で確認)"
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
      "t": 5.202,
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
      "t": 5.236,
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
      "t": 8.41,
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
      "t": 8.444,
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
      "t": 12.863,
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
      "t": 12.897,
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
      "t": 16.489,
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
      "t": 16.523,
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
      "t": 21.4,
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
      "t": 21.434,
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
      "t": 25.685,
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
      "t": 25.719,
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
      "t": 28.466,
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
      "t": 28.5,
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
      "t": 32.517,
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
      "t": 32.551,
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
      "t": 35.427,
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
      "t": 35.461,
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
      "t": 38.076,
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
      "t": 38.11,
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
      "t": 42.813,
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
      "t": 42.847,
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
      "t": 46.139,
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
      "t": 46.173,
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
      "t": 50.688,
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
      "t": 50.722,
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
      "t": 53.595,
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
      "t": 53.629,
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
      "t": 57.914,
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
      "t": 57.948,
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
      "t": 62.811,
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
      "t": 62.845,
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
      "t": 67.518,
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
      "t": 67.552,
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
      "t": 73.824,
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
      "end": 5.236,
      "caption": "初デートの帰り道、\n[[お礼のLINE]]いつ送る？",
      "narration": "初デートの帰り道。お礼のLINE、いつ送ればいいか、迷ったこと、ありませんか？",
      "audioSec": 5.156,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.4,
              2.1
            ]
          }
        ],
        "place": "plaza_clock"
      }
    },
    {
      "id": "e02",
      "start": 5.236,
      "end": 8.444,
      "caption": "すぐ送ると[[必死？]]\n待つと[[冷める？]]",
      "narration": "すぐ送ると、必死かな。待つと、冷めちゃうかな。",
      "audioSec": 3.168,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.2,
              2.0
            ],
            "hearts": true
          }
        ],
        "place": "door_lantern"
      }
    },
    {
      "id": "e03",
      "start": 8.444,
      "end": 12.897,
      "caption": "いちばん好印象なのは\n[[翌朝]]",
      "narration": "実は、いちばん好印象なのは、翌朝の連絡、という実験があります。",
      "audioSec": 4.414,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.0,
              1.9
            ],
            "talk": "both"
          }
        ],
        "place": "night_bus"
      }
    },
    {
      "id": "e04",
      "start": 12.897,
      "end": 16.523,
      "caption": "[[想像]]の初デートの\nあとに届くLINE",
      "narration": "こんな実験です。初デートの夜ごはんを、想像してもらいました。",
      "audioSec": 3.586,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.0,
              1.9
            ]
          }
        ],
        "place": "desk_night"
      }
    },
    {
      "id": "e05",
      "start": 16.523,
      "end": 21.434,
      "caption": "参加したのは\n[[543人]]",
      "narration": "そのあと相手からLINEが届く、というお話です。参加したのは、543人。",
      "audioSec": 4.87,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.9,
              1.8
            ]
          }
        ],
        "place": "lecture_hall"
      },
      "stat": {
        "big": "543人",
        "lines": [
          "デートを想像して答えた大人"
        ]
      }
    },
    {
      "id": "e06",
      "start": 21.434,
      "end": 25.719,
      "caption": "届くのは\n[[3パターン]]",
      "narration": "LINEが届くのは、3パターン。別れてすぐ、翌朝、2日後。",
      "audioSec": 4.245,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.9,
              1.7
            ]
          }
        ],
        "place": "clock_shop"
      },
      "stat": {
        "big": "すぐ / 翌朝 / 2日後",
        "lines": [
          "LINEが届くタイミングは3つ"
        ]
      }
    },
    {
      "id": "e07",
      "start": 25.719,
      "end": 28.5,
      "caption": "文面は[[伏せて]]\n時間だけ変えた",
      "narration": "文面は伏せて、届く時間だけを、変えました。",
      "audioSec": 2.741,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.7,
              1.6
            ]
          }
        ],
        "place": "midnight_kitchen"
      }
    },
    {
      "id": "e08",
      "start": 28.5,
      "end": 32.551,
      "caption": "付き合いたい気持ちは\n[[翌朝]]が最高",
      "narration": "すると、付き合いたい気持ちが、いちばん高かったのは、翌朝でした。",
      "audioSec": 4.011,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.7,
              1.8
            ],
            "hearts": true
          }
        ],
        "place": "morning_room"
      }
    },
    {
      "id": "e09",
      "start": 32.551,
      "end": 35.461,
      "caption": "別れて[[すぐ]]は\n少し下がる",
      "narration": "別れてすぐのLINEは、それより、少し下がります。",
      "audioSec": 2.87,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.8,
              1.6
            ]
          }
        ],
        "place": "bike_path"
      }
    },
    {
      "id": "e10",
      "start": 35.461,
      "end": 38.11,
      "caption": "[[2日後]]は\nいちばん低い",
      "narration": "そして、2日後は、いちばん低くなりました。",
      "audioSec": 2.609,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.6,
              1.5
            ]
          }
        ],
        "place": "bagel_stand"
      }
    },
    {
      "id": "e11",
      "start": 38.11,
      "end": 42.847,
      "caption": "早めの連絡は\n[[ちゃんとした人]]に見える",
      "narration": "早めの連絡は、ちゃんとした、誠実な人に見えるからだと、考えられています。",
      "audioSec": 4.697,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.5,
              1.4
            ],
            "talk": "R"
          }
        ],
        "place": "post_office"
      }
    },
    {
      "id": "e12",
      "start": 42.847,
      "end": 46.173,
      "caption": "待っても[[価値は上がらず]]\n信頼だけ下がる",
      "narration": "2日待っても、魅力は上がらず、信頼だけが下がりました。",
      "audioSec": 3.286,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.5,
              1.4
            ],
            "talk": "L"
          }
        ],
        "place": "sky_deck"
      }
    },
    {
      "id": "e13",
      "start": 46.173,
      "end": 50.722,
      "caption": "翌朝\n[[昨日は楽しかった]]",
      "narration": "だから、翌朝に、昨日は楽しかったよ、と、ひとこと送ってみましょう。",
      "audioSec": 4.509,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.5,
              1.3
            ]
          }
        ],
        "place": "ferry_deck"
      }
    },
    {
      "id": "e14",
      "start": 50.722,
      "end": 53.629,
      "caption": "[[女性]]のほうが\nタイミングに敏感",
      "narration": "女性のほうが、タイミングに、敏感だったそうです。",
      "audioSec": 2.867,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.5,
              1.6
            ],
            "talk": "R"
          }
        ],
        "place": "stadium_stand"
      }
    },
    {
      "id": "e15",
      "start": 53.629,
      "end": 57.948,
      "caption": "男の[[あるある]]",
      "narration": "男は、好きな人ほど、文面で悩んで、送るのが遅くなりがちです。",
      "audioSec": 4.279,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.5,
              1.6
            ]
          }
        ],
        "place": "driving_range"
      }
    },
    {
      "id": "e16",
      "start": 57.948,
      "end": 62.845,
      "caption": "ただし\n[[想像のデート]]の実験",
      "narration": "ただし、これは、想像のデートを読んで答えた、アメリカとイギリスの大人の実験です。",
      "audioSec": 4.857,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.6,
              1.5
            ]
          }
        ],
        "place": "fountain_plaza"
      }
    },
    {
      "id": "e17",
      "start": 62.845,
      "end": 67.552,
      "caption": "文面や相手で\n[[変わる]]と言われます",
      "narration": "文面や、文化、相手によっても、変わるはずです。断定はできません。",
      "audioSec": 4.667,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.5,
              1.3
            ]
          }
        ],
        "place": "rose_garden"
      }
    },
    {
      "id": "e18",
      "start": 67.552,
      "end": 73.858,
      "caption": "[[何時間後]]に\n連絡する？",
      "narration": "あなたは、デートのあと、何時間後に連絡しますか？ コメントで、教えてくださいね。",
      "audioSec": 5.365,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.3,
              1.1
            ],
            "hearts": true
          }
        ],
        "place": "dessert_bar"
      }
    }
  ]
};
