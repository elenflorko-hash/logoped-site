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
    date: "2026-12-02",
    title: "Текущее задание",
    current: true,
    summary: "Речевой выдох «Плавный ветерок» (игра «Звёздная дорожка»), пальчиковая гимнастика, фонематический слух [С/З/Ш], когнитивные игры, артикуляционная гимнастика, автоматизация [С] (игра «Насос-шарик» + Занятие 9 с отметками) и [З] (Занятие 4 с отметками + лист № 2), лексическая тема «Зимующие птицы»."
  }
];

(function () {
  const STORAGE_KEY = "florko_pupil_code";
  const BLOCK_COUNT = 7;

  const ADMIN_CODE = "ELENA2026";
  const ADMIN_PUPIL = {
    name: "Елена (логопед)",
    goal: "Тестовый режим: вкладка \u00ABПоймай звук\u00BB разблокирована",
    photoUrl: "",
    avatarIcon: "star",
    hwDate: "2026-12-05",
    hwGiven: true
  };
  let ADMIN_PARAM = false;
  try { ADMIN_PARAM = new URLSearchParams(window.location.search).get("admin") === "1"; } catch (e) {}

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
  const panels = [1, 2, 3, 4, 5, 6, 7].map(function (n) { return document.getElementById("hwPanel" + n); });
  let activeTab = 1;

  let currentCode = "";

  function normalize(code) {
    return String(code).trim().replace(/\s+/g, " ").toUpperCase();
  }

  function findPupil(code) {
    const key = normalize(code);
    if (!key) return null;
    if (key === ADMIN_CODE) return ADMIN_PUPIL;
    for (const saved in PUPILS) {
      if (normalize(saved) === key) return PUPILS[saved];
    }
    return null;
  }

  function phonAdmin() {
    return ADMIN_PARAM || normalize(currentCode) === ADMIN_CODE;
  }

  function applyPhonLock() {
    const phonTab = document.querySelector("#hwPanel3 .hw-subtab[data-zone=\"phon\"]");
    if (!phonTab) return;
    const locked = !phonAdmin();
    phonTab.classList.toggle("is-locked", locked);
    phonTab.setAttribute("aria-disabled", locked ? "true" : "false");
    if (locked) {
      const attnTab = document.querySelector("#hwPanel3 .hw-subtab[data-zone=\"attn\"]");
      const attnZone = document.getElementById("attnZone");
      const phonZone = document.getElementById("phonZone");
      if (attnZone && phonZone && !phonZone.hidden) {
        phonZone.hidden = true;
        attnZone.hidden = false;
        if (attnTab) {
          attnTab.classList.add("is-active");
          attnTab.setAttribute("aria-selected", "true");
        }
        phonTab.classList.remove("is-active");
        phonTab.setAttribute("aria-selected", "false");
      }
    }
  }

  function progressKey() {
    return "florko_hw_progress_v2_" + currentCode;
  }

  function loadProgress() {
    let saved = [];
    try { saved = JSON.parse(localStorage.getItem(progressKey()) || "[]"); } catch (e) {}
    if (!Array.isArray(saved)) saved = [];
    return doneButtons.map(function (_, i) { return saved[i] === true; });
  }

  function saveProgress(state) {
    try { localStorage.setItem(progressKey(), JSON.stringify(state)); } catch (e) {}
  }

  function updateProgressUI() {
    const done = doneButtons.filter(function (btn) { return btn && btn.getAttribute("aria-pressed") === "true"; }).length;
    const label = "Выполнено: " + done + " из " + BLOCK_COUNT + " блоков";
    const pct = Math.round((done / BLOCK_COUNT) * 100) + "%";
    if (progressLabel) progressLabel.textContent = label;
    if (progressFill) progressFill.style.width = pct;
  }

  const BLOCK_SHORT_NAMES = ["Выдох", "Пальчиковая", "Слух", "Когнитивка", "Артикуляция", "Звук", "Лексика"];

  // Отправка прогресса в облако (трекер сам пропустит, если это мой заход)
  function sendProgressEvent() {
    if (!window.SITE_ANALYTICS || typeof window.SITE_ANALYTICS.trackProgress !== "function") return;
    const pupil = findPupil(currentCode);
    if (!pupil) return;
    const state = doneButtons.map(function (b) { return !!b && b.getAttribute("aria-pressed") === "true"; });
    const names = [];
    state.forEach(function (v, i) { if (v) names.push(BLOCK_SHORT_NAMES[i]); });
    window.SITE_ANALYTICS.trackProgress({
      student: pupil.name || currentCode,
      hwDate: pupil.hwDate || "",
      count: state.filter(Boolean).length + " / " + BLOCK_COUNT,
      blocks: names.join(", ")
    });
  }

  function syncTabDone() {
    tabButtons.forEach(function (tab) {
      if (!tab) return;
      const idx = Number(tab.getAttribute("data-tab")) - 1;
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

  function tabKey() { return "florko_hw_tab_" + currentCode; }

  function viewKey() { return "florko_hw_view_" + currentCode; }

  function saveView(view) {
    if (!currentCode) return;
    try { sessionStorage.setItem(viewKey(), view); } catch (e) {}
  }

  function loadView() {
    let v = "diary";
    try { v = sessionStorage.getItem(viewKey()) || "diary"; } catch (e) {}
    return v === "tasks" ? "tasks" : "diary";
  }

  function saveTab() {
    if (!currentCode) return;
    try { sessionStorage.setItem(tabKey(), String(activeTab)); } catch (e) {}
  }

  function loadTab() {
    let n = 1;
    try { n = parseInt(sessionStorage.getItem(tabKey()) || "1", 10); } catch (e) {}
    if (!n || n < 1 || n > BLOCK_COUNT) n = 1;
    return n;
  }

  function showTab(n) {
    activeTab = Math.min(BLOCK_COUNT, Math.max(1, n));
    panels.forEach(function (panel, i) { if (panel) panel.hidden = (i + 1) !== activeTab; });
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
        const key = tab.getAttribute("data-ztab");
        zTabs.forEach(function (t) {
          const on = t === tab;
          t.classList.toggle("is-active", on);
          t.setAttribute("aria-selected", on ? "true" : "false");
        });
        const blockC = document.getElementById("zBlockC");
        const blockZ = document.getElementById("zBlockZ");
        if (blockC) blockC.hidden = key !== "c";
        if (blockZ) blockZ.hidden = key !== "z";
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
    return parseInt(parts[2], 10) + " " + MONTHS[(parseInt(parts[1], 10) - 1) % 12];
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

  function renderDiary() {
    hwDiaryList.textContent = "";
    (window.HW_CALENDAR || HW_CALENDAR).forEach(function (entry) {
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
      card.appendChild(top);

      if (isCurrent) {
        const prog = document.createElement("div");
        prog.className = "hw-diary__progress";
        const label = document.createElement("span");
        label.className = "hw-diary__status";
        label.textContent = "В процессе · выполнено " + doneCount() + " из " + BLOCK_COUNT;
        prog.appendChild(label);
        card.appendChild(prog);
        const open = document.createElement("button");
        open.type = "button";
        open.className = "hw-diary__open";
        open.textContent = "Открыть задания →";
        open.addEventListener("click", function () {
          showTasks();
          showTab(loadTab());
          try { window.scrollTo({ top: 0, behavior: "smooth" }); } catch (e) { window.scrollTo(0, 0); }
        });
        card.appendChild(open);
        hwDiaryList.appendChild(card);
        return;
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
  }

  function showTasks() {
    saveView("tasks");
    setShown(navPupilLink, false);
    setShown(pupilHead, false);
    setShown(hwDiary, false);
    setShown(hwBackToDiary, true);
    setShown(hwNav, true);
    setShown(hwContent, true);
  }

  if (hwBackToDiary) {
    hwBackToDiary.addEventListener("click", function () {
      showDiary();
      try { window.scrollTo({ top: 0, behavior: "smooth" }); } catch (e) { window.scrollTo(0, 0); }
    });
  }

  function renderCabinet(pupil, restoreView) {
    renderAvatar(pupil);
    document.getElementById("pupilName").textContent = pupil.name;
    document.getElementById("pupilGoal").textContent = "· " + pupil.goal;
    if (pupil.hwDate) document.getElementById("hwBadgeDate").textContent = formatDate(pupil.hwDate);

    hwEmpty.hidden = pupil.hwGiven;

    if (pupil.hwGiven) {
      applyProgress();
      showTab(loadTab());
      renderDiary();
      if (restoreView && loadView() === "tasks") showTasks(); else showDiary();
      if (window.HW_GAMES) window.HW_GAMES.onOpen(currentCode);
      if (window.FINGERS_HW) window.FINGERS_HW.onOpen(currentCode);
    } else {
      setShown(navPupilLink, false);
      setShown(pupilHead, false);
      setShown(hwDiary, false);
      setShown(hwBackToDiary, false);
      setShown(hwNav, false);
      setShown(hwContent, false);
      setShown(headProgress, false);
      }
  }

  function openCabinet(code, restoreView) {
    const pupil = findPupil(code);
    if (!pupil) return false;
    currentCode = normalize(code);
    applyPhonLock();
    renderCabinet(pupil, !!restoreView);
    gateView.hidden = true;
    cabinetView.hidden = false;
    setShown(logoutBtn, true);
    if (homeworkSection) homeworkSection.classList.add("hw-has-cabinet");
    document.body.classList.add("hw-has-cabinet");
    if (navPupilLink) {
      navPupilLink.classList.add("is-active");
      navPupilLink.setAttribute("aria-current", "page");
    }
    if (!ADMIN_PARAM) {
      try { localStorage.setItem(STORAGE_KEY, currentCode); } catch (e) {}
    }
    return true;
  }

  function closeCabinet() {
    try {
      if (localStorage.getItem(STORAGE_KEY) === currentCode) localStorage.removeItem(STORAGE_KEY);
    } catch (e) {}
    try { sessionStorage.removeItem(viewKey()); sessionStorage.removeItem(tabKey()); } catch (e) {}
    if (window.HW_GAMES) window.HW_GAMES.onClose();
    if (window.FINGERS_HW) window.FINGERS_HW.onClose();
    cabinetView.hidden = true;
    gateView.hidden = false;
    setShown(logoutBtn, false);
    setShown(hwBackToDiary, false);
    setShown(navPupilLink, true);
    if (homeworkSection) homeworkSection.classList.remove("hw-has-cabinet");
    document.body.classList.remove("hw-has-cabinet");
    loginError.hidden = true;
    codeInput.value = "";
    currentCode = "";
    applyPhonLock();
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

  applyPhonLock();
  if (ADMIN_PARAM) {
    openCabinet(ADMIN_CODE, false);
  } else {
    let saved = "";
    try { saved = localStorage.getItem(STORAGE_KEY) || ""; } catch (e) {}
    if (saved) openCabinet(saved, true);
  }
})();
