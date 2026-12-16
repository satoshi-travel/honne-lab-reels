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
  "title": "一緒に笑うと、どうなる？",
  "fps": 30,
  "durationSec": 72.91,
  "pairCount": 10,
  "matchStart": 0.2,
  "matchEnd": 2.6,
  "note": "心理学の研究の紹介です(個人差があります)",
  "sources": [
    "Kurtz & Algoe (2015) Putting laughter in context: Shared laughter as behavioral indicator of relationship well-being. Personal Relationships, 22(4), 573-590 (PMC本文で確認)"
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
      "t": 4.358,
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
      "t": 4.392,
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
      "t": 10.221,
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
      "t": 10.255,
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
      "t": 13.49,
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
      "t": 13.524,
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
      "t": 17.96,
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
      "t": 17.994,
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
      "t": 19.738,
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
      "t": 19.772,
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
      "t": 21.453,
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
      "t": 21.487,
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
      "t": 24.486,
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
      "t": 24.52,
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
      "t": 29.023,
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
      "t": 29.057,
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
      "t": 32.796,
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
      "t": 32.83,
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
      "t": 37.469,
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
      "t": 37.503,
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
      "t": 43.685,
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
      "t": 43.719,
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
      "t": 48.378,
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
      "t": 48.412,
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
      "t": 51.234,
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
      "t": 51.268,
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
      "t": 56.238,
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
      "t": 56.272,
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
      "t": 61.222,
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
      "t": 61.256,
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
      "t": 65.647,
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
      "t": 65.681,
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
      "t": 69.822,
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
      "t": 69.856,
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
      "t": 72.876,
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
      "end": 4.392,
      "caption": "二人で[[一緒に笑う]]\nって、大事？",
      "narration": "二人で、一緒に笑う時間って、関係に大事だと思いますか？",
      "audioSec": 4.312,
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
        "place": "comedy_theater_seats"
      }
    },
    {
      "id": "e02",
      "start": 4.392,
      "end": 10.255,
      "caption": "[[同時に笑う]]ほど\n親密？",
      "narration": "実は、二人が同時に笑うほど、親密さを強く感じやすい、という研究があります。",
      "audioSec": 5.822,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.33,
              2.23
            ]
          }
        ],
        "place": "blanket_fort_room"
      }
    },
    {
      "id": "e03",
      "start": 10.255,
      "end": 13.524,
      "caption": "対象は[[71組]]の\nカップル",
      "narration": "調べたのは、七十一組の、カップルです。",
      "audioSec": 3.229,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.26,
              2.16
            ]
          }
        ],
        "place": "takoyaki_stand"
      },
      "stat": {
        "big": "71組",
        "lines": [
          "男女のカップル(20〜30代が中心)"
        ]
      }
    },
    {
      "id": "e04",
      "start": 13.524,
      "end": 17.994,
      "caption": "出会いの話を\n[[約4分]]",
      "narration": "二人に、出会った頃の話を、四分ほど、してもらいました。",
      "audioSec": 4.431,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.19,
              2.09
            ]
          }
        ],
        "place": "gelato_shop"
      }
    },
    {
      "id": "e05",
      "start": 17.994,
      "end": 19.772,
      "caption": "その様子を\n[[録画]]",
      "narration": "その様子を、録画して、",
      "audioSec": 1.738,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.12,
              2.02
            ]
          }
        ],
        "place": "photo_booth_row"
      }
    },
    {
      "id": "e06",
      "start": 19.772,
      "end": 21.487,
      "caption": "二人が[[同時]]に\n笑った場面と",
      "narration": "二人が同時に笑った場面と、",
      "audioSec": 1.675,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.05,
              1.95
            ]
          }
        ],
        "place": "mini_golf_course"
      }
    },
    {
      "id": "e07",
      "start": 21.487,
      "end": 24.52,
      "caption": "[[片方だけ]]が\n笑った場面を",
      "narration": "片方だけが笑った場面を、分けて数えました。",
      "audioSec": 2.993,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.98,
              1.88
            ]
          }
        ],
        "place": "busker_corner"
      }
    },
    {
      "id": "e08",
      "start": 24.52,
      "end": 29.057,
      "caption": "同時に笑う組ほど\n[[親密さが高め]]",
      "narration": "結果、同時に笑う場面が多い組ほど、親密さが高めでした。",
      "audioSec": 4.498,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.91,
              1.81
            ]
          }
        ],
        "place": "kotatsu_room"
      }
    },
    {
      "id": "e09",
      "start": 29.057,
      "end": 32.83,
      "caption": "[[支えてもらえる]]\n感覚も高め",
      "narration": "パートナーに、支えてもらえている感覚も、高めでした。",
      "audioSec": 3.732,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.84,
              1.74
            ]
          }
        ],
        "place": "udon_shop"
      }
    },
    {
      "id": "e10",
      "start": 32.83,
      "end": 37.503,
      "caption": "片方だけの笑いが多いと\n[[親密さ低め]]",
      "narration": "逆に、片方だけが笑う場面が多い組は、親密さが低めでした。",
      "audioSec": 4.633,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.77,
              1.67
            ]
          }
        ],
        "place": "capsule_toy_row"
      }
    },
    {
      "id": "e11",
      "start": 37.503,
      "end": 43.719,
      "caption": "[[男性]]では\n満足度とも関連",
      "narration": "男性では、一緒に笑うほど、関係の満足度や、続けたい気持ちも、高めでした。",
      "audioSec": 6.176,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.7,
              1.6
            ],
            "talk": "L"
          }
        ],
        "place": "trampoline_park"
      }
    },
    {
      "id": "e12",
      "start": 43.719,
      "end": 48.412,
      "caption": "出会った頃の話を\n[[振り返る]]",
      "narration": "ひとつの提案として、二人が出会った頃の話を、振り返ってみましょう。",
      "audioSec": 4.653,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.63,
              1.53
            ]
          }
        ],
        "place": "ropeway_cabin"
      }
    },
    {
      "id": "e13",
      "start": 48.412,
      "end": 51.268,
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
        "place": "stargazing_hill"
      }
    },
    {
      "id": "e14",
      "start": 51.268,
      "end": 56.272,
      "caption": "原因までは\n[[分からない]]",
      "narration": "笑うから良くなるのか、仲が良いから笑うのか、までは、分かっていません。",
      "audioSec": 4.964,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.49,
              1.39
            ]
          }
        ],
        "place": "breakfast_nook"
      }
    },
    {
      "id": "e15",
      "start": 56.272,
      "end": 61.256,
      "caption": "話題は\n[[楽しい話]]だけ",
      "narration": "話題は、楽しい出会いの話だけで、ケンカの場面は、調べていません。",
      "audioSec": 4.944,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.42,
              1.32
            ]
          }
        ],
        "place": "carousel_plaza"
      }
    },
    {
      "id": "e16",
      "start": 61.256,
      "end": 65.681,
      "caption": "対象は\n[[20〜30代]]が中心",
      "narration": "対象は、二十代から三十代が中心の、男女のカップルです。",
      "audioSec": 4.385,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.35,
              1.25
            ]
          }
        ],
        "place": "river_cruise"
      }
    },
    {
      "id": "e17",
      "start": 65.681,
      "end": 69.856,
      "caption": "最近\n[[一緒に笑った話]]は？",
      "narration": "あなたが二人で、最近いちばん笑った話は、何ですか？",
      "audioSec": 4.135,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.28,
              1.18
            ]
          }
        ],
        "place": "apartment_stairs_night"
      }
    },
    {
      "id": "e18",
      "start": 69.856,
      "end": 72.91,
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
        "place": "drive_in_lot"
      }
    }
  ]
};
