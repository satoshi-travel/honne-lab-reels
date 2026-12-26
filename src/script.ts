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
  "title": "追いかけたくなる＝好き？そっけない人が気になる理由",
  "fps": 30,
  "durationSec": 80.304,
  "pairCount": 10,
  "matchStart": 0.2,
  "matchEnd": 2.6,
  "note": "心理学の研究の紹介です(個人差があります)",
  "sources": [
    "Dai, Dong & Jia (2014) When does playing hard to get increase romantic attraction? Journal of Experimental Psychology: General, 143, 521-526 (要旨で確認)"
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
      "t": 3.529,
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
      "t": 3.563,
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
      "t": 6.112,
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
      "t": 6.146,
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
      "t": 12.563,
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
      "t": 12.597,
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
      "t": 17.656,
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
      "t": 17.69,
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
      "t": 24.069,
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
      "t": 24.103,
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
      "t": 27.797,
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
      "t": 27.831,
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
      "t": 32.414,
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
      "t": 32.448,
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
      "t": 37.381,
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
      "t": 37.415,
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
      "t": 44.141,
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
      "t": 44.175,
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
      "t": 49.179,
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
      "t": 49.213,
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
      "t": 54.419,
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
      "t": 54.453,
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
      "t": 58.585,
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
      "t": 58.619,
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
      "t": 61.787,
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
      "t": 61.821,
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
      "t": 64.94,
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
      "t": 64.974,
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
      "t": 69.479,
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
      "t": 69.513,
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
      "t": 74.576,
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
      "t": 74.61,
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
      "t": 76.73,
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
      "t": 76.764,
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
      "t": 80.27,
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
      "end": 3.563,
      "caption": "なかなか振り向かない人が\n[[気になる]]",
      "narration": "なかなか、振り向いてくれない人が、なぜか気になる。",
      "audioSec": 3.483,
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
        "place": "window_seat_rainy_cafe"
      }
    },
    {
      "id": "e02",
      "start": 3.563,
      "end": 6.146,
      "caption": "それって本当に\n[[好き]]だから？",
      "narration": "それって、本当に、好きだから？",
      "audioSec": 2.544,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.33,
              2.23
            ]
          }
        ],
        "place": "bookshop_poster_corner"
      }
    },
    {
      "id": "e03",
      "start": 6.146,
      "end": 12.597,
      "caption": "[[追いかけたい]]と\n[[好き]]は別かも",
      "narration": "実は、追いかけたくなる気持ちと、好きになる気持ちは、別かもしれない、という研究があります。",
      "audioSec": 6.41,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.26,
              2.16
            ]
          }
        ],
        "place": "pottery_studio_afternoon"
      }
    },
    {
      "id": "e04",
      "start": 12.597,
      "end": 17.69,
      "caption": "男子大学生が\n[[デート]]を体験",
      "narration": "男子大学生が、デートの物語を読んだり、短いデートをしたりしました。",
      "audioSec": 5.053,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.19,
              2.09
            ]
          }
        ],
        "place": "campus_noticeboard_hall"
      }
    },
    {
      "id": "e05",
      "start": 17.69,
      "end": 24.103,
      "caption": "相手の女性は\n[[二通り]]",
      "narration": "相手の女性は、二通り。気持ちを見せてくれる人と、そっけなくて、つかみどころのない人。",
      "audioSec": 6.373,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.12,
              2.02
            ]
          }
        ],
        "place": "speed_date_round_tables"
      },
      "stat": {
        "big": "相手は2通り",
        "lines": [
          "気持ちを見せる人",
          "そっけない人"
        ]
      }
    },
    {
      "id": "e06",
      "start": 24.103,
      "end": 27.831,
      "caption": "つれない人には\n[[追いかけたい]]気持ち",
      "narration": "つれない人には、追いかけたい気持ちが、強くなりました。",
      "audioSec": 3.688,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.05,
              1.95
            ]
          }
        ],
        "place": "cinema_lobby_popcorn"
      }
    },
    {
      "id": "e07",
      "start": 27.831,
      "end": 32.448,
      "caption": "でも[[好感]]は\n見せてくれる人が上",
      "narration": "でも、好感は、気持ちを見せてくれる人のほうが、高かったのです。",
      "audioSec": 4.577,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.98,
              1.88
            ]
          }
        ],
        "place": "riverside_bike_path"
      }
    },
    {
      "id": "e08",
      "start": 32.448,
      "end": 37.415,
      "caption": "追いかけたくなるのは\n[[もともと気に入った]]人だけ",
      "narration": "ただし、追いかけたくなったのは、もともと、その人を気に入っていた人だけ。",
      "audioSec": 4.927,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.91,
              1.81
            ]
          }
        ],
        "place": "flower_market_morning"
      }
    },
    {
      "id": "e09",
      "start": 37.415,
      "end": 44.175,
      "caption": "たまたま会った相手は\n[[両方下がった]]",
      "narration": "たまたま、割り当てられた相手では、つれないと、追いかけたい気持ちも、好感も、下がりました。",
      "audioSec": 6.72,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.84,
              1.74
            ]
          }
        ],
        "place": "bus_stop_dusk"
      }
    },
    {
      "id": "e10",
      "start": 44.175,
      "end": 49.213,
      "caption": "[[ドキドキ]]と\n[[心地いい]]は別",
      "narration": "つまり、焦らされるドキドキと、一緒にいて心地いいは、別かもしれません。",
      "audioSec": 4.999,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.77,
              1.67
            ]
          }
        ],
        "place": "arcade_claw_machines"
      }
    },
    {
      "id": "e11",
      "start": 49.213,
      "end": 54.453,
      "caption": "追いかけたい時は\n[[少し立ち止まる]]",
      "narration": "ひとつの提案として、追いかけたい気持ちが強いときは、少し、立ち止まる。",
      "audioSec": 5.199,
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
        "place": "tea_room_garden_walk"
      }
    },
    {
      "id": "e12",
      "start": 54.453,
      "end": 58.619,
      "caption": "会ったあと\n[[ほっとした？]][[疲れた？]]",
      "narration": "会ったあとに、ほっとしたか、疲れたか、思い返してみる。",
      "audioSec": 4.126,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.63,
              1.53
            ]
          }
        ],
        "place": "bedroom_window_night"
      }
    },
    {
      "id": "e13",
      "start": 58.619,
      "end": 61.821,
      "caption": "ただし\n[[男子大学生]]の結果",
      "narration": "ただし、これは、男子大学生の結果です。",
      "audioSec": 3.162,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.56,
              1.46
            ]
          }
        ],
        "place": "university_courtyard_fountain"
      }
    },
    {
      "id": "e14",
      "start": 61.821,
      "end": 64.974,
      "caption": "駆け引きを\n[[すすめる]]意味ではない",
      "narration": "駆け引きを、すすめる、という意味でもありません。",
      "audioSec": 3.113,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.49,
              1.39
            ]
          }
        ],
        "place": "chess_plaza_park"
      }
    },
    {
      "id": "e15",
      "start": 64.974,
      "end": 69.513,
      "caption": "実験の中の\n[[短い出会い]]",
      "narration": "実験の中の、短い出会いで、恋人どうしの結果ではありません。",
      "audioSec": 4.5,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.42,
              1.32
            ]
          }
        ],
        "place": "lab_corridor_posters"
      }
    },
    {
      "id": "e16",
      "start": 69.513,
      "end": 74.61,
      "caption": "[[ドキドキ]]？\n[[安心]]？",
      "narration": "あなたは、追いかけたくなる人と、安心できる人、どちらに惹かれますか？",
      "audioSec": 5.056,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.35,
              1.25
            ]
          }
        ],
        "place": "two_doors_hallway"
      }
    },
    {
      "id": "e17",
      "start": 74.61,
      "end": 76.764,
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
        "place": "hot_spring_street_evening"
      }
    },
    {
      "id": "e18",
      "start": 76.764,
      "end": 80.304,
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
        "place": "night_ferry_deck"
      }
    }
  ]
};
