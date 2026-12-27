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
  "title": "会話が途切れて気まずいのはなぜ？短い沈黙の研究",
  "fps": 30,
  "durationSec": 73.379,
  "pairCount": 10,
  "matchStart": 0.2,
  "matchEnd": 2.6,
  "note": "心理学の研究の紹介です(個人差があります)",
  "sources": [
    "Koudenburg, Postmes & Gordijn (2011) Disrupting the flow: How brief silences in group conversations affect social needs. Journal of Experimental Social Psychology, 47, 512-515 (大学の研究ポータルの要旨・大学ニュースで確認)"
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
      "t": 4.795,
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
      "t": 4.829,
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
      "t": 7.936,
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
      "t": 7.97,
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
      "t": 13.381,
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
      "t": 13.415,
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
      "t": 18.669,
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
      "t": 18.703,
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
      "t": 23.583,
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
      "t": 23.617,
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
      "t": 26.642,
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
      "t": 26.676,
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
      "t": 31.876,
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
      "t": 31.91,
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
      "t": 36.153,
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
      "t": 36.187,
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
      "t": 41.474,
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
      "t": 41.508,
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
      "t": 45.448,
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
      "t": 45.482,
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
      "t": 50.425,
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
      "t": 50.459,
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
      "t": 53.938,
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
      "t": 53.972,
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
      "t": 56.585,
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
      "t": 56.619,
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
      "t": 58.935,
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
      "t": 58.969,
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
      "t": 62.696,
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
      "t": 62.73,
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
      "t": 67.651,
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
      "t": 67.685,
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
      "t": 69.805,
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
      "t": 69.839,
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
      "t": 73.345,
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
      "end": 4.829,
      "caption": "会話がふっと途切れて\n[[気まずい]]",
      "narration": "会話が、ふっと途切れた瞬間。なんだか、気まずくなりませんか？",
      "audioSec": 4.749,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.4,
              2.3
            ]
          }
        ],
        "place": "izakaya_counter_night"
      }
    },
    {
      "id": "e02",
      "start": 4.829,
      "end": 7.97,
      "caption": "それは[[あなたのせい]]\nじゃないかも",
      "narration": "それは、あなたのせいでは、ないかもしれません。",
      "audioSec": 3.1,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.33,
              2.23
            ]
          }
        ],
        "place": "train_platform_evening"
      }
    },
    {
      "id": "e03",
      "start": 7.97,
      "end": 13.415,
      "caption": "短い[[沈黙]]で\n気持ちが変わる？",
      "narration": "実は、会話の中の短い沈黙で、気持ちが変わる、という研究があります。",
      "audioSec": 5.405,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.26,
              2.16
            ]
          }
        ],
        "place": "reading_loft_attic"
      }
    },
    {
      "id": "e04",
      "start": 13.415,
      "end": 18.703,
      "caption": "会話の途中に\n[[一度だけ]]沈黙",
      "narration": "会話の場面で、一度だけ、短い沈黙を入れて、気持ちを聞きました。",
      "audioSec": 5.249,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.19,
              2.09
            ]
          }
        ],
        "place": "planetarium_dome_lobby"
      },
      "stat": {
        "big": "沈黙は一度だけ",
        "lines": [
          "約4秒の沈黙(実験の一つ)",
          "そのあと気持ちを聞く"
        ]
      }
    },
    {
      "id": "e05",
      "start": 18.703,
      "end": 23.617,
      "caption": "沈黙があると\n[[拒絶された]]感じ",
      "narration": "沈黙があると、不安や、拒絶された感じが、強くなりました。",
      "audioSec": 4.874,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.12,
              2.02
            ]
          }
        ],
        "place": "rooftop_beer_garden"
      }
    },
    {
      "id": "e06",
      "start": 23.617,
      "end": 26.676,
      "caption": "[[自信]]も\n下がった",
      "narration": "自分に自信が持てない感じも、強くなりました。",
      "audioSec": 3.019,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.05,
              1.95
            ]
          }
        ],
        "place": "sento_lobby_lockers"
      }
    },
    {
      "id": "e07",
      "start": 26.676,
      "end": 31.91,
      "caption": "沈黙がないと\n[[意見が合う]]感じ",
      "narration": "沈黙がない会話では、まわりと、意見が合っている感じが、強くなりました。",
      "audioSec": 5.195,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.98,
              1.88
            ]
          }
        ],
        "place": "sushi_conveyor_bar"
      }
    },
    {
      "id": "e08",
      "start": 31.91,
      "end": 36.187,
      "caption": "[[気づかなく]]ても\n同じ傾向",
      "narration": "しかも、沈黙に気づかなかった人にも、同じ傾向が出ました。",
      "audioSec": 4.236,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.91,
              1.81
            ]
          }
        ],
        "place": "mountain_hut_porch"
      }
    },
    {
      "id": "e09",
      "start": 36.187,
      "end": 41.508,
      "caption": "気まずさは\n[[流れが止まる]]から？",
      "narration": "気まずさは、沈黙そのものより、流れが止まることから、来るのかもしれません。",
      "audioSec": 5.281,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.84,
              1.74
            ]
          }
        ],
        "place": "ropeway_gondola_station"
      }
    },
    {
      "id": "e10",
      "start": 41.508,
      "end": 45.482,
      "caption": "沈黙が来たら\n[[ひと呼吸]]",
      "narration": "ひとつの提案として、沈黙が来たら、ひと呼吸おいてみる。",
      "audioSec": 3.934,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.77,
              1.67
            ]
          }
        ],
        "place": "bowling_alley_lanes"
      }
    },
    {
      "id": "e11",
      "start": 45.482,
      "end": 50.459,
      "caption": "[[聞き返し]]を\nひとこと足す",
      "narration": "そして、それでどうなったの、と、聞き返しをひとこと、足してみる。",
      "audioSec": 4.937,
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
        "place": "lotus_pond_boardwalk"
      }
    },
    {
      "id": "e12",
      "start": 50.459,
      "end": 53.972,
      "caption": "沈黙が[[悪い]]\nという意味ではない",
      "narration": "ただし、沈黙が悪い、という意味ではありません。",
      "audioSec": 3.474,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.63,
              1.53
            ]
          }
        ],
        "place": "karaoke_corridor"
      }
    },
    {
      "id": "e13",
      "start": 53.972,
      "end": 56.619,
      "caption": "[[実験の中]]の\n会話の結果",
      "narration": "これは、実験の中の会話の結果です。",
      "audioSec": 2.607,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.56,
              1.46
            ]
          }
        ],
        "place": "bakery_morning_counter"
      }
    },
    {
      "id": "e14",
      "start": 56.619,
      "end": 58.969,
      "caption": "[[恋人]]どうしの\n結果ではない",
      "narration": "恋人どうしの結果では、ありません。",
      "audioSec": 2.309,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.49,
              1.39
            ]
          }
        ],
        "place": "lighthouse_cliff_path"
      }
    },
    {
      "id": "e15",
      "start": 58.969,
      "end": 62.73,
      "caption": "一部は[[想像]]した\n場面での結果",
      "narration": "しかも、一部は、想像してもらった場面での結果です。",
      "audioSec": 3.721,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.42,
              1.32
            ]
          }
        ],
        "place": "ice_rink_side"
      }
    },
    {
      "id": "e16",
      "start": 62.73,
      "end": 67.685,
      "caption": "沈黙は[[平気]]？\n[[気になる]]？",
      "narration": "あなたは、沈黙が平気な人ですか？ それとも、気になる人ですか？",
      "audioSec": 4.915,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.35,
              1.25
            ]
          }
        ],
        "place": "shrine_festival_alley"
      }
    },
    {
      "id": "e17",
      "start": 67.685,
      "end": 69.839,
      "caption": "[[コメント]]で教えてね",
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
        "place": "snowy_station_square"
      }
    },
    {
      "id": "e18",
      "start": 69.839,
      "end": 73.379,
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
        "place": "sunrise_beach_pier"
      }
    }
  ]
};
