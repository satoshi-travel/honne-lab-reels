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
export type CafeDef = { pairs: CafePair[]; table?: boolean; place?: "cafe" | "street" | "dinner" | "bar" | "sunset" | "night" | "park" | "aquarium" | "rain" | "fireworks" | "coaster" | "bridge" };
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
  "title": "ジェットコースターの後、彼が急にかっこよく見える理由",
  "fps": 30,
  "durationSec": 64.158,
  "pairCount": 10,
  "matchStart": 0.2,
  "matchEnd": 2.6,
  "note": "心理学の実験の紹介です(個人差があります)",
  "sources": [
    "Dutton & Aron (1974) Some evidence for heightened sexual attraction under conditions of high anxiety. J Pers Soc Psychol, 30(4), 510-517(要旨で確認)"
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
      "t": 4.411,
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
      "t": 4.445,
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
      "t": 7.395,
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
      "t": 7.429,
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
      "t": 9.437,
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
      "t": 9.471,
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
      "t": 12.021,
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
      "t": 12.055,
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
      "t": 14.606,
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
      "t": 14.64,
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
      "t": 16.828,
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
      "t": 16.862,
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
      "t": 20.947,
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
      "t": 20.981,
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
      "t": 24.514,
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
      "t": 24.548,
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
      "t": 29.194,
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
      "t": 29.228,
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
      "t": 33.923,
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
      "t": 33.957,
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
      "t": 37.611,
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
      "t": 37.645,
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
      "t": 41.06,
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
      "t": 41.094,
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
      "t": 44.155,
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
      "t": 44.189,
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
      "t": 47.278,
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
      "t": 47.312,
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
      "t": 51.332,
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
      "t": 51.366,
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
      "t": 54.034,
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
      "t": 54.068,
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
      "t": 57.02,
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
      "t": 57.054,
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
      "t": 59.586,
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
      "t": 59.62,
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
      "t": 64.124,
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
      "id": "d01",
      "start": 0.0,
      "end": 4.445,
      "caption": "ジェットコースターの後\n[[彼が急にかっこいい]]",
      "narration": "ジェットコースターの後。彼が、急にかっこよく見えたこと、ありませんか？",
      "audioSec": 4.365,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.4,
              2.2
            ]
          }
        ],
        "place": "coaster"
      }
    },
    {
      "id": "d02",
      "start": 4.445,
      "end": 7.429,
      "caption": "二人で\n[[キャー！]]",
      "narration": "さっきまで、二人で、思いっきり叫んでいました。",
      "audioSec": 2.944,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.2,
              2.0
            ],
            "talk": "both"
          }
        ],
        "place": "coaster"
      },
      "bubbles": [
        {
          "who": "L",
          "text": "きゃー！"
        }
      ]
    },
    {
      "id": "d03",
      "start": 7.429,
      "end": 9.471,
      "caption": "降りても\n[[ドキドキ]]",
      "narration": "降りても、まだ胸がドキドキしています。",
      "audioSec": 2.002,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.0,
              1.9
            ],
            "hearts": true
          }
        ],
        "place": "sunset"
      }
    },
    {
      "id": "d04",
      "start": 9.471,
      "end": 12.055,
      "caption": "彼、今日\n[[かっこいい？]]",
      "narration": "あれ？今日の彼、いつもよりかっこいい？",
      "audioSec": 2.544,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.9,
              1.8
            ],
            "talk": "L"
          }
        ],
        "place": "sunset"
      },
      "bubbles": [
        {
          "who": "L",
          "text": "今日の彼、\nなんか違う…"
        }
      ]
    },
    {
      "id": "d05",
      "start": 12.055,
      "end": 14.64,
      "caption": "これって\n[[恋…？]]",
      "narration": "これって、恋なのかな？ そう思ったとき。",
      "audioSec": 2.545,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.8,
              1.7
            ],
            "talk": "L",
            "hearts": true
          }
        ],
        "place": "night"
      },
      "bubbles": [
        {
          "who": "L",
          "text": "これって\n恋…？"
        }
      ]
    },
    {
      "id": "d06",
      "start": 14.64,
      "end": 16.862,
      "caption": "実は\n[[勘違い]]かも",
      "narration": "実は、ドキドキの勘違いかもしれません。",
      "audioSec": 2.182,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.7,
              1.6
            ]
          }
        ],
        "place": "night"
      }
    },
    {
      "id": "d07",
      "start": 16.862,
      "end": 20.981,
      "caption": "[[ドキドキ]]を\n恋と取り違える",
      "narration": "人は、ドキドキすると、その理由を、恋だと思いやすいと言われます。",
      "audioSec": 4.079,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.6,
              1.7
            ]
          }
        ],
        "place": "bridge"
      }
    },
    {
      "id": "d08",
      "start": 20.981,
      "end": 24.548,
      "caption": "有名な実験\n[[揺れる橋]]",
      "narration": "有名な実験があります。舞台は、高くて、揺れる橋。",
      "audioSec": 3.528,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.7,
              1.8
            ]
          }
        ],
        "place": "bridge"
      }
    },
    {
      "id": "d09",
      "start": 24.548,
      "end": 29.228,
      "caption": "揺れる橋 と\n[[安定した橋]]",
      "narration": "女性に声をかけられた男性を、揺れる橋と、安定した橋で、比べました。",
      "audioSec": 4.64,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.8,
              1.9
            ]
          }
        ],
        "place": "bridge"
      },
      "stat": {
        "big": "橋の上で比べた",
        "lines": [
          "揺れる橋 と 安定した橋"
        ]
      }
    },
    {
      "id": "d10",
      "start": 29.228,
      "end": 33.957,
      "caption": "揺れる橋の男性は\n[[連絡しがち]]",
      "narration": "すると、揺れる橋の男性のほうが、あとで彼女に連絡しようとする人が多かったんです。",
      "audioSec": 4.689,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.9,
              2.0
            ]
          }
        ],
        "place": "bridge"
      },
      "stat": {
        "big": "揺れる橋のほうが",
        "lines": [
          "あとで連絡しようとした"
        ]
      }
    },
    {
      "id": "d11",
      "start": 33.957,
      "end": 37.645,
      "caption": "安定した橋は\n[[少なめ]]",
      "narration": "低くて安定した橋では、連絡しようとする人は、少なめでした。",
      "audioSec": 3.648,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.0,
              1.6
            ]
          }
        ],
        "place": "park"
      }
    },
    {
      "id": "d12",
      "start": 37.645,
      "end": 41.094,
      "caption": "怖いドキドキを\n[[恋と勘違い]]？",
      "narration": "怖いドキドキを、恋のドキドキだと、思ったのかもしれません。",
      "audioSec": 3.409,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.6,
              1.5
            ],
            "hearts": true
          }
        ],
        "place": "park"
      }
    },
    {
      "id": "d13",
      "start": 41.094,
      "end": 44.189,
      "caption": "使えるのは\n[[初デート]]",
      "narration": "だから、初デートは、ちょっとドキドキする場所がおすすめ。",
      "audioSec": 3.055,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.5,
              1.4
            ],
            "talk": "both"
          }
        ],
        "place": "street"
      }
    },
    {
      "id": "d14",
      "start": 44.189,
      "end": 47.312,
      "caption": "遊園地・[[花火]]\n高い[[夜景]]",
      "narration": "遊園地や、花火大会、高いところの夜景とか。",
      "audioSec": 3.083,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.4,
              1.3
            ],
            "hearts": true
          }
        ],
        "place": "fireworks"
      }
    },
    {
      "id": "d15",
      "start": 47.312,
      "end": 51.366,
      "caption": "彼が\n[[手を差し出す]]",
      "narration": "絶叫のあとに、彼が、大丈夫？って、手を差し出す。",
      "audioSec": 4.015,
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
        "place": "coaster"
      },
      "bubbles": [
        {
          "who": "R",
          "text": "大丈夫？\n手、つなぐ？"
        }
      ]
    },
    {
      "id": "d16",
      "start": 51.366,
      "end": 54.068,
      "caption": "男の[[あるある]]",
      "narration": "男は、怖くても、平気なふりをしがちです。",
      "audioSec": 2.662,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.4,
              1.5
            ],
            "talk": "R"
          }
        ],
        "place": "cafe"
      }
    },
    {
      "id": "d17",
      "start": 54.068,
      "end": 57.054,
      "caption": "ただし\n[[人それぞれ]]",
      "narration": "ただし、同じ結果にならなかった実験もあると言われます。",
      "audioSec": 2.946,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.5,
              1.5
            ]
          }
        ],
        "place": "dinner"
      }
    },
    {
      "id": "d18",
      "start": 57.054,
      "end": 59.62,
      "caption": "[[無理は]]\nさせない",
      "narration": "怖がりな相手には、無理をさせないでくださいね。",
      "audioSec": 2.526,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.5,
              1.2
            ]
          }
        ],
        "place": "bar"
      }
    },
    {
      "id": "d19",
      "start": 59.62,
      "end": 64.158,
      "caption": "あなたの\n[[ドキドキデート]]は？",
      "narration": "あなたが、一番ドキドキしたデートは？ コメントで教えてください。",
      "audioSec": 3.598,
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
        "place": "sunset"
      }
    }
  ]
};
