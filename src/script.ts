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
  "title": "好きな人の「いいことあった！」、どう返す？",
  "fps": 30,
  "durationSec": 92.887,
  "pairCount": 10,
  "matchStart": 0.2,
  "matchEnd": 2.6,
  "note": "心理学の実験の紹介です(個人差があります)",
  "sources": [
    "Gable, Reis, Impett & Asher (2004) What do you do when things go right? The intrapersonal and interpersonal benefits of sharing positive events. Journal of Personality and Social Psychology, 87(2), 228-245 (要旨・本文で確認)"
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
      "t": 5.956,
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
      "t": 5.99,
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
      "t": 11.897,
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
      "t": 11.931,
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
      "t": 16.605,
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
      "t": 16.639,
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
      "t": 21.837,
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
      "t": 21.871,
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
      "t": 26.387,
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
      "t": 26.421,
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
      "t": 28.828,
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
      "t": 28.862,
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
      "t": 35.486,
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
      "t": 35.52,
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
      "t": 39.276,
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
      "t": 39.31,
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
      "t": 43.492,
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
      "t": 43.526,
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
      "t": 46.74,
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
      "t": 46.774,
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
      "t": 53.699,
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
      "t": 53.733,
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
      "t": 60.237,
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
      "t": 60.271,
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
      "t": 65.781,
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
      "t": 65.815,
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
      "t": 69.259,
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
      "t": 69.293,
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
      "t": 74.822,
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
      "t": 74.856,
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
      "t": 80.246,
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
      "t": 80.28,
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
      "t": 85.861,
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
      "t": 85.895,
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
      "t": 92.853,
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
      "end": 5.99,
      "caption": "好きな人から\n[[いいことあった！]]",
      "narration": "仕事帰りの夕方、好きな人から、いいことあったんだ！と、報告が来ました。",
      "audioSec": 5.91,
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
        "place": "footbridge_dusk"
      }
    },
    {
      "id": "e02",
      "start": 5.99,
      "end": 11.931,
      "caption": "あなたの返事は？\n[[「へえ、よかったね」]]",
      "narration": "あなたは、なんて返しますか？ へえ、よかったね、で終わらせていませんか？",
      "audioSec": 5.901,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.33,
              2.23
            ]
          }
        ],
        "place": "laundromat"
      }
    },
    {
      "id": "e03",
      "start": 11.931,
      "end": 16.639,
      "caption": "仲が深まる返事は\n[[ひとつ]]だけ",
      "narration": "実は、仲が深まる返事は、ひとつだけ、という研究があります。",
      "audioSec": 4.668,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.26,
              2.16
            ]
          }
        ],
        "place": "engawa"
      }
    },
    {
      "id": "e04",
      "start": 16.639,
      "end": 21.871,
      "caption": "[[カップル]]を\n調べた研究",
      "narration": "交際中のカップル59組と、夫婦89組を、調べた研究です。",
      "audioSec": 5.193,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.19,
              2.09
            ]
          }
        ],
        "place": "library_room"
      },
      "stat": {
        "big": "59組 + 89組",
        "lines": [
          "交際中のカップルと夫婦"
        ]
      }
    },
    {
      "id": "e05",
      "start": 21.871,
      "end": 26.421,
      "caption": "いいことを話した時\n[[どう返してくれる？]]",
      "narration": "いいことを話したとき、相手がどう返してくれるか、答えてもらいました。",
      "audioSec": 4.51,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.12,
              2.02
            ]
          }
        ],
        "place": "ice_rink"
      }
    },
    {
      "id": "e06",
      "start": 26.421,
      "end": 28.862,
      "caption": "返事は[[4タイプ]]",
      "narration": "返事は、大きく4タイプに分かれます。",
      "audioSec": 2.401,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.05,
              1.95
            ]
          }
        ],
        "place": "tram_stop"
      },
      "stat": {
        "big": "4タイプ",
        "lines": [
          "明るい / 静か / 水を差す / 無視"
        ]
      }
    },
    {
      "id": "e07",
      "start": 28.862,
      "end": 35.52,
      "caption": "① [[明るく質問]]\n「すごい！どうだった？」",
      "narration": "ひとつ目は、明るく、質問する人。すごい！ どうだったの？ と、聞いてくれます。",
      "audioSec": 6.618,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.98,
              1.88
            ],
            "talk": "both",
            "hearts": true
          }
        ],
        "place": "picnic_hill"
      }
    },
    {
      "id": "e08",
      "start": 35.52,
      "end": 39.31,
      "caption": "② [[静かに]]\n「そっか」",
      "narration": "ふたつ目は、静かに、そっか、と言うだけの人。",
      "audioSec": 3.75,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.91,
              1.81
            ],
            "talk": "R"
          }
        ],
        "place": "snow_night"
      }
    },
    {
      "id": "e09",
      "start": 39.31,
      "end": 43.526,
      "caption": "③ [[水を差す]]\n「でも大変じゃない？」",
      "narration": "3つ目は、でも大変じゃない？ と、水を差す人。",
      "audioSec": 4.176,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.84,
              1.74
            ],
            "talk": "R"
          }
        ],
        "place": "foggy_pier"
      }
    },
    {
      "id": "e10",
      "start": 43.526,
      "end": 46.774,
      "caption": "④ [[無視]]\nスマホを見たまま",
      "narration": "4つ目は、スマホを見たまま、聞き流す人です。",
      "audioSec": 3.208,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.77,
              1.67
            ],
            "talk": "R"
          }
        ],
        "place": "arcade"
      }
    },
    {
      "id": "e11",
      "start": 46.774,
      "end": 53.733,
      "caption": "仲が良いのは\n[[①だけ]]",
      "narration": "すると、親密さや信頼、満足度が高かったのは、1つ目の、明るく質問する人だけでした。",
      "audioSec": 6.919,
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
        "place": "greenhouse"
      }
    },
    {
      "id": "e12",
      "start": 53.733,
      "end": 60.271,
      "caption": "話した日は\n[[気分も上がる]]",
      "narration": "別の調査では、いいことを誰かに話した日は、その日の気分も、満足感も、高めでした。",
      "audioSec": 6.498,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.63,
              1.53
            ]
          }
        ],
        "place": "balcony_morning"
      }
    },
    {
      "id": "e13",
      "start": 60.271,
      "end": 65.815,
      "caption": "[[「えっ、すごい！]]\n[[どんな感じだった？」]]",
      "narration": "だから、えっ、すごい！ どんな感じだった？ と、返してみましょう。",
      "audioSec": 5.504,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.56,
              1.46
            ],
            "talk": "both",
            "hearts": true
          }
        ],
        "place": "izakaya"
      }
    },
    {
      "id": "e14",
      "start": 65.815,
      "end": 69.293,
      "caption": "ポイントは\n[[笑顔]]と[[質問]]",
      "narration": "ポイントは、うれしそうな顔と、ひとつの質問です。",
      "audioSec": 3.438,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.49,
              1.39
            ]
          }
        ],
        "place": "bowling_alley"
      }
    },
    {
      "id": "e15",
      "start": 69.293,
      "end": 74.856,
      "caption": "男の[[あるある]]",
      "narration": "男は、すごいなと思っても、よかったじゃん、のひとことで、終わらせがちです。",
      "audioSec": 5.523,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.42,
              1.32
            ],
            "talk": "L"
          }
        ],
        "place": "barber_shop"
      }
    },
    {
      "id": "e16",
      "start": 74.856,
      "end": 80.28,
      "caption": "ただし\n[[相手の返事の感じ方]]",
      "narration": "ただし、これは、相手の返事を、どう感じたか、答えてもらった調査です。",
      "audioSec": 5.384,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.35,
              1.25
            ]
          }
        ],
        "place": "museum_hall"
      }
    },
    {
      "id": "e17",
      "start": 80.28,
      "end": 85.895,
      "caption": "原因は\n[[断定できません]]",
      "narration": "仲がいいから、明るく返せる、という逆の見方もあり、原因は断定できません。",
      "audioSec": 5.575,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.28,
              1.18
            ]
          }
        ],
        "place": "lighthouse_cliff"
      }
    },
    {
      "id": "e18",
      "start": 85.895,
      "end": 92.887,
      "caption": "あなたなら\n[[なんて返す？]]",
      "narration": "あなたは、うれしい報告に、なんて返しますか？ コメントで、教えてくださいね。",
      "audioSec": 6.052,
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
        "place": "bonfire_beach"
      }
    }
  ]
};
