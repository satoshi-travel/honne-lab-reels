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
  "title": "大事な日の前に彼のシャツのにおい?恋人のにおいでストレスがやわらぐ研究",
  "fps": 30,
  "durationSec": 88.186,
  "pairCount": 10,
  "matchStart": 0.2,
  "matchEnd": 2.6,
  "note": "心理学の研究の紹介です(個人差があります)",
  "sources": [
    "Hofer, Collins, Whillans & Chen (2018) Olfactory cues from romantic partners and strangers influence women's responses to stress. Journal of Personality and Social Psychology (学会・大学のプレスリリースと、後年の総説で確認。論文本文は未確認)"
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
      "t": 5.529,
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
      "t": 5.563,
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
      "t": 11.432,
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
      "t": 11.466,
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
      "t": 14.664,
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
      "t": 14.698,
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
      "t": 20.665,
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
      "t": 20.699,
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
      "t": 27.144,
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
      "t": 27.178,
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
      "t": 30.484,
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
      "t": 30.518,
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
      "t": 36.406,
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
      "t": 36.44,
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
      "t": 41.958,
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
      "t": 41.992,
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
      "t": 46.268,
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
      "t": 46.302,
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
      "t": 50.808,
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
      "t": 50.842,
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
      "t": 56.324,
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
      "t": 56.358,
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
      "t": 62.664,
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
      "t": 62.698,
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
      "t": 66.831,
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
      "t": 66.865,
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
      "t": 72.619,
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
      "t": 72.653,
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
      "t": 78.451,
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
      "t": 78.485,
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
      "t": 82.457,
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
      "t": 82.491,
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
      "t": 84.612,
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
      "t": 84.646,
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
      "t": 88.152,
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
      "end": 5.563,
      "caption": "大事な日の朝、\n彼の[[Tシャツ]]を…",
      "narration": "大事な日の朝。彼が置いていった、Tシャツを、なんとなく、手に取った。",
      "audioSec": 5.483,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.4,
              2.3
            ]
          }
        ],
        "place": "closet_shirt_shelf"
      }
    },
    {
      "id": "e02",
      "start": 5.563,
      "end": 11.466,
      "caption": "においで\n[[落ち着く]]？",
      "narration": "実は、恋人のにおいで、ストレスが、やわらぐかもしれない、という研究があります。",
      "audioSec": 5.863,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.33,
              2.23
            ]
          }
        ],
        "place": "laundry_balcony_morning"
      }
    },
    {
      "id": "e03",
      "start": 11.466,
      "end": 14.698,
      "caption": "[[96組]]の\nカップルの実験",
      "narration": "調べたのは、九十六組の、カップルです。",
      "audioSec": 3.193,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.26,
              2.16
            ]
          }
        ],
        "place": "bakery_oven_counter"
      },
      "stat": {
        "big": "96組",
        "lines": [
          "恋人どうし・女性がにおいをかぐ",
          "彼が着たシャツ/他人/新品"
        ]
      }
    },
    {
      "id": "e04",
      "start": 14.698,
      "end": 20.699,
      "caption": "彼が[[24時間]]\n着たシャツ",
      "narration": "男性に、二十四時間、シャツを着てもらい、女性が、そのにおいを、かぎました。",
      "audioSec": 5.96,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.19,
              2.09
            ]
          }
        ],
        "place": "laundry_room_dryer"
      }
    },
    {
      "id": "e05",
      "start": 20.699,
      "end": 27.178,
      "caption": "シャツは\n[[3種類]]",
      "narration": "シャツは、三種類。恋人が着たもの、知らない人が着たもの、着ていない、新品です。",
      "audioSec": 6.44,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.12,
              2.02
            ]
          }
        ],
        "place": "perfume_counter"
      }
    },
    {
      "id": "e06",
      "start": 27.178,
      "end": 30.518,
      "caption": "どれかは\n[[知らされない]]",
      "narration": "どのシャツかは、女性には、伝えられませんでした。",
      "audioSec": 3.299,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.05,
              1.95
            ]
          }
        ],
        "place": "flower_shop_front"
      }
    },
    {
      "id": "e07",
      "start": 30.518,
      "end": 36.44,
      "caption": "そのあと\n[[緊張する課題]]",
      "narration": "そのあと、模擬の面接と、暗算という、緊張する課題を、行いました。",
      "audioSec": 5.882,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.98,
              1.88
            ]
          }
        ],
        "place": "elevator_office_lobby"
      }
    },
    {
      "id": "e08",
      "start": 36.44,
      "end": 41.992,
      "caption": "恋人のシャツは\n[[ストレス低め]]",
      "narration": "すると、恋人のシャツをかいだ女性は、ストレスを感じる度合いが、低めでした。",
      "audioSec": 5.512,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.91,
              1.81
            ]
          }
        ],
        "place": "exam_desk_hall"
      }
    },
    {
      "id": "e09",
      "start": 41.992,
      "end": 46.302,
      "caption": "知らない人の\nシャツは…",
      "narration": "知らない人のシャツでは、ストレスのホルモンが、高めになっていました。",
      "audioSec": 4.27,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.84,
              1.74
            ]
          }
        ],
        "place": "rainy_bus_stop_evening"
      }
    },
    {
      "id": "e10",
      "start": 46.302,
      "end": 50.842,
      "caption": "気づけた人は\n[[さらに低め]]",
      "narration": "恋人のシャツだと、気づけた人は、そのホルモンも、低めでした。",
      "audioSec": 4.5,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.77,
              1.67
            ]
          }
        ],
        "place": "phone_call_stairwell"
      }
    },
    {
      "id": "e11",
      "start": 50.842,
      "end": 56.358,
      "caption": "理由は\n[[安心]]かも",
      "narration": "研究者は、知らない人のにおいには、人は警戒しやすいから、と考えています。",
      "audioSec": 5.476,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.7,
              1.6
            ]
          }
        ],
        "place": "winter_scarf_shop"
      }
    },
    {
      "id": "e12",
      "start": 56.358,
      "end": 62.698,
      "caption": "彼のシャツを\n[[そばに]]",
      "narration": "緊張する日の前は、彼が着たシャツを、そばに置いてみる。これは、制作側の提案です。",
      "audioSec": 6.3,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.63,
              1.53
            ]
          }
        ],
        "place": "pillow_bedroom_night"
      }
    },
    {
      "id": "e13",
      "start": 62.698,
      "end": 66.865,
      "caption": "彼には[[内緒]]？",
      "narration": "彼には、ちょっと、言いにくい、秘密かもしれませんね。",
      "audioSec": 4.127,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.56,
              1.46
            ]
          }
        ],
        "place": "clothesline_rooftop_sunset"
      }
    },
    {
      "id": "e14",
      "start": 66.865,
      "end": 72.653,
      "caption": "においを\nかいだのは[[女性]]だけ",
      "narration": "ただし、においをかいだのは、女性だけです。男性の結果は、分かっていません。",
      "audioSec": 5.747,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.49,
              1.39
            ]
          }
        ],
        "place": "presentation_podium_stage"
      }
    },
    {
      "id": "e15",
      "start": 72.653,
      "end": 78.485,
      "caption": "[[言い切れない]]",
      "narration": "ストレスの度合いは、自分で答えたものです。人や場面で、結果は変わるかもしれません。",
      "audioSec": 5.792,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.42,
              1.32
            ]
          }
        ],
        "place": "train_platform_rush"
      }
    },
    {
      "id": "e16",
      "start": 78.485,
      "end": 82.491,
      "caption": "彼のにおいで\n[[落ち着いた]]こと",
      "narration": "あなたは、彼のにおいで、ほっとしたこと、ありますか？",
      "audioSec": 3.966,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.35,
              1.25
            ]
          }
        ],
        "place": "camping_tent_night"
      }
    },
    {
      "id": "e17",
      "start": 82.491,
      "end": 84.646,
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
        "place": "morning_kitchen_toast"
      }
    },
    {
      "id": "e18",
      "start": 84.646,
      "end": 88.186,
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
        "place": "cozy_window_seat_evening"
      }
    }
  ]
};
