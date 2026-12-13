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
  "title": "二人で新しいことをすると、どうなる？",
  "fps": 30,
  "durationSec": 84.865,
  "pairCount": 10,
  "matchStart": 0.2,
  "matchEnd": 2.6,
  "note": "心理学の研究の紹介です(個人差があります)",
  "sources": [
    "Aron, Norman, Aron, McKenna & Heyman (2000) Couples' shared participation in novel and arousing activities and experienced relationship quality. Journal of Personality and Social Psychology, 78(2), 273-284 (PubMed要旨・本文で確認)"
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
      "t": 5.366,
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
      "t": 5.4,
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
      "t": 12.549,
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
      "t": 12.583,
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
      "t": 15.803,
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
      "t": 15.837,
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
      "t": 18.304,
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
      "t": 18.338,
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
      "t": 20.625,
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
      "t": 20.659,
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
      "t": 25.439,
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
      "t": 25.473,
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
      "t": 31.053,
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
      "t": 31.087,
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
      "t": 37.059,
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
      "t": 37.093,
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
      "t": 41.64,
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
      "t": 41.674,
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
      "t": 45.594,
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
      "t": 45.628,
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
      "t": 51.294,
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
      "t": 51.328,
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
      "t": 55.875,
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
      "t": 55.909,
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
      "t": 62.924,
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
      "t": 62.958,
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
      "t": 65.78,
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
      "t": 65.814,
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
      "t": 70.823,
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
      "t": 70.857,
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
      "t": 77.869,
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
      "t": 77.903,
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
      "t": 81.777,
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
      "t": 81.811,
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
      "t": 84.831,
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
      "end": 5.4,
      "caption": "デートが\n[[いつも同じ]]店？",
      "narration": "付き合って、しばらく。デートが、いつも同じお店に、なっていませんか？",
      "audioSec": 5.32,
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
        "place": "familiar_ramen"
      }
    },
    {
      "id": "e02",
      "start": 5.4,
      "end": 12.583,
      "caption": "実は\n[[新しいこと]]が効く？",
      "narration": "実は、二人で、新しいことをすると、関係の満足度が、上がりやすい、という研究があります。",
      "audioSec": 7.144,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.33,
              2.23
            ]
          }
        ],
        "place": "climbing_gym"
      }
    },
    {
      "id": "e03",
      "start": 12.583,
      "end": 15.837,
      "caption": "まずは\n[[アンケート]]",
      "narration": "まずは、パートナーがいる人への、アンケートです。",
      "audioSec": 3.213,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.26,
              2.16
            ]
          }
        ],
        "place": "street_survey"
      },
      "stat": {
        "big": "アンケート",
        "lines": [
          "パートナーがいる人が対象"
        ]
      }
    },
    {
      "id": "e04",
      "start": 15.837,
      "end": 18.338,
      "caption": "二人の活動が\n[[ワクワク]]するほど",
      "narration": "二人でする活動が、ワクワクするほど、",
      "audioSec": 2.461,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.19,
              2.09
            ]
          }
        ],
        "place": "bowling_alley"
      }
    },
    {
      "id": "e05",
      "start": 18.338,
      "end": 20.659,
      "caption": "関係の\n[[満足度]]が高め",
      "narration": "関係の満足度は、高めでした。",
      "audioSec": 2.281,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.12,
              2.02
            ]
          }
        ],
        "place": "market_alley"
      }
    },
    {
      "id": "e06",
      "start": 20.659,
      "end": 25.473,
      "caption": "[[退屈]]さが\n少ないことも関係",
      "narration": "ワクワクが多いと、退屈さが少なく、それも、関係していました。",
      "audioSec": 4.774,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.05,
              1.95
            ]
          }
        ],
        "place": "cooking_class"
      }
    },
    {
      "id": "e07",
      "start": 25.473,
      "end": 31.087,
      "caption": "次は[[実験]]",
      "narration": "次は、実験です。交際中の二人を、くじ引きで、二つに分けました。",
      "audioSec": 5.574,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.97,
              1.87
            ]
          }
        ],
        "place": "gym_hall"
      },
      "stat": {
        "big": "くじ引きで分ける",
        "lines": [
          "交際中の二人が対象"
        ]
      }
    },
    {
      "id": "e08",
      "start": 31.087,
      "end": 37.093,
      "caption": "[[手足をつないで]]\nマットの上を進む",
      "narration": "一方は、手足をつないで、マットの上を、一緒に進む、ちょっと変わったゲーム。",
      "audioSec": 5.966,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.9,
              1.8
            ]
          }
        ],
        "place": "mat_course"
      }
    },
    {
      "id": "e09",
      "start": 37.093,
      "end": 41.674,
      "caption": "もう一方は\n[[ボール]]を転がす",
      "narration": "もう一方は、ボールを、ゆっくり転がし合う、ふつうの作業です。",
      "audioSec": 4.541,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.83,
              1.73
            ]
          }
        ],
        "place": "lab_room"
      }
    },
    {
      "id": "e10",
      "start": 41.674,
      "end": 45.628,
      "caption": "終わったあと\n[[満足度]]を比べる",
      "narration": "終わったあとに、二人の関係の満足度を、比べました。",
      "audioSec": 3.913,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.76,
              1.66
            ]
          }
        ],
        "place": "picnic_lawn"
      }
    },
    {
      "id": "e11",
      "start": 45.628,
      "end": 51.328,
      "caption": "変わったゲームの\n二人が[[上がった]]",
      "narration": "すると、変わったゲームをした二人のほうが、満足度の上がり方が、大きかったのです。",
      "audioSec": 5.66,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.69,
              1.59
            ]
          }
        ],
        "place": "sunrise_hill"
      }
    },
    {
      "id": "e12",
      "start": 51.328,
      "end": 55.909,
      "caption": "男の[[あるある]]",
      "narration": "男は、いつもの店のほうが、安心して、選びがちと言われます。",
      "audioSec": 4.54,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.62,
              1.52
            ],
            "talk": "L"
          }
        ],
        "place": "izakaya_counter"
      }
    },
    {
      "id": "e13",
      "start": 55.909,
      "end": 62.958,
      "caption": "次の休みは\n[[初めて]]をひとつ",
      "narration": "だから、次の休みは、初めてを、ひとつ。行ったことのない道を、二人で、歩いてみましょう。",
      "audioSec": 7.01,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.55,
              1.45
            ]
          }
        ],
        "place": "hiking_trail"
      }
    },
    {
      "id": "e14",
      "start": 62.958,
      "end": 65.814,
      "caption": "ただし\n[[全体の傾向]]",
      "narration": "ただし、これは、全体の傾向です。",
      "audioSec": 2.816,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.48,
              1.38
            ]
          }
        ],
        "place": "planetarium"
      }
    },
    {
      "id": "e15",
      "start": 65.814,
      "end": 70.857,
      "caption": "実験は[[少人数]]\nアメリカが対象",
      "narration": "実験は、少ない人数で、アメリカの、大学生が中心でした。",
      "audioSec": 5.003,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.41,
              1.31
            ]
          }
        ],
        "place": "campus_lawn"
      }
    },
    {
      "id": "e16",
      "start": 70.857,
      "end": 77.903,
      "caption": "アンケートは\n[[原因]]まで不明",
      "narration": "アンケートは、ワクワクするから満足するのか、満足しているからワクワクするのか、までは、分かりません。",
      "audioSec": 7.007,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.34,
              1.24
            ]
          }
        ],
        "place": "boat_pond"
      }
    },
    {
      "id": "e17",
      "start": 77.903,
      "end": 81.811,
      "caption": "二人で[[やってみたい]]\nことは？",
      "narration": "あなたが、二人で、やってみたいことは、なんですか？",
      "audioSec": 3.867,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.27,
              1.17
            ]
          }
        ],
        "place": "wish_board_cafe"
      }
    },
    {
      "id": "e18",
      "start": 81.811,
      "end": 84.865,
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
        "place": "ferris_plaza"
      }
    }
  ]
};
