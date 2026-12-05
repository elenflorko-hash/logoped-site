/* ============ admin.html — закрытая панель управления и аналитики ============
   СМЕНА ПАРОЛЯ: поменяйте значение MASTER_PASSWORD ниже.
   ОБЛАЧНАЯ СИНХРОНИЗАЦИЯ: ссылка на Google Apps Script задаётся одной константой
   ANALYTICS_API_URL в самом верху файла js/analytics.js (уже подключена).
   Панель читает данные GET-запросом; при ошибке сети показывает локальные данные.
*/
const MASTER_PASSWORD = "ELENA2026";

(function () {
  const OWNER_KEY = "is_site_owner";
  const BLOCK_NAMES = ["Выдох", "Пальчиковая", "Слух", "Когнитивка", "Артикуляция", "Звук", "Лексика"];

  const loginView = document.getElementById("loginView");
  const panelView = document.getElementById("panelView");
  const loginForm = document.getElementById("loginForm");
  const masterPass = document.getElementById("masterPass");
  const loginError = document.getElementById("loginError");
  const logoutBtn = document.getElementById("logoutBtn");
  const refreshBtn = document.getElementById("refreshBtn");
  const modeBadge = document.getElementById("modeBadge");
  const apiUrlDisplay = document.getElementById("apiUrlDisplay");

  function fmtDateTime(iso) {
    const d = new Date(iso);
    if (isNaN(d)) return "—";
    return d.toLocaleDateString("ru-RU") + " " +
      String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0");
  }

  function fmtDate(ymd) {
    if (!ymd) return "—";
    const parts = String(ymd).split("-");
    if (parts.length !== 3) return ymd;
    return parts[2] + "." + parts[1] + "." + parts[0];
  }

  function showPanel() {
    loginView.hidden = true;
    panelView.hidden = false;
    render();
  }

  function showLogin() {
    panelView.hidden = true;
    loginView.hidden = false;
    masterPass.value = "";
    masterPass.focus();
  }

  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const pass = masterPass.value.trim();
    if (pass === MASTER_PASSWORD) {
      try { localStorage.setItem(OWNER_KEY, "true"); } catch (err) {}
      loginError.hidden = true;
      showPanel();
    } else {
      loginError.textContent = pass === "" ? "Введите мастер-пароль" : "Неверный пароль. Попробуйте ещё раз.";
      loginError.hidden = false;
      masterPass.select();
    }
  });

  logoutBtn.addEventListener("click", function () {
    try { localStorage.removeItem(OWNER_KEY); } catch (e) {}
    showLogin();
  });

  refreshBtn.addEventListener("click", render);

  function startOfToday() {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    return d.getTime();
  }

  function uniqueVisitors(events, fromTs) {
    const seen = {};
    let n = 0;
    events.forEach(function (ev) {
      if (ev.type !== "visit") return;
      const ts = Date.parse(ev.t || "");
      if (!(ts >= fromTs)) return;
      const id = ev.vid || ev.code || "";
      if (!id) return;
      if (!seen[id]) { seen[id] = 1; n++; }
    });
    return n;
  }

  function renderCards(events) {
    const now = Date.now();
    document.getElementById("statToday").textContent = uniqueVisitors(events, startOfToday());
    document.getElementById("stat7").textContent = uniqueVisitors(events, now - 7 * 86400000);
    document.getElementById("stat30").textContent = uniqueVisitors(events, now - 30 * 86400000);
    let clicks = 0;
    events.forEach(function (ev) {
      if (ev.type !== "visit" && ev.type !== "click") return;
      const label = ev.action || ev.label || "";
      if (!label || /открытие/i.test(label)) return;
      if (/записаться/i.test(label) || /telegram/i.test(label) || /whatsapp/i.test(label)) clicks++;
    });
    document.getElementById("statClicks").textContent = clicks;
  }

  function renderVisitsTable(events) {
    const body = document.getElementById("visitsBody");
    body.innerHTML = "";
    const rows = events.filter(function (ev) { return ev.type === "visit" || ev.type === "click"; })
      .sort(function (a, b) { return Date.parse(b.t || 0) - Date.parse(a.t || 0); })
      .slice(0, 30);
    if (!rows.length) {
      body.innerHTML = '<tr><td colspan="4" class="admin-empty">Пока нет данных: события появятся, когда страницу откроет посетитель (не владелец сайта).</td></tr>';
      return;
    }
    rows.forEach(function (ev) {
      let action = ev.action || "";
      if (ev.type === "click") action = "Клик: " + (ev.label || "кнопка");
      if (!action) action = "Открытие страницы";
      const tr = document.createElement("tr");
      const page = (ev.page || "—") + (ev.code ? " · " + ev.code : "");
      [fmtDateTime(ev.t), page, ev.source || ev.src || "—", action].forEach(function (text) {
        const td = document.createElement("td");
        td.textContent = text;
        tr.appendChild(td);
      });
      body.appendChild(tr);
    });
  }

  function assignmentId(pupil) {
    return String((pupil && (pupil.hwId || pupil.hwDate)) || "").trim();
  }

  function assignmentStatus(done, total, given) {
    if (!given) return "не выдано";
    if (done <= 0) return "выдано";
    if (done < total) return "начато";
    return "выполнено учеником";
  }

  function loadPupilProgress(code, id) {
    const key = code && id ? "florko_hw_progress_v2_" + code + "_" + id : "";
    let saved = [];
    if (key) {
      try { saved = JSON.parse(localStorage.getItem(key) || "[]"); } catch (e) {}
    }
    if (!Array.isArray(saved)) saved = [];
    const state = [];
    for (let i = 0; i < 7; i++) state.push(saved[i] === true);
    return state;
  }

  // Последние события прогресса (type:'progress') по коду ученика + ID задания
  function progressFromEvents(events) {
    const map = {};

    function parseDone(ev) {
      if (typeof ev.done === "number") return ev.done;
      const m = /(\d+)\s*\/\s*(\d+)/.exec(ev.count || "");
      if (m) return parseInt(m[1], 10) || 0;
      return 0;
    }

    function makeState(ev, done) {
      const blocks = String(ev.blocks || "").toLowerCase();
      const state = [];
      let matched = 0;
      for (let i = 0; i < 7; i++) {
        const on = blocks.indexOf(BLOCK_NAMES[i].toLowerCase()) !== -1;
        state.push(on);
        if (on) matched++;
      }
      if (!matched && done > 0) {
        for (let i = 0; i < Math.min(done, 7); i++) state[i] = true;
      }
      return state;
    }

    function setEvent(key, ev) {
      if (!key) return;
      const ts = Date.parse(ev.t || "0") || 0;
      const prev = map[key];
      if (prev && prev.ts >= ts) return;
      const done = parseDone(ev);
      const state = makeState(ev, done);
      map[key] = {
        ts: ts,
        code: String(ev.code || "").trim().toUpperCase(),
        student: ev.student || "",
        done: done,
        state: state,
        hwDate: ev.hwDate || "",
        assignmentId: ev.assignmentId || ev.hwDate || "",
        percent: ev.percent || "",
        count: ev.count || (done + " / 7")
      };
    }

    events.forEach(function (ev) {
      if (ev.type !== "progress") return;
      const code = String(ev.code || "").trim().toUpperCase();
      const name = String(ev.student || "").trim().toUpperCase();
      const asg = String(ev.assignmentId || ev.hwDate || "").trim();
      if (code && asg) setEvent(code + "|" + asg, ev);
      if (name && asg) setEvent(name + "|" + asg, ev);
      if (code && !asg) setEvent(code, ev);
      if (name && !asg) setEvent(name, ev);
    });
    return map;
  }

  function renderPupilsTable(events) {
    const body = document.getElementById("pupilsBody");
    body.innerHTML = "";
    const data = window.PUPILS_HW || {};
    const cloud = progressFromEvents(events);
    Object.keys(data).forEach(function (code) {
      if (code === "ДЕМО") return;
      const pupil = data[code];
      const nameKey = String(pupil.name || code).trim().toUpperCase();
      const asg = assignmentId(pupil);
      const ev = asg ? (cloud[code + "|" + asg] || cloud[nameKey + "|" + asg] || null) : (cloud[code] || cloud[nameKey] || null);
      const showCurrent = !!pupil.hwGiven;
      const state = showCurrent ? (ev ? ev.state : loadPupilProgress(code, asg)) : [];
      const done = showCurrent ? (ev ? ev.done : state.filter(Boolean).length) : 0;
      const pct = showCurrent ? Math.round((done / 7) * 100) : 0;
      const status = assignmentStatus(done, 7, showCurrent);

      const tr = document.createElement("tr");

      const tdName = document.createElement("td");
      tdName.innerHTML = '<span class="pupil-cell"><span class="pupil-emoji">' + (pupil.avatarEmoji || "👧") +
        "</span><span class=\"pupil-meta\"><strong>" + (pupil.name || code) + "</strong><small>код: " + code + "</small></span></span>";
      tr.appendChild(tdName);

      const tdDate = document.createElement("td");
      tdDate.innerHTML = (showCurrent && asg ? fmtDate(asg) : "—") + "<br><small>" + status + "</small>";
      tr.appendChild(tdDate);

      const tdProgress = document.createElement("td");
      tdProgress.innerHTML = '<span class="progress-wrap"><span class="progress-text">' + done + " / 7</span>" +
        '<span class="progress-bar"><span class="progress-bar__fill' + (pct === 100 ? " is-full" : "") +
        '" style="width:' + pct + '%"></span></span></span>';
      tr.appendChild(tdProgress);

      const tdBlocks = document.createElement("td");
      let badges = "";
      for (let i = 0; i < 7; i++) {
        badges += '<span class="block-badge' + (state[i] ? " is-done" : "") + '" title="' + BLOCK_NAMES[i] + '">' +
          (state[i] ? "✓" : (i + 1)) + "</span>";
      }
      tdBlocks.innerHTML = '<span class="badge-row">' + badges + "</span>";
      tr.appendChild(tdBlocks);

      const tdActivity = document.createElement("td");
      tdActivity.textContent = (showCurrent && ev && ev.ts) ? fmtDateTime(new Date(ev.ts).toISOString()) : "нет данных";
      tr.appendChild(tdActivity);

      body.appendChild(tr);
    });
  }
  function render() {
    const apiUrl = (window.SITE_ANALYTICS && window.SITE_ANALYTICS.ANALYTICS_API_URL) || "";
    apiUrlDisplay.textContent = apiUrl || "не задан — панель работает в локальном демо-режиме (данные localStorage этого браузера)";
    if (!window.SITE_ANALYTICS || typeof window.SITE_ANALYTICS.getEvents !== "function") {
      document.getElementById("visitsBody").innerHTML =
        '<tr><td colspan="4" class="admin-empty">Не загружен js/analytics.js. Проверьте, что он подключён в admin.html.</td></tr>';
      return;
    }
    window.SITE_ANALYTICS.getEvents(function (events, mode) {
      if (modeBadge) {
        if (mode === "cloud+local") {
          modeBadge.textContent = "☁ Данные из облака + локальные";
        } else if (mode === "local-only-network-error") {
          modeBadge.textContent = "⚠ Сеть недоступна — показаны локальные данные";
        } else {
          modeBadge.textContent = "Локальный режим (localStorage)";
        }
      }
      renderCards(events);
      renderVisitsTable(events);
      renderPupilsTable(events);
    });
  }

  let ownerFlag = false;
  try { ownerFlag = localStorage.getItem(OWNER_KEY) === "true"; } catch (e) {}
  if (ownerFlag) {
    showPanel();
  } else {
    showLogin();
  }
})();