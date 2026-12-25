(() => {
  "use strict";

  const STORAGE_KEY = "snaypy_state_v1";
  const MAX_HEARTS = 5;

  // Telegram WebApp SDK (працює і в Telegram, і у звичайному браузері)
  const tg = window.Telegram && window.Telegram.WebApp ? window.Telegram.WebApp : null;
  if (tg) {
    try {
      tg.ready();
      tg.expand();
      if (typeof tg.setHeaderColor === "function") tg.setHeaderColor("#0b1120");
      if (typeof tg.setBackgroundColor === "function") tg.setBackgroundColor("#0b1120");
    } catch (_) {
      // Ігноруємо обмеження старих версій клієнта
    }
  }

  function haptic(type) {
    try {
      if (!tg || !tg.HapticFeedback) return;
      if (type === "ok") tg.HapticFeedback.notificationOccurred("success");
      else if (type === "err") tg.HapticFeedback.notificationOccurred("error");
      else tg.HapticFeedback.impactOccurred("light");
    } catch (_) {}
  }

  // Дефолтний стан
  const defaultState = () => ({
    onboarded: false,
    levelLabel: "Новачок",
    goal: "bot",
    dailyMinutes: 10,
    xp: 0,
    streak: 0,
    lastActiveDate: "",
    hearts: MAX_HEARTS,
    completedLessons: [],
    correctAnswers: 0,
    totalAnswers: 0,
    pinHash: null, // SHA-256 hex (якщо користувач увімкнув PIN-захист)
    pinEnabled: false
  });

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== "object") return defaultState();
      return {
        ...defaultState(),
        ...parsed,
        completedLessons: Array.isArray(parsed.completedLessons) ? parsed.completedLessons : [],
        xp: Number.isFinite(parsed.xp) ? Math.max(0, parsed.xp) : 0,
        streak: Number.isFinite(parsed.streak) ? Math.max(0, parsed.streak) : 0,
        hearts: Number.isFinite(parsed.hearts) ? Math.min(MAX_HEARTS, Math.max(0, parsed.hearts)) : MAX_HEARTS
      };
    } catch (_) {
      return defaultState();
    }
  }

  let state = loadState();

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {
      showToast("Не вдалося зберегти прогрес локально");
    }
  }

  function todayStr() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }

  function bumpStreak() {
    const today = todayStr();
    if (state.lastActiveDate === today) return;
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yStr = `${yesterday.getFullYear()}-${String(yesterday.getMonth() + 1).padStart(2, "0")}-${String(yesterday.getDate()).padStart(2, "0")}`;
    state.streak = state.lastActiveDate === yStr ? state.streak + 1 : 1;
    state.lastActiveDate = today;
  }

  function getUserName() {
    const u = tg && tg.initDataUnsafe && tg.initDataUnsafe.user;
    if (u && typeof u.first_name === "string" && u.first_name.trim()) {
      return u.first_name.trim().slice(0, 32);
    }
    return "Учень SnayPy";
  }

  // Безпечний SHA-256 для PIN-коду
  async function hashPin(pin) {
    if (window.crypto && window.crypto.subtle) {
      const enc = new TextEncoder().encode(`snaypy:${pin}`);
      const buf = await window.crypto.subtle.digest("SHA-256", enc);
      return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, "0")).join("");
    }
    // Фолбек якщо відкрито без HTTPS
    let h = 5381;
    const s = `snaypy:${pin}`;
    for (let i = 0; i < s.length; i++) h = ((h << 5) + h) ^ s.charCodeAt(i);
    return (h >>> 0).toString(16);
  }

  // Безпечний DOM-хелпер (ніякого innerHTML з користувацьким вводом)
  function el(tag, attrs = {}, ...children) {
    const node = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v === null || v === undefined || v === false) continue;
      if (k === "class") node.className = v;
      else if (k === "text") node.textContent = v;
      else if (k.startsWith("on") && typeof v === "function") node.addEventListener(k.slice(2).toLowerCase(), v);
      else node.setAttribute(k, v === true ? "" : String(v));
    }
    for (const ch of children.flat()) {
      if (ch === null || ch === undefined || ch === false) continue;
      node.appendChild(typeof ch === "string" ? document.createTextNode(ch) : ch);
    }
    return node;
  }

  // Безпечна підсвітка синтаксису Python через textContent
  function renderCodeBox(codeText) {
    const box = el("pre", { class: "code-box" });
    const lines = String(codeText || "").split("\n");
    const keywords = new Set(["def", "return", "if", "elif", "else", "for", "in", "while", "and", "or", "not", "True", "False", "None"]);
    const builtins = new Set(["print", "range", "len", "int", "str", "float"]);

    lines.forEach((line, li) => {
      const commentIdx = line.indexOf("#");
      const codePart = commentIdx >= 0 ? line.slice(0, commentIdx) : line;
      const commentPart = commentIdx >= 0 ? line.slice(commentIdx) : "";

      const regex = /("[^"]*"|'[^']*'|\b\d+(?:\.\d+)?\b|\b[A-Za-z_]\w*\b)/g;
      let lastIndex = 0;
      let match;
      while ((match = regex.exec(codePart)) !== null) {
        if (match.index > lastIndex) {
          box.appendChild(document.createTextNode(codePart.slice(lastIndex, match.index)));
        }
        const tok = match[0];
        let cls = "";
        if (tok.startsWith("\"") || tok.startsWith("'")) cls = "tok-str";
        else if (/^\d/.test(tok)) cls = "tok-num";
        else if (keywords.has(tok)) cls = "tok-kw";
        else if (builtins.has(tok)) cls = "tok-fn";
        box.appendChild(cls ? el("span", { class: cls, text: tok }) : document.createTextNode(tok));
        lastIndex = regex.lastIndex;
      }
      if (lastIndex < codePart.length) {
        box.appendChild(document.createTextNode(codePart.slice(lastIndex)));
      }
      if (commentPart) {
        box.appendChild(el("span", { class: "tok-cm", text: commentPart }));
      }
      if (li < lines.length - 1) box.appendChild(document.createTextNode("\n"));
    });
    return box;
  }

  function mascotSvg() {
    const ns = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", "0 0 80 80");
    svg.setAttribute("width", "62");
    svg.setAttribute("height", "62");
    const path = (d, fill, stroke, sw) => {
      const p = document.createElementNS(ns, "path");
      p.setAttribute("d", d);
      if (fill) p.setAttribute("fill", fill);
      if (stroke) {
        p.setAttribute("stroke", stroke);
        p.setAttribute("stroke-width", sw || "5");
        p.setAttribute("stroke-linecap", "round");
        p.setAttribute("stroke-linejoin", "round");
      }
      return p;
    };
    const circle = (cx, cy, r, fill) => {
      const c = document.createElementNS(ns, "circle");
      c.setAttribute("cx", cx);
      c.setAttribute("cy", cy);
      c.setAttribute("r", r);
      c.setAttribute("fill", fill);
      return c;
    };
    svg.appendChild(path("M20 56 C18 38, 38 36, 40 24 C42 12, 60 12, 60 24 C60 36, 42 40, 42 52 C42 62, 58 64, 62 56", "none", "#22c55e", "9"));
    svg.appendChild(path("M20 56 C18 38, 38 36, 40 24 C42 12, 58 12, 60 22", "none", "#38bdf8", "4"));
    svg.appendChild(circle("53", "21", "3.2", "#0b1120"));
    svg.appendChild(circle("54", "20", "1.1", "#f8fafc"));
    svg.appendChild(path("M63 23 L70 20 M63 23 L70 27", "none", "#f43f5e", "2.5"));
    return svg;
  }

  // Елементи оболонки
  const root = document.getElementById("screen-root");
  const topBar = document.getElementById("top-bar");
  const bottomNav = document.getElementById("bottom-nav");
  const statStreak = document.getElementById("stat-streak");
  const statXp = document.getElementById("stat-xp");
  const statHearts = document.getElementById("stat-hearts");
  const toastEl = document.getElementById("toast");

  let toastTimer = null;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.add("hidden"), 2300);
  }

  function updateHeader() {
    statStreak.textContent = String(state.streak);
    statXp.textContent = String(state.xp);
    statHearts.textContent = String(state.hearts);
  }

  let currentTab = "learn";
  function setChromeVisible(visible) {
    topBar.classList.toggle("hidden", !visible);
    bottomNav.classList.toggle("hidden", !visible);
    if (visible) updateHeader();
  }

  function setActiveNav(tab) {
    currentTab = tab;
    bottomNav.querySelectorAll(".nav-btn").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.tab === tab);
    });
  }

  function mount(node) {
    root.innerHTML = "";
    root.appendChild(node);
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  // =========================
  // PIN LOCK OVERLAY
  // =========================
  const pinOverlay = document.getElementById("pin-overlay");
  const pinTitle = document.getElementById("pin-title");
  const pinSubtitle = document.getElementById("pin-subtitle");
  const pinDots = document.getElementById("pin-dots");
  const pinError = document.getElementById("pin-error");
  const pinPad = document.getElementById("pin-pad");

  let pinMode = null; // "unlock" | "set" | "confirm"
  let pinBuffer = "";
  let pinTempFirst = "";
  let pinCallback = null;

  function updatePinDots() {
    Array.from(pinDots.children).forEach((dot, i) => {
      dot.classList.toggle("filled", i < pinBuffer.length);
    });
  }

  function openPinModal(mode, subtitle, onDone) {
    pinMode = mode;
    pinBuffer = "";
    pinTempFirst = "";
    pinCallback = onDone || null;
    pinError.textContent = "";
    pinTitle.textContent = mode === "unlock" ? "Введи PIN-код" : "Створи 4-значний PIN";
    pinSubtitle.textContent = subtitle || "Захист твого прогресу SnayPy";
    pinOverlay.querySelector('[data-action="cancel"]').style.visibility = mode === "unlock" ? "hidden" : "visible";
    updatePinDots();
    pinOverlay.classList.remove("hidden");
  }

  function closePinModal() {
    pinOverlay.classList.add("hidden");
    pinMode = null;
    pinBuffer = "";
    pinTempFirst = "";
  }

  pinPad.addEventListener("click", async (e) => {
    const btn = e.target.closest("button");
    if (!btn || !pinMode) return;
    haptic("tap");
    const digit = btn.dataset.digit;
    const action = btn.dataset.action;

    if (action === "cancel") {
      closePinModal();
      return;
    }
    if (action === "back") {
      pinBuffer = pinBuffer.slice(0, -1);
      pinError.textContent = "";
      updatePinDots();
      return;
    }
    if (digit !== undefined && pinBuffer.length < 4) {
      pinBuffer += digit;
      updatePinDots();
    }
    if (pinBuffer.length !== 4) return;

    const hashed = await hashPin(pinBuffer);
    if (pinMode === "unlock") {
      if (hashed === state.pinHash) {
        haptic("ok");
        const cb = pinCallback;
        closePinModal();
        if (cb) cb();
      } else {
        haptic("err");
        pinError.textContent = "Невірний PIN-код. Спробуй ще.";
        pinBuffer = "";
        updatePinDots();
      }
    } else if (pinMode === "set") {
      pinTempFirst = pinBuffer;
      pinBuffer = "";
      pinMode = "confirm";
      pinTitle.textContent = "Повтори PIN-код";
      pinSubtitle.textContent = "Щоб точно не помилитись";
      pinError.textContent = "";
      updatePinDots();
    } else if (pinMode === "confirm") {
      if (pinBuffer === pinTempFirst) {
        state.pinHash = hashed;
        state.pinEnabled = true;
        saveState();
        haptic("ok");
        showToast("PIN-захист увімкнено 🔒");
        const cb = pinCallback;
        closePinModal();
        if (cb) cb();
      } else {
        haptic("err");
        pinError.textContent = "Коди не збігаються. Почнемо знову.";
        pinBuffer = "";
        pinTempFirst = "";
        pinMode = "set";
        pinTitle.textContent = "Створи 4-значний PIN";
        updatePinDots();
      }
    }
  });

  // =========================
  // WELCOME & ONBOARDING
  // =========================
  function renderWelcome() {
    setChromeVisible(false);
    const view = el("div", { class: "stack" },
      el("div", { class: "hero-wrap" },
        el("div", { class: "mascot-badge" }, mascotSvg()),
        el("h1", { class: "hero-title" }, "Snay", el("span", { class: "accent", text: "Py" })),
        el("p", { class: "hero-sub", text: "Вчи Python по 5–10 хвилин на день прямо в Telegram. Коротка теорія, одразу практика й прокачка." })
      ),
      el("div", { class: "feature-list" },
        el("div", { class: "feature-row" },
          el("div", { class: "feature-icon", text: "🧭" }),
          el("div", {}, el("strong", { text: "Опитування на старті" }), el("div", { class: "small", text: "Підберемо рівень під твої знання" }))
        ),
        el("div", { class: "feature-row" },
          el("div", { class: "feature-icon", text: "🧩" }),
          el("div", {}, el("strong", { text: "Практика і закріплення" }), el("div", { class: "small", text: "Збирання коду, задачі та пояснення" }))
        ),
        el("div", { class: "feature-row" },
          el("div", { class: "feature-icon", text: "🔒" }),
          el("div", {}, el("strong", { text: "Безпечний режим" }), el("div", { class: "small", text: "Локальний PIN-захист і жодного небезпечного eval()" }))
        )
      ),
      el("button", { class: "btn btn-primary", type: "button", onClick: () => startSurvey() }, "Почати знайомство →")
    );
    mount(view);
  }

  function startSurvey() {
    let step = 0;
    const answers = {};

    function drawStep() {
      const q = SNAYPY_SURVEY[step];
      const pct = Math.round(((step + 1) / (SNAYPY_SURVEY.length + 1)) * 100);
      const wrap = el("div", { class: "stack" },
        el("div", { class: "row-between" },
          el("button", {
            class: "back-btn",
            type: "button",
            onClick: () => (step === 0 ? renderWelcome() : (step--, drawStep()))
          }, "← Назад"),
          el("span", { class: "small", text: `Крок ${step + 1} з ${SNAYPY_SURVEY.length}` })
        ),
        el("div", { class: "progress-track" }, el("div", { class: "progress-fill", style: `width:${pct}%` })),
        el("div", { class: "stack-sm" },
          el("h2", { text: q.title }),
          el("p", { class: "muted", text: q.subtitle })
        ),
        el("div", { class: "option-list" },
          q.options.map(opt =>
            el("button", {
              class: "option-btn" + (answers[q.id] === opt.value ? " selected" : ""),
              type: "button",
              onClick: () => {
                haptic("tap");
                answers[q.id] = opt.value;
                if (step < SNAYPY_SURVEY.length - 1) {
                  step++;
                  drawStep();
                } else {
                  if (answers.experience === "zero") {
                    finishOnboarding(answers, 0);
                  } else {
                    startPlacementQuiz(answers);
                  }
                }
              }
            },
              el("span", { class: "feature-icon", text: opt.icon }),
              el("span", {},
                el("span", { text: opt.label }),
                el("span", { class: "opt-desc", text: opt.desc })
              )
            )
          )
        )
      );
      mount(wrap);
    }
    drawStep();
  }

  function startPlacementQuiz(surveyAnswers) {
    let idx = 0;
    let score = 0;
    let selected = null;

    function drawQ() {
      const q = SNAYPY_PLACEMENT_QUIZ[idx];
      const wrap = el("div", { class: "stack" },
        el("div", { class: "row-between" },
          el("span", { class: "badge badge-blue", text: "Міні-перевірка рівня" }),
          el("span", { class: "small", text: `${idx + 1} / ${SNAYPY_PLACEMENT_QUIZ.length}` })
        ),
        el("h2", { text: q.prompt }),
        renderCodeBox(q.code),
        el("div", { class: "option-list" },
          q.options.map((opt, oi) =>
            el("button", {
              class: "option-btn" + (selected === oi ? " selected" : ""),
              type: "button",
              onClick: () => {
                haptic("tap");
                selected = oi;
                drawQ();
              }
            },
              el("span", { class: "opt-key", text: String.fromCharCode(65 + oi) }),
              el("span", { text: opt })
            )
          )
        ),
        el("button", {
          class: "btn btn-primary",
          type: "button",
          disabled: selected === null,
          onClick: () => {
            if (selected === q.answer) score++;
            selected = null;
            if (idx < SNAYPY_PLACEMENT_QUIZ.length - 1) {
              idx++;
              drawQ();
            } else {
              finishOnboarding(surveyAnswers, score);
            }
          }
        }, idx === SNAYPY_PLACEMENT_QUIZ.length - 1 ? "Отримати мій план →" : "Далі →")
      );
      mount(wrap);
    }
    drawQ();
  }

  function finishOnboarding(surveyAnswers, quizScore) {
    let level = "Новачок";
    let unlockFirstModule = false;
    if (surveyAnswers.experience !== "zero" && quizScore >= 2) {
      level = "Впевнений старт";
      unlockFirstModule = true;
    } else if (surveyAnswers.experience !== "zero" && quizScore === 1) {
      level = "Базовий";
    }

    state.onboarded = true;
    state.levelLabel = level;
    state.goal = surveyAnswers.goal || "bot";
    state.dailyMinutes = Number(surveyAnswers.daily) || 10;
    if (unlockFirstModule && !state.completedLessons.includes("m1_l1")) {
      state.completedLessons.push("m1_l1");
      state.xp += 20;
    }
    bumpStreak();
    saveState();
    haptic("ok");

    const wrap = el("div", { class: "stack" },
      el("div", { class: "card card-accent stack", style: "text-align:center;padding:28px 18px;" },
        el("div", { style: "font-size:48px;", text: "🎉" }),
        el("h2", { text: "План готовий!" }),
        el("p", { class: "muted", text: `Твій стартовий рівень: ${level}` }),
        el("div", { class: "row-between", style: "justify-content:center;gap:8px;flex-wrap:wrap;" },
          el("span", { class: "badge", text: `Ціль: ${state.dailyMinutes} хв/день` }),
          el("span", { class: "badge badge-blue", text: unlockFirstModule ? "1-й урок зараховано ⚡" : "Старт із нуля" })
        ),
        el("button", {
          class: "btn btn-primary",
          type: "button",
          onClick: () => {
            setChromeVisible(true);
            setActiveNav("learn");
            renderLearnTab();
          }
        }, "Перейти до курсу →")
      )
    );
    mount(wrap);
  }

  // =========================
  // LEARN TAB (ROADMAP)
  // =========================
  function getAllLessons() {
    const arr = [];
    for (const m of SNAYPY_MODULES) {
      for (const l of m.lessons) arr.push({ module: m, lesson: l });
    }
    return arr;
  }

  function renderLearnTab() {
    setChromeVisible(true);
    setActiveNav("learn");
    const all = getAllLessons();
    const doneCount = state.completedLessons.length;
    const totalPct = Math.round((doneCount / all.length) * 100);

    const wrap = el("div", { class: "stack" },
      el("div", { class: "card card-accent stack-sm" },
        el("div", { class: "level-banner" },
          el("div", {},
            el("div", { class: "small", text: `Привіт, ${getUserName()}` }),
            el("h2", { text: "Твій маршрут Python" })
          ),
          el("span", { class: "badge", text: state.levelLabel })
        ),
        el("div", { class: "row-between" },
          el("span", { class: "small", text: `Пройдено уроків: ${doneCount} з ${all.length}` }),
          el("span", { class: "small", text: `${totalPct}%` })
        ),
        el("div", { class: "progress-track" }, el("div", { class: "progress-fill", style: `width:${totalPct}%` }))
      ),
      el("div", { class: "module-list" },
        SNAYPY_MODULES.map((mod, mIdx) => {
          const prevModDone = mIdx === 0 || SNAYPY_MODULES[mIdx - 1].lessons.some(l => state.completedLessons.includes(l.id));
          return el("div", { class: "module-card" + (prevModDone ? "" : " locked") },
            el("div", { class: "module-head" },
              el("div", { class: "module-icon", text: mod.icon }),
              el("div", { style: "flex:1;" },
                el("h3", { text: mod.title }),
                el("div", { class: "small", text: mod.subtitle })
              ),
              el("span", { class: "small", text: prevModDone ? `${mod.lessons.filter(l => state.completedLessons.includes(l.id)).length}/${mod.lessons.length}` : "🔒" })
            ),
            el("div", { class: "stack-sm" },
              mod.lessons.map(lesson => {
                const isDone = state.completedLessons.includes(lesson.id);
                return el("button", {
                  class: "lesson-row" + (isDone ? " done" : ""),
                  type: "button",
                  onClick: () => {
                    haptic("tap");
                    if (!prevModDone) {
                      showToast("Спочатку пройди хоча б 1 урок попереднього модуля");
                      return;
                    }
                    openLessonTheory(lesson, mod);
                  }
                },
                  el("div", {},
                    el("div", { style: "font-weight:700;font-size:14px;", text: lesson.title }),
                    el("div", { class: "small", text: `+${lesson.xp} XP · ${lesson.tasks.length} вправи` })
                  ),
                  el("span", { class: "lesson-status", text: isDone ? "✅" : prevModDone ? "▶" : "🔒" })
                );
              })
            )
          );
        })
      )
    );
    mount(wrap);
  }

  // =========================
  // LESSON THEORY + TASKS
  // =========================
  function openLessonTheory(lesson, mod) {
    setChromeVisible(false);
    const view = el("div", { class: "stack" },
      el("div", { class: "row-between" },
        el("button", { class: "back-btn", type: "button", onClick: () => renderLearnTab() }, "← До курсу"),
        el("span", { class: "badge badge-blue", text: mod.title })
      ),
      el("div", { class: "card stack" },
        el("div", { class: "small", text: "МІКРО-ТЕОРІЯ" }),
        el("h2", { text: lesson.theory.heading }),
        el("p", { class: "muted", text: lesson.theory.text }),
        renderCodeBox(lesson.theory.code),
        el("div", { class: "feature-row", style: "background:rgba(56,189,248,0.08);border-color:rgba(56,189,248,0.28);" },
          el("span", { text: "💡" }),
          el("span", { class: "small", style: "color:#bae6fd;", text: lesson.theory.tip })
        )
      ),
      el("button", {
        class: "btn btn-primary",
        type: "button",
        onClick: () => runTaskSession(lesson.tasks, {
          title: lesson.title,
          xpReward: lesson.xp,
          lessonId: lesson.id,
          onExit: () => renderLearnTab()
        })
      }, "Закріпити на практиці →")
    );
    mount(view);
  }

  function runTaskSession(tasks, opts) {
    setChromeVisible(false);
    let idx = 0;
    let sessionCorrect = 0;
    let answered = false;
    let lastCorrect = false;
    let chosenIdx = null;
    let placedTokens = [];
    let usedIndices = new Set();

    function checkCurrent() {
      const task = tasks[idx];
      if (task.type === "choice") {
        lastCorrect = chosenIdx === task.answer;
      } else {
        const userSeq = placedTokens.join(" ");
        const rightSeq = task.answerTokens.join(" ");
        lastCorrect = userSeq === rightSeq;
      }
      answered = true;
      state.totalAnswers += 1;
      if (lastCorrect) {
        sessionCorrect += 1;
        state.correctAnswers += 1;
        haptic("ok");
      } else {
        state.hearts = Math.max(0, state.hearts - 1);
        haptic("err");
      }
      saveState();
      draw();
    }

    function nextOrFinish() {
      if (idx < tasks.length - 1) {
        idx++;
        answered = false;
        chosenIdx = null;
        placedTokens = [];
        usedIndices = new Set();
        draw();
      } else {
        finishSession();
      }
    }

    function finishSession() {
      bumpStreak();
      const firstTime = opts.lessonId && !state.completedLessons.includes(opts.lessonId);
      const earnedXp = opts.lessonId
        ? (firstTime ? opts.xpReward : Math.round(opts.xpReward / 2))
        : sessionCorrect * 10;

      if (firstTime) state.completedLessons.push(opts.lessonId);
      state.xp += earnedXp;
      if (state.hearts === 0) state.hearts = 2; // М'яке відновлення після завершення
      saveState();
      haptic("ok");

      const wrap = el("div", { class: "stack" },
        el("div", { class: "card card-accent stack", style: "text-align:center;padding:28px 18px;" },
          el("div", { style: "font-size:50px;", text: sessionCorrect === tasks.length ? "🏆" : "✨" }),
          el("h2", { text: sessionCorrect === tasks.length ? "Ідеально!" : "Чудова робота!" }),
          el("p", { class: "muted", text: `Правильних відповідей: ${sessionCorrect} з ${tasks.length}` }),
          el("div", { class: "row-between", style: "justify-content:center;gap:10px;" },
            el("span", { class: "badge", text: `+${earnedXp} XP` }),
            el("span", { class: "badge badge-amber", text: `🔥 Стрік: ${state.streak}` })
          ),
          el("button", { class: "btn btn-primary", type: "button", onClick: () => opts.onExit() }, "Продовжити →")
        )
      );
      mount(wrap);
    }

    function draw() {
      const task = tasks[idx];
      const pct = Math.round(((idx + (answered ? 1 : 0)) / tasks.length) * 100);

      const content = el("div", { class: "stack" },
        el("div", { class: "row-between" },
          el("button", { class: "back-btn", type: "button", onClick: () => opts.onExit() }, "✕ Вийти"),
          el("span", { class: "pill pill-hearts", text: `❤️ ${state.hearts}` })
        ),
        el("div", { class: "progress-track" }, el("div", { class: "progress-fill", style: `width:${pct}%` })),
        el("div", { class: "small", text: `${opts.title} · Питання ${idx + 1}/${tasks.length}` }),
        el("h2", { text: task.prompt }),
        task.code ? renderCodeBox(task.code) : null
      );

      if (task.type === "choice") {
        content.appendChild(
          el("div", { class: "option-list" },
            task.options.map((opt, oi) => {
              let cls = "option-btn";
              if (answered) {
                if (oi === task.answer) cls += " correct";
                else if (oi === chosenIdx) cls += " wrong";
              } else if (oi === chosenIdx) {
                cls += " selected";
              }
              return el("button", {
                class: cls,
                type: "button",
                disabled: answered,
                onClick: () => {
                  haptic("tap");
                  chosenIdx = oi;
                  draw();
                }
              },
                el("span", { class: "opt-key", text: String.fromCharCode(65 + oi) }),
                el("span", { text: opt })
              );
            })
          )
        );
      } else {
        // Builder task
        content.appendChild(
          el("div", { class: "builder-zone" },
            placedTokens.length === 0
              ? el("span", { class: "small", text: "Натискай на блоки нижче, щоб зібрати рядок коду..." })
              : placedTokens.map((tok, ti) =>
                el("button", {
                  class: "chip-token placed",
                  type: "button",
                  disabled: answered,
                  onClick: () => {
                    haptic("tap");
                    placedTokens.splice(ti, 1);
                    const arr = Array.from(usedIndices);
                    arr.splice(ti, 1);
                    usedIndices = new Set(arr);
                    draw();
                  }
                }, tok)
              )
          )
        );
        content.appendChild(
          el("div", { class: "builder-bank" },
            task.tokens.map((tok, ti) =>
              el("button", {
                class: "chip-token",
                type: "button",
                disabled: answered || usedIndices.has(ti),
                onClick: () => {
                  haptic("tap");
                  placedTokens.push(tok);
                  usedIndices.add(ti);
                  draw();
                }
              }, tok)
            )
          )
        );
      }

      if (answered) {
        content.appendChild(
          el("div", { class: "feedback-box " + (lastCorrect ? "feedback-ok" : "feedback-bad") },
            el("strong", { text: lastCorrect ? "✅ Правильно!" : "⚠️ Майже! Ось розбір:" }),
            el("span", { text: task.explain })
          )
        );
        content.appendChild(
          el("button", { class: "btn btn-primary", type: "button", onClick: () => nextOrFinish() }, idx === tasks.length - 1 ? "Завершити →" : "Наступне питання →")
        );
      } else {
        const canCheck = task.type === "choice" ? chosenIdx !== null : placedTokens.length > 0;
        content.appendChild(
          el("button", { class: "btn btn-primary", type: "button", disabled: !canCheck, onClick: () => checkCurrent() }, "Перевірити")
        );
      }

      mount(content);
    }

    draw();
  }

  // =========================
  // PRACTICE TAB
  // =========================
  function renderPracticeTab() {
    setChromeVisible(true);
    setActiveNav("practice");

    const pool = [];
    for (const m of SNAYPY_MODULES) {
      for (const l of m.lessons) {
        for (const t of l.tasks) pool.push(t);
      }
    }

    const startSprint = () => {
      const shuffled = [...pool].sort(() => Math.random() - 0.5).slice(0, 5);
      runTaskSession(shuffled, {
        title: "Швидке закріплення",
        xpReward: 0,
        lessonId: null,
        onExit: () => renderPracticeTab()
      });
    };

    const wrap = el("div", { class: "stack" },
      el("h2", { text: "Практика й закріплення" }),
      el("p", { class: "muted", text: "Короткі тренування, щоб вивчене реально залишалося в голові." }),
      el("div", { class: "card card-accent stack" },
        el("div", { style: "font-size:34px;", text: "⚡" }),
        el("h3", { text: "Спринт на 2 хвилини" }),
        el("p", { class: "muted", text: "5 випадкових завдань із усіх модулів + пояснення кожної помилки." }),
        el("button", { class: "btn btn-primary", type: "button", onClick: () => { haptic("tap"); startSprint(); } }, "Запустити спринт")
      ),
      el("div", { class: "card stack-sm" },
        el("div", { class: "row-between" },
          el("strong", { text: "❤️ Відновлення життів" }),
          el("span", { class: "badge badge-amber", text: `${state.hearts} / ${MAX_HEARTS}` })
        ),
        el("p", { class: "small", text: "Помилки — це нормально. Натисни нижче, щоб відновити запас спроб для тренувань." }),
        el("button", {
          class: "btn btn-secondary btn-sm",
          type: "button",
          disabled: state.hearts >= MAX_HEARTS,
          onClick: () => {
            state.hearts = MAX_HEARTS;
            saveState();
            updateHeader();
            haptic("ok");
            showToast("Життя відновлено ❤️");
            renderPracticeTab();
          }
        }, "Відновити до 5")
      )
    );
    mount(wrap);
  }

  // =========================
  // PROFILE & SECURITY TAB
  // =========================
  function renderProfileTab() {
    setChromeVisible(true);
    setActiveNav("profile");
    const acc = state.totalAnswers > 0 ? Math.round((state.correctAnswers / state.totalAnswers) * 100) : 0;

    const wrap = el("div", { class: "stack" },
      el("div", { class: "card row-between" },
        el("div", { style: "display:flex;align-items:center;gap:12px;" },
          el("div", { class: "module-icon", text: "🐍" }),
          el("div", {},
            el("h3", { text: getUserName() }),
            el("div", { class: "small", text: `${state.levelLabel} · Ціль ${state.dailyMinutes} хв/день` })
          )
        ),
        el("span", { class: "badge badge-blue", text: `LVL ${Math.floor(state.xp / 100) + 1}` })
      ),
      el("div", { class: "stat-grid" },
        el("div", { class: "stat-tile" }, el("div", { class: "small", text: "Всього XP" }), el("div", { class: "stat-val accent", text: String(state.xp) })),
        el("div", { class: "stat-tile" }, el("div", { class: "small", text: "Стрік днів" }), el("div", { class: "stat-val", style: "color:#fbbf24;", text: `${state.streak} 🔥` })),
        el("div", { class: "stat-tile" }, el("div", { class: "small", text: "Уроків пройдено" }), el("div", { class: "stat-val", text: String(state.completedLessons.length) })),
        el("div", { class: "stat-tile" }, el("div", { class: "small", text: "Точність" }), el("div", { class: "stat-val", style: "color:#38bdf8;", text: `${acc}%` }))
      ),
      el("div", { class: "card stack-sm" },
        el("h3", { text: "🔒 Захист і налаштування" }),
        el("div", { class: "setting-row" },
          el("div", {},
            el("div", { style: "font-weight:700;font-size:14px;", text: "PIN-код при вході" }),
            el("div", { class: "small", text: "Зберігається лише у вигляді SHA-256 хешу" })
          ),
          el("button", {
            class: "switch" + (state.pinEnabled ? " on" : ""),
            type: "button",
            "aria-label": "Перемкнути PIN-захист",
            onClick: () => {
              if (state.pinEnabled) {
                state.pinEnabled = false;
                state.pinHash = null;
                saveState();
                showToast("PIN-захист вимкнено");
                renderProfileTab();
              } else {
                openPinModal("set", "Захист доступу до твого прогресу", () => renderProfileTab());
              }
            }
          })
        ),
        el("div", { class: "setting-row" },
          el("div", {},
            el("div", { style: "font-weight:700;font-size:14px;", text: "Пройти опитування заново" }),
            el("div", { class: "small", text: "Змінити рівень або щоденну ціль" })
          ),
          el("button", { class: "btn btn-secondary btn-sm", type: "button", onClick: () => startSurvey() }, "Оновити")
        ),
        el("div", { class: "setting-row" },
          el("div", {},
            el("div", { style: "font-weight:700;font-size:14px;", text: "Скинути прогрес" }),
            el("div", { class: "small", text: "Видалити всі бали та уроки" })
          ),
          el("button", {
            class: "btn btn-danger btn-sm",
            type: "button",
            onClick: () => {
              state = defaultState();
              saveState();
              showToast("Прогрес скинуто");
              renderWelcome();
            }
          }, "Скинути")
        )
      )
    );
    mount(wrap);
  }

  // Навігація нижнього меню
  bottomNav.addEventListener("click", (e) => {
    const btn = e.target.closest(".nav-btn");
    if (!btn) return;
    const tab = btn.dataset.tab;
    if (tab === currentTab) return;
    haptic("tap");
    if (tab === "learn") renderLearnTab();
    else if (tab === "practice") renderPracticeTab();
    else if (tab === "profile") renderProfileTab();
  });

  // Старт додатку
  function boot() {
    if (state.onboarded) renderLearnTab();
    else renderWelcome();
  }

  if (state.pinEnabled && state.pinHash) {
    renderWelcome();
    openPinModal("unlock", "Введи PIN для доступу до SnayPy", boot);
  } else {
    boot();
  }
})();
