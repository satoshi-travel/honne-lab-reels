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
  "title": "ありがとうを伝えると、二人の関係は変わる？毎日の感謝の研究",
  "fps": 30,
  "durationSec": 86.695,
  "pairCount": 10,
  "matchStart": 0.2,
  "matchEnd": 2.6,
  "note": "心理学の研究の紹介です(個人差があります)",
  "sources": [
    "Algoe, Gable & Maisel (2010) It's the little things: Everyday gratitude as a booster shot for romantic relationships. Personal Relationships, 17, 217-233 (大学の研究室の書誌情報・ScienceDaily/EurekAlertのプレスリリースで確認)"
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
      "t": 5.451,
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
      "t": 5.485,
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
      "t": 9.524,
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
      "t": 9.558,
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
      "t": 14.864,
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
      "t": 14.898,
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
      "t": 18.999,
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
      "t": 19.033,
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
      "t": 24.986,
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
      "t": 25.02,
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
      "t": 28.902,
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
      "t": 28.936,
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
      "t": 35.652,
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
      "t": 35.686,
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
      "t": 41.011,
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
      "t": 41.045,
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
      "t": 46.448,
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
      "t": 46.482,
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
      "t": 52.733,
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
      "t": 52.767,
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
      "t": 57.667,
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
      "t": 57.701,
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
      "t": 64.112,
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
      "t": 64.146,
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
      "t": 67.31,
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
      "t": 67.344,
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
      "t": 72.001,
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
      "t": 72.035,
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
      "t": 76.555,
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
      "t": 76.589,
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
      "t": 80.966,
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
      "t": 81.0,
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
      "t": 83.121,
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
      "t": 83.155,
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
      "t": 86.661,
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
      "end": 5.485,
      "caption": "彼がしてくれた\n[[ちょっとしたこと]]",
      "narration": "彼がしてくれた、ちょっとしたこと。ちゃんと、ありがとうって、言えてますか？",
      "audioSec": 5.405,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.4,
              2.3
            ]
          }
        ],
        "place": "breakfast_nook_toast"
      }
    },
    {
      "id": "e02",
      "start": 5.485,
      "end": 9.558,
      "caption": "その[[一言]]が\n二人を支える？",
      "narration": "実は、その一言が、二人の関係を支えるかもしれません。",
      "audioSec": 4.033,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.33,
              2.23
            ]
          }
        ],
        "place": "tram_stop_rain_dusk"
      }
    },
    {
      "id": "e03",
      "start": 9.558,
      "end": 14.898,
      "caption": "毎日の気持ちを\n[[記録]]した研究",
      "narration": "そんな研究があります。カップルに、毎日の気持ちを、記録してもらいました。",
      "audioSec": 5.299,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.26,
              2.16
            ]
          }
        ],
        "place": "florist_shop_front"
      }
    },
    {
      "id": "e04",
      "start": 14.898,
      "end": 19.033,
      "caption": "[[65組]]以上の\nカップル",
      "narration": "対象は、六十五組以上の、続いている恋人どうしです。",
      "audioSec": 4.095,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.19,
              2.09
            ]
          }
        ],
        "place": "laundromat_evening"
      },
      "stat": {
        "big": "65組以上",
        "lines": [
          "続いている恋人どうし",
          "毎日の気持ちを記録"
        ]
      }
    },
    {
      "id": "e05",
      "start": 19.033,
      "end": 25.02,
      "caption": "ありがたいと感じた日は\n[[満足]]が高め",
      "narration": "ありがたい、と感じた日は、関係への満足や、つながりの感じが、高めでした。",
      "audioSec": 5.947,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.12,
              2.02
            ]
          }
        ],
        "place": "umbrella_shop_arcade"
      }
    },
    {
      "id": "e06",
      "start": 25.02,
      "end": 28.936,
      "caption": "その効果は\n[[次の日]]にも",
      "narration": "しかも、その違いは、次の日にも、見られたそうです。",
      "audioSec": 3.876,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.05,
              1.95
            ]
          }
        ],
        "place": "ramen_yatai_night"
      }
    },
    {
      "id": "e07",
      "start": 28.936,
      "end": 35.686,
      "caption": "[[申し訳ない]]気持ちは\n助けにならず",
      "narration": "一方で、借りができた、申し訳ない、という気持ちは、関係を保つ助けになりませんでした。",
      "audioSec": 6.711,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.98,
              1.88
            ]
          }
        ],
        "place": "glass_blowing_studio"
      }
    },
    {
      "id": "e08",
      "start": 35.686,
      "end": 41.045,
      "caption": "[[ごめんね]]より\n[[ありがとう]]",
      "narration": "ごめんね、より、ありがとう。そのほうが、二人に合っているのかもしれません。",
      "audioSec": 5.318,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.91,
              1.81
            ]
          }
        ],
        "place": "riverbank_cycling_road"
      }
    },
    {
      "id": "e09",
      "start": 41.045,
      "end": 46.482,
      "caption": "ドアを開けてくれた\n[[その瞬間]]",
      "narration": "たとえば、彼がドアを開けてくれたとき。「ありがとう」と、すぐに伝えます。",
      "audioSec": 5.397,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.84,
              1.74
            ]
          }
        ],
        "place": "pharmacy_counter_evening"
      }
    },
    {
      "id": "e10",
      "start": 46.482,
      "end": 52.767,
      "caption": "[[うれしかった]]を\nひと言足す",
      "narration": "「助かった」「うれしかった」を、ひと言足してみる。これは、制作側の提案です。",
      "audioSec": 6.245,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.77,
              1.67
            ]
          }
        ],
        "place": "ferris_wheel_base"
      }
    },
    {
      "id": "e11",
      "start": 52.767,
      "end": 57.701,
      "caption": "さりげない行動に\n[[気づく]]",
      "narration": "彼は、さりげなくやったことほど、気づいてもらえるとうれしい、と言われます。",
      "audioSec": 4.894,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.7,
              1.6
            ]
          }
        ],
        "place": "onsen_street_steps"
      }
    },
    {
      "id": "e12",
      "start": 57.701,
      "end": 64.146,
      "caption": "続いている\n恋人どうしの結果",
      "narration": "ただし、これは、続いている恋人どうしの研究です。出会ったばかりの二人の結果ではありません。",
      "audioSec": 6.406,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.63,
              1.53
            ]
          }
        ],
        "place": "tea_house_tatami"
      }
    },
    {
      "id": "e13",
      "start": 64.146,
      "end": 67.344,
      "caption": "[[自己申告]]の記録",
      "narration": "毎日の気持ちを、自分で答えてもらった記録です。",
      "audioSec": 3.158,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.56,
              1.46
            ]
          }
        ],
        "place": "dumpling_steamer_stall"
      }
    },
    {
      "id": "e14",
      "start": 67.344,
      "end": 72.035,
      "caption": "[[伝え方]]の効果は\n未確認",
      "narration": "感じた気持ちが中心で、どう伝えると効くのかは、確認できていません。",
      "audioSec": 4.651,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.49,
              1.39
            ]
          }
        ],
        "place": "observatory_hill_deck"
      }
    },
    {
      "id": "e15",
      "start": 72.035,
      "end": 76.589,
      "caption": "[[個人差]]あり",
      "narration": "全体の傾向で、人や場面によって、結果は変わるかもしれません。",
      "audioSec": 4.514,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.42,
              1.32
            ]
          }
        ],
        "place": "orchard_picnic_blanket"
      }
    },
    {
      "id": "e16",
      "start": 76.589,
      "end": 81.0,
      "caption": "言う？[[言われる]]？",
      "narration": "あなたは、ありがとうを、言うほうですか？ 言われるほうですか？",
      "audioSec": 4.371,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.35,
              1.25
            ]
          }
        ],
        "place": "harbor_crane_dock"
      }
    },
    {
      "id": "e17",
      "start": 81.0,
      "end": 83.155,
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
        "place": "gift_wrap_counter"
      }
    },
    {
      "id": "e18",
      "start": 83.155,
      "end": 86.695,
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
        "place": "rooftop_laundry_dawn"
      }
    }
  ]
};
