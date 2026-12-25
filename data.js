// Навчальний контент SnayPy (опитування + 4 модулі Python)
// Усі завдання перевіряються безпечно без eval() / Function().

const SNAYPY_SURVEY = [
  {
    id: "experience",
    title: "Чи знаєш ти вже щось про Python?",
    subtitle: "Це допоможе підібрати старт без зайвої нудьги.",
    options: [
      { value: "zero", label: "Повний нуль", desc: "Ніколи не писав(ла) код", icon: "🌱" },
      { value: "basic", label: "Трохи знаю", desc: "Бачив(ла) print(), змінні або if", icon: "⚡" },
      { value: "mid", label: "Вже програмував(ла)", desc: "Знаю цикли, списки чи функції", icon: "🚀" }
    ]
  },
  {
    id: "goal",
    title: "Для чого тобі Python?",
    subtitle: "Підкажемо, на якій практиці фокусуватися.",
    options: [
      { value: "bot", label: "Telegram-боти та автоматизація", desc: "Робити корисні штуки швидко", icon: "🤖" },
      { value: "money", label: "Заробіток / перша робота в IT", desc: "Побудувати міцну базу", icon: "💼" },
      { value: "fun", label: "Для себе та ігор", desc: "Прокачати логіку й інтерес", icon: "🎮" }
    ]
  },
  {
    id: "daily",
    title: "Скільки хвилин на день готовий(а) приділяти?",
    subtitle: "Краще стабільно потроху, ніж раз на місяць.",
    options: [
      { value: 5, label: "5 хвилин", desc: "Легкий темп перед сном", icon: "☕" },
      { value: 10, label: "10 хвилин", desc: "Оптимальний баланс", icon: "🔥" },
      { value: 15, label: "15+ хвилин", desc: "Швидкий прогрес", icon: "💎" }
    ]
  }
];

// Швидкі перевірочні питання, якщо користувач обрав не "Повний нуль"
const SNAYPY_PLACEMENT_QUIZ = [
  {
    id: "pq1",
    prompt: "Що виведе цей код?",
    code: "x = 2\nprint(x + 3 * 2)",
    options: ["10", "8", "12", "Помилка"],
    answer: 1,
    explain: "Спочатку множення: 3 * 2 = 6, потім 2 + 6 = 8."
  },
  {
    id: "pq2",
    prompt: "Яке значення матиме fruits[1]?",
    code: "fruits = ['яблуко', 'банан', 'ківі']\nprint(fruits[1])",
    options: ["яблуко", "банан", "ківі", "Помилка індексу"],
    answer: 1,
    explain: "У Python індексація починається з 0, тому [1] — це другий елемент."
  }
];

