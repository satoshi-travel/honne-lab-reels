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
  "title": "好きな人の仕草を真似すると？",
  "fps": 30,
  "durationSec": 75.401,
  "pairCount": 10,
  "matchStart": 0.2,
  "matchEnd": 2.6,
  "note": "心理学の研究の紹介です(個人差があります)",
  "sources": [
    "Chartrand & Bargh (1999) The chameleon effect: The perception-behavior link and social interaction. Journal of Personality and Social Psychology, 76(6) (実験2の本文で確認)"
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
      "t": 4.863,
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
      "t": 4.897,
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
      "t": 10.883,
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
      "t": 10.917,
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
      "t": 13.371,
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
      "t": 13.405,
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
      "t": 18.272,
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
      "t": 18.306,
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
      "t": 25.504,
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
      "t": 25.538,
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
      "t": 29.91,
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
      "t": 29.944,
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
      "t": 32.984,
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
      "t": 33.018,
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
      "t": 37.742,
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
      "t": 37.776,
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
      "t": 41.693,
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
      "t": 41.727,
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
      "t": 44.897,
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
      "t": 44.931,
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
      "t": 51.125,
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
      "t": 51.159,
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
      "t": 53.981,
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
      "t": 54.015,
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
      "t": 57.819,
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
      "t": 57.853,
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
      "t": 60.51,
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
      "t": 60.544,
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
      "t": 63.92,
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
      "t": 63.954,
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
      "t": 67.626,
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
      "t": 67.66,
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
      "t": 72.312,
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
      "t": 72.346,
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
      "t": 75.367,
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
      "end": 4.897,
      "caption": "好きな人の仕草を\n[[真似する]]と好かれる？",
      "narration": "好きな人の仕草を、さりげなく真似すると、好かれやすくなると思いますか？",
      "audioSec": 4.817,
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
        "place": "bookstore_cafe_corner"
      }
    },
    {
      "id": "e02",
      "start": 4.897,
      "end": 10.917,
      "caption": "合わせてもらうと\n[[感じよく]]思った",
      "narration": "実は、仕草を合わせてもらった人のほうが、相手を感じよく思った、という研究があります。",
      "audioSec": 5.98,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.33,
              2.23
            ]
          }
        ],
        "place": "beer_garden_terrace"
      }
    },
    {
      "id": "e03",
      "start": 10.917,
      "end": 13.405,
      "caption": "[[学生72人]]の実験",
      "narration": "調べたのは、学生七十二人です。",
      "audioSec": 2.448,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.26,
              2.16
            ]
          }
        ],
        "place": "library_reading_room"
      },
      "stat": {
        "big": "72人",
        "lines": [
          "学生"
        ]
      }
    },
    {
      "id": "e04",
      "start": 13.405,
      "end": 18.306,
      "caption": "初対面の相手と\n[[15分]]、写真の説明",
      "narration": "初対面の相手と、十五分、写真を見て、説明し合いました。",
      "audioSec": 4.861,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.19,
              2.09
            ]
          }
        ],
        "place": "photo_task_lab_room"
      }
    },
    {
      "id": "e05",
      "start": 18.306,
      "end": 25.538,
      "caption": "相手役は\n[[姿勢やしぐさ]]を合わせた",
      "narration": "相手役は、半分の人には、姿勢やしぐさを、合わせました。残りの人には、合わせませんでした。",
      "audioSec": 7.192,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.12,
              2.02
            ]
          }
        ],
        "place": "clay_workshop_table"
      }
    },
    {
      "id": "e06",
      "start": 25.538,
      "end": 29.944,
      "caption": "終わったあと\n[[9段階]]で採点",
      "narration": "終わったあと、相手の感じのよさを、九段階で答えてもらいました。",
      "audioSec": 4.366,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.05,
              1.95
            ]
          }
        ],
        "place": "museum_gallery_bench"
      }
    },
    {
      "id": "e07",
      "start": 29.944,
      "end": 33.018,
      "caption": "合わせた人のほうが\n[[点数が高め]]",
      "narration": "合わせてもらった人のほうが、点数が高めでした。",
      "audioSec": 3.034,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.98,
              1.88
            ]
          }
        ],
        "place": "ice_cream_shop_summer"
      },
      "stat": {
        "big": "6.6と5.9",
        "lines": [
          "感じのよさ(9点満点)"
        ]
      }
    },
    {
      "id": "e08",
      "start": 33.018,
      "end": 37.776,
      "caption": "[[話しやすさ]]も\n高め",
      "narration": "やりとりの、スムーズさも、合わせてもらった人のほうが、高めでした。",
      "audioSec": 4.718,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.91,
              1.81
            ]
          }
        ],
        "place": "ramen_counter_night"
      },
      "stat": {
        "big": "6.8と6.0",
        "lines": [
          "スムーズさ(9点満点)"
        ]
      }
    },
    {
      "id": "e09",
      "start": 37.776,
      "end": 41.727,
      "caption": "合わせられたと\n[[気づいた人]]はほぼゼロ",
      "narration": "しかも、合わせられたことに気づいた人は、ほぼいませんでした。",
      "audioSec": 3.91,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.84,
              1.74
            ]
          }
        ],
        "place": "kaiten_sushi_counter"
      }
    },
    {
      "id": "e10",
      "start": 41.727,
      "end": 44.931,
      "caption": "でも[[好かれる]]とは\n言い切れない",
      "narration": "ただ、真似をすれば好かれる、とは言い切れません。",
      "audioSec": 3.165,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.77,
              1.67
            ]
          }
        ],
        "place": "flower_shop_front"
      }
    },
    {
      "id": "e11",
      "start": 44.931,
      "end": 51.159,
      "caption": "さりげなく\n[[合わせて]]みる",
      "narration": "ひとつの提案として、相手がうなずいたら、自分もうなずく。さりげなく、合わせてみましょう。",
      "audioSec": 6.188,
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
        "place": "izakaya_tatami_booth"
      }
    },
    {
      "id": "e12",
      "start": 51.159,
      "end": 54.015,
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
        "place": "station_platform_evening"
      }
    },
    {
      "id": "e13",
      "start": 54.015,
      "end": 57.853,
      "caption": "[[初対面の学生]]の結果\n恋人どうしではない",
      "narration": "初対面の学生どうしの結果で、恋人どうしではありません。",
      "audioSec": 3.798,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.56,
              1.46
            ]
          }
        ],
        "place": "picnic_riverbank_blanket"
      }
    },
    {
      "id": "e14",
      "start": 57.853,
      "end": 60.544,
      "caption": "[[72人]]だけの\n小さな研究",
      "narration": "七十二人だけの、小さな研究です。",
      "audioSec": 2.652,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.49,
              1.39
            ]
          }
        ],
        "place": "arcade_game_center"
      }
    },
    {
      "id": "e15",
      "start": 60.544,
      "end": 63.954,
      "caption": "[[わざとらしい]]真似は\nわからない",
      "narration": "わざとらしい真似が、好かれるかは、わかっていません。",
      "audioSec": 3.369,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.42,
              1.32
            ]
          }
        ],
        "place": "karaoke_box_room"
      }
    },
    {
      "id": "e16",
      "start": 63.954,
      "end": 67.66,
      "caption": "測ったのは\n[[感じのよさ]]",
      "narration": "測ったのは、感じのよさで、恋の気持ちではありません。",
      "audioSec": 3.667,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.35,
              1.25
            ]
          }
        ],
        "place": "footbath_hot_spring_town"
      }
    },
    {
      "id": "e17",
      "start": 67.66,
      "end": 72.346,
      "caption": "つい[[真似]]して\nしまうこと、ある？",
      "narration": "あなたは、好きな人の仕草を、つい真似してしまうこと、ありますか？",
      "audioSec": 4.646,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.28,
              1.18
            ]
          }
        ],
        "place": "lantern_festival_street"
      }
    },
    {
      "id": "e18",
      "start": 72.346,
      "end": 75.401,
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
        "place": "bakery_street_morning"
      }
    }
  ]
};
