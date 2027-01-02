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
  "title": "気になる人に深い話をしたら引かれる?初対面でも深い話のほうが楽しい研究",
  "fps": 30,
  "durationSec": 97.151,
  "pairCount": 10,
  "matchStart": 0.2,
  "matchEnd": 2.6,
  "note": "心理学の研究の紹介です(個人差があります)",
  "sources": [
    "Kardas, Kumar & Epley (2021/2022) Overly shallow? Miscalibrated expectations create a barrier to deeper conversation. JPSP (APAプレスリリースと報道記事で確認、論文本文は未確認)"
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
      "t": 6.997,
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
      "t": 7.031,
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
      "t": 11.043,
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
      "t": 11.077,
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
      "t": 16.679,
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
      "t": 16.713,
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
      "t": 20.562,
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
      "t": 20.596,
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
      "t": 24.513,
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
      "t": 24.547,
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
      "t": 29.0,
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
      "t": 29.034,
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
      "t": 33.701,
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
      "t": 33.735,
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
      "t": 40.851,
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
      "t": 40.885,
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
      "t": 47.175,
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
      "t": 47.209,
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
      "t": 51.933,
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
      "t": 51.967,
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
      "t": 58.054,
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
      "t": 58.088,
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
      "t": 63.823,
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
      "t": 63.857,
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
      "t": 71.436,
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
      "t": 71.47,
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
      "t": 75.037,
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
      "t": 75.071,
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
      "t": 84.595,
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
      "t": 84.629,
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
      "t": 91.423,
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
      "t": 91.457,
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
      "t": 93.577,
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
      "t": 93.611,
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
      "t": 97.117,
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
      "end": 7.031,
      "caption": "気になる人と\n[[天気の話]]ばかり",
      "narration": "気になる人との、初めてのごはん。天気の話ばかりで、盛り上がらない。そんな夜、ありませんか？",
      "audioSec": 6.951,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.4,
              2.3
            ]
          }
        ],
        "place": "bistro_window_table"
      }
    },
    {
      "id": "e02",
      "start": 7.031,
      "end": 11.077,
      "caption": "深い話は\n[[引かれそう]]",
      "narration": "もっと深い話を聞きたいけれど、引かれそうで、踏み込めない。",
      "audioSec": 4.007,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.33,
              2.23
            ]
          }
        ],
        "place": "rainy_eaves_entrance"
      }
    },
    {
      "id": "e03",
      "start": 11.077,
      "end": 16.713,
      "caption": "実は\n[[深い話のほうが]]",
      "narration": "実は、深い話のほうが、思ったより、うまくいく、という研究があります。",
      "audioSec": 5.596,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.26,
              2.16
            ]
          }
        ],
        "place": "card_deck_cafe_table"
      }
    },
    {
      "id": "e04",
      "start": 16.713,
      "end": 20.596,
      "caption": "[[12の実験]]\n1800人以上",
      "narration": "調べたのは、十二の実験、千八百人以上です。",
      "audioSec": 3.843,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.19,
              2.09
            ]
          }
        ],
        "place": "paired_desks_classroom"
      },
      "stat": {
        "big": "1800人以上",
        "lines": [
          "12の実験",
          "初対面どうしが中心"
        ]
      }
    },
    {
      "id": "e05",
      "start": 20.596,
      "end": 24.547,
      "caption": "初対面の二人が\n[[ペアで話す]]",
      "narration": "多くの実験では、初めて会う二人が、ペアで話しました。",
      "audioSec": 3.911,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.12,
              2.02
            ]
          }
        ],
        "place": "reception_clipboard_desk"
      }
    },
    {
      "id": "e06",
      "start": 24.547,
      "end": 29.034,
      "caption": "浅い質問は\n[[今日の天気]]",
      "narration": "浅い質問は、たとえば、今日の天気について、どう思うか。",
      "audioSec": 4.447,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.05,
              1.95
            ]
          }
        ],
        "place": "weather_tv_lounge"
      }
    },
    {
      "id": "e07",
      "start": 29.034,
      "end": 33.735,
      "caption": "深い質問は\n[[人前で泣いた時]]",
      "narration": "深い質問は、たとえば、人の前で泣いた時のことを、話してみて。",
      "audioSec": 4.661,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.98,
              1.88
            ]
          }
        ],
        "place": "soft_tissue_lounge"
      }
    },
    {
      "id": "e08",
      "start": 33.735,
      "end": 40.885,
      "caption": "話す前に\n[[予想]]を答える",
      "narration": "話す前に、気まずさや、つながりを、予想してもらい、話したあとで、実際を答えてもらいました。",
      "audioSec": 7.11,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.91,
              1.81
            ]
          }
        ],
        "place": "partition_booths_hall"
      }
    },
    {
      "id": "e09",
      "start": 40.885,
      "end": 47.209,
      "caption": "深い話でも\n[[予想より良い]]",
      "narration": "すると、深い話でも、予想より気まずくなく、予想より、つながりを感じていました。",
      "audioSec": 6.284,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.84,
              1.74
            ]
          }
        ],
        "place": "garden_gazebo_afternoon"
      }
    },
    {
      "id": "e10",
      "start": 47.209,
      "end": 51.967,
      "caption": "その差は\n[[深い話のほうが大きい]]",
      "narration": "その差は、浅い話より、深い話のほうが、大きかったそうです。",
      "audioSec": 4.718,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.77,
              1.67
            ]
          }
        ],
        "place": "seesaw_playground_dusk"
      }
    },
    {
      "id": "e11",
      "start": 51.967,
      "end": 58.088,
      "caption": "相手の興味を\n[[低く見積もった]]",
      "narration": "そして、相手が自分の話を、聞きたいと思う気持ちを、人は、低く見積もっていました。",
      "audioSec": 6.082,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.7,
              1.6
            ]
          }
        ],
        "place": "carousel_plaza_night"
      }
    },
    {
      "id": "e12",
      "start": 58.088,
      "end": 63.857,
      "caption": "体験後は\n[[深い話を選ぶ人]]が多い",
      "narration": "両方を体験したあとは、深い話のほうがよかった、と答えた人が、多かったそうです。",
      "audioSec": 5.729,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.63,
              1.53
            ]
          }
        ],
        "place": "two_doors_corridor"
      }
    },
    {
      "id": "e13",
      "start": 63.857,
      "end": 71.47,
      "caption": "最近\n[[嬉しかったこと]]は？",
      "narration": "たとえば、最近、ちょっと嬉しかったこと、何？と聞いてみる。これは、制作側の提案です。",
      "audioSec": 7.573,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.56,
              1.46
            ]
          }
        ],
        "place": "lantern_bridge_night"
      }
    },
    {
      "id": "e14",
      "start": 71.47,
      "end": 75.071,
      "caption": "彼も\n[[聞いてほしい]]かも",
      "narration": "彼も、聞いてほしい話が、あるのかもしれませんね。",
      "audioSec": 3.56,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.49,
              1.39
            ]
          }
        ],
        "place": "tram_stop_evening"
      }
    },
    {
      "id": "e15",
      "start": 75.071,
      "end": 84.629,
      "caption": "恋愛の結果とは\n[[限らない]]",
      "narration": "ただし、質問を、研究者が決めた実験もあり、恋愛の場面の結果とは、限りません。人や場面で、結果は変わるかもしれません。",
      "audioSec": 9.519,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.42,
              1.32
            ]
          }
        ],
        "place": "archive_shelves_window"
      }
    },
    {
      "id": "e16",
      "start": 84.629,
      "end": 91.457,
      "caption": "あなたは\n[[深い話できる派]]？",
      "narration": "あなたは、初対面で、深い話、できる派？それとも、浅い話から、派？",
      "audioSec": 6.788,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.35,
              1.25
            ]
          }
        ],
        "place": "rooftop_garden_sunset"
      }
    },
    {
      "id": "e17",
      "start": 91.457,
      "end": 93.611,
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
        "place": "hill_bench_starry"
      }
    },
    {
      "id": "e18",
      "start": 93.611,
      "end": 97.151,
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
        "place": "light_tunnel_walk_night"
      }
    }
  ]
};
