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
  "title": "彼を理想に近いと見る人は、満足が下がりにくい？新婚夫婦3年の研究",
  "fps": 30,
  "durationSec": 98.319,
  "pairCount": 10,
  "matchStart": 0.2,
  "matchEnd": 2.6,
  "note": "心理学の研究の紹介です(個人差があります)",
  "sources": [
    "Murray, Griffin, Derrick, Harris, Aloni & Leder (2011) Tempting fate or inviting happiness? Unrealistic idealization prevents the decline of marital satisfaction. Psychological Science, 22, 619-626 (PMCの著者原稿で確認)"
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
      "t": 8.544,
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
      "t": 8.578,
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
      "t": 13.862,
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
      "t": 13.896,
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
      "t": 19.239,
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
      "t": 19.273,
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
      "t": 23.336,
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
      "t": 23.37,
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
      "t": 29.413,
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
      "t": 29.447,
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
      "t": 34.346,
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
      "t": 34.38,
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
      "t": 40.518,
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
      "t": 40.552,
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
      "t": 44.307,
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
      "t": 44.341,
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
      "t": 49.688,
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
      "t": 49.722,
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
      "t": 54.755,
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
      "t": 54.789,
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
      "t": 63.116,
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
      "t": 63.15,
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
      "t": 67.517,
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
      "t": 67.551,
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
      "t": 74.683,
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
      "t": 74.717,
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
      "t": 80.525,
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
      "t": 80.559,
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
      "t": 86.425,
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
      "t": 86.459,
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
      "t": 92.591,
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
      "t": 92.625,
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
      "t": 94.745,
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
      "t": 94.779,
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
      "t": 98.285,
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
      "end": 8.578,
      "caption": "付き合って\n数か月、[[冷めてきた]]？",
      "narration": "付き合って、数か月。彼の、見えなかった部分が見えて、なんだか、冷めてきた。そんなこと、ありませんか？",
      "audioSec": 8.498,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.4,
              2.3
            ]
          }
        ],
        "place": "genkan_shoes_evening"
      }
    },
    {
      "id": "e02",
      "start": 8.578,
      "end": 13.896,
      "caption": "実は[[見方]]で\n先が変わるかも",
      "narration": "実は、彼を、どう見るかで、その先の満足が、変わるかもしれません。",
      "audioSec": 5.278,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.33,
              2.23
            ]
          }
        ],
        "place": "lakeside_boat_dock"
      }
    },
    {
      "id": "e03",
      "start": 13.896,
      "end": 19.273,
      "caption": "新婚の夫婦を\n[[3年]]追った研究",
      "narration": "そんな研究があります。結婚したばかりの夫婦を、三年間、追いかけました。",
      "audioSec": 5.337,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.26,
              2.16
            ]
          }
        ],
        "place": "chapel_garden_white"
      }
    },
    {
      "id": "e04",
      "start": 19.273,
      "end": 23.37,
      "caption": "対象は\n[[222組]]",
      "narration": "対象は、二百二十二組の、結婚したばかりの夫婦です。",
      "audioSec": 4.057,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.19,
              2.09
            ]
          }
        ],
        "place": "registry_office_steps"
      },
      "stat": {
        "big": "222組",
        "lines": [
          "結婚2〜6か月の夫婦",
          "約3年・半年ごとに調査"
        ]
      }
    },
    {
      "id": "e05",
      "start": 23.37,
      "end": 29.447,
      "caption": "パートナーは\n[[理想に近い]]？",
      "narration": "自分の理想の相手と、今のパートナーが、どれくらい近いと感じるかを、答えてもらいました。",
      "audioSec": 6.037,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.12,
              2.02
            ]
          }
        ],
        "place": "fitting_room_boutique"
      }
    },
    {
      "id": "e06",
      "start": 29.447,
      "end": 34.38,
      "caption": "満足は\n[[だんだん下がる]]",
      "narration": "全体では、結婚への満足は、時間とともに、下がっていきました。",
      "audioSec": 4.892,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.05,
              1.95
            ]
          }
        ],
        "place": "ginkgo_leaf_avenue"
      }
    },
    {
      "id": "e07",
      "start": 34.38,
      "end": 40.552,
      "caption": "でも[[理想に近い]]と\n見る人は",
      "narration": "ところが、最初から、相手を理想に近いと見ていた人は、満足がほとんど下がりませんでした。",
      "audioSec": 6.132,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.98,
              1.88
            ]
          }
        ],
        "place": "hot_air_balloon_field"
      }
    },
    {
      "id": "e08",
      "start": 40.552,
      "end": 44.341,
      "caption": "そう見ない人は\n[[大きく下がった]]",
      "narration": "そう見ていなかった人は、満足が、大きく下がりました。",
      "audioSec": 3.749,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.91,
              1.81
            ]
          }
        ],
        "place": "empty_playground_dusk"
      }
    },
    {
      "id": "e09",
      "start": 44.341,
      "end": 49.722,
      "caption": "[[相手から]]\n理想に見られても",
      "narration": "さらに、相手から理想に近いと見られている人も、下がり方が、ゆるやかでした。",
      "audioSec": 5.341,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.84,
              1.74
            ]
          }
        ],
        "place": "portrait_gallery_wall"
      }
    },
    {
      "id": "e10",
      "start": 49.722,
      "end": 54.789,
      "caption": "性格や気分を\n考えても[[同じ]]",
      "narration": "自己肯定感や、落ち込みやすさなどを考えに入れても、同じ傾向でした。",
      "audioSec": 5.028,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.77,
              1.67
            ]
          }
        ],
        "place": "pottery_wheel_atelier"
      }
    },
    {
      "id": "e11",
      "start": 54.789,
      "end": 63.15,
      "caption": "欠点が見えたら\n[[いいところ]]も",
      "narration": "たとえば、彼の欠点が見えたとき。同時に、いいところも、ひとつ思い出してみる。これは、制作側の提案です。",
      "audioSec": 8.321,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.7,
              1.6
            ]
          }
        ],
        "place": "balcony_herb_garden"
      }
    },
    {
      "id": "e12",
      "start": 63.15,
      "end": 67.551,
      "caption": "男性は\n[[尊敬]]されると",
      "narration": "彼は、尊敬されていると感じると、がんばれる、と言われます。",
      "audioSec": 4.361,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.63,
              1.53
            ]
          }
        ],
        "place": "garage_workshop_night"
      }
    },
    {
      "id": "e13",
      "start": 67.551,
      "end": 74.717,
      "caption": "[[新婚]]の夫婦の結果",
      "narration": "ただし、これは、結婚したばかりの夫婦の研究です。付き合って数か月の二人の結果では、ありません。",
      "audioSec": 7.126,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.56,
              1.46
            ]
          }
        ],
        "place": "snow_cabin_window"
      }
    },
    {
      "id": "e14",
      "start": 74.717,
      "end": 80.559,
      "caption": "[[原因]]とは\n言い切れない",
      "narration": "理想に見ることが、原因とは、言い切れません。ほかの理由が、あるかもしれません。",
      "audioSec": 5.802,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.49,
              1.39
            ]
          }
        ],
        "place": "signpost_crossroads_dusk"
      }
    },
    {
      "id": "e15",
      "start": 80.559,
      "end": 86.459,
      "caption": "[[個人差]]あり",
      "narration": "欠点に目をつぶる、という意味ではありません。人や場面で、結果は変わるかもしれません。",
      "audioSec": 5.86,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.42,
              1.32
            ]
          }
        ],
        "place": "library_study_corner"
      }
    },
    {
      "id": "e16",
      "start": 86.459,
      "end": 92.625,
      "caption": "先に目に入るのは？",
      "narration": "あなたは、彼の、いいところと、気になるところ、どちらが先に、目に入りますか？",
      "audioSec": 6.126,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.35,
              1.25
            ]
          }
        ],
        "place": "record_listening_bar"
      }
    },
    {
      "id": "e17",
      "start": 92.625,
      "end": 94.779,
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
        "place": "shrine_lantern_year_end"
      }
    },
    {
      "id": "e18",
      "start": 94.779,
      "end": 98.319,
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
        "place": "countdown_clock_square"
      }
    }
  ]
};
