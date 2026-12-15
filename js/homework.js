/* ============ Домашнее задание: персональные кабинеты учеников ============
   База учеников (PUPILS_HW) вынесена в js/pupils-data.js — она же используется
   в закрытой панели admin.html. Инструкция по редактированию — в начале того файла.
   6. Отметки «Выполнено» и счётчик «Поймал звук!» сохраняются отдельно для каждого кода.
   7. HW_CALENDAR — календарь домашних заданий внизу страницы:
      date — дата ГГГГ-ММ-ДД, title — название занятия, summary — темы занятия
      (темы через точку — каждая станет пунктом списка), current: true — текущее занятие.
*/
const PUPILS = window.PUPILS_HW || {};

const HW_CALENDAR = [
  {
    date: "2026-12-15",
    title: "Текущее задание",
    current: true,
    summary: "Речевой выдох «Плавный ветерок» (игра «Звёздная дорожка»), пальчиковая гимнастика, фонематический слух [С/З/Ш], когнитивные игры, артикуляционная гимнастика, автоматизация [С] (игра «Насос-шарик» + Занятие 9 с отметками) и [З] (игра «Комарик» + Занятие 5 с отметками: звонкие слоги, слова и предложения, вставка буквы з, стишок «Золотой закат», сюжетная картинка «найди ошибки»)."
  },
  {
    date: "2026-12-05",
    title: "Автоматизация [С] и [З]: занятия 9 и 4",
    summary: "Речевой выдох «Плавный ветерок» (игра «Звёздная дорожка»), пальчиковая гимнастика, фонематический слух [С/З/Ш], когнитивные игры, артикуляционная гимнастика, автоматизация [С] (игра «Насос-шарик» + Занятие 9 с отметками) и [З] (Занятие 4 с отметками + лист № 2), лексическая тема «Зимующие птицы»."
  }
];

