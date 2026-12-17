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
  "title": "同じものを食べると、どうなる？",
  "fps": 30,
  "durationSec": 82.366,
  "pairCount": 10,
  "matchStart": 0.2,
  "matchEnd": 2.6,
  "note": "心理学の研究の紹介です(個人差があります)",
  "sources": [
    "Woolley & Fishbach (2017) A recipe for friendship: Similar food consumption promotes trust and cooperation. Journal of Consumer Psychology, 27(1), 1-10 (採録原稿の本文で確認)"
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
      "t": 4.713,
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
      "t": 4.747,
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
      "t": 10.096,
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
      "t": 10.13,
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
      "t": 14.952,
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
      "t": 14.986,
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
      "t": 20.425,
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
      "t": 20.459,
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
      "t": 24.5,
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
      "t": 24.534,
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
      "t": 27.54,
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
      "t": 27.574,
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
      "t": 32.503,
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
      "t": 32.537,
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
      "t": 38.443,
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
      "t": 38.477,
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
      "t": 45.089,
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
      "t": 45.123,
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
      "t": 49.751,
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
      "t": 49.785,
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
      "t": 54.302,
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
      "t": 54.336,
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
      "t": 57.158,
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
      "t": 57.192,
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
      "t": 61.191,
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
      "t": 61.225,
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
      "t": 64.543,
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
      "t": 64.577,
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
      "t": 69.425,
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
      "t": 69.459,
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
      "t": 73.673,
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
      "t": 73.707,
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
      "t": 79.277,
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
      "t": 79.311,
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
      "t": 82.332,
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
      "end": 4.747,
      "caption": "デートのごはん\n[[同じもの]]を頼む？",
      "narration": "デートのごはん、相手と同じものを頼むと、距離は縮まると思いますか？",
      "audioSec": 4.667,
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
        "place": "curry_shop_counter"
      }
    },
    {
      "id": "e02",
      "start": 4.747,
      "end": 10.13,
      "caption": "[[同じもの]]を食べた相手は\n信頼しやすい？",
      "narration": "実は、同じものを食べた相手のほうを、信頼しやすい、という研究があります。",
      "audioSec": 5.343,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.33,
              2.23
            ]
          }
        ],
        "place": "crepe_truck"
      }
    },
    {
      "id": "e03",
      "start": 10.13,
      "end": 14.986,
      "caption": "対象は[[176人]]\n初対面どうし",
      "narration": "調べたのは、百七十六人。初対面どうしの、二人組です。",
      "audioSec": 4.816,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.26,
              2.16
            ]
          }
        ],
        "place": "lab_snack_table"
      },
      "stat": {
        "big": "176人",
        "lines": [
          "初対面どうしの二人組(キャンパスで募集)"
        ]
      }
    },
    {
      "id": "e04",
      "start": 14.986,
      "end": 20.459,
      "caption": "[[同じお菓子]]か\n[[違うお菓子]]か",
      "narration": "二人が、同じお菓子を食べるか、違うお菓子を食べるかは、決められていました。",
      "audioSec": 5.434,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.19,
              2.09
            ]
          }
        ],
        "place": "candy_shop_row"
      }
    },
    {
      "id": "e05",
      "start": 20.459,
      "end": 24.534,
      "caption": "そのあと\n[[お金を預ける]]ゲーム",
      "narration": "そのあと、相手にお金を預ける、ゲームをしてもらいました。",
      "audioSec": 4.034,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.12,
              2.02
            ]
          }
        ],
        "place": "festival_game_stall"
      }
    },
    {
      "id": "e06",
      "start": 24.534,
      "end": 27.574,
      "caption": "預けた額が\n[[多い]]のは？",
      "narration": "預けたお金が多かったのは、どちらの組でしょう。",
      "audioSec": 3.0,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.05,
              1.95
            ]
          }
        ],
        "place": "okonomiyaki_grill"
      }
    },
    {
      "id": "e07",
      "start": 27.574,
      "end": 32.537,
      "caption": "同じお菓子の相手に\n[[多く預けた]]",
      "narration": "結果、同じお菓子を食べた相手には、より多くのお金を預けていました。",
      "audioSec": 4.923,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.98,
              1.88
            ]
          }
        ],
        "place": "onigiri_shop"
      },
      "stat": {
        "big": "2.4 vs 1.9",
        "lines": [
          "預けた額の平均(ゲーム内のドル)・同じ vs 違う"
        ]
      }
    },
    {
      "id": "e08",
      "start": 32.537,
      "end": 38.477,
      "caption": "相手を\n[[近く]]に感じた",
      "narration": "同じものを食べると、相手を近くに感じやすく、それが信頼につながったと考えられています。",
      "audioSec": 5.901,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.91,
              1.81
            ]
          }
        ],
        "place": "soba_shop"
      }
    },
    {
      "id": "e09",
      "start": 38.477,
      "end": 45.123,
      "caption": "[[交渉]]の実験でも\n差が出た",
      "narration": "別の実験でも、同じおやつを食べた組のほうが、交渉ゲームで、ストライキの日数が少なめでした。",
      "audioSec": 6.606,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.84,
              1.74
            ]
          }
        ],
        "place": "tempura_counter"
      }
    },
    {
      "id": "e10",
      "start": 45.123,
      "end": 49.785,
      "caption": "メニューに迷ったら\n[[同じもの]]を",
      "narration": "ひとつの提案として、メニューに迷ったら、相手と同じものにしてみましょう。",
      "audioSec": 4.622,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.77,
              1.67
            ]
          }
        ],
        "place": "dim_sum_table"
      }
    },
    {
      "id": "e11",
      "start": 49.785,
      "end": 54.336,
      "caption": "[[一品だけ]]\n同じでもOK",
      "narration": "好みが違うなら、一品だけ同じものを頼む、でもいいと思います。",
      "audioSec": 4.511,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.7,
              1.6
            ]
          }
        ],
        "place": "bubble_tea_stand"
      }
    },
    {
      "id": "e12",
      "start": 54.336,
      "end": 57.192,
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
        "place": "pizza_oven_shop"
      }
    },
    {
      "id": "e13",
      "start": 57.192,
      "end": 61.225,
      "caption": "対象は\n[[初対面]]どうし",
      "narration": "調べたのは、初対面の二人で、恋人どうしではありません。",
      "audioSec": 3.993,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.56,
              1.46
            ]
          }
        ],
        "place": "oden_cart"
      }
    },
    {
      "id": "e14",
      "start": 61.225,
      "end": 64.577,
      "caption": "食べたのは\n[[お菓子]]やおやつ",
      "narration": "食べたのも、ごはんではなく、お菓子やおやつでした。",
      "audioSec": 3.312,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.49,
              1.39
            ]
          }
        ],
        "place": "festival_food_row"
      }
    },
    {
      "id": "e15",
      "start": 64.577,
      "end": 69.459,
      "caption": "[[実験]]での結果",
      "narration": "実験での結果なので、実際のデートで同じになるかは、分かっていません。",
      "audioSec": 4.843,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.42,
              1.32
            ]
          }
        ],
        "place": "donut_shop"
      }
    },
    {
      "id": "e16",
      "start": 69.459,
      "end": 73.707,
      "caption": "[[自分で選んだ]]場合は\n調べていない",
      "narration": "また、二人が自分で同じものを選んだ場合は、調べていません。",
      "audioSec": 4.208,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.35,
              1.25
            ]
          }
        ],
        "place": "rooftop_bbq"
      }
    },
    {
      "id": "e17",
      "start": 73.707,
      "end": 79.311,
      "caption": "最近、二人で\n[[同じもの]]を食べた？",
      "narration": "あなたが、最近、二人で同じものを食べて、おいしかったのは、何ですか？",
      "audioSec": 5.564,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.28,
              1.18
            ]
          }
        ],
        "place": "popcorn_cart_cinema"
      }
    },
    {
      "id": "e18",
      "start": 79.311,
      "end": 82.366,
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
        "place": "ice_cream_truck_beach"
      }
    }
  ]
};
