(() => {
  "use strict";

  const STORAGE_KEY = "snaypy_state_v1";
  const MAX_HEARTS = 5;
  const SUPPORTED_LANGS = ["uk", "en", "ru"];

  // Реєструємо український контент із data.js
  SNAYPY_CONTENT.uk = {
    survey: SNAYPY_SURVEY,
    placementQuiz: SNAYPY_PLACEMENT_QUIZ,
    modules: SNAYPY_MODULES
  };

  // Telegram WebApp SDK (працює і в Telegram, і у звичайному браузері)
  const tg = window.Telegram && window.Telegram.WebApp ? window.Telegram.WebApp : null;
  if (tg) {
    try {
      tg.ready();
      tg.expand();
      if (typeof tg.setHeaderColor === "function") tg.setHeaderColor("#0b1120");
      if (typeof tg.setBackgroundColor === "function") tg.setBackgroundColor("#0b1120");
    } catch (_) {}
  }

  function haptic(type) {
    try {
      if (!tg || !tg.HapticFeedback) return;
      if (type === "ok") tg.HapticFeedback.notificationOccurred("success");
      else if (type === "err") tg.HapticFeedback.notificationOccurred("error");
      else tg.HapticFeedback.impactOccurred("light");
    } catch (_) {}
  }

  function detectLang() {
    const tgLang = tg && tg.initDataUnsafe && tg.initDataUnsafe.user && tg.initDataUnsafe.user.language_code;
    const raw = String(tgLang || navigator.language || "uk").toLowerCase();
    if (raw.startsWith("en")) return "en";
    if (raw.startsWith("ru")) return "ru";
    if (raw.startsWith("uk")) return "uk";
    return "uk";
  }

  // Дефолтний стан
  const defaultState = () => ({
    lang: detectLang(),
    onboarded: false,
    levelKey: "beginner", // beginner | basic | confident
    goal: "bot",
    dailyMinutes: 10,
    xp: 0,
    streak: 0,
    lastActiveDate: "",
    hearts: MAX_HEARTS,
    completedLessons: [],
    correctAnswers: 0,
    totalAnswers: 0,
    pinHash: null,
    pinEnabled: false
  });

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== "object") return defaultState();
      const lang = SUPPORTED_LANGS.includes(parsed.lang) ? parsed.lang : detectLang();
      let levelKey = parsed.levelKey;
      if (!["beginner", "basic", "confident"].includes(levelKey)) {
        if (parsed.levelLabel === "Базовий") levelKey = "basic";
        else if (parsed.levelLabel === "Впевнений старт") levelKey = "confident";
        else levelKey = "beginner";
      }
      return {
        ...defaultState(),
        ...parsed,
        lang,
        levelKey,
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

  function t() {
    return SNAYPY_UI[state.lang] || SNAYPY_UI.uk;
  }

  function content() {
    return SNAYPY_CONTENT[state.lang] || SNAYPY_CONTENT.uk;
  }

  function levelLabel() {
    const tr = t();
    if (state.levelKey === "confident") return tr.levelConfident;
    if (state.levelKey === "basic") return tr.levelBasic;
    return tr.levelBeginner;
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {
      showToast(t().saveError);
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
    return t().defaultUser;
  }

  // Безпечний SHA-256 для PIN-коду
  async function hashPin(pin) {
    if (window.crypto && window.crypto.subtle) {
      const enc = new TextEncoder().encode(`snaypy:${pin}`);
      const buf = await window.crypto.subtle.digest("SHA-256", enc);
      return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, "0")).join("");
    }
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

  function applyStaticChromeLang() {
    const tr = t();
    document.documentElement.lang = state.lang;
    document.title = tr.pageTitle;

    const streakPill = topBar.querySelector(".pill-streak");
    const xpPill = topBar.querySelector(".pill-xp");
    const heartsPill = topBar.querySelector(".pill-hearts");
    if (streakPill) streakPill.title = tr.streakTitle;
    if (xpPill) xpPill.title = tr.xpTitle;
    if (heartsPill) heartsPill.title = tr.heartsTitle;

    const map = { learn: tr.navLearn, practice: tr.navPractice, profile: tr.navProfile };
    bottomNav.querySelectorAll(".nav-btn").forEach(btn => {
      const lbl = btn.querySelector(".nav-label");
      if (lbl && map[btn.dataset.tab]) lbl.textContent = map[btn.dataset.tab];
    });
  }

  function setLang(code, rerenderFn) {
    if (!SUPPORTED_LANGS.includes(code) || state.lang === code) return;
    haptic("tap");
    state.lang = code;
    saveState();
    applyStaticChromeLang();
    if (typeof rerenderFn === "function") rerenderFn();
  }

  function langSwitcher(rerenderFn) {
    const labels = [
      { code: "uk", label: "UA" },
      { code: "en", label: "EN" },
      { code: "ru", label: "RU" }
    ];
    return el("div", { class: "lang-pills", role: "group", "aria-label": t().langLabel },
      labels.map(item =>
        el("button", {
          class: "lang-pill" + (state.lang === item.code ? " active" : ""),
          type: "button",
          text: item.label,
          onClick: () => setLang(item.code, rerenderFn)
        })
      )
    );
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
    applyStaticChromeLang();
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

  let pinMode = null;
  let pinBuffer = "";
  let pinTempFirst = "";
  let pinCallback = null;

  function updatePinDots() {
    Array.from(pinDots.children).forEach((dot, i) => {
      dot.classList.toggle("filled", i < pinBuffer.length);
    });
  }

  function openPinModal(mode, subtitle, onDone) {
    const tr = t();
    pinMode = mode;
    pinBuffer = "";
    pinTempFirst = "";
    pinCallback = onDone || null;
    pinError.textContent = "";
    pinTitle.textContent = mode === "unlock" ? tr.pinEnterTitle : tr.pinCreateTitle;
    pinSubtitle.textContent = subtitle || tr.pinDefaultSub;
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
    const tr = t();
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
        pinError.textContent = tr.pinWrong;
        pinBuffer = "";
        updatePinDots();
      }
    } else if (pinMode === "set") {
      pinTempFirst = pinBuffer;
      pinBuffer = "";
      pinMode = "confirm";
      pinTitle.textContent = tr.pinConfirmTitle;
      pinSubtitle.textContent = tr.pinConfirmSub;
      pinError.textContent = "";
      updatePinDots();
    } else if (pinMode === "confirm") {
      if (pinBuffer === pinTempFirst) {
        state.pinHash = hashed;
        state.pinEnabled = true;
        saveState();
        haptic("ok");
        showToast(tr.pinOn);
        const cb = pinCallback;
        closePinModal();
        if (cb) cb();
      } else {
        haptic("err");
        pinError.textContent = tr.pinMismatch;
        pinBuffer = "";
        pinTempFirst = "";
        pinMode = "set";
        pinTitle.textContent = tr.pinCreateTitle;
        updatePinDots();
      }
    }
  });

  // =========================
  // WELCOME & ONBOARDING
  // =========================
  function renderWelcome() {
    setChromeVisible(false);
    const tr = t();
    const view = el("div", { class: "stack" },
      el("div", { class: "lang-top-row" }, langSwitcher(renderWelcome)),
      el("div", { class: "hero-wrap" },
        el("div", { class: "mascot-badge" }, mascotSvg()),
        el("h1", { class: "hero-title" }, "Snay", el("span", { class: "accent", text: "Py" })),
        el("p", { class: "hero-sub", text: tr.heroSub })
      ),
      el("div", { class: "feature-list" },
        el("div", { class: "feature-row" },
          el("div", { class: "feature-icon", text: "🧭" }),
          el("div", {}, el("strong", { text: tr.featSurveyTitle }), el("div", { class: "small", text: tr.featSurveyDesc }))
        ),
        el("div", { class: "feature-row" },
          el("div", { class: "feature-icon", text: "🧩" }),
          el("div", {}, el("strong", { text: tr.featPracticeTitle }), el("div", { class: "small", text: tr.featPracticeDesc }))
        ),
        el("div", { class: "feature-row" },
          el("div", { class: "feature-icon", text: "🔒" }),
          el("div", {}, el("strong", { text: tr.featSafeTitle }), el("div", { class: "small", text: tr.featSafeDesc }))
        )
      ),
      el("button", { class: "btn btn-primary", type: "button", onClick: () => startSurvey() }, tr.startIntro)
    );
    mount(view);
  }

  function startSurvey() {
    let step = 0;
    const answers = {};

    function drawStep() {
      const tr = t();
      const survey = content().survey;
      const q = survey[step];
      const pct = Math.round(((step + 1) / (survey.length + 1)) * 100);
      const wrap = el("div", { class: "stack" },
        el("div", { class: "row-between" },
          el("button", {
            class: "back-btn",
            type: "button",
            onClick: () => (step === 0 ? renderWelcome() : (step--, drawStep()))
          }, tr.back),
          el("span", { class: "small", text: tr.stepOf(step + 1, survey.length) })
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
                if (step < survey.length - 1) {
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
      const tr = t();
      const quiz = content().placementQuiz;
      const q = quiz[idx];
      const wrap = el("div", { class: "stack" },
        el("div", { class: "row-between" },
          el("span", { class: "badge badge-blue", text: tr.placementBadge }),
          el("span", { class: "small", text: `${idx + 1} / ${quiz.length}` })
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
            if (idx < quiz.length - 1) {
              idx++;
              drawQ();
            } else {
              finishOnboarding(surveyAnswers, score);
            }
          }
        }, idx === quiz.length - 1 ? tr.getPlan : tr.next)
      );
      mount(wrap);
    }
    drawQ();
  }

  function finishOnboarding(surveyAnswers, quizScore) {
    let levelKey = "beginner";
    let unlockFirstModule = false;
    if (surveyAnswers.experience !== "zero" && quizScore >= 2) {
      levelKey = "confident";
      unlockFirstModule = true;
    } else if (surveyAnswers.experience !== "zero" && quizScore === 1) {
      levelKey = "basic";
    }

    state.onboarded = true;
    state.levelKey = levelKey;
    state.goal = surveyAnswers.goal || "bot";
    state.dailyMinutes = Number(surveyAnswers.daily) || 10;
    if (unlockFirstModule && !state.completedLessons.includes("m1_l1")) {
      state.completedLessons.push("m1_l1");
      state.xp += 20;
    }
    bumpStreak();
    saveState();
    haptic("ok");

    const tr = t();
    const wrap = el("div", { class: "stack" },
      el("div", { class: "card card-accent stack", style: "text-align:center;padding:28px 18px;" },
        el("div", { style: "font-size:48px;", text: "🎉" }),
        el("h2", { text: tr.planReady }),
        el("p", { class: "muted", text: tr.startLevel(levelLabel()) }),
        el("div", { class: "row-between", style: "justify-content:center;gap:8px;flex-wrap:wrap;" },
          el("span", { class: "badge", text: tr.goalBadge(state.dailyMinutes) }),
          el("span", { class: "badge badge-blue", text: unlockFirstModule ? tr.firstLessonCredited : tr.startFromZero })
        ),
        el("button", {
          class: "btn btn-primary",
          type: "button",
          onClick: () => {
            setChromeVisible(true);
            setActiveNav("learn");
            renderLearnTab();
          }
        }, tr.goToCourse)
      )
    );
    mount(wrap);
  }

  // =========================
  // LEARN TAB (ROADMAP)
  // =========================
  function getAllLessons() {
    const arr = [];
    for (const m of content().modules) {
      for (const l of m.lessons) arr.push({ module: m, lesson: l });
    }
    return arr;
  }

  function renderLearnTab() {
    setChromeVisible(true);
    setActiveNav("learn");
    const tr = t();
    const modules = content().modules;
    const all = getAllLessons();
    const doneCount = state.completedLessons.length;
    const totalPct = Math.round((doneCount / all.length) * 100);

    const wrap = el("div", { class: "stack" },
      el("div", { class: "card card-accent stack-sm" },
        el("div", { class: "level-banner" },
          el("div", {},
            el("div", { class: "small", text: tr.helloUser(getUserName()) }),
            el("h2", { text: tr.yourRoute })
          ),
          el("span", { class: "badge", text: levelLabel() })
        ),
        el("div", { class: "row-between" },
          el("span", { class: "small", text: tr.lessonsDone(doneCount, all.length) }),
          el("span", { class: "small", text: `${totalPct}%` })
        ),
        el("div", { class: "progress-track" }, el("div", { class: "progress-fill", style: `width:${totalPct}%` }))
      ),
      el("div", { class: "module-list" },
        modules.map((mod, mIdx) => {
          const prevModDone = mIdx === 0 || modules[mIdx - 1].lessons.some(l => state.completedLessons.includes(l.id));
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
                      showToast(tr.unlockPrevToast);
                      return;
                    }
                    openLessonTheory(lesson, mod);
                  }
                },
                  el("div", {},
                    el("div", { style: "font-weight:700;font-size:14px;", text: lesson.title }),
                    el("div", { class: "small", text: tr.lessonMeta(lesson.xp, lesson.tasks.length) })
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
    const tr = t();
    const view = el("div", { class: "stack" },
      el("div", { class: "row-between" },
        el("button", { class: "back-btn", type: "button", onClick: () => renderLearnTab() }, tr.backToCourse),
        el("span", { class: "badge badge-blue", text: mod.title })
      ),
      el("div", { class: "card stack" },
        el("div", { class: "small", text: tr.microTheory }),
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
      }, tr.toPractice)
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
        lastCorrect = placedTokens.join(" ") === task.answerTokens.join(" ");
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
      const tr = t();
      bumpStreak();
      const firstTime = opts.lessonId && !state.completedLessons.includes(opts.lessonId);
      const earnedXp = opts.lessonId
        ? (firstTime ? opts.xpReward : Math.round(opts.xpReward / 2))
        : sessionCorrect * 10;

      if (firstTime) state.completedLessons.push(opts.lessonId);
      state.xp += earnedXp;
      if (state.hearts === 0) state.hearts = 2;
      saveState();
      haptic("ok");

      const wrap = el("div", { class: "stack" },
        el("div", { class: "card card-accent stack", style: "text-align:center;padding:28px 18px;" },
          el("div", { style: "font-size:50px;", text: sessionCorrect === tasks.length ? "🏆" : "✨" }),
          el("h2", { text: sessionCorrect === tasks.length ? tr.perfect : tr.greatJob }),
          el("p", { class: "muted", text: tr.correctSummary(sessionCorrect, tasks.length) }),
          el("div", { class: "row-between", style: "justify-content:center;gap:10px;" },
            el("span", { class: "badge", text: `+${earnedXp} XP` }),
            el("span", { class: "badge badge-amber", text: tr.streakLabel(state.streak) })
          ),
          el("button", { class: "btn btn-primary", type: "button", onClick: () => opts.onExit() }, tr.continueBtn)
        )
      );
      mount(wrap);
    }

    function draw() {
      const tr = t();
      const task = tasks[idx];
      const pct = Math.round(((idx + (answered ? 1 : 0)) / tasks.length) * 100);

      const contentNode = el("div", { class: "stack" },
        el("div", { class: "row-between" },
          el("button", { class: "back-btn", type: "button", onClick: () => opts.onExit() }, tr.exit),
          el("span", { class: "pill pill-hearts", text: `❤️ ${state.hearts}` })
        ),
        el("div", { class: "progress-track" }, el("div", { class: "progress-fill", style: `width:${pct}%` })),
        el("div", { class: "small", text: tr.questionOf(opts.title, idx + 1, tasks.length) }),
        el("h2", { text: task.prompt }),
        task.code ? renderCodeBox(task.code) : null
      );

      if (task.type === "choice") {
        contentNode.appendChild(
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
        contentNode.appendChild(
          el("div", { class: "builder-zone" },
            placedTokens.length === 0
              ? el("span", { class: "small", text: tr.builderPlaceholder })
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
        contentNode.appendChild(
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
        contentNode.appendChild(
          el("div", { class: "feedback-box " + (lastCorrect ? "feedback-ok" : "feedback-bad") },
            el("strong", { text: lastCorrect ? tr.correctTitle : tr.wrongTitle }),
            el("span", { text: task.explain })
          )
        );
        contentNode.appendChild(
          el("button", { class: "btn btn-primary", type: "button", onClick: () => nextOrFinish() }, idx === tasks.length - 1 ? tr.finish : tr.nextQuestion)
        );
      } else {
        const canCheck = task.type === "choice" ? chosenIdx !== null : placedTokens.length > 0;
        contentNode.appendChild(
          el("button", { class: "btn btn-primary", type: "button", disabled: !canCheck, onClick: () => checkCurrent() }, tr.check)
        );
      }

      mount(contentNode);
    }

    draw();
  }

  // =========================
  // PRACTICE TAB
  // =========================
  function renderPracticeTab() {
    setChromeVisible(true);
    setActiveNav("practice");
    const tr = t();

    const pool = [];
    for (const m of content().modules) {
      for (const l of m.lessons) {
        for (const task of l.tasks) pool.push(task);
      }
    }

    const startSprint = () => {
      const shuffled = [...pool].sort(() => Math.random() - 0.5).slice(0, 5);
      runTaskSession(shuffled, {
        title: tr.sprintHeader,
        xpReward: 0,
        lessonId: null,
        onExit: () => renderPracticeTab()
      });
    };

    const wrap = el("div", { class: "stack" },
      el("h2", { text: tr.practiceTitle }),
      el("p", { class: "muted", text: tr.practiceSub }),
      el("div", { class: "card card-accent stack" },
        el("div", { style: "font-size:34px;", text: "⚡" }),
        el("h3", { text: tr.sprintTitle }),
        el("p", { class: "muted", text: tr.sprintDesc }),
        el("button", { class: "btn btn-primary", type: "button", onClick: () => { haptic("tap"); startSprint(); } }, tr.sprintStart)
      ),
      el("div", { class: "card stack-sm" },
        el("div", { class: "row-between" },
          el("strong", { text: tr.restoreTitle }),
          el("span", { class: "badge badge-amber", text: `${state.hearts} / ${MAX_HEARTS}` })
        ),
        el("p", { class: "small", text: tr.restoreDesc }),
        el("button", {
          class: "btn btn-secondary btn-sm",
          type: "button",
          disabled: state.hearts >= MAX_HEARTS,
          onClick: () => {
            state.hearts = MAX_HEARTS;
            saveState();
            updateHeader();
            haptic("ok");
            showToast(tr.heartsRestored);
            renderPracticeTab();
          }
        }, tr.restoreBtn)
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
    const tr = t();
    const acc = state.totalAnswers > 0 ? Math.round((state.correctAnswers / state.totalAnswers) * 100) : 0;

    const wrap = el("div", { class: "stack" },
      el("div", { class: "card row-between" },
        el("div", { style: "display:flex;align-items:center;gap:12px;" },
          el("div", { class: "module-icon", text: "🐍" }),
          el("div", {},
            el("h3", { text: getUserName() }),
            el("div", { class: "small", text: tr.profileGoalMeta(levelLabel(), state.dailyMinutes) })
          )
        ),
        el("span", { class: "badge badge-blue", text: `LVL ${Math.floor(state.xp / 100) + 1}` })
      ),
      el("div", { class: "stat-grid" },
        el("div", { class: "stat-tile" }, el("div", { class: "small", text: tr.statTotalXp }), el("div", { class: "stat-val accent", text: String(state.xp) })),
        el("div", { class: "stat-tile" }, el("div", { class: "small", text: tr.statStreak }), el("div", { class: "stat-val", style: "color:#fbbf24;", text: `${state.streak} 🔥` })),
        el("div", { class: "stat-tile" }, el("div", { class: "small", text: tr.statLessons }), el("div", { class: "stat-val", text: String(state.completedLessons.length) })),
        el("div", { class: "stat-tile" }, el("div", { class: "small", text: tr.statAccuracy }), el("div", { class: "stat-val", style: "color:#38bdf8;", text: `${acc}%` }))
      ),
      el("div", { class: "card stack-sm" },
        el("h3", { text: tr.settingsTitle }),
        el("div", { class: "setting-row" },
          el("div", {},
            el("div", { style: "font-weight:700;font-size:14px;", text: tr.langLabel }),
            el("div", { class: "small", text: tr.langDesc })
          ),
          langSwitcher(renderProfileTab)
        ),
        el("div", { class: "setting-row" },
          el("div", {},
            el("div", { style: "font-weight:700;font-size:14px;", text: tr.pinLabel }),
            el("div", { class: "small", text: tr.pinDesc })
          ),
          el("button", {
            class: "switch" + (state.pinEnabled ? " on" : ""),
            type: "button",
            "aria-label": tr.pinLabel,
            onClick: () => {
              if (state.pinEnabled) {
                state.pinEnabled = false;
                state.pinHash = null;
                saveState();
                showToast(tr.pinOff);
                renderProfileTab();
              } else {
                openPinModal("set", tr.pinSetSub, () => renderProfileTab());
              }
            }
          })
        ),
        el("div", { class: "setting-row" },
          el("div", {},
            el("div", { style: "font-weight:700;font-size:14px;", text: tr.retakeLabel }),
            el("div", { class: "small", text: tr.retakeDesc })
          ),
          el("button", { class: "btn btn-secondary btn-sm", type: "button", onClick: () => startSurvey() }, tr.retakeBtn)
        ),
        el("div", { class: "setting-row" },
          el("div", {},
            el("div", { style: "font-weight:700;font-size:14px;", text: tr.resetLabel }),
            el("div", { class: "small", text: tr.resetDesc })
          ),
          el("button", {
            class: "btn btn-danger btn-sm",
            type: "button",
            onClick: () => {
              const keepLang = state.lang;
              state = defaultState();
              state.lang = keepLang;
              saveState();
              showToast(tr.resetDone);
              renderWelcome();
            }
          }, tr.resetBtn)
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
    applyStaticChromeLang();
    if (state.onboarded) renderLearnTab();
    else renderWelcome();
  }

  if (state.pinEnabled && state.pinHash) {
    renderWelcome();
    openPinModal("unlock", t().pinUnlockSub, boot);
  } else {
    boot();
  }
})();
