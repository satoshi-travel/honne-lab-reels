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
  "title": "「好き」を先に言うのは男？女？",
  "fps": 30,
  "durationSec": 63.403,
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
      "t": 4.118,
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
      "t": 4.152,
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
      "t": 6.434,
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
      "t": 6.468,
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
      "t": 9.243,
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
      "t": 9.277,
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
      "t": 11.31,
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
      "t": 11.344,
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
      "t": 16.107,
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
      "t": 16.141,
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
      "t": 19.475,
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
      "t": 19.509,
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
      "t": 22.821,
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
      "t": 22.855,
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
      "t": 26.776,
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
      "t": 26.81,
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
      "t": 30.842,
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
      "t": 30.876,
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
      "t": 34.921,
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
      "t": 34.955,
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
      "t": 39.108,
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
      "t": 39.142,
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
      "t": 41.356,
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
      "t": 41.39,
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
      "t": 42.996,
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
      "t": 43.03,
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
      "t": 45.275,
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
      "t": 45.309,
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
      "t": 49.31,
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
      "t": 49.344,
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
      "t": 52.486,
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
      "t": 52.52,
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
      "t": 55.985,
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
      "t": 56.019,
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
      "t": 58.088,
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
      "t": 58.122,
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
      "t": 63.369,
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
      "id": "b01",
      "start": 0.0,
      "end": 4.152,
      "caption": "[[好き]]を先に言うのは\n男？女？",
      "narration": "「好き」って、先に言うのは、男の人？ 女の人？",
      "audioSec": 4.072,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.4,
              2.2
            ]
          }
        ],
        "place": "fireworks"
      }
    },
    {
      "id": "b02",
      "start": 4.152,
      "end": 6.468,
      "caption": "答えは\n[[男性のほう]]",
      "narration": "実は、答えは、男性のほうです。",
      "audioSec": 2.276,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.2,
              1.9
            ]
          }
        ],
        "place": "fireworks"
      },
      "stat": {
        "big": "男性が先",
        "lines": [
          "実験の結果"
        ]
      }
    },
    {
      "id": "b03",
      "start": 6.468,
      "end": 9.277,
      "caption": "実は\n[[先に言いがち]]",
      "narration": "男って、意外と、先に言っちゃいがちなんです。",
      "audioSec": 2.769,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.9,
              1.8
            ],
            "hearts": true
          }
        ],
        "place": "sunset"
      }
    },
    {
      "id": "b04",
      "start": 9.277,
      "end": 11.344,
      "caption": "実験では",
      "narration": "恋愛の実験で、調べられました。",
      "audioSec": 2.027,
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
        "place": "cafe"
      }
    },
    {
      "id": "b05",
      "start": 11.344,
      "end": 16.141,
      "caption": "[[6つの研究]]で\n確かめた",
      "narration": "六つの研究で、今の恋人や、昔の恋人との関係を振り返ってもらったんです。",
      "audioSec": 4.757,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.8,
              1.6
            ]
          }
        ],
        "place": "dinner"
      }
    },
    {
      "id": "b06",
      "start": 16.141,
      "end": 19.509,
      "caption": "多くの人は\n[[女性が先]]と思う",
      "narration": "すると、多くの人は、女性が先に言うと思っていました。",
      "audioSec": 3.328,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.6,
              1.7
            ]
          }
        ],
        "place": "park"
      },
      "stat": {
        "big": "女性が先？",
        "lines": [
          "多くの人の予想"
        ]
      }
    },
    {
      "id": "b07",
      "start": 19.509,
      "end": 22.855,
      "caption": "でも実際は\n[[男性が先]]",
      "narration": "でも、実際に先に言っていたのは、男性のほうでした。",
      "audioSec": 3.307,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.7,
              1.4
            ],
            "hearts": true
          }
        ],
        "place": "fireworks"
      }
    },
    {
      "id": "b08",
      "start": 22.855,
      "end": 26.81,
      "caption": "さらに\n[[男性のほうが嬉しい]]",
      "narration": "さらに、言われたときに、より嬉しいと答えたのも、男性でした。",
      "audioSec": 3.915,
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
        "place": "night"
      },
      "stat": {
        "big": "言われて嬉しい",
        "lines": [
          "男性のほうが高かった"
        ]
      }
    },
    {
      "id": "b09",
      "start": 26.81,
      "end": 30.876,
      "caption": "男は\n[[言われると嬉しい]]",
      "narration": "つまり、男の人は、好きと言われると、思った以上に嬉しいんです。",
      "audioSec": 4.026,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.2,
              1.3
            ]
          }
        ],
        "place": "bar"
      }
    },
    {
      "id": "b10",
      "start": 30.876,
      "end": 34.955,
      "caption": "理由は\n[[気持ちを伝えるコスト]]",
      "narration": "理由は、気持ちを伝える得と損を考える理論で、説明されています。",
      "audioSec": 4.039,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.3,
              1.5
            ]
          }
        ],
        "place": "aquarium"
      }
    },
    {
      "id": "b11",
      "start": 34.955,
      "end": 39.142,
      "caption": "「好き」の意味は\n[[言う人と時期]]で変わる",
      "narration": "しかも、好きの伝わり方は、言う人や、タイミングで変わると言われます。",
      "audioSec": 4.147,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.5,
              1.5
            ]
          }
        ],
        "place": "street"
      }
    },
    {
      "id": "b12",
      "start": 39.142,
      "end": 41.39,
      "caption": "使える一言は\n[[これ]]",
      "narration": "じゃあ、使える一言は、これです。",
      "audioSec": 2.208,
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
        "place": "cafe"
      }
    },
    {
      "id": "b13",
      "start": 41.39,
      "end": 43.03,
      "caption": "[[一緒にいると\n楽しいな]]",
      "narration": "一緒にいると、楽しいな。",
      "audioSec": 1.6,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.4,
              1.0
            ],
            "talk": "L",
            "hearts": true
          }
        ],
        "place": "sunset"
      },
      "bubbles": [
        {
          "who": "L",
          "text": "一緒にいると、\n楽しいな"
        }
      ]
    },
    {
      "id": "b14",
      "start": 43.03,
      "end": 45.309,
      "caption": "[[今日 会えて\n嬉しかった]]",
      "narration": "今日、会えて、嬉しかった。",
      "audioSec": 2.238,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.2,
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
          "text": "今日、会えて\n嬉しかった"
        }
      ]
    },
    {
      "id": "b15",
      "start": 45.309,
      "end": 49.344,
      "caption": "重い告白じゃなくて\n[[軽く]]でOK",
      "narration": "いきなり重い告白じゃなくて、軽い好意の一言からで、大丈夫です。",
      "audioSec": 3.995,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.4,
              1.5
            ]
          }
        ],
        "place": "park"
      }
    },
    {
      "id": "b16",
      "start": 49.344,
      "end": 52.52,
      "caption": "男の[[あるある]]",
      "narration": "男は、言いたいのに、先に言えない人もいますけどね。",
      "audioSec": 3.137,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.5,
              1.5
            ],
            "talk": "R"
          }
        ],
        "place": "bar"
      }
    },
    {
      "id": "b17",
      "start": 52.52,
      "end": 56.019,
      "caption": "ただし\n[[個人差]]あり",
      "narration": "ただし、実験の傾向なので、人によって違うと言われます。",
      "audioSec": 3.458,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.5,
              1.6
            ]
          }
        ],
        "place": "night"
      }
    },
    {
      "id": "b18",
      "start": 56.019,
      "end": 58.122,
      "caption": "相手のペースを\n[[大切に]]",
      "narration": "相手のペースを、大切にしてください。",
      "audioSec": 2.063,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.6,
              1.4
            ]
          }
        ],
        "place": "dinner"
      }
    },
    {
      "id": "b19",
      "start": 58.122,
      "end": 63.403,
      "caption": "あなたは\n[[先に言う派？]]",
      "narration": "あなたは、先に言う派ですか？ 待つ派ですか？ コメントで教えてください。",
      "audioSec": 4.342,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.4,
              1.1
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
