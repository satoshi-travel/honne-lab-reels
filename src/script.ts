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
  "title": "完璧な人より少し抜けた人が好かれる？",
  "fps": 30,
  "durationSec": 70.46,
  "pairCount": 10,
  "matchStart": 0.2,
  "matchEnd": 2.6,
  "note": "心理学の実験の紹介です(個人差があります)",
  "sources": [
    "Aronson, Willerman & Floyd (1966) The effect of a pratfall on increasing interpersonal attractiveness. Psychonomic Science, 4, 227-228 (要旨で確認)"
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
      "t": 4.603,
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
      "t": 4.637,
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
      "t": 9.586,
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
      "t": 9.62,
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
      "t": 13.517,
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
      "t": 13.551,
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
      "t": 19.029,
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
      "t": 19.063,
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
      "t": 24.295,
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
      "t": 24.329,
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
      "t": 28.602,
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
      "t": 28.636,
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
      "t": 30.969,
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
      "t": 31.003,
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
      "t": 35.724,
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
      "t": 35.758,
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
      "t": 40.383,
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
      "t": 40.417,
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
      "t": 43.644,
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
      "t": 43.678,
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
      "t": 46.311,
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
      "t": 46.345,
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
      "t": 50.364,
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
      "t": 50.398,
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
      "t": 53.232,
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
      "t": 53.266,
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
      "t": 57.298,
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
      "t": 57.332,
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
      "t": 60.648,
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
      "t": 60.682,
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
      "t": 65.056,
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
      "t": 65.09,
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
      "t": 67.708,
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
      "t": 67.742,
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
      "t": 70.426,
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
      "id": "e01",
      "start": 0.0,
      "end": 4.637,
      "caption": "完璧な先輩、\n[[近寄りがたい]]？",
      "narration": "仕事も完璧な先輩。ちょっと近寄りがたい、って思ったこと、ありませんか？",
      "audioSec": 4.557,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.4,
              2.1
            ]
          }
        ],
        "place": "meeting_room"
      }
    },
    {
      "id": "e02",
      "start": 4.637,
      "end": 9.62,
      "caption": "でも[[うっかり]]すると…",
      "narration": "でも、そんな人が、うっかりミスをすると、急に親しみが湧いたり、しませんか？",
      "audioSec": 4.943,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.2,
              2.0
            ],
            "hearts": true
          }
        ],
        "place": "terrace_cafe"
      }
    },
    {
      "id": "e03",
      "start": 9.62,
      "end": 13.551,
      "caption": "完璧な人の[[小さなミス]]は\n好かれやすい",
      "narration": "実は、しっかりした人の小さなミスは、好かれやすい傾向があります。",
      "audioSec": 3.891,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.0,
              1.9
            ],
            "talk": "both"
          }
        ],
        "place": "bowling_alley"
      }
    },
    {
      "id": "e04",
      "start": 13.551,
      "end": 19.063,
      "caption": "[[録音]]を聞いて\n好感度を答えた",
      "narration": "こんな実験があります。ある学生の録音を聞いて、どれくらい好感が持てるか、答えてもらいました。",
      "audioSec": 5.472,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.0,
              1.9
            ]
          }
        ],
        "place": "art_gallery"
      }
    },
    {
      "id": "e05",
      "start": 19.063,
      "end": 24.329,
      "caption": "クイズに答える\n[[2タイプ]]の人",
      "narration": "録音の人は、クイズに答えています。ほぼ全問正解の人と、3割ほどしか合わない人。",
      "audioSec": 5.227,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.9,
              1.8
            ]
          }
        ],
        "place": "cooking_studio"
      },
      "stat": {
        "big": "ほぼ全問正解 / 3割",
        "lines": [
          "クイズの成績が違う2タイプの録音"
        ]
      }
    },
    {
      "id": "e06",
      "start": 24.329,
      "end": 28.636,
      "caption": "途中で\n[[コーヒーをこぼす]]",
      "narration": "どちらの録音も、途中でコーヒーをこぼす版と、こぼさない版を用意しました。",
      "audioSec": 4.267,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.9,
              1.7
            ]
          }
        ],
        "place": "tennis_court"
      }
    },
    {
      "id": "e07",
      "start": 28.636,
      "end": 31.003,
      "caption": "聞いた人は\n[[男子学生]]48人",
      "narration": "聞いたのは、男子学生48人です。",
      "audioSec": 2.327,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.7,
              1.6
            ]
          }
        ],
        "place": "laundromat"
      }
    },
    {
      "id": "e08",
      "start": 31.003,
      "end": 35.758,
      "caption": "一番好かれたのは\n[[できる人のミス]]",
      "narration": "すると、一番好かれたのは、ほぼ全問正解なのに、コーヒーをこぼした人でした。",
      "audioSec": 4.715,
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
        "place": "pancake_diner"
      }
    },
    {
      "id": "e09",
      "start": 35.758,
      "end": 40.417,
      "caption": "逆に[[できない人]]の\nミスは…",
      "narration": "逆に、成績が3割の人がこぼすと、好感度は、最も低くなりました。",
      "audioSec": 4.619,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.8,
              1.6
            ]
          }
        ],
        "place": "arcade"
      }
    },
    {
      "id": "e10",
      "start": 40.417,
      "end": 43.678,
      "caption": "効くのは\n[[ふだん頑張る]]人",
      "narration": "つまり、ミスが効くのは、ふだん、ちゃんとしている人。",
      "audioSec": 3.221,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.6,
              1.5
            ]
          }
        ],
        "place": "ski_lodge"
      }
    },
    {
      "id": "e11",
      "start": 43.678,
      "end": 46.345,
      "caption": "完璧に見せなくて\n[[大丈夫]]",
      "narration": "だから、完璧に見せなくて、大丈夫です。",
      "audioSec": 2.627,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.5,
              1.4
            ],
            "talk": "R"
          }
        ],
        "place": "beach_hut"
      }
    },
    {
      "id": "e12",
      "start": 46.345,
      "end": 50.398,
      "caption": "[[やっちゃった]]と\n笑って言う",
      "narration": "小さな失敗は隠さずに、やっちゃった、と、笑ってみましょう。",
      "audioSec": 4.013,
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
        "place": "karaoke_room"
      }
    },
    {
      "id": "e13",
      "start": 50.398,
      "end": 53.266,
      "caption": "ミスばかりは\n[[別の話]]",
      "narration": "ただし、ミスばかりが続くのは、別の話です。",
      "audioSec": 2.828,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.5,
              1.3
            ]
          }
        ],
        "place": "rail_crossing"
      }
    },
    {
      "id": "e14",
      "start": 53.266,
      "end": 57.332,
      "caption": "男の[[あるある]]",
      "narration": "男は、好きな人の前ほど、かっこつけて、失敗を隠しがちです。",
      "audioSec": 4.025,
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
        "place": "tea_house"
      }
    },
    {
      "id": "e15",
      "start": 57.332,
      "end": 60.682,
      "caption": "ただし\n[[男子学生]]の録音実験",
      "narration": "ただし、これは、男子学生が録音を聞いた実験です。",
      "audioSec": 3.31,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.5,
              1.6
            ]
          }
        ],
        "place": "airport_lobby"
      }
    },
    {
      "id": "e16",
      "start": 60.682,
      "end": 65.09,
      "caption": "ミスの大きさや人で\n[[変わる]]と言われます",
      "narration": "ミスの大きさや、相手によって、変わるとも言われます。断定はできません。",
      "audioSec": 4.368,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.6,
              1.5
            ]
          }
        ],
        "place": "mountain_trail"
      }
    },
    {
      "id": "e17",
      "start": 65.09,
      "end": 67.742,
      "caption": "あなたの[[うっかり]]\nエピソードは？",
      "narration": "あなたの、うっかりエピソード、ありますか？",
      "audioSec": 2.612,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.5,
              1.3
            ]
          }
        ],
        "place": "lighthouse"
      }
    },
    {
      "id": "e18",
      "start": 67.742,
      "end": 70.46,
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
        "place": "piano_lounge"
      }
    }
  ]
};
