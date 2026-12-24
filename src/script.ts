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
  "title": "プレゼントは、高いほど喜ばれる？",
  "fps": 30,
  "durationSec": 79.371,
  "pairCount": 10,
  "matchStart": 0.2,
  "matchEnd": 2.6,
  "note": "心理学の研究の紹介です(個人差があります)",
  "sources": [
    "Flynn & Adams (2009) Money can't buy love: Asymmetric beliefs about gift price and feelings of appreciation. Journal of Experimental Social Psychology, 45(2), 404-409 (論文の要旨で確認)"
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
      "t": 5.132,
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
      "t": 5.166,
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
      "t": 13.307,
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
      "t": 13.341,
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
      "t": 18.267,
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
      "t": 18.301,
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
      "t": 23.531,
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
      "t": 23.565,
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
      "t": 28.161,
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
      "t": 28.195,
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
      "t": 31.712,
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
      "t": 31.746,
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
      "t": 37.576,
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
      "t": 37.61,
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
      "t": 42.479,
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
      "t": 42.513,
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
      "t": 45.794,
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
      "t": 45.828,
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
      "t": 49.363,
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
      "t": 49.397,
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
      "t": 53.151,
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
      "t": 53.185,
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
      "t": 56.007,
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
      "t": 56.041,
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
      "t": 60.116,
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
      "t": 60.15,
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
      "t": 64.235,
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
      "t": 64.269,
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
      "t": 67.763,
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
      "t": 67.797,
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
      "t": 73.642,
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
      "t": 73.676,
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
      "t": 75.797,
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
      "t": 75.831,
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
      "t": 79.337,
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
      "end": 5.166,
      "caption": "彼の誕生日。\n[[高い]]プレゼントほど\n喜ばれる？",
      "narration": "彼の誕生日。プレゼントは、高いものほど、喜ばれると思いますか？",
      "audioSec": 5.086,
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
        "place": "department_gift_floor"
      }
    },
    {
      "id": "e02",
      "start": 5.166,
      "end": 13.341,
      "caption": "贈る側は[[高いほど]]と思う\nもらう側は[[違う]]",
      "narration": "実は、贈る人は、高いほど喜ばれると考えがち。でも、もらった人は、ちがった、という研究があります。",
      "audioSec": 8.136,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.33,
              2.23
            ]
          }
        ],
        "place": "jewelry_case_boutique"
      }
    },
    {
      "id": "e03",
      "start": 13.341,
      "end": 18.301,
      "caption": "[[三つの実験]]で\n比べました",
      "narration": "三つの実験で、贈る側と、もらう側の考えを、比べました。",
      "audioSec": 4.919,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.26,
              2.16
            ]
          }
        ],
        "place": "handmade_craft_market"
      }
    },
    {
      "id": "e04",
      "start": 18.301,
      "end": 23.565,
      "caption": "贈る側は\n[[思いやり]]が伝わると予想",
      "narration": "贈る側は、高いプレゼントほど、思いやりが伝わると、考えていました。",
      "audioSec": 5.224,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.19,
              2.09
            ]
          }
        ],
        "place": "flower_shop_bucket"
      }
    },
    {
      "id": "e05",
      "start": 23.565,
      "end": 28.195,
      "caption": "でも、もらう側の\n[[感謝]]は値段と関係なし",
      "narration": "でも、もらった人の感謝は、値段とは、つながっていませんでした。",
      "audioSec": 4.591,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.12,
              2.02
            ]
          }
        ],
        "place": "chocolate_shop_counter"
      },
      "stat": {
        "big": "値段と感謝",
        "lines": [
          "もらった人は 関係なし"
        ]
      }
    },
    {
      "id": "e06",
      "start": 28.195,
      "end": 31.746,
      "caption": "実験室でも\n[[現実の場面]]でも",
      "narration": "実験室でも、現実の場面でも、同じでした。",
      "audioSec": 3.51,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.05,
              1.95
            ]
          }
        ],
        "place": "stationery_shop_aisle"
      }
    },
    {
      "id": "e07",
      "start": 31.746,
      "end": 37.61,
      "caption": "もらう側のときの\n[[経験]]を活かせない？",
      "narration": "贈る側になると、自分がもらう側だったときの経験を、うまく使えていないのかもしれません。",
      "audioSec": 5.825,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.98,
              1.88
            ]
          }
        ],
        "place": "record_shop_crates"
      }
    },
    {
      "id": "e08",
      "start": 37.61,
      "end": 42.513,
      "caption": "値段で気持ちを\n[[伝えなくていい]]かも",
      "narration": "つまり、値段で、気持ちを伝えようとしなくても、いいのかもしれません。",
      "audioSec": 4.863,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.91,
              1.81
            ]
          }
        ],
        "place": "bakery_morning"
      }
    },
    {
      "id": "e09",
      "start": 42.513,
      "end": 45.828,
      "caption": "予算を\n[[むりに上げない]]",
      "narration": "ひとつの提案として、予算は、むりに上げない。",
      "audioSec": 3.274,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.84,
              1.74
            ]
          }
        ],
        "place": "balcony_apartment_evening"
      }
    },
    {
      "id": "e10",
      "start": 45.828,
      "end": 49.397,
      "caption": "最近の[[ひとこと]]を\n思い出す",
      "narration": "相手が最近、口にしていたことを、思い出してみる。",
      "audioSec": 3.53,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.77,
              1.67
            ]
          }
        ],
        "place": "living_room_sofa_night"
      }
    },
    {
      "id": "e11",
      "start": 49.397,
      "end": 53.185,
      "caption": "[[相手のため]]に選んだと\n伝える",
      "narration": "小さくても、あなたのことを考えて選んだよ、と伝える。",
      "audioSec": 3.748,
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
        "place": "kitchen_cooking_night"
      }
    },
    {
      "id": "e12",
      "start": 53.185,
      "end": 56.041,
      "caption": "ただし\n[[全体の傾向]]",
      "narration": "ただし、これは、全体の傾向です。",
      "audioSec": 2.816,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.63,
              1.53
            ]
          }
        ],
        "place": "rooftop_garden_dusk"
      }
    },
    {
      "id": "e13",
      "start": 56.041,
      "end": 60.15,
      "caption": "[[恋人]]に限った結果かは\n確かめられていない",
      "narration": "恋人への贈り物に限った結果かどうかは、確かめられていません。",
      "audioSec": 4.069,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.56,
              1.46
            ]
          }
        ],
        "place": "bus_stop_evening"
      }
    },
    {
      "id": "e14",
      "start": 60.15,
      "end": 64.269,
      "caption": "国や関係で\n[[変わる]]かも",
      "narration": "国や、二人の関係によって、結果が変わるかもしれません。",
      "audioSec": 4.079,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.49,
              1.39
            ]
          }
        ],
        "place": "riverside_cycling_path"
      }
    },
    {
      "id": "e15",
      "start": 64.269,
      "end": 67.797,
      "caption": "高価な贈り物が\n[[悪い]]わけではない",
      "narration": "高いプレゼントが、悪い、という意味でもありません。",
      "audioSec": 3.488,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.42,
              1.32
            ]
          }
        ],
        "place": "greenhouse_botanical"
      }
    },
    {
      "id": "e16",
      "start": 67.797,
      "end": 73.676,
      "caption": "[[高い]]？[[小さくても気持ち]]？",
      "narration": "あなたは、高いプレゼントと、気持ちのこもった小さな贈り物、どちらがうれしいですか？",
      "audioSec": 5.84,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.35,
              1.25
            ]
          }
        ],
        "place": "pottery_kiln_workshop"
      }
    },
    {
      "id": "e17",
      "start": 73.676,
      "end": 75.831,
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
        "place": "night_market_stalls"
      }
    },
    {
      "id": "e18",
      "start": 75.831,
      "end": 79.371,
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
        "place": "lighthouse_cliff_night"
      }
    }
  ]
};
