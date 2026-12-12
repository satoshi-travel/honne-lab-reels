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
  "title": "恋人の「ありがとう」は、伝わってる？",
  "fps": 30,
  "durationSec": 83.137,
  "pairCount": 10,
  "matchStart": 0.2,
  "matchEnd": 2.6,
  "note": "心理学の研究の紹介です(個人差があります)",
  "sources": [
    "Tissera, Visserman, Impett, Muise & Lydon (2023) Understanding the Links Between Perceiving Gratitude and Romantic Relationship Satisfaction Using an Accuracy and Bias Framework. Social Psychological and Personality Science, 14(8), 900-910 (PMC掲載の要旨・本文で確認)"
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
      "t": 6.86,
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
      "t": 6.894,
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
      "t": 10.378,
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
      "t": 10.412,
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
      "t": 16.753,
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
      "t": 16.787,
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
      "t": 20.047,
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
      "t": 20.081,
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
      "t": 23.718,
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
      "t": 23.752,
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
      "t": 28.288,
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
      "t": 28.322,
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
      "t": 33.903,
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
      "t": 33.937,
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
      "t": 39.645,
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
      "t": 39.679,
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
      "t": 43.8,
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
      "t": 43.834,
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
      "t": 46.222,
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
      "t": 46.256,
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
      "t": 51.117,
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
      "t": 51.151,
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
      "t": 58.11,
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
      "t": 58.144,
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
      "t": 62.81,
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
      "t": 62.844,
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
      "t": 65.666,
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
      "t": 65.7,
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
      "t": 69.824,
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
      "t": 69.858,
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
      "t": 75.572,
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
      "t": 75.606,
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
      "t": 80.048,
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
      "t": 80.082,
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
      "t": 83.103,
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
      "end": 6.894,
      "caption": "彼の[[ありがとう]]、\nどれくらい？",
      "narration": "雨の日、あなたが、駅まで傘を届けた夜。彼は、どれくらい、感謝していると思いますか？",
      "audioSec": 6.814,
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
        "place": "station_rain_exit"
      }
    },
    {
      "id": "e02",
      "start": 6.894,
      "end": 10.412,
      "caption": "[[少なめ]]に\n見積もっていない？",
      "narration": "たぶん、あなたは、少なめに、見積もっています。",
      "audioSec": 3.478,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.33,
              2.23
            ]
          }
        ],
        "place": "bike_parking"
      }
    },
    {
      "id": "e03",
      "start": 10.412,
      "end": 16.787,
      "caption": "恋人の感謝は\n[[低く見られがち]]",
      "narration": "実は、恋人の感謝の気持ちは、実際より、低く見られがち、という研究があります。",
      "audioSec": 6.335,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.26,
              2.16
            ]
          }
        ],
        "place": "cake_shop"
      }
    },
    {
      "id": "e04",
      "start": 16.787,
      "end": 20.081,
      "caption": "調べたのは\n[[交際中]]の恋人",
      "narration": "調べたのは、交際中の、恋人どうしです。",
      "audioSec": 3.254,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.19,
              2.09
            ]
          }
        ],
        "place": "zoo_gate"
      },
      "stat": {
        "big": "交際中の恋人",
        "lines": [
          "205組と309組を調査"
        ]
      }
    },
    {
      "id": "e05",
      "start": 20.081,
      "end": 23.752,
      "caption": "相手の感謝を\n[[当ててもらう]]",
      "narration": "相手が、どれくらい感謝しているか、当ててもらいました。",
      "audioSec": 3.631,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.12,
              2.02
            ]
          }
        ],
        "place": "strawberry_house"
      }
    },
    {
      "id": "e06",
      "start": 23.752,
      "end": 28.322,
      "caption": "結果は\n[[実際より少なめ]]",
      "narration": "結果は、実際よりも、少なく見積もる人が、多かったのです。",
      "audioSec": 4.53,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.05,
              1.95
            ]
          }
        ],
        "place": "bamboo_path"
      },
      "stat": {
        "big": "少なく見積もる",
        "lines": [
          "相手の感謝の気持ち"
        ]
      }
    },
    {
      "id": "e07",
      "start": 28.322,
      "end": 33.937,
      "caption": "伝わってないと感じる人ほど\n[[満足度は低め]]",
      "narration": "しかも、感謝が伝わっていないと感じる人ほど、関係の満足度は、低めでした。",
      "audioSec": 5.575,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.98,
              1.88
            ]
          }
        ],
        "place": "hotpot_room"
      }
    },
    {
      "id": "e08",
      "start": 33.937,
      "end": 39.679,
      "caption": "男の[[あるある]]",
      "narration": "男は、ありがとうと思っても、照れて、口に出さないことが、多いと言われます。",
      "audioSec": 5.702,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.91,
              1.81
            ],
            "talk": "L"
          }
        ],
        "place": "ryokan_room"
      }
    },
    {
      "id": "e09",
      "start": 39.679,
      "end": 43.834,
      "caption": "ありがとうの[[言葉]]も\n少なく見積もると",
      "narration": "さらに、相手の、ありがとうの言葉を、少なく見積もると、",
      "audioSec": 4.115,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.85,
              1.75
            ]
          }
        ],
        "place": "castle_moat"
      }
    },
    {
      "id": "e10",
      "start": 43.834,
      "end": 46.256,
      "caption": "言った側の\n[[満足度も低め]]",
      "narration": "言った側の満足度も、低めでした。",
      "audioSec": 2.382,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.78,
              1.68
            ]
          }
        ],
        "place": "theater_foyer"
      }
    },
    {
      "id": "e11",
      "start": 46.256,
      "end": 51.151,
      "caption": "思うだけだと\n[[届きにくい]]かも",
      "narration": "つまり、ありがとうは、思っているだけだと、届きにくいのかもしれません。",
      "audioSec": 4.854,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.71,
              1.61
            ]
          }
        ],
        "place": "cat_cafe"
      }
    },
    {
      "id": "e12",
      "start": 51.151,
      "end": 58.144,
      "caption": "次は[[具体的]]に\nひとこと",
      "narration": "だから、次は、具体的に、ひとこと。傘を届けてくれて、助かった、と伝えてみましょう。",
      "audioSec": 6.954,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.64,
              1.54
            ]
          }
        ],
        "place": "stationery_shop"
      }
    },
    {
      "id": "e13",
      "start": 58.144,
      "end": 62.844,
      "caption": "[[小さなこと]]でも\n声に出す",
      "narration": "大きなことでなくて、いいです。小さなことを、声に出してみましょう。",
      "audioSec": 4.66,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.57,
              1.47
            ]
          }
        ],
        "place": "overlook_parking"
      }
    },
    {
      "id": "e14",
      "start": 62.844,
      "end": 65.7,
      "caption": "ただし\n[[全体の傾向]]",
      "narration": "ただし、これは、全体の傾向です。",
      "audioSec": 2.816,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.5,
              1.4
            ]
          }
        ],
        "place": "windmill_field"
      }
    },
    {
      "id": "e15",
      "start": 65.7,
      "end": 69.858,
      "caption": "若い恋人が中心\n[[本人の回答]]",
      "narration": "対象は、若いカップルが中心で、本人たちの回答です。",
      "audioSec": 4.118,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.43,
              1.33
            ]
          }
        ],
        "place": "kakigori_stall"
      }
    },
    {
      "id": "e16",
      "start": 69.858,
      "end": 75.606,
      "caption": "[[原因]]までは\n断定できない",
      "narration": "感謝が届くから満足するのか、満足しているから届くのか、までは、分かりません。",
      "audioSec": 5.708,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.36,
              1.26
            ]
          }
        ],
        "place": "tanabata_street"
      }
    },
    {
      "id": "e17",
      "start": 75.606,
      "end": 80.082,
      "caption": "最近の[[ありがとう]]は？",
      "narration": "あなたが、最近、伝えた、ありがとうは、なんですか？",
      "audioSec": 4.436,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.29,
              1.19
            ]
          }
        ],
        "place": "card_shop"
      }
    },
    {
      "id": "e18",
      "start": 80.082,
      "end": 83.137,
      "caption": "[[コメント]]で教えてね",
      "narration": "コメントで、教えてくださいね。",
      "audioSec": 2.114,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.22,
              1.12
            ]
          }
        ],
        "place": "lakeside_dock"
      }
    }
  ]
};