const SNAYPY_MODULES = [
  {
    id: "m1",
    title: "Перші кроки",
    subtitle: "print(), змінні та типи даних",
    icon: "🐍",
    lessons: [
      {
        id: "m1_l1",
        title: "Твій перший print()",
        xp: 20,
        theory: {
          heading: "Як змусити Python говорити",
          text: "Функція print() виводить текст або числа на екран. Текст обов'язково береться у лапки — одинарні '...' або подвійні \"...\".",
          code: "print(\"Привіт, SnayPy!\")\nprint(2026)",
          tip: "Числа пишуться без лапок. Якщо взяти число у лапки — це вже буде текст (рядок)."
        },
        tasks: [
          {
            type: "choice",
            prompt: "Що виведе цей код?",
            code: "print(\"Python\" + \" 3\")",
            options: ["Python 3", "Python3", "Помилка", "\"Python\" + \" 3\""],
            answer: 0,
            explain: "Знак + склеює два рядки. Пробіл усередині \" 3\" зберігається."
          },
          {
            type: "builder",
            prompt: "Збери команду, яка виведе слово Привіт:",
            tokens: ["print", "(", "\"Привіт\"", ")", "echo", "{"],
            answerTokens: ["print", "(", "\"Привіт\"", ")"],
            explain: "У Python вивід завжди робиться через print(...) з круглими дужками."
          },
          {
            type: "choice",
            prompt: "Знайди рядок з помилкою:",
            options: [
              "print(\"Окей\")",
              "print('Окей')",
              "print(Окей)",
              "print(42)"
            ],
            answer: 2,
            explain: "Без лапок Python вважає, що Окей — це назва змінної, а не текст."
          }
        ]
      },
      {
        id: "m1_l2",
        title: "Змінні та типи",
        xp: 25,
        theory: {
          heading: "Коробки для даних",
          text: "Змінна зберігає значення, щоб використовувати його далі. Основні типи: str (текст), int (ціле число), float (дробове), bool (True/False).",
          code: "name = \"Олег\"\nage = 19\nis_online = True\nprint(name, age)",
          tip: "Назви змінних краще писати англійською маленькими літерами через _ (snake_case)."
        },
        tasks: [
          {
            type: "choice",
            prompt: "Який тип має значення 3.14?",
            code: "pi = 3.14",
            options: ["int", "str", "float", "bool"],
            answer: 2,
            explain: "Числа з крапкою в Python мають тип float."
          },
          {
            type: "choice",
            prompt: "Що виведе код?",
            code: "score = 10\nscore = score + 5\nprint(score)",
            options: ["10", "15", "5", "score + 5"],
            answer: 1,
            explain: "Python бере старе значення 10, додає 5 і записує 15 назад у score."
          },
          {
            type: "builder",
            prompt: "Створи змінну level зі значенням 1:",
            tokens: ["level", "=", "1", "==", "int", ":"],
            answerTokens: ["level", "=", "1"],
            explain: "Одне = присвоює значення. Подвійне == використовується для порівняння."
          }
        ]
      }
    ]
  },
  {
    id: "m2",
    title: "Логіка та умови",
    subtitle: "if, elif, else і порівняння",
    icon: "🧠",
    lessons: [
      {
        id: "m2_l1",
        title: "Рішення через if / else",
        xp: 30,
        theory: {
          heading: "Як програма приймає рішення",
          text: "Блок if перевіряє умову. Якщо вона істинна (True), виконується код із відступом (4 пробіли). Інакше — гілка else.",
          code: "age = 18\nif age >= 18:\n    print(\"Доступ відкрито\")\nelse:\n    print(\"Ще рано\")",
          tip: "Не забувай двокрапку : після if, elif та else і відступ у наступному рядку!"
        },
        tasks: [
          {
            type: "choice",
            prompt: "Що виведе код?",
            code: "temp = 5\nif temp > 10:\n    print(\"Тепло\")\nelse:\n    print(\"Прохолодно\")",
            options: ["Тепло", "Прохолодно", "Нічого", "Помилка"],
            answer: 1,
            explain: "5 не більше за 10, тому виконується блок else."
          },
          {
            type: "choice",
            prompt: "Який оператор перевіряє рівність двох значень?",
            options: ["=", "==", "!=", "=>"],
            answer: 1,
            explain: "== перевіряє рівність, а = просто записує значення у змінну."
          },
          {
            type: "builder",
            prompt: "Збери умову: якщо x дорівнює 10:",
            tokens: ["if", "x", "==", "10", ":", "=", ";"],
            answerTokens: ["if", "x", "==", "10", ":"],
            explain: "Після if пишеться умова з == і обов'язкова двокрапка в кінці."
          }
        ]
      },
      {
        id: "m2_l2",
        title: "Кілька умов: elif і and/or",
        xp: 30,
        theory: {
          heading: "Комбінуємо правила",
          text: "elif дозволяє перевірити додаткову умову. Оператор and вимагає, щоб обидві умови були True, а or — хоча б одна.",
          code: "xp = 120\nstreak = 7\nif xp >= 100 and streak >= 5:\n    print(\"Медаль!\")\nelif xp >= 50:\n    print(\"Гарний старт\")",
          tip: "У зв'язці if/elif/else спрацьовує лише ПЕРША умова, яка виявилась True."
        },
        tasks: [
          {
            type: "choice",
            prompt: "Яким буде результат виразу?",
            code: "print(True and False)",
            options: ["True", "False", "1", "Помилка"],
            answer: 1,
            explain: "Для and потрібно, щоб ОБИДВІ частини були True."
          },
          {
            type: "choice",
            prompt: "Що виведе код?",
            code: "n = 7\nif n > 10:\n    print(\"A\")\nelif n > 5:\n    print(\"B\")\nelse:\n    print(\"C\")",
            options: ["A", "B", "C", "B і C"],
            answer: 1,
            explain: "7 > 10 — False, 7 > 5 — True, тож виводиться B і перевірка зупиняється."
          }
        ]
      }
    ]
  },
  {
    id: "m3",
    title: "Цикли та списки",
    subtitle: "for, range(), while і list",
    icon: "🔁",
    lessons: [
      {
        id: "m3_l1",
        title: "Списки (list)",
        xp: 35,
        theory: {
          heading: "Багато значень в одній змінній",
          text: "Список зберігає елементи у квадратних дужках [...]. Нумерація (індекси) починається з 0. Метод .append() додає новий елемент у кінець.",
          code: "skills = [\"Python\", \"SQL\"]\nskills.append(\"Bots\")\nprint(skills[0])  # Python\nprint(len(skills))  # 3",
          tip: "len(список) швидко показує, скільки елементів всередині."
        },
        tasks: [
          {
            type: "choice",
            prompt: "Що виведе код?",
            code: "nums = [10, 20, 30]\nprint(nums[-1])",
            options: ["10", "20", "30", "Помилка"],
            answer: 2,
            explain: "Індекс -1 у Python завжди звертається до останнього елемента списку."
          },
          {
            type: "builder",
            prompt: "Додай 'JS' у кінець списку langs:",
            tokens: ["langs", ".append", "(", "'JS'", ")", ".push"],
            answerTokens: ["langs", ".append", "(", "'JS'", ")"],
            explain: "У Python для додавання елемента в список використовується .append()."
          }
        ]
      },
      {
        id: "m3_l2",
        title: "Цикл for і range()",
        xp: 35,
        theory: {
          heading: "Не повторюй код вручну",
          text: "Цикл for повторює дію для кожного елемента. range(3) дає послідовність чисел: 0, 1, 2 (трійка не включається).",
          code: "for i in range(3):\n    print(\"Крок\", i)",
          tip: "Потрібно 1, 2, 3? Використовуй range(1, 4)."
        },
        tasks: [
          {
            type: "choice",
            prompt: "Скільки разів виведеться \"Hi\"?",
            code: "for i in range(4):\n    print(\"Hi\")",
            options: ["3", "4", "5", "Нескінченно"],
            answer: 1,
            explain: "range(4) генерує 0, 1, 2, 3 — рівно 4 повторення."
          },
          {
            type: "choice",
            prompt: "Яке число надрукується ОСТАННІМ?",
            code: "for i in range(1, 5):\n    print(i)",
            options: ["3", "4", "5", "1"],
            answer: 1,
            explain: "Права межа range(1, 5) не включається, тому останнє число — 4."
          }
        ]
      }
    ]
  },
  {
    id: "m4",
    title: "Функції та словники",
    subtitle: "def, return і dict",
    icon: "🚀",
    lessons: [
      {
        id: "m4_l1",
        title: "Власні функції (def)",
        xp: 40,
        theory: {
          heading: "Збираємо код у готові блоки",
          text: "Функція оголошується через def. Вона може приймати параметри й повертати результат через return.",
          code: "def double(n):\n    return n * 2\n\nprint(double(6))  # 12",
          tip: "return віддає значення назад у код, а print() лише показує його людині."
        },
        tasks: [
          {
            type: "choice",
            prompt: "Що виведе код?",
            code: "def add(a, b):\n    return a + b\n\nprint(add(4, 7))",
            options: ["47", "11", "a + b", "None"],
            answer: 1,
            explain: "Функція повертає суму чисел 4 і 7, тобто 11."
          },
          {
            type: "builder",
            prompt: "Оголоси функцію hello без параметрів:",
            tokens: ["def", "hello", "(", ")", ":", "func", ";"],
            answerTokens: ["def", "hello", "(", ")", ":"],
            explain: "Оголошення функції у Python: def назва():"
          }
        ]
      },
      {
        id: "m4_l2",
        title: "Словники (dict)",
        xp: 45,
        theory: {
          heading: "Пари ключ → значення",
          text: "Словник ідеально підходить для профілів користувачів, налаштувань і даних у Telegram-ботах (JSON).",
          code: "user = {\n    \"name\": \"Аня\",\n    \"xp\": 150\n}\nprint(user[\"name\"])",
          tip: "Замість user['key'] безпечніше писати user.get('key'), щоб не зловити помилку, якщо ключа немає."
        },
        tasks: [
          {
            type: "choice",
            prompt: "Як отримати значення ключа 'xp'?",
            code: "user = {'name': 'Тарас', 'xp': 90}",
            options: ["user[1]", "user['xp']", "user.xp()", "xp(user)"],
            answer: 1,
            explain: "До значення словника звертаються за назвою його ключа у квадратних дужках."
          },
          {
            type: "choice",
            prompt: "Що поверне user.get('level', 1), якщо ключа 'level' немає?",
            options: ["Помилку", "None", "1", "0"],
            answer: 2,
            explain: "Другий аргумент .get() — значення за замовчуванням, якщо ключа не існує."
          }
        ]
      }
    ]
  }
];
