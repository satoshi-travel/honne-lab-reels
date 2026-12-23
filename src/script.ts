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
  "title": "好きな人を褒めたら、引かれる？",
  "fps": 30,
  "durationSec": 89.059,
  "pairCount": 10,
  "matchStart": 0.2,
  "matchEnd": 2.6,
  "note": "心理学の研究の紹介です(個人差があります)",
  "sources": [
    "Boothby & Bohns (2021) Why a simple act of kindness is not as simple as it seems: Underestimating the positive impact of our compliments on others. Personality and Social Psychology Bulletin, 47(5), 826-840 (論文の要約と本文で確認)"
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
      "t": 5.368,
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
      "t": 5.402,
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
      "t": 11.261,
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
      "t": 11.295,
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
      "t": 15.843,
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
      "t": 15.877,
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
      "t": 21.154,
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
      "t": 21.188,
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
      "t": 25.321,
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
      "t": 25.355,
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
      "t": 30.319,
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
      "t": 30.353,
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
      "t": 34.94,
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
      "t": 34.974,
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
      "t": 40.93,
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
      "t": 40.964,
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
      "t": 45.477,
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
      "t": 45.511,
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
      "t": 51.325,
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
      "t": 51.359,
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
      "t": 57.195,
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
      "t": 57.229,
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
      "t": 64.448,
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
      "t": 64.482,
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
      "t": 67.303,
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
      "t": 67.337,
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
      "t": 73.356,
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
      "t": 73.39,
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
      "t": 76.535,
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
      "t": 76.569,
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
      "t": 80.468,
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
      "t": 80.502,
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
      "t": 85.97,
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
      "t": 86.004,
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
      "t": 89.025,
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
      "end": 5.402,
      "caption": "好きな人の\n服、素敵だな。\n[[褒めたら]]引かれる？",
      "narration": "好きな人の服が、素敵だなと思った。でも、褒めたら、引かれませんか？",
      "audioSec": 5.322,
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
        "place": "sidewalk_cafe_autumn"
      }
    },
    {
      "id": "e02",
      "start": 5.402,
      "end": 11.295,
      "caption": "褒められた人は\n[[思ったより嬉しい]]",
      "narration": "実は、褒められた人は、褒めた人が思うより、嬉しかった、という研究があります。",
      "audioSec": 5.853,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.33,
              2.23
            ]
          }
        ],
        "place": "boutique_clothes_rack"
      }
    },
    {
      "id": "e03",
      "start": 11.295,
      "end": 15.877,
      "caption": "[[見知らぬ人]]の服を\n褒めてもらった",
      "narration": "大学の構内で、すれ違った見知らぬ人の服を、褒めてもらいました。",
      "audioSec": 4.543,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.26,
              2.16
            ]
          }
        ],
        "place": "campus_clock_tower_gate"
      }
    },
    {
      "id": "e04",
      "start": 15.877,
      "end": 21.188,
      "caption": "褒めたのは\n[[身につけたもの]]が多め",
      "narration": "褒めたのは、服や、アクセサリーなど、身につけたものが、多めでした。",
      "audioSec": 5.27,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.19,
              2.09
            ]
          }
        ],
        "place": "stone_steps_alley"
      }
    },
    {
      "id": "e05",
      "start": 21.188,
      "end": 25.355,
      "caption": "褒めた人に\n[[相手の気持ち]]を予想",
      "narration": "褒めた人には、相手がどう感じるか、予想もしてもらいました。",
      "audioSec": 4.127,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.12,
              2.02
            ]
          }
        ],
        "place": "hair_salon_mirror"
      }
    },
    {
      "id": "e06",
      "start": 25.355,
      "end": 30.353,
      "caption": "嬉しさは\n[[予想より高め]]",
      "narration": "すると、褒められた人の嬉しさは、褒めた人の予想より、高めでした。",
      "audioSec": 4.958,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.05,
              1.95
            ]
          }
        ],
        "place": "office_stairwell_window"
      },
      "stat": {
        "big": "4.7と3.9",
        "lines": [
          "嬉しさ 実際と予想(7点満点)"
        ]
      }
    },
    {
      "id": "e07",
      "start": 30.353,
      "end": 34.974,
      "caption": "[[いやな気持ち]]も\n予想してもらった",
      "narration": "別の実験では、相手がいやな気持ちになるかも、予想してもらいました。",
      "audioSec": 4.581,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.98,
              1.88
            ]
          }
        ],
        "place": "shoe_store_bench"
      }
    },
    {
      "id": "e08",
      "start": 34.974,
      "end": 40.964,
      "caption": "予想は[[4.2]]\n実際は[[2.4]]",
      "narration": "褒めた人の予想は、四点二。でも、褒められた人の実際は、二点四でした。",
      "audioSec": 5.95,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.91,
              1.81
            ]
          }
        ],
        "place": "coffee_roastery_bar"
      },
      "stat": {
        "big": "4.2と2.4",
        "lines": [
          "いやな気持ち 予想と実際(7点満点)"
        ]
      }
    },
    {
      "id": "e09",
      "start": 40.964,
      "end": 45.511,
      "caption": "褒める側は\n[[心配しすぎ]]",
      "narration": "つまり、褒める側は、嫌がられるのを、心配しすぎていました。",
      "audioSec": 4.507,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.84,
              1.74
            ]
          }
        ],
        "place": "skate_park_dusk"
      }
    },
    {
      "id": "e10",
      "start": 45.511,
      "end": 51.359,
      "caption": "褒めた人の気分も\n[[上がった]]",
      "narration": "しかも、褒めた人の気分は、褒める前より、褒めたあとのほうが、高くなっていました。",
      "audioSec": 5.807,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.77,
              1.67
            ]
          }
        ],
        "place": "chapel_courtyard"
      },
      "stat": {
        "big": "4.1から5.3",
        "lines": [
          "褒めた人の気分(7点満点)"
        ]
      }
    },
    {
      "id": "e11",
      "start": 51.359,
      "end": 57.229,
      "caption": "背景は[[不安]]と\n[[うまく言えるか]]の心配",
      "narration": "背景には、知らない人と話す不安と、うまく褒められるか、という心配がありました。",
      "audioSec": 5.831,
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
        "place": "gift_wrapping_counter"
      }
    },
    {
      "id": "e12",
      "start": 57.229,
      "end": 64.482,
      "caption": "気づいたことを\n[[ひとこと]]褒めてみる",
      "narration": "ひとつの提案として、気づいたことを、短く、ひとこと褒めてみる。思ったより、引かれないかもしれません。",
      "audioSec": 7.212,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.63,
              1.53
            ]
          }
        ],
        "place": "tailor_shop_window"
      }
    },
    {
      "id": "e13",
      "start": 64.482,
      "end": 67.337,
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
        "place": "maple_tunnel_walk"
      }
    },
    {
      "id": "e14",
      "start": 67.337,
      "end": 73.39,
      "caption": "見知らぬ人への\n[[ふつうの褒め言葉]]",
      "narration": "見知らぬ人への、ふつうの褒め言葉の結果です。恋愛の含みがある言葉は、対象外です。",
      "audioSec": 6.013,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.49,
              1.39
            ]
          }
        ],
        "place": "juice_bar_counter"
      }
    },
    {
      "id": "e15",
      "start": 73.39,
      "end": 76.569,
      "caption": "おもに[[同性]]どうしの\n小さな実験",
      "narration": "おもに、同性どうしの、小さな実験です。",
      "audioSec": 3.139,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.42,
              1.32
            ]
          }
        ],
        "place": "roller_rink_disco"
      }
    },
    {
      "id": "e16",
      "start": 76.569,
      "end": 80.502,
      "caption": "礼儀で[[やさしく]]\n答えた可能性も",
      "narration": "褒められた人が、礼儀で、やさしく答えた可能性もあります。",
      "audioSec": 3.893,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.35,
              1.25
            ]
          }
        ],
        "place": "ticket_hall_station"
      }
    },
    {
      "id": "e17",
      "start": 80.502,
      "end": 86.004,
      "caption": "あなたは\n[[褒める]]派？[[褒められる]]派？",
      "narration": "あなたは、好きな人を、褒めるほうですか？ 褒められるほうが、うれしいですか？",
      "audioSec": 5.462,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.28,
              1.18
            ]
          }
        ],
        "place": "observation_tower_lobby"
      }
    },
    {
      "id": "e18",
      "start": 86.004,
      "end": 89.059,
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
        "place": "harbor_crane_night"
      }
    }
  ]
};
