// Локалізація SnayPy: Українська (uk), English (en), Русский (ru)

const SNAYPY_UI = {
  uk: {
    pageTitle: "SnayPy — Вчи Python легко",
    navLearn: "Курс",
    navPractice: "Практика",
    navProfile: "Профіль",
    streakTitle: "Серія днів",
    xpTitle: "Досвід",
    heartsTitle: "Життя",
    defaultUser: "Учень SnayPy",
    saveError: "Не вдалося зберегти прогрес локально",
    heroSub: "Вчи Python по 5–10 хвилин на день прямо в Telegram. Коротка теорія, одразу практика й прокачка.",
    featSurveyTitle: "Опитування на старті",
    featSurveyDesc: "Підберемо рівень під твої знання",
    featPracticeTitle: "Практика і закріплення",
    featPracticeDesc: "Збирання коду, задачі та пояснення",
    featSafeTitle: "Безпечний режим",
    featSafeDesc: "Локальний PIN-захист і жодного небезпечного eval()",
    startIntro: "Почати знайомство →",
    back: "← Назад",
    backToCourse: "← До курсу",
    exit: "✕ Вийти",
    stepOf: (a, b) => `Крок ${a} з ${b}`,
    placementBadge: "Міні-перевірка рівня",
    getPlan: "Отримати мій план →",
    next: "Далі →",
    planReady: "План готовий!",
    startLevel: (l) => `Твій стартовий рівень: ${l}`,
    goalBadge: (m) => `Ціль: ${m} хв/день`,
    firstLessonCredited: "1-й урок зараховано ⚡",
    startFromZero: "Старт із нуля",
    goToCourse: "Перейти до курсу →",
    levelBeginner: "Новачок",
    levelBasic: "Базовий",
    levelConfident: "Впевнений старт",
    helloUser: (n) => `Привіт, ${n}`,
    yourRoute: "Твій маршрут Python",
    lessonsDone: (d, t) => `Пройдено уроків: ${d} з ${t}`,
    unlockPrevToast: "Спочатку пройди хоча б 1 урок попереднього модуля",
    lessonMeta: (xp, count) => `+${xp} XP · ${count} вправи`,
    microTheory: "МІКРО-ТЕОРІЯ",
    toPractice: "Закріпити на практиці →",
    questionOf: (title, i, t) => `${title} · Питання ${i}/${t}`,
    builderPlaceholder: "Натискай на блоки нижче, щоб зібрати рядок коду...",
    check: "Перевірити",
    correctTitle: "✅ Правильно!",
    wrongTitle: "⚠️ Майже! Ось розбір:",
    finish: "Завершити →",
    nextQuestion: "Наступне питання →",
    perfect: "Ідеально!",
    greatJob: "Чудова робота!",
    correctSummary: (c, t) => `Правильних відповідей: ${c} з ${t}`,
    streakLabel: (s) => `🔥 Стрік: ${s}`,
    continueBtn: "Продовжити →",
    practiceTitle: "Практика й закріплення",
    practiceSub: "Короткі тренування, щоб вивчене реально залишалося в голові.",
    sprintTitle: "Спринт на 2 хвилини",
    sprintDesc: "5 випадкових завдань із усіх модулів + пояснення кожної помилки.",
    sprintStart: "Запустити спринт",
    sprintHeader: "Швидке закріплення",
    restoreTitle: "❤️ Відновлення життів",
    restoreDesc: "Помилки — це нормально. Натисни нижче, щоб відновити запас спроб для тренувань.",
    restoreBtn: "Відновити до 5",
    heartsRestored: "Життя відновлено ❤️",
    profileGoalMeta: (lvl, m) => `${lvl} · Ціль ${m} хв/день`,
    statTotalXp: "Всього XP",
    statStreak: "Стрік днів",
    statLessons: "Уроків пройдено",
    statAccuracy: "Точність",
    settingsTitle: "🔒 Захист і налаштування",
    langLabel: "Мова інтерфейсу",
    langDesc: "Українська, English або Русский",
    pinLabel: "PIN-код при вході",
    pinDesc: "Зберігається лише у вигляді SHA-256 хешу",
    pinOn: "PIN-захист увімкнено 🔒",
    pinOff: "PIN-захист вимкнено",
    pinEnterTitle: "Введи PIN-код",
    pinCreateTitle: "Створи 4-значний PIN",
    pinConfirmTitle: "Повтори PIN-код",
    pinConfirmSub: "Щоб точно не помилитись",
    pinUnlockSub: "Введи PIN для доступу до SnayPy",
    pinSetSub: "Захист доступу до твого прогресу",
    pinDefaultSub: "Захист твого прогресу SnayPy",
    pinWrong: "Невірний PIN-код. Спробуй ще.",
    pinMismatch: "Коди не збігаються. Почнемо знову.",
    retakeLabel: "Пройти опитування заново",
    retakeDesc: "Змінити рівень або щоденну ціль",
    retakeBtn: "Оновити",
    resetLabel: "Скинути прогрес",
    resetDesc: "Видалити всі бали та уроки",
    resetBtn: "Скинути",
    resetDone: "Прогрес скинуто"
  },
  en: {
    pageTitle: "SnayPy — Learn Python easily",
    navLearn: "Course",
    navPractice: "Practice",
    navProfile: "Profile",
    streakTitle: "Day streak",
    xpTitle: "Experience",
    heartsTitle: "Hearts",
    defaultUser: "SnayPy Learner",
    saveError: "Could not save progress locally",
    heroSub: "Learn Python in 5–10 minutes a day right inside Telegram. Short theory, instant practice, and streaks.",
    featSurveyTitle: "Quick start survey",
    featSurveyDesc: "We match the starting level to your skills",
    featPracticeTitle: "Hands-on reinforcement",
    featPracticeDesc: "Code builder, quizzes, and clear explanations",
    featSafeTitle: "Safe by design",
    featSafeDesc: "Local PIN lock and zero unsafe eval()",
    startIntro: "Get started →",
    back: "← Back",
    backToCourse: "← Back to course",
    exit: "✕ Exit",
    stepOf: (a, b) => `Step ${a} of ${b}`,
    placementBadge: "Quick skill check",
    getPlan: "Build my plan →",
    next: "Next →",
    planReady: "Your plan is ready!",
    startLevel: (l) => `Starting level: ${l}`,
    goalBadge: (m) => `Goal: ${m} min/day`,
    firstLessonCredited: "1st lesson unlocked ⚡",
    startFromZero: "Starting from scratch",
    goToCourse: "Go to course →",
    levelBeginner: "Beginner",
    levelBasic: "Basic",
    levelConfident: "Confident start",
    helloUser: (n) => `Hey, ${n}`,
    yourRoute: "Your Python roadmap",
    lessonsDone: (d, t) => `Lessons completed: ${d} of ${t}`,
    unlockPrevToast: "Complete at least 1 lesson in the previous module first",
    lessonMeta: (xp, count) => `+${xp} XP · ${count} tasks`,
    microTheory: "MICRO-THEORY",
    toPractice: "Practice now →",
    questionOf: (title, i, t) => `${title} · Question ${i}/${t}`,
    builderPlaceholder: "Tap blocks below to assemble the line of code...",
    check: "Check",
    correctTitle: "✅ Correct!",
    wrongTitle: "⚠️ Almost! Here is why:",
    finish: "Finish →",
    nextQuestion: "Next question →",
    perfect: "Perfect!",
    greatJob: "Great job!",
    correctSummary: (c, t) => `Correct answers: ${c} of ${t}`,
    streakLabel: (s) => `🔥 Streak: ${s}`,
    continueBtn: "Continue →",
    practiceTitle: "Practice & review",
    practiceSub: "Short drills so what you learn actually sticks.",
    sprintTitle: "2-minute sprint",
    sprintDesc: "5 random tasks across all modules with explanations for mistakes.",
    sprintStart: "Start sprint",
    sprintHeader: "Quick review",
    restoreTitle: "❤️ Restore hearts",
    restoreDesc: "Mistakes are part of learning. Tap below to refill your practice tries.",
    restoreBtn: "Refill to 5",
    heartsRestored: "Hearts restored ❤️",
    profileGoalMeta: (lvl, m) => `${lvl} · Goal ${m} min/day`,
    statTotalXp: "Total XP",
    statStreak: "Day streak",
    statLessons: "Lessons done",
    statAccuracy: "Accuracy",
    settingsTitle: "🔒 Security & settings",
    langLabel: "Interface language",
    langDesc: "Ukrainian, English, or Russian",
    pinLabel: "PIN lock on open",
    pinDesc: "Stored locally as a SHA-256 hash only",
    pinOn: "PIN lock enabled 🔒",
    pinOff: "PIN lock disabled",
    pinEnterTitle: "Enter PIN code",
    pinCreateTitle: "Create a 4-digit PIN",
    pinConfirmTitle: "Repeat PIN code",
    pinConfirmSub: "Just to make sure it matches",
    pinUnlockSub: "Enter PIN to access SnayPy",
    pinSetSub: "Protect access to your progress",
    pinDefaultSub: "Protect your SnayPy progress",
    pinWrong: "Wrong PIN code. Try again.",
    pinMismatch: "Codes don't match. Starting over.",
    retakeLabel: "Retake onboarding survey",
    retakeDesc: "Change your level or daily goal",
    retakeBtn: "Update",
    resetLabel: "Reset progress",
    resetDesc: "Delete all XP and completed lessons",
    resetBtn: "Reset",
    resetDone: "Progress reset"
  },
  ru: {
    pageTitle: "SnayPy — Учи Python легко",
    navLearn: "Курс",
    navPractice: "Практика",
    navProfile: "Профиль",
    streakTitle: "Серия дней",
    xpTitle: "Опыт",
    heartsTitle: "Жизни",
    defaultUser: "Ученик SnayPy",
    saveError: "Не удалось сохранить прогресс локально",
    heroSub: "Учи Python по 5–10 минут в день прямо в Telegram. Короткая теория, сразу практика и прокачка.",
    featSurveyTitle: "Опрос на старте",
    featSurveyDesc: "Подберём уровень под твои знания",
    featPracticeTitle: "Практика и закрепление",
    featPracticeDesc: "Сборка кода, задачи и разборы",
    featSafeTitle: "Безопасный режим",
    featSafeDesc: "Локальный PIN-замок и никакого опасного eval()",
    startIntro: "Начать знакомство →",
    back: "← Назад",
    backToCourse: "← К курсу",
    exit: "✕ Выйти",
    stepOf: (a, b) => `Шаг ${a} из ${b}`,
    placementBadge: "Мини-проверка уровня",
    getPlan: "Получить мой план →",
    next: "Далее →",
    planReady: "План готов!",
    startLevel: (l) => `Твой стартовый уровень: ${l}`,
    goalBadge: (m) => `Цель: ${m} мин/день`,
    firstLessonCredited: "1-й урок засчитан ⚡",
    startFromZero: "Старт с нуля",
    goToCourse: "Перейти к курсу →",
    levelBeginner: "Новичок",
    levelBasic: "Базовый",
    levelConfident: "Уверенный старт",
    helloUser: (n) => `Привет, ${n}`,
    yourRoute: "Твой маршрут Python",
    lessonsDone: (d, t) => `Пройдено уроков: ${d} из ${t}`,
    unlockPrevToast: "Сначала пройди хотя бы 1 урок предыдущего модуля",
    lessonMeta: (xp, count) => `+${xp} XP · ${count} задачи`,
    microTheory: "МИКРО-ТЕОРИЯ",
    toPractice: "Закрепить на практике →",
    questionOf: (title, i, t) => `${title} · Вопрос ${i}/${t}`,
    builderPlaceholder: "Нажимай на блоки ниже, чтобы собрать строку кода...",
    check: "Проверить",
    correctTitle: "✅ Правильно!",
    wrongTitle: "⚠️ Почти! Вот разбор:",
    finish: "Завершить →",
    nextQuestion: "Следующий вопрос →",
    perfect: "Идеально!",
    greatJob: "Отличная работа!",
    correctSummary: (c, t) => `Правильных ответов: ${c} из ${t}`,
    streakLabel: (s) => `🔥 Серия: ${s}`,
    continueBtn: "Продолжить →",
    practiceTitle: "Практика и закрепление",
    practiceSub: "Короткие тренировки, чтобы изученное реально оставалось в голове.",
    sprintTitle: "Спринт на 2 минуты",
    sprintDesc: "5 случайных задач из всех модулей + объяснение каждой ошибки.",
    sprintStart: "Запустить спринт",
    sprintHeader: "Быстрое закрепление",
    restoreTitle: "❤️ Восстановление жизней",
    restoreDesc: "Ошибки — это нормально. Нажми ниже, чтобы восстановить запас попыток.",
    restoreBtn: "Восстановить до 5",
    heartsRestored: "Жизни восстановлены ❤️",
    profileGoalMeta: (lvl, m) => `${lvl} · Цель ${m} мин/день`,
    statTotalXp: "Всего XP",
    statStreak: "Серия дней",
    statLessons: "Уроков пройдено",
    statAccuracy: "Точность",
    settingsTitle: "🔒 Защита и настройки",
    langLabel: "Язык интерфейса",
    langDesc: "Українська, English или Русский",
    pinLabel: "PIN-код при входе",
    pinDesc: "Хранится только в виде SHA-256 хеша",
    pinOn: "PIN-защита включена 🔒",
    pinOff: "PIN-защита выключена",
    pinEnterTitle: "Введи PIN-код",
    pinCreateTitle: "Создай 4-значный PIN",
    pinConfirmTitle: "Повтори PIN-код",
    pinConfirmSub: "Чтобы точно не ошибиться",
    pinUnlockSub: "Введи PIN для доступа к SnayPy",
    pinSetSub: "Защита доступа к твоему прогрессу",
    pinDefaultSub: "Защита твоего прогресса SnayPy",
    pinWrong: "Неверный PIN-код. Попробуй ещё.",
    pinMismatch: "Коды не совпадают. Начнём заново.",
    retakeLabel: "Пройти опрос заново",
    retakeDesc: "Изменить уровень или ежедневную цель",
    retakeBtn: "Обновить",
    resetLabel: "Сбросить прогресс",
    resetDesc: "Удалить все баллы и уроки",
    resetBtn: "Сбросить",
    resetDone: "Прогресс сброшен"
  }
};

