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
  "title": "嫌なことがあった日、ハグは？",
  "fps": 30,
  "durationSec": 85.521,
  "pairCount": 10,
  "matchStart": 0.2,
  "matchEnd": 2.6,
  "note": "心理学の研究の紹介です(個人差があります)",
  "sources": [
    "Murphy, Janicki-Deverts & Cohen (2018) Receiving a hug is associated with the attenuation of negative mood that occurs on days with interpersonal conflict. PLoS ONE, 13(10), e0203522 (PMC本文で確認)"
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
      "t": 4.382,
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
      "t": 4.416,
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
      "t": 11.359,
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
      "t": 11.393,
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
      "t": 15.962,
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
      "t": 15.996,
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
      "t": 20.383,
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
      "t": 20.417,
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
      "t": 26.656,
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
      "t": 26.69,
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
      "t": 31.822,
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
      "t": 31.856,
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
      "t": 37.989,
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
      "t": 38.023,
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
      "t": 42.359,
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
      "t": 42.393,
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
      "t": 49.051,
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
      "t": 49.085,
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
      "t": 53.168,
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
      "t": 53.202,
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
      "t": 59.127,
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
      "t": 59.161,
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
      "t": 61.983,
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
      "t": 62.017,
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
      "t": 66.105,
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
      "t": 66.139,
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
      "t": 70.142,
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
      "t": 70.176,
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
      "t": 73.814,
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
      "t": 73.848,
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
      "t": 77.625,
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
      "t": 77.659,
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
      "t": 82.432,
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
      "t": 82.466,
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
      "t": 85.487,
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
      "end": 4.416,
      "caption": "嫌なことがあった日\n[[ハグ]]で変わる？",
      "narration": "嫌なことがあった日、ハグされると、気持ちは変わると思いますか？",
      "audioSec": 4.336,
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
        "place": "bus_shelter_drizzle"
      }
    },
    {
      "id": "e02",
      "start": 4.416,
      "end": 11.393,
      "caption": "[[ハグ]]された日は\n落ち込みが小さめ",
      "narration": "実は、嫌なことがあった日でも、ハグされた日は、気分の落ち込みが小さめだった、という研究があります。",
      "audioSec": 6.937,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.33,
              2.23
            ]
          }
        ],
        "place": "office_copy_room"
      }
    },
    {
      "id": "e03",
      "start": 11.393,
      "end": 15.996,
      "caption": "対象は[[404人]]\n18〜55歳の大人",
      "narration": "調べたのは、十八歳から五十五歳の、四百四人の大人です。",
      "audioSec": 4.563,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.26,
              2.1599999999999997
            ]
          }
        ],
        "place": "phone_booth_night"
      },
      "stat": {
        "big": "404人",
        "lines": [
          "18〜55歳の健康な大人"
        ]
      }
    },
    {
      "id": "e04",
      "start": 15.996,
      "end": 20.417,
      "caption": "夜に電話で\n[[14日間]]聞き取り",
      "narration": "毎晩、電話で、十四日間、その日のことを聞きました。",
      "audioSec": 4.381,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.19,
              2.09
            ]
          }
        ],
        "place": "stationery_calendar_shop"
      }
    },
    {
      "id": "e05",
      "start": 20.417,
      "end": 26.69,
      "caption": "[[揉め事]]と[[ハグ]]と\n[[気分]]を答える",
      "narration": "その日、誰かと揉めたか、誰かにハグされたか、そして気分を、答えてもらいました。",
      "audioSec": 6.233,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.12,
              2.0199999999999996
            ]
          }
        ],
        "place": "meeting_room_glass"
      }
    },
    {
      "id": "e06",
      "start": 26.69,
      "end": 31.856,
      "caption": "揉めた日は\n[[気分が下がった]]",
      "narration": "揉め事があった日は、嫌な気分が強くなり、前向きな気分は下がっていました。",
      "audioSec": 5.126,
      "cafe": {
        "pairs": [
          {
            "gap": [
              2.05,
              1.9499999999999997
            ]
          }
        ],
        "place": "office_lift_lobby"
      }
    },
    {
      "id": "e07",
      "start": 31.856,
      "end": 38.023,
      "caption": "でも[[ハグ]]された日は\n落ち込みが小さめ",
      "narration": "けれど、揉め事があった日でも、ハグされた日は、嫌な気分の増え方が、小さめでした。",
      "audioSec": 6.127,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.98,
              1.88
            ]
          }
        ],
        "place": "genkan_doorway"
      },
      "stat": {
        "big": "ハグで小さめ",
        "lines": [
          "揉め事があった日の、嫌な気分の増え方"
        ]
      }
    },
    {
      "id": "e08",
      "start": 38.023,
      "end": 42.393,
      "caption": "前向きな気分の\n下がり方も[[小さめ]]",
      "narration": "前向きな気分の下がり方も、ハグされた日のほうが、小さめでした。",
      "audioSec": 4.33,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.91,
              1.8099999999999998
            ]
          }
        ],
        "place": "living_room_sofa"
      }
    },
    {
      "id": "e09",
      "start": 42.393,
      "end": 49.085,
      "caption": "[[次の日]]も\n差が出た",
      "narration": "さらに、揉め事があって、ハグがなかった日は、次の日も、嫌な気分が残りやすい傾向でした。",
      "audioSec": 6.652,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.8399999999999999,
              1.7399999999999998
            ]
          }
        ],
        "place": "bedroom_morning_light"
      }
    },
    {
      "id": "e10",
      "start": 49.085,
      "end": 53.202,
      "caption": "男性も女性も\n[[同じ傾向]]",
      "narration": "この傾向は、男性でも女性でも、同じようにみられました。",
      "audioSec": 4.077,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.7699999999999998,
              1.6699999999999997
            ]
          }
        ],
        "place": "balcony_night_rail"
      }
    },
    {
      "id": "e11",
      "start": 53.202,
      "end": 59.161,
      "caption": "嫌なことがあった日は\n[[ハグしていい？]]",
      "narration": "ひとつの提案として、嫌なことがあった日は、ハグしていい？と、聞いてみましょう。",
      "audioSec": 5.919,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.6999999999999997,
              1.5999999999999996
            ],
            "hearts": true
          }
        ],
        "place": "riverside_footbridge"
      }
    },
    {
      "id": "e12",
      "start": 59.161,
      "end": 62.017,
      "caption": "ただし\n[[全体の傾向]]",
      "narration": "ただし、これは、全体の傾向です。",
      "audioSec": 2.816,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.63,
              1.5299999999999998
            ]
          }
        ],
        "place": "bookstore_aisle_night"
      }
    },
    {
      "id": "e13",
      "start": 62.017,
      "end": 66.139,
      "caption": "[[誰から]]のハグかは\n調べていない",
      "narration": "誰からのハグかは、調べていません。恋人とは限りません。",
      "audioSec": 4.082,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.5599999999999998,
              1.4599999999999997
            ]
          }
        ],
        "place": "coin_laundry_window"
      }
    },
    {
      "id": "e14",
      "start": 66.139,
      "end": 70.176,
      "caption": "ハグが[[原因]]とは\n言い切れない",
      "narration": "ハグのおかげで気分が良くなった、と言い切ることは、できません。",
      "audioSec": 3.997,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.4899999999999998,
              1.3899999999999997
            ]
          }
        ],
        "place": "convenience_store_night"
      }
    },
    {
      "id": "e15",
      "start": 70.176,
      "end": 73.848,
      "caption": "揉め事の[[大きさ]]や\nハグの[[長さ]]も不明",
      "narration": "揉め事の大きさや、ハグの長さも、調べていません。",
      "audioSec": 3.633,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.42,
              1.3199999999999998
            ]
          }
        ],
        "place": "umbrella_shop"
      }
    },
    {
      "id": "e16",
      "start": 73.848,
      "end": 77.659,
      "caption": "健康な大人の\n[[自己申告]]",
      "narration": "対象は、健康な大人で、電話での自己申告です。",
      "audioSec": 3.77,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.3499999999999999,
              1.2499999999999998
            ]
          }
        ],
        "place": "tea_house_garden"
      }
    },
    {
      "id": "e17",
      "start": 77.659,
      "end": 82.466,
      "caption": "嫌な日、何に\n[[ほっと]]する？",
      "narration": "あなたは、嫌なことがあった日、何をしてもらうと、ほっとしますか？",
      "audioSec": 4.767,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.2799999999999998,
              1.1799999999999997
            ]
          }
        ],
        "place": "ramen_cart_night"
      }
    },
    {
      "id": "e18",
      "start": 82.466,
      "end": 85.521,
      "caption": "[[コメント]]で教えてね",
      "narration": "コメントで、教えてくださいね。",
      "audioSec": 2.114,
      "cafe": {
        "pairs": [
          {
            "gap": [
              1.2099999999999997,
              1.1099999999999997
            ]
          }
        ],
        "place": "snowy_lamp_street"
      }
    }
  ]
};
