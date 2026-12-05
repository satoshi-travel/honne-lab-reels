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
  "title": "毎朝会う人が気になるのはなぜ？",
  "fps": 30,
  "durationSec": 72.497,
  "pairCount": 10,
  "matchStart": 0.2,
  "matchEnd": 2.6,
  "note": "心理学の実験の紹介です(個人差があります)",
  "sources": [
    "Reis, Maniaci, Caprariello, Eastwick & Finkel (2011) Familiarity does indeed promote attraction in live interaction. Journal of Personality and Social Psychology, 101(3), 557-570 (本文で確認)",
    "Zajonc (1968) Attitudinal effects of mere exposure. Journal of Personality and Social Psychology, 9(2, Pt.2), 1-27 (要旨で確認)"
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
      "t": 5.303,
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
      "t": 5.337,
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
      "t": 9.48,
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
      "t": 9.514,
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
      "t": 13.375,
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
      "t": 13.409,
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
      "t": 19.356,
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
      "t": 19.39,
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
      "t": 22.773,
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
      "t": 22.807,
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
      "t": 26.718,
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
      "t": 26.752,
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
      "t": 30.449,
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
      "t": 30.483,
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
      "t": 35.062,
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
      "t": 35.096,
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
      "t": 40.115,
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
      "t": 40.149,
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
      "t": 43.588,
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
      "t": 43.622,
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
      "t": 47.063,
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
      "t": 47.097,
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
      "t": 50.051,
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
      "t": 50.085,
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
      "t": 54.132,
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
      "t": 54.166,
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
      "t": 58.174,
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
      "t": 58.208,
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
      "t": 62.486,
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
      "t": 62.52,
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
      "t": 66.57,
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
      "t": 66.604,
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
      "t": 69.745,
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
      "t": 69.779,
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
      "t": 72.463,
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
      "end": 5.337,
      "caption": "毎朝会う人が\n[[気になる]]…",
      "narration": "毎朝、同じ時間に会う人。いつの間にか、ちょっと気になってきたこと、ありませんか？",
      "audioSec": 5.257,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.4,
              2.1
            ]
          }
        ],
        "place": "elevator_hall"
      }
    },
    {
      "id": "e02",
      "start": 5.337,
      "end": 9.514,
      "caption": "それ、[[気のせい]]\nじゃないかも",
      "narration": "気のせいじゃないかも。会う回数が増えるほど、好きになりやすい傾向があります。",
      "audioSec": 4.137,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.1,
              1.9
            ],
            "hearts": true
          }
        ],
        "place": "coffee_cart"
      }
    },
    {
      "id": "e03",
      "start": 9.514,
      "end": 13.409,
      "caption": "知らない二人に\n[[何度か]]おしゃべり",
      "narration": "知らない者どうしに、何度か、おしゃべりをしてもらった実験があります。",
      "audioSec": 3.855,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.0,
              2.0
            ],
            "talk": "both"
          }
        ],
        "place": "library"
      }
    },
    {
      "id": "e04",
      "start": 13.409,
      "end": 19.39,
      "caption": "話す回数を\n[[組ごと]]に変えた",
      "narration": "話す回数は、1回、2回、4回、6回、8回と、組ごとに変えました。",
      "audioSec": 5.941,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.0,
              1.9
            ]
          }
        ],
        "place": "gym"
      },
      "stat": {
        "big": "1・2・4・6・8回",
        "lines": [
          "組ごとに、話す回数を変えた"
        ]
      }
    },
    {
      "id": "e05",
      "start": 19.39,
      "end": 22.807,
      "caption": "顔も名前も\n[[知らない]]まま",
      "narration": "顔も名前も知らないまま、毎回、10分ほどのチャットです。",
      "audioSec": 3.376,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.9,
              1.7
            ]
          }
        ],
        "place": "sofa_night"
      }
    },
    {
      "id": "e06",
      "start": 22.807,
      "end": 26.752,
      "caption": "終わったあと\n[[好き]]かを答えた",
      "narration": "全部終わったあと、相手を、どれくらい好きか、答えてもらいました。",
      "audioSec": 3.905,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.7,
              1.5
            ]
          }
        ],
        "place": "supermarket"
      }
    },
    {
      "id": "e07",
      "start": 26.752,
      "end": 30.483,
      "caption": "回数が多い組ほど\n[[好意が高い]]",
      "narration": "すると、話した回数が多い組ほど、好意が高くなっていました。",
      "audioSec": 3.691,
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
        "place": "pool_side"
      }
    },
    {
      "id": "e08",
      "start": 30.483,
      "end": 35.096,
      "caption": "[[ちゃんと返してくれる]]\n居心地もよくなる",
      "narration": "回数が増えるほど、ちゃんと返してくれると感じて、居心地も、よくなっていました。",
      "audioSec": 4.573,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.8,
              1.6
            ]
          }
        ],
        "place": "ramen_counter"
      }
    },
    {
      "id": "e09",
      "start": 35.096,
      "end": 40.149,
      "caption": "[[顔写真]]を\n何度も見るだけでも",
      "narration": "顔写真を、何度も見るだけでも、好ましく感じやすいという、昔の実験もあります。",
      "audioSec": 5.013,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.6,
              1.4
            ]
          }
        ],
        "place": "vinyl_shop"
      }
    },
    {
      "id": "e10",
      "start": 40.149,
      "end": 43.622,
      "caption": "会う回数を\n[[ちょっと増やす]]",
      "narration": "だから、会う回数を、ちょっとだけ、増やしてみましょう。",
      "audioSec": 3.433,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.6,
              1.5
            ],
            "talk": "R"
          }
        ],
        "place": "farmers_market"
      }
    },
    {
      "id": "e11",
      "start": 43.622,
      "end": 47.097,
      "caption": "まずは毎日の\n[[おはよう]]",
      "narration": "長く話さなくても、まずは、毎日の、おはようから。",
      "audioSec": 3.435,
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
        "place": "campus_lawn"
      }
    },
    {
      "id": "e12",
      "start": 47.097,
      "end": 50.085,
      "caption": "[[同じ時間]]に\n同じお店へ",
      "narration": "同じ時間に、同じお店に行ってみるのも、手です。",
      "audioSec": 2.948,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.5,
              1.3
            ]
          }
        ],
        "place": "hot_spring_town"
      }
    },
    {
      "id": "e13",
      "start": 50.085,
      "end": 54.166,
      "caption": "別れ際に\n[[次の約束]]",
      "narration": "別れ際は、また今度、じゃなくて、次の約束を、ひとつ。",
      "audioSec": 4.041,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.3,
              1.1
            ],
            "talk": "R",
            "hearts": true
          }
        ],
        "place": "snow_street"
      }
    },
    {
      "id": "e14",
      "start": 54.166,
      "end": 58.208,
      "caption": "男の[[あるある]]",
      "narration": "男は、気になっても、自分から話しかけずに、様子を見がちです。",
      "audioSec": 4.002,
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
        "place": "ice_rink"
      }
    },
    {
      "id": "e15",
      "start": 58.208,
      "end": 62.52,
      "caption": "ただし\n[[初対面・同性]]の実験",
      "narration": "ただし、この実験は、初めて会う、同性どうしの、チャットです。",
      "audioSec": 4.273,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.5,
              1.6
            ]
          }
        ],
        "place": "greenhouse"
      }
    },
    {
      "id": "e16",
      "start": 62.52,
      "end": 66.604,
      "caption": "会えば必ず好きに\n[[なるとは限らない]]",
      "narration": "会えば必ず好きになる、わけではないし、恋愛の好意とも限りません。",
      "audioSec": 4.043,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.6,
              1.5
            ]
          }
        ],
        "place": "camp_fire"
      }
    },
    {
      "id": "e17",
      "start": 66.604,
      "end": 69.779,
      "caption": "毎朝会う\n[[気になる人]]は？",
      "narration": "あなたには、毎朝会う、気になる人、いますか？",
      "audioSec": 3.135,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.5,
              1.3
            ]
          }
        ],
        "place": "platform_dawn"
      }
    },
    {
      "id": "e18",
      "start": 69.779,
      "end": 72.497,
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
        "place": "pottery_studio"
      }
    }
  ]
};
