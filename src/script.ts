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
export type CafeDef = { pairs: CafePair[]; table?: boolean; place?: "cafe" | "street" | "dinner" | "bar" | "sunset" | "night" | "park" | "aquarium" | "rain" };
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
  "title": "初対面で好かれる人がしていること(聞き返し)",
  "fps": 30,
  "durationSec": 46.079,
  "pairCount": 10,
  "matchStart": 0.2,
  "matchEnd": 2.6,
  "note": "心理学の実験の紹介です(個人差があります)",
  "sources": [
    "Huang, Yeomans, Brooks, Minson & Gino (2017) It doesn't hurt to ask: Question-asking increases liking. J Pers Soc Psychol(要旨で確認)"
  ],
  "cameraKeys": [
    {
      "t": 0.0,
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
      "t": 3.41,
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
      "t": 3.444,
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
      "t": 6.165,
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
      "t": 6.199,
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
      "t": 9.427,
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
      "t": 9.461,
      "pos": [
        0,
        6.8,
        10.5
      ],
      "look": [
        0,
        0.9,
        0
      ],
      "fov": 48
    },
    {
      "t": 12.208,
      "pos": [
        0,
        5.6,
        9.0
      ],
      "look": [
        0,
        0.9,
        0
      ],
      "fov": 46
    },
    {
      "t": 12.242,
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
      "t": 14.858,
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
      "t": 14.892,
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
      "t": 18.949,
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
      "t": 18.983,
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
      "t": 22.28,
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
      "t": 22.314,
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
      "t": 25.822,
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
      "t": 25.856,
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
      "t": 27.623,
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
      "t": 27.657,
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
      "t": 29.759,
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
      "t": 29.793,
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
      "t": 31.999,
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
      "t": 32.033,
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
      "t": 34.1,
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
      "t": 34.134,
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
      "t": 38.04,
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
      "t": 38.074,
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
      "t": 41.378,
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
      "t": 41.412,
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
      "t": 46.045,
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
      "id": "a01",
      "start": 0.0,
      "end": 3.444,
      "caption": "初対面で\n[[なぜか好かれる人]]\nは何してる？",
      "narration": "初対面で、なぜか好かれる人は、何をしているんでしょう？",
      "audioSec": 3.364,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.4,
              2.3
            ]
          }
        ],
        "place": "park"
      }
    },
    {
      "id": "a02",
      "start": 3.444,
      "end": 6.199,
      "caption": "答えは\n[[質問を返す]]",
      "narration": "答えは、相手に、質問を返していることです。",
      "audioSec": 2.715,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.3,
              2.0
            ],
            "talk": "R"
          }
        ],
        "place": "cafe"
      },
      "bubbles": [
        {
          "who": "R",
          "text": "最近、\n旅行に行ってね"
        }
      ]
    },
    {
      "id": "a03",
      "start": 6.199,
      "end": 9.461,
      "caption": "特に[[聞き返し]]\nが効く",
      "narration": "特に効くのは、相手の答えに、さらに聞き返すことです。",
      "audioSec": 3.222,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.0,
              1.8
            ],
            "talk": "L"
          }
        ],
        "place": "cafe"
      },
      "bubbles": [
        {
          "who": "L",
          "text": "どこに行ったの？"
        }
      ]
    },
    {
      "id": "a04",
      "start": 9.461,
      "end": 12.242,
      "caption": "実験では",
      "narration": "会話の実験と、スピードデートで調べられました。",
      "audioSec": 2.741,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.8,
              1.8
            ],
            "talk": "both"
          }
        ],
        "place": "dinner"
      }
    },
    {
      "id": "a05",
      "start": 12.242,
      "end": 14.892,
      "caption": "質問が多い人ほど\n[[好かれた]]",
      "narration": "質問が多い人ほど、相手から好かれていました。",
      "audioSec": 2.61,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.8,
              1.5
            ],
            "hearts": true
          }
        ],
        "place": "dinner"
      }
    },
    {
      "id": "a06",
      "start": 14.892,
      "end": 18.983,
      "caption": "聞き返しが多いと\n[[2回目のデート]]へ",
      "narration": "しかも、聞き返しが多い人ほど、二回目のデートにつながりやすかったんです。",
      "audioSec": 4.051,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.5,
              1.4
            ],
            "hearts": true
          }
        ],
        "place": "night"
      },
      "stat": {
        "big": "聞き返し↑",
        "lines": [
          "2回目のデートに つながりやすい"
        ]
      }
    },
    {
      "id": "a07",
      "start": 18.983,
      "end": 22.314,
      "caption": "理由は\n[[聞いてもらえてる感]]",
      "narration": "理由は、ちゃんと聞いてもらえている、と感じるからと言われます。",
      "audioSec": 3.291,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.4,
              1.3
            ],
            "talk": "R"
          }
        ],
        "place": "park"
      }
    },
    {
      "id": "a08",
      "start": 22.314,
      "end": 25.856,
      "caption": "しかも\n[[知らない人が多い]]",
      "narration": "ただ、質問が好かれると思っている人は、意外と少ないそうです。",
      "audioSec": 3.502,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.3,
              1.8
            ]
          }
        ],
        "place": "street"
      }
    },
    {
      "id": "a09",
      "start": 25.856,
      "end": 27.657,
      "caption": "使える聞き返しは\n[[3つ]]",
      "narration": "使える聞き返しは、三つです。",
      "audioSec": 1.761,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.8,
              1.6
            ]
          }
        ],
        "place": "aquarium"
      },
      "stat": {
        "big": "3つ",
        "lines": [
          "相手の答えに、ひと言足す"
        ]
      }
    },
    {
      "id": "a10",
      "start": 27.657,
      "end": 29.793,
      "caption": "[[1]] それで\nどうなったの？",
      "narration": "一つ目、それで、どうなったの？",
      "audioSec": 2.096,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.6,
              1.5
            ],
            "talk": "L"
          }
        ],
        "place": "aquarium"
      },
      "bubbles": [
        {
          "who": "L",
          "text": "それで、\nどうなったの？"
        }
      ]
    },
    {
      "id": "a11",
      "start": 29.793,
      "end": 32.033,
      "caption": "[[2]] どうして\nそう思ったの？",
      "narration": "二つ目、どうして、そう思ったの？",
      "audioSec": 2.199,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.5,
              1.4
            ],
            "talk": "L"
          }
        ],
        "place": "rain"
      },
      "bubbles": [
        {
          "who": "L",
          "text": "どうして\nそう思ったの？"
        }
      ]
    },
    {
      "id": "a12",
      "start": 32.033,
      "end": 34.134,
      "caption": "[[3]] それ\n楽しかった？",
      "narration": "三つ目、それ、楽しかった？",
      "audioSec": 2.062,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.4,
              1.3
            ],
            "talk": "L",
            "hearts": true
          }
        ],
        "place": "rain"
      },
      "bubbles": [
        {
          "who": "L",
          "text": "それ、\n楽しかった？"
        }
      ]
    },
    {
      "id": "a13",
      "start": 34.134,
      "end": 38.074,
      "caption": "男は聞き返されると\n[[意外と嬉しい]]",
      "narration": "男って、自分の話を聞き返されると、意外と嬉しくなりがちです。",
      "audioSec": 3.9,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.3,
              1.2
            ],
            "hearts": true
          }
        ],
        "place": "sunset"
      }
    },
    {
      "id": "a14",
      "start": 38.074,
      "end": 41.412,
      "caption": "[[質問攻め]]には\nしないで",
      "narration": "ただし、質問攻めにはせず、相手の答えに合わせましょう。",
      "audioSec": 3.298,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.2,
              1.6
            ]
          }
        ],
        "place": "bar"
      }
    },
    {
      "id": "a15",
      "start": 41.412,
      "end": 46.079,
      "caption": "あなたの\n[[聞き返し]]は？",
      "narration": "あなたなら、どんな聞き返しをしますか？ コメントで教えてください。",
      "audioSec": 3.727,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.6,
              1.2
            ],
            "talk": "both",
            "hearts": true
          }
        ],
        "place": "night"
      }
    }
  ]
};