// Перекладені курси (uk, en, ru)
const SNAYPY_CONTENT = {
  uk: null, // заповнюється з data.js
  en: {
    survey: [
      {
        id: "experience",
        title: "Do you already know any Python?",
        subtitle: "We'll pick the right starting point so it's never boring.",
        options: [
          { value: "zero", label: "Complete beginner", desc: "Never written code before", icon: "🌱" },
          { value: "basic", label: "Know a little", desc: "Seen print(), variables, or if", icon: "⚡" },
          { value: "mid", label: "Already coded", desc: "Know loops, lists, or functions", icon: "🚀" }
        ]
      },
      {
        id: "goal",
        title: "Why do you want to learn Python?",
        subtitle: "Helps us tailor your practice focus.",
        options: [
          { value: "bot", label: "Telegram bots & automation", desc: "Build useful tools fast", icon: "🤖" },
          { value: "money", label: "Income / first IT job", desc: "Build solid fundamentals", icon: "💼" },
          { value: "fun", label: "For fun & games", desc: "Level up logic and curiosity", icon: "🎮" }
        ]
      },
      {
        id: "daily",
        title: "How many minutes a day can you practice?",
        subtitle: "Small daily steps beat cramming once a month.",
        options: [
          { value: 5, label: "5 minutes", desc: "Light pace before sleep", icon: "☕" },
          { value: 10, label: "10 minutes", desc: "Best balance", icon: "🔥" },
          { value: 15, label: "15+ minutes", desc: "Fast progress", icon: "💎" }
        ]
      }
    ],
    placementQuiz: [
      {
        id: "pq1",
        prompt: "What does this code print?",
        code: "x = 2\nprint(x + 3 * 2)",
        options: ["10", "8", "12", "Error"],
        answer: 1,
        explain: "Multiplication comes first: 3 * 2 = 6, then 2 + 6 = 8."
      },
      {
        id: "pq2",
        prompt: "What is fruits[1]?",
        code: "fruits = ['apple', 'banana', 'kiwi']\nprint(fruits[1])",
        options: ["apple", "banana", "kiwi", "IndexError"],
        answer: 1,
        explain: "Python indexing starts at 0, so [1] is the second item."
      }
    ],
    modules: [
      {
        id: "m1",
        title: "First steps",
        subtitle: "print(), variables & data types",
        icon: "🐍",
        lessons: [
          {
            id: "m1_l1",
            title: "Your first print()",
            xp: 20,
            theory: {
              heading: "Making Python talk",
              text: "The print() function shows text or numbers on screen. Text must always be wrapped in single '...' or double \"...\" quotes.",
              code: "print(\"Hello, SnayPy!\")\nprint(2026)",
              tip: "Numbers don't need quotes. Putting quotes around a number turns it into text (a string)."
            },
            tasks: [
              {
                type: "choice",
                prompt: "What does this code print?",
                code: "print(\"Python\" + \" 3\")",
                options: ["Python 3", "Python3", "Error", "\"Python\" + \" 3\""],
                answer: 0,
                explain: "The + operator joins two strings. The space inside \" 3\" is preserved."
              },
              {
                type: "builder",
                prompt: "Assemble the command that prints Hello:",
                tokens: ["print", "(", "\"Hello\"", ")", "echo", "{"],
                answerTokens: ["print", "(", "\"Hello\"", ")"],
                explain: "In Python, output is always done with print(...) using parentheses."
              },
              {
                type: "choice",
                prompt: "Find the line with a bug:",
                options: ["print(\"Okay\")", "print('Okay')", "print(Okay)", "print(42)"],
                answer: 2,
                explain: "Without quotes, Python thinks Okay is a variable name, not text."
              }
            ]
          },
          {
            id: "m1_l2",
            title: "Variables & types",
            xp: 25,
            theory: {
              heading: "Boxes for your data",
              text: "A variable stores a value for later. Main types: str (text), int (whole number), float (decimal), bool (True/False).",
              code: "name = \"Alex\"\nage = 19\nis_online = True\nprint(name, age)",
              tip: "Use lowercase English names separated by _ (snake_case)."
            },
            tasks: [
              {
                type: "choice",
                prompt: "What is the type of 3.14?",
                code: "pi = 3.14",
                options: ["int", "str", "float", "bool"],
                answer: 2,
                explain: "Numbers with a decimal point have type float in Python."
              },
              {
                type: "choice",
                prompt: "What does this code print?",
                code: "score = 10\nscore = score + 5\nprint(score)",
                options: ["10", "15", "5", "score + 5"],
                answer: 1,
                explain: "Python reads 10, adds 5, and stores 15 back into score."
              },
              {
                type: "builder",
                prompt: "Create variable level with value 1:",
                tokens: ["level", "=", "1", "==", "int", ":"],
                answerTokens: ["level", "=", "1"],
                explain: "Single = assigns a value. Double == compares two values."
              }
            ]
          }
        ]
      },
      {
        id: "m2",
        title: "Logic & conditions",
        subtitle: "if, elif, else & comparisons",
        icon: "🧠",
        lessons: [
          {
            id: "m2_l1",
            title: "Decisions with if / else",
            xp: 30,
            theory: {
              heading: "How programs make choices",
              text: "if checks a condition. If it's True, the indented code (4 spaces) runs. Otherwise the else branch runs.",
              code: "age = 18\nif age >= 18:\n    print(\"Access granted\")\nelse:\n    print(\"Too early\")",
              tip: "Don't forget the colon : after if, elif, and else, plus indentation on the next line!"
            },
            tasks: [
              {
                type: "choice",
                prompt: "What does this code print?",
                code: "temp = 5\nif temp > 10:\n    print(\"Warm\")\nelse:\n    print(\"Cool\")",
                options: ["Warm", "Cool", "Nothing", "Error"],
                answer: 1,
                explain: "5 is not greater than 10, so the else block runs."
              },
              {
                type: "choice",
                prompt: "Which operator checks if two values are equal?",
                options: ["=", "==", "!=", "=>"],
                answer: 1,
                explain: "== checks equality, while = assigns a value."
              },
              {
                type: "builder",
                prompt: "Build the condition: if x equals 10:",
                tokens: ["if", "x", "==", "10", ":", "=", ";"],
                answerTokens: ["if", "x", "==", "10", ":"],
                explain: "Write if, the condition with ==, and a colon : at the end."
              }
            ]
          },
          {
            id: "m2_l2",
            title: "Multiple rules: elif & and/or",
            xp: 30,
            theory: {
              heading: "Combining conditions",
              text: "elif checks another condition. and requires both sides to be True, while or requires at least one.",
              code: "xp = 120\nstreak = 7\nif xp >= 100 and streak >= 5:\n    print(\"Badge!\")\nelif xp >= 50:\n    print(\"Nice start\")",
              tip: "In an if/elif/else chain, only the FIRST True branch runs."
            },
            tasks: [
              {
                type: "choice",
                prompt: "What is the result?",
                code: "print(True and False)",
                options: ["True", "False", "1", "Error"],
                answer: 1,
                explain: "For and, BOTH sides must be True."
              },
              {
                type: "choice",
                prompt: "What does this code print?",
                code: "n = 7\nif n > 10:\n    print(\"A\")\nelif n > 5:\n    print(\"B\")\nelse:\n    print(\"C\")",
                options: ["A", "B", "C", "B and C"],
                answer: 1,
                explain: "7 > 10 is False, 7 > 5 is True, so B prints and checking stops."
              }
            ]
          }
        ]
      },
      {
        id: "m3",
        title: "Loops & lists",
        subtitle: "for, range(), while & list",
        icon: "🔁",
        lessons: [
          {
            id: "m3_l1",
            title: "Lists (list)",
            xp: 35,
            theory: {
              heading: "Many values in one variable",
              text: "A list stores items inside square brackets [...]. Indexing starts at 0. .append() adds an item to the end.",
              code: "skills = [\"Python\", \"SQL\"]\nskills.append(\"Bots\")\nprint(skills[0])  # Python\nprint(len(skills))  # 3",
              tip: "len(list) quickly tells you how many items are inside."
            },
            tasks: [
              {
                type: "choice",
                prompt: "What does this code print?",
                code: "nums = [10, 20, 30]\nprint(nums[-1])",
                options: ["10", "20", "30", "Error"],
                answer: 2,
                explain: "Index -1 always points to the last item in a Python list."
              },
              {
                type: "builder",
                prompt: "Add 'JS' to the end of list langs:",
                tokens: ["langs", ".append", "(", "'JS'", ")", ".push"],
                answerTokens: ["langs", ".append", "(", "'JS'", ")"],
                explain: "Python lists use .append() to add an element."
              }
            ]
          },
          {
            id: "m3_l2",
            title: "for loop & range()",
            xp: 35,
            theory: {
              heading: "Stop repeating code by hand",
              text: "for repeats an action for each item. range(3) generates 0, 1, 2 (3 is excluded).",
              code: "for i in range(3):\n    print(\"Step\", i)",
              tip: "Need 1, 2, 3? Use range(1, 4)."
            },
            tasks: [
              {
                type: "choice",
                prompt: "How many times will \"Hi\" print?",
                code: "for i in range(4):\n    print(\"Hi\")",
                options: ["3", "4", "5", "Forever"],
                answer: 1,
                explain: "range(4) produces 0, 1, 2, 3 — exactly 4 iterations."
              },
              {
                type: "choice",
                prompt: "Which number prints LAST?",
                code: "for i in range(1, 5):\n    print(i)",
                options: ["3", "4", "5", "1"],
                answer: 1,
                explain: "The upper bound of range(1, 5) is excluded, so the last number is 4."
              }
            ]
          }
        ]
      },
      {
        id: "m4",
        title: "Functions & dicts",
        subtitle: "def, return & dict",
        icon: "🚀",
        lessons: [
          {
            id: "m4_l1",
            title: "Your own functions (def)",
            xp: 40,
            theory: {
              heading: "Reusable code blocks",
              text: "Functions are defined with def. They take parameters and send back a result using return.",
              code: "def double(n):\n    return n * 2\n\nprint(double(6))  # 12",
              tip: "return sends a value back to your code, while print() only displays it."
            },
            tasks: [
              {
                type: "choice",
                prompt: "What does this code print?",
                code: "def add(a, b):\n    return a + b\n\nprint(add(4, 7))",
                options: ["47", "11", "a + b", "None"],
                answer: 1,
                explain: "The function returns the sum of 4 and 7, which is 11."
              },
              {
                type: "builder",
                prompt: "Define function hello with no parameters:",
                tokens: ["def", "hello", "(", ")", ":", "func", ";"],
                answerTokens: ["def", "hello", "(", ")", ":"],
                explain: "Function definition syntax in Python: def name():"
              }
            ]
          },
          {
            id: "m4_l2",
            title: "Dictionaries (dict)",
            xp: 45,
            theory: {
              heading: "Key → value pairs",
              text: "Dictionaries are perfect for user profiles, settings, and Telegram bot data (JSON).",
              code: "user = {\n    \"name\": \"Anna\",\n    \"xp\": 150\n}\nprint(user[\"name\"])",
              tip: "Use user.get('key') instead of user['key'] to avoid errors when a key is missing."
            },
            tasks: [
              {
                type: "choice",
                prompt: "How do you read the 'xp' value?",
                code: "user = {'name': 'Max', 'xp': 90}",
                options: ["user[1]", "user['xp']", "user.xp()", "xp(user)"],
                answer: 1,
                explain: "Access dictionary values using their key inside square brackets."
              },
              {
                type: "choice",
                prompt: "What does user.get('level', 1) return if 'level' is missing?",
                options: ["Error", "None", "1", "0"],
                answer: 2,
                explain: "The second argument to .get() is the default value when the key isn't found."
              }
            ]
          }
        ]
      }
    ]
  },
  ru: {
    survey: [
      {
        id: "experience",
        title: "Знаешь ли ты уже что-то про Python?",
        subtitle: "Это поможет подобрать старт без лишней скуки.",
        options: [
          { value: "zero", label: "Полный ноль", desc: "Никогда не писал(а) код", icon: "🌱" },
          { value: "basic", label: "Немного знаю", desc: "Видел(а) print(), переменные или if", icon: "⚡" },
          { value: "mid", label: "Уже программировал(а)", desc: "Знаю циклы, списки или функции", icon: "🚀" }
        ]
      },
      {
        id: "goal",
        title: "Для чего тебе Python?",
        subtitle: "Подскажем, на какой практике сфокусироваться.",
        options: [
          { value: "bot", label: "Telegram-боты и автоматизация", desc: "Делать полезные штуки быстро", icon: "🤖" },
          { value: "money", label: "Заработок / первая работа в IT", desc: "Построить крепкую базу", icon: "💼" },
          { value: "fun", label: "Для себя и игр", desc: "Прокачать логику и интерес", icon: "🎮" }
        ]
      },
      {
        id: "daily",
        title: "Сколько минут в день готов(а) уделять?",
        subtitle: "Лучше стабильно понемногу, чем раз в месяц.",
        options: [
          { value: 5, label: "5 минут", desc: "Лёгкий темп перед сном", icon: "☕" },
          { value: 10, label: "10 минут", desc: "Оптимальный баланс", icon: "🔥" },
          { value: 15, label: "15+ минут", desc: "Быстрый прогресс", icon: "💎" }
        ]
      }
    ],
    placementQuiz: [
      {
        id: "pq1",
        prompt: "Что выведет этот код?",
        code: "x = 2\nprint(x + 3 * 2)",
        options: ["10", "8", "12", "Ошибка"],
        answer: 1,
        explain: "Сначала умножение: 3 * 2 = 6, потом 2 + 6 = 8."
      },
      {
        id: "pq2",
        prompt: "Чему равно fruits[1]?",
        code: "fruits = ['яблоко', 'банан', 'киви']\nprint(fruits[1])",
        options: ["яблоко", "банан", "киви", "Ошибка индекса"],
        answer: 1,
        explain: "В Python индексация начинается с 0, поэтому [1] — второй элемент."
      }
    ],
    modules: [
      {
        id: "m1",
        title: "Первые шаги",
        subtitle: "print(), переменные и типы данных",
        icon: "🐍",
        lessons: [
          {
            id: "m1_l1",
            title: "Твой первый print()",
            xp: 20,
            theory: {
              heading: "Как заставить Python говорить",
              text: "Функция print() выводит текст или числа на экран. Текст обязательно берётся в кавычки — одинарные '...' или двойные \"...\".",
              code: "print(\"Привет, SnayPy!\")\nprint(2026)",
              tip: "Числа пишутся без кавычек. Если взять число в кавычки — это уже будет текст (строка)."
            },
            tasks: [
              {
                type: "choice",
                prompt: "Что выведет этот код?",
                code: "print(\"Python\" + \" 3\")",
                options: ["Python 3", "Python3", "Ошибка", "\"Python\" + \" 3\""],
                answer: 0,
                explain: "Знак + склеивает две строки. Пробел внутри \" 3\" сохраняется."
              },
              {
                type: "builder",
                prompt: "Собери команду, которая выведет слово Привет:",
                tokens: ["print", "(", "\"Привет\"", ")", "echo", "{"],
                answerTokens: ["print", "(", "\"Привет\"", ")"],
                explain: "В Python вывод всегда делается через print(...) с круглыми скобками."
              },
              {
                type: "choice",
                prompt: "Найди строку с ошибкой:",
                options: ["print(\"Окей\")", "print('Окей')", "print(Окей)", "print(42)"],
                answer: 2,
                explain: "Без кавычек Python считает, что Окей — это имя переменной, а не текст."
              }
            ]
          },
          {
            id: "m1_l2",
            title: "Переменные и типы",
            xp: 25,
            theory: {
              heading: "Коробки для данных",
              text: "Переменная хранит значение, чтобы использовать его дальше. Основные типы: str (текст), int (целое число), float (дробное), bool (True/False).",
              code: "name = \"Олег\"\nage = 19\nis_online = True\nprint(name, age)",
              tip: "Имена переменных лучше писать на английском маленькими буквами через _ (snake_case)."
            },
            tasks: [
              {
                type: "choice",
                prompt: "Какой тип у значения 3.14?",
                code: "pi = 3.14",
                options: ["int", "str", "float", "bool"],
                answer: 2,
                explain: "Числа с точкой в Python имеют тип float."
              },
              {
                type: "choice",
                prompt: "Что выведет код?",
                code: "score = 10\nscore = score + 5\nprint(score)",
                options: ["10", "15", "5", "score + 5"],
                answer: 1,
                explain: "Python берёт старое значение 10, добавляет 5 и записывает 15 обратно в score."
              },
              {
                type: "builder",
                prompt: "Создай переменную level со значением 1:",
                tokens: ["level", "=", "1", "==", "int", ":"],
                answerTokens: ["level", "=", "1"],
                explain: "Одно = присваивает значение. Двойное == используется для сравнения."
              }
            ]
          }
        ]
      },
      {
        id: "m2",
        title: "Логика и условия",
        subtitle: "if, elif, else и сравнения",
        icon: "🧠",
        lessons: [
          {
            id: "m2_l1",
            title: "Решения через if / else",
            xp: 30,
            theory: {
              heading: "Как программа принимает решения",
              text: "Блок if проверяет условие. Если оно истинно (True), выполняется код с отступом (4 пробела). Иначе — ветка else.",
              code: "age = 18\nif age >= 18:\n    print(\"Доступ открыт\")\nelse:\n    print(\"Ещё рано\")",
              tip: "Не забывай двоеточие : после if, elif и else и отступ в следующей строке!"
            },
            tasks: [
              {
                type: "choice",
                prompt: "Что выведет код?",
                code: "temp = 5\nif temp > 10:\n    print(\"Тепло\")\nelse:\n    print(\"Прохладно\")",
                options: ["Тепло", "Прохладно", "Ничего", "Ошибка"],
                answer: 1,
                explain: "5 не больше 10, поэтому выполняется блок else."
              },
              {
                type: "choice",
                prompt: "Какой оператор проверяет равенство двух значений?",
                options: ["=", "==", "!=", "=>"],
                answer: 1,
                explain: "== проверяет равенство, а = просто записывает значение в переменную."
              },
              {
                type: "builder",
                prompt: "Собери условие: если x равно 10:",
                tokens: ["if", "x", "==", "10", ":", "=", ";"],
                answerTokens: ["if", "x", "==", "10", ":"],
                explain: "После if пишется условие с == и обязательное двоеточие в конце."
              }
            ]
          },
          {
            id: "m2_l2",
            title: "Несколько условий: elif и and/or",
            xp: 30,
            theory: {
              heading: "Комбинируем правила",
              text: "elif позволяет проверить дополнительное условие. Оператор and требует, чтобы оба условия были True, а or — хотя бы одно.",
              code: "xp = 120\nstreak = 7\nif xp >= 100 and streak >= 5:\n    print(\"Медаль!\")\nelif xp >= 50:\n    print(\"Хороший старт\")",
              tip: "В связке if/elif/else срабатывает только ПЕРВОЕ условие, которое оказалось True."
            },
            tasks: [
              {
                type: "choice",
                prompt: "Каким будет результат выражения?",
                code: "print(True and False)",
                options: ["True", "False", "1", "Ошибка"],
                answer: 1,
                explain: "Для and нужно, чтобы ОБЕ части были True."
              },
              {
                type: "choice",
                prompt: "Что выведет код?",
                code: "n = 7\nif n > 10:\n    print(\"A\")\nelif n > 5:\n    print(\"B\")\nelse:\n    print(\"C\")",
                options: ["A", "B", "C", "B и C"],
                answer: 1,
                explain: "7 > 10 — False, 7 > 5 — True, так что выводится B и проверка останавливается."
              }
            ]
          }
        ]
      },
      {
        id: "m3",
        title: "Циклы и списки",
        subtitle: "for, range(), while и list",
        icon: "🔁",
        lessons: [
          {
            id: "m3_l1",
            title: "Списки (list)",
            xp: 35,
            theory: {
              heading: "Много значений в одной переменной",
              text: "Список хранит элементы в квадратных скобках [...]. Нумерация (индексы) начинается с 0. Метод .append() добавляет элемент в конец.",
              code: "skills = [\"Python\", \"SQL\"]\nskills.append(\"Bots\")\nprint(skills[0])  # Python\nprint(len(skills))  # 3",
              tip: "len(список) быстро показывает, сколько элементов внутри."
            },
            tasks: [
              {
                type: "choice",
                prompt: "Что выведет код?",
                code: "nums = [10, 20, 30]\nprint(nums[-1])",
                options: ["10", "20", "30", "Ошибка"],
                answer: 2,
                explain: "Индекс -1 в Python всегда обращается к последнему элементу списка."
              },
              {
                type: "builder",
                prompt: "Добавь 'JS' в конец списка langs:",
                tokens: ["langs", ".append", "(", "'JS'", ")", ".push"],
                answerTokens: ["langs", ".append", "(", "'JS'", ")"],
                explain: "В Python для добавления элемента в список используется .append()."
              }
            ]
          },
          {
            id: "m3_l2",
            title: "Цикл for и range()",
            xp: 35,
            theory: {
              heading: "Не повторяй код вручную",
              text: "Цикл for повторяет действие для каждого элемента. range(3) даёт числа: 0, 1, 2 (тройка не включается).",
              code: "for i in range(3):\n    print(\"Шаг\", i)",
              tip: "Нужно 1, 2, 3? Используй range(1, 4)."
            },
            tasks: [
              {
                type: "choice",
                prompt: "Сколько раз выведется \"Hi\"?",
                code: "for i in range(4):\n    print(\"Hi\")",
                options: ["3", "4", "5", "Бесконечно"],
                answer: 1,
                explain: "range(4) генерирует 0, 1, 2, 3 — ровно 4 повторения."
              },
              {
                type: "choice",
                prompt: "Какое число напечатается ПОСЛЕДНИМ?",
                code: "for i in range(1, 5):\n    print(i)",
                options: ["3", "4", "5", "1"],
                answer: 1,
                explain: "Правая граница range(1, 5) не включается, поэтому последнее число — 4."
              }
            ]
          }
        ]
      },
      {
        id: "m4",
        title: "Функции и словари",
        subtitle: "def, return и dict",
        icon: "🚀",
        lessons: [
          {
            id: "m4_l1",
            title: "Свои функции (def)",
            xp: 40,
            theory: {
              heading: "Собираем код в готовые блоки",
              text: "Функция объявляется через def. Она может принимать параметры и возвращать результат через return.",
              code: "def double(n):\n    return n * 2\n\nprint(double(6))  # 12",
              tip: "return отдаёт значение обратно в код, а print() только показывает его человеку."
            },
            tasks: [
              {
                type: "choice",
                prompt: "Что выведет код?",
                code: "def add(a, b):\n    return a + b\n\nprint(add(4, 7))",
                options: ["47", "11", "a + b", "None"],
                answer: 1,
                explain: "Функция возвращает сумму чисел 4 и 7, то есть 11."
              },
              {
                type: "builder",
                prompt: "Объяви функцию hello без параметров:",
                tokens: ["def", "hello", "(", ")", ":", "func", ";"],
                answerTokens: ["def", "hello", "(", ")", ":"],
                explain: "Объявление функции в Python: def имя():"
              }
            ]
          },
          {
            id: "m4_l2",
            title: "Словари (dict)",
            xp: 45,
            theory: {
              heading: "Пары ключ → значение",
              text: "Словарь идеально подходит для профилей пользователей, настроек и данных в Telegram-ботах (JSON).",
              code: "user = {\n    \"name\": \"Аня\",\n    \"xp\": 150\n}\nprint(user[\"name\"])",
              tip: "Вместо user['key'] безопаснее писать user.get('key'), чтобы не поймать ошибку, если ключа нет."
            },
            tasks: [
              {
                type: "choice",
                prompt: "Как получить значение ключа 'xp'?",
                code: "user = {'name': 'Тарас', 'xp': 90}",
                options: ["user[1]", "user['xp']", "user.xp()", "xp(user)"],
                answer: 1,
                explain: "К значению словаря обращаются по имени ключа в квадратных скобках."
              },
              {
                type: "choice",
                prompt: "Что вернёт user.get('level', 1), если ключа 'level' нет?",
                options: ["Ошибку", "None", "1", "0"],
                answer: 2,
                explain: "Второй аргумент .get() — значение по умолчанию, если ключа не существует."
              }
            ]
          }
        ]
      }
    ]
  }
};
