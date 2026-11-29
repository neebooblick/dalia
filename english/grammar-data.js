/* Dalia English grammar: offline lesson bank */
window.daliaGrammarLessons=[
  {
    "id": "be",
    "level": "A1",
    "category": "Предложения",
    "title": "To be",
    "subtitle": "Глагол «быть»",
    "rule": "По-русски мы говорим «я дома», «она врач», «мы друзья» — без глагола. В английском в таких предложениях нужен to be: I am at home, she is a doctor, we are friends. Выбирай форму по тому, о ком говоришь: I → am; he, she, it → is; you, we, they → are. Для состояния, профессии и местоположения используй be, но для обычного действия отдельное am/is/are не нужно: I work — я работаю. Вопрос с be не требует do.",
    "table": [
      [
        "I",
        "am / am not",
        "Am I?"
      ],
      [
        "He / She / It",
        "is / is not",
        "Is she?"
      ],
      [
        "You / We / They",
        "are / are not",
        "Are they?"
      ]
    ],
    "note": "Не говори She tired или Does she tired? Для отрицания добавь not после is: She is not tired. Для вопроса перенеси is в начало: Is she tired?",
    "examples": [
      [
        "I am at home.",
        "Я дома.",
        "Am связывает I и место: at home."
      ],
      [
        "She isn't tired.",
        "Она не устала.",
        "Isn't = is not. Для состояния tired нужен глагол be."
      ],
      [
        "Are they ready?",
        "Они готовы?",
        "Are стоит перед they, поэтому это вопрос."
      ]
    ],
    "questions": [
      {
        "prompt": "I ___ a student.",
        "answers": [
          "am"
        ],
        "wrong": [
          "is",
          "are"
        ],
        "why": "В Present Simple глагола be с I используется am. В русском «я студент» обходится без глагола, в английском он нужен."
      },
      {
        "prompt": "They ___ at home.",
        "answers": [
          "are"
        ],
        "wrong": [
          "is",
          "am"
        ],
        "why": "С they используется are, даже когда they относится к одному человеку."
      },
      {
        "prompt": "___ she your sister?",
        "answers": [
          "Is"
        ],
        "wrong": [
          "Does",
          "Are"
        ],
        "why": "She сочетается с is. Для вопроса переносим is перед she, не добавляя does."
      },
      {
        "prompt": "He ___ not busy.",
        "answers": [
          "is"
        ],
        "wrong": [
          "are",
          "am"
        ],
        "why": "He сочетается с is. Not после is образует отрицание."
      },
      {
        "prompt": "We ___ friends.",
        "answers": [
          "are"
        ],
        "wrong": [],
        "why": "We сочетается с are: мы друзья — we are friends."
      },
      {
        "type": "translate",
        "prompt": "Я дома.",
        "answers": [
          "I am at home.",
          "I'm at home.",
          "I am home.",
          "I'm home."
        ],
        "wrong": [],
        "why": "С I нужна форма am."
      },
      {
        "type": "correct",
        "prompt": "She are my sister.",
        "answers": [
          "She is my sister.",
          "She's my sister."
        ],
        "wrong": [],
        "why": "С she используется is."
      },
      {
        "type": "order",
        "prompt": "Ты готов?",
        "answers": [
          "Are you ready?"
        ],
        "wrong": [],
        "words": [
          "Are",
          "you",
          "ready"
        ],
        "why": "В вопросе are идёт перед you."
      },
      {
        "type": "rewrite",
        "prompt": "We are tired. → Сделай отрицание.",
        "answers": [
          "We are not tired.",
          "We aren't tired.",
          "We're not tired."
        ],
        "wrong": [],
        "why": "Not ставится после are."
      },
      {
        "type": "translate",
        "prompt": "Он не дома.",
        "answers": [
          "He is not at home.",
          "He isn't at home.",
          "He's not at home.",
          "He is not home.",
          "He isn't home.",
          "He's not home."
        ],
        "wrong": [],
        "why": "С he нужна is, отрицание образует not."
      }
    ]
  },
  {
    "id": "present-simple",
    "level": "A1",
    "category": "Времена",
    "title": "Present Simple",
    "subtitle": "Настоящее простое",
    "rule": "Если говоришь о привычке, факте или том, что происходит регулярно, используй Present Simple. I work every day — я работаю каждый день, а не обязательно прямо сейчас. С he, she, it в обычном утвердительном предложении добавляй к глаголу -s или -es: she works. С I/you/we/they используй начальную форму глагола. С he/she/it окончание появляется только в утверждении. Это время также подходит для состояний: I know her — я её знаю.",
    "table": [
      [
        "Утверждение",
        "I work",
        "She works"
      ],
      [
        "Отрицание",
        "I don't work",
        "She doesn't work"
      ],
      [
        "Вопрос",
        "Do you work?",
        "Does she work?"
      ]
    ],
    "note": "She doesn't works — ошибка: does уже показывает форму для she, поэтому основной глагол возвращается к work. Так же в вопросе: Does she work? Study → studies, go → goes. Для глаголов состояния и обычных действий не добавляй be перед начальной формой: She works, а не She is work.",
    "examples": [
      [
        "She studies English every day.",
        "Она изучает английский каждый день.",
        "Every day показывает регулярность. Study меняется на studies после she."
      ],
      [
        "He doesn't drink coffee.",
        "Он не пьёт кофе.",
        "Doesn't делает предложение отрицательным; drink остаётся без -s."
      ],
      [
        "Do you live here?",
        "Ты живёшь здесь?",
        "Do помогает задать вопрос о постоянной ситуации."
      ]
    ],
    "questions": [
      {
        "prompt": "She ___ English every day. (study)",
        "answers": [
          "studies"
        ],
        "wrong": [
          "study",
          "is study"
        ],
        "why": "Every day указывает на привычку, а с she study получает окончание -ies: studies."
      },
      {
        "prompt": "He doesn't ___ coffee.",
        "answers": [
          "drink"
        ],
        "wrong": [
          "drinks",
          "drinking"
        ],
        "why": "Doesn't уже выражает отрицание и форму третьего лица. Поэтому drink без окончания -s."
      },
      {
        "prompt": "___ you work here?",
        "answers": [
          "Do"
        ],
        "wrong": [
          "Does",
          "Are"
        ],
        "why": "Это вопрос о постоянной работе. С you помощник do, а work остаётся в обычной форме."
      },
      {
        "prompt": "My brother ___ to school by bus. (go)",
        "answers": [
          "goes"
        ],
        "wrong": [
          "go",
          "going"
        ],
        "why": "My brother можно заменить на he. С he у go появляется -es: goes."
      },
      {
        "prompt": "They ___ football on Sundays. (play)",
        "answers": [
          "play"
        ],
        "wrong": [],
        "why": "On Sundays — регулярность. С they не добавляем -s: play."
      },
      {
        "type": "translate",
        "prompt": "Она работает каждый день.",
        "answers": [
          "She works every day.",
          "She works daily."
        ],
        "wrong": [],
        "why": "Регулярное действие: works с she."
      },
      {
        "type": "correct",
        "prompt": "He doesn't likes tea.",
        "answers": [
          "He doesn't like tea.",
          "He does not like tea."
        ],
        "wrong": [],
        "why": "После doesn't глагол без -s."
      },
      {
        "type": "order",
        "prompt": "Они живут здесь?",
        "answers": [
          "Do they live here?"
        ],
        "wrong": [],
        "words": [
          "Do",
          "they",
          "live",
          "here"
        ],
        "why": "Вопрос с they начинается с do."
      },
      {
        "type": "rewrite",
        "prompt": "Tom plays football. → Задай общий вопрос.",
        "answers": [
          "Does Tom play football?"
        ],
        "wrong": [],
        "why": "Does уже выражает третье лицо, play без -s."
      },
      {
        "type": "translate",
        "prompt": "Я не пью кофе.",
        "answers": [
          "I don't drink coffee.",
          "I do not drink coffee."
        ],
        "wrong": [],
        "why": "С I отрицание через don't."
      }
    ]
  },
  {
    "id": "articles",
    "level": "A1",
    "category": "Артикли",
    "title": "A / an / the",
    "subtitle": "Артикли",
    "rule": "В русском нет артиклей. A/an ставится перед исчисляемым существительным в единственном числе, когда слушателю не нужно определять, какой именно предмет имеется в виду: a book. The показывает, что слушатель может определить, о каком предмете речь: the book on the desk. С множественным числом и неисчисляемыми словами в общем смысле артикль часто не нужен. A/an также используется для профессий: an engineer. Сравни I like apples — мне нравятся яблоки вообще; I like the apples on this plate — мне нравятся конкретные яблоки на этой тарелке. Перед my, your, this артикль не ставится: my book, this book.",
    "table": [
      [
        "a",
        "a book",
        "один из возможных предметов"
      ],
      [
        "an",
        "an apple",
        "как a, но перед гласным звуком"
      ],
      [
        "the",
        "the book on the desk",
        "конкретная книга"
      ],
      [
        "—",
        "Books are useful.",
        "книги вообще"
      ]
    ],
    "note": "A или an выбираем по звуку, а не по букве: an hour (h не звучит), a university (начинается со звука «й»). Нельзя сказать I bought book: здесь нужно a book, the book или другое определяющее слово, например my book.",
    "examples": [
      [
        "I saw a dog. The dog was black.",
        "Я увидел собаку. Эта собака была чёрной.",
        "Сначала собака новая для слушателя: a dog. Затем речь уже о той же собаке: the dog."
      ],
      [
        "She is an engineer.",
        "Она инженер.",
        "Engineer — профессия одного человека; первый звук гласный, поэтому an."
      ],
      [
        "I like music.",
        "Мне нравится музыка.",
        "Music означает музыку вообще, а не конкретную композицию."
      ]
    ],
    "questions": [
      {
        "prompt": "She is ___ engineer. (просто назови профессию; не выделяй конкретного инженера)",
        "answers": [
          "an"
        ],
        "wrong": [
          "a",
          "the"
        ],
        "why": "Engineer — исчисляемое название профессии в единственном числе. Оно начинается с гласного звука, поэтому в нейтральном представлении профессии нужно an."
      },
      {
        "prompt": "He studies at ___ university. (один из университетов, не конкретный известный собеседнику)",
        "answers": [
          "a"
        ],
        "wrong": [
          "an",
          "the",
          "—"
        ],
        "why": "University начинается со звука «й», а не с гласного звука. В контексте «один из университетов» нужен неопределённый артикль a."
      },
      {
        "prompt": "I saw a dog. ___ dog was black. (та же собака)",
        "answers": [
          "The"
        ],
        "wrong": [
          "A",
          "An"
        ],
        "why": "Собака уже была упомянута, слушатель понимает, о какой собаке речь: the dog."
      },
      {
        "prompt": "I like ___ music in general.",
        "answers": [
          "—"
        ],
        "wrong": [
          "a",
          "an"
        ],
        "why": "Music in general — музыка вообще. Здесь не говорим об отдельном предмете, поэтому артикль не нужен."
      },
      {
        "prompt": "It takes ___ hour.",
        "answers": [
          "an"
        ],
        "wrong": [
          "a",
          "—"
        ],
        "why": "В hour буква h не произносится. Первый звук гласный, поэтому an hour."
      },
      {
        "type": "translate",
        "prompt": "У меня есть яблоко.",
        "answers": [
          "I have an apple.",
          "I've got an apple.",
          "I have got an apple."
        ],
        "wrong": [],
        "why": "Apple — один неопределённый предмет, начинается с гласного звука."
      },
      {
        "type": "correct",
        "prompt": "She is a artist.",
        "answers": [
          "She is an artist.",
          "She's an artist."
        ],
        "wrong": [],
        "why": "Artist начинается с гласного звука."
      },
      {
        "type": "order",
        "prompt": "Солнце яркое.",
        "answers": [
          "The sun is bright."
        ],
        "wrong": [],
        "words": [
          "The",
          "sun",
          "is",
          "bright"
        ],
        "why": "The указывает на единственный в данном контексте объект."
      },
      {
        "type": "rewrite",
        "prompt": "I saw a cat. A cat was black. → Во втором предложении речь о том же коте. Исправь только второе предложение.",
        "answers": [
          "The cat was black."
        ],
        "wrong": [],
        "why": "В условии речь идёт о том же коте, которого уже упомянули. Слушатель может определить, о каком коте речь, поэтому the."
      },
      {
        "type": "translate",
        "prompt": "Я люблю музыку.",
        "answers": [
          "I like music.",
          "I love music."
        ],
        "wrong": [],
        "why": "Music в общем смысле не требует артикля."
      }
    ]
  },
  {
    "id": "pronouns",
    "level": "A1",
    "category": "Местоимения",
    "title": "Личные и притяжательные",
    "subtitle": "I, me, my, mine — я, меня, мой",
    "rule": "В английском форма зависит от роли слова. I — я (подлежащее), me — меня/мне (дополнение), my — мой перед названием предмета, mine — мой без повторения названия. Например: I like you; you like me; my bag; the bag is mine. У каждого лица свои формы. Подлежащее — тот, о ком говорится; дополнение — тот или то, на кого направлено действие. После предлога тоже нужна форма me/him/her/us/them: with me, for her.",
    "table": [
      [
        "I / me",
        "my",
        "mine"
      ],
      [
        "you / you",
        "your",
        "yours"
      ],
      [
        "he / him",
        "his",
        "his"
      ],
      [
        "she / her",
        "her",
        "hers"
      ],
      [
        "we / us",
        "our",
        "ours"
      ],
      [
        "they / them",
        "their",
        "theirs"
      ],
      [
        "it / it",
        "its",
        "—"
      ]
    ],
    "note": "My и mine нельзя свободно менять местами: my book, но the book is mine. Its означает «его/её» для предмета или животного, а it's — сокращение it is или it has.",
    "examples": [
      [
        "She knows me.",
        "Она знает меня.",
        "She выполняет действие, me — человек, которого она знает."
      ],
      [
        "This is our house.",
        "Это наш дом.",
        "Our стоит перед house: наш дом."
      ],
      [
        "The bag is hers.",
        "Сумка её.",
        "Hers заменяет her bag целиком, повторять bag не нужно."
      ]
    ],
    "questions": [
      {
        "prompt": "___ am happy.",
        "answers": [
          "I"
        ],
        "wrong": [
          "Me",
          "My"
        ],
        "why": "Нужен тот, кто испытывает состояние: I — я. Me означает «меня/мне», my — «мой»."
      },
      {
        "prompt": "Can you help ___? (меня)",
        "answers": [
          "me"
        ],
        "wrong": [
          "I",
          "my"
        ],
        "why": "Help направлено на меня. Поэтому объектная форма me, а не I."
      },
      {
        "prompt": "This is ___ book. (мой)",
        "answers": [
          "my"
        ],
        "wrong": [
          "mine",
          "me"
        ],
        "why": "После пропуска есть предмет book, поэтому my book. Mine заменяло бы предмет целиком."
      },
      {
        "prompt": "The car is ___. (наш)",
        "answers": [
          "ours"
        ],
        "wrong": [
          "our",
          "us"
        ],
        "why": "Слово car уже названо. Ours означает «наш» без повторения существительного."
      },
      {
        "prompt": "I know ___. (их)",
        "answers": [
          "them"
        ],
        "wrong": [],
        "why": "Они — they, но «их» после know — them: I know them."
      },
      {
        "type": "translate",
        "prompt": "Это моя сумка.",
        "answers": [
          "This is my bag.",
          "This is my handbag.",
          "This is my purse."
        ],
        "wrong": [],
        "why": "My ставится перед названием предмета."
      },
      {
        "type": "correct",
        "prompt": "She knows I.",
        "answers": [
          "She knows me."
        ],
        "wrong": [],
        "why": "После knows нужна объектная форма me."
      },
      {
        "type": "order",
        "prompt": "Эта книга твоя.",
        "answers": [
          "This book is yours."
        ],
        "wrong": [],
        "words": [
          "This",
          "book",
          "is",
          "yours"
        ],
        "why": "Yours заменяет your book."
      },
      {
        "type": "rewrite",
        "prompt": "This is her bag. → Перепиши: начни с This bag.",
        "answers": [
          "This bag is hers."
        ],
        "wrong": [],
        "why": "Hers употребляется без существительного после него."
      },
      {
        "type": "translate",
        "prompt": "Они знают нас.",
        "answers": [
          "They know us."
        ],
        "wrong": [],
        "why": "They — кто знает, us — кого знают."
      }
    ]
  },
  {
    "id": "plural",
    "level": "A1",
    "category": "Существительные",
    "title": "Множественное число",
    "subtitle": "Books, boxes, children",
    "rule": "Чтобы сказать «две книги», обычно добавь к английскому слову -s: two books. После sh, ch, s, x, z обычно нужно -es: boxes. Если слово заканчивается на согласную и y, меняем y на -ies: city → cities. После гласной + y обычно просто -s: toy → toys. У некоторых частых слов форма особая: child → children, man → men. У некоторых слов форма не меняется: one sheep, two sheep. Если предметов несколько, обычно меняется и форма be: one book is, two books are.",
    "table": [
      [
        "book → books",
        "-s",
        "книги"
      ],
      [
        "box → boxes",
        "-es",
        "коробки"
      ],
      [
        "city → cities",
        "-ies",
        "города"
      ],
      [
        "child → children",
        "неправильная",
        "дети"
      ],
      [
        "man → men",
        "неправильная",
        "мужчины"
      ]
    ],
    "note": "Не добавляй -s к children или men: эти формы уже обозначают несколько. Water, advice и information обычно не считают поштучно: some advice, a piece of advice.",
    "examples": [
      [
        "Two children are playing.",
        "Двое детей играют.",
        "Children уже значит «дети»; добавлять -s не нужно."
      ],
      [
        "There are three boxes.",
        "Там три коробки.",
        "Box заканчивается на x, поэтому boxes."
      ]
    ],
    "questions": [
      {
        "prompt": "Two ___ are on the desk. (book)",
        "answers": [
          "books"
        ],
        "wrong": [
          "book",
          "bookes"
        ],
        "why": "Two означает два предмета. Обычное множественное число book — books."
      },
      {
        "prompt": "Three ___ are here. (child)",
        "answers": [
          "children"
        ],
        "wrong": [
          "childs",
          "childrens"
        ],
        "why": "У child особая форма children. Она уже множественная, поэтому дополнительное -s не нужно."
      },
      {
        "prompt": "These ___ are big. (city)",
        "answers": [
          "cities"
        ],
        "wrong": [
          "citys",
          "cityes"
        ],
        "why": "City заканчивается на согласную t + y. Y меняем на -ies: cities."
      },
      {
        "prompt": "We need two ___. (box)",
        "answers": [
          "boxes"
        ],
        "wrong": [
          "boxs",
          "boxies"
        ],
        "why": "После x нужно окончание -es: boxes."
      },
      {
        "prompt": "Two ___ are waiting. (man)",
        "answers": [
          "men"
        ],
        "wrong": [],
        "why": "Man — неправильное существительное: один man, несколько men."
      },
      {
        "type": "translate",
        "prompt": "У меня две книги.",
        "answers": [
          "I have two books.",
          "I've got two books.",
          "I have got two books."
        ],
        "wrong": [],
        "why": "После two используем множественное число books."
      },
      {
        "type": "correct",
        "prompt": "Two childs are here.",
        "answers": [
          "Two children are here."
        ],
        "wrong": [],
        "why": "Child → children, без дополнительного -s."
      },
      {
        "type": "order",
        "prompt": "Коробки пустые. (boxes, be; речь об определённых коробках)",
        "answers": [
          "The boxes are empty."
        ],
        "wrong": [],
        "words": [
          "The",
          "boxes",
          "are",
          "empty"
        ],
        "why": "Box → boxes; с несколькими коробками используется are."
      },
      {
        "type": "rewrite",
        "prompt": "There is one child. → Замени one child на two children и согласуй глагол.",
        "answers": [
          "There are two children."
        ],
        "wrong": [],
        "why": "Children — множественное число, поэтому are."
      },
      {
        "type": "translate",
        "prompt": "Три города (словосочетание).",
        "answers": [
          "Three cities."
        ],
        "wrong": [],
        "why": "City → cities после согласной и y."
      }
    ]
  },
  {
    "id": "prepositions",
    "level": "A1",
    "category": "Предлоги",
    "title": "In / on / at",
    "subtitle": "Время и место",
    "rule": "Русское «в» может переводиться по-разному. Для времени представь масштаб: at — точное время (at six), on — день (on Monday), in — большой период (in July). Для места: at — точка или место встречи, on — поверхность, in — внутри пространства. Для года и времени года тоже используй in: in 2026, in winter; для даты — on 5 May. С last, next, every в выражениях времени предлог обычно не нужен: next Monday.",
    "table": [
      [
        "at",
        "at 7 o'clock",
        "at the door"
      ],
      [
        "on",
        "on Monday",
        "on the table"
      ],
      [
        "in",
        "in July",
        "in the room"
      ]
    ],
    "note": "Не переводи предлог механически. Говорят at night, но in the morning; если назван конкретный день — on Monday morning. Это частые устойчивые сочетания.",
    "examples": [
      [
        "Meet me at six.",
        "Встреть меня в шесть.",
        "Шесть часов — точный момент, поэтому at."
      ],
      [
        "The keys are on the table.",
        "Ключи на столе.",
        "Ключи лежат на поверхности стола: on."
      ],
      [
        "She lives in London.",
        "Она живёт в Лондоне.",
        "Город воспринимается как пространство, внутри которого живут: in."
      ]
    ],
    "questions": [
      {
        "prompt": "We meet ___ Monday.",
        "answers": [
          "on"
        ],
        "wrong": [
          "in",
          "at"
        ],
        "why": "Monday — конкретный день недели. Для дня используется on."
      },
      {
        "prompt": "The lesson starts ___ nine.",
        "answers": [
          "at"
        ],
        "wrong": [
          "in",
          "on"
        ],
        "why": "Nine здесь точное время, поэтому at nine."
      },
      {
        "prompt": "I was born ___ April.",
        "answers": [
          "in"
        ],
        "wrong": [
          "on",
          "at"
        ],
        "why": "April — месяц, а для месяцев используется in."
      },
      {
        "prompt": "The book is ___ the table. (на поверхности)",
        "answers": [
          "on"
        ],
        "wrong": [
          "at",
          "in"
        ],
        "why": "Книга лежит на поверхности стола. Для поверхности используется on."
      },
      {
        "prompt": "He lives ___ Paris.",
        "answers": [
          "in"
        ],
        "wrong": [],
        "why": "С городом, внутри которого живёт человек, используем in: in Paris."
      },
      {
        "type": "translate",
        "prompt": "Я живу в Лондоне. (обычно, это моё место жительства)",
        "answers": [
          "I live in London."
        ],
        "wrong": [],
        "why": "С городами используется in."
      },
      {
        "type": "correct",
        "prompt": "The lesson starts in nine.",
        "answers": [
          "The lesson starts at nine."
        ],
        "wrong": [],
        "why": "At ставим перед точным временем."
      },
      {
        "type": "order",
        "prompt": "Мы встречаемся в понедельник. (Present Simple, meet)",
        "answers": [
          "We meet on Monday.",
          "On Monday we meet."
        ],
        "wrong": [],
        "words": [
          "We",
          "meet",
          "on",
          "Monday"
        ],
        "why": "On используется с днями недели."
      },
      {
        "type": "rewrite",
        "prompt": "Meet me on Friday. → Замени Friday на six o'clock, измени предлог.",
        "answers": [
          "Meet me at six o'clock."
        ],
        "wrong": [],
        "why": "At — конкретный момент времени."
      },
      {
        "type": "translate",
        "prompt": "Ключи на столе.",
        "answers": [
          "The keys are on the table.",
          "The keys are on the desk."
        ],
        "wrong": [],
        "why": "On обозначает поверхность."
      }
    ]
  },
  {
    "id": "there",
    "level": "A1",
    "category": "Предложения",
    "title": "There is / there are",
    "subtitle": "Наличие предметов",
    "rule": "Если хочешь сообщить, что где-то что-то есть, начни с there is или there are. There is a café near here — здесь рядом есть кафе. Is используем для одного предмета или того, что обычно нельзя посчитать, are — для нескольких предметов. Для отрицания можно добавить not после is/are, а в вопросе переставить их перед there. Например: There isn't any milk. Are there any chairs?",
    "table": [
      [
        "Единственное",
        "There is a book.",
        "Is there a book?"
      ],
      [
        "Множественное",
        "There are two books.",
        "Are there two books?"
      ],
      [
        "Отрицание",
        "There isn't a book.",
        "There aren't any books."
      ]
    ],
    "note": "There is a cat in the room сообщает о наличии кота. The cat is in the room сообщает, где находится уже известный кот. Вопрос: Is there a cat? В разговорной речи встречается there's с несколькими предметами, но в учебных заданиях придерживаемся стандартного there are.",
    "examples": [
      [
        "There is a shop nearby.",
        "Рядом есть магазин.",
        "Мы сообщаем о существовании одного магазина, поэтому there is."
      ],
      [
        "There are two chairs.",
        "Там два стула.",
        "Two chairs — несколько предметов, поэтому there are."
      ]
    ],
    "questions": [
      {
        "prompt": "There ___ a cat in the room.",
        "answers": [
          "is"
        ],
        "wrong": [
          "are",
          "am"
        ],
        "why": "Сообщаем о наличии одного кота: there is a cat."
      },
      {
        "prompt": "There ___ three books on the table.",
        "answers": [
          "are"
        ],
        "wrong": [
          "is",
          "am"
        ],
        "why": "Three books — несколько предметов, поэтому there are."
      },
      {
        "prompt": "___ there any milk?",
        "answers": [
          "Is"
        ],
        "wrong": [
          "Are",
          "Do"
        ],
        "why": "Milk обычно нельзя посчитать поштучно, поэтому is. В вопросе is ставим перед there."
      },
      {
        "prompt": "There ___ not any chairs.",
        "answers": [
          "are"
        ],
        "wrong": [
          "is",
          "am"
        ],
        "why": "Chairs — множественное число: there are not any chairs."
      },
      {
        "prompt": "There ___ some water in the glass.",
        "answers": [
          "is"
        ],
        "wrong": [],
        "why": "Water — неисчисляемое существительное, поэтому there is some water."
      },
      {
        "type": "translate",
        "prompt": "В комнате есть кот.",
        "answers": [
          "There is a cat in the room.",
          "There's a cat in the room.",
          "In the room there is a cat."
        ],
        "wrong": [],
        "why": "There is сообщает о наличии одного кота."
      },
      {
        "type": "correct",
        "prompt": "There is two chairs. (исправь для стандартной письменной речи)",
        "answers": [
          "There are two chairs."
        ],
        "wrong": [],
        "why": "Два стула — множественное число."
      },
      {
        "type": "order",
        "prompt": "Есть молоко?",
        "answers": [
          "Is there any milk?"
        ],
        "wrong": [],
        "words": [
          "Is",
          "there",
          "any",
          "milk"
        ],
        "why": "Milk неисчисляемое; is перед there образует вопрос."
      },
      {
        "type": "rewrite",
        "prompt": "There is a shop nearby. → Задай общий вопрос.",
        "answers": [
          "Is there a shop nearby?"
        ],
        "wrong": [],
        "why": "Переноси is в начало."
      },
      {
        "type": "translate",
        "prompt": "На столе три книги.",
        "answers": [
          "There are three books on the table.",
          "On the table there are three books."
        ],
        "wrong": [],
        "why": "There are сообщает о нескольких предметах."
      }
    ]
  },
  {
    "id": "present-cont",
    "level": "A1",
    "category": "Времена",
    "title": "Present Continuous",
    "subtitle": "Настоящее длительное",
    "rule": "Если действие происходит прямо сейчас или временно продолжается в этот период, используй am/is/are + глагол с -ing. I read every day — привычка. I am reading now — читаю сейчас. Не забудь обе части конструкции: am и reading. Окончание -ing иногда меняет написание: make → making (убираем конечную e), run → running (удваиваем n), study → studying. В вопросе am/is/are идёт перед подлежащим.",
    "table": [
      [
        "Утверждение",
        "I am working.",
        "She is working."
      ],
      [
        "Отрицание",
        "I am not working.",
        "She isn't working."
      ],
      [
        "Вопрос",
        "Are you working?",
        "Is she working?"
      ]
    ],
    "note": "Для значения «я сейчас читаю» I reading и I am read — неверные формы: нужна конструкция I am reading. Глаголы состояния вроде know обычно употребляются в Simple: I know the answer. В этом уроке речь о действии чтения, а не о пассивном залоге.",
    "examples": [
      [
        "He is reading now.",
        "Он сейчас читает.",
        "Now подчёркивает, что чтение происходит в данный момент."
      ],
      [
        "They are studying this week.",
        "Они учатся на этой неделе.",
        "This week показывает временную ситуацию, даже если они не учатся прямо в секунду речи."
      ]
    ],
    "questions": [
      {
        "prompt": "Look! It ___ raining.",
        "answers": [
          "is"
        ],
        "wrong": [
          "are",
          "does"
        ],
        "why": "Look! обращает внимание на действие сейчас. С it используем is + raining."
      },
      {
        "prompt": "I am ___ a book now. (read)",
        "answers": [
          "reading"
        ],
        "wrong": [
          "read",
          "reads"
        ],
        "why": "В конструкции am + -ing нельзя оставить read без окончания: am reading."
      },
      {
        "prompt": "___ they waiting for us?",
        "answers": [
          "Are"
        ],
        "wrong": [
          "Do",
          "Is"
        ],
        "why": "Вопрос о происходящем действии: переносим are перед they."
      },
      {
        "prompt": "She ___ working today. (отрицание)",
        "answers": [
          "isn't",
          "is not"
        ],
        "wrong": [
          "doesn't",
          "don't"
        ],
        "why": "Для отрицания Continuous добавляем not после is. Isn't и is not — одна и та же форма по смыслу."
      },
      {
        "prompt": "We are ___ dinner now. (cook)",
        "answers": [
          "cooking"
        ],
        "wrong": [],
        "why": "Are уже стоит на месте. Для действия нужен глагол cook с -ing: cooking."
      },
      {
        "type": "translate",
        "prompt": "Я сейчас читаю.",
        "answers": [
          "I am reading now.",
          "I'm reading now.",
          "I am reading right now.",
          "I'm reading right now.",
          "I am reading.",
          "I'm reading."
        ],
        "wrong": [],
        "why": "Действие сейчас: am reading."
      },
      {
        "type": "correct",
        "prompt": "She is cook dinner now.",
        "answers": [
          "She is cooking dinner now.",
          "She's cooking dinner now."
        ],
        "wrong": [],
        "why": "После is для процесса нужен -ing."
      },
      {
        "type": "order",
        "prompt": "Они сейчас смотрят телевизор. (Present Continuous, watch TV)",
        "answers": [
          "They are watching TV."
        ],
        "wrong": [],
        "words": [
          "They",
          "are",
          "watching",
          "TV"
        ],
        "why": "Are + watching описывает действие в процессе."
      },
      {
        "type": "rewrite",
        "prompt": "He is sleeping. → Сделай отрицание.",
        "answers": [
          "He is not sleeping.",
          "He isn't sleeping.",
          "He's not sleeping."
        ],
        "wrong": [],
        "why": "Not ставится после is."
      },
      {
        "type": "translate",
        "prompt": "Ты сейчас работаешь?",
        "answers": [
          "Are you working now?",
          "Are you working right now?",
          "Are you working?"
        ],
        "wrong": [],
        "why": "Are ставится перед you, working остаётся."
      }
    ]
  },
  {
    "id": "demonstratives",
    "level": "A1",
    "category": "Местоимения",
    "title": "This / that / these / those",
    "subtitle": "Этот, тот, эти, те",
    "rule": "Если показываешь на один предмет рядом, скажи this; на один дальше — that. Для нескольких предметов рядом — these, дальше — those. В русском расстояние тоже различается: «этот» и «тот». Эти слова могут стоять перед существительным (this phone) или заменять его (This is mine). Расстояние может быть не только физическим: that idea — та идея, о которой уже говорили.",
    "note": "Не соединяй this с множественным числом: this books — ошибка. Говори these books. Когда this/that сами обозначают один предмет, в Present Simple с be используются is; с these/those, обозначающими несколько предметов, — are.",
    "table": [
      [
        "this / that",
        "this book / that book",
        "один предмет"
      ],
      [
        "these / those",
        "these bags / those bags",
        "несколько"
      ],
      [
        "вопрос",
        "Is this yours? / Are those yours?",
        "согласование"
      ]
    ],
    "examples": [
      [
        "This is my phone.",
        "Это мой телефон.",
        "Телефон один и находится рядом."
      ],
      [
        "Those shoes are nice.",
        "Те туфли красивые.",
        "Those указывает на несколько предметов дальше."
      ]
    ],
    "questions": [
      {
        "prompt": "___ is my bag here.",
        "answers": [
          "This"
        ],
        "wrong": [
          "These",
          "Those"
        ],
        "why": "This относится к одному предмету рядом. Сумка одна, поэтому these не подходит."
      },
      {
        "prompt": "___ are the mountains over there.",
        "answers": [
          "Those"
        ],
        "wrong": [
          "That",
          "This"
        ],
        "why": "Those указывает на несколько удалённых предметов. That относилось бы к одному предмету."
      },
      {
        "prompt": "These ___ my keys.",
        "answers": [
          "are"
        ],
        "wrong": [
          "is",
          "am"
        ],
        "why": "These обозначает несколько предметов, поэтому форма be — are, а не is."
      },
      {
        "prompt": "That ___ your coat.",
        "answers": [
          "is"
        ],
        "wrong": [
          "are",
          "am"
        ],
        "why": "That обозначает один предмет; в настоящем времени с ним употребляется is."
      },
      {
        "prompt": "___ apples here are fresh.",
        "answers": [
          "These"
        ],
        "wrong": [
          "This",
          "That"
        ],
        "why": "These указывает на несколько предметов рядом. This можно было бы использовать только с одним."
      },
      {
        "type": "translate",
        "prompt": "Эта книга моя. (рядом)",
        "answers": [
          "This book is mine."
        ],
        "wrong": [],
        "why": "This перед book означает «эта книга», mine заменяет my book целиком."
      },
      {
        "type": "correct",
        "prompt": "Those is my shoes.",
        "answers": [
          "Those are my shoes."
        ],
        "wrong": [],
        "why": "Those обозначает несколько предметов вдали, поэтому сказуемое — are."
      },
      {
        "type": "order",
        "prompt": "Это мои друзья (рядом).",
        "answers": [
          "These are my friends."
        ],
        "wrong": [],
        "words": [
          "These",
          "are",
          "my",
          "friends"
        ],
        "why": "These указывает на нескольких людей рядом. Для множественного числа нужна форма are."
      },
      {
        "type": "rewrite",
        "prompt": "This chair is red. → Сделай множественное число.",
        "answers": [
          "These chairs are red."
        ],
        "wrong": [],
        "why": "При переходе от одного стула к нескольким меняются this → these, chair → chairs и is → are."
      },
      {
        "type": "translate",
        "prompt": "Тот дом большой. (вдали)",
        "answers": [
          "That house is big.",
          "That house is large."
        ],
        "wrong": [],
        "why": "That указывает на один удалённый дом; с house в единственном числе нужна форма is."
      }
    ]
  },
  {
    "id": "possessive-s",
    "level": "A1",
    "category": "Существительные",
    "title": "Possessive ’s",
    "subtitle": "Как сказать «книга Анны»",
    "rule": "Чтобы показать, кому что принадлежит, часто добавляем 's к владельцу: Anna's book — книга Анны. У обычного множественного числа на -s ставим только апостроф: the students' books. Апостроф относится к владельцу, а не к предмету: Anna's books — несколько книг одной Анны; the girls' book — одна книга нескольких девочек.",
    "note": "Не путай 's принадлежности с сокращением is. Anna's bag — сумка Анны, Anna's tired — Анна устала. Children не заканчивается на s, поэтому children's toys. Если владелец — один человек, имя которого заканчивается на s, обычно допустимо James's, а в некоторых стилях James'.",
    "table": [
      [
        "один владелец",
        "Tom's bike",
        "велосипед Тома"
      ],
      [
        "несколько на -s",
        "the teachers' room",
        "комната учителей"
      ],
      [
        "особая форма",
        "children's toys",
        "игрушки детей"
      ]
    ],
    "examples": [
      [
        "This is Mary's bag.",
        "Это сумка Мэри.",
        "'s стоит после имени владельца."
      ],
      [
        "The boys' room is small.",
        "Комната мальчиков маленькая.",
        "Boys уже заканчивается на s."
      ]
    ],
    "questions": [
      {
        "prompt": "This is ___ car. (Tom)",
        "answers": [
          "Tom's"
        ],
        "wrong": [
          "Toms",
          "Toms'"
        ],
        "why": "Tom — один владелец. Добавляем апостроф и s к имени: Tom's."
      },
      {
        "prompt": "The ___ toys are here. (children)",
        "answers": [
          "children's"
        ],
        "wrong": [
          "childrens'",
          "children"
        ],
        "why": "Children уже является множественным числом, но не оканчивается на s, поэтому добавляем 's."
      },
      {
        "prompt": "The two ___ bags are heavy. (girls)",
        "answers": [
          "girls'"
        ],
        "wrong": [
          "girl's",
          "girls"
        ],
        "why": "Girls — несколько девочек, слово уже заканчивается на s. Для принадлежности ставим только апостроф после s."
      },
      {
        "prompt": "___ book is new. (Anna)",
        "answers": [
          "Anna's"
        ],
        "wrong": [
          "Annas",
          "Annas'"
        ],
        "why": "Anna's показывает, что предмет принадлежит Анне. Апостроф ставится у имени владельца."
      },
      {
        "prompt": "The ___ tail is long. (один кот)",
        "answers": [
          "cat's"
        ],
        "wrong": [
          "cats'",
          "cats"
        ],
        "why": "Cat — один кот, поэтому добавляем 's к cat, а не к названию предмета."
      },
      {
        "type": "translate",
        "prompt": "Это телефон Тома.",
        "answers": [
          "This is Tom's phone."
        ],
        "wrong": [],
        "why": "Сначала называем владельца Tom's, затем предмет phone. Так выражается принадлежность."
      },
      {
        "type": "correct",
        "prompt": "This is Marys bag.",
        "answers": [
          "This is Mary's bag."
        ],
        "wrong": [],
        "why": "Mary's — притяжательная форма имени Mary: сумка принадлежит Мэри. Без апострофа Marys не выражает эту принадлежность."
      },
      {
        "type": "order",
        "prompt": "Велосипед девочки синий.",
        "answers": [
          "The girl's bike is blue."
        ],
        "wrong": [],
        "words": [
          "The",
          "girl's",
          "bike",
          "is",
          "blue"
        ],
        "why": "Girl's — принадлежность одной девочке, girls' — нескольким. Здесь по условию одна владелица."
      },
      {
        "type": "rewrite",
        "prompt": "The book belongs to Ben. → Используй Ben's.",
        "answers": [
          "It is Ben's book.",
          "It's Ben's book.",
          "This is Ben's book.",
          "The book is Ben's."
        ],
        "wrong": [],
        "why": "Ben's ставится перед book: книга принадлежит Бену."
      },
      {
        "type": "translate",
        "prompt": "Книги учителей (несколько учителей, словосочетание).",
        "answers": [
          "the teachers' books",
          "teachers' books"
        ],
        "wrong": [],
        "why": "Teachers — множественное число с -s, поэтому апостроф после s; books обозначает сами книги."
      }
    ]
  },
  {
    "id": "imperatives",
    "level": "A1",
    "category": "Предложения",
    "title": "Imperatives",
    "subtitle": "Просьбы и инструкции",
    "rule": "Когда даёшь инструкцию или просьбу, начинай с обычной формы глагола: Open the door. Подлежащее you обычно не пишут. Для запрета добавь Don't: Don't touch it. Please делает просьбу вежливее. Форма команды одинакова, обращаешься ли ты к одному человеку или к группе. Для отрицания с be тоже нужен don't: Don't be late.",
    "note": "Не добавляй to в начало обычной команды: To sit down — не повелительное предложение. Для совместного предложения можно Let's go — давай пойдём.",
    "table": [
      [
        "команда",
        "Sit down.",
        "Сядь."
      ],
      [
        "запрет",
        "Don't run.",
        "Не беги."
      ],
      [
        "предложение",
        "Let's go.",
        "Давай пойдём."
      ]
    ],
    "examples": [
      [
        "Please wait here.",
        "Пожалуйста, подожди здесь.",
        "Please смягчает просьбу."
      ],
      [
        "Don't open the window.",
        "Не открывай окно.",
        "Don't делает команду отрицательной."
      ]
    ],
    "questions": [
      {
        "prompt": "___ the door, please.",
        "answers": [
          "Close"
        ],
        "wrong": [
          "Closes",
          "Closing"
        ],
        "why": "Команда начинается с начальной формы."
      },
      {
        "prompt": "___ touch the glass. (запрет)",
        "answers": [
          "Don't",
          "Do not"
        ],
        "wrong": [
          "Doesn't",
          "Not"
        ],
        "why": "Запрет — Don't."
      },
      {
        "prompt": "Let's ___ home.",
        "answers": [
          "go"
        ],
        "wrong": [
          "going",
          "to go"
        ],
        "why": "После let's обычная форма."
      },
      {
        "prompt": "Please ___ down. (sit)",
        "answers": [
          "sit"
        ],
        "wrong": [
          "sits",
          "sitting"
        ],
        "why": "Просьба без подлежащего."
      },
      {
        "prompt": "Don't ___ late.",
        "answers": [
          "be"
        ],
        "wrong": [
          "are",
          "is"
        ],
        "why": "После don't начальная форма be."
      },
      {
        "type": "translate",
        "prompt": "Открой окно.",
        "answers": [
          "Open the window."
        ],
        "wrong": [],
        "why": "Команда начинается с open."
      },
      {
        "type": "correct",
        "prompt": "Don't to run.",
        "answers": [
          "Don't run.",
          "Do not run."
        ],
        "wrong": [],
        "why": "После don't без to."
      },
      {
        "type": "order",
        "prompt": "Пожалуйста, выключи свет.",
        "answers": [
          "Please turn off the light.",
          "Turn off the light please.",
          "Please turn the light off.",
          "Turn the light off please.",
          "Turn off the light, please.",
          "Turn the light off, please."
        ],
        "wrong": [],
        "words": [
          "Please",
          "turn",
          "off",
          "the",
          "light"
        ],
        "why": "Turn off — выключить; please смягчает просьбу."
      },
      {
        "type": "rewrite",
        "prompt": "Touch the glass. → Сделай запрет.",
        "answers": [
          "Don't touch the glass.",
          "Do not touch the glass."
        ],
        "wrong": [],
        "why": "Добавь don't."
      },
      {
        "type": "translate",
        "prompt": "Давай пойдём домой.",
        "answers": [
          "Let's go home.",
          "Let us go home."
        ],
        "wrong": [],
        "why": "Let's + обычная форма."
      }
    ]
  },
  {
    "id": "frequency",
    "level": "A1",
    "category": "Предложения",
    "title": "Always / usually / never",
    "subtitle": "Как часто что-то происходит",
    "rule": "Наречия частоты показывают привычки: always — всегда, usually — обычно, often — часто, sometimes — иногда, never — никогда. Обычно они стоят перед обычным глаголом, но после am/is/are: I often read, she is often late. Если есть модальный или вспомогательный глагол, наречие частоты обычно стоит после первого помощника: I can often help; I have never seen it.",
    "note": "Never уже содержит отрицание: I never smoke, а не I don't never smoke в стандартном английском. Sometimes может стоять и в начале предложения. Often и usually также могут стоять в начале или в других естественных позициях, в зависимости от акцента.",
    "table": [
      [
        "обычный глагол",
        "I often read.",
        "перед глаголом"
      ],
      [
        "to be",
        "She is always busy.",
        "после be"
      ],
      [
        "вопрос",
        "Do you usually walk?",
        "после подлежащего"
      ]
    ],
    "examples": [
      [
        "He usually walks to work.",
        "Он обычно ходит на работу пешком.",
        "Usually перед walks."
      ],
      [
        "I am never late.",
        "Я никогда не опаздываю.",
        "Never после am."
      ]
    ],
    "questions": [
      {
        "prompt": "I ___ drink tea. (часто)",
        "answers": [
          "often"
        ],
        "wrong": [
          "always",
          "never"
        ],
        "why": "Often означает «часто» и описывает повторяющееся действие, а не процесс сейчас."
      },
      {
        "prompt": "She is ___ tired after work. (всегда)",
        "answers": [
          "always"
        ],
        "wrong": [
          "never",
          "sometimes"
        ],
        "why": "С обычным глаголом always обычно стоит перед ним, но с be — после is."
      },
      {
        "prompt": "He ___ goes there. (никогда)",
        "answers": [
          "never"
        ],
        "wrong": [
          "always",
          "usually"
        ],
        "why": "Never само означает «никогда не». Дополнительное don't в стандартной форме не нужно."
      },
      {
        "prompt": "Do you ___ work on Sundays? (обычно)",
        "answers": [
          "usually"
        ],
        "wrong": [
          "never",
          "always"
        ],
        "why": "Usually означает «обычно»: действие происходит регулярно, но не обязательно всегда."
      },
      {
        "prompt": "We ___ eat out. (иногда)",
        "answers": [
          "sometimes"
        ],
        "wrong": [
          "never",
          "always"
        ],
        "why": "Sometimes — «иногда», то есть действие повторяется лишь время от времени."
      },
      {
        "type": "translate",
        "prompt": "Я всегда завтракаю. (have breakfast)",
        "answers": [
          "I always have breakfast."
        ],
        "wrong": [],
        "why": "Always перед обычным глаголом have показывает постоянную привычку."
      },
      {
        "type": "correct",
        "prompt": "He doesn't never read. (сохрани смысл never; стандартная письменная речь)",
        "answers": [
          "He never reads."
        ],
        "wrong": [],
        "why": "Never уже выражает отрицание; с he обычный глагол read получает -s: reads."
      },
      {
        "type": "order",
        "prompt": "Она обычно дома.",
        "answers": [
          "She is usually at home.",
          "Usually she is at home.",
          "She usually is at home."
        ],
        "wrong": [],
        "words": [
          "She",
          "is",
          "usually",
          "at",
          "home"
        ],
        "why": "Usually ставится после is, потому что is — форма be."
      },
      {
        "type": "rewrite",
        "prompt": "I drink coffee. → Добавь often.",
        "answers": [
          "I often drink coffee.",
          "I drink coffee often."
        ],
        "wrong": [],
        "why": "Often обычно стоит перед drink, но может стоять в конце: I drink coffee often."
      },
      {
        "type": "translate",
        "prompt": "Он никогда не опаздывает. (be late)",
        "answers": [
          "He is never late.",
          "He's never late."
        ],
        "wrong": [],
        "why": "Never ставится после is и выражает «никогда не опаздывает»."
      }
    ]
  },
  {
    "id": "countability",
    "level": "A1",
    "category": "Существительные",
    "title": "Countable / uncountable",
    "subtitle": "Что можно посчитать",
    "rule": "Book можно посчитать: one book, two books. Water, rice, information обычно считаются массой или общим понятием, поэтому не говорят two waters в нейтральном значении. Чтобы посчитать порции, назови единицу: two glasses of water. С исчисляемым существительным в единственном числе обычно нужен a/an, the или другое определяющее слово: a chair, my chair. С неисчисляемым нельзя использовать a/an в его обычном неисчисляемом значении: some advice.",
    "note": "Advice и information в английском обычно неисчисляемые, хотя по-русски «советы» и «сведения» могут считаться. Используй a piece of advice, some information. В кафе two waters может означать две порции или бутылки воды; это особый контекст, а не основное правило.",
    "table": [
      [
        "исчисляемое",
        "a chair / two chairs",
        "стулья"
      ],
      [
        "неисчисляемое",
        "some water",
        "вода"
      ],
      [
        "порция",
        "a cup of tea",
        "чашка чая"
      ]
    ],
    "examples": [
      [
        "I need some information.",
        "Мне нужна информация.",
        "Information не требует множественного числа."
      ],
      [
        "We bought two bottles of water.",
        "Мы купили две бутылки воды.",
        "Считаем бутылки, а не воду."
      ]
    ],
    "questions": [
      {
        "prompt": "I need some ___. (информация)",
        "answers": [
          "information"
        ],
        "wrong": [
          "informations",
          "an information"
        ],
        "why": "Information обычно неисчисляемое: для некоторого количества используют some information, а не informations."
      },
      {
        "prompt": "Two ___ of water, please. (стакана)",
        "answers": [
          "glasses"
        ],
        "wrong": [
          "glass",
          "a glass"
        ],
        "why": "Two относится к стаканам, поэтому glass получает -es: two glasses of water."
      },
      {
        "prompt": "She gave me some ___. (совет)",
        "answers": [
          "advice"
        ],
        "wrong": [
          "advices",
          "an advice"
        ],
        "why": "Advice обычно неисчисляемое; отдельный совет — a piece of advice, а не an advice."
      },
      {
        "prompt": "There are three ___. (chair)",
        "answers": [
          "chairs"
        ],
        "wrong": [
          "chair",
          "chaires"
        ],
        "why": "Chair — предмет, который можно посчитать. После числительного больше одного нужна форма chairs."
      },
      {
        "prompt": "A piece of ___. (совет)",
        "answers": [
          "advice"
        ],
        "wrong": [
          "advices",
          "an advice"
        ],
        "why": "Piece позволяет посчитать отдельный совет; advice остаётся в неисчисляемой форме."
      },
      {
        "type": "translate",
        "prompt": "Мне нужна вода.",
        "answers": [
          "I need water.",
          "I need some water."
        ],
        "wrong": [],
        "why": "Water в общем смысле неисчисляемое. Артикль a не нужен; some water тоже возможно в подходящем контексте."
      },
      {
        "type": "correct",
        "prompt": "He gave me an advice.",
        "answers": [
          "He gave me some advice.",
          "He gave me a piece of advice.",
          "He gave me advice."
        ],
        "wrong": [],
        "why": "Advice нельзя употреблять с an в обычном значении. Some advice обозначает некоторое количество советов."
      },
      {
        "type": "order",
        "prompt": "Есть две чашки чая.",
        "answers": [
          "There are two cups of tea."
        ],
        "wrong": [],
        "words": [
          "There",
          "are",
          "two",
          "cups",
          "of",
          "tea"
        ],
        "why": "Считаются чашки, а tea обозначает их содержимое. Поэтому cups во множественном числе."
      },
      {
        "type": "rewrite",
        "prompt": "Some advice → один совет, используй piece.",
        "answers": [
          "a piece of advice",
          "one piece of advice"
        ],
        "wrong": [],
        "why": "A piece of advice — единица неисчисляемого advice, то есть один совет."
      },
      {
        "type": "translate",
        "prompt": "Две бутылки воды (словосочетание).",
        "answers": [
          "two bottles of water"
        ],
        "wrong": [],
        "why": "Two относится к bottles; water остаётся без окончания множественного числа."
      }
    ]
  },
  {
    "id": "past-simple",
    "level": "A2",
    "category": "Времена",
    "title": "Past Simple",
    "subtitle": "Прошедшее простое",
    "rule": "Когда рассказываешь о том, что произошло в законченном прошлом, используй Past Simple. I worked yesterday — я вчера работал. К обычным глаголам добавляем -ed, а неправильные меняют форму: go → went, see → saw. Для to be используются was и were. Прошедшее состояние тоже может быть выражено Past Simple: I was tired. Для обычного глагола используй did только в вопросе и отрицании; в утверждении ставь V2.",
    "table": [
      [
        "Утверждение",
        "I worked.",
        "She went."
      ],
      [
        "Отрицание",
        "I didn't work.",
        "She didn't go."
      ],
      [
        "Вопрос",
        "Did you work?",
        "Did she go?"
      ]
    ],
    "note": "Did уже показывает прошедшее время. Поэтому She didn't go и Did she go?, а не didn't went. С was/were дополнительное did не нужно: Were you home?",
    "examples": [
      [
        "I visited Rome last year.",
        "Я посетил Рим в прошлом году.",
        "Last year — законченный период, поэтому visited."
      ],
      [
        "She didn't go to work yesterday.",
        "Вчера она не ходила на работу.",
        "После didn't используем go, хотя всё предложение относится к прошлому."
      ]
    ],
    "questions": [
      {
        "prompt": "I ___ him yesterday. (see, законченное событие)",
        "answers": [
          "saw"
        ],
        "wrong": [
          "see",
          "seen"
        ],
        "why": "Yesterday — законченный момент в прошлом. У see особая прошедшая форма saw."
      },
      {
        "prompt": "She didn't ___ to school. (go)",
        "answers": [
          "go"
        ],
        "wrong": [
          "went",
          "gone"
        ],
        "why": "Didn't уже показывает прошлое и отрицание, поэтому go, а не went."
      },
      {
        "prompt": "___ you call me yesterday?",
        "answers": [
          "Did"
        ],
        "wrong": [
          "Do",
          "Were"
        ],
        "why": "Для вопроса о законченном действии в прошлом нужен did перед you."
      },
      {
        "prompt": "They ___ at home last night.",
        "answers": [
          "were"
        ],
        "wrong": [
          "was",
          "are"
        ],
        "why": "Это состояние в прошлом. С they прошедшая форма be — were."
      },
      {
        "prompt": "He ___ the door yesterday. (open)",
        "answers": [
          "opened"
        ],
        "wrong": [],
        "why": "Open — обычный глагол. Для Past Simple добавляем -ed: opened."
      },
      {
        "type": "translate",
        "prompt": "Я видел её вчера. (see, Past Simple)",
        "answers": [
          "I saw her yesterday.",
          "Yesterday I saw her.",
          "Yesterday, I saw her."
        ],
        "wrong": [],
        "why": "Yesterday — законченное прошлое, see → saw."
      },
      {
        "type": "correct",
        "prompt": "She didn't went home.",
        "answers": [
          "She didn't go home.",
          "She did not go home."
        ],
        "wrong": [],
        "why": "После did нужна начальная форма go."
      },
      {
        "type": "order",
        "prompt": "Ты звонил ему вчера?",
        "answers": [
          "Did you call him yesterday?"
        ],
        "wrong": [],
        "words": [
          "Did",
          "you",
          "call",
          "him",
          "yesterday"
        ],
        "why": "Did перед you, call без прошедшего окончания."
      },
      {
        "type": "rewrite",
        "prompt": "They visited Rome. → Задай общий вопрос.",
        "answers": [
          "Did they visit Rome?"
        ],
        "wrong": [],
        "why": "Did уже выражает прошлое."
      },
      {
        "type": "translate",
        "prompt": "Мы были дома вчера.",
        "answers": [
          "We were at home yesterday.",
          "We were home yesterday.",
          "Yesterday we were at home.",
          "Yesterday we were home.",
          "Yesterday, we were at home.",
          "Yesterday, we were home."
        ],
        "wrong": [],
        "why": "С we прошедшая форма be — were."
      }
    ]
  },
  {
    "id": "irregular",
    "level": "A2",
    "category": "Глаголы",
    "title": "Неправильные глаголы",
    "subtitle": "V1, V2, V3",
    "rule": "У неправильных глаголов нужно запоминать три формы. V1 — обычная форма (go), V2 — действие в законченном прошлом (went), V3 — форма для Perfect или пассивных конструкций (gone). Лучше запоминать их в предложениях, а не только списком. Третья форма сама по себе не означает конкретное время: I have written, I had written, the letter was written. Время определяется всей конструкцией.",
    "table": [
      [
        "go",
        "went",
        "gone"
      ],
      [
        "see",
        "saw",
        "seen"
      ],
      [
        "do",
        "did",
        "done"
      ],
      [
        "write",
        "wrote",
        "written"
      ],
      [
        "take",
        "took",
        "taken"
      ],
      [
        "eat",
        "ate",
        "eaten"
      ],
      [
        "buy",
        "bought",
        "bought"
      ],
      [
        "read /riːd/",
        "read /red/",
        "read /red/"
      ],
      [
        "be",
        "was / were",
        "been"
      ],
      [
        "have",
        "had",
        "had"
      ],
      [
        "make",
        "made",
        "made"
      ],
      [
        "come",
        "came",
        "come"
      ],
      [
        "give",
        "gave",
        "given"
      ],
      [
        "speak",
        "spoke",
        "spoken"
      ],
      [
        "know",
        "knew",
        "known"
      ]
    ],
    "note": "I went yesterday, но I have gone. После did возвращаемся к V1: Did you go? V3 не употребляется самостоятельно вместо обычного глагола прошедшего времени.",
    "examples": [
      [
        "She wrote a letter yesterday.",
        "Она написала письмо вчера.",
        "Yesterday указывает на Past Simple; write превращается в wrote."
      ],
      [
        "I have seen this film.",
        "Я уже видел этот фильм.",
        "После have нужна третья форма: seen, а не saw."
      ]
    ],
    "questions": [
      {
        "prompt": "go — ___ — gone",
        "answers": [
          "went"
        ],
        "wrong": [
          "goed",
          "gone"
        ],
        "why": "Went — вторая форма go, которую используем в обычном утвердительном Past Simple."
      },
      {
        "prompt": "write — wrote — ___",
        "answers": [
          "written"
        ],
        "wrong": [
          "writed",
          "wrote"
        ],
        "why": "Written — третья форма write. Wrote — вторая, для Past Simple."
      },
      {
        "prompt": "I ___ breakfast at eight yesterday. (eat)",
        "answers": [
          "ate"
        ],
        "wrong": [
          "eaten",
          "eat"
        ],
        "why": "Yesterday указывает на Past Simple; у eat прошедшая форма ate."
      },
      {
        "prompt": "She has ___ her homework. (do)",
        "answers": [
          "done"
        ],
        "wrong": [
          "did",
          "do"
        ],
        "why": "После has нужна третья форма do — done. Did употребляется в Past Simple."
      },
      {
        "prompt": "take — took — ___",
        "answers": [
          "taken"
        ],
        "wrong": [],
        "why": "Три формы take: take, took, taken. Последняя — taken."
      },
      {
        "type": "translate",
        "prompt": "Я купил книгу вчера.",
        "answers": [
          "I bought a book yesterday.",
          "I bought the book yesterday.",
          "Yesterday I bought a book.",
          "Yesterday, I bought a book.",
          "Yesterday, I bought the book.",
          "Yesterday I bought the book."
        ],
        "wrong": [],
        "why": "Buy → bought в Past Simple."
      },
      {
        "type": "correct",
        "prompt": "He has wrote a letter.",
        "answers": [
          "He has written a letter.",
          "He's written a letter."
        ],
        "wrong": [],
        "why": "После has нужна третья форма written."
      },
      {
        "type": "order",
        "prompt": "Вчера она поехала на автобусе.",
        "answers": [
          "She took the bus yesterday.",
          "Yesterday she took the bus.",
          "Yesterday, she took the bus."
        ],
        "wrong": [],
        "words": [
          "She",
          "took",
          "the",
          "bus",
          "yesterday"
        ],
        "why": "Took — вторая форма take."
      },
      {
        "type": "rewrite",
        "prompt": "I see him every day. → Перепиши про вчера, убрав every day.",
        "answers": [
          "I saw him yesterday.",
          "Yesterday I saw him."
        ],
        "wrong": [],
        "why": "See → saw в законченном прошлом."
      },
      {
        "type": "rewrite",
        "prompt": "Запиши три формы глагола go через пробел: начальная, прошедшая, третья.",
        "answers": [
          "go went gone"
        ],
        "wrong": [],
        "why": "Go, went, gone — три формы."
      }
    ]
  },
  {
    "id": "future",
    "level": "A2",
    "category": "Времена",
    "title": "Will / going to",
    "subtitle": "Будущее",
    "rule": "О будущем можно сказать по-разному. Will часто используют для обещания, решения прямо сейчас или прогноза. Be going to — когда план уже есть или видны признаки будущего события. Present Continuous подходит для конкретных договорённостей: I'm meeting Tom at six. Задай себе вопрос: решаю сейчас, уже намеревался или договорился о конкретной встрече? Например: I'll call him (решение); I'm going to call him (намерение); I'm meeting him at six (договорённость).",
    "table": [
      [
        "will + V1",
        "I'll help you.",
        "решение сейчас"
      ],
      [
        "be going to + V1",
        "I'm going to study.",
        "намерение"
      ],
      [
        "Present Continuous",
        "I'm meeting Tom at six.",
        "договорённость"
      ]
    ],
    "note": "Will и going to иногда подходят в одной ситуации, но смысловой акцент отличается. После will нужен обычный глагол: will go. Перед going to нужен am, is или are. Для будущих договорённостей подходит и Present Continuous: I'm meeting Tom at six. Для расписаний часто используется Present Simple: The train leaves at six.",
    "examples": [
      [
        "Look at those clouds! It's going to rain.",
        "Посмотри на тучи! Сейчас пойдёт дождь.",
        "Тучи — видимый признак дождя, поэтому going to естественно."
      ],
      [
        "I promise I will call.",
        "Обещаю позвонить.",
        "Говорящий даёт обещание, поэтому will подходит."
      ]
    ],
    "questions": [
      {
        "prompt": "I promise I ___ call you.",
        "answers": [
          "will"
        ],
        "wrong": [
          "am",
          "going"
        ],
        "why": "I promise вводит обещание; will естественно передаёт обязательство позвонить."
      },
      {
        "prompt": "Look at the clouds! It is ___ rain.",
        "answers": [
          "going to"
        ],
        "wrong": [
          "go to",
          "will"
        ],
        "why": "Тучи — видимый признак дождя. После is подходит going to, затем rain."
      },
      {
        "prompt": "I ___ going to study.",
        "answers": [
          "am"
        ],
        "wrong": [
          "will",
          "are"
        ],
        "why": "Перед going to нужен be; с I его форма am."
      },
      {
        "prompt": "She will ___ tomorrow.",
        "answers": [
          "come"
        ],
        "wrong": [
          "comes",
          "coming"
        ],
        "why": "После will основной глагол не меняется: come, а не comes."
      },
      {
        "prompt": "They are going ___ travel.",
        "answers": [
          "to"
        ],
        "wrong": [],
        "why": "Конструкция намерения: are going to + travel. To — её обязательная часть."
      },
      {
        "type": "translate",
        "prompt": "Я обещаю, что позвоню тебе.",
        "answers": [
          "I promise I will call you.",
          "I promise I'll call you.",
          "I promise that I will call you.",
          "I promise that I'll call you."
        ],
        "wrong": [],
        "why": "Will естественно для обещания."
      },
      {
        "type": "correct",
        "prompt": "She will goes home.",
        "answers": [
          "She will go home.",
          "She'll go home."
        ],
        "wrong": [],
        "why": "После will начальная форма go."
      },
      {
        "type": "order",
        "prompt": "Мы собираемся путешествовать.",
        "answers": [
          "We are going to travel."
        ],
        "wrong": [],
        "words": [
          "We",
          "are",
          "going",
          "to",
          "travel"
        ],
        "why": "Are going to выражает намерение."
      },
      {
        "type": "rewrite",
        "prompt": "I plan to study tonight. → Перепиши с be going to.",
        "answers": [
          "I am going to study tonight.",
          "I'm going to study tonight."
        ],
        "wrong": [],
        "why": "План: am going to + study."
      },
      {
        "type": "translate",
        "prompt": "Посмотри на тучи! Пойдёт дождь. (переведи только второе предложение с going to)",
        "answers": [
          "It is going to rain.",
          "It's going to rain."
        ],
        "wrong": [],
        "why": "Видимые признаки: be going to."
      }
    ]
  },
  {
    "id": "quantifiers",
    "level": "A2",
    "category": "Существительные",
    "title": "Much / many / some / any",
    "subtitle": "Количество",
    "rule": "Сначала реши, можно ли посчитать предметы по одному. Books можно: many books, a few books. Water обычно нельзя: much water, a little water. Some означает некоторое количество, any часто встречается в вопросах и отрицаниях. A lot of подходит и для книг, и для воды. A few friends — несколько друзей; few friends — мало друзей. A little time — немного времени; little time — времени мало. Артикль a здесь меняет смысл.",
    "table": [
      [
        "many",
        "many books",
        "много книг"
      ],
      [
        "much",
        "much water",
        "много воды"
      ],
      [
        "some",
        "some milk",
        "немного молока"
      ],
      [
        "any",
        "any questions?",
        "какие-нибудь вопросы"
      ],
      [
        "a few / a little",
        "a few apples / a little sugar",
        "несколько / немного"
      ]
    ],
    "note": "Much часто звучит естественнее в вопросах и отрицаниях, а в обычных утверждениях чаще a lot of. В предложении угощения можно some: Would you like some tea? Few/little без a часто означают, что количества недостаточно.",
    "examples": [
      [
        "We have a little time.",
        "У нас есть немного времени.",
        "Time обычно неисчисляемое, a little — небольшое количество."
      ],
      [
        "Are there any questions?",
        "Есть вопросы?",
        "Any естественно в нейтральном вопросе о наличии вопросов."
      ]
    ],
    "questions": [
      {
        "prompt": "How ___ books do you have?",
        "answers": [
          "many"
        ],
        "wrong": [
          "much",
          "little"
        ],
        "why": "Books можно посчитать по одному, поэтому many: how many books?"
      },
      {
        "prompt": "How ___ water do you need?",
        "answers": [
          "much"
        ],
        "wrong": [
          "many",
          "few"
        ],
        "why": "Water обычно не считают поштучно, поэтому how much water?"
      },
      {
        "prompt": "There isn't ___ milk left.",
        "answers": [
          "any"
        ],
        "wrong": [
          "many",
          "few"
        ],
        "why": "В нейтральном отрицании о наличии молока используется any."
      },
      {
        "prompt": "Would you like ___ tea? (вежливо предлагаешь чай)",
        "answers": [
          "some"
        ],
        "wrong": [
          "many",
          "few"
        ],
        "why": "В предложении угощения обычно используют some, хотя формально это вопрос."
      },
      {
        "prompt": "We have a ___ apples. (несколько)",
        "answers": [
          "few"
        ],
        "wrong": [],
        "why": "Apples можно посчитать. A few значит «несколько», a little — для неисчисляемых."
      },
      {
        "type": "translate",
        "prompt": "Сколько книг у тебя?",
        "answers": [
          "How many books do you have?",
          "How many books have you got?"
        ],
        "wrong": [],
        "why": "Books — исчисляемое, поэтому many."
      },
      {
        "type": "correct",
        "prompt": "How many water do you need?",
        "answers": [
          "How much water do you need?"
        ],
        "wrong": [],
        "why": "Water неисчисляемое, поэтому much."
      },
      {
        "type": "order",
        "prompt": "Молока не осталось.",
        "answers": [
          "There isn't any milk left."
        ],
        "wrong": [],
        "words": [
          "There",
          "isn't",
          "any",
          "milk",
          "left"
        ],
        "why": "Any естественно в отрицании."
      },
      {
        "type": "rewrite",
        "prompt": "We have some apples. → Сделай отрицание с any.",
        "answers": [
          "We don't have any apples.",
          "We do not have any apples.",
          "We haven't got any apples.",
          "We have not got any apples."
        ],
        "wrong": [],
        "why": "В нейтральном отрицании some заменяется any."
      },
      {
        "type": "translate",
        "prompt": "У нас есть немного времени. (используй a little)",
        "answers": [
          "We have a little time.",
          "We've got a little time.",
          "We have got a little time."
        ],
        "wrong": [],
        "why": "Time обычно неисчисляемое. A little time означает «немного времени»."
      }
    ]
  },
  {
    "id": "comparison",
    "level": "A2",
    "category": "Прилагательные",
    "title": "Степени сравнения",
    "subtitle": "Bigger, more useful, the best",
    "rule": "Если сравниваешь два предмета, нужна форма «больше/интереснее»: bigger, more interesting. Если выделяешь один среди группы — форма «самый»: the biggest, the most interesting. Короткие прилагательные часто получают -er/-est, длинные — more/most. У некоторых двусложных прилагательных возможны обе модели; не выбирай окончание только по числу букв. Частая модель: happy → happier → happiest, big → bigger → biggest. Для равенства используй as + прилагательное в обычной форме + as: as tall as me.",
    "table": [
      [
        "small",
        "smaller",
        "the smallest"
      ],
      [
        "big",
        "bigger",
        "the biggest"
      ],
      [
        "happy",
        "happier",
        "the happiest"
      ],
      [
        "interesting",
        "more interesting",
        "the most interesting"
      ],
      [
        "good / bad",
        "better / worse",
        "the best / the worst"
      ]
    ],
    "note": "Не складывай два способа сравнения: more bigger — ошибка. Good и bad меняются особым образом: better/best, worse/worst. Than вводит второй предмет сравнения.",
    "examples": [
      [
        "This book is more interesting than that one.",
        "Эта книга интереснее той.",
        "Interesting длинное слово, поэтому more; than связывает два предмета."
      ],
      [
        "It is the best option.",
        "Это лучший вариант.",
        "Best — неправильная превосходная форма good."
      ]
    ],
    "questions": [
      {
        "prompt": "This bag is ___ than that one. (big)",
        "answers": [
          "bigger"
        ],
        "wrong": [
          "more big",
          "biggest"
        ],
        "why": "Than показывает сравнение двух предметов. Big удваивает g перед -er: bigger."
      },
      {
        "prompt": "She is the ___ student. (good)",
        "answers": [
          "best"
        ],
        "wrong": [
          "better",
          "goodest"
        ],
        "why": "The ... student выделяет одного среди группы. Good → better → best."
      },
      {
        "prompt": "This film is ___ interesting than the other.",
        "answers": [
          "more"
        ],
        "wrong": [
          "most",
          "muchest"
        ],
        "why": "Interesting — длинное прилагательное, для сравнения с другим используем more."
      },
      {
        "prompt": "It is the ___ day of the year. (cold)",
        "answers": [
          "coldest"
        ],
        "wrong": [
          "colder",
          "most cold"
        ],
        "why": "Of the year задаёт группу сравнения: нужен самый холодный день, coldest."
      },
      {
        "prompt": "Today is ___ than yesterday. (bad)",
        "answers": [
          "worse"
        ],
        "wrong": [],
        "why": "Than требует сравнительной формы. Bad → worse, не badder."
      },
      {
        "type": "translate",
        "prompt": "Этот дом больше того.",
        "answers": [
          "This house is bigger than that one.",
          "This house is bigger than that house.",
          "This house is larger than that one.",
          "This house is larger than that house."
        ],
        "wrong": [],
        "why": "Big → bigger; than вводит второй объект."
      },
      {
        "type": "correct",
        "prompt": "This book is more cheaper.",
        "answers": [
          "This book is cheaper."
        ],
        "wrong": [],
        "why": "More и -er не совмещают."
      },
      {
        "type": "order",
        "prompt": "Она лучший игрок.",
        "answers": [
          "She is the best player."
        ],
        "wrong": [],
        "words": [
          "She",
          "is",
          "the",
          "best",
          "player"
        ],
        "why": "Best — превосходная форма good."
      },
      {
        "type": "rewrite",
        "prompt": "This bag is small. → Сравни с той сумкой: эта меньше.",
        "answers": [
          "This bag is smaller than that one.",
          "This bag is smaller than that bag."
        ],
        "wrong": [],
        "why": "Small → smaller, затем than."
      },
      {
        "type": "translate",
        "prompt": "Это самый интересный фильм.",
        "answers": [
          "This is the most interesting film.",
          "This is the most interesting movie.",
          "It is the most interesting film.",
          "It's the most interesting film.",
          "It is the most interesting movie.",
          "It's the most interesting movie."
        ],
        "wrong": [],
        "why": "Длинное прилагательное: the most interesting."
      }
    ]
  },
  {
    "id": "modals",
    "level": "A2",
    "category": "Глаголы",
    "title": "Can / must / should / have to",
    "subtitle": "Модальные глаголы",
    "rule": "Can — умею или могу; should — стоит сделать; must — обязательно нужно; have to — приходится или необходимо. Эти слова показывают отношение к действию, а не само действие. Например, I can swim — я умею плавать; I should swim — мне стоит поплавать. Can/should/must не меняются по лицам, а вопрос обычно строится без do: Can she swim? Have to — отдельная конструкция, поэтому Does she have to work?",
    "table": [
      [
        "can + V1",
        "I can swim.",
        "умение"
      ],
      [
        "must + V1",
        "You must stop.",
        "необходимость"
      ],
      [
        "should + V1",
        "You should rest.",
        "совет"
      ],
      [
        "have to + V1",
        "She has to work.",
        "обязанность"
      ],
      [
        "mustn't",
        "You mustn't enter.",
        "запрещено"
      ],
      [
        "don't have to",
        "You don't have to come.",
        "не обязательно"
      ]
    ],
    "note": "После can, must, should не добавляем to или -s: she can swim. Have to ведёт себя иначе: she has to work. Mustn't — нельзя, don't have to — не обязательно. Это разные смыслы. Must и have to часто пересекаются по смыслу; различие не сводится строго к внутренней и внешней обязанности.",
    "examples": [
      [
        "You should see a doctor.",
        "Тебе стоит обратиться к врачу.",
        "Should — совет, не строгий приказ."
      ],
      [
        "You don't have to come.",
        "Тебе не обязательно приходить.",
        "Don't have to оставляет человеку выбор: приходить можно, но необязательно."
      ]
    ],
    "questions": [
      {
        "prompt": "She can ___ very well. (sing)",
        "answers": [
          "sing"
        ],
        "wrong": [
          "sings",
          "to sing"
        ],
        "why": "После can нужен глагол без to и без -s, независимо от лица: she can sing."
      },
      {
        "prompt": "You ___ smoke here. It is forbidden. (используй must)",
        "answers": [
          "mustn't",
          "must not"
        ],
        "wrong": [
          "don't have to",
          "should"
        ],
        "why": "Mustn't / must not означает запрет. Don't have to — всего лишь отсутствие необходимости."
      },
      {
        "prompt": "You look tired. You ___ rest. (совет)",
        "answers": [
          "should"
        ],
        "wrong": [
          "mustn't",
          "can't"
        ],
        "why": "Нужен совет, а не запрет: should rest."
      },
      {
        "prompt": "He ___ to work tomorrow. (have to)",
        "answers": [
          "has"
        ],
        "wrong": [
          "have",
          "must"
        ],
        "why": "Have to меняется по лицам; с he используем has to."
      },
      {
        "prompt": "I can ___ English. (speak)",
        "answers": [
          "speak"
        ],
        "wrong": [],
        "why": "Can уже выражает способность, после него обычная форма speak."
      },
      {
        "type": "translate",
        "prompt": "Тебе стоит отдохнуть. (используй should)",
        "answers": [
          "You should rest.",
          "You should get some rest.",
          "You should take a rest."
        ],
        "wrong": [],
        "why": "Should выражает совет."
      },
      {
        "type": "correct",
        "prompt": "He can to swim.",
        "answers": [
          "He can swim."
        ],
        "wrong": [],
        "why": "После can не ставим to."
      },
      {
        "type": "order",
        "prompt": "Вам нельзя входить. (используй must)",
        "answers": [
          "You must not enter."
        ],
        "wrong": [],
        "words": [
          "You",
          "must",
          "not",
          "enter"
        ],
        "why": "Must not выражает запрет."
      },
      {
        "type": "rewrite",
        "prompt": "It isn't necessary for you to come. → Перепиши с have to.",
        "answers": [
          "You don't have to come.",
          "You do not have to come."
        ],
        "wrong": [],
        "why": "Don't have to означает отсутствие необходимости."
      },
      {
        "type": "translate",
        "prompt": "Ей нужно работать завтра. (используй have to)",
        "answers": [
          "She has to work tomorrow.",
          "Tomorrow she has to work."
        ],
        "wrong": [],
        "why": "Have to с she меняется на has to."
      }
    ]
  },
  {
    "id": "word-order",
    "level": "A2",
    "category": "Предложения",
    "title": "Порядок слов и вопросы",
    "subtitle": "Subject + verb + object",
    "rule": "В обычном английском предложении сначала ставим того, кто действует, затем действие, затем объект: She likes music. В русском порядок гибче. В вопросе часто нужен помощник перед человеком: Does she like music? Если спрашиваем где, когда или что, это слово идёт первым. С be и модальными глаголами не нужен отдельный do: Is she ready? Can she swim? Если вопросительное слово является объектом, помощник обычно нужен: Who did you call?",
    "table": [
      [
        "Утверждение",
        "She likes music.",
        "S + V + O"
      ],
      [
        "Общий вопрос",
        "Does she like music?",
        "Aux + S + V"
      ],
      [
        "Специальный",
        "Where does she live?",
        "Wh + Aux + S + V"
      ],
      [
        "К подлежащему",
        "Who lives here?",
        "Who + V"
      ]
    ],
    "note": "Where does she lives? — ошибка: после does пишем live. Если who само обозначает того, кто сделал действие, обычный вопрос не требует do: Who called you?",
    "examples": [
      [
        "What do you want?",
        "Чего ты хочешь?",
        "What стоит первым, затем do, затем you и want."
      ],
      [
        "Who called you?",
        "Кто тебе позвонил?",
        "Who само обозначает человека, который звонил; отдельный do не нужен."
      ]
    ],
    "questions": [
      {
        "prompt": "Where ___ she live?",
        "answers": [
          "does"
        ],
        "wrong": [
          "do",
          "is"
        ],
        "why": "Where начинает вопрос. С she в Present Simple помощник does, затем she live."
      },
      {
        "prompt": "Who ___ you yesterday? (call)",
        "answers": [
          "called"
        ],
        "wrong": [
          "did called",
          "calling"
        ],
        "why": "Who сам обозначает того, кто звонил, поэтому обычный вопрос строится без did: Who called you?"
      },
      {
        "prompt": "___ you like music?",
        "answers": [
          "Do"
        ],
        "wrong": [
          "Does",
          "Is"
        ],
        "why": "Вопрос о предпочтении в Present Simple с you начинается с do."
      },
      {
        "prompt": "What did he ___? (say)",
        "answers": [
          "say"
        ],
        "wrong": [
          "said",
          "says"
        ],
        "why": "Did уже выражает прошлое, поэтому say остаётся в начальной форме."
      },
      {
        "prompt": "Where ___ they going?",
        "answers": [
          "are"
        ],
        "wrong": [],
        "why": "Действие выражено going. С they нужна форма are, которую ставим перед they в вопросе."
      },
      {
        "type": "translate",
        "prompt": "Где ты живёшь?",
        "answers": [
          "Where do you live?"
        ],
        "wrong": [],
        "why": "Where + do + you + live."
      },
      {
        "type": "correct",
        "prompt": "Where she does live?",
        "answers": [
          "Where does she live?"
        ],
        "wrong": [],
        "why": "В вопросе does перед подлежащим she."
      },
      {
        "type": "order",
        "prompt": "Что ты купил?",
        "answers": [
          "What did you buy?"
        ],
        "wrong": [],
        "words": [
          "What",
          "did",
          "you",
          "buy"
        ],
        "why": "What + did + you + начальная форма buy."
      },
      {
        "type": "rewrite",
        "prompt": "Someone called you. → Спроси, кто тебе позвонил.",
        "answers": [
          "Who called you?"
        ],
        "wrong": [],
        "why": "Who само является подлежащим."
      },
      {
        "type": "translate",
        "prompt": "Почему он ушёл?",
        "answers": [
          "Why did he leave?"
        ],
        "wrong": [],
        "why": "Why первым, затем did + he + leave."
      }
    ]
  },
  {
    "id": "reflexives",
    "level": "A2",
    "category": "Местоимения",
    "title": "Reflexive pronouns",
    "subtitle": "Myself, yourself, themselves",
    "rule": "Когда действие возвращается к тому, кто его делает, используй myself, yourself, himself, herself, itself, ourselves, yourselves, themselves. She hurt herself — она поранилась. Эти формы также подчёркивают, что человек сделал что-то сам. Сравни She saw her (она увидела другую женщину) и She saw herself (она увидела себя). By myself означает «самостоятельно» или «в одиночестве», в зависимости от контекста.",
    "note": "Не говори I enjoyed me, если имеешь в виду себя: I enjoyed myself. Но для обычных действий вроде wash или dress возвратное местоимение часто не нужно.",
    "table": [
      [
        "I / you (один)",
        "myself / yourself",
        "себя / сам"
      ],
      [
        "he / she / it",
        "himself / herself / itself",
        "себя / сам"
      ],
      [
        "we / they",
        "ourselves / themselves",
        "себя / сами"
      ],
      [
        "you (несколько)",
        "yourselves",
        "себя / сами"
      ]
    ],
    "examples": [
      [
        "He taught himself French.",
        "Он сам выучил французский.",
        "Himself относится к he."
      ],
      [
        "I made it myself.",
        "Я сделал это сам.",
        "Myself подчёркивает самостоятельность."
      ]
    ],
    "questions": [
      {
        "prompt": "She hurt ___. (она поранилась)",
        "answers": [
          "herself"
        ],
        "wrong": [
          "himself",
          "her"
        ],
        "why": "She действует на себя."
      },
      {
        "prompt": "We enjoyed ___. (мы хорошо провели время)",
        "answers": [
          "ourselves"
        ],
        "wrong": [
          "ourself",
          "us"
        ],
        "why": "We → ourselves."
      },
      {
        "prompt": "They introduced ___. (они представились)",
        "answers": [
          "themselves"
        ],
        "wrong": [
          "theirselves",
          "them"
        ],
        "why": "They представились сами."
      },
      {
        "prompt": "I did it ___. (самостоятельно, без помощи)",
        "answers": [
          "myself"
        ],
        "wrong": [
          "me",
          "mine"
        ],
        "why": "Myself подчёркивает самостоятельность."
      },
      {
        "prompt": "Help ___, Tom. (угощайся)",
        "answers": [
          "yourself"
        ],
        "wrong": [
          "yourselves",
          "you"
        ],
        "why": "Обращение к одному человеку."
      },
      {
        "type": "translate",
        "prompt": "Он поранился. (hurt)",
        "answers": [
          "He hurt himself."
        ],
        "wrong": [],
        "why": "Himself возвращает действие к he."
      },
      {
        "type": "correct",
        "prompt": "We enjoyed ourself.",
        "answers": [
          "We enjoyed ourselves."
        ],
        "wrong": [],
        "why": "We требует ourselves."
      },
      {
        "type": "order",
        "prompt": "Она сделала это сама.",
        "answers": [
          "She did it herself."
        ],
        "wrong": [],
        "words": [
          "She",
          "did",
          "it",
          "herself"
        ],
        "why": "Herself подчёркивает самостоятельность."
      },
      {
        "type": "rewrite",
        "prompt": "I made this cake without help. → Используй myself.",
        "answers": [
          "I made this cake myself."
        ],
        "wrong": [],
        "why": "Myself — сам."
      },
      {
        "type": "translate",
        "prompt": "Они представились.",
        "answers": [
          "They introduced themselves."
        ],
        "wrong": [],
        "why": "They → themselves."
      }
    ]
  },
  {
    "id": "too-enough",
    "level": "A2",
    "category": "Прилагательные",
    "title": "Too / enough",
    "subtitle": "Слишком или достаточно",
    "rule": "Too означает «слишком»: too cold — слишком холодно. Enough означает «достаточно». После прилагательного enough ставится сзади: warm enough. Перед существительным — спереди: enough money. Для результата используй too + прилагательное + to + глагол: too tired to work; прилагательное + enough + to + глагол: old enough to drive.",
    "note": "Very cold — просто очень холодно, too cold — холоднее, чем нужно. Не переставляй enough перед прилагательным: old enough, а не enough old.",
    "table": [
      [
        "too + признак",
        "too expensive",
        "слишком дорого"
      ],
      [
        "признак + enough",
        "good enough",
        "достаточно хорошо"
      ],
      [
        "enough + предмет",
        "enough time",
        "достаточно времени"
      ]
    ],
    "examples": [
      [
        "It's too late to call.",
        "Слишком поздно звонить.",
        "Too выражает препятствие."
      ],
      [
        "We have enough money.",
        "У нас достаточно денег.",
        "Enough перед существительным."
      ]
    ],
    "questions": [
      {
        "prompt": "This bag is ___ heavy to carry.",
        "answers": [
          "too"
        ],
        "wrong": [
          "enough",
          "many"
        ],
        "why": "Too heavy — чрезмерно тяжёлая."
      },
      {
        "prompt": "He is old ___ to drive.",
        "answers": [
          "enough"
        ],
        "wrong": [
          "too",
          "much"
        ],
        "why": "Enough после прилагательного."
      },
      {
        "prompt": "We don't have ___ time. (недостаточно времени)",
        "answers": [
          "enough"
        ],
        "wrong": [
          "too",
          "many"
        ],
        "why": "Enough перед существительным."
      },
      {
        "prompt": "It's ___ cold to swim.",
        "answers": [
          "too"
        ],
        "wrong": [
          "enough",
          "many"
        ],
        "why": "Холод мешает плавать."
      },
      {
        "prompt": "The room is big ___.",
        "answers": [
          "enough"
        ],
        "wrong": [
          "too",
          "much"
        ],
        "why": "Enough после big."
      },
      {
        "type": "translate",
        "prompt": "Слишком дорого.",
        "answers": [
          "It is too expensive.",
          "It's too expensive.",
          "Too expensive."
        ],
        "wrong": [],
        "why": "Too перед признаком."
      },
      {
        "type": "correct",
        "prompt": "She is enough tall.",
        "answers": [
          "She is tall enough.",
          "She's tall enough."
        ],
        "wrong": [],
        "why": "Enough после tall."
      },
      {
        "type": "order",
        "prompt": "У нас достаточно еды.",
        "answers": [
          "We have enough food."
        ],
        "wrong": [],
        "words": [
          "We",
          "have",
          "enough",
          "food"
        ],
        "why": "Enough перед food."
      },
      {
        "type": "rewrite",
        "prompt": "The box is so heavy that I can't lift it. → Используй too heavy и сохрани, что именно я не могу поднять коробку.",
        "answers": [
          "The box is too heavy for me to lift."
        ],
        "wrong": [],
        "why": "Too heavy выражает препятствие."
      },
      {
        "type": "translate",
        "prompt": "У нас достаточно времени.",
        "answers": [
          "We have enough time.",
          "We've got enough time.",
          "We have got enough time."
        ],
        "wrong": [],
        "why": "Enough перед time."
      }
    ]
  },
  {
    "id": "used-to",
    "level": "A2",
    "category": "Глаголы",
    "title": "Used to",
    "subtitle": "Привычки в прошлом",
    "rule": "Used to + начальная форма описывает прежнюю привычку или состояние, которого теперь обычно нет. I used to live here — раньше я жил здесь. Это не просто разовое событие. Сравни I used to work late — раньше я работал допоздна, и I'm used to working late — я привык работать допоздна. Во второй конструкции to — предлог, после него нужен -ing или существительное.",
    "note": "В стандартной учебной письменной речи после did/didn't используй use to: Did you use to live here? В реальной речи встречается и did used to, но для экзамена лучше use to. Не путай с be used to — быть привыкшим: I'm used to working late.",
    "table": [
      [
        "утверждение",
        "I used to play.",
        "раньше играл"
      ],
      [
        "отрицание",
        "I didn't use to play.",
        "раньше не играл"
      ],
      [
        "вопрос",
        "Did you use to play?",
        "раньше играл?"
      ]
    ],
    "examples": [
      [
        "I used to walk to school.",
        "Раньше я ходил в школу пешком.",
        "Прежняя привычка."
      ],
      [
        "She used to be shy.",
        "Раньше она была стеснительной.",
        "Used to может описывать состояние."
      ]
    ],
    "questions": [
      {
        "prompt": "I used to ___ here. (live)",
        "answers": [
          "live"
        ],
        "wrong": [
          "lived",
          "living"
        ],
        "why": "После used to начальная форма."
      },
      {
        "prompt": "Did you ___ to work here? (стандартная письменная форма)",
        "answers": [
          "use"
        ],
        "wrong": [
          "used",
          "using"
        ],
        "why": "После did — use."
      },
      {
        "prompt": "He didn't ___ to drink tea. (стандартная письменная форма)",
        "answers": [
          "use"
        ],
        "wrong": [
          "used",
          "using"
        ],
        "why": "После didn't — use."
      },
      {
        "prompt": "She used ___ play tennis.",
        "answers": [
          "to"
        ],
        "wrong": [
          "at",
          "for"
        ],
        "why": "Used to + глагол."
      },
      {
        "prompt": "They used to ___ friends. (be)",
        "answers": [
          "be"
        ],
        "wrong": [
          "were",
          "being"
        ],
        "why": "После used to — be."
      },
      {
        "type": "translate",
        "prompt": "Раньше я жил в Москве. (used to)",
        "answers": [
          "I used to live in Moscow."
        ],
        "wrong": [],
        "why": "Прежнее состояние."
      },
      {
        "type": "correct",
        "prompt": "He used to played tennis.",
        "answers": [
          "He used to play tennis."
        ],
        "wrong": [],
        "why": "После used to — начальная форма."
      },
      {
        "type": "order",
        "prompt": "Раньше мы встречались каждую неделю. (used to, meet)",
        "answers": [
          "We used to meet every week.",
          "Every week we used to meet."
        ],
        "wrong": [],
        "words": [
          "We",
          "used",
          "to",
          "meet",
          "every",
          "week"
        ],
        "why": "Прежняя регулярность."
      },
      {
        "type": "rewrite",
        "prompt": "She used to work here. → Задай общий вопрос.",
        "answers": [
          "Did she use to work here?"
        ],
        "wrong": [],
        "why": "После did — use to."
      },
      {
        "type": "translate",
        "prompt": "Раньше он не пил кофе. (used to)",
        "answers": [
          "He didn't use to drink coffee.",
          "He did not use to drink coffee."
        ],
        "wrong": [],
        "why": "Didn't use to выражает прошлую привычку в отрицании."
      }
    ]
  },
  {
    "id": "present-contrast",
    "level": "A2",
    "category": "Времена",
    "title": "Present Simple vs Continuous",
    "subtitle": "Привычка или процесс сейчас",
    "rule": "Present Simple описывает привычку или факт: I work here. Present Continuous описывает действие сейчас или временную ситуацию: I'm working from home this week. Выбирай по смыслу, а не только по слову now. Сравни She lives in London (обычное место жительства) и She's living with friends this month (временное жильё). Оба предложения могут описывать настоящее.",
    "note": "Глаголы состояния вроде know, want, believe обычно идут в Simple. Некоторые глаголы меняют смысл: I think you're right — мнение, I'm thinking about it — процесс размышления.",
    "table": [
      [
        "регулярно",
        "I walk to school.",
        "привычка"
      ],
      [
        "сейчас",
        "I'm walking home.",
        "процесс"
      ],
      [
        "состояние",
        "I know him.",
        "факт"
      ]
    ],
    "examples": [
      [
        "She works in a bank.",
        "Она работает в банке.",
        "Постоянная работа."
      ],
      [
        "She's working from home today.",
        "Сегодня она работает из дома.",
        "Временная ситуация."
      ]
    ],
    "questions": [
      {
        "prompt": "He usually ___ tea with breakfast. (drink, привычка)",
        "answers": [
          "drinks"
        ],
        "wrong": [
          "is drinking",
          "drink"
        ],
        "why": "Usually показывает привычное действие. В Present Simple с he/she/it используется форма drinks."
      },
      {
        "prompt": "Look! She ___ outside. (run)",
        "answers": [
          "is running"
        ],
        "wrong": [
          "runs",
          "run"
        ],
        "why": "Look! обращает внимание на происходящее сейчас. Is + running выражает процесс."
      },
      {
        "prompt": "I ___ the answer. (know)",
        "answers": [
          "know"
        ],
        "wrong": [
          "am knowing",
          "knows"
        ],
        "why": "Know описывает состояние знания, а не разворачивающееся действие, поэтому обычно используется Simple."
      },
      {
        "prompt": "They ___ with friends this week. (stay, временно)",
        "answers": [
          "are staying"
        ],
        "wrong": [
          "stays",
          "is staying"
        ],
        "why": "Речь о временном проживании, а не постоянном месте жительства: are staying."
      },
      {
        "prompt": "My sister ___ every morning. (read)",
        "answers": [
          "reads"
        ],
        "wrong": [
          "read",
          "is read"
        ],
        "why": "Регулярное действие выражено Present Simple; с he/she/it к read добавляется -s."
      },
      {
        "type": "translate",
        "prompt": "Я сейчас готовлю ужин.",
        "answers": [
          "I am cooking dinner now.",
          "I'm cooking dinner now.",
          "I am cooking dinner.",
          "I'm cooking dinner.",
          "I am cooking dinner right now.",
          "I am making dinner now.",
          "I am preparing dinner now.",
          "I am making dinner.",
          "I am preparing dinner."
        ],
        "wrong": [],
        "why": "Now и смысл предложения показывают, что готовка идёт сейчас: am + cooking."
      },
      {
        "type": "correct",
        "prompt": "I am knowing her.",
        "answers": [
          "I know her."
        ],
        "wrong": [],
        "why": "Know выражает состояние знания или знакомства. Обычно говорят I know, не I am knowing."
      },
      {
        "type": "order",
        "prompt": "Он часто играет в теннис.",
        "answers": [
          "He often plays tennis.",
          "Often he plays tennis.",
          "He plays tennis often.",
          "Often, he plays tennis."
        ],
        "wrong": [],
        "words": [
          "He",
          "often",
          "plays",
          "tennis"
        ],
        "why": "Often обозначает привычку, поэтому Present Simple; с he глагол получает -s: plays."
      },
      {
        "type": "rewrite",
        "prompt": "She reads every evening. → Опиши, что она читает прямо сейчас.",
        "answers": [
          "She is reading now.",
          "She's reading now.",
          "She is reading right now.",
          "She's reading right now."
        ],
        "wrong": [],
        "why": "Now указывает на чтение в процессе. С she нужна форма is + reading."
      },
      {
        "type": "translate",
        "prompt": "Он работает здесь каждый день.",
        "answers": [
          "He works here every day.",
          "He works here daily."
        ],
        "wrong": [],
        "why": "Every day указывает на привычный график, поэтому works, а не is working в данном контексте."
      }
    ]
  },
  {
    "id": "movement",
    "level": "A2",
    "category": "Предлоги",
    "title": "To / into / out of / across",
    "subtitle": "Предлоги движения",
    "rule": "To показывает направление к месту, into — движение внутрь, out of — наружу, across — с одной стороны на другую, through — сквозь пространство. I walked to the park — я пешком пошёл в парк; I walked into the room — вошёл в комнату. Across the street — через улицу с одной стороны на другую; along the street — вдоль улицы; through the tunnel — через внутреннее пространство туннеля.",
    "note": "С home после go обычно нет to: go home. In и on чаще обозначают положение, into и onto подчёркивают движение, хотя в реальной речи варианты иногда пересекаются.",
    "table": [
      [
        "to / into",
        "go to school / walk into a room",
        "к / внутрь"
      ],
      [
        "out of / across",
        "get out of a car / cross a road",
        "наружу / через"
      ],
      [
        "through / along",
        "walk through a tunnel / along a road",
        "сквозь / вдоль"
      ]
    ],
    "examples": [
      [
        "She ran across the street.",
        "Она перебежала улицу.",
        "Across — от одной стороны к другой."
      ],
      [
        "He walked into the kitchen.",
        "Он вошёл на кухню.",
        "Into подчёркивает вход внутрь."
      ]
    ],
    "questions": [
      {
        "prompt": "We drove ___ the airport.",
        "answers": [
          "to"
        ],
        "wrong": [
          "at",
          "on"
        ],
        "why": "Направление к аэропорту."
      },
      {
        "prompt": "She stepped ___ the room. (внутрь)",
        "answers": [
          "into"
        ],
        "wrong": [
          "across",
          "along"
        ],
        "why": "Into — движение внутрь."
      },
      {
        "prompt": "He got ___ the car. (наружу)",
        "answers": [
          "out of"
        ],
        "wrong": [
          "into",
          "across"
        ],
        "why": "Out of — выход изнутри."
      },
      {
        "prompt": "They walked ___ the tunnel. (сквозь)",
        "answers": [
          "through"
        ],
        "wrong": [
          "onto",
          "across"
        ],
        "why": "Through — через внутреннее пространство."
      },
      {
        "prompt": "I went ___ home.",
        "answers": [
          "—"
        ],
        "wrong": [
          "to",
          "at"
        ],
        "why": "Go home без предлога."
      },
      {
        "type": "translate",
        "prompt": "Она пошла в школу как ученица, а не в конкретное здание. (Past Simple, go или walk)",
        "answers": [
          "She went to school.",
          "She walked to school."
        ],
        "wrong": [],
        "why": "Когда речь о том, что она учится в школе, используем устойчивое сочетание go to school без the. С the school обычно говорят о конкретном здании."
      },
      {
        "type": "correct",
        "prompt": "I went to home.",
        "answers": [
          "I went home."
        ],
        "wrong": [],
        "why": "После go перед home не нужен to."
      },
      {
        "type": "order",
        "prompt": "Мы шли вдоль реки. (walk, along)",
        "answers": [
          "We walked along the river."
        ],
        "wrong": [],
        "words": [
          "We",
          "walked",
          "along",
          "the",
          "river"
        ],
        "why": "Along — вдоль реки."
      },
      {
        "type": "rewrite",
        "prompt": "He is in the room. → Он вошёл в комнату (используй walked).",
        "answers": [
          "He walked into the room."
        ],
        "wrong": [],
        "why": "Into подчёркивает движение внутрь."
      },
      {
        "type": "translate",
        "prompt": "Мы перешли улицу пешком. (walk across)",
        "answers": [
          "We walked across the street.",
          "We walked across the road."
        ],
        "wrong": [],
        "why": "Across — через поверхность с одной стороны на другую."
      }
    ]
  },
  {
    "id": "present-perfect",
    "level": "B1",
    "category": "Времена",
    "title": "Present Perfect",
    "subtitle": "Настоящее совершенное",
    "rule": "Present Perfect связывает прошлое с настоящим. I lost my keys yesterday — рассказываю о вчерашнем событии. I have lost my keys — важно, что ключей сейчас нет. Это время также подходит для жизненного опыта без указания завершённого момента и ситуаций, которые продолжаются до сих пор. Формула have/has + третья форма глагола. В американском английском в некоторых ситуациях с недавним результатом также употребляется Past Simple. Вопрос образуется перестановкой have/has: Have you seen it? Отрицание — have/has + not + V3. Been to обычно означает опыт посещения, gone to часто подразумевает, что человек ушёл и ещё не вернулся.",
    "table": [
      [
        "Утверждение",
        "I have finished.",
        "She has finished."
      ],
      [
        "Отрицание",
        "I haven't finished.",
        "She hasn't finished."
      ],
      [
        "Вопрос",
        "Have you finished?",
        "Has she finished?"
      ]
    ],
    "note": "Не используй Present Perfect с указанием законченного времени вроде yesterday в обычном предложении. Since указывает начало (since 2020), for — длительность (for five years).",
    "examples": [
      [
        "I have lost my keys.",
        "Я потерял ключи (сейчас их нет).",
        "Ключи потеряны раньше, но последствия важны сейчас."
      ],
      [
        "She has lived here for five years.",
        "Она живёт здесь пять лет.",
        "Она начала жить здесь пять лет назад и продолжает жить здесь."
      ]
    ],
    "questions": [
      {
        "prompt": "I ___ lost my keys. I can't find them now. (Present Perfect)",
        "answers": [
          "have"
        ],
        "wrong": [
          "has",
          "am"
        ],
        "why": "Have + lost образует Present Perfect с I. Контекст показывает, что результат важен сейчас."
      },
      {
        "prompt": "She has ___ the letter. (write)",
        "answers": [
          "written"
        ],
        "wrong": [
          "wrote",
          "write"
        ],
        "why": "После has нужна третья форма write — written."
      },
      {
        "prompt": "We have lived here ___ 2020.",
        "answers": [
          "since"
        ],
        "wrong": [
          "for",
          "at"
        ],
        "why": "2020 — начальная точка периода, поэтому since, не for."
      },
      {
        "prompt": "I ___ him yesterday. (see)",
        "answers": [
          "saw"
        ],
        "wrong": [
          "have seen",
          "has seen"
        ],
        "why": "Yesterday — законченный момент в прошлом, здесь Past Simple: saw."
      },
      {
        "prompt": "He has ___ his homework. (do)",
        "answers": [
          "done"
        ],
        "wrong": [],
        "why": "После has нужна третья форма do — done, не did."
      },
      {
        "type": "translate",
        "prompt": "Я уже закончил работу. (Present Perfect)",
        "answers": [
          "I have already finished the work.",
          "I've already finished the work.",
          "I have already finished my work.",
          "I've already finished my work.",
          "I have finished the work already.",
          "I have finished my work already."
        ],
        "wrong": [],
        "why": "Already и результат сейчас: have + finished."
      },
      {
        "type": "correct",
        "prompt": "She has saw this film.",
        "answers": [
          "She has seen this film.",
          "She's seen this film."
        ],
        "wrong": [],
        "why": "После has нужна V3 seen."
      },
      {
        "type": "order",
        "prompt": "Мы живём здесь с 2020 года.",
        "answers": [
          "We have lived here since 2020.",
          "Since 2020 we have lived here.",
          "Since 2020, we have lived here."
        ],
        "wrong": [],
        "words": [
          "We",
          "have",
          "lived",
          "here",
          "since",
          "2020"
        ],
        "why": "Since указывает начало продолжающегося периода."
      },
      {
        "type": "rewrite",
        "prompt": "She has finished the report. → Задай общий вопрос.",
        "answers": [
          "Has she finished the report?"
        ],
        "wrong": [],
        "why": "Has переносится перед she."
      },
      {
        "type": "translate",
        "prompt": "Я никогда не был в Париже. (Present Perfect)",
        "answers": [
          "I have never been to Paris.",
          "I've never been to Paris."
        ],
        "wrong": [],
        "why": "Жизненный опыт: have never been to."
      }
    ]
  },
  {
    "id": "past-cont",
    "level": "B1",
    "category": "Времена",
    "title": "Past Continuous",
    "subtitle": "Прошедшее длительное",
    "rule": "Представь кадр из прошлого: в тот момент действие уже шло. Для такого фона нужен Past Continuous: was/were + -ing. I was cooking when you called — готовка уже происходила, когда раздался звонок. Сам звонок — отдельное событие в Past Simple. Два одновременных процесса тоже могут быть в Past Continuous: I was cooking while she was studying. When и while сами по себе не определяют время.",
    "table": [
      [
        "Утверждение",
        "I was reading.",
        "They were reading."
      ],
      [
        "Отрицание",
        "I wasn't reading.",
        "They weren't reading."
      ],
      [
        "Вопрос",
        "Was she reading?",
        "Were they reading?"
      ]
    ],
    "note": "Past Continuous не обязательно означает, что действие было прервано или не закончено. Он показывает процесс в выбранный момент прошлого. В обычных утвердительных предложениях о прошлом с I/he/she/it — was, с you/we/they — were.",
    "examples": [
      [
        "I was cooking when you called.",
        "Я готовил, когда ты позвонил.",
        "Готовка — процесс, звонок — событие на его фоне."
      ],
      [
        "At eight, they were watching TV.",
        "В восемь они смотрели телевизор.",
        "В восемь часов они находились в процессе просмотра телевизора."
      ]
    ],
    "questions": [
      {
        "prompt": "I ___ sleeping when you called.",
        "answers": [
          "was"
        ],
        "wrong": [
          "were",
          "did"
        ],
        "why": "Сон уже происходил, когда раздался звонок. С I используем was sleeping."
      },
      {
        "prompt": "They were ___ when I arrived. (eat)",
        "answers": [
          "eating"
        ],
        "wrong": [
          "ate",
          "eat"
        ],
        "why": "Were показывает прошлый процесс; eat получает -ing: eating."
      },
      {
        "prompt": "While she was walking yesterday, it ___ to rain.",
        "answers": [
          "started"
        ],
        "wrong": [
          "was start",
          "starts"
        ],
        "why": "Прогулка — фон, начало дождя — отдельное событие, поэтому started."
      },
      {
        "prompt": "___ you working at six?",
        "answers": [
          "Were"
        ],
        "wrong": [
          "Was",
          "Did"
        ],
        "why": "Вопрос о процессе в прошлом с you начинается с were."
      },
      {
        "prompt": "He was ___ a book. (read)",
        "answers": [
          "reading"
        ],
        "wrong": [],
        "why": "После was нужен глагол с -ing: reading."
      },
      {
        "type": "translate",
        "prompt": "Я спал, когда ты позвонил. (Past Continuous)",
        "answers": [
          "I was sleeping when you called.",
          "When you called, I was sleeping.",
          "When you called I was sleeping."
        ],
        "wrong": [],
        "why": "Was sleeping показывает процесс; called — отдельное событие."
      },
      {
        "type": "correct",
        "prompt": "They was watching TV.",
        "answers": [
          "They were watching TV."
        ],
        "wrong": [],
        "why": "С they используется were."
      },
      {
        "type": "order",
        "prompt": "Она читала, когда я приехал.",
        "answers": [
          "She was reading when I arrived.",
          "When I arrived, she was reading.",
          "When I arrived she was reading."
        ],
        "wrong": [],
        "words": [
          "She",
          "was",
          "reading",
          "when",
          "I",
          "arrived"
        ],
        "why": "Чтение — фон, приезд — отдельное событие."
      },
      {
        "type": "rewrite",
        "prompt": "He was working at six. → Задай общий вопрос.",
        "answers": [
          "Was he working at six?"
        ],
        "wrong": [],
        "why": "Was переносится перед he."
      },
      {
        "type": "translate",
        "prompt": "Вчера в восемь мы готовили ужин. (Past Continuous)",
        "answers": [
          "We were cooking dinner at eight yesterday.",
          "At eight yesterday we were cooking dinner.",
          "Yesterday at eight we were cooking dinner.",
          "We were preparing dinner at eight yesterday.",
          "At eight yesterday, we were cooking dinner.",
          "Yesterday at eight, we were cooking dinner.",
          "At eight yesterday, we were preparing dinner.",
          "Yesterday at eight, we were preparing dinner."
        ],
        "wrong": [],
        "why": "Процесс в определённый момент прошлого: were cooking/preparing."
      }
    ]
  },
  {
    "id": "conditionals",
    "level": "B1",
    "category": "Сложная грамматика",
    "title": "Zero / First / Second Conditional",
    "subtitle": "Условные предложения",
    "rule": "Если в условии говорится о законе или привычном результате — Zero: If you heat ice, it melts. Если речь о возможном будущем — First: If it rains, I'll stay home. Если воображаешь маловероятное или нереальное сейчас или в будущем — Second: If I had more time, I would travel. Past в Second показывает дистанцию от реальности, а не обязательно прошлое. Сравни If I have time, I'll help (помощь реально возможна) и If I had time, I'd help (говорящий представляет условие как нереальное или менее вероятное).",
    "table": [
      [
        "0",
        "If + Present, Present",
        "If you heat ice, it melts."
      ],
      [
        "1",
        "If + Present, will + V1",
        "If it rains, I'll stay home."
      ],
      [
        "2",
        "If + Past, would + V1",
        "If I had time, I'd travel."
      ]
    ],
    "note": "В обычном First Conditional после if ставится Present Simple, хотя речь о будущем: if she comes, не if she will come. Для совета If I were you — устойчивый и предпочтительный вариант. В результате возможны и другие модальные глаголы, например can/might; will и would — не единственные формы.",
    "examples": [
      [
        "If I were you, I would wait.",
        "На твоём месте я бы подождал.",
        "If I were you — воображаемая ситуация, поэтому would."
      ],
      [
        "If you call, I will answer.",
        "Если позвонишь, я отвечу.",
        "Звонок возможен в будущем: if + Present Simple, затем will."
      ]
    ],
    "questions": [
      {
        "prompt": "If it rains tomorrow, I ___ stay home. (реальный план на завтра)",
        "answers": [
          "will"
        ],
        "wrong": [
          "would",
          "am"
        ],
        "why": "Завтрашний дождь — возможное условие. В результате First Conditional подходит will."
      },
      {
        "prompt": "If I had more money, I ___ travel. (но сейчас денег недостаточно)",
        "answers": [
          "would"
        ],
        "wrong": [
          "will",
          "can"
        ],
        "why": "Если бы денег было больше — воображаемая ситуация. Для результата используем would."
      },
      {
        "prompt": "If you heat ice, it ___. (melt; общая закономерность, Zero Conditional)",
        "answers": [
          "melts"
        ],
        "wrong": [
          "would melt",
          "melt"
        ],
        "why": "Таяние льда при нагревании — закономерность, поэтому Present Simple: melts."
      },
      {
        "prompt": "If she ___ tomorrow, we'll talk. (come; обычное условие)",
        "answers": [
          "comes"
        ],
        "wrong": [
          "will come",
          "came"
        ],
        "why": "В обычном условии после if не ставим will, даже о завтра. С she — comes."
      },
      {
        "prompt": "If I ___ you, I would apologize. (стандартная форма для совета)",
        "answers": [
          "were"
        ],
        "wrong": [],
        "why": "If I were you — стандартная конструкция совета. Was встречается в разговорной речи, но здесь отрабатываем were."
      },
      {
        "type": "translate",
        "prompt": "Если завтра будет дождь, я останусь дома. (используй First Conditional и will)",
        "answers": [
          "If it rains tomorrow, I will stay home.",
          "If it rains tomorrow, I'll stay home.",
          "If it rains tomorrow, I will stay at home.",
          "If it rains tomorrow, I'll stay at home.",
          "I will stay home if it rains tomorrow.",
          "I will stay at home if it rains tomorrow."
        ],
        "wrong": [],
        "why": "В условии Present Simple, в результате will."
      },
      {
        "type": "correct",
        "prompt": "If she will call, I will answer. (обычное условие о будущем)",
        "answers": [
          "If she calls, I will answer.",
          "If she calls, I'll answer."
        ],
        "wrong": [],
        "why": "После if в обычном First Conditional ставим Present Simple."
      },
      {
        "type": "order",
        "prompt": "Если бы у меня было время, я бы помог.",
        "answers": [
          "If I had time, I would help.",
          "I would help if I had time."
        ],
        "wrong": [],
        "words": [
          "If",
          "I",
          "had",
          "time,",
          "I",
          "would",
          "help"
        ],
        "why": "Had и would показывают воображаемую ситуацию."
      },
      {
        "type": "rewrite",
        "prompt": "I don't have enough money, so I can't travel. → Перепиши с If I had enough money и would.",
        "answers": [
          "If I had enough money, I would travel.",
          "If I had enough money, I'd travel."
        ],
        "wrong": [],
        "why": "Second Conditional: условие воображаемое, результат с would."
      },
      {
        "type": "translate",
        "prompt": "Если нагревать лёд, он тает. (закономерность, используй if)",
        "answers": [
          "If you heat ice, it melts.",
          "If ice is heated, it melts.",
          "Ice melts if you heat it.",
          "Ice melts if it is heated."
        ],
        "wrong": [],
        "why": "Для общего факта обе части в Present Simple."
      }
    ]
  },
  {
    "id": "passive",
    "level": "B1",
    "category": "Сложная грамматика",
    "title": "Passive Voice",
    "subtitle": "Пассивный залог",
    "rule": "Когда важнее предмет, с которым что-то сделали, а не тот, кто это сделал, используй пассивный залог. Someone built the bridge — кто-то построил мост. The bridge was built — мост построили. По-русски часто переводим без указания исполнителя. Формула: be в нужном времени + V3. Объект активного предложения становится подлежащим пассивного. Сравни They clean the room every day и The room is cleaned every day. Не все глаголы допускают пассивный залог.",
    "table": [
      [
        "Present Simple",
        "am / is / are + V3",
        "The room is cleaned."
      ],
      [
        "Past Simple",
        "was / were + V3",
        "The room was cleaned."
      ],
      [
        "Future Simple",
        "will be + V3",
        "The room will be cleaned."
      ],
      [
        "Present Perfect",
        "has / have been + V3",
        "The room has been cleaned."
      ]
    ],
    "note": "Время выражает be: is built, was built, will be built. Третья форма built остаётся. Если исполнитель важен, добавь by: written by her.",
    "examples": [
      [
        "The bridge was built in 1990.",
        "Мост построили в 1990 году.",
        "Важно, когда построили мост, а не кто его строил."
      ],
      [
        "The letters are sent every day.",
        "Письма отправляют каждый день.",
        "Письма — объект действия. Are sent передаёт повторяющееся действие в настоящем."
      ]
    ],
    "questions": [
      {
        "prompt": "The house was ___ in 1990. (build)",
        "answers": [
          "built"
        ],
        "wrong": [
          "build",
          "building"
        ],
        "why": "Дом — объект строительства. Was задаёт время, built — третья форма build."
      },
      {
        "prompt": "The letters ___ sent every day.",
        "answers": [
          "are"
        ],
        "wrong": [
          "is",
          "do"
        ],
        "why": "Letters — несколько писем; повторяющееся действие выражено are sent."
      },
      {
        "prompt": "The work will ___ finished tomorrow.",
        "answers": [
          "be"
        ],
        "wrong": [
          "is",
          "been"
        ],
        "why": "После will в пассивной конструкции нужна начальная форма be: will be finished."
      },
      {
        "prompt": "The door has been ___. (close)",
        "answers": [
          "closed"
        ],
        "wrong": [
          "close",
          "closing"
        ],
        "why": "Has been уже образует основу Perfect Passive; close → closed."
      },
      {
        "prompt": "This book was ___ by her. (write)",
        "answers": [
          "written"
        ],
        "wrong": [],
        "why": "Книга — объект действия. После was употребляется третья форма write: written."
      },
      {
        "type": "translate",
        "prompt": "Мост построили в 1990 году. (пассивный залог)",
        "answers": [
          "The bridge was built in 1990.",
          "A bridge was built in 1990."
        ],
        "wrong": [],
        "why": "Was + built показывает объект действия в прошлом."
      },
      {
        "type": "correct",
        "prompt": "The letters are send every day.",
        "answers": [
          "The letters are sent every day."
        ],
        "wrong": [],
        "why": "После are нужна третья форма sent."
      },
      {
        "type": "order",
        "prompt": "Комнату уберут завтра.",
        "answers": [
          "The room will be cleaned tomorrow.",
          "Tomorrow the room will be cleaned.",
          "Tomorrow, the room will be cleaned."
        ],
        "wrong": [],
        "words": [
          "The",
          "room",
          "will",
          "be",
          "cleaned",
          "tomorrow"
        ],
        "why": "Will be + cleaned — пассив в будущем."
      },
      {
        "type": "rewrite",
        "prompt": "They built the house in 2000. → Начни с The house.",
        "answers": [
          "The house was built in 2000."
        ],
        "wrong": [],
        "why": "Дом становится подлежащим; was built."
      },
      {
        "type": "translate",
        "prompt": "Письмо уже отправлено. (Present Perfect Passive, речь о конкретном письме)",
        "answers": [
          "The letter has already been sent.",
          "The letter has been sent already."
        ],
        "wrong": [],
        "why": "Has been + sent."
      }
    ]
  },
  {
    "id": "gerund",
    "level": "B1",
    "category": "Глаголы",
    "title": "Gerund / infinitive",
    "subtitle": "Когда использовать -ing, а когда to",
    "rule": "Когда после одного глагола идёт другой, английский не всегда строит его одинаково. Enjoy reading — люблю читать, want to read — хочу читать. Выбор часто зависит от первого слова: enjoy, avoid, finish требуют -ing; want, decide, hope — to + начальная форма. После предлога обычно ставим -ing. Полезно учить первое слово сразу с моделью: enjoy doing, decide to do, be interested in doing. Например, remember to lock the door — не забыть запереть дверь, remember locking the door — помнить, как запирал её.",
    "table": [
      [
        "enjoy / avoid / finish",
        "+ -ing",
        "I enjoy reading."
      ],
      [
        "want / decide / hope",
        "+ to + V1",
        "I decided to stay."
      ],
      [
        "предлог",
        "+ -ing",
        "I'm interested in learning."
      ]
    ],
    "note": "Иногда обе формы возможны, но меняют смысл: stop smoking — перестать курить, stop to smoke — остановиться ради перекура. Не пытайся переводить русский инфинитив одним универсальным английским способом. После предлога to (например, look forward to) также нужна -ing; это не то же to, что в инфинитиве.",
    "examples": [
      [
        "She avoided answering.",
        "Она избегала ответа.",
        "После avoid употребляется answering, а не to answer."
      ],
      [
        "I hope to see you soon.",
        "Надеюсь скоро увидеть тебя.",
        "После hope используется to see."
      ]
    ],
    "questions": [
      {
        "prompt": "I enjoy ___ books. (read)",
        "answers": [
          "reading"
        ],
        "wrong": [
          "to read",
          "read"
        ],
        "why": "Enjoy требует форму -ing для следующего действия: enjoy reading."
      },
      {
        "prompt": "She decided ___ home. (go)",
        "answers": [
          "to go"
        ],
        "wrong": [
          "going",
          "go"
        ],
        "why": "После decide употребляем to + обычный глагол: decided to go."
      },
      {
        "prompt": "He is interested in ___ English. (learn)",
        "answers": [
          "learning"
        ],
        "wrong": [
          "to learn",
          "learn"
        ],
        "why": "In — предлог; следующий глагол обычно получает -ing: learning."
      },
      {
        "prompt": "They finished ___ dinner. (cook)",
        "answers": [
          "cooking"
        ],
        "wrong": [
          "to cook",
          "cook"
        ],
        "why": "После finish употребляется -ing: finished cooking."
      },
      {
        "prompt": "I hope ___ you soon. (see)",
        "answers": [
          "to see"
        ],
        "wrong": [],
        "why": "После hope обычно идёт to + начальная форма: hope to see."
      },
      {
        "type": "translate",
        "prompt": "Мне нравится читать книги. (используй enjoy)",
        "answers": [
          "I enjoy reading books."
        ],
        "wrong": [],
        "why": "После enjoy нужна форма -ing."
      },
      {
        "type": "correct",
        "prompt": "She decided going home.",
        "answers": [
          "She decided to go home."
        ],
        "wrong": [],
        "why": "После decide нужен инфинитив с to."
      },
      {
        "type": "order",
        "prompt": "Он заинтересован в изучении английского.",
        "answers": [
          "He is interested in learning English."
        ],
        "wrong": [],
        "words": [
          "He",
          "is",
          "interested",
          "in",
          "learning",
          "English"
        ],
        "why": "После предлога in нужна форма -ing."
      },
      {
        "type": "rewrite",
        "prompt": "I want to stop my habit of smoking. → Перепиши с I want to stop и формой smoke.",
        "answers": [
          "I want to stop smoking."
        ],
        "wrong": [],
        "why": "Stop smoking — перестать курить, не остановиться ради курения."
      },
      {
        "type": "translate",
        "prompt": "Я надеюсь скоро увидеть тебя. (используй hope)",
        "answers": [
          "I hope to see you soon.",
          "I hope to see you shortly."
        ],
        "wrong": [],
        "why": "Hope + to see."
      }
    ]
  },
  {
    "id": "relative",
    "level": "B1",
    "category": "Предложения",
    "title": "Relative clauses",
    "subtitle": "Как соединять предложения через «который»",
    "rule": "Вместо двух отдельных предложений можно связать их через «который»: The man who lives here is a doctor. Who — для людей, which — для вещей, that — для людей и вещей, когда уточняем, о ком или о чём речь. Whose означает «чей». Если относительное местоимение само выполняет действие, опустить его нельзя: the man who called me. Если действие выполняет другое подлежащее, возможно the man I called.",
    "table": [
      [
        "who",
        "The woman who called",
        "человек"
      ],
      [
        "which",
        "The book which I bought",
        "предмет"
      ],
      [
        "that",
        "The film that I saw",
        "уточнение"
      ],
      [
        "whose",
        "The man whose car broke",
        "принадлежность"
      ]
    ],
    "note": "Если часть предложения лишь добавляет необязательную информацию, выделяй её запятыми и не используй that: My bike, which is old, still works. Если who/which/that выступает объектом в уточняющей части без запятых, его часто можно опустить: the book I bought.",
    "examples": [
      [
        "The man who lives here is a doctor.",
        "Мужчина, который здесь живёт, — врач.",
        "Who lives here помогает понять, о каком мужчине речь."
      ],
      [
        "My bike, which is old, still works.",
        "Мой велосипед, который уже старый, всё ещё работает.",
        "Мы уже знаем, чей велосипед. Which is old — дополнительная информация между запятыми."
      ]
    ],
    "questions": [
      {
        "prompt": "The woman ___ called you is my aunt.",
        "answers": [
          "who",
          "that"
        ],
        "wrong": [
          "which",
          "whose"
        ],
        "why": "Woman — человек. В уточнении без запятых подходят who и that, оба обозначают того, кто звонил."
      },
      {
        "prompt": "My car, ___ is old, still works.",
        "answers": [
          "which"
        ],
        "wrong": [
          "that",
          "who"
        ],
        "why": "Запятые выделяют дополнительную информацию о вещи. Используем which, не that."
      },
      {
        "prompt": "I know the man ___ daughter studies here.",
        "answers": [
          "whose"
        ],
        "wrong": [
          "who",
          "which"
        ],
        "why": "Речь о дочери этого мужчины. Whose выражает принадлежность: чья дочь."
      },
      {
        "prompt": "The book ___ I bought was useful. (вставь относительное местоимение)",
        "answers": [
          "that",
          "which"
        ],
        "wrong": [
          "who",
          "whose"
        ],
        "why": "That и which подходят для предмета. В таком уточнении, где это слово обозначает объект bought, его также можно опустить, но здесь требуется вставить слово."
      },
      {
        "prompt": "My sister, ___ lives in Rome, is a teacher.",
        "answers": [
          "who"
        ],
        "wrong": [],
        "why": "Дополнительная информация о человеке между запятыми вводится who, а не that."
      },
      {
        "type": "translate",
        "prompt": "Я знаю человека, который живёт здесь. (используй man)",
        "answers": [
          "I know a man who lives here.",
          "I know the man who lives here.",
          "I know a man that lives here.",
          "I know the man that lives here."
        ],
        "wrong": [],
        "why": "Who/that уточняет, о каком человеке речь."
      },
      {
        "type": "correct",
        "prompt": "My car, that is old, still works.",
        "answers": [
          "My car, which is old, still works."
        ],
        "wrong": [],
        "why": "В дополнительной части с запятыми that не употребляется."
      },
      {
        "type": "order",
        "prompt": "Я знаю женщину, чей сын работает здесь.",
        "answers": [
          "I know the woman whose son works here."
        ],
        "wrong": [],
        "words": [
          "I",
          "know",
          "the",
          "woman",
          "whose",
          "son",
          "works",
          "here"
        ],
        "why": "Whose выражает принадлежность."
      },
      {
        "type": "rewrite",
        "prompt": "The book is useful. I bought it yesterday. → Объедини, начни с The book, используй which или that.",
        "answers": [
          "The book which I bought yesterday is useful.",
          "The book that I bought yesterday is useful."
        ],
        "wrong": [],
        "why": "Уточняющая часть относится к book."
      },
      {
        "type": "translate",
        "prompt": "Это мужчина, чья дочь учится здесь.",
        "answers": [
          "This is the man whose daughter studies here.",
          "This is a man whose daughter studies here.",
          "That's the man whose daughter studies here.",
          "That is the man whose daughter studies here."
        ],
        "wrong": [],
        "why": "Whose означает «чья»."
      }
    ]
  },
  {
    "id": "perfect-vs-past",
    "level": "B1",
    "category": "Времена",
    "title": "Present Perfect vs Past Simple",
    "subtitle": "Опыт сейчас или завершённое прошлое",
    "rule": "I saw that film yesterday — событие помещено во вчера. I've seen that film — важен опыт, время не указано. Present Perfect связывает прошлое с настоящим; Past Simple рассказывает о завершённом прошлом. Сначала спроси: помещаю ли я событие в законченный период или говорю об опыте/состоянии до настоящего? Сравни I lived there for five years (период в прошлом) и I've lived there for five years (живу до сих пор).",
    "note": "Не выбирай время только по русскому переводу: оба могут звучать как «видел». Today может сочетаться с обоими в зависимости от смысла. В американском английском Past Simple чаще встречается с just/already.",
    "table": [
      [
        "завершённый момент",
        "I saw him yesterday.",
        "Past Simple"
      ],
      [
        "опыт",
        "I've seen him before.",
        "Present Perfect"
      ],
      [
        "продолжающийся период",
        "I've lived here since 2020.",
        "Present Perfect"
      ]
    ],
    "examples": [
      [
        "I lost my phone last week.",
        "Я потерял телефон на прошлой неделе.",
        "Last week задаёт завершённый период."
      ],
      [
        "I've lost my phone and can't call you.",
        "Я потерял телефон и не могу позвонить.",
        "Результат важен сейчас."
      ]
    ],
    "questions": [
      {
        "prompt": "I ___ her yesterday. (meet)",
        "answers": [
          "met"
        ],
        "wrong": [
          "have met",
          "has met"
        ],
        "why": "Yesterday — завершённый момент."
      },
      {
        "prompt": "She has never ___ abroad. (be)",
        "answers": [
          "been"
        ],
        "wrong": [
          "was",
          "be"
        ],
        "why": "Have/has + V3 для опыта."
      },
      {
        "prompt": "We ___ here since 2020 and still live here. (live, Present Perfect Simple)",
        "answers": [
          "have lived"
        ],
        "wrong": [
          "lived",
          "has lived"
        ],
        "why": "Период продолжается."
      },
      {
        "prompt": "He ___ in 2019. (move)",
        "answers": [
          "moved"
        ],
        "wrong": [
          "has moved",
          "have moved"
        ],
        "why": "2019 — завершённое прошлое."
      },
      {
        "prompt": "Have you ever ___ sushi? (try)",
        "answers": [
          "tried"
        ],
        "wrong": [
          "try",
          "trying"
        ],
        "why": "Ever и опыт: have + V3."
      },
      {
        "type": "translate",
        "prompt": "Я видел её вчера.",
        "answers": [
          "I saw her yesterday.",
          "Yesterday I saw her.",
          "Yesterday, I saw her."
        ],
        "wrong": [],
        "why": "Завершённое прошлое."
      },
      {
        "type": "correct",
        "prompt": "I have seen him last week.",
        "answers": [
          "I saw him last week."
        ],
        "wrong": [],
        "why": "Last week требует Past Simple в этом контексте."
      },
      {
        "type": "order",
        "prompt": "Ты когда-нибудь бывал в Лондоне? (Present Perfect, ever; собери из данных слов)",
        "answers": [
          "Have you ever visited London?"
        ],
        "wrong": [],
        "words": [
          "Have",
          "you",
          "ever",
          "visited",
          "London"
        ],
        "why": "Опыт без указания завершённого времени."
      },
      {
        "type": "rewrite",
        "prompt": "I visited Paris in 2022. → Спроси о жизненном опыте, используя ever.",
        "answers": [
          "Have you ever visited Paris?",
          "Have you ever been to Paris?"
        ],
        "wrong": [],
        "why": "Вопрос об опыте — Present Perfect."
      },
      {
        "type": "translate",
        "prompt": "Я никогда не пробовал суши. (Present Perfect)",
        "answers": [
          "I have never tried sushi.",
          "I've never tried sushi."
        ],
        "wrong": [],
        "why": "Опыт до настоящего."
      }
    ]
  },
  {
    "id": "future-time",
    "level": "B1",
    "category": "Времена",
    "title": "Future time clauses",
    "subtitle": "Будущее после when, until, as soon as",
    "rule": "В придаточной части времени после when, until, as soon as, before обычно не ставят will, даже если событие произойдёт завтра. I'll call when I arrive — позвоню, когда приеду. Главная часть может содержать will. Иногда вместо Present Simple используется Present Perfect, чтобы подчеркнуть завершение: I'll call when I've finished. Правило касается именно придаточного времени: When she arrives, we'll eat. В прямом вопросе When will she arrive? и косвенном I wonder when she will arrive будущее с will нормально.",
    "note": "Когда when вводит не временное условие, а вопрос, will возможен: I don't know when he will arrive. Сравни смысл: «когда приедет» как вопрос и как момент действия.",
    "table": [
      [
        "when",
        "I'll call when I arrive.",
        "когда"
      ],
      [
        "until",
        "Wait until she comes.",
        "пока не"
      ],
      [
        "as soon as",
        "I'll text as soon as I land.",
        "как только"
      ]
    ],
    "examples": [
      [
        "I'll wait until you finish.",
        "Я подожду, пока ты закончишь.",
        "Finish вместо will finish."
      ],
      [
        "I don't know when she will arrive.",
        "Не знаю, когда она приедет.",
        "Это косвенный вопрос, will допустим."
      ]
    ],
    "questions": [
      {
        "prompt": "I'll call when I ___. (arrive, Present Simple)",
        "answers": [
          "arrive"
        ],
        "wrong": [
          "will arrive",
          "arrived"
        ],
        "why": "Временная часть — Present Simple."
      },
      {
        "prompt": "Wait until he ___. (come)",
        "answers": [
          "comes"
        ],
        "wrong": [
          "will come",
          "come"
        ],
        "why": "После until используем comes."
      },
      {
        "prompt": "I'll text as soon as I ___. (land, Present Simple)",
        "answers": [
          "land"
        ],
        "wrong": [
          "will land",
          "landed"
        ],
        "why": "As soon as + настоящее в будущем контексте."
      },
      {
        "prompt": "Before she ___, we'll clean. (arrive, Present Simple)",
        "answers": [
          "arrives"
        ],
        "wrong": [
          "will arrive",
          "arrive"
        ],
        "why": "Before вводит часть времени."
      },
      {
        "prompt": "I don't know when he ___ arrive. (будущее)",
        "answers": [
          "will"
        ],
        "wrong": [
          "is",
          "does"
        ],
        "why": "Косвенный вопрос допускает will."
      },
      {
        "type": "translate",
        "prompt": "Я позвоню, когда приеду.",
        "answers": [
          "I will call when I arrive.",
          "I'll call when I arrive.",
          "When I arrive, I'll call.",
          "When I arrive, I will call.",
          "When I arrive I will call."
        ],
        "wrong": [],
        "why": "When + Present Simple."
      },
      {
        "type": "correct",
        "prompt": "I'll wait until you will finish.",
        "answers": [
          "I'll wait until you finish.",
          "I will wait until you finish."
        ],
        "wrong": [],
        "why": "В части времени will не нужен."
      },
      {
        "type": "order",
        "prompt": "Мы уйдём, когда она придёт. (will, when)",
        "answers": [
          "We will leave when she arrives.",
          "When she arrives we will leave.",
          "When she arrives, we will leave."
        ],
        "wrong": [],
        "words": [
          "We",
          "will",
          "leave",
          "when",
          "she",
          "arrives"
        ],
        "why": "Главная часть с will, временная — arrives."
      },
      {
        "type": "rewrite",
        "prompt": "I will get home. Then I will text you. → Объедини с as soon as.",
        "answers": [
          "I will text you as soon as I get home.",
          "I'll text you as soon as I get home.",
          "As soon as I get home, I'll text you.",
          "As soon as I get home, I will text you.",
          "As soon as I get home I will text you."
        ],
        "wrong": [],
        "why": "После as soon as используем get."
      },
      {
        "type": "translate",
        "prompt": "Подожди, пока он придёт.",
        "answers": [
          "Wait until he comes.",
          "Wait until he arrives."
        ],
        "wrong": [],
        "why": "Until + Present Simple."
      }
    ]
  },
  {
    "id": "question-tags",
    "level": "B1",
    "category": "Предложения",
    "title": "Question tags",
    "subtitle": "Вопросы-хвостики",
    "rule": "Чтобы попросить подтверждение, добавь короткий вопрос в конце: You're tired, aren't you? В обычном подтверждающем вопросе после утверждения используется отрицательный хвостик, после отрицания — положительный. Помощник зависит от времени. В хвостике повторяется подходящий помощник, а вместо существительного используется местоимение: Tom is here, isn't he? Интонация может показать реальный вопрос или ожидание согласия.",
    "note": "I am right, aren't I? — особая форма. Если в утверждении нет помощника, используй do/does/did: She works here, doesn't she? Положительный хвостик после утверждения тоже возможен, например для удивления или уточнения новой информации. Здесь тренируем обычную модель с противоположной полярностью. Amn't I встречается в некоторых региональных вариантах, но aren't I — общеупотребительная форма.",
    "table": [
      [
        "утверждение",
        "You are ready, aren't you?",
        "не так ли?"
      ],
      [
        "отрицание",
        "He isn't here, is he?",
        "верно?"
      ],
      [
        "обычный глагол",
        "She works, doesn't she?",
        "does"
      ]
    ],
    "examples": [
      [
        "You know him, don't you?",
        "Ты ведь его знаешь?",
        "Present Simple требует do."
      ],
      [
        "They didn't come, did they?",
        "Они ведь не пришли?",
        "После отрицания положительный хвостик."
      ]
    ],
    "questions": [
      {
        "prompt": "You're ready, ___ you? (обычный вопрос на подтверждение)",
        "answers": [
          "aren't"
        ],
        "wrong": [
          "are",
          "don't"
        ],
        "why": "В обычном вопросе для подтверждения после положительного are ставим отрицательное aren't и повторяем подлежащее местоимением."
      },
      {
        "prompt": "She works here, ___ she? (обычный вопрос на подтверждение)",
        "answers": [
          "doesn't"
        ],
        "wrong": [
          "isn't",
          "don't"
        ],
        "why": "Present Simple, she → doesn't."
      },
      {
        "prompt": "They didn't call, ___ they? (обычный вопрос на подтверждение)",
        "answers": [
          "did"
        ],
        "wrong": [
          "didn't",
          "do"
        ],
        "why": "Отрицание → положительный did."
      },
      {
        "prompt": "He can swim, ___ he? (обычный вопрос на подтверждение)",
        "answers": [
          "can't"
        ],
        "wrong": [
          "doesn't",
          "isn't"
        ],
        "why": "Повторяем модальный can."
      },
      {
        "prompt": "I'm late, ___ I? (обычный вопрос на подтверждение)",
        "answers": [
          "aren't"
        ],
        "wrong": [
          "don't",
          "isn't"
        ],
        "why": "Стандартный tag для I am — aren't I."
      },
      {
        "type": "translate",
        "prompt": "Ты ведь готов? (question tag)",
        "answers": [
          "You're ready, aren't you?",
          "You are ready, aren't you?"
        ],
        "wrong": [],
        "why": "После are нужен aren't."
      },
      {
        "type": "correct",
        "prompt": "She likes tea, isn't she?",
        "answers": [
          "She likes tea, doesn't she?"
        ],
        "wrong": [],
        "why": "Likes требует does."
      },
      {
        "type": "order",
        "prompt": "Его ведь здесь нет? Используй вопрос-хвостик.",
        "answers": [
          "He is not here, is he?"
        ],
        "wrong": [],
        "words": [
          "He",
          "is",
          "not",
          "here",
          "is",
          "he"
        ],
        "why": "После отрицания tag положительный."
      },
      {
        "type": "rewrite",
        "prompt": "They came yesterday. → Добавь вопрос-хвостик.",
        "answers": [
          "They came yesterday, didn't they?"
        ],
        "wrong": [],
        "why": "Past Simple требует didn't."
      },
      {
        "type": "translate",
        "prompt": "Он ведь не устал? (question tag)",
        "answers": [
          "He isn't tired, is he?",
          "He's not tired, is he?",
          "He is not tired, is he?"
        ],
        "wrong": [],
        "why": "После отрицательного is положительный tag."
      }
    ]
  },
  {
    "id": "indirect-questions",
    "level": "B1",
    "category": "Предложения",
    "title": "Indirect questions",
    "subtitle": "Вежливые косвенные вопросы",
    "rule": "Вместо Where is the station? можно сказать Could you tell me where the station is? Внутри косвенного вопроса порядок как в утверждении: the station is. Если вопрос да/нет, используй if или whether. Сравни Where does she work? и Do you know where she works? Внутри вложенной части do исчезает, а окончание -s возвращается к works.",
    "note": "Не переноси do/does/did из прямого вопроса внутрь косвенного: Do you know where she lives? Но вопросительная форма внешней части сохраняется. Do/does/did внутри косвенной части возможны для особого смыслового усиления, но не как обязательный показатель вопроса.",
    "table": [
      [
        "прямой вопрос",
        "Where is he?",
        "где он?"
      ],
      [
        "косвенный",
        "Do you know where he is?",
        "знаешь, где он?"
      ],
      [
        "да/нет",
        "I wonder if he is home.",
        "интересно, дома ли он"
      ]
    ],
    "examples": [
      [
        "Could you tell me where the bank is?",
        "Не могли бы вы сказать, где банк?",
        "Внутри bank is."
      ],
      [
        "I wonder whether she knows.",
        "Интересно, знает ли она.",
        "Whether вводит общий вопрос."
      ]
    ],
    "questions": [
      {
        "prompt": "Do you know where she ___? (live)",
        "answers": [
          "lives"
        ],
        "wrong": [
          "live",
          "living"
        ],
        "why": "Внутри обычный порядок и форма lives."
      },
      {
        "prompt": "Can you tell me where the station ___?",
        "answers": [
          "is"
        ],
        "wrong": [
          "are",
          "does"
        ],
        "why": "Station is в конце."
      },
      {
        "prompt": "I wonder ___ he is ready. (ли)",
        "answers": [
          "if",
          "whether"
        ],
        "wrong": [
          "what",
          "where"
        ],
        "why": "Общий вопрос через if/whether."
      },
      {
        "prompt": "Do you know what he ___ yesterday? (say)",
        "answers": [
          "said"
        ],
        "wrong": [
          "says",
          "say"
        ],
        "why": "Внутри Past Simple без did."
      },
      {
        "prompt": "Could you tell me how much it ___? (cost)",
        "answers": [
          "costs"
        ],
        "wrong": [
          "cost",
          "costing"
        ],
        "why": "It costs — порядок утверждения."
      },
      {
        "type": "translate",
        "prompt": "Ты знаешь, где он живёт?",
        "answers": [
          "Do you know where he lives?"
        ],
        "wrong": [],
        "why": "Внутри he lives."
      },
      {
        "type": "correct",
        "prompt": "Do you know where does she work?",
        "answers": [
          "Do you know where she works?"
        ],
        "wrong": [],
        "why": "Убираем does из вложенного вопроса."
      },
      {
        "type": "order",
        "prompt": "Интересно, дома ли она.",
        "answers": [
          "I wonder if she is home."
        ],
        "wrong": [],
        "words": [
          "I",
          "wonder",
          "if",
          "she",
          "is",
          "home"
        ],
        "why": "If означает ли."
      },
      {
        "type": "rewrite",
        "prompt": "Where is the bank? → Начни с Could you tell me.",
        "answers": [
          "Could you tell me where the bank is?"
        ],
        "wrong": [],
        "why": "The bank is — обычный порядок."
      },
      {
        "type": "translate",
        "prompt": "Интересно, готов ли он.",
        "answers": [
          "I wonder if he is ready.",
          "I wonder whether he is ready.",
          "I wonder if he's ready.",
          "I wonder whether he's ready."
        ],
        "wrong": [],
        "why": "If или whether."
      }
    ]
  },
  {
    "id": "phrasal-order",
    "level": "B1",
    "category": "Глаголы",
    "title": "Phrasal verbs: word order",
    "subtitle": "Порядок слов во фразовых глаголах",
    "rule": "Некоторые фразовые глаголы допускают разделение: turn off the light или turn the light off. Если объект — местоимение, оно обязательно между частями: turn it off. Но look after не разделяется: look after him. С разделяемым глаголом существительное допускает два порядка, но короткое объектное местоимение только один: pick up the bag / pick the bag up / pick it up.",
    "note": "Не все глаголы можно разделять. Изучай конкретное сочетание вместе с примером. Look him after — ошибка; pick him up — правильно.",
    "table": [
      [
        "разделяемый",
        "turn the light off",
        "выключить"
      ],
      [
        "с местоимением",
        "turn it off",
        "выключить его"
      ],
      [
        "неразделяемый",
        "look after him",
        "присматривать"
      ]
    ],
    "examples": [
      [
        "Pick up the phone.",
        "Подними трубку.",
        "Pick up допускает разделение."
      ],
      [
        "Please turn it off.",
        "Пожалуйста, выключи это.",
        "Местоимение между turn и off."
      ]
    ],
    "questions": [
      {
        "prompt": "Turn ___ off. (это, один предмет)",
        "answers": [
          "it"
        ],
        "wrong": [
          "its",
          "them"
        ],
        "why": "Местоимение между частями."
      },
      {
        "prompt": "She looks ___ her brother. (присматривает)",
        "answers": [
          "after"
        ],
        "wrong": [
          "up",
          "off"
        ],
        "why": "Look after — присматривать."
      },
      {
        "prompt": "Pick ___ up at six. (меня)",
        "answers": [
          "me"
        ],
        "wrong": [
          "I",
          "my"
        ],
        "why": "Местоимение в середине."
      },
      {
        "prompt": "Take your shoes ___. (сними)",
        "answers": [
          "off"
        ],
        "wrong": [
          "after",
          "into"
        ],
        "why": "Take off — снять."
      },
      {
        "prompt": "We ran ___ of milk. (закончилось)",
        "answers": [
          "out"
        ],
        "wrong": [
          "off",
          "up"
        ],
        "why": "Run out of — исчерпать запас."
      },
      {
        "type": "translate",
        "prompt": "Выключи это. (turn off)",
        "answers": [
          "Turn it off."
        ],
        "wrong": [],
        "why": "Местоимение в середине."
      },
      {
        "type": "correct",
        "prompt": "Please pick up me.",
        "answers": [
          "Please pick me up.",
          "Pick me up, please."
        ],
        "wrong": [],
        "why": "Me между pick и up."
      },
      {
        "type": "order",
        "prompt": "Она присматривает за своей сестрой.",
        "answers": [
          "She looks after her sister."
        ],
        "wrong": [],
        "words": [
          "She",
          "looks",
          "after",
          "her",
          "sister"
        ],
        "why": "Look after не разделяется."
      },
      {
        "type": "rewrite",
        "prompt": "Turn off the light. → Замени the light на it.",
        "answers": [
          "Turn it off."
        ],
        "wrong": [],
        "why": "It ставится между частями."
      },
      {
        "type": "translate",
        "prompt": "У нас закончилось молоко. (run out of, Past Simple)",
        "answers": [
          "We ran out of milk."
        ],
        "wrong": [],
        "why": "Ran out of — закончился запас."
      }
    ]
  },
  {
    "id": "so-such",
    "level": "B1",
    "category": "Прилагательные",
    "title": "So / such",
    "subtitle": "Такой, настолько",
    "rule": "So усиливает прилагательное или наречие: so beautiful, so quickly. Such усиливает группу с существительным: such a beautiful day, such good news. Если существительное исчисляемое и одно, нужен a/an после such. Для результата обе модели могут продолжаться через that: It was so cold that we stayed home; It was such a cold day that we stayed home.",
    "note": "So many, so much, so few, so little — особые сочетания. Не говори so a good idea: such a good idea или so good an idea в формальном стиле.",
    "table": [
      [
        "so + признак",
        "so tired",
        "так устал"
      ],
      [
        "such + a/an + предмет",
        "such a nice day",
        "такой хороший день"
      ],
      [
        "such + множественное/масса",
        "such good news",
        "такие хорошие новости"
      ]
    ],
    "examples": [
      [
        "It was so cold that we stayed home.",
        "Было так холодно, что мы остались дома.",
        "So усиливает cold."
      ],
      [
        "It was such a cold day.",
        "Это был такой холодный день.",
        "Such относится ко всей группе a cold day."
      ]
    ],
    "questions": [
      {
        "prompt": "She's ___ kind. (такая добрая)",
        "answers": [
          "so"
        ],
        "wrong": [
          "such",
          "such a"
        ],
        "why": "So перед прилагательным."
      },
      {
        "prompt": "It was ___ a good film.",
        "answers": [
          "such"
        ],
        "wrong": [
          "so",
          "very"
        ],
        "why": "Such перед a good film."
      },
      {
        "prompt": "We had ___ much fun.",
        "answers": [
          "so"
        ],
        "wrong": [
          "such",
          "many"
        ],
        "why": "So much — устойчивое сочетание."
      },
      {
        "prompt": "They are ___ nice people.",
        "answers": [
          "such"
        ],
        "wrong": [
          "so",
          "such a"
        ],
        "why": "Such перед группой с существительным во множественном."
      },
      {
        "prompt": "He spoke ___ quickly. (так быстро)",
        "answers": [
          "so"
        ],
        "wrong": [
          "such",
          "such a"
        ],
        "why": "So усиливает наречие."
      },
      {
        "type": "translate",
        "prompt": "Это такая хорошая идея!",
        "answers": [
          "It's such a good idea!",
          "It is such a good idea!",
          "That's such a good idea!",
          "That is such a good idea!"
        ],
        "wrong": [],
        "why": "Such a + существительное."
      },
      {
        "type": "correct",
        "prompt": "It was so a nice day.",
        "answers": [
          "It was such a nice day.",
          "It was so nice a day."
        ],
        "wrong": [],
        "why": "Such a — обычная форма."
      },
      {
        "type": "order",
        "prompt": "Было так тихо.",
        "answers": [
          "It was so quiet."
        ],
        "wrong": [],
        "words": [
          "It",
          "was",
          "so",
          "quiet"
        ],
        "why": "So усиливает quiet."
      },
      {
        "type": "rewrite",
        "prompt": "The film was so good. → Начни с It was such.",
        "answers": [
          "It was such a good film.",
          "It was such a good movie."
        ],
        "wrong": [],
        "why": "Such a good film."
      },
      {
        "type": "translate",
        "prompt": "Он так быстро бежал!",
        "answers": [
          "He ran so quickly!",
          "He ran so fast!"
        ],
        "wrong": [],
        "why": "So перед наречием."
      }
    ]
  },
  {
    "id": "past-perfect",
    "level": "B2",
    "category": "Времена",
    "title": "Past Perfect",
    "subtitle": "Предпрошедшее",
    "rule": "Это способ посмотреть ещё дальше назад из прошлого. When I arrived, she had left — сначала она ушла, потом я приехал. Past Perfect подчёркивает, что действие произошло до выбранного момента в прошлом. Формула: had + V3 для всех лиц. Удобно нарисовать мысленную линию времени: уход → мой приезд → настоящее. Had left относится к первому событию, arrived — ко второму.",
    "table": [
      [
        "Утверждение",
        "I had left.",
        "до другого момента"
      ],
      [
        "Отрицание",
        "I hadn't left.",
        "ещё не ушёл"
      ],
      [
        "Вопрос",
        "Had she left?",
        "ушла ли к тому моменту"
      ]
    ],
    "note": "Не используй Past Perfect автоматически для каждого старого события. Если последовательность ясна, Past Simple часто достаточно: I ate breakfast and went to work. Past Perfect нужен, когда важно подчеркнуть более раннее действие или его состояние к прошлому моменту. Например: After she had finished, she left. В нейтральном рассказе также возможно After she finished, she left.",
    "examples": [
      [
        "When I arrived, she had already left.",
        "Когда я приехал, она уже ушла.",
        "Уход произошёл до моего приезда; had left обозначает более раннее событие."
      ],
      [
        "He hadn't eaten before the meeting.",
        "До встречи он не поел.",
        "К моменту встречи действие не произошло: he hadn't eaten."
      ]
    ],
    "questions": [
      {
        "prompt": "By the time I arrived, she had already ___. (leave)",
        "answers": [
          "left"
        ],
        "wrong": [
          "leaved",
          "leaving"
        ],
        "why": "Had показывает более раннее действие, а третья форма leave — left."
      },
      {
        "prompt": "He ___ finished by six yesterday. (Past Perfect)",
        "answers": [
          "had"
        ],
        "wrong": [
          "has",
          "have"
        ],
        "why": "Past Perfect образуется через had для всех лиц, независимо от he."
      },
      {
        "prompt": "Had you ___ him before? (meet)",
        "answers": [
          "met"
        ],
        "wrong": [
          "meet",
          "meeting"
        ],
        "why": "В вопросе had уже перенесено в начало. Третья форма meet — met."
      },
      {
        "prompt": "She hadn't ___ the film before that day.",
        "answers": [
          "seen"
        ],
        "wrong": [
          "saw",
          "see"
        ],
        "why": "Hadn't требует третью форму see — seen, а saw относится к Past Simple."
      },
      {
        "prompt": "They had ___ the work before noon. (do)",
        "answers": [
          "done"
        ],
        "wrong": [],
        "why": "После had ставим третью форму do — done."
      },
      {
        "type": "translate",
        "prompt": "Когда я приехал, она уже ушла. (Past Perfect для ухода)",
        "answers": [
          "When I arrived, she had already left.",
          "When I arrived, she'd already left.",
          "She had already left when I arrived.",
          "She'd already left when I arrived."
        ],
        "wrong": [],
        "why": "Had left произошло раньше arrived."
      },
      {
        "type": "correct",
        "prompt": "He had went home before noon.",
        "answers": [
          "He had gone home before noon.",
          "He'd gone home before noon."
        ],
        "wrong": [],
        "why": "После had нужна V3 gone."
      },
      {
        "type": "order",
        "prompt": "Она закончила до моего приезда.",
        "answers": [
          "She had finished before I arrived.",
          "Before I arrived, she had finished.",
          "Before I arrived she had finished."
        ],
        "wrong": [],
        "words": [
          "She",
          "had",
          "finished",
          "before",
          "I",
          "arrived"
        ],
        "why": "Had finished — более раннее действие в прошлом."
      },
      {
        "type": "rewrite",
        "prompt": "He had eaten before the meeting. → Сделай отрицание.",
        "answers": [
          "He had not eaten before the meeting.",
          "He hadn't eaten before the meeting."
        ],
        "wrong": [],
        "why": "Not после had."
      },
      {
        "type": "translate",
        "prompt": "Они уже закончили работу к шести вчера. (Past Perfect)",
        "answers": [
          "They had already finished the work by six yesterday.",
          "They'd already finished the work by six yesterday.",
          "They had already finished their work by six yesterday.",
          "They'd already finished their work by six yesterday."
        ],
        "wrong": [],
        "why": "By six yesterday — прошлая точка отсчёта."
      }
    ]
  },
  {
    "id": "reported",
    "level": "B2",
    "category": "Сложная грамматика",
    "title": "Reported Speech",
    "subtitle": "Косвенная речь",
    "rule": "Когда пересказываешь чужие слова, часто нужно изменить точку отсчёта. She said, 'I am busy' → She said she was busy. При пересказе в прошлом время часто сдвигается назад, а местоимения, here/there и today/that day меняются по ситуации. Если факт всё ещё актуален, сдвиг времени не всегда нужен. При пересказе общего или косвенного вопроса не сохраняется вопросительный порядок: She asked if I was ready. Утверждение можно вводить через that, которое часто опускается.",
    "table": [
      [
        "am/is → was",
        "I am tired.",
        "He said he was tired."
      ],
      [
        "Present → Past",
        "I work here.",
        "She said she worked there."
      ],
      [
        "will → would",
        "I will come.",
        "He said he would come."
      ],
      [
        "вопрос",
        "Where do you live?",
        "She asked where I lived."
      ]
    ],
    "note": "Say может употребляться без указания собеседника, а tell при пересказе обычно требует адресата: she said that..., she told me that... . В косвенном вопросе порядок как в утверждении: He asked where I lived, а не where did I live.",
    "examples": [
      [
        "She told me she was busy.",
        "Она сказала мне, что занята.",
        "I из прямой речи превращается в she, am — в was."
      ],
      [
        "He asked if I was ready.",
        "Он спросил, готов ли я.",
        "If здесь означает «ли». После него обычный порядок слов: I was ready."
      ]
    ],
    "questions": [
      {
        "prompt": "He said he ___ tired then. (сдвиг времени)",
        "answers": [
          "was"
        ],
        "wrong": [
          "is",
          "were"
        ],
        "why": "При заданном сдвиге времени am/is меняется на was. Then задаёт прошлую точку отсчёта."
      },
      {
        "prompt": "She told ___ that she was busy. (мне)",
        "answers": [
          "me"
        ],
        "wrong": [
          "I",
          "my"
        ],
        "why": "После told обычно указываем того, кому сказали: me, не I."
      },
      {
        "prompt": "He asked where I ___. (live, сдвиг времени)",
        "answers": [
          "lived"
        ],
        "wrong": [
          "did live",
          "live"
        ],
        "why": "В косвенном вопросе обычный порядок слов. При заданном сдвиге live → lived."
      },
      {
        "prompt": "She said she ___ come the next day. (сдвиг)",
        "answers": [
          "would"
        ],
        "wrong": [
          "will",
          "can"
        ],
        "why": "При заданном сдвиге will становится would; the next day означает следующий день относительно прошлого."
      },
      {
        "prompt": "He asked ___ I was ready. (ли)",
        "answers": [
          "if",
          "whether"
        ],
        "wrong": [],
        "why": "Вопрос без вопросительного слова передаётся через if или whether — «ли»."
      },
      {
        "type": "translate",
        "prompt": "Она сказала мне, что занята. (используй told и сдвиг времени)",
        "answers": [
          "She told me she was busy.",
          "She told me that she was busy."
        ],
        "wrong": [],
        "why": "Told требует адресата; is/am → was при сдвиге."
      },
      {
        "type": "correct",
        "prompt": "He asked where did I live. (исправь порядок слов, сохрани прошедшее время)",
        "answers": [
          "He asked where I lived."
        ],
        "wrong": [],
        "why": "В косвенном вопросе порядок слов как в утверждении."
      },
      {
        "type": "order",
        "prompt": "Она сказала, что позвонит на следующий день. (said, call, сдвиг времени)",
        "answers": [
          "She said she would call the next day."
        ],
        "wrong": [],
        "words": [
          "She",
          "said",
          "she",
          "would",
          "call",
          "the",
          "next",
          "day"
        ],
        "why": "Will → would при сдвиге времени."
      },
      {
        "type": "rewrite",
        "prompt": "Tom said, 'I am tired.' → Перескажи со сдвигом времени, начни с Tom said.",
        "answers": [
          "Tom said he was tired.",
          "Tom said that he was tired."
        ],
        "wrong": [],
        "why": "I становится he, am → was."
      },
      {
        "type": "translate",
        "prompt": "Он спросил, готов ли я. (со сдвигом времени)",
        "answers": [
          "He asked if I was ready.",
          "He asked whether I was ready."
        ],
        "wrong": [],
        "why": "If/whether вводят косвенный общий вопрос."
      }
    ]
  },
  {
    "id": "perfect-cont",
    "level": "B2",
    "category": "Времена",
    "title": "Present Perfect Continuous",
    "subtitle": "Длительное действие до настоящего",
    "rule": "Это время показывает процесс, который тянулся до настоящего момента или только что закончился с заметным результатом. I've been waiting for an hour — я жду уже час. Формула: have/has been + -ing. Present Perfect Simple чаще отвечает на вопрос о результате или количестве, Continuous — о процессе и длительности. Форма не гарантирует, что процесс продолжается прямо сейчас: Your hands are dirty. Have you been painting? Возможно, человек только что закончил красить.",
    "table": [
      [
        "Утверждение",
        "I have been working.",
        "She has been working."
      ],
      [
        "Отрицание",
        "I haven't been working.",
        "She hasn't been working."
      ],
      [
        "Вопрос",
        "Have you been working?",
        "Has she been working?"
      ]
    ],
    "note": "I've read three chapters — результат, три главы. I've been reading for two hours — длительность процесса. Глаголы состояния вроде know обычно используют с Perfect Simple: I've known her for years. С некоторыми глаголами длительного состояния, например live и work, обе формы могут быть естественны: I've lived here / I've been living here.",
    "examples": [
      [
        "I've been waiting for an hour.",
        "Я жду уже час.",
        "For an hour подчёркивает, сколько времени длится ожидание."
      ],
      [
        "She has been studying all morning.",
        "Она занимается всё утро.",
        "All morning показывает продолжительность занятий, а не число выученных слов."
      ]
    ],
    "questions": [
      {
        "prompt": "I have ___ waiting for an hour.",
        "answers": [
          "been"
        ],
        "wrong": [
          "be",
          "being"
        ],
        "why": "Для процесса до настоящего момента нужны все три части: have been waiting."
      },
      {
        "prompt": "She ___ been studying since nine.",
        "answers": [
          "has"
        ],
        "wrong": [
          "have",
          "is"
        ],
        "why": "С she используем has, далее been studying."
      },
      {
        "prompt": "They have been ___ all day. (work)",
        "answers": [
          "working"
        ],
        "wrong": [
          "worked",
          "work"
        ],
        "why": "После have been форма -ing показывает процесс: working."
      },
      {
        "prompt": "He has been waiting ___ two hours.",
        "answers": [
          "for"
        ],
        "wrong": [
          "since",
          "at"
        ],
        "why": "Two hours — длительность, поэтому for. Since обозначает начальный момент."
      },
      {
        "prompt": "I have been ___ English. (learn)",
        "answers": [
          "learning"
        ],
        "wrong": [],
        "why": "Learn получает -ing: have been learning."
      },
      {
        "type": "translate",
        "prompt": "Я жду уже час. (Present Perfect Continuous)",
        "answers": [
          "I have been waiting for an hour.",
          "I've been waiting for an hour.",
          "I have been waiting an hour.",
          "I've been waiting an hour."
        ],
        "wrong": [],
        "why": "Have been waiting + длительность."
      },
      {
        "type": "correct",
        "prompt": "She have been studying since nine.",
        "answers": [
          "She has been studying since nine.",
          "She's been studying since nine."
        ],
        "wrong": [],
        "why": "С she используется has been."
      },
      {
        "type": "order",
        "prompt": "Они работают весь день. (Present Perfect Continuous, all day)",
        "answers": [
          "They have been working all day.",
          "All day they have been working.",
          "All day, they have been working."
        ],
        "wrong": [],
        "words": [
          "They",
          "have",
          "been",
          "working",
          "all",
          "day"
        ],
        "why": "All day подчёркивает длительность процесса."
      },
      {
        "type": "rewrite",
        "prompt": "He has been waiting for two hours. → Задай общий вопрос.",
        "answers": [
          "Has he been waiting for two hours?"
        ],
        "wrong": [],
        "why": "Has переносится перед he."
      },
      {
        "type": "translate",
        "prompt": "Мы изучаем английский с января. (Present Perfect Continuous)",
        "answers": [
          "We have been learning English since January.",
          "We've been learning English since January.",
          "We have been studying English since January.",
          "We've been studying English since January."
        ],
        "wrong": [],
        "why": "Since задаёт начало продолжающегося процесса."
      }
    ]
  },
  {
    "id": "third",
    "level": "B2",
    "category": "Сложная грамматика",
    "title": "Third / Mixed Conditional",
    "subtitle": "Нереальные условия в прошлом",
    "rule": "Third Conditional позволяет представить другое прошлое: If I had studied, I would have passed — если бы я учился, я бы сдал. Но события уже произошли иначе. Mixed Conditional связывает разные моменты: прошлое условие → результат сейчас или постоянное нереальное состояние → результат в прошлом. Возможный результат можно также выражать could have или might have, в зависимости от смысла. Сравни If I had studied, I'd have passed (прошлый результат) и If I had studied, I'd know more now (результат сейчас). В смешанном условии формы выбираются отдельно для каждой точки времени.",
    "table": [
      [
        "Third",
        "If + had + V3",
        "would have + V3"
      ],
      [
        "Mixed (прошлое → сейчас)",
        "If + had + V3",
        "would + V1"
      ],
      [
        "Mixed (сейчас → прошлое)",
        "If + Past",
        "would have + V3"
      ]
    ],
    "note": "Ориентируйся на время каждой части. If I had slept enough, I would feel better now — прошлое условие, результат сейчас. В обычном Third Conditional после if нужно had + V3, а would have + V3 — в результате.",
    "examples": [
      [
        "If I had studied, I would have passed.",
        "Если бы я учился, я бы сдал.",
        "Учёба и сдача относятся к нереализованному прошлому."
      ],
      [
        "If I had slept enough, I would feel better now.",
        "Если бы я выспался, сейчас чувствовал бы себя лучше.",
        "Сон относится к прошлому, самочувствие — к настоящему, поэтому would feel без have."
      ]
    ],
    "questions": [
      {
        "prompt": "If I had known, I would have ___. (help)",
        "answers": [
          "helped"
        ],
        "wrong": [
          "help",
          "helping"
        ],
        "why": "Результат относится к нереализованному прошлому: would have + третья форма helped."
      },
      {
        "prompt": "If she ___ left earlier, she would have caught the train.",
        "answers": [
          "had"
        ],
        "wrong": [
          "has",
          "would have"
        ],
        "why": "Условие касается уже прошедшего события, поэтому if + had left."
      },
      {
        "prompt": "If I had saved money, I ___ be able to travel now.",
        "answers": [
          "would"
        ],
        "wrong": [
          "will",
          "had"
        ],
        "why": "Now показывает результат в настоящем, поэтому would be able, без have."
      },
      {
        "prompt": "If he had listened, he wouldn't have ___ that mistake. (make)",
        "answers": [
          "made"
        ],
        "wrong": [
          "make",
          "making"
        ],
        "why": "Wouldn't have относится к нереализованному прошлому. Третья форма make — made."
      },
      {
        "prompt": "If they had ___, we would have waited. (call)",
        "answers": [
          "called"
        ],
        "wrong": [],
        "why": "Условие относится к прошлому: had + третья форма called."
      },
      {
        "type": "translate",
        "prompt": "Если бы я знал, я бы помог. (оба события в прошлом)",
        "answers": [
          "If I had known, I would have helped.",
          "If I'd known, I'd have helped.",
          "If I had known, I'd have helped.",
          "If I'd known, I would have helped.",
          "I would have helped if I had known."
        ],
        "wrong": [],
        "why": "If + had known; результат would have helped."
      },
      {
        "type": "correct",
        "prompt": "If she would have left earlier, she would have caught the train.",
        "answers": [
          "If she had left earlier, she would have caught the train.",
          "If she'd left earlier, she'd have caught the train.",
          "If she had left earlier, she'd have caught the train.",
          "If she'd left earlier, she would have caught the train."
        ],
        "wrong": [],
        "why": "В условии о нереальном прошлом используем had."
      },
      {
        "type": "order",
        "prompt": "Если бы я поспал, сейчас чувствовал бы себя лучше.",
        "answers": [
          "If I had slept, I would feel better now.",
          "I would feel better now if I had slept."
        ],
        "wrong": [],
        "words": [
          "If",
          "I",
          "had",
          "slept,",
          "I",
          "would",
          "feel",
          "better",
          "now"
        ],
        "why": "Прошлое условие влияет на настоящее."
      },
      {
        "type": "rewrite",
        "prompt": "I didn't study, so I failed. → Начни с If I had studied, используй would (или сокращение 'd) + have.",
        "answers": [
          "If I had studied, I would have passed.",
          "If I had studied, I would not have failed.",
          "If I had studied, I wouldn't have failed.",
          "If I had studied, I'd have passed.",
          "If I had studied, I'd not have failed.",
          "If I'd studied, I would have passed.",
          "If I'd studied, I'd have passed.",
          "If I'd studied, I wouldn't have failed."
        ],
        "wrong": [],
        "why": "Third Conditional показывает другой возможный итог прошлого."
      },
      {
        "type": "translate",
        "prompt": "Если бы я накопил денег, сейчас я мог бы путешествовать. (используй save money и be able to)",
        "answers": [
          "If I had saved money, I would be able to travel now.",
          "If I'd saved money, I'd be able to travel now.",
          "If I had saved money, I'd be able to travel now.",
          "If I'd saved money, I would be able to travel now."
        ],
        "wrong": [],
        "why": "Прошлое условие + результат сейчас."
      }
    ]
  },
  {
    "id": "future-cont",
    "level": "B2",
    "category": "Времена",
    "title": "Future Continuous",
    "subtitle": "Процесс в будущем",
    "rule": "Will be + -ing показывает, что действие будет идти в определённый момент будущего: at eight tomorrow I'll be working. Мы как будто смотрим на один кадр из будущего. Эта форма также подходит для нейтрального вопроса о планах. Future Continuous также может описывать ожидаемый ход событий: I'll be seeing Tom tomorrow anyway. В вопросе will ставится перед подлежащим, be и -ing остаются на своих местах.",
    "note": "Не путай I'll work — буду работать, с I'll be working at eight — в восемь буду в процессе работы. После will be нужен -ing.",
    "table": [
      [
        "утверждение",
        "I'll be working.",
        "буду работать"
      ],
      [
        "отрицание",
        "I won't be working.",
        "не буду работать"
      ],
      [
        "вопрос",
        "Will you be working?",
        "будешь работать?"
      ]
    ],
    "examples": [
      [
        "This time tomorrow, I'll be flying to Rome.",
        "Завтра в это время я буду лететь в Рим.",
        "Действие в процессе в будущем."
      ],
      [
        "Will you be using the car tonight?",
        "Ты будешь пользоваться машиной сегодня вечером?",
        "Нейтральный вопрос о планах."
      ]
    ],
    "questions": [
      {
        "prompt": "At eight tomorrow I will be ___. (work)",
        "answers": [
          "working"
        ],
        "wrong": [
          "work",
          "worked"
        ],
        "why": "Working — форма -ing, необходимая после will be для действия в процессе в будущем."
      },
      {
        "prompt": "She will ___ sleeping at midnight.",
        "answers": [
          "be"
        ],
        "wrong": [
          "been",
          "being"
        ],
        "why": "После will нужен be в начальной форме, одинаковый для всех лиц; далее идёт -ing."
      },
      {
        "prompt": "___ you be studying tonight?",
        "answers": [
          "Will"
        ],
        "wrong": [
          "Do",
          "Are"
        ],
        "why": "Для вопроса переносим will перед подлежащим. Be и основной глагол с -ing остаются после него."
      },
      {
        "prompt": "They won't be ___ tomorrow morning. (travel)",
        "answers": [
          "travelling",
          "traveling"
        ],
        "wrong": [
          "travel",
          "travelled"
        ],
        "why": "Travelling/traveling — форма -ing, которая вместе с will be показывает процесс в будущем."
      },
      {
        "prompt": "At noon he'll be ___ lunch. (have)",
        "answers": [
          "having"
        ],
        "wrong": [
          "have",
          "had"
        ],
        "why": "В форме having конечная e глагола have исчезает перед -ing; will be having описывает будущий процесс."
      },
      {
        "type": "translate",
        "prompt": "Завтра в восемь я буду работать. (Future Continuous)",
        "answers": [
          "I will be working at eight tomorrow.",
          "I'll be working at eight tomorrow.",
          "At eight tomorrow I'll be working.",
          "At eight tomorrow I will be working.",
          "At eight tomorrow, I will be working."
        ],
        "wrong": [],
        "why": "At eight tomorrow задаёт момент, когда работа будет идти: will be working, а не результат к восьми."
      },
      {
        "type": "correct",
        "prompt": "She will be sleep at nine.",
        "answers": [
          "She will be sleeping at nine.",
          "She'll be sleeping at nine."
        ],
        "wrong": [],
        "why": "At nine задаёт будущую точку отсчёта; will be sleeping означает, что сон будет продолжаться в этот момент."
      },
      {
        "type": "order",
        "prompt": "Мы будем ждать тебя. (Future Continuous, wait for)",
        "answers": [
          "We will be waiting for you."
        ],
        "wrong": [],
        "words": [
          "We",
          "will",
          "be",
          "waiting",
          "for",
          "you"
        ],
        "why": "Will be waiting описывает ожидаемый процесс ожидания, а не просто решение подождать."
      },
      {
        "type": "rewrite",
        "prompt": "He will be working tonight. → Задай общий вопрос.",
        "answers": [
          "Will he be working tonight?"
        ],
        "wrong": [],
        "why": "В вопросе will ставится перед he; be working остаётся после подлежащего."
      },
      {
        "type": "translate",
        "prompt": "Мы будем лететь завтра в это время. (Future Continuous)",
        "answers": [
          "We will be flying this time tomorrow.",
          "We'll be flying this time tomorrow.",
          "This time tomorrow we'll be flying.",
          "This time tomorrow we will be flying.",
          "This time tomorrow, we will be flying."
        ],
        "wrong": [],
        "why": "This time tomorrow — конкретный момент будущего, когда полёт будет в процессе: will be flying."
      }
    ]
  },
  {
    "id": "future-perfect",
    "level": "B2",
    "category": "Времена",
    "title": "Future Perfect",
    "subtitle": "Результат к моменту в будущем",
    "rule": "Will have + V3 показывает результат или состояние к будущему моменту. By Friday I'll have finished — к пятнице я уже закончу. By указывает срок: не позднее пятницы. Для состояния, продолжающегося до этого момента, тоже возможен Future Perfect: By June, I will have known her for ten years. Сравни At six I'll be writing the report (в шесть буду писать) и By six I'll have written the report (к шести уже напишу).",
    "note": "Не путай by Friday — к пятнице, и until Friday — до пятницы. Future Perfect выделяет результат к моменту, Future Continuous — процесс в этот момент.",
    "table": [
      [
        "результат",
        "I'll have finished.",
        "уже закончу"
      ],
      [
        "отрицание",
        "I won't have finished.",
        "ещё не закончу"
      ],
      [
        "срок",
        "by next week",
        "к следующей неделе"
      ]
    ],
    "examples": [
      [
        "By noon, she will have arrived.",
        "К полудню она уже приедет.",
        "Будущая точка отсчёта."
      ],
      [
        "We'll have paid by Friday.",
        "К пятнице мы уже заплатим.",
        "Важно завершение оплаты."
      ]
    ],
    "questions": [
      {
        "prompt": "By Friday I will have ___ the report. (finish)",
        "answers": [
          "finished"
        ],
        "wrong": [
          "finish",
          "finishing"
        ],
        "why": "После will have требуется третья форма глагола: finished. Эта модель показывает завершение к будущему сроку."
      },
      {
        "prompt": "She will ___ arrived by noon.",
        "answers": [
          "have"
        ],
        "wrong": [
          "has",
          "had"
        ],
        "why": "Will не меняется по лицам, после него нужна начальная форма have, даже с he или she."
      },
      {
        "prompt": "They will have left ___ six. (к шести)",
        "answers": [
          "by"
        ],
        "wrong": [
          "until",
          "since"
        ],
        "why": "By обозначает крайний срок, к которому действие будет завершено. Until показывает продолжение до момента."
      },
      {
        "prompt": "He won't have ___ the book by then. (read)",
        "answers": [
          "read"
        ],
        "wrong": [
          "reading",
          "reads"
        ],
        "why": "После will have нужна третья форма read, которая пишется так же, как начальная, но произносится /red/."
      },
      {
        "prompt": "___ you have finished by Monday?",
        "answers": [
          "Will"
        ],
        "wrong": [
          "Have",
          "Do"
        ],
        "why": "В общем вопросе переносим will перед подлежащим; have и V3 остаются после него."
      },
      {
        "type": "translate",
        "prompt": "К пятнице я закончу отчёт. (Future Perfect)",
        "answers": [
          "I will have finished the report by Friday.",
          "I'll have finished the report by Friday.",
          "By Friday I'll have finished the report.",
          "By Friday I will have finished the report.",
          "By Friday, I will have finished the report."
        ],
        "wrong": [],
        "why": "By Friday — срок, к которому отчёт будет готов. Will have finished подчёркивает результат, а не процесс написания."
      },
      {
        "type": "correct",
        "prompt": "She will has arrived by noon.",
        "answers": [
          "She will have arrived by noon.",
          "She'll have arrived by noon."
        ],
        "wrong": [],
        "why": "Will have arrived означает, что к полудню она уже прибудет. После will используется have, не has."
      },
      {
        "type": "order",
        "prompt": "К тому времени они уже уйдут. (Future Perfect, leave, by then)",
        "answers": [
          "They will have left by then.",
          "By then they will have left.",
          "By then, they will have left."
        ],
        "wrong": [],
        "words": [
          "They",
          "will",
          "have",
          "left",
          "by",
          "then"
        ],
        "why": "By then задаёт будущий момент, к которому они уже уйдут; left — третья форма leave."
      },
      {
        "type": "rewrite",
        "prompt": "You will have finished by six. → Задай общий вопрос.",
        "answers": [
          "Will you have finished by six?"
        ],
        "wrong": [],
        "why": "Will в начале образует вопрос о результате к шести. Have finished остаётся после you."
      },
      {
        "type": "translate",
        "prompt": "К тому времени он уже уйдёт. (Future Perfect)",
        "answers": [
          "He will have left by then.",
          "He'll have left by then.",
          "By then he will have left.",
          "By then he'll have left.",
          "By then, he will have left."
        ],
        "wrong": [],
        "why": "К обозначенному будущему моменту он уже уйдёт: will have + left, третья форма leave."
      }
    ]
  },
  {
    "id": "past-perfect-cont",
    "level": "B2",
    "category": "Времена",
    "title": "Past Perfect Continuous",
    "subtitle": "Процесс до момента в прошлом",
    "rule": "Had been + -ing показывает, сколько длился процесс до другого момента в прошлом. I had been waiting for an hour when she arrived — к её приходу я ждал уже час. В отличие от Past Perfect Simple, здесь акцент на процессе. Процесс мог закончиться незадолго до прошлого момента: He was out of breath because he had been running. Важна связь процесса с состоянием в прошлом, а не его обязательное продолжение.",
    "note": "Had been не меняется по лицам. Глаголы состояния обычно не используют в Continuous: I had known her for years, а не had been knowing.",
    "table": [
      [
        "процесс",
        "had been working",
        "работал до момента"
      ],
      [
        "отрицание",
        "hadn't been working",
        "не работал"
      ],
      [
        "длительность",
        "for two hours",
        "в течение двух часов"
      ]
    ],
    "examples": [
      [
        "He was tired because he had been running.",
        "Он устал, потому что бегал.",
        "Предыдущий процесс объясняет состояние."
      ],
      [
        "She had been studying for hours before the exam.",
        "Перед экзаменом она занималась несколько часов.",
        "Длительность до прошлого момента."
      ]
    ],
    "questions": [
      {
        "prompt": "I had ___ waiting for an hour.",
        "answers": [
          "been"
        ],
        "wrong": [
          "be",
          "being"
        ],
        "why": "Had been + форма -ing выражает процесс, начавшийся до другой точки прошлого. Been — третья форма be."
      },
      {
        "prompt": "She had been ___ before I arrived. (study)",
        "answers": [
          "studying"
        ],
        "wrong": [
          "studied",
          "study"
        ],
        "why": "После had been нужен studying, поскольку внимание направлено на длительность учёбы до прошлого момента."
      },
      {
        "prompt": "They had been working ___ two hours.",
        "answers": [
          "for"
        ],
        "wrong": [
          "since",
          "at"
        ],
        "why": "For вводит длительность процесса, а since — его начальный момент."
      },
      {
        "prompt": "He was wet because he had been ___. (walk)",
        "answers": [
          "walking"
        ],
        "wrong": [
          "walked",
          "walk"
        ],
        "why": "Walking после had been показывает предшествующий процесс ходьбы, а не одно завершённое событие."
      },
      {
        "prompt": "___ she been sleeping before you called?",
        "answers": [
          "Had"
        ],
        "wrong": [
          "Has",
          "Did"
        ],
        "why": "В вопросе had переносится перед подлежащим; been и -ing остаются после него."
      },
      {
        "type": "translate",
        "prompt": "До её прихода я ждал уже час. (Past Perfect Continuous)",
        "answers": [
          "I had been waiting for an hour before she arrived.",
          "I'd been waiting for an hour before she arrived.",
          "I had been waiting for an hour when she arrived.",
          "I'd been waiting for an hour when she arrived."
        ],
        "wrong": [],
        "why": "Час ожидания относится к периоду до её прихода. Had been waiting подчёркивает длительность."
      },
      {
        "type": "correct",
        "prompt": "She had been worked all day.",
        "answers": [
          "She had been working all day.",
          "She'd been working all day."
        ],
        "wrong": [],
        "why": "All day указывает на продолжительность работы; после had been используется working, не worked."
      },
      {
        "type": "order",
        "prompt": "К тому моменту в прошлом они ждали уже несколько часов. (Past Perfect Continuous, wait; сам момент не называй)",
        "answers": [
          "They had been waiting for hours.",
          "For hours they had been waiting.",
          "For hours, they had been waiting."
        ],
        "wrong": [],
        "words": [
          "They",
          "had",
          "been",
          "waiting",
          "for",
          "hours"
        ],
        "why": "For hours выражает длительность ожидания до подразумеваемого момента в прошлом."
      },
      {
        "type": "rewrite",
        "prompt": "He had been running. → Сделай отрицание.",
        "answers": [
          "He had not been running.",
          "He hadn't been running."
        ],
        "wrong": [],
        "why": "Not ставится после had: had not been running. Остальные части формы сохраняются."
      },
      {
        "type": "translate",
        "prompt": "Он занимался два часа до экзамена. (Past Perfect Continuous, study)",
        "answers": [
          "He had been studying for two hours before the exam.",
          "He'd been studying for two hours before the exam."
        ],
        "wrong": [],
        "why": "Два часа учёбы предшествовали экзамену. Had been studying подчёркивает длительность процесса."
      }
    ]
  },
  {
    "id": "modal-deduction",
    "level": "B2",
    "category": "Глаголы",
    "title": "Modal deduction",
    "subtitle": "Must, might, can't: выводы",
    "rule": "Must be — очень вероятный вывод по признакам, might/may/could be — возможность, can't be — уверенность, что это невозможно. He must be tired — должно быть, он устал. Это не приказ и не обязанность. Степень уверенности выражается словами, а не фиксированными процентами. Сравни She must be home (сильный вывод) и She might be home (возможность).",
    "note": "Mustn't обычно означает запрет, а can't be — отрицательный вывод. Для предположений о прошлом используется have + V3: must have left. Can't be — вывод о невозможности, а не абсолютное доказательство. В некоторых контекстах встречается must not в значении отрицательного предположения.",
    "table": [
      [
        "сильный вывод",
        "He must be home.",
        "должно быть"
      ],
      [
        "возможность",
        "He might be home.",
        "возможно"
      ],
      [
        "невозможность",
        "He can't be home.",
        "не может быть"
      ]
    ],
    "examples": [
      [
        "The lights are on. She must be home.",
        "Свет горит. Должно быть, она дома.",
        "Вывод по признаку."
      ],
      [
        "It might be a mistake.",
        "Возможно, это ошибка.",
        "Неуверенное предположение."
      ]
    ],
    "questions": [
      {
        "prompt": "He ___ be tired after that trip. (должно быть, устал)",
        "answers": [
          "must"
        ],
        "wrong": [
          "mustn't",
          "can't"
        ],
        "why": "Must выражает сильный вывод по признакам, а не обязанность совершить действие."
      },
      {
        "prompt": "It ___ be true. (возможно; выбери модальный глагол)",
        "answers": [
          "might",
          "may",
          "could"
        ],
        "wrong": [
          "mustn't",
          "can't"
        ],
        "why": "Might, may и could выражают возможность: говорящий допускает такой вариант, но не уверен."
      },
      {
        "prompt": "That ___ be him; he's abroad. (невозможно)",
        "answers": [
          "can't",
          "cannot"
        ],
        "wrong": [
          "must",
          "should"
        ],
        "why": "Can't в этой модели означает, что говорящий считает предположение невозможным, а не запрещает действие."
      },
      {
        "prompt": "She must ___ busy.",
        "answers": [
          "be"
        ],
        "wrong": [
          "is",
          "been"
        ],
        "why": "После модального глагола используется начальная форма be, а не is или to be."
      },
      {
        "prompt": "He might have ___. (leave)",
        "answers": [
          "left"
        ],
        "wrong": [
          "leave",
          "leaving"
        ],
        "why": "Must/might/could have + третья форма относится к предположению о прошлом; leave → left."
      },
      {
        "type": "translate",
        "prompt": "Должно быть, она устала. (must)",
        "answers": [
          "She must be tired."
        ],
        "wrong": [],
        "why": "Must be tired — вывод о состоянии сейчас по признакам, а не требование устать."
      },
      {
        "type": "correct",
        "prompt": "He might is at home.",
        "answers": [
          "He might be at home.",
          "He might be home."
        ],
        "wrong": [],
        "why": "Might выражает возможность, затем нужна начальная форма be: возможно, он дома."
      },
      {
        "type": "order",
        "prompt": "Возможно, это ошибка. (собери из данных слов)",
        "answers": [
          "It could be a mistake."
        ],
        "wrong": [],
        "words": [
          "It",
          "could",
          "be",
          "a",
          "mistake"
        ],
        "why": "Could be означает «это может быть ошибкой». Говорящий не утверждает это как факт."
      },
      {
        "type": "rewrite",
        "prompt": "Perhaps she is busy. → Используй might.",
        "answers": [
          "She might be busy."
        ],
        "wrong": [],
        "why": "Perhaps she is busy и She might be busy выражают возможность; might ставится перед be."
      },
      {
        "type": "translate",
        "prompt": "Не может быть, что он дома. (can't)",
        "answers": [
          "He can't be at home.",
          "He cannot be at home.",
          "He can't be home.",
          "He cannot be home."
        ],
        "wrong": [],
        "why": "Can't be at home означает сильный отрицательный вывод о текущем местоположении."
      }
    ]
  },
  {
    "id": "wish",
    "level": "B2",
    "category": "Сложная грамматика",
    "title": "Wish / if only",
    "subtitle": "Желание изменить реальность",
    "rule": "I wish I knew — жаль, что я не знаю; форма Past показывает нереальное настоящее. I wish I had studied — жаль, что не учился; Past Perfect относится к прошлому. I wish you would stop — желание, чтобы поведение изменилось. If only выражает более сильное сожаление или желание: If only I had more time. Для желания иметь способность употребляется could: I wish I could swim.",
    "note": "Для реальной надежды используй hope: I hope she comes. Wish с would часто выражает желание изменения или недовольство; для своего состояния обычно wish + Past. Для нереального настоящего с be часто используют were, а was распространено в менее формальной речи: I wish I were/was there.",
    "table": [
      [
        "сейчас",
        "I wish I knew.",
        "хотел бы знать"
      ],
      [
        "прошлое",
        "I wish I had gone.",
        "жаль, что не пошёл"
      ],
      [
        "изменение",
        "I wish it would stop.",
        "хотел бы, чтобы прекратилось"
      ]
    ],
    "examples": [
      [
        "I wish I had more time.",
        "Хотел бы иметь больше времени.",
        "Had обозначает нереальное настоящее."
      ],
      [
        "If only I had listened.",
        "Если бы только я послушал.",
        "Сожаление о прошлом."
      ]
    ],
    "questions": [
      {
        "prompt": "I wish I ___ the answer. (сейчас)",
        "answers": [
          "knew"
        ],
        "wrong": [
          "know",
          "had known"
        ],
        "why": "Knew — форма Past Simple, но после wish показывает нереальное настоящее: сейчас говорящий не знает."
      },
      {
        "prompt": "I wish I had ___ earlier. (leave)",
        "answers": [
          "left"
        ],
        "wrong": [
          "leave",
          "leaving"
        ],
        "why": "Had уже стоит перед пропуском. Нужна третья форма leave — left: had left. После wish это выражает сожаление о том, что говорящий не ушёл раньше."
      },
      {
        "prompt": "I wish it ___ stop raining. (хочу изменения)",
        "answers": [
          "would"
        ],
        "wrong": [
          "will",
          "has"
        ],
        "why": "Wish + would здесь показывает желание изменения поведения или ситуации."
      },
      {
        "prompt": "If only she ___ here now. (be)",
        "answers": [
          "were",
          "was"
        ],
        "wrong": [
          "is",
          "had been"
        ],
        "why": "Were — традиционная форма be для нереальной ситуации; was также встречается в менее формальной речи."
      },
      {
        "prompt": "I wish I ___ more time now. (have)",
        "answers": [
          "had"
        ],
        "wrong": [
          "have",
          "had had"
        ],
        "why": "Had — прошедшая форма have, но после wish обозначает желание иметь что-то сейчас."
      },
      {
        "type": "translate",
        "prompt": "Хотел бы я знать ответ. (wish, сейчас)",
        "answers": [
          "I wish I knew the answer."
        ],
        "wrong": [],
        "why": "Говорящий сейчас не знает ответ, поэтому wish + knew, а не Past Perfect."
      },
      {
        "type": "correct",
        "prompt": "I wish I know the answer.",
        "answers": [
          "I wish I knew the answer."
        ],
        "wrong": [],
        "why": "Know меняется на knew после wish, поскольку речь о нереальном настоящем, а не о прошлом знании."
      },
      {
        "type": "order",
        "prompt": "Жаль, что я не послушал.",
        "answers": [
          "I wish I had listened."
        ],
        "wrong": [],
        "words": [
          "I",
          "wish",
          "I",
          "had",
          "listened"
        ],
        "why": "Говорящий сожалеет о прошлом. Had listened обозначает альтернативное прошлое."
      },
      {
        "type": "rewrite",
        "prompt": "I didn't study. I regret it. → Начни с I wish.",
        "answers": [
          "I wish I had studied.",
          "I wish I'd studied."
        ],
        "wrong": [],
        "why": "Had studied после wish показывает сожаление о том, что учёба в прошлом не состоялась или была недостаточной."
      },
      {
        "type": "translate",
        "prompt": "Если бы только у меня было больше времени сейчас. (If only)",
        "answers": [
          "If only I had more time now.",
          "If only I had more time."
        ],
        "wrong": [],
        "why": "If only усиливает желание. Had обозначает отсутствие желаемого количества времени сейчас."
      }
    ]
  },
  {
    "id": "causative",
    "level": "B2",
    "category": "Сложная грамматика",
    "title": "Have / get something done",
    "subtitle": "Услуга: кто-то делает за тебя",
    "rule": "I had my hair cut — мне подстригли волосы. Have/get + объект + V3 показывает, что действие выполняет другой человек по твоей просьбе или что с объектом что-то случилось. I cut my own hair — я сам подстриг себе волосы. Сравни I repaired my car (ремонтировал сам), I had my car repaired (организовал ремонт), I had a mechanic repair my car (назван исполнитель).",
    "note": "Have someone do something — попросить конкретного человека сделать что-то; get someone to do something — уговорить или организовать. Это не та же конструкция, что have something done. Необязательно речь об услуге: I had my phone stolen — у меня украли телефон, без моего желания.",
    "table": [
      [
        "услуга",
        "have my car repaired",
        "отремонтировать машину у мастера"
      ],
      [
        "разговорный вариант",
        "get my phone fixed",
        "отдать телефон в ремонт"
      ],
      [
        "исполнитель",
        "have someone repair it",
        "поручить ремонт"
      ]
    ],
    "examples": [
      [
        "I had my windows cleaned.",
        "Мне помыли окна.",
        "Объект windows + V3 cleaned."
      ],
      [
        "She's getting her phone repaired.",
        "Ей ремонтируют телефон.",
        "Get + объект + V3."
      ]
    ],
    "questions": [
      {
        "prompt": "I had my hair ___. (cut)",
        "answers": [
          "cut"
        ],
        "wrong": [
          "cutting",
          "cuts"
        ],
        "why": "После объекта hair используется третья форма cut: стрижку выполняет другой человек."
      },
      {
        "prompt": "She got her phone ___. (fix)",
        "answers": [
          "fixed"
        ],
        "wrong": [
          "fix",
          "fixing"
        ],
        "why": "Get + объект + V3 показывает организованное действие над объектом; fixed описывает полученный ремонт."
      },
      {
        "prompt": "We will ___ the car repaired. (have)",
        "answers": [
          "have"
        ],
        "wrong": [
          "had",
          "having"
        ],
        "why": "После will используется начальная форма have; далее идут объект и V3."
      },
      {
        "prompt": "He had someone ___ it. (repair)",
        "answers": [
          "repair"
        ],
        "wrong": [
          "to repair",
          "repaired"
        ],
        "why": "В have someone do something исполнитель указан перед начальной формой repair без to."
      },
      {
        "prompt": "I got him ___ help.",
        "answers": [
          "to"
        ],
        "wrong": [
          "for",
          "at"
        ],
        "why": "В get someone to do something после исполнителя ставится to + начальная форма глагола."
      },
      {
        "type": "translate",
        "prompt": "Мне подстригли волосы. (have something done, Past Simple)",
        "answers": [
          "I had my hair cut."
        ],
        "wrong": [],
        "why": "Had my hair cut означает, что говорящему подстригли волосы; cut — третья форма после объекта."
      },
      {
        "type": "correct",
        "prompt": "She had her car repair.",
        "answers": [
          "She had her car repaired."
        ],
        "wrong": [],
        "why": "Car — объект ремонта; repaired — третья форма repair. Она организовала ремонт, не обязательно сделала его сама."
      },
      {
        "type": "order",
        "prompt": "Мне отремонтировали телефон. (Past Simple, get something done)",
        "answers": [
          "I got my phone fixed."
        ],
        "wrong": [],
        "words": [
          "I",
          "got",
          "my",
          "phone",
          "fixed"
        ],
        "why": "Got my phone fixed сообщает, что удалось организовать ремонт телефона."
      },
      {
        "type": "rewrite",
        "prompt": "A mechanic repaired my car for me. → Начни с I had.",
        "answers": [
          "I had my car repaired."
        ],
        "wrong": [],
        "why": "Had my car repaired выделяет полученную услугу, а не самостоятельное выполнение ремонта."
      },
      {
        "type": "translate",
        "prompt": "Нам помыли окна. (have something done, Past Simple)",
        "answers": [
          "We had our windows cleaned."
        ],
        "wrong": [],
        "why": "Windows — объект действия. Had + windows + cleaned означает, что окна помыли по заказу или просьбе."
      }
    ]
  },
  {
    "id": "participle-clauses",
    "level": "B2",
    "category": "Предложения",
    "title": "Participle clauses",
    "subtitle": "Обороты с -ing и V3",
    "rule": "Вместо отдельного придаточного можно использовать оборот: Walking home, I saw Tom — идя домой, я увидел Тома. -ing обычно выражает активное действие, V3 — пассивное: Written in 1900, the book is still popular. Having + V3 явно отмечает более раннее действие: Having finished the report, she left. У обычного -ing-оборота временная связь зависит от контекста.",
    "note": "В обычных оборотах без собственного подлежащего его подразумеваемое подлежащее совпадает с подлежащим главной части. Это относится и к пассивным оборотам. Walking home, the rain started — ошибка: дождь не шёл домой. Перефразируй: While I was walking home, it started to rain.",
    "table": [
      [
        "актив",
        "Walking home, I saw Tom.",
        "идя домой"
      ],
      [
        "пассив",
        "Built in 1900, the house is old.",
        "построенный"
      ],
      [
        "раньше",
        "Having finished, she left.",
        "закончив"
      ]
    ],
    "examples": [
      [
        "Feeling tired, she went home.",
        "Чувствуя усталость, она пошла домой.",
        "She испытывает состояние и уходит."
      ],
      [
        "Written in simple English, the guide is easy to read.",
        "Руководство написано простым английским, поэтому его легко читать.",
        "Пассивный оборот относится к guide."
      ]
    ],
    "questions": [
      {
        "prompt": "___ tired, she went home. (feel)",
        "answers": [
          "Feeling"
        ],
        "wrong": [
          "Felt",
          "Feel"
        ],
        "why": "Feeling tired относится к подлежащему главной части: человек сам чувствует усталость. Поэтому нужен активный оборот с -ing, а не пассивная форма."
      },
      {
        "prompt": "___ in 1900, the house is old. (build)",
        "answers": [
          "Built"
        ],
        "wrong": [
          "Building",
          "Build"
        ],
        "why": "Пассивный оборот."
      },
      {
        "prompt": "Having ___ the work, he left. (finish)",
        "answers": [
          "finished"
        ],
        "wrong": [
          "finish",
          "finishing"
        ],
        "why": "Having + V3."
      },
      {
        "prompt": "___ the door, I saw her. (open)",
        "answers": [
          "Opening"
        ],
        "wrong": [
          "Opened",
          "Open"
        ],
        "why": "I открывает дверь."
      },
      {
        "prompt": "___ by experts, the report is reliable. (write)",
        "answers": [
          "Written"
        ],
        "wrong": [
          "Writing",
          "Wrote"
        ],
        "why": "Отчёт написан экспертами."
      },
      {
        "type": "translate",
        "prompt": "Почувствовав усталость, он ушёл домой. (начни с Feeling)",
        "answers": [
          "Feeling tired, he went home.",
          "Feeling tired he went home."
        ],
        "wrong": [],
        "why": "Исполнитель обоих действий — he."
      },
      {
        "type": "correct",
        "prompt": "Building in 1900, the house is old. (дом был построен)",
        "answers": [
          "Built in 1900, the house is old."
        ],
        "wrong": [],
        "why": "Пассивная форма built."
      },
      {
        "type": "order",
        "prompt": "Закончив работу, она ушла. Используй причастный оборот.",
        "answers": [
          "Having finished the work, she left.",
          "She left having finished the work.",
          "Having finished the work she left."
        ],
        "wrong": [],
        "words": [
          "Having",
          "finished",
          "the",
          "work",
          "she",
          "left"
        ],
        "why": "Having finished показывает более раннее действие."
      },
      {
        "type": "rewrite",
        "prompt": "As she felt tired, she went home. → Начни с Feeling.",
        "answers": [
          "Feeling tired, she went home.",
          "Feeling tired she went home."
        ],
        "wrong": [],
        "why": "Один исполнитель."
      },
      {
        "type": "translate",
        "prompt": "Написанная простым языком, книга легко читается. (начни с Written, use simple language)",
        "answers": [
          "Written in simple language, the book is easy to read.",
          "Written in simple language the book is easy to read."
        ],
        "wrong": [],
        "why": "Пассивный оборот."
      }
    ]
  },
  {
    "id": "reduced-relatives",
    "level": "B2",
    "category": "Предложения",
    "title": "Reduced relative clauses",
    "subtitle": "Сокращённые придаточные с who/which",
    "rule": "The man who is standing there → the man standing there. The book that was written in 1900 → the book written in 1900. Убираем относительное местоимение и соответствующую форму be, если смысл сохраняется. Активные обороты обычно используют -ing, пассивные — V3. Проверяй, что оборот относится именно к соседнему существительному: the documents sent yesterday — документы, отправленные вчера; sent не является здесь главным сказуемым.",
    "note": "Не сокращай механически любое придаточное. The man who called me yesterday не всегда равно the man calling me yesterday: меняется смысл действия. Проверяй время и значение. Не путай сокращённую форму с полным предложением: The man standing there is my uncle, но The man is standing there — самостоятельное утверждение.",
    "table": [
      [
        "актив",
        "people waiting outside",
        "люди, ожидающие снаружи"
      ],
      [
        "пассив",
        "a letter written yesterday",
        "письмо, написанное вчера"
      ],
      [
        "полная форма",
        "people who are waiting",
        "люди, которые ждут"
      ]
    ],
    "examples": [
      [
        "The students sitting here are new.",
        "Студенты, сидящие здесь, новенькие.",
        "Sitting = who are sitting."
      ],
      [
        "The documents sent yesterday arrived.",
        "Документы, отправленные вчера, пришли.",
        "Sent = that were sent."
      ]
    ],
    "questions": [
      {
        "prompt": "The man ___ there is my uncle. (stand)",
        "answers": [
          "standing"
        ],
        "wrong": [
          "stood",
          "stands"
        ],
        "why": "Standing заменяет who is standing и уточняет человека, который сам стоит."
      },
      {
        "prompt": "The book ___ in 1900 is rare. (write)",
        "answers": [
          "written"
        ],
        "wrong": [
          "writing",
          "wrote"
        ],
        "why": "Written заменяет that was written: книгу написали, поэтому оборот пассивный."
      },
      {
        "prompt": "The people ___ outside are waiting. (sit)",
        "answers": [
          "sitting"
        ],
        "wrong": [
          "sat",
          "sit"
        ],
        "why": "Sitting заменяет who are sitting и относится к people — они сами сидят."
      },
      {
        "prompt": "The goods ___ yesterday arrived. (send)",
        "answers": [
          "sent"
        ],
        "wrong": [
          "sending",
          "send"
        ],
        "why": "Sent заменяет that were sent: товары отправили, поэтому нужна третья форма."
      },
      {
        "prompt": "The woman ___ next to me smiled. (sit, сокращённо)",
        "answers": [
          "sitting"
        ],
        "wrong": [
          "sits",
          "was sitting"
        ],
        "why": "Sitting уточняет woman и заменяет who was sitting или who is sitting в зависимости от контекста."
      },
      {
        "type": "translate",
        "prompt": "Люди, ожидающие снаружи. (словосочетание, без who)",
        "answers": [
          "people waiting outside",
          "the people waiting outside"
        ],
        "wrong": [],
        "why": "Waiting заменяет who are waiting: речь о людях, которые сами ждут снаружи."
      },
      {
        "type": "correct",
        "prompt": "The letter writing yesterday arrived. (письмо было написано)",
        "answers": [
          "The letter written yesterday arrived."
        ],
        "wrong": [],
        "why": "Written yesterday уточняет letter и означает that was written yesterday. Arrived остаётся главным глаголом."
      },
      {
        "type": "order",
        "prompt": "Мужчина, стоящий там, — мой дядя. (сокращённый оборот без who)",
        "answers": [
          "The man standing there is my uncle."
        ],
        "wrong": [],
        "words": [
          "The",
          "man",
          "standing",
          "there",
          "is",
          "my",
          "uncle"
        ],
        "why": "Standing there заменяет who is standing there. Главное сказуемое предложения — is my uncle."
      },
      {
        "type": "rewrite",
        "prompt": "The woman who is sitting here is my aunt. → Сократи who is.",
        "answers": [
          "The woman sitting here is my aunt."
        ],
        "wrong": [],
        "why": "Sitting here заменяет who is sitting here; затем is my aunt сообщает, кто эта женщина."
      },
      {
        "type": "translate",
        "prompt": "Дом, построенный в 1900 году. (словосочетание)",
        "answers": [
          "a house built in 1900",
          "the house built in 1900"
        ],
        "wrong": [],
        "why": "Built in 1900 заменяет that was built in 1900: дом построили, поэтому пассивная третья форма."
      }
    ]
  },
  {
    "id": "inversion",
    "level": "C1",
    "category": "Сложная грамматика",
    "title": "Inversion",
    "subtitle": "Обратный порядок слов для акцента",
    "rule": "В формальном или выразительном английском отрицательные и ограничительные обороты в начале предложения часто меняют порядок слов. I have never seen this → Never have I seen this. Вспомогательный глагол ставится перед подлежащим, хотя предложение не становится вопросом. Это позволяет выделить never, rarely, only then и подобные обороты. Если оборот Not until ... вынесен вперёд, инверсия возникает в главной части: Not until I got home did I notice the mistake. В части I got home порядок обычный.",
    "table": [
      [
        "Never",
        "Never have I seen this.",
        "Никогда такого не видел."
      ],
      [
        "Rarely",
        "Rarely do we agree.",
        "Редко мы соглашаемся."
      ],
      [
        "Not until",
        "Not until then did I understand.",
        "Лишь тогда я понял."
      ],
      [
        "Only after",
        "Only after the meeting did she speak.",
        "Только после встречи она заговорила."
      ]
    ],
    "note": "Если помощника нет, добавь do/does/did и верни основной глагол к начальной форме: Only then did she realize. Не применяй инверсию после любого only: Only John knew — здесь выделено подлежащее.",
    "examples": [
      [
        "Never had I felt so relieved.",
        "Никогда прежде я не испытывал такого облегчения.",
        "Never вынесено вперёд; had стоит перед I для выразительности."
      ],
      [
        "Only then did we realize the danger.",
        "Только тогда мы осознали опасность.",
        "Only then выделяет момент. Did перед we показывает инверсию в Past Simple."
      ]
    ],
    "questions": [
      {
        "prompt": "Never ___ I seen such a view. (Present Perfect)",
        "answers": [
          "have"
        ],
        "wrong": [
          "do",
          "am"
        ],
        "why": "Never вынесено в начало; в Present Perfect have перемещается перед I."
      },
      {
        "prompt": "Only then ___ she realize the truth. (Past Simple)",
        "answers": [
          "did"
        ],
        "wrong": [
          "does",
          "was"
        ],
        "why": "Only then требует инверсии. Для Past Simple добавляем did перед she и оставляем realize без окончания."
      },
      {
        "prompt": "Rarely ___ he complain. (Present Simple)",
        "answers": [
          "does"
        ],
        "wrong": [
          "do",
          "is"
        ],
        "why": "Rarely в начале вызывает инверсию. С he в Present Simple добавляем does, complain остаётся обычным."
      },
      {
        "prompt": "Not until midnight ___ they arrive. (Past Simple)",
        "answers": [
          "did"
        ],
        "wrong": [
          "were",
          "had"
        ],
        "why": "Not until вынесено в начало. В Past Simple ставим did перед they, arrive без окончания."
      },
      {
        "wrong": [
          "had",
          "were"
        ],
        "prompt": "Not until the report was published ___ we understand the scale of the problem. (Past Simple)",
        "answers": [
          "did"
        ],
        "why": "Инверсия относится к главной части we understand, а не к придаточной the report was published. Did перед we выражает Past Simple, understand остаётся в начальной форме."
      },
      {
        "type": "translate",
        "prompt": "Никогда я не видел ничего подобного. (начни с Never, Present Perfect)",
        "answers": [
          "Never have I seen anything like this.",
          "Never have I seen anything like it.",
          "Never have I seen anything like that."
        ],
        "wrong": [],
        "why": "После Never нужна инверсия have I."
      },
      {
        "type": "correct",
        "prompt": "Only then she realized the truth.",
        "answers": [
          "Only then did she realize the truth."
        ],
        "wrong": [],
        "why": "После Only then инверсия с did и начальной формой."
      },
      {
        "type": "order",
        "prompt": "Мы редко согласны по этому вопросу. Используй инверсию.",
        "answers": [
          "Rarely do we agree on this issue."
        ],
        "wrong": [],
        "words": [
          "Rarely",
          "do",
          "we",
          "agree",
          "on",
          "this",
          "issue"
        ],
        "why": "Rarely вынесено вперёд, поэтому do перед we."
      },
      {
        "type": "rewrite",
        "prompt": "I had never felt so relieved. → Начни с Never.",
        "answers": [
          "Never had I felt so relieved."
        ],
        "wrong": [],
        "why": "Had ставится перед I."
      },
      {
        "type": "translate",
        "prompt": "Лишь тогда мы осознали опасность. (начни с Only then)",
        "answers": [
          "Only then did we realize the danger.",
          "Only then did we realise the danger."
        ],
        "wrong": [],
        "why": "В Past Simple инверсия с did."
      }
    ]
  },
  {
    "id": "hedging",
    "level": "C1",
    "category": "Сложная грамматика",
    "title": "Hedging & modal perfect",
    "subtitle": "Осторожные выводы и предположения о прошлом",
    "rule": "Не каждое предположение стоит выдавать за факт. В научной, деловой и обычной речи may/might/could, seems to и it appears that показывают степень уверенности. Для предположений о прошлом используется модальный глагол + have + V3: might have forgotten — возможно, забыл; must have forgotten — должно быть, забыл. Сравни The results prove X и The results may suggest X. Второй вариант ограничивает силу вывода, если доказательств недостаточно. Не усиливай предположение до факта.",
    "table": [
      [
        "may / might + V1",
        "It may be true.",
        "возможно сейчас"
      ],
      [
        "must have + V3",
        "She must have left.",
        "уверенный вывод о прошлом"
      ],
      [
        "might have + V3",
        "He might have forgotten.",
        "возможность в прошлом"
      ],
      [
        "can't have + V3",
        "He can't have seen it.",
        "сильное отрицание предположения"
      ]
    ],
    "note": "Must have left означает уверенный вывод о прошлом, а не прошлую обязанность. Had to leave — пришлось уйти. Can't have left означает уверенный вывод, что человек не мог уйти.",
    "examples": [
      [
        "The results may indicate a trend.",
        "Результаты могут указывать на тенденцию.",
        "May смягчает вывод: результаты допускают такую тенденцию, но не доказывают её."
      ],
      [
        "He must have missed the message.",
        "Должно быть, он пропустил сообщение.",
        "Must have выражает вывод о том, что, вероятно, произошло раньше."
      ]
    ],
    "questions": [
      {
        "prompt": "She may have ___ the message. (miss)",
        "answers": [
          "missed"
        ],
        "wrong": [
          "miss",
          "missing"
        ],
        "why": "May have выражает предположение о прошлом; после have нужна третья форма missed."
      },
      {
        "prompt": "He ___ have left. His coat is gone. (уверенный вывод)",
        "answers": [
          "must"
        ],
        "wrong": [
          "shouldn't",
          "can't"
        ],
        "why": "По отсутствию пальто делаем сильный, но не гарантированно верный вывод: must have left."
      },
      {
        "prompt": "The findings ___ suggest a link. (осторожное утверждение)",
        "answers": [
          "may"
        ],
        "wrong": [
          "mustn't",
          "can't"
        ],
        "why": "May делает вывод осторожным: связь возможна, но не утверждается как факт."
      },
      {
        "wrong": [],
        "type": "rewrite",
        "prompt": "The new policy causes the decline. → Сделай вывод осторожным: начни с The new policy и используй may contribute to вместо causes.",
        "answers": [
          "The new policy may contribute to the decline."
        ],
        "why": "May ограничивает уверенность, а contribute to показывает возможный вклад, не утверждая, что политика — единственная причина снижения."
      },
      {
        "prompt": "It might have ___ a mistake. (be)",
        "answers": [
          "been"
        ],
        "wrong": [],
        "why": "Might have выражает возможность в прошлом. Третья форма be — been."
      },
      {
        "type": "translate",
        "prompt": "Возможно, она забыла о встрече. (используй might have)",
        "answers": [
          "She might have forgotten about the meeting.",
          "She might have forgotten the meeting."
        ],
        "wrong": [],
        "why": "Might have + V3 передаёт возможность в прошлом."
      },
      {
        "type": "correct",
        "prompt": "He must have went home.",
        "answers": [
          "He must have gone home."
        ],
        "wrong": [],
        "why": "После must have нужна третья форма gone."
      },
      {
        "type": "order",
        "prompt": "Результаты могут указывать на тенденцию. (собери из данных слов)",
        "answers": [
          "The results may indicate a trend."
        ],
        "wrong": [],
        "words": [
          "The",
          "results",
          "may",
          "indicate",
          "a",
          "trend"
        ],
        "why": "May обозначает осторожный вывод."
      },
      {
        "type": "rewrite",
        "prompt": "Perhaps he missed the message. → Перепиши с may have.",
        "answers": [
          "He may have missed the message."
        ],
        "wrong": [],
        "why": "May have missed относится к прошлому предположению."
      },
      {
        "type": "translate",
        "prompt": "Ему пришлось уйти рано. (прошлая необходимость)",
        "answers": [
          "He had to leave early."
        ],
        "wrong": [],
        "why": "Had to — обязанность, не предположение."
      }
    ]
  },
  {
    "id": "mandative",
    "level": "C1",
    "category": "Сложная грамматика",
    "title": "Mandative subjunctive",
    "subtitle": "Требования и рекомендации",
    "rule": "После suggest, recommend, insist, demand в значении требования можно использовать that + обычную форму глагола для всех лиц: I suggest that he go. В британском английском также обычен should: I suggest that he should go. Эта модель называется mandative subjunctive: форма не меняется даже с he/she/it, а отрицание строится через not + V1: They requested that he not leave.",
    "note": "He go здесь не ошибка: это особая форма для предложения или требования. Но insist может означать утверждение факта: She insisted that she was right — она настаивала, что права.",
    "table": [
      [
        "рекомендация",
        "I suggest that he go.",
        "предлагаю, чтобы он пошёл"
      ],
      [
        "необходимость",
        "It is vital that she be informed.",
        "важно сообщить ей"
      ],
      [
        "вариант",
        "that he should go",
        "форма с should"
      ]
    ],
    "examples": [
      [
        "They demanded that he resign.",
        "Они потребовали, чтобы он ушёл в отставку.",
        "Resign без -s после требования."
      ],
      [
        "It is essential that everyone be present.",
        "Важно, чтобы все присутствовали.",
        "Be не меняется по лицам."
      ]
    ],
    "questions": [
      {
        "prompt": "I suggest that he ___. (leave, subjunctive)",
        "answers": [
          "leave"
        ],
        "wrong": [
          "leaves",
          "left"
        ],
        "why": "После рекомендации в модели that + V1 используется leave без -s, даже с he/she/it."
      },
      {
        "prompt": "It is vital that she ___ informed. (subjunctive)",
        "answers": [
          "be"
        ],
        "wrong": [
          "is",
          "was"
        ],
        "why": "В mandative subjunctive глагол be сохраняет начальную форму независимо от подлежащего."
      },
      {
        "prompt": "They demanded that he ___. (resign, subjunctive)",
        "answers": [
          "resign"
        ],
        "wrong": [
          "resigns",
          "resigned"
        ],
        "why": "Demand выражает требование. После that в этой модели нужен resign без окончания -s."
      },
      {
        "wrong": [
          "be",
          "were"
        ],
        "prompt": "She insisted that she ___ innocent. (be, Past Simple; она утверждала факт, а не требовала)",
        "answers": [
          "was"
        ],
        "why": "Insist здесь означает «настаивать, что это правда». Это утверждение о факте, а не требование, поэтому используется обычная прошедшая форма was, не mandative subjunctive."
      },
      {
        "prompt": "It is important that he ___ late. (отрицательный subjunctive)",
        "answers": [
          "not be"
        ],
        "wrong": [
          "doesn't be",
          "isn't"
        ],
        "why": "В отрицательной форме mandative subjunctive not стоит перед начальной формой be, без do/does."
      },
      {
        "type": "translate",
        "prompt": "Я предлагаю, чтобы он ушёл. (suggest that, subjunctive)",
        "answers": [
          "I suggest that he leave.",
          "I suggest he leave."
        ],
        "wrong": [],
        "why": "Suggest выражает предложение: that he leave — форма без -s, несмотря на he."
      },
      {
        "type": "correct",
        "prompt": "They demanded that he resigns. (subjunctive)",
        "answers": [
          "They demanded that he resign."
        ],
        "wrong": [],
        "why": "Demanded выражает требование. В придаточной части he resign остаётся в начальной форме."
      },
      {
        "type": "order",
        "prompt": "Важно, чтобы все присутствовали. (mandative subjunctive, present)",
        "answers": [
          "It is essential that everyone be present."
        ],
        "wrong": [],
        "words": [
          "It",
          "is",
          "essential",
          "that",
          "everyone",
          "be",
          "present"
        ],
        "why": "После it is essential that ... в этой модели everyone сочетается с be, а не is."
      },
      {
        "type": "rewrite",
        "prompt": "She should wait. I recommend it. → Начни с I recommend that, используй subjunctive.",
        "answers": [
          "I recommend that she wait."
        ],
        "wrong": [],
        "why": "Recommend вводит рекомендацию; she wait — начальная форма wait без -s."
      },
      {
        "type": "translate",
        "prompt": "Важно, чтобы он был здесь. (essential, subjunctive)",
        "answers": [
          "It is essential that he be here.",
          "It's essential that he be here."
        ],
        "wrong": [],
        "why": "Be здесь не описывает факт, а выражает необходимое состояние после it is essential that."
      }
    ]
  },
  {
    "id": "conditional-inversion",
    "level": "C1",
    "category": "Сложная грамматика",
    "title": "Conditional inversion",
    "subtitle": "Условия без if",
    "rule": "В формальном стиле некоторые if-условия можно выразить инверсией: If I had known → Had I known; If I were you → Were I you; If you should need help → Should you need help. Это сокращает ввод условия и звучит официальнее. Сохраняй время и форму результата при преобразовании. Had I known соответствует If I had known; Were he to resign соответствует If he were to resign.",
    "note": "Не применяй инверсию к любому if. If it rains нельзя превращать в Rains it. Используй конструкции с had, were или should. В отрицании not обычно после подлежащего: Had I not known.",
    "table": [
      [
        "прошлое",
        "Had I known, ...",
        "если бы я знал"
      ],
      [
        "гипотеза",
        "Were I you, ...",
        "на твоём месте"
      ],
      [
        "возможность",
        "Should you need help, ...",
        "если понадобится помощь"
      ]
    ],
    "examples": [
      [
        "Had we known, we would have stayed.",
        "Если бы мы знали, мы бы остались.",
        "Had перед we заменяет if."
      ],
      [
        "Should you have questions, contact us.",
        "Если возникнут вопросы, свяжитесь с нами.",
        "Формальное условие с should."
      ]
    ],
    "questions": [
      {
        "prompt": "___ I known, I would have helped.",
        "answers": [
          "Had"
        ],
        "wrong": [
          "Have",
          "Did"
        ],
        "why": "If I had known преобразуется в Had I known: убираем if и переносим had перед I. Known остаётся третьей формой."
      },
      {
        "prompt": "___ I you, I would wait.",
        "answers": [
          "Were"
        ],
        "wrong": [
          "Was",
          "Am"
        ],
        "why": "Were в начале условия."
      },
      {
        "prompt": "___ you need help, call me.",
        "answers": [
          "Should"
        ],
        "wrong": [
          "Would",
          "Do"
        ],
        "why": "Should you need help — формальный условный оборот, эквивалентный If you should need help."
      },
      {
        "prompt": "Had he ___ earlier, we would have met. (leave)",
        "answers": [
          "left"
        ],
        "wrong": [
          "leave",
          "leaving"
        ],
        "why": "Had + V3."
      },
      {
        "prompt": "Were she ___ agree, we could proceed.",
        "answers": [
          "to"
        ],
        "wrong": [
          "for",
          "at"
        ],
        "why": "Were + подлежащее + to."
      },
      {
        "type": "translate",
        "prompt": "Если бы я знал, я бы помог. (начни с Had)",
        "answers": [
          "Had I known, I would have helped.",
          "Had I known, I'd have helped."
        ],
        "wrong": [],
        "why": "Had I known заменяет if I had known."
      },
      {
        "wrong": [],
        "type": "rewrite",
        "prompt": "If the negotiations were to fail, we would have to reconsider our approach. → Убери if, начни с Were.",
        "answers": [
          "Were the negotiations to fail, we would have to reconsider our approach.",
          "Were the negotiations to fail we would have to reconsider our approach."
        ],
        "why": "В формальном гипотетическом условии were переносится перед подлежащим the negotiations; to fail и результат с would сохраняются."
      },
      {
        "type": "order",
        "prompt": "На твоём месте я бы подождал. Используй условную инверсию.",
        "answers": [
          "Were I you, I would wait."
        ],
        "wrong": [],
        "words": [
          "Were",
          "I",
          "you",
          "I",
          "would",
          "wait"
        ],
        "why": "Were I you — условие без if."
      },
      {
        "type": "rewrite",
        "prompt": "If you should need help, call us. → Убери if, начни с Should.",
        "answers": [
          "Should you need help, call us."
        ],
        "wrong": [],
        "why": "Should перед you."
      },
      {
        "type": "translate",
        "prompt": "Если бы он был здесь, мы могли бы начать. (начни с Were)",
        "answers": [
          "Were he here, we could start.",
          "Were he here, we could begin."
        ],
        "wrong": [],
        "why": "Were he here заменяет if he were here."
      }
    ]
  },
  {
    "id": "ellipsis",
    "level": "C1",
    "category": "Предложения",
    "title": "Ellipsis and substitution",
    "subtitle": "Как не повторять слова",
    "rule": "В английском часто опускают то, что уже понятно: I can swim and she can too. Во второй части swim опущено после can, потому что действие уже известно. Do so заменяет действие, one/ones — повторяемое исчисляемое существительное. Это делает речь естественнее. Сравни She likes tea and I do too — do заменяет like tea. В She can swim and I can too остаётся модальный глагол can, а swim опускается.",
    "note": "Выбирай заместитель по структуре. One/ones заменяет предмет, не вещество в общем смысле; so может заменять содержание мысли: I think so. Не оставляй пропуск, если смысл неясен. После отрицания «тоже не» обычно either, а не too: I can't swim either.",
    "table": [
      [
        "помощник",
        "I can, and she can too.",
        "опущен глагол"
      ],
      [
        "действие",
        "He promised to call and did so.",
        "сделал это"
      ],
      [
        "предмет",
        "I'll take the red one.",
        "красный предмет"
      ]
    ],
    "examples": [
      [
        "I don't like this shirt. I prefer the blue one.",
        "Мне не нравится эта рубашка. Предпочитаю синюю.",
        "One заменяет shirt."
      ],
      [
        "She said she would help, and she did.",
        "Она сказала, что поможет, и помогла.",
        "Did заменяет helped."
      ]
    ],
    "questions": [
      {
        "prompt": "I prefer the red ___. (одна рубашка)",
        "answers": [
          "one"
        ],
        "wrong": [
          "ones",
          "it"
        ],
        "why": "One заменяет уже названное исчисляемое существительное в единственном числе, чтобы не повторять его."
      },
      {
        "prompt": "I like the blue ___. (несколько туфель)",
        "answers": [
          "ones"
        ],
        "wrong": [
          "one",
          "it"
        ],
        "why": "Ones заменяет ранее названное существительное во множественном числе."
      },
      {
        "prompt": "He promised to help and did ___. (это)",
        "answers": [
          "so"
        ],
        "wrong": [
          "such",
          "one"
        ],
        "why": "Do so заменяет уже известное действие; do показывает нужное время или форму."
      },
      {
        "prompt": "She can swim and I can ___. (тоже)",
        "answers": [
          "too"
        ],
        "wrong": [
          "either",
          "neither"
        ],
        "why": "Too означает «тоже» в утвердительной части; само действие можно не повторять после помощника."
      },
      {
        "prompt": "Will it rain? I think ___. (думаю, да)",
        "answers": [
          "so"
        ],
        "wrong": [
          "one",
          "it"
        ],
        "why": "So после think заменяет содержание предыдущего утверждения, а не отдельный предмет."
      },
      {
        "type": "translate",
        "prompt": "Я предпочитаю красную. (одна рубашка, one)",
        "answers": [
          "I prefer the red one."
        ],
        "wrong": [],
        "why": "One заменяет shirt: the red one означает красную рубашку."
      },
      {
        "wrong": [],
        "type": "correct",
        "prompt": "She hasn't read the report, and I haven't too. (сохрани отрицание и повтор помощника have)",
        "answers": [
          "She hasn't read the report, and I haven't either.",
          "She hasn't read the report and I haven't either.",
          "She has not read the report, and I have not either.",
          "She has not read the report and I have not either."
        ],
        "why": "В отрицательной параллельной части используется either, не too. Haven't сохраняет вспомогательный глагол Present Perfect, read the report опускается."
      },
      {
        "type": "order",
        "prompt": "Она умеет плавать, и я тоже.",
        "answers": [
          "She can swim and I can too.",
          "She can swim, and I can too."
        ],
        "wrong": [],
        "words": [
          "She",
          "can",
          "swim",
          "and",
          "I",
          "can",
          "too"
        ],
        "why": "Во второй части can остаётся, а swim опускается, поскольку действие уже понятно."
      },
      {
        "type": "rewrite",
        "prompt": "He promised to call, and he called. → Замени второе called на did so.",
        "answers": [
          "He promised to call, and he did so."
        ],
        "wrong": [],
        "why": "Did so заменяет действие call в прошедшем времени: он действительно позвонил."
      },
      {
        "type": "translate",
        "prompt": "Думаю, да. (think)",
        "answers": [
          "I think so."
        ],
        "wrong": [],
        "why": "So заменяет содержание мысли или ответа: I think so — думаю, что это так."
      }
    ]
  },
  {
    "id": "emphatic-do",
    "level": "C1",
    "category": "Глаголы",
    "title": "Emphatic do",
    "subtitle": "Как подчеркнуть, что это правда",
    "rule": "Do, does и did можно добавить в утвердительное предложение для акцента: I do understand — я действительно понимаю. She does care — ей действительно не всё равно. Did подчёркивает факт прошлого: I did call you. Эта конструкция уместна, когда опровергаешь сомнение или усиливаешь утверждение: You didn't call! — I did call. В нейтральном сообщении дополнительное do не обязательно.",
    "note": "После emphatic do/does/did основной глагол в начальной форме. С be и обычными модальными глаголами акцент обычно передаётся ударением: I AM ready, а не I do am ready.",
    "table": [
      [
        "настоящее",
        "I do agree.",
        "я действительно согласен"
      ],
      [
        "третье лицо",
        "She does care.",
        "ей действительно не всё равно"
      ],
      [
        "прошлое",
        "I did call.",
        "я ведь звонил"
      ]
    ],
    "examples": [
      [
        "I do appreciate your help.",
        "Я действительно ценю твою помощь.",
        "Do усиливает утверждение."
      ],
      [
        "He did try his best.",
        "Он действительно старался изо всех сил.",
        "Did подчёркивает прошлое."
      ]
    ],
    "questions": [
      {
        "prompt": "I ___ understand. (эмфаза, настоящее)",
        "answers": [
          "do"
        ],
        "wrong": [
          "does",
          "did"
        ],
        "why": "Do добавляет смысловое ударение к утверждению I understand: я действительно понимаю."
      },
      {
        "prompt": "She ___ care. (эмфаза, настоящее)",
        "answers": [
          "does"
        ],
        "wrong": [
          "do",
          "did"
        ],
        "why": "В Present Simple с she усилительная форма — does; основной глагол остаётся без -s."
      },
      {
        "prompt": "I ___ call you yesterday. (эмфаза)",
        "answers": [
          "did"
        ],
        "wrong": [
          "do",
          "does"
        ],
        "why": "Yesterday задаёт прошлое, поэтому для усиления нужен did, а не do/does."
      },
      {
        "prompt": "He does ___. (agree)",
        "answers": [
          "agree"
        ],
        "wrong": [
          "agrees",
          "agreed"
        ],
        "why": "Does уже показывает лицо и число; agree после него используется без -s."
      },
      {
        "wrong": [],
        "type": "rewrite",
        "prompt": "You claim they ignored the warning, but they tried to respond. → Перепиши только часть they tried to respond, добавив усилительное did.",
        "answers": [
          "They did try to respond."
        ],
        "why": "Did подчёркивает, что попытка действительно была, вопреки заявлению собеседника. После did употребляется try, а не tried."
      },
      {
        "type": "translate",
        "prompt": "Я действительно понимаю. (emphatic do)",
        "answers": [
          "I do understand."
        ],
        "wrong": [],
        "why": "Do усиливает утверждение I understand: говорящий действительно понимает, возможно, вопреки сомнениям."
      },
      {
        "type": "correct",
        "prompt": "She does cares.",
        "answers": [
          "She does care."
        ],
        "wrong": [],
        "why": "Does подчёркивает, что ей действительно не всё равно; care остаётся без -s."
      },
      {
        "type": "order",
        "prompt": "Он действительно звонил мне вчера. (emphatic did, call)",
        "answers": [
          "He did call me yesterday.",
          "Yesterday he did call me."
        ],
        "wrong": [],
        "words": [
          "He",
          "did",
          "call",
          "me",
          "yesterday"
        ],
        "why": "Did подчёркивает, что звонок в прошлом действительно состоялся; call остаётся начальной формой."
      },
      {
        "type": "rewrite",
        "prompt": "I told you. → Добавь эмфатическое did.",
        "answers": [
          "I did tell you."
        ],
        "wrong": [],
        "why": "Did усиливает факт прошлого; tell употребляется в начальной форме, не told."
      },
      {
        "type": "translate",
        "prompt": "Она действительно согласна. (emphatic do, agree)",
        "answers": [
          "She does agree."
        ],
        "wrong": [],
        "why": "Does усиливает согласие и показывает третье лицо; agree без окончания -s."
      }
    ]
  },
  {
    "id": "nominalisation",
    "level": "C1",
    "category": "Существительные",
    "title": "Nominalisation",
    "subtitle": "Как превратить действие в понятие",
    "rule": "В формальной речи действие иногда выражают существительным: The company decided → the company's decision. Это помогает связывать идеи и строить компактные сообщения: the increase in prices — рост цен. Но не нужно превращать каждый глагол в существительное. При переходе к существительному проверь артикль, предлог и того, кто выполнял действие: They rejected the proposal → their rejection of the proposal. Не теряй важную информацию об исполнителе.",
    "note": "У существительного меняется окружение: decide to leave → decision to leave; approve the plan → approval of the plan. Избегай тяжёлых цепочек существительных, если простой глагол яснее.",
    "table": [
      [
        "decide",
        "decision",
        "решение"
      ],
      [
        "approve",
        "approval",
        "одобрение"
      ],
      [
        "expand",
        "expansion",
        "расширение"
      ]
    ],
    "examples": [
      [
        "The decision to postpone the meeting was unexpected.",
        "Решение отложить встречу было неожиданным.",
        "Decision заменяет действие decided."
      ],
      [
        "The expansion of the network took years.",
        "Расширение сети заняло годы.",
        "Expansion of выражает процесс как понятие."
      ]
    ],
    "questions": [
      {
        "prompt": "The ___ to leave was difficult. (decide)",
        "answers": [
          "decision"
        ],
        "wrong": [
          "decide",
          "deciding"
        ],
        "why": "Decision — существительное."
      },
      {
        "prompt": "The ___ of the plan was delayed. (approve)",
        "answers": [
          "approval"
        ],
        "wrong": [
          "approve",
          "approved"
        ],
        "why": "Approval of."
      },
      {
        "prompt": "The ___ of the network took years. (expand)",
        "answers": [
          "expansion"
        ],
        "wrong": [
          "expand",
          "expanded"
        ],
        "why": "Expansion — расширение."
      },
      {
        "prompt": "Her ___ of the problem was clear. (explain)",
        "answers": [
          "explanation"
        ],
        "wrong": [
          "explain",
          "explained"
        ],
        "why": "Explanation — объяснение."
      },
      {
        "prompt": "The ___ in prices was unexpected. (increase, существительное)",
        "answers": [
          "increase"
        ],
        "wrong": [
          "increasing",
          "increased"
        ],
        "why": "Increase употребляется как существительное."
      },
      {
        "type": "translate",
        "prompt": "Решение уйти было трудным. (decision)",
        "answers": [
          "The decision to leave was difficult.",
          "The decision to leave was hard."
        ],
        "wrong": [],
        "why": "Decision to + V1."
      },
      {
        "wrong": [],
        "type": "rewrite",
        "prompt": "The committee rejected the proposal, which surprised us. → Начни с The committee's rejection, сохрани смысл второй части.",
        "answers": [
          "The committee's rejection of the proposal surprised us."
        ],
        "why": "Глагол rejected становится существительным rejection. Исполнитель выражается притяжательной формой committee's, объект — через of the proposal, а реакция остаётся в surprised us."
      },
      {
        "type": "order",
        "prompt": "Расширение сети заняло годы. (используй существительное expansion)",
        "answers": [
          "The expansion of the network took years."
        ],
        "wrong": [],
        "words": [
          "The",
          "expansion",
          "of",
          "the",
          "network",
          "took",
          "years"
        ],
        "why": "Expansion обозначает процесс."
      },
      {
        "type": "rewrite",
        "prompt": "They decided to leave. → Назови это решение словосочетанием, начни с their.",
        "answers": [
          "their decision to leave"
        ],
        "wrong": [],
        "why": "Decision to leave."
      },
      {
        "type": "translate",
        "prompt": "Рост цен (словосочетание, increase).",
        "answers": [
          "the increase in prices",
          "an increase in prices",
          "increase in prices"
        ],
        "wrong": [],
        "why": "Increase in указывает, что выросло."
      }
    ]
  },
  {
    "id": "advanced-articles",
    "level": "C1",
    "category": "Артикли",
    "title": "Articles: general vs specific",
    "subtitle": "Общее понятие или конкретный случай",
    "rule": "Life is short — жизнь вообще; the life of a doctor — конкретизированная жизнь. Work, education, society и другие абстрактные понятия часто употребляются без артикля в общем смысле, но получают the, когда контекст выделяет конкретный случай. Само наличие уточнения не всегда автоматически требует the: a book about history всё ещё может быть любой книгой об истории. Важно, может ли слушатель определить конкретный объект.",
    "note": "Некоторые учреждения имеют устойчивые формы: go to school — учиться, go to the school — идти в здание школы. Выбор зависит от смысла и регионального варианта; например, in hospital характерно для британского английского.",
    "table": [
      [
        "общее",
        "Education matters.",
        "образование вообще"
      ],
      [
        "конкретное",
        "the education she received",
        "полученное ею образование"
      ],
      [
        "функция / здание",
        "go to school / go to the school",
        "учиться / идти в школу как место"
      ]
    ],
    "examples": [
      [
        "Knowledge is important.",
        "Знания важны.",
        "Общее понятие без артикля."
      ],
      [
        "The knowledge he gained helped him.",
        "Полученные им знания помогли ему.",
        "He gained уточняет, какие именно знания имеются в виду. The показывает, что говорящий имеет в виду определённый набор знаний."
      ]
    ],
    "questions": [
      {
        "prompt": "___ knowledge is valuable in general.",
        "answers": [
          "—"
        ],
        "wrong": [
          "A",
          "The"
        ],
        "why": "Knowledge обозначает знания вообще, поэтому в этом контексте артикль не нужен."
      },
      {
        "prompt": "___ knowledge she gained was valuable.",
        "answers": [
          "The"
        ],
        "wrong": [
          "A",
          "An"
        ],
        "why": "The выделяет конкретные знания, о которых говорится в уточнении."
      },
      {
        "prompt": "Children go to ___ school to learn. (устойчивое выражение «ходить в школу» как ученик)",
        "answers": [
          "—"
        ],
        "wrong": [
          "an",
          "the"
        ],
        "why": "Go to school без артикля означает посещать школу для учёбы, а не просто идти к зданию."
      },
      {
        "prompt": "She went to ___ school to meet her son's teacher. (конкретная, известная школа)",
        "answers": [
          "the"
        ],
        "wrong": [
          "—",
          "an"
        ],
        "why": "The school обозначает конкретное место или здание, которое можно определить из контекста."
      },
      {
        "wrong": [
          "the",
          "a"
        ],
        "prompt": "He was sent to ___ prison after the trial. (как заключённый, стандартное употребление)",
        "answers": [
          "—"
        ],
        "why": "To prison без артикля обозначает попадание в учреждение в качестве заключённого. The prison выделяло бы конкретную тюрьму как место."
      },
      {
        "type": "translate",
        "prompt": "Образование важно. (в общем смысле)",
        "answers": [
          "Education is important.",
          "Education matters."
        ],
        "wrong": [],
        "why": "Education означает образование как общее явление, а не определённую программу или опыт."
      },
      {
        "type": "correct",
        "prompt": "The knowledge is important in general. (знания вообще)",
        "answers": [
          "Knowledge is important in general.",
          "Knowledge is important."
        ],
        "wrong": [],
        "why": "Knowledge относится к знаниям в целом, поэтому добавлять the не нужно."
      },
      {
        "type": "order",
        "prompt": "Жизнь врача может быть напряжённой.",
        "answers": [
          "The life of a doctor can be stressful."
        ],
        "wrong": [],
        "words": [
          "The",
          "life",
          "of",
          "a",
          "doctor",
          "can",
          "be",
          "stressful"
        ],
        "why": "The life of a doctor — выделенный тип жизни; a doctor означает представителя профессии."
      },
      {
        "type": "rewrite",
        "prompt": "Education matters. → Уточни, что речь об образовании, которое она получила, используя the education she received.",
        "answers": [
          "The education she received matters."
        ],
        "wrong": [],
        "why": "The education she received обозначает именно полученное ею образование, а не образование вообще."
      },
      {
        "type": "translate",
        "prompt": "Жизнь коротка. (в общем смысле)",
        "answers": [
          "Life is short."
        ],
        "wrong": [],
        "why": "Life здесь означает жизнь как общее понятие, а не чью-то конкретную жизнь."
      }
    ]
  },
  {
    "id": "discourse-markers",
    "level": "C1",
    "category": "Предложения",
    "title": "Discourse markers",
    "subtitle": "Логические связи в тексте",
    "rule": "However вводит контраст, therefore — следствие, moreover — добавление, nevertheless — неожиданный контраст, otherwise — альтернативное последствие. Они помогают читателю понять логику между высказываниями. However и nevertheless часто допускают разные оттенки и позиции. Therefore обозначает вывод или следствие, а otherwise — результат при невыполнении условия: Leave now; otherwise, you'll be late.",
    "note": "However не соединяет два самостоятельных предложения одной запятой в формальном письме. Поставь точку или точку с запятой: It was late; however, we stayed.",
    "table": [
      [
        "контраст",
        "however / nevertheless",
        "однако / тем не менее"
      ],
      [
        "следствие",
        "therefore",
        "поэтому"
      ],
      [
        "добавление",
        "moreover",
        "кроме того"
      ]
    ],
    "examples": [
      [
        "The task was difficult. Nevertheless, we finished it.",
        "Задача была трудной. Тем не менее мы её закончили.",
        "Nevertheless подчёркивает неожиданный результат."
      ],
      [
        "He was ill; therefore, he stayed home.",
        "Он был болен, поэтому остался дома.",
        "Therefore показывает следствие."
      ]
    ],
    "questions": [
      {
        "prompt": "The task was hard. ___, we finished it. (тем не менее)",
        "answers": [
          "Nevertheless"
        ],
        "wrong": [
          "Therefore",
          "Moreover"
        ],
        "why": "Nevertheless показывает, что произошло нечто вопреки ожидаемому результату."
      },
      {
        "prompt": "He was ill; ___, he stayed home. (поэтому)",
        "answers": [
          "therefore"
        ],
        "wrong": [
          "however",
          "moreover"
        ],
        "why": "Therefore вводит следствие или вывод из предыдущей информации."
      },
      {
        "prompt": "It is cheap. ___, it is reliable. (кроме того)",
        "answers": [
          "Moreover"
        ],
        "wrong": [
          "However",
          "Otherwise"
        ],
        "why": "Moreover добавляет ещё один аргумент или факт в поддержку предыдущего."
      },
      {
        "prompt": "Hurry up; ___, we'll be late. (иначе)",
        "answers": [
          "otherwise"
        ],
        "wrong": [
          "moreover",
          "therefore"
        ],
        "why": "Otherwise означает «иначе»: показывает, что произойдёт при невыполнении условия."
      },
      {
        "wrong": [],
        "type": "correct",
        "prompt": "The sample was small, therefore the results should be interpreted with caution. → Исправь пунктуацию, сохрани therefore.",
        "answers": [
          "The sample was small; therefore, the results should be interpreted with caution.",
          "The sample was small. Therefore, the results should be interpreted with caution."
        ],
        "why": "Обе части самостоятельны, therefore не является сочинительным союзом. Точка или точка с запятой разделяет их; в этой позиции после therefore ставим запятую."
      },
      {
        "type": "translate",
        "prompt": "Он был болен; поэтому он остался дома. (therefore)",
        "answers": [
          "He was ill; therefore, he stayed home.",
          "He was ill. Therefore, he stayed home.",
          "He was ill; therefore, he stayed at home.",
          "He was ill. Therefore, he stayed at home.",
          "He was sick; therefore, he stayed home.",
          "He was sick; therefore, he stayed at home.",
          "He was sick. Therefore, he stayed home.",
          "He was sick. Therefore, he stayed at home."
        ],
        "wrong": [],
        "why": "Therefore связывает болезнь с её следствием — он остался дома. Точка с запятой разделяет самостоятельные части."
      },
      {
        "type": "correct",
        "prompt": "It was late, however, we stayed. → Исправь пунктуацию.",
        "answers": [
          "It was late; however, we stayed.",
          "It was late. However, we stayed."
        ],
        "wrong": [],
        "why": "Обе части могут быть самостоятельными предложениями. However не заменяет союз and/but, поэтому нужна точка или точка с запятой, а после however здесь ставится запятая."
      },
      {
        "type": "order",
        "prompt": "Тем не менее мы закончили задание.",
        "answers": [
          "Nevertheless, we finished the task.",
          "We nevertheless finished the task.",
          "We finished the task nevertheless."
        ],
        "wrong": [],
        "words": [
          "Nevertheless",
          "we",
          "finished",
          "the",
          "task"
        ],
        "why": "Nevertheless подчёркивает, что задание закончили вопреки трудностям."
      },
      {
        "type": "rewrite",
        "prompt": "Hurry up, or we'll be late. → Используй otherwise.",
        "answers": [
          "Hurry up; otherwise, we'll be late.",
          "Hurry up. Otherwise, we'll be late.",
          "Hurry up; otherwise, we will be late.",
          "Hurry up. Otherwise, we will be late."
        ],
        "wrong": [],
        "why": "Otherwise показывает последствие, если не поторопиться. Точка с запятой разделяет две самостоятельные части."
      },
      {
        "type": "translate",
        "prompt": "Задача была трудной. Тем не менее мы её закончили. (nevertheless)",
        "answers": [
          "The task was difficult. Nevertheless, we finished it.",
          "The task was hard. Nevertheless, we finished it.",
          "The task was difficult; nevertheless, we finished it.",
          "The task was hard; nevertheless, we finished it."
        ],
        "wrong": [],
        "why": "Nevertheless противопоставляет реальный результат ожиданию: задача была трудной, но её всё равно закончили."
      }
    ]
  },
  {
    "id": "agreement",
    "level": "C1",
    "category": "Предложения",
    "title": "Advanced subject–verb agreement",
    "subtitle": "Согласование в сложных конструкциях",
    "rule": "Глагол согласуется с главным словом подлежащего, а не с ближайшим существительным: The quality of the products is high. A number of people are — несколько людей; the number of people is — число людей. Некоторые собирательные существительные допускают варианты. Согласование зависит от грамматической структуры и иногда смысла: Ten years is a long time — период как единое целое. В The list of names is long число names не определяет форму is.",
    "note": "В британском английском team is и team are могут различаться по смыслу: группа как целое или её участники. В американском английском чаще единственное. Не делай из регионального варианта универсальную ошибку. Each of + множественное существительное обычно требует единственного глагола в формальном стандартном английском.",
    "table": [
      [
        "главное слово",
        "The list of names is long.",
        "list → is"
      ],
      [
        "a number of",
        "A number of people are waiting.",
        "несколько людей"
      ],
      [
        "the number of",
        "The number of people is rising.",
        "число людей"
      ]
    ],
    "examples": [
      [
        "The quality of these products is high.",
        "Качество этих товаров высокое.",
        "Главное слово quality."
      ],
      [
        "A number of students are absent.",
        "Несколько студентов отсутствуют.",
        "A number of + множественное."
      ]
    ],
    "questions": [
      {
        "prompt": "The quality of these products ___ high.",
        "answers": [
          "is"
        ],
        "wrong": [
          "are",
          "be"
        ],
        "why": "Главное слово подлежащего — quality в единственном числе, а не products. Поэтому is."
      },
      {
        "prompt": "A number of students ___ absent.",
        "answers": [
          "are"
        ],
        "wrong": [
          "is",
          "be"
        ],
        "why": "A number of означает «несколько» и согласуется с множественным существительным: are."
      },
      {
        "prompt": "The number of students ___ rising.",
        "answers": [
          "is"
        ],
        "wrong": [
          "are",
          "be"
        ],
        "why": "The number of означает «число». Главное слово number единственного числа, поэтому is."
      },
      {
        "wrong": [
          "was",
          "are"
        ],
        "prompt": "Neither the manager nor the employees ___ available yesterday. (be, Past Simple, согласование с ближайшим подлежащим)",
        "answers": [
          "were"
        ],
        "why": "В конструкции neither ... nor при разных числах часто согласуют глагол с ближайшим подлежащим. Employees во множественном числе и yesterday задаёт прошлое: were."
      },
      {
        "prompt": "Each of the answers ___ correct. (формальный стандарт)",
        "answers": [
          "is"
        ],
        "wrong": [
          "are",
          "be"
        ],
        "why": "Each подчёркивает каждого по отдельности; в стандартной формальной речи требуется is."
      },
      {
        "type": "translate",
        "prompt": "Число студентов растёт. (the number of)",
        "answers": [
          "The number of students is rising.",
          "The number of students is increasing.",
          "The number of students is growing."
        ],
        "wrong": [],
        "why": "The number означает одно числовое значение, поэтому is rising, даже если students во множественном числе."
      },
      {
        "type": "correct",
        "prompt": "The list of names are long.",
        "answers": [
          "The list of names is long."
        ],
        "wrong": [],
        "why": "Главное слово list стоит в единственном числе, поэтому is, а не are."
      },
      {
        "type": "order",
        "prompt": "Несколько людей ждут. (начни с A number of people)",
        "answers": [
          "A number of people are waiting."
        ],
        "wrong": [],
        "words": [
          "A",
          "number",
          "of",
          "people",
          "are",
          "waiting"
        ],
        "why": "A number of people означает несколько людей, поэтому are waiting."
      },
      {
        "type": "rewrite",
        "prompt": "Several students are absent. → Начни с A number of students.",
        "answers": [
          "A number of students are absent."
        ],
        "wrong": [],
        "why": "A number of students означает нескольких студентов, поэтому are absent."
      },
      {
        "type": "translate",
        "prompt": "Каждый из ответов правильный. (each of)",
        "answers": [
          "Each of the answers is correct."
        ],
        "wrong": [],
        "why": "Each of the answers относится к каждому ответу отдельно; is — стандартное согласование."
      }
    ]
  },
  {
    "id": "cleft",
    "level": "C2",
    "category": "Предложения",
    "title": "Cleft sentences",
    "subtitle": "Как выделить главное в предложении",
    "rule": "Когда важно подчеркнуть конкретную часть сообщения, можно разделить предложение на две части. Jane called me → It was Jane who called me. Акцент падает на Jane: именно она звонила. What I need is time выделяет то, что необходимо. Такая структура особенно полезна для противопоставления или уточнения. Обычное Jane called me сообщает факт; It was Jane who called me выделяет, кто именно звонил. What I need is time выделяет нужный предмет или понятие после is.",
    "table": [
      [
        "It-cleft",
        "It was Jane who called.",
        "Именно Джейн позвонила."
      ],
      [
        "What-cleft",
        "What I need is time.",
        "Что мне нужно — так это время."
      ],
      [
        "All-cleft",
        "All I want is peace.",
        "Всё, чего я хочу, — покой."
      ]
    ],
    "note": "Не добавляй эту конструкцию без причины: она меняет акцент. It was yesterday that... выделяет время, It was Jane who/that... — человека. Is/was выбирается по смыслу и времени.",
    "examples": [
      [
        "It was the delay that caused the problem.",
        "Именно задержка вызвала проблему.",
        "Выделяем причину проблемы: именно задержка, а не что-то другое."
      ],
      [
        "What surprised me was his honesty.",
        "Меня удивила именно его честность.",
        "What-clause задаёт тему, а his honesty выделяет то, что удивило."
      ]
    ],
    "questions": [
      {
        "prompt": "It was Jane ___ called me.",
        "answers": [
          "who",
          "that"
        ],
        "wrong": [
          "which",
          "whose"
        ],
        "why": "Конструкция It was Jane ... выделяет человека. Who и that здесь допустимы."
      },
      {
        "prompt": "___ I need is more time.",
        "answers": [
          "What"
        ],
        "wrong": [
          "That",
          "Which"
        ],
        "why": "What I need задаёт тему, is more time выделяет нужное: именно больше времени."
      },
      {
        "prompt": "It was yesterday ___ I heard the news. (it-cleft)",
        "answers": [
          "that"
        ],
        "wrong": [
          "who",
          "whose"
        ],
        "why": "It was yesterday ... выделяет момент времени через that."
      },
      {
        "prompt": "I need a little peace, not advice. → Выдели a little peace с помощью What, сохрани противопоставление.",
        "answers": [
          "What I need is a little peace, not advice.",
          "What I need is a little peace not advice."
        ],
        "wrong": [],
        "why": "What I need задаёт тему, а после is стоит то, что говорящий выделяет.",
        "type": "rewrite"
      },
      {
        "prompt": "What surprised me ___ his reaction. (в прошлом)",
        "answers": [
          "was"
        ],
        "wrong": [],
        "why": "Прошлое событие задано в surprised и условии, поэтому was."
      },
      {
        "type": "translate",
        "prompt": "Именно Джейн позвонила мне. (начни с It was)",
        "answers": [
          "It was Jane who called me.",
          "It was Jane that called me."
        ],
        "wrong": [],
        "why": "It-cleft выделяет Jane."
      },
      {
        "wrong": [],
        "type": "rewrite",
        "prompt": "I object to the lack of transparency, not to the cost. → Начни с What I object to, сохрани противопоставление.",
        "answers": [
          "What I object to is the lack of transparency, not the cost.",
          "What I object to is the lack of transparency, not to the cost."
        ],
        "why": "What I object to задаёт тему, а после is стоит выделяемая причина возражения. Предлог to остаётся внутри what-части; противопоставление сохраняется."
      },
      {
        "type": "order",
        "prompt": "Вот что мне нужно — больше времени. Используй What-cleft.",
        "answers": [
          "What I need is more time."
        ],
        "wrong": [],
        "words": [
          "What",
          "I",
          "need",
          "is",
          "more",
          "time"
        ],
        "why": "What I need выделяет тему, more time — главное."
      },
      {
        "type": "rewrite",
        "prompt": "The delay caused the problem. → Выдели the delay, начни с It was.",
        "answers": [
          "It was the delay that caused the problem."
        ],
        "wrong": [],
        "why": "It-cleft подчёркивает причину."
      },
      {
        "type": "translate",
        "prompt": "Всё, чего я хочу, — немного покоя. (начни с All)",
        "answers": [
          "All I want is a little peace.",
          "All I want is some peace."
        ],
        "wrong": [],
        "why": "All-cleft выделяет единственное желание."
      }
    ]
  },
  {
    "id": "concession",
    "level": "C2",
    "category": "Сложная грамматика",
    "title": "Concession & formal contrast",
    "subtitle": "Как сказать «хотя» и «несмотря на»",
    "rule": "Чтобы выразить «хотя» или «несмотря на», смотри на то, что стоит дальше. Основная модель: although/even though + полноценное предложение: although it rained. Despite/in spite of + существительное или -ing: despite the rain. В формальной речи albeit значит «хотя и», notwithstanding — «несмотря на». Even though обычно подчёркивает контраст с реальным фактом; even if — условие, независимо от того, случится ли оно. Сравни Even though it rained, we went и Even if it rains, we'll go.",
    "table": [
      [
        "although + предложение",
        "Although it rained, we went.",
        "хотя"
      ],
      [
        "despite + существительное/-ing",
        "Despite the rain, we went.",
        "несмотря на"
      ],
      [
        "albeit + оборот",
        "It worked, albeit slowly.",
        "пусть и"
      ],
      [
        "notwithstanding + существительное",
        "Notwithstanding the risks, we proceeded.",
        "невзирая на"
      ]
    ],
    "note": "Despite of — ошибка: despite the rain или in spite of the rain. Не соединяй although и but для одной и той же связи: Although it rained, we went. Если после despite нужно целое предложение, используй despite the fact that. В формальном стиле возможен сокращённый оборот с although: although tired, she continued.",
    "examples": [
      [
        "Despite being tired, she continued.",
        "Несмотря на усталость, она продолжила.",
        "После despite используется being tired, а не she was tired."
      ],
      [
        "The plan succeeded, albeit slowly.",
        "План удался, хотя и медленно.",
        "Albeit slowly добавляет оговорку к успеху; подчёркивает, что он был медленным."
      ]
    ],
    "questions": [
      {
        "prompt": "___ the heavy rain, we continued.",
        "answers": [
          "Despite"
        ],
        "wrong": [
          "Although",
          "Even though"
        ],
        "why": "The heavy rain — группа с существительным, а не предложение с подлежащим и сказуемым. В этом задании подходит despite; с although можно было бы сказать Although it was raining heavily."
      },
      {
        "wrong": [
          "Despite",
          "Even though"
        ],
        "prompt": "___ the proposal fails, we will learn something from the attempt. (даже если — гипотетическое условие)",
        "answers": [
          "Even if"
        ],
        "why": "Even if вводит возможное, ещё не установленное условие. Even though обычно подчёркивает уступку факту; despite не вводит здесь полноценное придаточное."
      },
      {
        "prompt": "Although the evidence was limited, the researchers drew a conclusion. → Начни с Despite и используй the fact that.",
        "answers": [
          "Despite the fact that the evidence was limited, the researchers drew a conclusion.",
          "Despite the fact that the evidence was limited the researchers drew a conclusion."
        ],
        "wrong": [],
        "why": "Despite может вводить целое предложение через the fact that. Само despite обычно требует именную группу или -ing.",
        "type": "rewrite"
      },
      {
        "prompt": "The approach succeeded, ___ slowly.",
        "answers": [
          "albeit"
        ],
        "wrong": [
          "despite of",
          "although of"
        ],
        "why": "Albeit slowly — формальная краткая оговорка: «хотя и медленно»."
      },
      {
        "prompt": "Despite ___ tired, he kept working. (be)",
        "answers": [
          "being"
        ],
        "wrong": [],
        "why": "После despite здесь нужна форма -ing. Be → being."
      },
      {
        "type": "translate",
        "prompt": "Несмотря на дождь, мы продолжили. (используй despite)",
        "answers": [
          "Despite the rain, we continued.",
          "Despite the rain we continued.",
          "We continued despite the rain."
        ],
        "wrong": [],
        "why": "Despite + именная группа."
      },
      {
        "type": "correct",
        "prompt": "Despite of the delay, we arrived on time.",
        "answers": [
          "Despite the delay, we arrived on time.",
          "Despite the delay we arrived on time.",
          "In spite of the delay, we arrived on time.",
          "In spite of the delay we arrived on time."
        ],
        "wrong": [],
        "why": "Despite без of; in spite of — устойчивое сочетание."
      },
      {
        "type": "order",
        "prompt": "Хотя она устала, она продолжила.",
        "answers": [
          "Although she was tired, she continued.",
          "She continued although she was tired."
        ],
        "wrong": [],
        "words": [
          "Although",
          "she",
          "was",
          "tired,",
          "she",
          "continued"
        ],
        "why": "Although вводит полноценное предложение."
      },
      {
        "type": "rewrite",
        "prompt": "Although he was tired, he kept working. → Начни с Despite и сохрани смысл.",
        "answers": [
          "Despite being tired, he kept working.",
          "Despite being tired he kept working.",
          "Despite his tiredness, he kept working.",
          "Despite his tiredness he kept working."
        ],
        "wrong": [],
        "why": "После despite возможна форма -ing или существительное."
      },
      {
        "type": "translate",
        "prompt": "План удался, хотя и медленно. (используй albeit, plan и succeed/work)",
        "answers": [
          "The plan succeeded, albeit slowly.",
          "The plan succeeded albeit slowly.",
          "The plan worked, albeit slowly."
        ],
        "wrong": [],
        "why": "Albeit добавляет краткую оговорку."
      }
    ]
  },
  {
    "id": "fronting",
    "level": "C2",
    "category": "Предложения",
    "title": "Fronting and information focus",
    "subtitle": "Как вынести важную информацию вперёд",
    "rule": "В обычном предложении объект стоит после глагола, но в выразительной речи его можно вынести в начало: This I cannot accept — вот этого я принять не могу. Fronting помогает выделить тему, создать контраст или связать предложение с предыдущим. Вынесенный объект уже занимает свою позицию в структуре: This book I haven't read (не добавляй повторное it в конце в этой модели). Локативная инверсия особенно характерна для описательного стиля.",
    "note": "Не всякое вынесение вызывает инверсию. This I cannot accept сохраняет порядок I cannot; Never have I seen this требует инверсии из-за отрицательного наречия. В формальной нейтральной речи не злоупотребляй fronting. В инверсии после обстоятельства места обычно употребляется полный именной субъект, а не местоимение: On the hill stood a castle, но There it stood.",
    "table": [
      [
        "объект",
        "This I cannot accept.",
        "вот этого не приму"
      ],
      [
        "контраст",
        "The first option I like; the second I don't.",
        "первая нравится, вторая нет"
      ],
      [
        "обстоятельство места",
        "On the wall hung a picture.",
        "на стене висела картина"
      ]
    ],
    "examples": [
      [
        "That much I can promise.",
        "Вот это я могу обещать.",
        "Объект that much вынесен для акцента."
      ],
      [
        "On the hill stood an old castle.",
        "На холме стоял старый замок.",
        "Обстоятельство места может сочетаться с инверсией в описании."
      ]
    ],
    "questions": [
      {
        "prompt": "I will not tolerate this behaviour. → Выдели объект, начни с This behaviour.",
        "answers": [
          "This behaviour I will not tolerate.",
          "This behaviour I won't tolerate.",
          "This behavior I will not tolerate.",
          "This behavior I won't tolerate."
        ],
        "wrong": [],
        "why": "Объект вынесен в начало для контраста. Порядок I will сохраняется.",
        "type": "rewrite"
      },
      {
        "prompt": "That much I ___ promise. (могу)",
        "answers": [
          "can"
        ],
        "wrong": [
          "am",
          "have"
        ],
        "why": "Объект вынесен, порядок I can сохраняется."
      },
      {
        "prompt": "On the hill ___ an old castle. (stand, Past Simple)",
        "answers": [
          "stood"
        ],
        "wrong": [
          "standing",
          "stand"
        ],
        "why": "Локативная инверсия в описании."
      },
      {
        "prompt": "This promise can I make. → Сохрани вынесенный объект, но исправь порядок слов в нейтральном утверждении.",
        "answers": [
          "This promise I can make."
        ],
        "wrong": [],
        "why": "Вынесение объекта само по себе не требует инверсии вспомогательного глагола.",
        "type": "correct"
      },
      {
        "prompt": "This book I ___; that one I don't. (like)",
        "answers": [
          "like"
        ],
        "wrong": [
          "likes",
          "am like"
        ],
        "why": "Fronting объекта без обязательной инверсии."
      },
      {
        "type": "translate",
        "prompt": "Вот этого я принять не могу. (начни с This, используй accept)",
        "answers": [
          "This I cannot accept.",
          "This I can't accept."
        ],
        "wrong": [],
        "why": "Объект вынесен вперёд."
      },
      {
        "type": "correct",
        "prompt": "This cannot I accept. (сохрани fronting, нейтральный порядок подлежащего и помощника)",
        "answers": [
          "This I cannot accept.",
          "This I can't accept."
        ],
        "wrong": [],
        "why": "После объекта сохраняется I cannot."
      },
      {
        "type": "order",
        "prompt": "Вот это я могу обещать. Вынеси объект в начало.",
        "answers": [
          "That much I can promise."
        ],
        "wrong": [],
        "words": [
          "That",
          "much",
          "I",
          "can",
          "promise"
        ],
        "why": "Объект в начале выделен."
      },
      {
        "wrong": [],
        "type": "rewrite",
        "prompt": "I will accept the first condition, but I will not accept the second. → Вынеси оба объекта вперёд; начни с The first condition, сохрани but и не повторяй accept во второй части.",
        "answers": [
          "The first condition I will accept, but the second I will not.",
          "The first condition I will accept but the second I will not."
        ],
        "why": "Вынесение двух объектов создаёт контраст. Обычный порядок I will сохраняется; во второй части accept можно опустить, поскольку действие понятно."
      },
      {
        "type": "translate",
        "prompt": "На холме стоял старый замок. (начни с On the hill, используй stood перед подлежащим)",
        "answers": [
          "On the hill stood an old castle."
        ],
        "wrong": [],
        "why": "Локативная инверсия."
      }
    ]
  },
  {
    "id": "extraposition",
    "level": "C2",
    "category": "Предложения",
    "title": "Extraposition and anticipatory it",
    "subtitle": "Формальное it и длинное подлежащее",
    "rule": "Когда подлежащее — длинная часть с that или to, английский часто ставит формальное it в начало, а смысловую часть — в конец: It is surprising that he left. Сравни That he left is surprising — грамматически возможно, но часто тяжелее. Похожая структура с объектом: I find it difficult to concentrate. Сравни It is important to listen (смысловое подлежащее — to listen) и I consider it important to listen (формальный объект it). It не переводится как «это» автоматически.",
    "note": "It здесь не обозначает конкретный предмет. Не смешивай с cleft: It was John who called выделяет John, а It is clear that John called оценивает сам факт звонка.",
    "table": [
      [
        "формальное подлежащее",
        "It is clear that he left.",
        "ясно, что он ушёл"
      ],
      [
        "инфинитив",
        "It is hard to explain.",
        "трудно объяснить"
      ],
      [
        "формальный объект",
        "I find it hard to explain.",
        "мне трудно объяснить"
      ]
    ],
    "examples": [
      [
        "It seems unlikely that they will agree.",
        "Маловероятно, что они согласятся.",
        "It позволяет вынести длинную часть в конец."
      ],
      [
        "I find it difficult to concentrate.",
        "Мне трудно сосредоточиться.",
        "It занимает место объекта перед difficult."
      ]
    ],
    "questions": [
      {
        "prompt": "___ is clear that she knows.",
        "answers": [
          "It"
        ],
        "wrong": [
          "There",
          "That"
        ],
        "why": "It занимает грамматическое место подлежащего, а смысловая часть с that или to следует дальше."
      },
      {
        "prompt": "I find ___ hard to concentrate.",
        "answers": [
          "it"
        ],
        "wrong": [
          "there",
          "that"
        ],
        "why": "It занимает место объекта перед характеристикой; настоящий смысл объекта выражен последующей частью."
      },
      {
        "prompt": "To persuade him to change his mind is difficult. → Перенеси длинное подлежащее в конец, начни с It is difficult.",
        "answers": [
          "It is difficult to persuade him to change his mind.",
          "It's difficult to persuade him to change his mind."
        ],
        "wrong": [],
        "why": "Вместо длинного инфинитивного подлежащего ставим it в начало, а to persuade him ... переносим после difficult.",
        "type": "rewrite"
      },
      {
        "prompt": "It seems unlikely ___ he will agree. (вставь союз, не опускай его)",
        "answers": [
          "that"
        ],
        "wrong": [
          "what",
          "which"
        ],
        "why": "That вводит часть, которая выражает оцениваемый факт. It в начале лишь занимает позицию подлежащего."
      },
      {
        "prompt": "We consider ___ essential to act now.",
        "answers": [
          "it"
        ],
        "wrong": [
          "there",
          "what"
        ],
        "why": "It занимает место объекта перед essential, а смысловая часть следует дальше."
      },
      {
        "type": "translate",
        "prompt": "Ясно, что он ушёл. (начни с It is clear)",
        "answers": [
          "It is clear that he left.",
          "It is clear he left.",
          "It's clear that he left.",
          "It's clear he left."
        ],
        "wrong": [],
        "why": "It — формальное подлежащее; оцениваемый факт выражает that he left."
      },
      {
        "type": "correct",
        "prompt": "I find difficult to concentrate.",
        "answers": [
          "I find it difficult to concentrate."
        ],
        "wrong": [],
        "why": "It занимает место объекта при find, а to concentrate называет действие, которое трудно выполнять."
      },
      {
        "type": "order",
        "prompt": "Это трудно объяснить. Используй формальное it.",
        "answers": [
          "It is hard to explain."
        ],
        "wrong": [],
        "words": [
          "It",
          "is",
          "hard",
          "to",
          "explain"
        ],
        "why": "It занимает позицию подлежащего, а действие to explain следует после hard."
      },
      {
        "wrong": [],
        "type": "rewrite",
        "prompt": "That the witnesses gave conflicting accounts is hardly surprising. → Начни с It is hardly surprising.",
        "answers": [
          "It is hardly surprising that the witnesses gave conflicting accounts."
        ],
        "why": "Формальное it занимает позицию подлежащего, а длинная that-часть следует после hardly surprising. Такая структура естественнее для длинного смыслового подлежащего."
      },
      {
        "type": "translate",
        "prompt": "Мне трудно сосредоточиться. (начни с I find)",
        "answers": [
          "I find it difficult to concentrate.",
          "I find it hard to concentrate."
        ],
        "wrong": [],
        "why": "В модели find it difficult to do формальный объект it стоит перед difficult; действие выражено инфинитивом."
      }
    ]
  },
  {
    "id": "nonfinite-perfect",
    "level": "C2",
    "category": "Глаголы",
    "title": "Perfect non-finite forms",
    "subtitle": "Инфинитив и -ing для более раннего действия",
    "rule": "To have + V3 показывает действие, произошедшее раньше момента, о котором говорится: He seems to have left — похоже, он уже ушёл. Having + V3 тоже обозначает более раннее действие: Having finished the report, she left. В пассивном варианте появляется been: to have been informed, having been informed. В активной форме исполнитель совершает действие: to have informed; в пассивной — сам получает информацию: to have been informed. Having been informed также указывает на предшествующее пассивное действие.",
    "note": "Сравни He seems to be working — похоже, работает сейчас, и He seems to have worked — похоже, уже работал. Такие формы не всегда означают завершённость относительно настоящего: точка отсчёта зависит от главного глагола.",
    "table": [
      [
        "perfect infinitive",
        "to have left",
        "уйти раньше"
      ],
      [
        "perfect participle",
        "having finished",
        "закончив"
      ],
      [
        "perfect passive",
        "to have been informed",
        "быть ранее уведомлённым"
      ]
    ],
    "examples": [
      [
        "She appears to have forgotten the appointment.",
        "Похоже, она забыла о встрече.",
        "Забывание произошло раньше вывода."
      ],
      [
        "Having completed the task, he went home.",
        "Закончив задание, он пошёл домой.",
        "Сначала завершение, затем уход."
      ]
    ],
    "questions": [
      {
        "prompt": "He seems to have ___. (leave)",
        "answers": [
          "left"
        ],
        "wrong": [
          "leave",
          "leaving"
        ],
        "why": "После to have нужна третья форма left; уход относится к моменту раньше вывода."
      },
      {
        "prompt": "Having ___ the report, she left. (finish)",
        "answers": [
          "finished"
        ],
        "wrong": [
          "finish",
          "finishing"
        ],
        "why": "Having + V3 обозначает действие, произошедшее прежде главного действия; finish → finished."
      },
      {
        "prompt": "He claims to have been ___. (inform)",
        "answers": [
          "informed"
        ],
        "wrong": [
          "inform",
          "informing"
        ],
        "why": "To have been + V3 — более раннее пассивное действие: кто-то сообщил информацию человеку."
      },
      {
        "prompt": "It appears that she forgot the appointment. → Начни с She appears, используй perfect infinitive.",
        "answers": [
          "She appears to have forgotten the appointment."
        ],
        "wrong": [],
        "why": "To have forgotten обозначает забывание до момента, в который делается вывод. Это не обычный инфинитив to forget.",
        "type": "rewrite"
      },
      {
        "wrong": [
          "warning",
          "warn"
        ],
        "prompt": "Having been ___ of the risks beforehand, they could make an informed decision. (warn)",
        "answers": [
          "warned"
        ],
        "why": "Having been + V3 выражает действие, которое совершили над подлежащим до основного события: сначала участников предупредили, затем они приняли решение."
      },
      {
        "type": "translate",
        "prompt": "Похоже, он уже ушёл. (начни с He seems)",
        "answers": [
          "He seems to have left.",
          "He seems to have already left."
        ],
        "wrong": [],
        "why": "To have left показывает, что предполагаемый уход предшествует моменту вывода."
      },
      {
        "type": "correct",
        "prompt": "She seems to have went home.",
        "answers": [
          "She seems to have gone home."
        ],
        "wrong": [],
        "why": "После to have нужна третья форма gone, а не went, потому что используется perfect infinitive."
      },
      {
        "type": "order",
        "prompt": "Он утверждает, что его уже уведомили. (claim + perfect passive infinitive)",
        "answers": [
          "He claims to have been informed."
        ],
        "wrong": [],
        "words": [
          "He",
          "claims",
          "to",
          "have",
          "been",
          "informed"
        ],
        "why": "To have been informed — пассивный perfect infinitive: ему сообщили раньше момента утверждения."
      },
      {
        "type": "rewrite",
        "prompt": "After she had finished the report, she left. → Начни с Having.",
        "answers": [
          "Having finished the report, she left."
        ],
        "wrong": [],
        "why": "Having finished подчёркивает, что отчёт был завершён до её ухода; оба действия выполняет she."
      },
      {
        "type": "translate",
        "prompt": "Закончив работу, он ушёл домой. (начни с Having finished, используй the work)",
        "answers": [
          "Having finished the work, he went home.",
          "Having finished the work he went home."
        ],
        "wrong": [],
        "why": "Having finished относится к he: он сначала закончил работу, затем ушёл."
      }
    ]
  },
  {
    "id": "advanced-comparison",
    "level": "C2",
    "category": "Прилагательные",
    "title": "Correlative and advanced comparison",
    "subtitle": "Чем больше, тем лучше и другие сравнения",
    "rule": "The more you practise, the easier it becomes — чем больше практикуешься, тем легче становится. Два сравнительных оборота выражают связь изменений. No sooner... than описывает событие, сразу после которого произошло другое. Not more than five означает «не более пяти»; no more than five также может обозначать предел, но часто подчёркивает малое количество — «всего пять». В формальной конструкции No sooner had ... than ... вспомогательный had ставится перед подлежащим из-за вынесенного No sooner. Не заменяй than на when в этой модели.",
    "note": "Не убирай the перед обеими сравнительными частями в конструкции the more..., the better. Это не обычный артикль перед существительным. В зависимости от контекста сокращённая форма тоже возможна: The sooner, the better.",
    "table": [
      [
        "взаимосвязь",
        "The more, the better.",
        "чем больше, тем лучше"
      ],
      [
        "полная форма",
        "The harder you work, the better you get.",
        "чем усерднее работаешь, тем лучше у тебя получается"
      ],
      [
        "no sooner... than",
        "No sooner had she arrived than it started raining.",
        "едва она приехала, как пошёл дождь"
      ],
      [
        "ограничение",
        "no more than five / not more than five",
        "всего пять / не более пяти (по контексту)"
      ]
    ],
    "examples": [
      [
        "The longer we wait, the harder it becomes.",
        "Чем дольше ждём, тем труднее становится.",
        "Два сравнения показывают связь."
      ],
      [
        "The sooner, the better.",
        "Чем скорее, тем лучше.",
        "Сокращённая сравнительная конструкция."
      ]
    ],
    "questions": [
      {
        "prompt": "___ more you read, the better you write.",
        "answers": [
          "The"
        ],
        "wrong": [
          "A",
          "An"
        ],
        "why": "В конструкции «чем ..., тем ...» перед каждой сравнительной частью нужен the, даже без существительного."
      },
      {
        "prompt": "The harder you work, the ___ you get. (good)",
        "answers": [
          "better"
        ],
        "wrong": [
          "best",
          "good"
        ],
        "why": "Better — сравнительная форма good. Вторая часть показывает, как меняется результат."
      },
      {
        "prompt": "The ___ we leave, the better. (soon)",
        "answers": [
          "sooner"
        ],
        "wrong": [
          "soon",
          "soonest"
        ],
        "why": "Sooner — сравнительная форма soon, используемая в первой части взаимосвязанного сравнения."
      },
      {
        "wrong": [
          "least",
          "more"
        ],
        "prompt": "The less evidence there is, the ___ confident we should be in our conclusions. (вырази уменьшение уверенности)",
        "answers": [
          "less"
        ],
        "why": "Две сравнительные части связывают уменьшение количества доказательств и уменьшение уверенности. Less confident — сравнительная форма, least confident — превосходная."
      },
      {
        "prompt": "She arrived and immediately afterwards it started raining. → Начни с No sooner, сохрани последовательность событий.",
        "answers": [
          "No sooner had she arrived than it started raining.",
          "No sooner had she arrived than it started to rain."
        ],
        "wrong": [],
        "why": "No sooner в начале вызывает инверсию had she arrived; следующее событие вводится than.",
        "type": "rewrite"
      },
      {
        "type": "translate",
        "prompt": "Чем больше, тем лучше.",
        "answers": [
          "The more, the better.",
          "The more the better."
        ],
        "wrong": [],
        "why": "В обеих сокращённых сравнительных частях нужен the: чем больше, тем лучше."
      },
      {
        "type": "correct",
        "prompt": "The more you read, better you write.",
        "answers": [
          "The more you read, the better you write."
        ],
        "wrong": [],
        "why": "Перед better во второй части также нужен the; обе части образуют единую модель зависимости."
      },
      {
        "type": "order",
        "prompt": "Чем скорее, тем лучше.",
        "answers": [
          "The sooner, the better."
        ],
        "wrong": [],
        "words": [
          "The",
          "sooner",
          "the",
          "better"
        ],
        "why": "The sooner, the better — сокращённая модель «чем скорее, тем лучше», где оба the обязательны."
      },
      {
        "type": "rewrite",
        "prompt": "We wait longer and it becomes harder. → Начни с The longer.",
        "answers": [
          "The longer we wait, the harder it becomes."
        ],
        "wrong": [],
        "why": "The longer we wait описывает изменение условия, the harder it becomes — соответствующее изменение результата."
      },
      {
        "type": "translate",
        "prompt": "Чем раньше мы уйдём, тем лучше. (начни с The sooner)",
        "answers": [
          "The sooner we leave, the better.",
          "The sooner we leave the better."
        ],
        "wrong": [],
        "why": "The sooner и the better образуют две связанные сравнительные части: чем раньше уйдём, тем лучше."
      }
    ]
  }
];