(function () {
  const STORAGE_KEY = "florko_pupil_code";
  const BLOCK_COUNT = 9;

  const ADMIN_CODE = "ELENA2026";
  const ADMIN_PUPIL = {
    name: "Елена (логопед)",
    goal: "Тестовый режим",
    photoUrl: "",
    avatarIcon: "star",
    hwDate: "2026-12-15",
    hwGiven: true
  };
  let ADMIN_PARAM = false;
  try { ADMIN_PARAM = new URLSearchParams(window.location.search).get("admin") === "1"; } catch (e) {}
  let TEACHER_MODE = false;
  try { TEACHER_MODE = new URLSearchParams(window.location.search).get("mode") === "teacher"; } catch (e) {}
  let PUPIL_PARAM = "";
  try { PUPIL_PARAM = (new URLSearchParams(window.location.search).get("pupil") || "").trim(); } catch (e) {}

  const gateView = document.getElementById("gateView");
  const cabinetView = document.getElementById("cabinetView");
  const homeworkSection = document.querySelector(".homework");
  const loginForm = document.getElementById("loginForm");
  const codeInput = document.getElementById("pupilCode");
  const loginError = document.getElementById("loginError");
  const logoutBtn = document.getElementById("logoutBtn");
  const navPupilLink = document.getElementById("navPupil");

  const hwContent = document.getElementById("hwContent");
  const hwEmpty = document.getElementById("hwEmpty");
  const hwNav = document.getElementById("hwNav");
  const hwDiary = document.getElementById("hwDiary");
  const hwDiaryList = document.getElementById("hwDiaryList");
  const hwBackToDiary = document.getElementById("hwBackToDiary");
  const progressLabel = document.getElementById("progressLabel");
  const progressFill = document.getElementById("progressFill");
  const headProgress = document.querySelector(".pupil-head__progress");
  const pupilHead = document.querySelector(".pupil-head");
  const doneButtons = [1, 2, 3, 4, 5, 6, 7].map(function (n) { return document.getElementById("hwDone" + n); });
  const tabButtons = Array.prototype.slice.call(document.querySelectorAll("#hwNav .hw-tab"));
  const panels = [1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (n) { return document.getElementById("hwPanel" + n); });
  const REST_BLOCKS = panels.map(function (panel) { return !!(panel && (panel.querySelector(".hw-break") || panel.classList.contains("hw-panel--boltun"))); });
  let activeTab = 1;

  let currentCode = "";
  let currentPupil = null;

  function normalize(code) {
    return String(code).trim().replace(/\s+/g, " ").toUpperCase();
  }

  function lower(code) {
    return String(code).trim().replace(/\s+/g, " ").toLowerCase();
  }

  /* Коды общего дневника запуска речи: ЗАПУСК РЕЧИ / ЗАПУСК, ЭНДРЮ САБЕР / ЭНДРЮ, АЗОВ САША / САША.
     Берутся из словаря DIARIES в js/pupil-endryu.js; если старый кеш модуля его не отдал —
     используется резервный список ниже. Вход в любом регистре и с любыми пробелами. */
  const END_HW = window.ENDRYU_HW || {};
  const DIARY_HW = (window.ENDRYU_DIARIES || [
    { codes: ["ЗАПУСК РЕЧИ", "ЗАПУСК", "ЗАПУСКРЕЧИ"], title: "Дневник запуска речи", sub: "Персональная программа домашних игр" },
    { codes: ["ЭНДРЮ САБЕР", "ЭНДРЮ"], title: "Дневник Эндрю", sub: "Персональная программа домашних игр для Эндрю" },
    { codes: ["АЗОВ САША", "САША"], title: "Дневник Саши", sub: "Персональная программа домашних игр для Саши" }
  ]).map(function (d) {
    const p = {
      name: d.title,
      goal: d.sub,
      hwCode: String(d.codes[0]),
      hwId: END_HW.hwId || "2026-12-05",
      hwDate: END_HW.hwDate || "2026-12-05",
      avatarIcon: END_HW.avatarIcon || "star",
      hwGiven: true
    };
    const map = {};
    d.codes.forEach(function (c) { map[lower(c)] = p; });
    return map;
  });

  function findDiary(code) {
    const lk = lower(code);
    for (const m of DIARY_HW) if (m[lk]) return m[lk];
    return null;
  }

  function findPupil(code) {
    const key = normalize(code);
    if (!key) return null;
    if (key === ADMIN_CODE) return ADMIN_PUPIL;
    for (const saved in PUPILS) {
      if (normalize(saved) === key) return PUPILS[saved];
    }
    return findDiary(code);
  }

  function assignmentId(pupil) {
    const id = String((pupil && (pupil.hwId || pupil.hwDate)) || "").trim();
    return id || "no-date";
  }

  function currentAssignmentId() {
    return assignmentId(currentPupil || findPupil(currentCode));
  }

  function isTestView() {
    return TEACHER_MODE || currentCode === ADMIN_CODE;
  }

  function progressKey() {
    if (!currentCode) return "";
    const base = "florko_hw_progress_v2_" + currentCode + "_" + currentAssignmentId();
    return isTestView() ? "florko_test_" + base : base;
  }

  function loadProgress() {
    const key = progressKey();
    if (!key) return doneButtons.map(function () { return false; });
    let saved = [];
    try { saved = JSON.parse(localStorage.getItem(key) || "[]"); } catch (e) {}
    if (!Array.isArray(saved)) saved = [];
    return doneButtons.map(function (_, i) { return saved[i] === true; });
  }

  function saveProgress(state) {
    const key = progressKey();
    if (!key) return;
    try { localStorage.setItem(key, JSON.stringify(state)); } catch (e) {}
  }

  function updateProgressUI() {
    let done = 0;
    doneButtons.forEach(function (btn, i) {
      if (REST_BLOCKS[i]) return;
      if (btn && btn.getAttribute("aria-pressed") === "true") done += 1;
    });
    const pct = ACTIVE_COUNT ? Math.round((done / ACTIVE_COUNT) * 100) : 0;
    if (progressLabel) progressLabel.textContent = "Выполнено: " + done + " из " + ACTIVE_COUNT + " блоков · " + pct + "%";
    if (progressFill) progressFill.style.width = pct + "%";
  }

  const BLOCK_SHORT_NAMES = ["Выдох", "Пальчиковая", "Слух", "Когнитивка", "Артикуляция", "Звук", "Лексика"];
  // Порядок чипов прогресса = порядок верхних вкладок: Выдох, Пальчиковая, Слух,
  // Артикуляция, Звук, Лексика, Когнитивка (индексы блоков 1,2,3,5,6,7,4).
  // Блоки «Отдыхаем!» не участвуют в дневнике, прогрессе и отчётах.
  const BLOCK_TAB_ORDER = [0, 1, 2, 4, 5, 6, 3];
  const BLOCK_DIARY_ORDER = BLOCK_TAB_ORDER.filter(function (i) { return !REST_BLOCKS[i]; });
  const ACTIVE_COUNT = BLOCK_DIARY_ORDER.length;
  const BLOCK_ICONS = ["cloud", "paw", "ear", "star", "volume", "headphones", "book"];

  function isBoltun() { return normalize(currentCode) === "БОЛТУН"; }

  /* Каталог «Болтун»: показываем boltun-только вкладки/панели и снимаем серую подсветку «Отдыхаем!». */
  function applyBoltunView() {
    var on = isBoltun();
    document.body.classList.toggle("hw-is-boltun", on);
    var zsc = document.querySelector('.z-rail .zst[data-ztab="c"]');
    var zsz = document.querySelector('.z-rail .zst[data-ztab="zc"]');
    if (zsc) zsc.dataset.orig = zsc.dataset.orig || zsc.textContent;
    if (zsz) zsz.dataset.orig = zsz.dataset.orig || zsz.textContent;
    if (zsc) zsc.textContent = on ? zsc.dataset.orig : "С";
    if (zsz) zsz.textContent = on ? zsz.dataset.orig : "З";
    var d7 = document.getElementById("hwDone7");
    if (d7) { d7.hidden = on ? false : !!d7.dataset.rest; if (on) d7.removeAttribute("data-rest"); }
    var teacherOn = !!window.FLORKO_TEACHER || /[?&](mode=teacher|admin=1)/.test(location.search);
    document.body.classList.toggle("hw-is-teacher", teacherOn);
    tabButtons.forEach(function (tab) {
      if (!tab) return;
      if (on) {
        tab.classList.remove("is-rest");
        tab.removeAttribute("title");
        return;
      }
      const idx = Number(tab.getAttribute("data-tab")) - 1;
      const panel = panels[idx];
      if (panel && panel.querySelector(".hw-break")) {
        tab.classList.add("is-rest");
        tab.title = "Режим отдыха: блок сейчас не выполняется";
      }
    });
  }

  function assignmentStatus(done) {
    if (done <= 0) return "Задание выдано";
    if (done < ACTIVE_COUNT) return "Начато";
    return "Выполнено учеником";
  }

  function diaryAssignmentInfo() {
    if (!currentPupil || !currentPupil.hwGiven) return null;
    if (ACTIVE_COUNT === 0) return null;
    const id = assignmentId(currentPupil);
    const date = currentPupil.hwDate || (/^\d{4}-\d{2}-\d{2}$/.test(id) ? id : "");
    const state = BLOCK_DIARY_ORDER.map(function (i) {
      const b = doneButtons[i];
      return !!b && b.getAttribute("aria-pressed") === "true";
    });
    const done = state.filter(Boolean).length;
    const pct = Math.round((done / ACTIVE_COUNT) * 100);
    const summary = "Текущее задание на неделю: " + BLOCK_DIARY_ORDER.map(function (i) { return BLOCK_SHORT_NAMES[i].toLowerCase(); }).join(", ") + ".";
    return {
      date: date,
      assignmentId: id,
      title: "Текущее задание",
      status: assignmentStatus(done),
      done: done,
      total: ACTIVE_COUNT,
      percent: pct,
      state: state,
      summary: summary
    };
  }

  // Отправка прогресса в облако (трекер сам пропустит, если это мой заход)
  function sendProgressEvent() {
    if (!window.SITE_ANALYTICS || typeof window.SITE_ANALYTICS.trackProgress !== "function") return;
    const pupil = currentPupil || findPupil(currentCode);
    if (!pupil || ACTIVE_COUNT === 0) return;
    const state = BLOCK_DIARY_ORDER.map(function (i) {
      const b = doneButtons[i];
      return !!b && b.getAttribute("aria-pressed") === "true";
    });
    const done = state.filter(Boolean).length;
    const pct = Math.round((done / ACTIVE_COUNT) * 100);
    const names = [];
    state.forEach(function (v, pos) { if (v) names.push(BLOCK_SHORT_NAMES[BLOCK_DIARY_ORDER[pos]]); });
    window.SITE_ANALYTICS.trackProgress({
      code: currentCode,
      student: pupil.name || currentCode,
      hwDate: pupil.hwDate || "",
      assignmentId: assignmentId(pupil),
      done: done,
      total: ACTIVE_COUNT,
      count: done + " / " + ACTIVE_COUNT,
      percent: pct + "%",
      blocks: names.join(", "),
      details: memDetails()
    });
  }

  function memDetails() {
    var mem = null;
    if (window.HW_GAMES && typeof window.HW_GAMES.memSummary === "function") {
      try { mem = window.HW_GAMES.memSummary(currentCode); } catch (e) {}
    }
    return mem === null ? "" : "mem:" + mem + "/10";
  }

  function syncTabDone() {
    tabButtons.forEach(function (tab) {
      if (!tab) return;
      const idx = Number(tab.getAttribute("data-tab")) - 1;
      if (REST_BLOCKS[idx]) {
        tab.classList.remove("is-done");
        return;
      }
      const btn = doneButtons[idx];
      const done = !!btn && btn.getAttribute("aria-pressed") === "true";
      tab.classList.toggle("is-done", done);
    });
  }

  function setDoneLabel(btn, done) {
    if (!btn) return;
    btn.textContent = done ? "\u2713 Выполнено" : "Отметить выполненным";
  }

  function applyProgress() {
    const state = loadProgress();
    doneButtons.forEach(function (btn, i) {
      if (!btn) return;
      if (REST_BLOCKS[i]) {
        if (isBoltun() && i === 6) {
          btn.hidden = false;
          delete btn.dataset.rest;
        } else {
          btn.hidden = true;
          btn.dataset.rest = "1";
          btn.setAttribute("aria-pressed", "false");
          btn.classList.remove("is-done");
          setDoneLabel(btn, false);
          return;
        }
      }
      btn.setAttribute("aria-pressed", state[i] ? "true" : "false");
      btn.classList.toggle("is-done", !!state[i]);
      setDoneLabel(btn, !!state[i]);
    });
    syncTabDone();
    updateProgressUI();
  }

  doneButtons.forEach(function (btn) {
    if (!btn) return;
    btn.addEventListener("click", function () {
      if (btn.dataset.rest) return;
      const pressed = btn.getAttribute("aria-pressed") === "true";
      btn.setAttribute("aria-pressed", pressed ? "false" : "true");
      btn.classList.toggle("is-done", !pressed);
      setDoneLabel(btn, !pressed);
      saveProgress(doneButtons.map(function (b) { return !!b && b.getAttribute("aria-pressed") === "true"; }));
      syncTabDone();
      updateProgressUI();
      sendProgressEvent();
    });
  });

  function tabKey() { return (isTestView() ? "florko_test_florko_hw_tab_" : "florko_hw_tab_") + currentCode; }

  function viewKey() { return (isTestView() ? "florko_test_florko_hw_view_" : "florko_hw_view_") + currentCode; }

  function saveView(view) {
    if (!currentCode) return;
    try { localStorage.setItem(viewKey(), view); } catch (e) {}
  }

  function loadView() {
    let v = "diary";
    try { v = localStorage.getItem(viewKey()) || sessionStorage.getItem(viewKey()) || "diary"; } catch (e) {}
    return v === "tasks" ? "tasks" : "diary";
  }

  function saveTab() {
    if (!currentCode) return;
    try { localStorage.setItem(tabKey(), String(activeTab)); } catch (e) {}
  }

  function loadTab() {
    let n = 1;
    try { n = parseInt(localStorage.getItem(tabKey()) || sessionStorage.getItem(tabKey()) || "1", 10); } catch (e) {}
    if (!n || n < 1 || n > BLOCK_COUNT) n = 1;
    return n;
  }

  function showTab(n) {
    activeTab = Math.min(BLOCK_COUNT, Math.max(1, n));
    if (!isBoltun() && activeTab > 7) activeTab = 7;
    panels.forEach(function (panel, i) { if (panel) panel.hidden = (i + 1) !== activeTab; });
    window.dispatchEvent(new Event("resize"));
    tabButtons.forEach(function (tab) {
      if (!tab) return;
      const isActive = Number(tab.getAttribute("data-tab")) === activeTab;
      tab.classList.toggle("is-active", isActive);
      tab.setAttribute("aria-selected", isActive ? "true" : "false");
    });
    saveTab();
  }

  tabButtons.forEach(function (tab) {
    if (!tab) return;
    tab.addEventListener("click", function () { showTab(Number(tab.getAttribute("data-tab"))); });
  });

  Array.prototype.slice.call(document.querySelectorAll("[data-goto]")).forEach(function (btn) {
    btn.addEventListener("click", function () { showTab(Number(btn.getAttribute("data-goto"))); });
  });

  const zTabs = Array.prototype.slice.call(document.querySelectorAll("[data-ztab]"));
  if (zTabs.length) {
    zTabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        zTabs.forEach(function (t) {
          const on = t === tab;
          t.classList.toggle("is-active", on);
          t.setAttribute("aria-selected", on ? "true" : "false");
        });
        const target = tab.getAttribute("aria-controls");
        Array.prototype.slice.call(document.querySelectorAll(".z-block")).forEach(function (b) {
          b.hidden = b.id !== target;
        });
        const ot = document.getElementById("zOtherTitle");
        if (ot) ot.textContent = tab.getAttribute("data-sound") || "";
      });
    });
  }

  const ROCKET_SVG = '<svg viewBox="0 0 96 96" aria-hidden="true">' +
    '<defs>' +
    '<linearGradient id="hwRocketSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#101b32"/><stop offset="1" stop-color="#2b3f63"/></linearGradient>' +
    '<linearGradient id="hwRocketBody" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#d8ddca"/></linearGradient>' +
    '</defs>' +
    '<rect width="96" height="96" rx="19" fill="url(#hwRocketSky)"/>' +
    '<g fill="#dfe8ff" opacity="0.9"><circle cx="16" cy="18" r="1.6"/><circle cx="78" cy="14" r="1.3"/><circle cx="86" cy="44" r="1.6"/><circle cx="12" cy="52" r="1.2"/><circle cx="26" cy="80" r="1.5"/><circle cx="70" cy="84" r="1.3"/><path d="M64 26 l1.6 3.6 3.6 1.6 -3.6 1.6 -1.6 3.6 -1.6-3.6 -3.6-1.6 3.6-1.6z"/></g>' +
    '<g transform="rotate(-38 48 44)">' +
    '<g class="hw-rocket__flame"><path d="M41 62 C 31 74 33 86 48 93 C 63 86 65 74 55 62 Z" fill="#d94f04"/><path d="M43 62 C 37 72 39 81 48 87 C 57 81 59 72 53 62 Z" fill="#f59e0b"/><path d="M45 62 C 41 69 43 76 48 81 C 53 76 55 69 51 62 Z" fill="#fbbf24"/><path d="M46.5 62 C 44.5 67 45.5 72 48 76 C 50.5 72 51.5 67 49.5 62 Z" fill="#fff3b0"/></g>' +
    '<g class="hw-rocket__flame-in"><circle cx="34" cy="72" r="1.6" fill="#f59e0b" opacity="0.8"/><circle cx="62" cy="78" r="1.4" fill="#fbbf24" opacity="0.7"/></g>' +
    '<path d="M36 40 L27 61 L36 55 Z" fill="#d95f45"/><path d="M60 40 L69 61 L60 55 Z" fill="#c24f37"/>' +
    '<path d="M48 9 C 56.5 17 59 27 59 37 L59 53 L37 53 L37 37 C 37 27 39.5 17 48 9 Z" fill="url(#hwRocketBody)" stroke="#b9c0aa" stroke-width="1"/>' +
    '<circle cx="48" cy="32" r="7.5" fill="#6fb6dd" stroke="#3f7ea6" stroke-width="2.4"/><circle cx="45.5" cy="29.5" r="2.4" fill="#e8f6ff"/>' +
    '<path d="M41 53 L55 53 L58 62 L38 62 Z" fill="#57607a"/>' +
    '</g></svg>';

  function renderAvatar(pupil) {
    const slot = document.getElementById("pupilAvatar");
    slot.textContent = "";
    const photo = pupil.photoUrl || pupil.avatarUrl;
    if (photo) {
      const img = document.createElement("img");
      img.src = photo;
      img.alt = pupil.name;
      img.addEventListener("error", function () {
        slot.innerHTML = ROCKET_SVG;
      });
      slot.appendChild(img);
    } else if (window.ICON && pupil.avatarIcon && pupil.avatarIcon !== "rocket") {
      var ak = pupil.avatarIcon;
      slot.innerHTML = ak === "star"
        ? window.ICON.get("star", { fill: "#c89d3c", color: "#8a6d1f" })
        : window.ICON.get(ak, { color: "#5c634d" });
    } else {
      slot.innerHTML = ROCKET_SVG;
    }
  }

  const MONTHS = ["января", "февраля", "марта", "апреля", "мая", "июня", "июля", "августа", "сентября", "октября", "ноября", "декабря"];

  function formatDate(iso) {
    const parts = String(iso).split("-");
    if (parts.length !== 3) return iso;
    return parts[2] + " " + MONTHS[(parseInt(parts[1], 10) - 1) % 12] + " " + parts[0];
  }

  function topicList(container, summary) {
    const topics = String(summary).split(/[.;]/).map(function (s) { return s.trim(); }).filter(Boolean);
    if (topics.length > 1) {
      const list = document.createElement("ul");
      list.className = "hw-diary__topics";
      topics.forEach(function (topic) {
        const li = document.createElement("li");
        li.textContent = topic;
        list.appendChild(li);
      });
      container.appendChild(list);
    } else {
      const text = document.createElement("p");
      text.className = "hw-diary__topics";
      text.textContent = summary;
      container.appendChild(text);
    }
  }

  function doneCount() {
    return doneButtons.filter(function (btn) { return btn && btn.getAttribute("aria-pressed") === "true"; }).length;
  }

  function jumpToTab(tab) {
    showTasks();
    showTab(tab);
    try { window.scrollTo({ top: 0, behavior: "smooth" }); } catch (e) { window.scrollTo(0, 0); }
  }

  const TEACHER_PHONE = "79267214261"; // +7 (926) 721-42-61 — номер логопеда с сайта

  function buildReportText() {
    const pupil = currentPupil || findPupil(currentCode) || {};
    const cur = diaryAssignmentInfo();
    const lines = [];
    lines.push("Отчёт логопеду — домашнее задание");
    lines.push("Ученик: " + (pupil.name || currentCode));
    lines.push("Дата задания: " + (cur && cur.date ? formatDate(cur.date) : ""));
    if (cur) {
      lines.push("Выполнено блоков: " + cur.done + " из " + cur.total);
      const doneNames = [];
      const openNames = [];
      cur.state.forEach(function (v, pos) { (v ? doneNames : openNames).push(BLOCK_SHORT_NAMES[BLOCK_DIARY_ORDER[pos]]); });
      if (doneNames.length) lines.push("Выполнено: " + doneNames.join(", "));
      if (openNames.length) lines.push("Не выполнено: " + openNames.join(", "));
    }
    const restNames = BLOCK_SHORT_NAMES.filter(function (_, i) { return REST_BLOCKS[i]; });
    if (restNames.length) lines.push("Отдыхаем: " + restNames.join(", "));
    let z = null;
    if (window.HW_GAMES && typeof window.HW_GAMES.zSummary === "function") {
      try { z = window.HW_GAMES.zSummary(currentCode); } catch (e) {}
    }
    if (!REST_BLOCKS[5]) {
      if (z && (z.ok || z.try)) {
        lines.push("Звук: \u00abУдалось!\u00bb — " + z.ok + ", \u00abТренируемся\u00bb — " + z.try);
      } else {
        lines.push("Звук: отметок пока нет");
      }
    }
    var mem = null;
    if (window.HW_GAMES && typeof window.HW_GAMES.memSummary === "function") {
      try { mem = window.HW_GAMES.memSummary(currentCode); } catch (e) {}
    }
    if (mem !== null) lines.push("\u0421\u043b\u0443\u0445\u043e\u0440\u0435\u0447\u0435\u0432\u0430\u044f \u043f\u0430\u043c\u044f\u0442\u044c: " + mem + "/10");
    return lines.join("\n");
  }

  let reportOverlay = null;

  function closeReportModal() {
    if (!reportOverlay) return;
    reportOverlay.remove();
    reportOverlay = null;
    document.removeEventListener("keydown", onReportKey);
  }

  function onReportKey(e) {
    if (e.key === "Escape") closeReportModal();
  }

  function fallbackCopy(t) {
    const ta = document.createElement("textarea");
    ta.value = t;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.left = "-9999px";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); } catch (e) {}
    ta.remove();
  }

  function openReportModal() {
    closeReportModal();
    const text = buildReportText();
    reportOverlay = document.createElement("div");
    reportOverlay.className = "hw-report";
    const box = document.createElement("div");
    box.className = "hw-report__box";
    const title = document.createElement("h4");
    title.className = "hw-report__title";
    title.textContent = "Отчёт логопеду";
    const pre = document.createElement("p");
    pre.className = "hw-report__text";
    pre.textContent = text;
    const btns = document.createElement("div");
    btns.className = "hw-report__btns";
    const copy = document.createElement("button");
    copy.type = "button";
    copy.className = "hw-report__btn hw-report__btn--copy";
    copy.textContent = "Скопировать отчёт";
    copy.addEventListener("click", function () {
      function done() {
        copy.textContent = "\u2713 Скопировано";
        setTimeout(function () { copy.textContent = "Скопировать отчёт"; }, 1500);
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done).catch(function () { fallbackCopy(text); done(); });
      } else {
        fallbackCopy(text);
        done();
      }
    });
    const wa = document.createElement("a");
    wa.className = "hw-report__btn hw-report__btn--wa";
    wa.href = "https://wa.me/" + TEACHER_PHONE + "?text=" + encodeURIComponent(text);
    wa.target = "_blank";
    wa.rel = "noopener";
    wa.textContent = "Отправить в WhatsApp";
    const close = document.createElement("button");
    close.type = "button";
    close.className = "hw-report__btn hw-report__btn--close";
    close.textContent = "Закрыть";
    close.addEventListener("click", closeReportModal);
    btns.appendChild(copy);
    btns.appendChild(wa);
    const hwId = currentPupil && (currentPupil.hwId || currentPupil.hwDate);
    if (stampsEnabled() && hwId && window.HW_SCHEDULE && HW_SCHEDULE.deadline(currentPupil)) {
      const sent = document.createElement("button");
      sent.type = "button";
      sent.className = "hw-report__btn hw-report__btn--sent";
      sent.textContent = "Я отправил(а) отчёт";
      sent.addEventListener("click", function () {
        HW_SCHEDULE.markSent(hwStateCode(), hwId);
        closeReportModal();
        renderDiary();
      });
      btns.appendChild(sent);
    }
    btns.appendChild(close);
    box.appendChild(title);
    box.appendChild(pre);
    box.appendChild(btns);
    reportOverlay.appendChild(box);
    reportOverlay.addEventListener("click", function (e) {
      if (e.target === reportOverlay) closeReportModal();
    });
    document.addEventListener("keydown", onReportKey);
    document.body.appendChild(reportOverlay);
  }

  function hwStateCode() {
    return window.SEMEN_HW && currentPupil === window.SEMEN_HW ? "СЕМЕН" : currentCode;
  }

  function stampsEnabled() {
    return !window.HW_NO_STAMPS && !TEACHER_MODE && currentCode !== ADMIN_CODE;
  }

  function hwStampState() {
    if (!stampsEnabled()) return null;
    if (!window.HW_SCHEDULE) return currentPupil && currentPupil.hwDoneStamp ? "manual" : null;
    return HW_SCHEDULE.stampState(currentPupil, hwStateCode());
  }

  function hwDeadlineLabel() {
    if (!window.HW_SCHEDULE || !currentPupil) return "";
    return HW_SCHEDULE.fmtDl(HW_SCHEDULE.deadline(currentPupil));
  }

  function renderDiary() {
    hwDiaryList.textContent = "";
    const raw = Array.isArray(window.HW_CALENDAR) ? window.HW_CALENDAR : HW_CALENDAR;
    const info = diaryAssignmentInfo();
    const entries = raw.filter(function (entry) { return !entry.current; });
    if (info) entries.unshift({ date: info.date, title: info.title, current: true, info: info, summary: info.summary });
    entries.forEach(function (entry) {
      const isCurrent = !!entry.current;
      const card = document.createElement("article");
      card.className = "hw-diary__entry" + (isCurrent ? " is-current" : "");

      const top = document.createElement("div");
      top.className = "hw-diary__top";
      const date = document.createElement("span");
      date.className = "hw-diary__date";
      date.textContent = formatDate(entry.date);
      const title = document.createElement("span");
      title.className = "hw-diary__title";
      title.textContent = entry.title;
      top.appendChild(date);
      top.appendChild(title);

      if (isCurrent) {
        const cur = entry.info || diaryAssignmentInfo();
        if (!cur) return;
        const st = hwStampState();
        const stamped = !!st;
        if (stamped) {
          const stamp = document.createElement("div");
          stamp.className = "hw-stamp" + (st === "sent" ? " hw-stamp--sent" : st === "closed" ? " hw-stamp--closed" : "");
          stamp.setAttribute("aria-hidden", "true");
          if (st === "manual") {
            const sd = String(currentPupil.hwDoneStamp).split("-");
            stamp.innerHTML = '<span class="hw-stamp__word">Выполнено</span><span class="hw-stamp__meta">' + cur.done + " из " + cur.total + " · " + (sd.length === 3 ? sd[2] + "." + sd[1] + "." + sd[0] : currentPupil.hwDoneStamp) + '</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>';
          } else {
            const word = st === "sent" ? "Отправлено логопеду" : st === "closed" ? "Задание закрыто" : "";
            const icon = st === "sent"
              ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>'
              : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>';
            stamp.innerHTML = '<span class="hw-stamp__word">' + word + '</span><span class="hw-stamp__meta">' + HW_SCHEDULE.stampMeta(st, currentPupil, hwStateCode()) + '</span>' + icon;
          }
          card.appendChild(stamp);
        }
        const spread = document.createElement("div");
        spread.className = "hw-diary__spread";

        const left = document.createElement("div");
        left.className = "hw-diary__left";
        if (!isBoltun()) left.appendChild(top);

        const open = document.createElement("button");
        open.type = "button";
        open.className = "hw-diary__open";
        if (stamped) {
          open.classList.add("hw-diary__open--closed");
          open.disabled = true;
          open.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg><span>' + (st === "sent" ? "Отчёт отправлен" : st === "closed" ? "Задание закрыто" : "Задания закрыты") + '</span>';
        } else {
          open.innerHTML = 'Открыть задания <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 12h13.5M13 6.5 18.8 12 13 17.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
        }
        open.addEventListener("click", function () {
          showTasks();
          showTab(loadTab());
          try { window.scrollTo({ top: 0, behavior: "smooth" }); } catch (e) { window.scrollTo(0, 0); }
        });
        const prog = document.createElement("div");
        prog.className = "hw-diary__prog";
        const progText = document.createElement("span");
        progText.className = "hw-diary__prog-text";
        progText.textContent = cur.status + " · " + cur.done + " из " + cur.total + " · " + cur.percent + "%";
        const bar = document.createElement("span");
        bar.className = "hw-diary__bar";
        const fill = document.createElement("i");
        fill.className = "hw-diary__bar-fill";
        fill.style.width = cur.percent + "%";
        bar.appendChild(fill);
        prog.appendChild(progText);
        prog.appendChild(bar);
        if (!isBoltun() && !stamped) left.appendChild(prog);

        const actions = document.createElement("div");
        actions.className = "hw-diary__actions";
        actions.appendChild(open);
        const sendReport = document.createElement("button");
        sendReport.type = "button";
        sendReport.className = "hw-diary__open hw-diary__open--report";
        sendReport.textContent = "Отправить отчёт логопеду";
        if (stamped) {
          sendReport.disabled = true;
          sendReport.classList.add("hw-diary__open--closed");
        } else {
          sendReport.addEventListener("click", openReportModal);
        }
        actions.appendChild(sendReport);
        if (!isBoltun() && !stamped) left.appendChild(actions);
        if (stamped) {
          const note = document.createElement("p");
          note.className = "hw-closed-note";
          note.textContent = st === "sent"
            ? "Молодец! Отчёт у логопеда. Задания откроются после следующего занятия."
            : st === "closed"
              ? "Недельное задание не принято к занятию (" + hwDeadlineLabel() + "). Новые задания появятся после выдачи."
              : "Недельное задание принято и выполнено. Новые задания откроются после следующего занятия.";
          left.appendChild(note);
        }

        const right = document.createElement("div");
        right.className = "hw-diary__marks";
        if (isBoltun()) {
          // Каталог «Болтун»: вместо отметок показываем сразу все блоки игр — активные, без серого.
          right.className = "hw-diary__marks hw-diary__marks--blocks";
          card.classList.add("hw-diary__entry--boltun");
          BLOCK_TAB_ORDER.forEach(function (i) {
            const chip = document.createElement("button");
            chip.type = "button";
            chip.className = "hw-diary__sticker";
            chip.innerHTML = (window.ICON ? window.ICON.get(BLOCK_ICONS[i], { color: "#5c634d" }) : "") + '<span class="hw-diary__sticker-text"></span>';
            chip.querySelector(".hw-diary__sticker-text").textContent = BLOCK_SHORT_NAMES[i];
            chip.addEventListener("click", function () { jumpToTab(i + 1); });
            right.appendChild(chip);
          });
          [[7, "Дисграфия", "pencil"], [8, "Работа с текстом", "doc"]].forEach(function (e) {
            const chip = document.createElement("button");
            chip.type = "button";
            chip.className = "hw-diary__sticker";
            chip.innerHTML = (window.ICON ? window.ICON.get(e[2], { color: "#5c634d" }) : "") + '<span class="hw-diary__sticker-text"></span>';
            chip.querySelector(".hw-diary__sticker-text").textContent = e[1];
            chip.addEventListener("click", function () { jumpToTab(e[0] + 1); });
            right.appendChild(chip);
          });
        } else {
        const half = Math.ceil(BLOCK_DIARY_ORDER.length / 2);
        [[0, half], [half, BLOCK_DIARY_ORDER.length]].forEach(function (range) {
          const slice = BLOCK_DIARY_ORDER.slice(range[0], range[1]);
          if (!slice.length) return;
          const col = document.createElement("div");
          col.className = "hw-diary__markcol";
          slice.forEach(function (i, pos) {
            const globalPos = range[0] + pos;
            const isDone = !!cur.state[globalPos];
            const row = document.createElement("button");
            row.type = "button";
            row.className = "hw-diary__mrow" + (isDone ? " is-done" : "");
            const name = document.createElement("span");
            name.className = "hw-diary__mlesson";
            name.textContent = BLOCK_SHORT_NAMES[i];
            const grade = document.createElement("span");
            grade.className = "hw-diary__mgrade";
            grade.textContent = isDone ? "✓" : "—";
            row.appendChild(name);
            row.appendChild(grade);
            row.addEventListener("click", function () { jumpToTab(i + 1); });
            col.appendChild(row);
          });
          right.appendChild(col);
        });
        }

        spread.appendChild(left);
        spread.appendChild(right);
        card.appendChild(spread);
        hwDiaryList.appendChild(card);
        return;
      }

      card.appendChild(top);
      if (stampsEnabled()) {
        const stamp = document.createElement("div");
        stamp.className = "hw-stamp";
        stamp.setAttribute("aria-hidden", "true");
        const sd = String(entry.date || "").split("-");
        stamp.innerHTML = '<span class="hw-stamp__word">Выполнено</span><span class="hw-stamp__meta">' + (sd.length === 3 ? sd[2] + "." + sd[1] + "." + sd[0] : formatDate(entry.date)) + '</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>';
        card.appendChild(stamp);
      }
      const body = document.createElement("div");
      body.className = "hw-diary__body";
      if (entry.rating) {
        const rating = document.createElement("span");
        rating.className = "hw-diary__rating";
        var ric = "";
        if (window.ICON && entry.ratingIcon) {
          ric = entry.ratingIcon === "star"
            ? window.ICON.get("star", { fill: "#c89d3c", color: "#6a5a16" })
            : window.ICON.get(entry.ratingIcon, { color: "#6a5a16" });
        }
        rating.innerHTML = ric + '<span class="hw-diary__rating-text"></span>';
        rating.querySelector(".hw-diary__rating-text").textContent = entry.rating;
        body.appendChild(rating);
      }
      if (Array.isArray(entry.stickers)) {
        entry.stickers.forEach(function (st) {
          const chip = document.createElement("button");
          chip.type = "button";
          chip.className = "hw-diary__sticker";
          chip.innerHTML = (window.ICON && st.icon ? window.ICON.get(st.icon) : "") + '<span class="hw-diary__sticker-text"></span>';
          chip.querySelector(".hw-diary__sticker-text").textContent = st.text || "";
          if (st.tab) chip.addEventListener("click", function () { jumpToTab(Number(st.tab)); });
          body.appendChild(chip);
        });
      }
      card.appendChild(body);

      const toggle = document.createElement("button");
      toggle.type = "button";
      toggle.className = "hw-diary__report-btn";
      toggle.setAttribute("aria-expanded", "false");
      toggle.textContent = "Показать отчёт";
      const report = document.createElement("div");
      report.className = "hw-diary__report";
      report.hidden = true;
      topicList(report, entry.summary);
      toggle.addEventListener("click", function () {
        const open = report.hidden;
        report.hidden = !open;
        toggle.setAttribute("aria-expanded", open ? "true" : "false");
        toggle.textContent = open ? "Свернуть отчёт" : "Показать отчёт";
      });
      card.appendChild(toggle);
      card.appendChild(report);
      hwDiaryList.appendChild(card);
    });
  }

  function setShown(el, shown) {
    if (!el) return;
    el.hidden = !shown;
    el.style.display = shown ? "" : "none";
  }

  function showDiary() {
    saveView("diary");
    setShown(navPupilLink, false);
    setShown(pupilHead, true);
    setShown(hwDiary, true);
    setShown(hwBackToDiary, false);
    setShown(hwNav, false);
    setShown(hwContent, false);
    setShown(headProgress, false);
    setShown(document.getElementById("logoDiary"), false);
  }

  function showTasks() {
    if (hwStampState()) return;
    saveView("tasks");
    setShown(navPupilLink, false);
    setShown(pupilHead, false);
    setShown(hwDiary, false);
    setShown(hwBackToDiary, true);
    setShown(hwNav, true);
    setShown(hwContent, true);
    setShown(document.getElementById("logoDiary"), !!currentPupil);
  }

  if (hwBackToDiary) {
    hwBackToDiary.addEventListener("click", function () {
      showDiary();
      try { window.scrollTo({ top: 0, behavior: "smooth" }); } catch (e) { window.scrollTo(0, 0); }
    });
  }

  function setPupilInfoRow(rowId, valId, value) {
    var row = document.getElementById(rowId);
    var val = document.getElementById(valId);
    if (!row || !val) return;
    val.textContent = value || "";
    row.hidden = !value;
  }

  function renderCabinet(pupil, restoreView) {
    renderAvatar(pupil);
    document.getElementById("pupilName").textContent = pupil.name;
    var logoDiary = document.getElementById("logoDiary");
    var logoDiaryName = document.getElementById("logoDiaryName");
    if (logoDiary && logoDiaryName) {
      var dname = String(pupil.name || "");
      logoDiaryName.textContent = dname ? (/^дневник/i.test(dname) ? dname : "Дневник: " + dname) : "";
    }
    setPupilInfoRow("rowBirth", "pupilBirth", pupil.birth);
    setPupilInfoRow("rowMom", "pupilMom", pupil.mom);
    setPupilInfoRow("rowSchedule", "pupilSchedule", pupil.schedule);
    var goalEl = document.getElementById("pupilGoal");
    if (goalEl) goalEl.textContent = pupil.goal;
    var photoImg = document.getElementById("pupilPhotoImg");
    var photoPh = document.getElementById("pupilPhotoPh");
    if (photoImg && photoPh) {
      if (pupil.framePhoto) { photoImg.src = pupil.framePhoto; photoImg.alt = pupil.name; }
      photoImg.hidden = !pupil.framePhoto;
      photoPh.hidden = !!pupil.framePhoto;
      var photoBox = document.querySelector(".pupil-photo");
      if (photoBox) photoBox.classList.toggle("pupil-photo--filled", !!pupil.framePhoto);
    }

    hwEmpty.hidden = pupil.hwGiven;

    if (pupil.hwGiven) {
      applyProgress();
      showTab(loadTab());
      renderDiary();
      if (restoreView && loadView() === "tasks" && !hwStampState()) showTasks(); else showDiary();
      if (window.HW_GAMES) window.HW_GAMES.onOpen(currentCode);
      if (window.FINGERS_HW) window.FINGERS_HW.onOpen(currentCode, currentAssignmentId());
    } else {
      setShown(navPupilLink, false);
      setShown(pupilHead, false);
      setShown(hwDiary, false);
      setShown(hwBackToDiary, false);
      setShown(hwNav, false);
      setShown(hwContent, false);
      setShown(headProgress, false);
      setShown(logoDiary, false);
      }
  }

  function ensureTestBadge() {
    if (document.getElementById("testBadge")) return;
    const nav = document.getElementById("nav");
    if (!nav) return;
    const st = document.createElement("style");
    st.id = "testBadgeCss";
    st.textContent =
      "#testBadge{display:inline-flex;align-items:center;gap:6px;background:linear-gradient(180deg,#f6d262,#eebc43);" +
      "color:#4a3208;border:1.5px solid #c9971f;border-radius:999px;padding:6px 13px;font-weight:800;" +
      "font-size:.85rem;letter-spacing:.02em;white-space:nowrap;" +
      "box-shadow:0 1px 0 rgba(255,255,255,.55) inset,0 2px 8px rgba(160,110,10,.28)}" +
      "#testBadge::before{content:'';width:8px;height:8px;border-radius:50%;background:#a9761a;box-shadow:0 0 0 2px rgba(255,255,255,.5)}" +
      "#testResetBtn{border:1px solid #c9971f;background:#fff7e4;color:#7a5410;border-radius:999px;" +
      "padding:6px 11px;font-weight:700;font-size:.78rem;cursor:pointer;white-space:nowrap}" +
      "#testResetBtn:hover{background:#f8e6bd}#testResetBtn:active{transform:translateY(1px)}";
    (document.head).appendChild(st);
    const badge = document.createElement("span");
    badge.id = "testBadge";
    badge.setAttribute("role", "status");
    badge.textContent = "Тест логопеда";
    const resetBtn = document.createElement("button");
    resetBtn.type = "button";
    resetBtn.id = "testResetBtn";
    resetBtn.title = "Очистить только тестовые данные (florko_test_...)";
    resetBtn.textContent = "Сбросить тест";
    resetBtn.addEventListener("click", function () {
      if (!window.confirm("Сбросить только тестовые данные ученика? Основные прогресс и дневник не пострадают.")) return;
      try {
        const keys = [];
        for (let i = 0; i < localStorage.length; i++) {
          const k = localStorage.key(i);
          if (k && k.indexOf("florko_test_") === 0) keys.push(k);
        }
        keys.forEach(function (k) { localStorage.removeItem(k); });
      } catch (e) {}
      window.location.reload();
    });
    nav.insertBefore(badge, nav.firstChild || null);
    badge.insertAdjacentElement("afterend", resetBtn);
  }

  function openCabinet(code, restoreView) {
    const pupil = findPupil(code);
    if (!pupil) return false;
    currentCode = pupil.hwCode ? normalize(pupil.hwCode) : normalize(code);
    currentPupil = pupil;
    applyBoltunView();
    const hgHost = document.getElementById("amirHideHost");
    if (hgHost && !hgHost.dataset.mounted && window.FLORKO_HIDE_GAME) {
      hgHost.dataset.mounted = "1";
      window.FLORKO_HIDE_GAME(hgHost);
    }
    const breathSel = document.getElementById("breathGameSel");
    if (breathSel) {
      const breathKey = "florko_hw_breath_v1_" + currentCode;
      const applyBreath = function () {
        const hideOn = breathSel.value === "hide";
        const star = document.getElementById("starGame");
        if (star) star.hidden = hideOn;
        if (hgHost) hgHost.hidden = !hideOn;
        try { localStorage.setItem(breathKey, breathSel.value); } catch (e) {}
      };
      let savedBreath = "";
      try { savedBreath = localStorage.getItem(breathKey) || ""; } catch (e) {}
      breathSel.value = savedBreath === "hide" ? "hide" : "star";
      breathSel.onchange = applyBreath;
      applyBreath();
    }
    window.__hwRestoreView = !!restoreView;
    renderCabinet(pupil, !!restoreView);
    gateView.hidden = true;
    cabinetView.hidden = false;
    setShown(logoutBtn, true);
    if (TEACHER_MODE || currentCode === ADMIN_CODE) ensureTestBadge();
    if (homeworkSection) homeworkSection.classList.add("hw-has-cabinet");
    document.body.classList.add("hw-has-cabinet");
    if (navPupilLink) {
      navPupilLink.classList.add("is-active");
      navPupilLink.setAttribute("aria-current", "page");
    }
    if (!ADMIN_PARAM && !TEACHER_MODE) {
      try { localStorage.setItem(STORAGE_KEY, currentCode); } catch (e) {}
    }
    return true;
  }

  function closeCabinet() {
    try {
      if (localStorage.getItem(STORAGE_KEY) === currentCode) localStorage.removeItem(STORAGE_KEY);
    } catch (e) {}
    try {
      sessionStorage.removeItem(viewKey()); sessionStorage.removeItem(tabKey());
      localStorage.removeItem(viewKey()); localStorage.removeItem(tabKey());
    } catch (e) {}
    if (window.HW_GAMES) window.HW_GAMES.onClose();
    if (window.FINGERS_HW) window.FINGERS_HW.onClose();
    cabinetView.hidden = true;
    gateView.hidden = false;
    setShown(logoutBtn, false);
    ["testBadge", "testResetBtn"].forEach(function (id) {
      const el = document.getElementById(id);
      if (el) el.remove();
    });
    setShown(hwBackToDiary, false);
    setShown(navPupilLink, true);
    if (homeworkSection) homeworkSection.classList.remove("hw-has-cabinet");
    document.body.classList.remove("hw-has-cabinet");
    loginError.hidden = true;
    codeInput.value = "";
    currentCode = "";
    currentPupil = null;
    document.body.classList.remove("hw-is-boltun");
    document.body.classList.remove("hw-is-teacher");
    var ld = document.getElementById("logoDiary");
    if (ld) setShown(ld, false);
    if (navPupilLink) {
      navPupilLink.classList.remove("is-active");
      navPupilLink.removeAttribute("aria-current");
    }
  }

  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();
    loginError.hidden = true;
    if (!openCabinet(codeInput.value, false)) {
      loginError.textContent = "Код не найден. Проверьте правильность ввода или уточните ваш персональный код у логопеда.";
      loginError.hidden = false;
    }
  });

  logoutBtn.addEventListener("click", closeCabinet);

  if (ADMIN_PARAM) {
    openCabinet(ADMIN_CODE, false);
  } else if (PUPIL_PARAM && findPupil(PUPIL_PARAM)) {
    openCabinet(PUPIL_PARAM, !TEACHER_MODE);
  } else {
    let saved = "";
    try { saved = localStorage.getItem(STORAGE_KEY) || ""; } catch (e) {}
    if (saved) openCabinet(saved, true);
  }
})();
