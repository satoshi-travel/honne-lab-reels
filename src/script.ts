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
  "title": "嫌われたかも…と思った帰り道",
  "fps": 30,
  "durationSec": 67.625,
  "pairCount": 10,
  "matchStart": 0.2,
  "matchEnd": 2.6,
  "note": "心理学の実験の紹介です(個人差があります)",
  "sources": [
    "Boothby, Cooney, Sandstrom & Clark (2018) The Liking Gap in Conversations: Do People Like Us More Than We Think? Psychological Science, 29(11), 1742-1756 (要旨・解説記事で確認)"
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
      "t": 5.334,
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
      "t": 5.368,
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
      "t": 9.309,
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
      "t": 9.343,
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
      "t": 12.979,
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
      "t": 13.013,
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
      "t": 16.913,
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
      "t": 16.947,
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
      "t": 19.822,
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
      "t": 19.856,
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
      "t": 23.83,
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
      "t": 23.864,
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
      "t": 27.386,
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
      "t": 27.42,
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
      "t": 30.05,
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
      "t": 30.084,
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
      "t": 34.506,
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
      "t": 34.54,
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
      "t": 38.783,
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
      "t": 38.817,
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
      "t": 41.612,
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
      "t": 41.646,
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
      "t": 45.765,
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
      "t": 45.799,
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
      "t": 50.039,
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
      "t": 50.073,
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
      "t": 53.102,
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
      "t": 53.136,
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
      "t": 56.679,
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
      "t": 56.713,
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
      "t": 60.692,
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
      "t": 60.726,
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
      "t": 64.873,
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
      "t": 64.907,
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
      "t": 67.591,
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
      "id": "l01",
      "start": 0.0,
      "end": 5.368,
      "caption": "初対面の帰り道\n[[嫌われたかも]]…",
      "narration": "初めて会った人と話した帰り道、嫌われたかもって、反省会をしたこと、ありませんか？",
      "audioSec": 5.288,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.4,
              2.1
            ]
          }
        ],
        "place": "footbridge_night"
      }
    },
    {
      "id": "l02",
      "start": 5.368,
      "end": 9.343,
      "caption": "でも相手は\n[[思うより好意的]]",
      "narration": "でも実は、相手は、あなたが思うより、あなたを好きかもしれません。",
      "audioSec": 3.935,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.1,
              1.9
            ],
            "hearts": true
          }
        ],
        "place": "taxi_stand"
      }
    },
    {
      "id": "l03",
      "start": 9.343,
      "end": 13.013,
      "caption": "知らない二人に\n[[会話]]してもらった",
      "narration": "知らない者どうしに、ただ、おしゃべりをしてもらった実験があります。",
      "audioSec": 3.63,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.0,
              2.0
            ],
            "talk": "both"
          }
        ],
        "place": "trattoria"
      }
    },
    {
      "id": "l04",
      "start": 13.013,
      "end": 16.947,
      "caption": "話したあとに\n[[2つ]]答えた",
      "narration": "話したあと、二つのことを答えました。相手を、どれくらい好きか。",
      "audioSec": 3.893,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.0,
              1.9
            ]
          }
        ],
        "place": "lounge"
      }
    },
    {
      "id": "l05",
      "start": 16.947,
      "end": 19.856,
      "caption": "相手に\n[[どれくらい好かれた]]？",
      "narration": "もう一つは、相手に、どれくらい好かれたと思うか。",
      "audioSec": 2.869,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.9,
              1.7
            ]
          }
        ],
        "place": "arcade"
      }
    },
    {
      "id": "l06",
      "start": 19.856,
      "end": 23.864,
      "caption": "自分が好かれた度合いを\n[[低く]]見積もった",
      "narration": "すると、ほとんどの人が、好かれた度合いを、低く見積もっていました。",
      "audioSec": 3.968,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.7,
              1.5
            ]
          }
        ],
        "place": "bowling"
      },
      "stat": {
        "big": "好かれ度の予想",
        "lines": [
          "実際より低かった"
        ]
      }
    },
    {
      "id": "l07",
      "start": 23.864,
      "end": 27.42,
      "caption": "相手は\n[[もっと楽しんでいた]]",
      "narration": "本当は、相手のほうが、ずっと、楽しんでいたんです。",
      "audioSec": 3.516,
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
        "place": "pier"
      }
    },
    {
      "id": "l08",
      "start": 27.42,
      "end": 30.084,
      "caption": "会話の[[長さ]]を\n変えても同じ",
      "narration": "会話の長さを変えても、同じような結果でした。",
      "audioSec": 2.624,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.8,
              1.6
            ]
          }
        ],
        "place": "karaoke_hall"
      }
    },
    {
      "id": "l09",
      "start": 30.084,
      "end": 34.54,
      "caption": "同じ寮の人たちでも\n[[数か月]]続いた",
      "narration": "同じ寮で暮らし始めた人たちでも、このズレは、数か月、続いていました。",
      "audioSec": 4.416,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.6,
              1.4
            ]
          }
        ],
        "place": "share_kitchen"
      },
      "stat": {
        "big": "このズレは",
        "lines": [
          "数か月続いた"
        ]
      }
    },
    {
      "id": "l10",
      "start": 34.54,
      "end": 38.817,
      "caption": "[[失敗]]ばかり\n思い出す",
      "narration": "自分の言い間違いばかり思い出して、相手の笑顔には、気づきにくいと言われます。",
      "audioSec": 4.237,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.4,
              1.2
            ]
          }
        ],
        "place": "ferris_wheel"
      }
    },
    {
      "id": "l11",
      "start": 38.817,
      "end": 41.646,
      "caption": "反省会は\n[[ほどほど]]に",
      "narration": "だから、帰り道の反省会は、ほどほどに。",
      "audioSec": 2.789,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.5,
              1.6
            ]
          }
        ],
        "place": "laundromat"
      }
    },
    {
      "id": "l12",
      "start": 41.646,
      "end": 45.799,
      "caption": "その日のうちに\n[[ひとこと]]送る",
      "narration": "今日はありがとう、楽しかったです。その一言だけ、送ってみましょう。",
      "audioSec": 4.113,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.5,
              1.3
            ],
            "talk": "R"
          }
        ],
        "place": "bedroom_night"
      },
      "bubbles": [
        {
          "who": "R",
          "text": "今日はありがとう！"
        }
      ]
    },
    {
      "id": "l13",
      "start": 45.799,
      "end": 50.073,
      "caption": "相手も\n[[同じ]]かも",
      "narration": "きっと相手も、嫌われたかなって、同じように、思っているかもしれません。",
      "audioSec": 4.234,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.3,
              1.1
            ],
            "talk": "L",
            "hearts": true
          }
        ],
        "place": "balcony_morning"
      }
    },
    {
      "id": "l14",
      "start": 50.073,
      "end": 53.136,
      "caption": "男の[[あるある]]",
      "narration": "男は、楽しかったって、言わないまま終わりがちです。",
      "audioSec": 3.023,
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
        "place": "office_pantry"
      }
    },
    {
      "id": "l15",
      "start": 53.136,
      "end": 56.713,
      "caption": "ただし\n[[初対面の会話]]の実験",
      "narration": "ただし、これは、初めて会う人との、会話の実験です。",
      "audioSec": 3.537,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.5,
              1.6
            ]
          }
        ],
        "place": "museum_hall"
      }
    },
    {
      "id": "l16",
      "start": 56.713,
      "end": 60.726,
      "caption": "好意の中身は\n[[人それぞれ]]",
      "narration": "ここでの好意は、会話の相手としての好意で、恋愛とは限りません。",
      "audioSec": 3.972,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.6,
              1.5
            ]
          }
        ],
        "place": "mall_atrium"
      }
    },
    {
      "id": "l17",
      "start": 60.726,
      "end": 64.907,
      "caption": "あなたは\n[[反省会派]]？",
      "narration": "あなたは、帰り道に反省会しちゃう派？ それとも、すぐ寝る派？",
      "audioSec": 4.141,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.5,
              1.3
            ]
          }
        ],
        "place": "hill_dusk"
      }
    },
    {
      "id": "l18",
      "start": 64.907,
      "end": 67.625,
      "caption": "[[コメント]]で\n教えてね",
      "narration": "コメントで、教えてくださいね。",
      "audioSec": 1.778,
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
        "place": "tram_stop"
      }
    }
  ]
};
