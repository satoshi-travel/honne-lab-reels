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
  "title": "目が合うと、好きになる？",
  "fps": 30,
  "durationSec": 52.33,
  "pairCount": 10,
  "matchStart": 0.2,
  "matchEnd": 2.6,
  "note": "心理学の実験の紹介です(個人差があります)",
  "sources": [
    "Kellerman, Lewis & Laird (1989) Looking and loving: The effects of mutual gaze on feelings of romantic love. Journal of Research in Personality, 23(2), 145-161 (要旨で確認)"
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
      "t": 3.722,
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
      "t": 3.756,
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
      "t": 7.09,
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
      "t": 7.124,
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
      "t": 10.407,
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
      "t": 10.441,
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
      "t": 13.031,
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
      "t": 13.065,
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
      "t": 15.502,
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
      "t": 15.536,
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
      "t": 18.251,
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
      "t": 18.285,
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
      "t": 21.342,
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
      "t": 21.376,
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
      "t": 25.19,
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
      "t": 25.224,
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
      "t": 28.003,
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
      "t": 28.037,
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
      "t": 30.906,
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
      "t": 30.94,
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
      "t": 33.158,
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
      "t": 33.192,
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
      "t": 36.748,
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
      "t": 36.782,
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
      "t": 39.918,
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
      "t": 39.952,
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
      "t": 42.572,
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
      "t": 42.606,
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
      "t": 45.867,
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
      "t": 45.901,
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
      "t": 47.558,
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
      "t": 47.592,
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
      "t": 49.7,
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
      "t": 49.734,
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
      "t": 52.296,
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
      "id": "g01",
      "start": 0.0,
      "end": 3.756,
      "caption": "彼と[[目が合って]]\n[[ドキッ]]とした？",
      "narration": "彼と、ふいに目が合って、ドキッとしたこと、ありませんか？",
      "audioSec": 3.676,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.4,
              2.1
            ]
          }
        ],
        "place": "station_gate"
      }
    },
    {
      "id": "g02",
      "start": 3.756,
      "end": 7.124,
      "caption": "見つめ合うと\n[[好き]]になりやすい",
      "narration": "実は、見つめ合うと、相手を好きになりやすいと言われます。",
      "audioSec": 3.328,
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
        "place": "train_inside"
      }
    },
    {
      "id": "g03",
      "start": 7.124,
      "end": 10.441,
      "caption": "知らない二人に\n[[見つめ合って]]もらった",
      "narration": "知らない男女に、ただ、見つめ合ってもらった実験があります。",
      "audioSec": 3.277,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.0,
              2.0
            ]
          }
        ],
        "place": "bookstore"
      }
    },
    {
      "id": "g04",
      "start": 10.441,
      "end": 13.065,
      "caption": "時間は\n[[2分間]]",
      "narration": "時間は、二分間。ただ見つめ合うだけです。",
      "audioSec": 2.585,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.0,
              1.9
            ]
          }
        ],
        "place": "shotengai"
      },
      "stat": {
        "big": "見つめ合う時間",
        "lines": [
          "2分間"
        ]
      }
    },
    {
      "id": "g05",
      "start": 13.065,
      "end": 15.536,
      "caption": "[[目を見て]]\n相手も[[見返した]]組",
      "narration": "目を見て、相手も、見返してくれた組。",
      "audioSec": 2.431,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.9,
              1.7
            ]
          }
        ],
        "place": "bakery"
      }
    },
    {
      "id": "g06",
      "start": 15.536,
      "end": 18.285,
      "caption": "いちばん\n[[好意が高く]]なった",
      "narration": "その組が、いちばん、好意が高くなりました。",
      "audioSec": 2.709,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.7,
              1.5
            ],
            "hearts": true
          }
        ],
        "place": "flower_shop"
      }
    },
    {
      "id": "g07",
      "start": 18.285,
      "end": 21.376,
      "caption": "[[手]]を見た組は\n上がらなかった",
      "narration": "相手の手を見ていた組は、そこまで、上がりませんでした。",
      "audioSec": 3.051,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.7,
              1.8
            ]
          }
        ],
        "place": "cinema_lobby"
      },
      "stat": {
        "big": "目を見つめ合った組が",
        "lines": [
          "いちばん好意が高かった"
        ]
      }
    },
    {
      "id": "g08",
      "start": 21.376,
      "end": 25.224,
      "caption": "見つめ合った人は\n[[好きの気持ち]]が上がった",
      "narration": "もう一つの実験でも、見つめ合った人は、好きの気持ちが上がりました。",
      "audioSec": 3.808,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.8,
              1.6
            ]
          }
        ],
        "place": "crosswalk"
      }
    },
    {
      "id": "g09",
      "start": 25.224,
      "end": 28.037,
      "caption": "話すときは\n[[ちゃんと目を見る]]",
      "narration": "だから、話すときは、ちゃんと、目を見る。",
      "audioSec": 2.773,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.6,
              1.4
            ],
            "talk": "both"
          }
        ],
        "place": "ginkgo_path"
      },
      "bubbles": [
        {
          "who": "L",
          "text": "それでね…"
        }
      ]
    },
    {
      "id": "g10",
      "start": 28.037,
      "end": 30.94,
      "caption": "目が合ったら\n[[そらさない]]",
      "narration": "目が合っても、ぱっとそらさないで、ひと呼吸だけ。",
      "audioSec": 2.863,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.4,
              1.2
            ],
            "hearts": true
          }
        ],
        "place": "riverside"
      }
    },
    {
      "id": "g11",
      "start": 30.94,
      "end": 33.192,
      "caption": "男の[[あるある]]",
      "narration": "男は、照れて、目をそらしがちです。",
      "audioSec": 2.212,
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
        "place": "shrine"
      }
    },
    {
      "id": "g12",
      "start": 33.192,
      "end": 36.782,
      "caption": "目が合ったら\n[[にこっ]]と笑う",
      "narration": "目が合ったら、にこっと笑う。それだけで、いい雰囲気かも。",
      "audioSec": 3.551,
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
        "place": "yatai"
      }
    },
    {
      "id": "g13",
      "start": 36.782,
      "end": 39.952,
      "caption": "ただし\n[[全員]]ではない",
      "narration": "ただし、この結果は、全員に出たわけではありません。",
      "audioSec": 3.13,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.5,
              1.6
            ]
          }
        ],
        "place": "konbini"
      }
    },
    {
      "id": "g14",
      "start": 39.952,
      "end": 42.606,
      "caption": "[[知らない人どうし]]の\n短い実験",
      "narration": "知らない人どうしの、短い実験での話です。",
      "audioSec": 2.614,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.6,
              1.6
            ]
          }
        ],
        "place": "rooftop"
      }
    },
    {
      "id": "g15",
      "start": 42.606,
      "end": 45.901,
      "caption": "見つめすぎは\n[[NG]]",
      "narration": "見つめすぎると、緊張する人もいます。相手のペースで。",
      "audioSec": 3.255,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.6,
              1.7
            ]
          }
        ],
        "place": "planetarium"
      }
    },
    {
      "id": "g16",
      "start": 45.901,
      "end": 47.592,
      "caption": "あなたは\n[[目を見て]]話す派？",
      "narration": "あなたは、目を見て話す派？",
      "audioSec": 1.651,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.5,
              1.3
            ],
            "talk": "L"
          }
        ],
        "place": "illumination"
      }
    },
    {
      "id": "g17",
      "start": 47.592,
      "end": 49.734,
      "caption": "それとも\n[[そらしちゃう]]派？",
      "narration": "それとも、照れて、そらしちゃう派？",
      "audioSec": 2.103,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.3,
              1.2
            ],
            "talk": "R"
          }
        ],
        "place": "bus_stop"
      }
    },
    {
      "id": "g18",
      "start": 49.734,
      "end": 52.33,
      "caption": "[[コメント]]で\n教えてください",
      "narration": "コメントで、教えてください。",
      "audioSec": 1.655,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.2,
              1.0
            ],
            "talk": "both",
            "hearts": true
          }
        ],
        "place": "apartment_gate"
      }
    }
  ]
};
