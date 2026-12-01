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
export type CafeDef = { pairs: CafePair[]; table?: boolean; place?: "cafe" | "street" | "dinner" | "bar" | "sunset" | "night" | "park" | "aquarium" | "rain" | "fireworks" };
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
  "title": "花火の夜、「好き」を先に言うのは？",
  "fps": 30,
  "durationSec": 58.552,
  "pairCount": 10,
  "matchStart": 0.2,
  "matchEnd": 2.6,
  "note": "心理学の実験の紹介です(個人差があります)",
  "sources": [
    "Ackerman, Griskevicius & Li (2011) Let's get serious: Communicating commitment in romantic relationships. J Pers Soc Psychol, 100(6), 1079-1094(要旨で確認)"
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
      "t": 3.879,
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
      "t": 3.913,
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
      "t": 7.959,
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
      "t": 7.993,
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
      "t": 10.655,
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
      "t": 10.689,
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
      "t": 12.306,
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
      "t": 12.34,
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
      "t": 15.836,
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
      "t": 15.87,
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
      "t": 19.135,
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
      "t": 19.169,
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
      "t": 22.68,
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
      "t": 22.714,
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
      "t": 26.635,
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
      "t": 26.669,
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
      "t": 30.08,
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
      "t": 30.114,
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
      "t": 32.677,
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
      "t": 32.711,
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
      "t": 35.241,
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
      "t": 35.275,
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
      "t": 37.254,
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
      "t": 37.288,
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
      "t": 40.832,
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
      "t": 40.866,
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
      "t": 44.502,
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
      "t": 44.536,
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
      "t": 47.992,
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
      "t": 48.026,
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
      "t": 51.49,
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
      "t": 51.524,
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
      "t": 53.706,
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
      "t": 53.74,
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
      "t": 58.518,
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
      "id": "c01",
      "start": 0.0,
      "end": 3.913,
      "caption": "花火の夜\n[[好き]]を先に言うのは？",
      "narration": "花火の夜。「好き」って、先に言うのは、どっち？",
      "audioSec": 3.833,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.4,
              2.1
            ]
          }
        ],
        "place": "fireworks"
      }
    },
    {
      "id": "c02",
      "start": 3.913,
      "end": 7.993,
      "caption": "[[好き]]って\n言いたいな…",
      "narration": "彼女は、好きって言いたい。でも、先に言うのは、ちょっと怖い。",
      "audioSec": 4.04,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.1,
              1.9
            ],
            "talk": "L"
          }
        ],
        "place": "fireworks"
      },
      "bubbles": [
        {
          "who": "L",
          "text": "好きって\n言いたいな…"
        }
      ]
    },
    {
      "id": "c03",
      "start": 7.993,
      "end": 10.689,
      "caption": "やっぱり\n[[待とうかな]]",
      "narration": "やっぱり、彼から言ってくれるのを、待とうかな。",
      "audioSec": 2.656,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.9,
              2.0
            ],
            "talk": "L"
          }
        ],
        "place": "night"
      },
      "bubbles": [
        {
          "who": "L",
          "text": "彼から\n言ってほしいな"
        }
      ]
    },
    {
      "id": "c04",
      "start": 10.689,
      "end": 12.34,
      "caption": "でも\n[[ちょっと待って]]",
      "narration": "でもね、ちょっと待ってください。",
      "audioSec": 1.611,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.0,
              1.8
            ]
          }
        ],
        "place": "bar"
      }
    },
    {
      "id": "c05",
      "start": 12.34,
      "end": 15.87,
      "caption": "先に言うのは\n[[男性が多い]]",
      "narration": "実は、先に好きって言っているのは、男性のほうが多いんです。",
      "audioSec": 3.49,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.8,
              1.6
            ]
          }
        ],
        "place": "cafe"
      },
      "stat": {
        "big": "先に言うのは",
        "lines": [
          "男性のほうが多い"
        ]
      }
    },
    {
      "id": "c06",
      "start": 15.87,
      "end": 19.169,
      "caption": "みんなの予想は\n[[女性が先]]",
      "narration": "みんなは、女性が先だと思っていたのに、意外ですよね。",
      "audioSec": 3.259,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.6,
              1.7
            ]
          }
        ],
        "place": "dinner"
      },
      "stat": {
        "big": "予想: 女性が先",
        "lines": [
          "実際: 男性が先"
        ]
      }
    },
    {
      "id": "c07",
      "start": 19.169,
      "end": 22.714,
      "caption": "恋人たちに聞いた\n[[実験]]でわかった",
      "narration": "恋人同士に聞いた、心理学の実験で、わかったことです。",
      "audioSec": 3.505,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.7,
              1.5
            ]
          }
        ],
        "place": "park"
      }
    },
    {
      "id": "c08",
      "start": 22.714,
      "end": 26.669,
      "caption": "言われて\n[[嬉しい]]のも男性",
      "narration": "しかも、好きと言われて、より嬉しいと答えたのも、男性でした。",
      "audioSec": 3.915,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.5,
              1.3
            ],
            "hearts": true
          }
        ],
        "place": "aquarium"
      },
      "stat": {
        "big": "言われて嬉しい",
        "lines": [
          "男性のほうが高かった"
        ]
      }
    },
    {
      "id": "c09",
      "start": 26.669,
      "end": 30.114,
      "caption": "だから\n[[先に言って]]OK",
      "narration": "だったら、先に言っても、彼は喜ぶ可能性が高いんです。",
      "audioSec": 3.406,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.3,
              1.4
            ],
            "hearts": true
          }
        ],
        "place": "sunset"
      }
    },
    {
      "id": "c10",
      "start": 30.114,
      "end": 32.711,
      "caption": "帰り道\n[[勇気を出して]]",
      "narration": "帰り道。彼女は、勇気を出しました。",
      "audioSec": 2.557,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.4,
              1.2
            ],
            "talk": "L"
          }
        ],
        "place": "street"
      }
    },
    {
      "id": "c11",
      "start": 32.711,
      "end": 35.275,
      "caption": "今日\n[[嬉しかった]]",
      "narration": "今日、一緒に来られて、嬉しかった。",
      "audioSec": 2.524,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.2,
              1.0
            ],
            "talk": "L"
          }
        ],
        "place": "street"
      },
      "bubbles": [
        {
          "who": "L",
          "text": "今日、一緒に来られて\n嬉しかった"
        }
      ]
    },
    {
      "id": "c12",
      "start": 35.275,
      "end": 37.288,
      "caption": "…[[好きだな]]",
      "narration": "それから、小さく。好きだな。",
      "audioSec": 1.973,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.0,
              0.9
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
          "text": "…好きだな"
        }
      ]
    },
    {
      "id": "c13",
      "start": 37.288,
      "end": 40.866,
      "caption": "彼は\n[[にっこり]]",
      "narration": "彼は、一瞬固まって、それから、にっこり笑いました。",
      "audioSec": 3.538,
      "cafe": {
        "pairs": [
          {
            "gap": [
              0.9,
              0.8
            ],
            "talk": "R",
            "hearts": true
          }
        ],
        "place": "rain"
      },
      "bubbles": [
        {
          "who": "R",
          "text": "え…\n俺も好き"
        }
      ]
    },
    {
      "id": "c14",
      "start": 40.866,
      "end": 44.536,
      "caption": "コツは\n[[軽く]]伝える",
      "narration": "コツは、重い告白にしないこと。ひと言で、十分です。",
      "audioSec": 3.63,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.0,
              1.3
            ]
          }
        ],
        "place": "park"
      }
    },
    {
      "id": "c15",
      "start": 44.536,
      "end": 48.026,
      "caption": "男の[[あるある]]",
      "narration": "男は、好きって言われると、にやけるのを隠せなかったりします。",
      "audioSec": 3.45,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.3,
              1.4
            ],
            "talk": "R",
            "hearts": true
          }
        ],
        "place": "bar"
      }
    },
    {
      "id": "c16",
      "start": 48.026,
      "end": 51.524,
      "caption": "ただし\n[[人それぞれ]]",
      "narration": "ただし、実験の傾向なので、人によって違うと言われます。",
      "audioSec": 3.458,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.4,
              1.5
            ]
          }
        ],
        "place": "night"
      }
    },
    {
      "id": "c17",
      "start": 51.524,
      "end": 53.74,
      "caption": "相手の\n[[ペース]]を大切に",
      "narration": "相手のペースを、大切にしてくださいね。",
      "audioSec": 2.176,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.5,
              1.4
            ]
          }
        ],
        "place": "dinner"
      }
    },
    {
      "id": "c18",
      "start": 53.74,
      "end": 58.552,
      "caption": "あなたは\n[[先に言う派？]]",
      "narration": "あなたは、先に言う派？ 待つ派？ コメントで教えてください。",
      "audioSec": 3.872,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.4,
              1.0
            ],
            "talk": "both",
            "hearts": true
          }
        ],
        "place": "fireworks"
      }
    }
  ]
};
