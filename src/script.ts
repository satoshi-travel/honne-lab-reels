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
  "title": "最初そっけない人が、だんだん優しくなると？",
  "fps": 30,
  "durationSec": 75.039,
  "pairCount": 10,
  "matchStart": 0.2,
  "matchEnd": 2.6,
  "note": "心理学の研究の紹介です(個人差があります)",
  "sources": [
    "Aronson & Linder (1965) Gain and loss of esteem as determinants of interpersonal attractiveness. Journal of Experimental Social Psychology, 1, 156-171 (論文本文の写しで確認)"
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
      "t": 3.549,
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
      "t": 3.583,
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
      "t": 8.501,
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
      "t": 8.535,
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
      "t": 14.788,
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
      "t": 14.822,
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
      "t": 18.946,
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
      "t": 18.98,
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
      "t": 23.592,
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
      "t": 23.626,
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
      "t": 30.453,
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
      "t": 30.487,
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
      "t": 33.983,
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
      "t": 34.017,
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
      "t": 36.879,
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
      "t": 36.913,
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
      "t": 40.904,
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
      "t": 40.938,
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
      "t": 44.788,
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
      "t": 44.822,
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
      "t": 49.602,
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
      "t": 49.636,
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
      "t": 54.79,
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
      "t": 54.824,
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
      "t": 57.646,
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
      "t": 57.68,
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
      "t": 60.086,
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
      "t": 60.12,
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
      "t": 63.752,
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
      "t": 63.786,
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
      "t": 69.311,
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
      "t": 69.345,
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
      "t": 71.465,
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
      "t": 71.499,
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
      "t": 75.005,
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
      "id": "e01",
      "start": 0.0,
      "end": 3.583,
      "caption": "最初はそっけなかった\n彼が[[優しく]]なる",
      "narration": "最初は、そっけなかった彼が、だんだん優しくなる。",
      "audioSec": 3.503,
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
        "place": "office_pantry_morning"
      }
    },
    {
      "id": "e02",
      "start": 3.583,
      "end": 8.535,
      "caption": "ずっと優しい人より\n[[気になる]]のはなぜ？",
      "narration": "ずっと優しい人より、なぜか、気になってしまうこと、ありませんか？",
      "audioSec": 4.912,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.33,
              2.23
            ]
          }
        ],
        "place": "elevator_hall_lobby"
      }
    },
    {
      "id": "e03",
      "start": 8.535,
      "end": 14.822,
      "caption": "悪い評価から[[良く]]なる人は\n好かれやすい？",
      "narration": "実は、評価が、悪いところから良くなる人は、より好かれやすい、という研究があります。",
      "audioSec": 6.246,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.26,
              2.16
            ]
          }
        ],
        "place": "stairwell_window_light"
      }
    },
    {
      "id": "e04",
      "start": 14.822,
      "end": 18.98,
      "caption": "女子大学生\n[[約80人]]が参加",
      "narration": "女子大学生、約八十人が、実験に参加しました。",
      "audioSec": 4.119,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.19,
              2.09
            ]
          }
        ],
        "place": "lecture_hall_empty"
      }
    },
    {
      "id": "e05",
      "start": 18.98,
      "end": 23.626,
      "caption": "自分への評価を\n[[七回]]耳にする",
      "narration": "別の部屋で、自分についての評価を、七回、耳にしました。",
      "audioSec": 4.606,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.12,
              2.02
            ]
          }
        ],
        "place": "sound_booth_lab"
      }
    },
    {
      "id": "e06",
      "start": 23.626,
      "end": 30.487,
      "caption": "評価は[[四通り]]",
      "narration": "評価は、四通り。ずっと良い、ずっと悪い、悪いから良くなる、良いから悪くなる。",
      "audioSec": 6.821,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.05,
              1.95
            ]
          }
        ],
        "place": "four_way_signpost"
      },
      "stat": {
        "big": "評価は4通り",
        "lines": [
          "良い→良い　悪い→悪い",
          "悪い→良い　良い→悪い"
        ]
      }
    },
    {
      "id": "e07",
      "start": 30.487,
      "end": 34.017,
      "caption": "いちばん好かれたのは\n[[悪い→良い]]",
      "narration": "いちばん好かれたのは、悪いから、良くなる人でした。",
      "audioSec": 3.49,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.98,
              1.88
            ]
          }
        ],
        "place": "sunrise_hill_path"
      }
    },
    {
      "id": "e08",
      "start": 34.017,
      "end": 36.913,
      "caption": "ずっと良い人より\n[[好かれた]]",
      "narration": "ずっと良い評価をくれる人よりも、好かれました。",
      "audioSec": 2.856,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.91,
              1.81
            ]
          }
        ],
        "place": "moss_temple_veranda"
      }
    },
    {
      "id": "e09",
      "start": 36.913,
      "end": 40.938,
      "caption": "[[良い→悪い]]は\nいちばん好かれず",
      "narration": "逆に、良いから悪くなる人は、いちばん好かれませんでした。",
      "audioSec": 3.985,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.84,
              1.74
            ]
          }
        ],
        "place": "umbrella_shop_alley"
      }
    },
    {
      "id": "e10",
      "start": 40.938,
      "end": 44.822,
      "caption": "[[態度の変化]]が\n気持ちを動かす？",
      "narration": "つまり、態度の変化が、気持ちを動かすのかもしれません。",
      "audioSec": 3.844,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.77,
              1.67
            ]
          }
        ],
        "place": "clock_tower_square"
      }
    },
    {
      "id": "e11",
      "start": 44.822,
      "end": 49.636,
      "caption": "最初が固くても\n[[決めつけない]]",
      "narration": "ひとつの提案として、最初が固い相手でも、すぐには、決めつけない。",
      "audioSec": 4.774,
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
        "place": "genkan_shoe_rack"
      }
    },
    {
      "id": "e12",
      "start": 49.636,
      "end": 54.824,
      "caption": "[[前より話しやすいね]]と\n変化を言葉に",
      "narration": "「前より、話しやすくなったね」と、変化に気づいて、伝えてみる。",
      "audioSec": 5.148,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.63,
              1.53
            ]
          }
        ],
        "place": "study_desk_window"
      }
    },
    {
      "id": "e13",
      "start": 54.824,
      "end": 57.68,
      "caption": "ただし\n[[全体の傾向]]",
      "narration": "ただし、これは、全体の傾向です。",
      "audioSec": 2.816,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.56,
              1.46
            ]
          }
        ],
        "place": "ginkgo_avenue_autumn"
      }
    },
    {
      "id": "e14",
      "start": 57.68,
      "end": 60.12,
      "caption": "[[恋人どうし]]の\n結果ではない",
      "narration": "恋人どうしの、結果ではありません。",
      "audioSec": 2.4,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.49,
              1.39
            ]
          }
        ],
        "place": "laundromat_night"
      }
    },
    {
      "id": "e15",
      "start": 60.12,
      "end": 63.786,
      "caption": "わざと冷たくすれば\n[[好かれる]]わけではない",
      "narration": "わざと冷たくすれば、好かれる、という意味でもありません。",
      "audioSec": 3.626,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.42,
              1.32
            ]
          }
        ],
        "place": "ticket_gate_station"
      }
    },
    {
      "id": "e16",
      "start": 63.786,
      "end": 69.345,
      "caption": "[[ずっと優しい]]？\n[[だんだん優しい]]？",
      "narration": "あなたは、ずっと優しい人と、だんだん優しくなる人、どちらが気になりますか？",
      "audioSec": 5.519,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.35,
              1.25
            ]
          }
        ],
        "place": "observation_deck_dusk"
      }
    },
    {
      "id": "e17",
      "start": 69.345,
      "end": 71.499,
      "caption": "[[コメント]]で教えてね",
      "narration": "コメントで、教えてくださいね。",
      "audioSec": 2.114,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.28,
              1.18
            ]
          }
        ],
        "place": "harbor_pier_evening"
      }
    },
    {
      "id": "e18",
      "start": 71.499,
      "end": 75.039,
      "caption": "最後まで\n[[ありがとう]]",
      "narration": "最後まで、見てくれて、ありがとう。",
      "audioSec": 2.6,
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
        "place": "snowy_street_lights"
      }
    }
  ]
};
