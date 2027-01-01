const words = [
  {
    "id": 14,
    "jp": "わたし",
    "kana": "わたし",
    "en": "I / me",
    "pos": "Noun",
    "roma": "watashi",
    "example": "わたしは学生です。",
    "translation": "I am a student.",
    "units": [
      "わ",
      "た",
      "し"
    ],
    "ends": [
      0.716,
      1.466,
      2.171
    ],
    "exampleRoma": "Watashi wa gakusei desu.",
    "exampleReading": "わたしは学生[がくせい]です。",
    "wordReading": "わたし",
    "nativeSpeed": {
      "word": 0.75,
      "example": 0.75,
      "spell": 0.65
    }
  },
  {
    "id": 15,
    "jp": "あなた",
    "kana": "あなた",
    "en": "you",
    "pos": "Noun",
    "roma": "anata",
    "example": "あなたは先生ですか。",
    "translation": "Are you a teacher?",
    "units": [
      "あ",
      "な",
      "た"
    ],
    "ends": [
      0.657,
      1.375,
      2.125
    ],
    "exampleRoma": "Anata wa sensei desu ka?",
    "exampleReading": "あなたは先生[せんせい]ですか。",
    "wordReading": "あなた",
    "nativeSpeed": {
      "word": 0.75,
      "example": 0.75,
      "spell": 0.65
    }
  },
  {
    "id": 16,
    "jp": "(お)国",
    "kana": "(お)くに",
    "en": "(your) country",
    "pos": "Noun",
    "roma": "(o)kuni",
    "example": "お国はどちらですか。",
    "translation": "Where are you from?",
    "units": [
      "お",
      "く",
      "に"
    ],
    "ends": [
      0.648,
      1.285,
      1.883
    ],
    "exampleRoma": "Okuni wa dochira desu ka?",
    "exampleReading": "お国[くに]はどちらですか。",
    "wordReading": "(お)国[くに]",
    "nativeSpeed": {
      "word": 0.75,
      "example": 0.75,
      "spell": 0.65
    }
  },
  {
    "id": 17,
    "jp": "(お)名前",
    "kana": "(お)なまえ",
    "en": "(your) name",
    "pos": "Noun",
    "roma": "(o)namae",
    "example": "お名前は何ですか。",
    "translation": "What’s your name?",
    "units": [
      "お",
      "な",
      "ま",
      "え"
    ],
    "ends": [
      0.648,
      1.366,
      2.084,
      2.758
    ],
    "exampleRoma": "Onamae wa nan desu ka?",
    "exampleReading": "お名前[なまえ]は何[なん]ですか。",
    "wordReading": "(お)名前[なまえ]",
    "nativeSpeed": {
      "word": 0.75,
      "example": 0.75,
      "spell": 0.65
    }
  },
  {
    "id": 18,
    "jp": "会社",
    "kana": "かいしゃ",
    "en": "company",
    "pos": "Noun",
    "roma": "kaisha",
    "example": "会社に行きます。",
    "translation": "I’m going to the office.",
    "units": [
      "か",
      "い",
      "しゃ"
    ],
    "ends": [
      0.724,
      1.257,
      2.082
    ],
    "exampleRoma": "Kaisha ni ikimasu.",
    "exampleReading": "会社[かいしゃ]に行[い]きます。",
    "wordReading": "会社[かいしゃ]",
    "nativeSpeed": {
      "word": 0.75,
      "example": 0.75,
      "spell": 0.65
    }
  },
  {
    "id": 19,
    "jp": "学校",
    "kana": "がっこう",
    "en": "school",
    "pos": "Noun",
    "roma": "gakkō",
    "example": "学校はここです。",
    "translation": "The school is here.",
    "units": [
      "がっ",
      "こ",
      "う"
    ],
    "ends": [
      0.597,
      1.318,
      1.877
    ],
    "exampleRoma": "Gakkō wa koko desu.",
    "exampleReading": "学校[がっこう]はここです。",
    "wordReading": "学校[がっこう]",
    "nativeSpeed": {
      "word": 0.75,
      "example": 0.75,
      "spell": 0.65
    }
  },
  {
    "id": 20,
    "jp": "コンビニ",
    "kana": "コンビニ",
    "en": "convenience store",
    "pos": "Noun",
    "roma": "konbini",
    "example": "コンビニで水を買います。",
    "translation": "I buy water at the convenience store.",
    "units": [
      "コ",
      "ン",
      "ビ",
      "ニ"
    ],
    "ends": [
      0.721,
      1.196,
      1.765,
      2.362
    ],
    "exampleRoma": "Konbini de mizu o kaimasu.",
    "exampleReading": "コンビニで水[みず]を買[か]います。",
    "wordReading": "コンビニ",
    "nativeSpeed": {
      "word": 0.75,
      "example": 0.75,
      "spell": 0.65
    }
  },
  {
    "id": 21,
    "jp": "サービス",
    "kana": "サービス",
    "en": "service",
    "pos": "Noun",
    "roma": "sābisu",
    "example": "サービスがいいです。",
    "translation": "The service is good.",
    "units": [
      "サー",
      "ビ",
      "ス"
    ],
    "ends": [
      0.967,
      1.535,
      2.229
    ],
    "exampleRoma": "Sābisu ga ii desu.",
    "exampleReading": "サービスがいいです。",
    "wordReading": "サービス",
    "nativeSpeed": {
      "word": 0.75,
      "example": 0.75,
      "spell": 0.65
    }
  },
  {
    "id": 22,
    "jp": "しごと",
    "kana": "しごと",
    "en": "work / job",
    "pos": "Noun",
    "roma": "shigoto",
    "example": "今日はしごとです。",
    "translation": "I have work today.",
    "units": [
      "し",
      "ご",
      "と"
    ],
    "ends": [
      0.705,
      1.408,
      2.131
    ],
    "exampleRoma": "Kyō wa shigoto desu.",
    "exampleReading": "今日[きょう]はしごとです。",
    "wordReading": "しごと",
    "nativeSpeed": {
      "word": 0.75,
      "example": 0.75,
      "spell": 0.65
    }
  },
  {
    "id": 23,
    "jp": "社員",
    "kana": "しゃいん",
    "en": "employee",
    "pos": "Noun",
    "roma": "shain",
    "example": "この会社の社員です。",
    "translation": "I’m an employee of this company.",
    "units": [
      "しゃ",
      "い",
      "ん"
    ],
    "ends": [
      0.825,
      1.359,
      1.834
    ],
    "exampleRoma": "Kono kaisha no shain desu.",
    "exampleReading": "この会社[かいしゃ]の社員[しゃいん]です。",
    "wordReading": "社員[しゃいん]",
    "nativeSpeed": {
      "word": 0.75,
      "example": 0.75,
      "spell": 0.65
    }
  },
  {
    "id": 24,
    "jp": "大学",
    "kana": "だいがく",
    "en": "university",
    "pos": "Noun",
    "roma": "daigaku",
    "example": "大学で勉強します。",
    "translation": "I study at university.",
    "units": [
      "だ",
      "い",
      "が",
      "く"
    ],
    "ends": [
      0.697,
      1.231,
      1.933,
      2.57
    ],
    "exampleRoma": "Daigaku de benkyō shimasu.",
    "exampleReading": "大学[だいがく]で勉強[べんきょう]します。",
    "wordReading": "大学[だいがく]",
    "nativeSpeed": {
      "word": 0.75,
      "example": 0.75,
      "spell": 0.65
    }
  },
  {
    "id": 25,
    "jp": "店員",
    "kana": "てんいん",
    "en": "shop assistant",
    "pos": "Noun",
    "roma": "ten'in",
    "example": "店員に聞きます。",
    "translation": "I’ll ask the shop assistant.",
    "units": [
      "て",
      "ん",
      "い",
      "ん"
    ],
    "ends": [
      0.715,
      1.19,
      1.724,
      2.199
    ],
    "exampleRoma": "Ten'in ni kikimasu.",
    "exampleReading": "店員[てんいん]に聞[き]きます。",
    "wordReading": "店員[てんいん]",
    "nativeSpeed": {
      "word": 0.75,
      "example": 0.75,
      "spell": 0.65
    }
  },
  {
    "id": 26,
    "jp": "びょういん",
    "kana": "びょういん",
    "en": "hospital",
    "pos": "Noun",
    "roma": "byōin",
    "example": "びょういんに行きます。",
    "translation": "I’m going to the hospital.",
    "units": [
      "びょ",
      "う",
      "い",
      "ん"
    ],
    "ends": [
      0.698,
      1.257,
      1.791,
      2.266
    ],
    "exampleRoma": "Byōin ni ikimasu.",
    "exampleReading": "びょういんに行[い]きます。",
    "wordReading": "びょういん",
    "nativeSpeed": {
      "word": 0.75,
      "example": 0.75,
      "spell": 0.65
    }
  },
  {
    "id": 27,
    "jp": "日本語",
    "kana": "にほんご",
    "en": "Japanese (language)",
    "pos": "Noun",
    "roma": "nihongo",
    "example": "日本語を勉強します。",
    "translation": "I study Japanese.",
    "units": [
      "に",
      "ほ",
      "ん",
      "ご"
    ],
    "ends": [
      0.598,
      1.336,
      1.812,
      2.515
    ],
    "exampleRoma": "Nihongo o benkyō shimasu.",
    "exampleReading": "日本語[にほんご]を勉強[べんきょう]します。",
    "wordReading": "日本語[にほんご]",
    "nativeSpeed": {
      "word": 0.75,
      "example": 0.75,
      "spell": 0.65
    }
  },
  {
    "id": 28,
    "jp": "インドネシア",
    "kana": "インドネシア",
    "en": "Indonesia",
    "pos": "Noun",
    "roma": "Indoneshia",
    "example": "インドネシアから来ました。",
    "translation": "I came from Indonesia.",
    "units": [
      "イ",
      "ン",
      "ド",
      "ネ",
      "シ",
      "ア"
    ],
    "ends": [
      0.534,
      1.009,
      1.711,
      2.43,
      3.135,
      3.793
    ],
    "exampleRoma": "Indoneshia kara kimashita.",
    "exampleReading": "インドネシアから来[き]ました。",
    "wordReading": "インドネシア",
    "nativeSpeed": {
      "word": 0.75,
      "example": 0.75,
      "spell": 0.65
    }
  },
  {
    "id": 29,
    "jp": "フィリピン",
    "kana": "フィリピン",
    "en": "Philippines",
    "pos": "Noun",
    "roma": "Firipin",
    "example": "フィリピンに行きます。",
    "translation": "I’m going to the Philippines.",
    "units": [
      "フィ",
      "リ",
      "ピ",
      "ン"
    ],
    "ends": [
      0.625,
      1.216,
      1.802,
      2.277
    ],
    "exampleRoma": "Firipin ni ikimasu.",
    "exampleReading": "フィリピンに行[い]きます。",
    "wordReading": "フィリピン",
    "nativeSpeed": {
      "word": 0.75,
      "example": 0.75,
      "spell": 0.65
    }
  },
  {
    "id": 30,
    "jp": "どうぞ",
    "kana": "どうぞ",
    "en": "please",
    "pos": "Adverb",
    "roma": "dōzo",
    "example": "どうぞ、こちらへ。",
    "translation": "This way, please.",
    "units": [
      "ど",
      "う",
      "ぞ"
    ],
    "ends": [
      0.701,
      1.261,
      2.015
    ],
    "exampleRoma": "Dōzo, kochira e.",
    "exampleReading": "どうぞ、こちらへ。",
    "wordReading": "どうぞ",
    "nativeSpeed": {
      "word": 0.75,
      "example": 0.75,
      "spell": 0.65
    }
  },
  {
    "id": 31,
    "jp": "よろしく",
    "kana": "よろしく",
    "en": "Nice to meet you.",
    "pos": "Adverb",
    "roma": "yoroshiku",
    "example": "どうぞよろしく。",
    "translation": "Nice to meet you.",
    "units": [
      "よ",
      "ろ",
      "し",
      "く"
    ],
    "ends": [
      0.722,
      1.436,
      2.141,
      2.778
    ],
    "exampleRoma": "Dōzo yoroshiku.",
    "exampleReading": "どうぞよろしく。",
    "wordReading": "よろしく",
    "nativeSpeed": {
      "word": 0.75,
      "example": 0.75,
      "spell": 0.65
    }
  },
  {
    "id": 32,
    "jp": "おねがいします",
    "kana": "おねがいします",
    "en": "please / I'd like to",
    "pos": "Verb",
    "roma": "onegaishimasu",
    "example": "水をおねがいします。",
    "translation": "Water, please.",
    "units": [
      "お",
      "ね",
      "が",
      "い",
      "し",
      "ま",
      "す"
    ],
    "ends": [
      0.648,
      1.368,
      2.07,
      2.603,
      3.309,
      4.027,
      4.721
    ],
    "exampleRoma": "Mizu o onegaishimasu.",
    "exampleReading": "水[みず]をおねがいします。",
    "wordReading": "おねがいします",
    "nativeSpeed": {
      "word": 0.75,
      "example": 0.75,
      "spell": 0.65
    }
  },
  {
    "id": 33,
    "jp": "～です",
    "kana": "～です",
    "en": "am/is/are",
    "pos": "Expression",
    "roma": "～desu",
    "example": "学生です。",
    "translation": "I’m a student.",
    "units": [
      "で",
      "す"
    ],
    "ends": [
      0.61,
      1.304
    ],
    "exampleRoma": "Gakusei desu.",
    "exampleReading": "学生[がくせい]です。",
    "wordReading": "～です",
    "nativeSpeed": {
      "word": 0.75,
      "example": 0.75,
      "spell": 0.65
    }
  },
  {
    "id": 34,
    "jp": "～ですか",
    "kana": "～ですか",
    "en": "Are/Is ...?",
    "pos": "Expression",
    "roma": "～desu ka",
    "example": "学生ですか。",
    "translation": "Are you a student?",
    "units": [
      "で",
      "す",
      "か"
    ],
    "ends": [
      0.61,
      1.304,
      2.027
    ],
    "exampleRoma": "Gakusei desu ka?",
    "exampleReading": "学生[がくせい]ですか。",
    "wordReading": "～ですか",
    "nativeSpeed": {
      "word": 0.75,
      "example": 0.75,
      "spell": 0.65
    }
  },
  {
    "id": 35,
    "jp": "～じゃ ありません",
    "kana": "～じゃ ありません",
    "en": "am/is/are not ...",
    "pos": "Expression",
    "roma": "～ja arimasen",
    "example": "先生じゃありません。",
    "translation": "I’m not a teacher.",
    "units": [
      "じゃ",
      "あ",
      "り",
      "ま",
      "せ",
      "ん"
    ],
    "ends": [
      0.751,
      1.408,
      2.0,
      2.718,
      3.542,
      4.018
    ],
    "exampleRoma": "Sensei ja arimasen.",
    "exampleReading": "先生[せんせい]じゃありません。",
    "wordReading": "～じゃ ありません",
    "nativeSpeed": {
      "word": 0.75,
      "example": 0.75,
      "spell": 0.65
    }
  },
  {
    "id": 36,
    "jp": "はい",
    "kana": "はい",
    "en": "yes",
    "pos": "Expression",
    "roma": "hai",
    "example": "はい、そうです。",
    "translation": "Yes, that’s right.",
    "units": [
      "は",
      "い"
    ],
    "ends": [
      0.76,
      1.293
    ],
    "exampleRoma": "Hai, sō desu.",
    "exampleReading": "はい、そうです。",
    "wordReading": "はい",
    "nativeSpeed": {
      "word": 0.75,
      "example": 0.75,
      "spell": 0.65
    }
  },
  {
    "id": 37,
    "jp": "いいえ",
    "kana": "いいえ",
    "en": "no",
    "pos": "Expression",
    "roma": "iie",
    "example": "いいえ、ちがいます。",
    "translation": "No, that’s incorrect.",
    "units": [
      "い",
      "い",
      "え"
    ],
    "ends": [
      0.534,
      1.067,
      1.741
    ],
    "exampleRoma": "Iie, chigaimasu.",
    "exampleReading": "いいえ、ちがいます。",
    "wordReading": "いいえ",
    "nativeSpeed": {
      "word": 0.75,
      "example": 0.75,
      "spell": 0.65
    }
  },
  {
    "id": 38,
    "jp": "こんにちは",
    "kana": "こんにちは",
    "en": "Hello. / Good afternoon.",
    "pos": "Expression",
    "roma": "konnichiwa",
    "example": "先生、こんにちは。",
    "translation": "Hello, teacher.",
    "units": [
      "こ",
      "ん",
      "に",
      "ち",
      "は"
    ],
    "ends": [
      0.721,
      1.196,
      1.794,
      2.449,
      3.208
    ],
    "exampleRoma": "Sensei, konnichiwa.",
    "exampleReading": "先生[せんせい]、こんにちは。",
    "wordReading": "こんにちは",
    "nativeSpeed": {
      "word": 0.75,
      "example": 0.75,
      "spell": 0.65
    }
  },
  {
    "id": 39,
    "jp": "はじめまして",
    "kana": "はじめまして",
    "en": "Hello (first meeting).",
    "pos": "Expression",
    "roma": "hajimemashite",
    "example": "はじめまして、アリです。",
    "translation": "Nice to meet you, I’m Ali.",
    "units": [
      "は",
      "じ",
      "め",
      "ま",
      "し",
      "て"
    ],
    "ends": [
      0.76,
      1.377,
      2.096,
      2.814,
      3.52,
      4.234
    ],
    "exampleRoma": "Hajimemashite, Ari desu.",
    "exampleReading": "はじめまして、アリです。",
    "wordReading": "はじめまして",
    "nativeSpeed": {
      "word": 0.75,
      "example": 0.75,
      "spell": 0.65
    }
  },
  {
    "id": 40,
    "jp": "そうですか",
    "kana": "そうですか",
    "en": "I see.",
    "pos": "Expression",
    "roma": "sō desu ka",
    "example": "ああ、そうですか。",
    "translation": "Oh, I see.",
    "units": [
      "そ",
      "う",
      "で",
      "す",
      "か"
    ],
    "ends": [
      0.802,
      1.361,
      1.971,
      2.665,
      3.388
    ],
    "exampleRoma": "Ā, sō desu ka.",
    "exampleReading": "ああ、そうですか。",
    "wordReading": "そうですか",
    "nativeSpeed": {
      "word": 0.75,
      "example": 0.75,
      "spell": 0.65
    }
  },
  {
    "id": 41,
    "jp": "どちら",
    "kana": "どちら",
    "en": "which / where",
    "pos": "Expression",
    "roma": "dochira",
    "example": "学校はどちらですか。",
    "translation": "Where is the school?",
    "units": [
      "ど",
      "ち",
      "ら"
    ],
    "ends": [
      0.701,
      1.356,
      2.069
    ],
    "exampleRoma": "Gakkō wa dochira desu ka?",
    "exampleReading": "学校[がっこう]はどちらですか。",
    "wordReading": "どちら",
    "nativeSpeed": {
      "word": 0.75,
      "example": 0.75,
      "spell": 0.65
    }
  },
  {
    "id": 42,
    "jp": "～さん",
    "kana": "～さん",
    "en": "Mr. / Ms.",
    "pos": "Expression",
    "roma": "～san",
    "example": "田中さんですか。",
    "translation": "Are you Mr. Tanaka?",
    "units": [
      "さ",
      "ん"
    ],
    "ends": [
      0.826,
      1.302
    ],
    "exampleRoma": "Tanaka-san desu ka?",
    "exampleReading": "田中[たなか]さんですか。",
    "wordReading": "～さん",
    "nativeSpeed": {
      "word": 0.75,
      "example": 0.75,
      "spell": 0.65
    }
  },
  {
    "id": 0,
    "jp": "アメリカ",
    "kana": "アメリカ",
    "en": "The United States of America",
    "pos": "Noun",
    "roma": "Amerika",
    "example": "アメリカから来ました。",
    "translation": "I came from the United States.",
    "units": [
      "ア",
      "メ",
      "リ",
      "カ"
    ],
    "ends": [
      0.657,
      1.377,
      1.968,
      2.692
    ],
    "exampleRoma": "Amerika kara kimashita.",
    "exampleReading": "アメリカから来[き]ました。",
    "wordReading": "アメリカ",
    "nativeSpeed": {
      "word": 0.75,
      "example": 0.75,
      "spell": 0.65
    }
  },
  {
    "id": 1,
    "jp": "韓国",
    "kana": "かんこく",
    "en": "South Korea",
    "pos": "Noun",
    "roma": "Kankoku",
    "example": "韓国に行きます。",
    "translation": "I’m going to South Korea.",
    "units": [
      "か",
      "ん",
      "こ",
      "く"
    ],
    "ends": [
      0.724,
      1.199,
      1.92,
      2.557
    ],
    "exampleRoma": "Kankoku ni ikimasu.",
    "exampleReading": "韓国[かんこく]に行[い]きます。",
    "wordReading": "韓国[かんこく]",
    "nativeSpeed": {
      "word": 0.75,
      "example": 0.75,
      "spell": 0.65
    }
  },
  {
    "id": 2,
    "jp": "中国",
    "kana": "ちゅうごく",
    "en": "China",
    "pos": "Noun",
    "roma": "Chūgoku",
    "example": "中国は広いです。",
    "translation": "China is vast.",
    "units": [
      "ちゅ",
      "う",
      "ご",
      "く"
    ],
    "ends": [
      0.657,
      1.216,
      1.919,
      2.556
    ],
    "exampleRoma": "Chūgoku wa hiroi desu.",
    "exampleReading": "中国[ちゅうごく]は広[ひ]いです。",
    "wordReading": "中国[ちゅうごく]",
    "nativeSpeed": {
      "word": 0.75,
      "example": 0.75,
      "spell": 0.65
    }
  },
  {
    "id": 3,
    "jp": "日本",
    "kana": "にほん",
    "en": "Japan",
    "pos": "Noun",
    "roma": "Nihon",
    "example": "日本に住んでいます。",
    "translation": "I live in Japan.",
    "units": [
      "に",
      "ほ",
      "ん"
    ],
    "ends": [
      0.598,
      1.336,
      1.812
    ],
    "exampleRoma": "Nihon ni sunde imasu.",
    "exampleReading": "日本[にほん]に住[す]んでいます。",
    "wordReading": "日本[にほん]",
    "nativeSpeed": {
      "word": 0.75,
      "example": 0.75,
      "spell": 0.65
    }
  },
  {
    "id": 4,
    "jp": "ネパール",
    "kana": "ネパール",
    "en": "Nepal",
    "pos": "Noun",
    "roma": "Nepāru",
    "example": "ネパールから来ました。",
    "translation": "I came from Nepal.",
    "units": [
      "ネ",
      "パー",
      "ル"
    ],
    "ends": [
      0.719,
      1.581,
      2.198
    ],
    "exampleRoma": "Nepāru kara kimashita.",
    "exampleReading": "ネパールから来[き]ました。",
    "wordReading": "ネパール",
    "nativeSpeed": {
      "word": 0.75,
      "example": 0.75,
      "spell": 0.65
    }
  },
  {
    "id": 5,
    "jp": "バングラデシュ",
    "kana": "バングラデシュ",
    "en": "Bangladesh",
    "pos": "Noun",
    "roma": "Banguradeshu",
    "example": "バングラデシュの学生です。",
    "translation": "I’m a student from Bangladesh.",
    "units": [
      "バ",
      "ン",
      "グ",
      "ラ",
      "デ",
      "シュ"
    ],
    "ends": [
      0.692,
      1.167,
      1.774,
      2.486,
      3.096,
      3.802
    ],
    "exampleRoma": "Banguradeshu no gakusei desu.",
    "exampleReading": "バングラデシュの学生[がくせい]です。",
    "wordReading": "バングラデシュ",
    "nativeSpeed": {
      "word": 0.75,
      "example": 0.75,
      "spell": 0.65
    }
  },
  {
    "id": 6,
    "jp": "ブラジル",
    "kana": "ブラジル",
    "en": "Brazil",
    "pos": "Noun",
    "roma": "Burajiru",
    "example": "ブラジルに行きます。",
    "translation": "I’m going to Brazil.",
    "units": [
      "ブ",
      "ラ",
      "ジ",
      "ル"
    ],
    "ends": [
      0.597,
      1.31,
      1.927,
      2.544
    ],
    "exampleRoma": "Burajiru ni ikimasu.",
    "exampleReading": "ブラジルに行[い]きます。",
    "wordReading": "ブラジル",
    "nativeSpeed": {
      "word": 0.75,
      "example": 0.75,
      "spell": 0.65
    }
  },
  {
    "id": 7,
    "jp": "ベトナム",
    "kana": "ベトナム",
    "en": "Vietnam",
    "pos": "Noun",
    "roma": "Betonamu",
    "example": "ベトナムの料理が好きです。",
    "translation": "I like Vietnamese food.",
    "units": [
      "ベ",
      "ト",
      "ナ",
      "ム"
    ],
    "ends": [
      0.698,
      1.421,
      2.138,
      2.742
    ],
    "exampleRoma": "Betonamu no ryōri ga suki desu.",
    "exampleReading": "ベトナムの料理[りょうり]が好[す]きです。",
    "wordReading": "ベトナム",
    "nativeSpeed": {
      "word": 0.75,
      "example": 0.75,
      "spell": 0.65
    }
  },
  {
    "id": 8,
    "jp": "いしゃ",
    "kana": "いしゃ",
    "en": "doctor",
    "pos": "Noun",
    "roma": "isha",
    "example": "父はいしゃです。",
    "translation": "My father is a doctor.",
    "units": [
      "い",
      "しゃ"
    ],
    "ends": [
      0.534,
      1.359
    ],
    "exampleRoma": "Chichi wa isha desu.",
    "exampleReading": "父[ちち]はいしゃです。",
    "wordReading": "いしゃ",
    "nativeSpeed": {
      "word": 0.75,
      "example": 0.75,
      "spell": 0.65
    }
  },
  {
    "id": 9,
    "jp": "かいごし",
    "kana": "かいごし",
    "en": "caregiver",
    "pos": "Noun",
    "roma": "kaigoshi",
    "example": "母はかいごしです。",
    "translation": "My mother is a caregiver.",
    "units": [
      "か",
      "い",
      "ご",
      "し"
    ],
    "ends": [
      0.724,
      1.257,
      1.96,
      2.665
    ],
    "exampleRoma": "Haha wa kaigoshi desu.",
    "exampleReading": "母[はは]はかいごしです。",
    "wordReading": "かいごし",
    "nativeSpeed": {
      "word": 0.75,
      "example": 0.75,
      "spell": 0.65
    }
  },
  {
    "id": 10,
    "jp": "会社員",
    "kana": "かいしゃいん",
    "en": "company employee",
    "pos": "Noun",
    "roma": "kaishain",
    "example": "あには会社員です。",
    "translation": "My older brother is a company employee.",
    "units": [
      "か",
      "い",
      "しゃ",
      "い",
      "ん"
    ],
    "ends": [
      0.724,
      1.257,
      2.082,
      2.616,
      3.091
    ],
    "exampleRoma": "Ani wa kaishain desu.",
    "exampleReading": "あには会社員[かいしゃいん]です。",
    "wordReading": "会社員[かいしゃいん]",
    "nativeSpeed": {
      "word": 0.75,
      "example": 0.75,
      "spell": 0.65
    }
  },
  {
    "id": 11,
    "jp": "学生",
    "kana": "がくせい",
    "en": "student",
    "pos": "Noun",
    "roma": "gakusei",
    "example": "わたしは学生です。",
    "translation": "I’m a student.",
    "units": [
      "が",
      "く",
      "せ",
      "い"
    ],
    "ends": [
      0.702,
      1.339,
      2.163,
      2.697
    ],
    "exampleRoma": "Watashi wa gakusei desu.",
    "exampleReading": "わたしは学生[がくせい]です。",
    "wordReading": "学生[がくせい]",
    "nativeSpeed": {
      "word": 0.75,
      "example": 0.75,
      "spell": 0.65
    }
  },
  {
    "id": 12,
    "jp": "けいさつかん",
    "kana": "けいさつかん",
    "en": "police officer",
    "pos": "Noun",
    "roma": "keisatsukan",
    "example": "あねはけいさつかんです。",
    "translation": "My older sister is a police officer.",
    "units": [
      "け",
      "い",
      "さ",
      "つ",
      "か",
      "ん"
    ],
    "ends": [
      0.735,
      1.269,
      2.095,
      2.754,
      3.477,
      3.953
    ],
    "exampleRoma": "Ane wa keisatsukan desu.",
    "exampleReading": "あねはけいさつかんです。",
    "wordReading": "けいさつかん",
    "nativeSpeed": {
      "word": 0.75,
      "example": 0.75,
      "spell": 0.65
    }
  },
  {
    "id": 13,
    "jp": "先生",
    "kana": "せんせい",
    "en": "teacher",
    "pos": "Noun",
    "roma": "sensei",
    "example": "田中さんは先生です。",
    "translation": "Tanaka is a teacher.",
    "units": [
      "せ",
      "ん",
      "せ",
      "い"
    ],
    "ends": [
      0.824,
      1.3,
      2.124,
      2.657
    ],
    "exampleRoma": "Tanaka-san wa sensei desu.",
    "exampleReading": "田中[たなか]さんは先生[せんせい]です。",
    "wordReading": "先生[せんせい]",
    "nativeSpeed": {
      "word": 0.75,
      "example": 0.75,
      "spell": 0.65
    }
  },
  {
    "id": 43,
    "jp": "子ども",
    "kana": "こども",
    "en": "child",
    "pos": "Noun",
    "roma": "kodomo",
    "example": "子どもがいます。",
    "translation": "I have a child.",
    "units": [
      "こ",
      "ど",
      "も"
    ],
    "ends": [
      0.721,
      1.422,
      2.141
    ],
    "exampleRoma": "Kodomo ga imasu.",
    "exampleReading": "子[こ]どもがいます。",
    "wordReading": "子[こ]ども",
    "nativeSpeed": {
      "word": 0.75,
      "example": 0.75,
      "spell": 0.65
    }
  },
  {
    "id": 44,
    "jp": "しけん",
    "kana": "しけん",
    "en": "test / exam",
    "pos": "Noun",
    "roma": "shiken",
    "example": "明日はしけんです。",
    "translation": "The exam is tomorrow.",
    "units": [
      "し",
      "け",
      "ん"
    ],
    "ends": [
      0.705,
      1.441,
      1.916
    ],
    "exampleRoma": "Ashita wa shiken desu.",
    "exampleReading": "明日[あした]はしけんです。",
    "wordReading": "しけん",
    "nativeSpeed": {
      "word": 0.75,
      "example": 0.75,
      "spell": 0.65
    }
  },
  {
    "id": 45,
    "jp": "がんじつ",
    "kana": "がんじつ",
    "en": "New Year's Day",
    "pos": "Noun",
    "roma": "ganjitsu",
    "example": "今日はがんじつです。",
    "translation": "Today is New Year’s Day.",
    "units": [
      "が",
      "ん",
      "じ",
      "つ"
    ],
    "ends": [
      0.702,
      1.178,
      1.795,
      2.453
    ],
    "exampleRoma": "Kyō wa ganjitsu desu.",
    "exampleReading": "今日[きょう]はがんじつです。",
    "wordReading": "がんじつ",
    "nativeSpeed": {
      "word": 0.75,
      "example": 0.75,
      "spell": 0.65
    }
  },
  {
    "id": 46,
    "jp": "こどもの日",
    "kana": "こどものひ",
    "en": "Children's Day",
    "pos": "Noun",
    "roma": "kodomo no hi",
    "example": "五月五日はこどもの日です。",
    "translation": "May 5 is Children’s Day.",
    "units": [
      "こ",
      "ど",
      "も",
      "の",
      "ひ"
    ],
    "ends": [
      0.721,
      1.422,
      2.141,
      2.86,
      3.487
    ],
    "exampleRoma": "Gogatsu itsuka wa kodomo no hi desu.",
    "exampleReading": "五月[ごがつ]五日[いつか]はこどもの日[ひ]です。",
    "wordReading": "こどもの日[ひ]",
    "nativeSpeed": {
      "word": 0.75,
      "example": 0.75,
      "spell": 0.65
    }
  },
  {
    "id": 47,
    "jp": "たんじょうび",
    "kana": "たんじょうび",
    "en": "birthday",
    "pos": "Noun",
    "roma": "tanjōbi",
    "example": "たんじょうびはいつですか。",
    "translation": "When is your birthday?",
    "units": [
      "た",
      "ん",
      "じょ",
      "う",
      "び"
    ],
    "ends": [
      0.749,
      1.225,
      1.961,
      2.52,
      3.089
    ],
    "exampleRoma": "Tanjōbi wa itsu desu ka?",
    "exampleReading": "たんじょうびはいつですか。",
    "wordReading": "たんじょうび",
    "nativeSpeed": {
      "word": 0.75,
      "example": 0.75,
      "spell": 0.65
    }
  },
  {
    "id": 48,
    "jp": "にゅうがくしき",
    "kana": "にゅうがくしき",
    "en": "school entrance ceremony",
    "pos": "Noun",
    "roma": "nyūgakushiki",
    "example": "明日はにゅうがくしきです。",
    "translation": "The school entrance ceremony is tomorrow.",
    "units": [
      "にゅ",
      "う",
      "が",
      "く",
      "し",
      "き"
    ],
    "ends": [
      0.613,
      1.172,
      1.874,
      2.511,
      3.216,
      3.827
    ],
    "exampleRoma": "Ashita wa nyūgakushiki desu.",
    "exampleReading": "明日[あした]はにゅうがくしきです。",
    "wordReading": "にゅうがくしき",
    "nativeSpeed": {
      "word": 0.75,
      "example": 0.75,
      "spell": 0.65
    }
  },
  {
    "id": 49,
    "jp": "ねんれい",
    "kana": "ねんれい",
    "en": "age",
    "pos": "Noun",
    "roma": "nenrei",
    "example": "ねんれいを書いてください。",
    "translation": "Please write your age.",
    "units": [
      "ね",
      "ん",
      "れ",
      "い"
    ],
    "ends": [
      0.719,
      1.195,
      1.916,
      2.449
    ],
    "exampleRoma": "Nenrei o kaite kudasai.",
    "exampleReading": "ねんれいを書[か]いてください。",
    "wordReading": "ねんれい",
    "nativeSpeed": {
      "word": 0.75,
      "example": 0.75,
      "spell": 0.65
    }
  },
  {
    "id": 50,
    "jp": "バレンタインデー",
    "kana": "バレンタインデー",
    "en": "Valentine's Day",
    "pos": "Noun",
    "roma": "Barentaindē",
    "example": "今日はバレンタインデーです。",
    "translation": "Today is Valentine’s Day.",
    "units": [
      "バ",
      "レ",
      "ン",
      "タ",
      "イ",
      "ン",
      "デー"
    ],
    "ends": [
      0.692,
      1.413,
      1.888,
      2.638,
      3.171,
      3.647,
      4.507
    ],
    "exampleRoma": "Kyō wa Barentaindē desu.",
    "exampleReading": "今日[きょう]はバレンタインデーです。",
    "wordReading": "バレンタインデー",
    "nativeSpeed": {
      "word": 0.75,
      "example": 0.75,
      "spell": 0.65
    }
  },
  {
    "id": 51,
    "jp": "ひなまつり",
    "kana": "ひなまつり",
    "en": "Japanese Doll Festival",
    "pos": "Noun",
    "roma": "hinamatsuri",
    "example": "三月三日はひなまつりです。",
    "translation": "March 3 is the Doll Festival.",
    "units": [
      "ひ",
      "な",
      "ま",
      "つ",
      "り"
    ],
    "ends": [
      0.627,
      1.345,
      2.063,
      2.722,
      3.313
    ],
    "exampleRoma": "Sangatsu mikka wa hinamatsuri desu.",
    "exampleReading": "三月[さんがつ]三日[みっか]はひなまつりです。",
    "wordReading": "ひなまつり",
    "nativeSpeed": {
      "word": 0.75,
      "example": 0.75,
      "spell": 0.65
    }
  },
  {
    "id": 52,
    "jp": "山の日",
    "kana": "やまのひ",
    "en": "Mountain Day",
    "pos": "Noun",
    "roma": "yama no hi",
    "example": "山の日は休みです。",
    "translation": "We have Mountain Day off.",
    "units": [
      "や",
      "ま",
      "の",
      "ひ"
    ],
    "ends": [
      0.725,
      1.443,
      2.162,
      2.79
    ],
    "exampleRoma": "Yama no hi wa yasumi desu.",
    "exampleReading": "山[やま]の日[ひ]は休[やす]みです。",
    "wordReading": "山[やま]の日[ひ]",
    "nativeSpeed": {
      "word": 0.75,
      "example": 0.75,
      "spell": 0.65
    }
  },
  {
    "id": 53,
    "jp": "いつ",
    "kana": "いつ",
    "en": "when",
    "pos": "Expression",
    "roma": "itsu",
    "example": "しけんはいつですか。",
    "translation": "When is the exam?",
    "units": [
      "い",
      "つ"
    ],
    "ends": [
      0.534,
      1.192
    ],
    "exampleRoma": "Shiken wa itsu desu ka?",
    "exampleReading": "しけんはいつですか。",
    "wordReading": "いつ",
    "nativeSpeed": {
      "word": 0.75,
      "example": 0.75,
      "spell": 0.65
    }
  },
  {
    "id": 54,
    "jp": "何さい",
    "kana": "なんさい",
    "en": "how old",
    "pos": "Noun",
    "roma": "nansai",
    "example": "何さいですか。",
    "translation": "How old are you?",
    "units": [
      "な",
      "ん",
      "さ",
      "い"
    ],
    "ends": [
      0.718,
      1.193,
      2.019,
      2.553
    ],
    "exampleRoma": "Nansai desu ka?",
    "exampleReading": "何[なん]さいですか。",
    "wordReading": "何[なん]さい",
    "nativeSpeed": {
      "word": 0.75,
      "example": 0.75,
      "spell": 0.65
    }
  },
  {
    "id": 55,
    "jp": "～さい",
    "kana": "～さい",
    "en": "～years old",
    "pos": "Expression",
    "roma": "～sai",
    "example": "七さいです。",
    "translation": "I’m seven years old.",
    "units": [
      "さ",
      "い"
    ],
    "ends": [
      0.826,
      1.36
    ],
    "exampleRoma": "Nana-sai desu.",
    "exampleReading": "七[なな]さいです。",
    "wordReading": "～さい",
    "nativeSpeed": {
      "word": 0.75,
      "example": 0.75,
      "spell": 0.65
    }
  },
  {
    "id": 56,
    "jp": "～月",
    "kana": "～がつ",
    "en": "month",
    "pos": "Expression",
    "roma": "～gatsu",
    "example": "今は四月です。",
    "translation": "It’s April now.",
    "units": [
      "が",
      "つ"
    ],
    "ends": [
      0.702,
      1.36
    ],
    "exampleRoma": "Ima wa shigatsu desu.",
    "exampleReading": "今[いま]は四月[しがつ]です。",
    "wordReading": "～月[がつ]",
    "nativeSpeed": {
      "word": 0.75,
      "example": 0.75,
      "spell": 0.65
    }
  },
  {
    "id": 57,
    "jp": "～日",
    "kana": "～にち",
    "en": "date",
    "pos": "Expression",
    "roma": "～nichi",
    "example": "今日は十二日です。",
    "translation": "Today is the twelfth.",
    "units": [
      "に",
      "ち"
    ],
    "ends": [
      0.598,
      1.252
    ],
    "exampleRoma": "Kyō wa jūni-nichi desu.",
    "exampleReading": "今日[きょう]は十二日[じゅうににち]です。",
    "wordReading": "～日[にち]",
    "nativeSpeed": {
      "word": 0.75,
      "example": 0.75,
      "spell": 0.65
    }
  },
  {
    "id": 58,
    "jp": "～から 来ました",
    "kana": "～から きました",
    "en": "came from～",
    "pos": "Verb",
    "roma": "～kara kimashita",
    "example": "日本から来ました。",
    "translation": "I came from Japan.",
    "units": [
      "か",
      "ら",
      "き",
      "ま",
      "し",
      "た"
    ],
    "ends": [
      0.724,
      1.436,
      2.047,
      2.765,
      3.47,
      4.22
    ],
    "exampleRoma": "Nihon kara kimashita.",
    "exampleReading": "日本[にほん]から来[き]ました。",
    "wordReading": "～から 来[き]ました",
    "nativeSpeed": {
      "word": 0.75,
      "example": 0.75,
      "spell": 0.65
    }
  },
  {
    "id": 59,
    "jp": "父",
    "kana": "ちち",
    "en": "(my) father",
    "pos": "Noun",
    "roma": "chichi",
    "example": "父は先生です。",
    "translation": "My father is a teacher.",
    "units": [
      "ち",
      "ち"
    ],
    "ends": [
      0.654,
      1.309
    ],
    "exampleRoma": "Chichi wa sensei desu.",
    "exampleReading": "父[ちち]は先生[せんせい]です。",
    "wordReading": "父[ちち]",
    "nativeSpeed": {
      "word": 0.75,
      "example": 0.75,
      "spell": 0.65
    }
  },
  {
    "id": 60,
    "jp": "母",
    "kana": "はは",
    "en": "(my) mother",
    "pos": "Noun",
    "roma": "haha",
    "example": "母は日本人です。",
    "translation": "My mother is Japanese.",
    "units": [
      "は",
      "は"
    ],
    "ends": [
      0.76,
      1.519
    ],
    "exampleRoma": "Haha wa Nihonjin desu.",
    "exampleReading": "母[はは]は日本人[にほんじん]です。",
    "wordReading": "母[はは]",
    "nativeSpeed": {
      "word": 0.75,
      "example": 0.75,
      "spell": 0.65
    }
  },
  {
    "id": 61,
    "jp": "あに",
    "kana": "あに",
    "en": "(my) older brother",
    "pos": "Noun",
    "roma": "ani",
    "example": "あには学生です。",
    "translation": "My older brother is a student.",
    "units": [
      "あ",
      "に"
    ],
    "ends": [
      0.657,
      1.255
    ],
    "exampleRoma": "Ani wa gakusei desu.",
    "exampleReading": "あには学生[がくせい]です。",
    "wordReading": "あに",
    "nativeSpeed": {
      "word": 0.75,
      "example": 0.75,
      "spell": 0.65
    }
  },
  {
    "id": 62,
    "jp": "あね",
    "kana": "あね",
    "en": "(my) older sister",
    "pos": "Noun",
    "roma": "ane",
    "example": "あねは先生です。",
    "translation": "My older sister is a teacher.",
    "units": [
      "あ",
      "ね"
    ],
    "ends": [
      0.657,
      1.377
    ],
    "exampleRoma": "Ane wa sensei desu.",
    "exampleReading": "あねは先生[せんせい]です。",
    "wordReading": "あね",
    "nativeSpeed": {
      "word": 0.75,
      "example": 0.75,
      "spell": 0.65
    }
  },
  {
    "id": 63,
    "jp": "いもうと",
    "kana": "いもうと",
    "en": "(my) younger sister",
    "pos": "Noun",
    "roma": "imōto",
    "example": "いもうとは十さいです。",
    "translation": "My younger sister is ten.",
    "units": [
      "い",
      "も",
      "う",
      "と"
    ],
    "ends": [
      0.534,
      1.252,
      1.811,
      2.534
    ],
    "exampleRoma": "Imōto wa jussai desu.",
    "exampleReading": "いもうとは十[じゅっ]さいです。",
    "wordReading": "いもうと",
    "nativeSpeed": {
      "word": 0.75,
      "example": 0.75,
      "spell": 0.65
    }
  },
  {
    "id": 64,
    "jp": "おとうと",
    "kana": "おとうと",
    "en": "(my) younger brother",
    "pos": "Noun",
    "roma": "otōto",
    "example": "おとうとがいます。",
    "translation": "I have a younger brother.",
    "units": [
      "お",
      "と",
      "う",
      "と"
    ],
    "ends": [
      0.648,
      1.371,
      1.93,
      2.653
    ],
    "exampleRoma": "Otōto ga imasu.",
    "exampleReading": "おとうとがいます。",
    "wordReading": "おとうと",
    "nativeSpeed": {
      "word": 0.75,
      "example": 0.75,
      "spell": 0.65
    }
  },
  {
    "id": 65,
    "jp": "男の子",
    "kana": "おとこのこ",
    "en": "boy",
    "pos": "Noun",
    "roma": "otoko no ko",
    "example": "男の子がいます。",
    "translation": "There’s a boy.",
    "units": [
      "お",
      "と",
      "こ",
      "の",
      "こ"
    ],
    "ends": [
      0.648,
      1.371,
      2.092,
      2.811,
      3.532
    ],
    "exampleRoma": "Otoko no ko ga imasu.",
    "exampleReading": "男[おとこ]の子[こ]がいます。",
    "wordReading": "男[おとこ]の子[こ]",
    "nativeSpeed": {
      "word": 0.75,
      "example": 0.75,
      "spell": 0.65
    }
  },
  {
    "id": 66,
    "jp": "かぞく",
    "kana": "かぞく",
    "en": "family",
    "pos": "Noun",
    "roma": "kazoku",
    "example": "かぞくは四人です。",
    "translation": "There are four people in my family.",
    "units": [
      "か",
      "ぞ",
      "く"
    ],
    "ends": [
      0.724,
      1.478,
      2.115
    ],
    "exampleRoma": "Kazoku wa yonin desu.",
    "exampleReading": "かぞくは四人[よにん]です。",
    "wordReading": "かぞく",
    "nativeSpeed": {
      "word": 0.75,
      "example": 0.75,
      "spell": 0.65
    }
  },
  {
    "id": 67,
    "jp": "だれ",
    "kana": "だれ",
    "en": "who",
    "pos": "Expression",
    "roma": "dare",
    "example": "あの人はだれですか。",
    "translation": "Who is that person?",
    "units": [
      "だ",
      "れ"
    ],
    "ends": [
      0.697,
      1.418
    ],
    "exampleRoma": "Ano hito wa dare desu ka?",
    "exampleReading": "あの人[ひと]はだれですか。",
    "wordReading": "だれ",
    "nativeSpeed": {
      "word": 0.75,
      "example": 0.75,
      "spell": 0.65
    }
  },
  {
    "id": 68,
    "jp": "何人",
    "kana": "なんにん",
    "en": "how many people",
    "pos": "Noun",
    "roma": "nannin",
    "example": "かぞくは何人ですか。",
    "translation": "How many people are in your family?",
    "units": [
      "な",
      "ん",
      "に",
      "ん"
    ],
    "ends": [
      0.718,
      1.193,
      1.791,
      2.267
    ],
    "exampleRoma": "Kazoku wa nannin desu ka?",
    "exampleReading": "かぞくは何人[なんにん]ですか。",
    "wordReading": "何人[なんにん]",
    "nativeSpeed": {
      "word": 0.75,
      "example": 0.75,
      "spell": 0.65
    }
  },
  {
    "id": 69,
    "jp": "～人",
    "kana": "～にん",
    "en": "～people",
    "pos": "Expression",
    "roma": "～nin",
    "example": "学生は三人です。",
    "translation": "There are three students.",
    "units": [
      "に",
      "ん"
    ],
    "ends": [
      0.598,
      1.073
    ],
    "exampleRoma": "Gakusei wa sannin desu.",
    "exampleReading": "学生[がくせい]は三人[さんにん]です。",
    "wordReading": "～人[にん]",
    "nativeSpeed": {
      "word": 0.75,
      "example": 0.75,
      "spell": 0.65
    }
  },
  {
    "id": 70,
    "jp": "～と",
    "kana": "～と",
    "en": "and / with～",
    "pos": "Expression",
    "roma": "～to",
    "example": "母と行きます。",
    "translation": "I’m going with my mother.",
    "units": [
      "と"
    ],
    "ends": [
      0.723
    ],
    "exampleRoma": "Haha to ikimasu.",
    "exampleReading": "母[はは]と行[い]きます。",
    "wordReading": "～と",
    "nativeSpeed": {
      "word": 0.75,
      "example": 0.75,
      "spell": 0.65
    }
  },
  {
    "id": 71,
    "jp": "イギリス",
    "kana": "イギリス",
    "en": "England / UK",
    "pos": "Noun",
    "roma": "Igirisu",
    "example": "イギリスから来ました。",
    "translation": "I came from the UK.",
    "units": [
      "イ",
      "ギ",
      "リ",
      "ス"
    ],
    "ends": [
      0.534,
      1.119,
      1.711,
      2.405
    ],
    "exampleRoma": "Igirisu kara kimashita.",
    "exampleReading": "イギリスから来[き]ました。",
    "wordReading": "イギリス",
    "nativeSpeed": {
      "word": 0.75,
      "example": 0.75,
      "spell": 0.65
    }
  },
  {
    "id": 72,
    "jp": "日本人",
    "kana": "にほんじん",
    "en": "Japanese person",
    "pos": "Noun",
    "roma": "nihonjin",
    "example": "先生は日本人です。",
    "translation": "The teacher is Japanese.",
    "units": [
      "に",
      "ほ",
      "ん",
      "じ",
      "ん"
    ],
    "ends": [
      0.598,
      1.336,
      1.812,
      2.429,
      2.905
    ],
    "exampleRoma": "Sensei wa Nihonjin desu.",
    "exampleReading": "先生[せんせい]は日本人[にほんじん]です。",
    "wordReading": "日本人[にほんじん]",
    "nativeSpeed": {
      "word": 0.75,
      "example": 0.75,
      "spell": 0.65
    }
  },
  {
    "id": 73,
    "jp": "～人",
    "kana": "～じん",
    "en": "～person (nationality)",
    "pos": "Expression",
    "roma": "～jin",
    "example": "アメリカ人です。",
    "translation": "I’m American.",
    "units": [
      "じ",
      "ん"
    ],
    "ends": [
      0.617,
      1.093
    ],
    "exampleRoma": "Amerikajin desu.",
    "exampleReading": "アメリカ人[じん]です。",
    "wordReading": "～人[じん]",
    "nativeSpeed": {
      "word": 0.75,
      "example": 0.75,
      "spell": 0.65
    }
  }
]