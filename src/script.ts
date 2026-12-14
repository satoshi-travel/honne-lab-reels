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
  "title": "手をつなぐと、痛みはやわらぐ？",
  "fps": 30,
  "durationSec": 78.265,
  "pairCount": 10,
  "matchStart": 0.2,
  "matchEnd": 2.6,
  "note": "心理学の研究の紹介です(個人差があります)",
  "sources": [
    "Goldstein, Weissman-Fogel, Dumas & Shamay-Tsoory (2018) Brain-to-brain coupling during handholding is associated with pain reduction. PNAS, 115(11), E2528-E2537 (PMC掲載の要旨・本文で確認)"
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
      "t": 6.124,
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
      "t": 6.158,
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
      "t": 12.146,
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
      "t": 12.18,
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
      "t": 15.751,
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
      "t": 15.785,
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
      "t": 20.377,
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
      "t": 20.411,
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
      "t": 22.195,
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
      "t": 22.229,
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
      "t": 24.288,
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
      "t": 24.322,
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
      "t": 32.939,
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
      "t": 32.973,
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
      "t": 36.081,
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
      "t": 36.115,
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
      "t": 41.051,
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
      "t": 41.085,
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
      "t": 45.682,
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
      "t": 45.716,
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
      "t": 51.112,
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
      "t": 51.146,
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
      "t": 55.161,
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
      "t": 55.195,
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
      "t": 58.017,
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
      "t": 58.051,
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
      "t": 63.431,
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
      "t": 63.465,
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
      "t": 65.616,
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
      "t": 65.65,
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
      "t": 71.772,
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
      "t": 71.806,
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
      "t": 75.177,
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
      "t": 75.211,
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
      "t": 78.231,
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
      "end": 6.158,
      "caption": "体調がつらい夜\n[[手を握られたら]]？",
      "narration": "体調がつらい夜、彼に、そっと手を握られたら。痛みって、やわらぐと思いますか？",
      "audioSec": 6.078,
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
        "place": "sofa_evening"
      }
    },
    {
      "id": "e02",
      "start": 6.158,
      "end": 12.18,
      "caption": "実は\n[[やわらぎやすい]]？",
      "narration": "実は、手をつなぐだけで、痛みの感じ方が、やわらぎやすい、という研究があります。",
      "audioSec": 5.981,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.33,
              2.23
            ]
          }
        ],
        "place": "dental_waiting"
      }
    },
    {
      "id": "e03",
      "start": 12.18,
      "end": 15.785,
      "caption": "対象は\n[[交際中の二人]]",
      "narration": "調べたのは、交際中の、20組のカップルです。",
      "audioSec": 3.566,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.26,
              2.16
            ]
          }
        ],
        "place": "lab_corridor"
      },
      "stat": {
        "big": "20組",
        "lines": [
          "交際中のカップルが対象"
        ]
      }
    },
    {
      "id": "e04",
      "start": 15.785,
      "end": 20.411,
      "caption": "彼女の腕に\n[[熱い刺激]]",
      "narration": "彼女の腕に、少し熱い、痛みを感じる刺激を、あてました。",
      "audioSec": 4.586,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.19,
              2.09
            ]
          }
        ],
        "place": "heat_lab"
      }
    },
    {
      "id": "e05",
      "start": 20.411,
      "end": 22.229,
      "caption": "彼が\n[[となりに座る]]だけ",
      "narration": "彼がとなりに座るだけの時と、",
      "audioSec": 1.778,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.12,
              2.02
            ]
          }
        ],
        "place": "hospital_garden"
      }
    },
    {
      "id": "e06",
      "start": 22.229,
      "end": 24.322,
      "caption": "[[手をつなぐ]]時を\n比べる",
      "narration": "手をつなぐ時を、比べました。",
      "audioSec": 2.053,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.04,
              1.94
            ]
          }
        ],
        "place": "riverbank_dusk"
      }
    },
    {
      "id": "e07",
      "start": 24.322,
      "end": 32.973,
      "caption": "痛みの点数\n[[約52→約38→約25]]",
      "narration": "痛みの点数は、ひとりだと、約52。となりに座ると、約38。手をつなぐと、約25でした。",
      "audioSec": 8.611,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.97,
              1.87
            ]
          }
        ],
        "place": "reception_desk"
      },
      "stat": {
        "big": "52 → 38 → 25",
        "lines": [
          "痛みの点数(0〜100・おおよそ)",
          "ひとり → となり → 手をつなぐ"
        ]
      }
    },
    {
      "id": "e08",
      "start": 32.973,
      "end": 36.115,
      "caption": "手をつなぐ時が\n[[いちばん低い]]",
      "narration": "手をつないだ時が、いちばん、低かったのです。",
      "audioSec": 3.101,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.9,
              1.8
            ]
          }
        ],
        "place": "pharmacy_front"
      }
    },
    {
      "id": "e09",
      "start": 36.115,
      "end": 41.085,
      "caption": "二人の脳の動きが\n[[そろいやすい]]",
      "narration": "さらに、手をつなぐと、二人の脳の動きが、そろいやすくなっていました。",
      "audioSec": 4.931,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.83,
              1.73
            ]
          }
        ],
        "place": "twin_lights_street"
      }
    },
    {
      "id": "e10",
      "start": 41.085,
      "end": 45.716,
      "caption": "そろうほど\n痛みが[[やわらぐ傾向]]",
      "narration": "そのそろい方が大きい人ほど、痛みがやわらぐ、傾向も見られました。",
      "audioSec": 4.59,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.76,
              1.66
            ]
          }
        ],
        "place": "rainy_bus_stop"
      }
    },
    {
      "id": "e11",
      "start": 45.716,
      "end": 51.146,
      "caption": "男の[[あるある]]",
      "narration": "男は、つらそうな彼女に、何と言えばいいか迷って、黙りがちと言われます。",
      "audioSec": 5.391,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.69,
              1.59
            ],
            "talk": "L"
          }
        ],
        "place": "night_kitchen"
      }
    },
    {
      "id": "e12",
      "start": 51.146,
      "end": 55.195,
      "caption": "言葉の前に\n[[そっと手を重ねる]]",
      "narration": "だから、言葉の前に、そっと、手を重ねてみましょう。",
      "audioSec": 4.009,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.62,
              1.52
            ]
          }
        ],
        "place": "conbini_night"
      }
    },
    {
      "id": "e13",
      "start": 55.195,
      "end": 58.051,
      "caption": "ただし\n[[全体の傾向]]",
      "narration": "ただし、これは、全体の傾向です。",
      "audioSec": 2.816,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.55,
              1.45
            ]
          }
        ],
        "place": "bedside_room"
      }
    },
    {
      "id": "e14",
      "start": 58.051,
      "end": 63.465,
      "caption": "対象は[[20代〜30代前半]]\n痛みは[[実験用]]",
      "narration": "対象は、二十代から三十代前半で、痛みは、実験用の熱でした。",
      "audioSec": 5.374,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.47,
              1.37
            ]
          }
        ],
        "place": "platform_evening"
      }
    },
    {
      "id": "e15",
      "start": 63.465,
      "end": 65.65,
      "caption": "痛みを受けたのは\n[[女性だけ]]",
      "narration": "痛みを受けたのは、女性だけです。",
      "audioSec": 2.145,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.4,
              1.3
            ]
          }
        ],
        "place": "library_lounge"
      }
    },
    {
      "id": "e16",
      "start": 65.65,
      "end": 71.806,
      "caption": "脳が原因かは\n[[分からない]]",
      "narration": "脳の動きがそろうから、やわらぐのかまでは、分かりません。病気の痛みの代わりにもなりません。",
      "audioSec": 6.116,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.33,
              1.23
            ]
          }
        ],
        "place": "shrine_stairs"
      }
    },
    {
      "id": "e17",
      "start": 71.806,
      "end": 75.211,
      "caption": "手を握られて\n[[ほっとした]]経験は？",
      "narration": "手を握ってもらって、ほっとしたことは、ありますか？",
      "audioSec": 3.365,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.26,
              1.16
            ]
          }
        ],
        "place": "tea_house"
      }
    },
    {
      "id": "e18",
      "start": 75.211,
      "end": 78.265,
      "caption": "[[コメント]]で教えてね",
      "narration": "コメントで、教えてくださいね。",
      "audioSec": 2.114,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.19,
              1.09
            ]
          }
        ],
        "place": "balcony_evening"
      }
    }
  ]
};
