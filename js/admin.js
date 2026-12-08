/* ============ admin.html — «Комната логопеда»: трофеи и аналитика учеников ============
   СМЕНА ПАРОЛЯ: поменяйте значение MASTER_PASSWORD ниже.
   ОБЛАЧНАЯ СИНХРОНИЗАЦИЯ: ссылка на Google Apps Script задаётся одной константой
   ANALYTICS_API_URL в самом верху файла js/analytics.js (уже подключена).
   Панель читает данные GET-запросом; при ошибке сети показывает локальные данные.
*/
const MASTER_PASSWORD = "ELENA2026";

(function () {
  const OWNER_KEY = "is_site_owner";
  const CODE_KEY = "florko_pupil_code";

  const AMIR_BLOCKS = ["Выдох", "Пальчиковая", "Слух", "Когнитивка", "Артикуляция", "Звук", "Лексика"];
  const SEMEN_BLOCKS = ["Выдох", "Слух", "Звук [Л]", "Дисграфия", "Текст"];
  const ENDRYU_BLOCKS = ["Речевой выдох", "Слух", "Глагольный тренинг", "Когнитивка", "Артикуляция", "Информация для мамы"];

  const ICONS = {
    rocket: '<svg viewBox="0 0 24 24" width="34" height="34" fill="none" aria-hidden="true">' +
      '<path d="M12 2.5c2.9 2.4 4.4 5.8 4.4 9.6l-1.7 4.2H9.3L7.6 12.1C7.6 8.3 9.1 4.9 12 2.5z" fill="#fff"/>' +
      '<circle cx="12" cy="9.6" r="1.9" fill="#c8a24a"/>' +
      '<path d="M9.5 16.3 7 20.8l3.2-1.5M14.5 16.3 17 20.8l-3.2-1.5" fill="#f4d78a"/></svg>',
    bookcompass: '<svg viewBox="0 0 24 24" width="34" height="34" fill="none" aria-hidden="true">' +
      '<path d="M4 5.5c2.6-.9 5.2-.9 7.4.4v12.6c-2.2-1.3-4.8-1.3-7.4-.4V5.5z" fill="#fff"/>' +
      '<path d="M20 5.5c-2.6-.9-5.2-.9-7.4.4v12.6c2.2-1.3 4.8-1.3 7.4-.4V5.5z" fill="#fdf3d7"/>' +
      '<circle cx="12" cy="12" r="3.4" fill="#c8a24a"/><path d="M12 8.6v3.4h2.4" stroke="#5a4a2a" stroke-width="1.2"/></svg>',
    saturn: '<svg viewBox="0 0 24 24" width="34" height="34" fill="none" aria-hidden="true">' +
      '<ellipse cx="12" cy="12" rx="10.2" ry="3.5" transform="rotate(-22 12 12)" stroke="#fdf3d7" stroke-width="1.7"/>' +
      '<circle cx="12" cy="12" r="6.3" fill="#f2c14e"/>' +
      '<path d="M8.5 9.3c1-1 2.2-1.5 3.5-1.5s2.6.5 3.6 1.5" stroke="#fdf3d7" stroke-width="1.2" fill="none"/>' +
      '<path d="M7.7 14.5c1.3 1 2.7 1.5 4.3 1.5s3.1-.6 4.3-1.6" stroke="#c99a2e" stroke-width="1.1" fill="none"/></svg>',
    star: '<svg viewBox="0 0 24 24" width="34" height="34" fill="none" aria-hidden="true">' +
      '<path d="M12 3.2l2.5 5.4 5.9.7-4.4 4 1.2 5.8L12 16.2l-5.2 2.9 1.2-5.8-4.4-4 5.9-.7L12 3.2z" fill="#f2c14e" stroke="#c99a2e" stroke-width="1.1" stroke-linejoin="round"/>' +
      '<path d="M10.6 9.8c.8-.5 1.7-.6 2.6-.3" stroke="#fdf3d7" stroke-width="1.1" fill="none" stroke-linecap="round"/></svg>'
  };

  const PUPIL_CFG = {
    "АМИР": { total: 7, blocks: AMIR_BLOCKS, icon: "rocket" },
    "СЕМЕН ЗАГРАЙ": {
      total: 5, blocks: SEMEN_BLOCKS, icon: "saturn",
      // Старый код в общей базе (js/pupils-data.js) и прошлых облачных событиях
      hwKey: "СЕМЕН",
      evAliases: ["СЕМЕН", "СЕМЁН", "СЁМЕН"],
      nameKeys: ["СЕМЁН ЗАГРАЙ", "СЕМЕН ЗАГРАЙ"]
    },
    "ЭНДРЮ САБЕР": {
      total: 6, blocks: ENDRYU_BLOCKS, icon: "star",
      evAliases: ["ЭНДРЮ", "ЭНДРЮСАБЕР"],
      nameKeys: ["ЭНДРЮ САБЕР", "ЭНДРЮСАБЕР"]
    }
  };

  const loginView = document.getElementById("loginView");
  const panelView = document.getElementById("panelView");
  const loginForm = document.getElementById("loginForm");
  const masterPass = document.getElementById("masterPass");
  const loginError = document.getElementById("loginError");
  const logoutBtn = document.getElementById("logoutBtn");
  const refreshBtn = document.getElementById("refreshBtn");
  const modeBadge = document.getElementById("modeBadge");
  const syncStatus = document.getElementById("syncStatus");

  function fmtDateTime(iso) {
    const d = new Date(iso);
    if (isNaN(d)) return "—";
    return d.toLocaleDateString("ru-RU") + " " +
      String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0");
  }

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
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

  if (refreshBtn) refreshBtn.addEventListener("click", render);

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
    return "выполнено";
  }

  // Локальный запасной прогресс Амира (localStorage этого браузера)
  function loadLocalState(key, size) {
    let saved = [];
    if (key) {
      try { saved = JSON.parse(localStorage.getItem(key) || "[]"); } catch (e) {}
    }
    if (!Array.isArray(saved)) saved = [];
    const state = [];
    for (let i = 0; i < size; i++) state.push(saved[i] === true);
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

    function setEvent(key, ev) {
      if (!key) return;
      const ts = Date.parse(ev.t || "0") || 0;
      const prev = map[key];
      if (prev && prev.ts >= ts) return;
      map[key] = {
        ts: ts,
        done: parseDone(ev),
        blocks: String(ev.blocks || ""),
        details: String(ev.details || ""),
        assignmentId: ev.assignmentId || ev.hwDate || "",
        count: ev.count || ""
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

  // Самый свежий прогресс ученика среди всех его кодов/имён (включая старые)
  function findProgressEvent(cloud, code, cfg, asg) {
    const codes = [code].concat(cfg.evAliases || []);
    const names = cfg.nameKeys || [];
    let best = null;

    function tryKey(k) {
      const hit = cloud[k];
      if (hit && (!best || hit.ts > best.ts)) best = hit;
    }

    codes.forEach(function (c) { tryKey(asg ? c + "|" + asg : c); });
    names.forEach(function (n) { tryKey(asg ? n + "|" + asg : n); });
    codes.forEach(function (c) { tryKey(c); });
    names.forEach(function (n) { tryKey(n); });
    return best;
  }

  function parseDetails(s) {
    const out = {};
    String(s || "").split(";").forEach(function (p) {
      const i = p.indexOf(":");
      if (i > 0) out[p.slice(0, i)] = p.slice(i + 1);
    });
    return out;
  }

  function stateFromEvent(ev, blocks, restIdx) {
    const lower = String(ev.blocks || "").toLowerCase();
    const state = [];
    let matched = 0;
    for (let i = 0; i < blocks.length; i++) {
      const on = lower.indexOf(blocks[i].toLowerCase()) !== -1;
      state.push(on);
      if (on) matched++;
    }
    if (!matched && ev.done > 0) {
      let filled = 0;
      for (let i = 0; i < blocks.length && filled < ev.done; i++) {
        if (restIdx.indexOf(i) !== -1) continue;
        state[i] = true;
        filled++;
      }
    }
    return state;
  }

  // Индексы блоков-«отдыхаем» (restBlocks у ученика) и индексы рабочих блоков
  function restIndices(cfg, pupil) {
    const restNames = (pupil.restBlocks || []).map(function (x) { return String(x).toLowerCase(); });
    const restIdx = [];
    cfg.blocks.forEach(function (name, i) {
      const n = String(name).toLowerCase();
      for (let r = 0; r < restNames.length; r++) {
        if (restNames[r] && n.indexOf(restNames[r]) !== -1) { restIdx.push(i); break; }
      }
    });
    const activeIdx = [];
    for (let i = 0; i < cfg.blocks.length; i++) if (restIdx.indexOf(i) === -1) activeIdx.push(i);
    return { restIdx: restIdx, activeIdx: activeIdx };
  }

  function buildCard(code, pupil, cfg, ev) {
    const row = document.createElement("div");
    row.className = "prow";

    const given = !!pupil.hwGiven;
    const asg = assignmentId(pupil);
    // «Отдыхаем!» (restBlocks) исключены из уроков, прогресса и ✓-списков,
    // даже если старые отметки по ним пришли из облака.
    const rest = restIndices(cfg, pupil);
    const total = rest.activeIdx.length || cfg.total;
    const state = given
      ? (ev ? stateFromEvent(ev, cfg.blocks, rest.restIdx) : loadLocalState("florko_hw_progress_v2_" + code + "_" + asg, cfg.blocks.length))
      : new Array(cfg.blocks.length).fill(false);
    let done = 0;
    rest.activeIdx.forEach(function (i) { if (state[i]) done++; });
    const pct = given && rest.activeIdx.length ? Math.round((done / total) * 100) : 0;
    const status = assignmentStatus(done, total, given);
    const details = ev ? parseDetails(ev.details) : null;

    const restNamesLower = (pupil.restBlocks || []).map(function (x) { return String(x).toLowerCase(); });
    function isRestLabel(x) {
      const s = String(x).toLowerCase();
      for (let r = 0; r < restNamesLower.length; r++) {
        if (restNamesLower[r] && s.indexOf(restNamesLower[r]) !== -1) return true;
      }
      return false;
    }

    let okList = [];
    let tryList = [];
    if (details && (details.ok || details.try)) {
      okList = (details.ok || "").split(",").filter(Boolean).filter(function (x) { return !isRestLabel(x); });
      tryList = (details.try || "").split(",").filter(Boolean).filter(function (x) { return !isRestLabel(x); });
    } else {
      rest.activeIdx.forEach(function (i) { (state[i] ? okList : tryList).push(cfg.blocks[i]); });
    }

    const main = document.createElement("div");
    main.className = "prow__main";

    const left = document.createElement("div");
    left.className = "prow__left";
    const iconKey = pupil.avatarIcon || cfg.icon;
    left.innerHTML = '<span class="prow__avatar">' + (ICONS[iconKey] || ICONS.rocket) + "</span>" +
      '<span class="prow__id"><span class="prow__namerow"><strong>' + esc(pupil.name || code) + "</strong>" +
      '<span class="prow__code">' + esc(code) + "</span></span>" +
      '<small class="prow__goal">' + esc(pupil.goal || "") + "</small></span>";
    main.appendChild(left);

    const mid = document.createElement("div");
    mid.className = "prow__mid";
    let stars = "";
    for (let i = 0; i < total; i++) stars += '<span class="trophy-star' + (i < done ? "" : " is-dim") + '">⭐</span>';
    let mh = '<span class="prow__prog"><span class="pcard__scale">' + done + " из " + total + "</span>" +
      '<span class="pbar"><span class="pbar__fill' + (pct === 100 ? " is-full" : "") +
      '" style="width:' + pct + '%"></span></span></span>' +
      '<span class="prow__trophies"><span class="pcard__stars">' + stars + "</span>" +
      '<span class="pcard__stamp">' + esc(status) + "</span></span>";
    if (given) {
      mh += '<span class="pc-chip pc-chip--ok">✓ Удалось: ' + okList.length + "</span>" +
        '<span class="pc-chip pc-chip--try">↻ Тренируемся: ' + tryList.length + "</span>";
    }
    mid.innerHTML = mh;
    main.appendChild(mid);

    const right = document.createElement("div");
    right.className = "prow__right";
    const moreBtn = document.createElement("button");
    moreBtn.type = "button";
    moreBtn.className = "btn btn--ghost btn--small2 prow__more";
    moreBtn.textContent = "Подробнее ▼";
    right.appendChild(moreBtn);
    const cabBtn = document.createElement("button");
    cabBtn.type = "button";
    cabBtn.className = "btn btn--small2 prow__cabinet";
    cabBtn.textContent = "Кабинет →";
    cabBtn.addEventListener("click", function () {
      const cabCode = cfg.hwKey || code;
      try { localStorage.setItem(CODE_KEY, cabCode); } catch (e) {}
      window.open("homework.html?pupil=" + encodeURIComponent(cabCode) + "&mode=teacher", "_blank");
    });
    right.appendChild(cabBtn);
    if (window.FLORKO_STAMP_ADMIN) {
      const stampInfo = window.FLORKO_STAMP_ADMIN(cfg.hwKey || code);
      if (stampInfo.stamp) {
        const st = document.createElement("span");
        st.className = "prow__stampchip";
        st.innerHTML = '<span>Отправлено логопеду</span><span>' + esc(stampInfo.stamp) + "</span>";
        right.insertBefore(st, moreBtn);
        const unBtn = document.createElement("button");
        unBtn.type = "button";
        unBtn.className = "btn btn--ghost btn--small2 prow__unst";
        unBtn.textContent = "Снять штамп";
        unBtn.addEventListener("click", function () { stampInfo.remove(); location.reload(); });
        right.appendChild(unBtn);
      }
    }
    main.appendChild(right);
    row.appendChild(main);

    const expand = document.createElement("div");
    expand.className = "prow__expand";
    const inner = document.createElement("div");
    inner.className = "prow__expand-in";
    let eh = '<div class="prow__expand-pad"><div class="pcard__tags">';
    cfg.blocks.forEach(function (name, i) {
      if (rest.restIdx.indexOf(i) !== -1) {
        eh += '<span class="ptag">— ' + esc(name) + ' · отдыхаем</span>';
        return;
      }
      eh += '<span class="ptag' + (state[i] ? " is-done" : "") + '">' +
        (state[i] ? "✓ " : "· ") + esc(name) + "</span>";
    });
    eh += "</div>";
    if (details && (details.lv || details.quiz || details.days || details.lw || details.mem)) {
      eh += '<span class="pcard__minis">' +
        (details.lv ? '<span class="mini-trophy">🎯 Поймано Ь: ' + esc(details.lv) + "</span>" : "") +
        (details.quiz ? '<span class="mini-trophy">📝 Д/Т верно: ' + esc(details.quiz) + "</span>" : "") +
        (details.days ? '<span class="mini-trophy">✍️ Почерк: ' + esc(details.days) + " (чисто: " + esc(details.daysOk || "0") + ")</span>" : "") +
        (details.lw ? '<span class="mini-trophy">🔤 Слова [Л]: ' + esc(details.lw) + "</span>" : "") +
        (details.mem ? '<span class="mini-trophy">🧠 Слухоречевая память: ' + esc(details.mem) + "</span>" : "") +
        "</span>";
    }
    if (given) {
      eh += '<div class="pcard__plates"><div class="plate plate--ok"><h5>✓ Удалось!</h5>' +
        (okList.length ? "<ul>" + okList.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>" : '<p class="plate__none">пока пусто</p>') +
        '</div><div class="plate plate--try"><h5>↻ Тренируемся</h5>' +
        (tryList.length ? "<ul>" + tryList.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>" : '<p class="plate__none">всё выполнено!</p>') +
        "</div></div>";
    }
    if (ev && ev.ts) {
      eh += '<small class="pcard__updated">обновлено: ' + fmtDateTime(new Date(ev.ts).toISOString()) + "</small>";
    }
    eh += "</div>";
    inner.innerHTML = eh;
    expand.appendChild(inner);
    row.appendChild(expand);

    moreBtn.addEventListener("click", function () {
      const open = row.classList.toggle("is-open");
      moreBtn.textContent = open ? "Свернуть ▲" : "Подробнее ▼";
    });
    return row;
  }

  function renderPupilCards(events) {
    const wrap = document.getElementById("pupilCards");
    if (!wrap) return;
    wrap.innerHTML = "";
    const cloud = progressFromEvents(events);
    Object.keys(PUPIL_CFG).forEach(function (code) {
      const cfg = PUPIL_CFG[code];
      const pupil = (window.PUPILS_HW && (window.PUPILS_HW[code] || window.PUPILS_HW[cfg.hwKey])) || null;
      if (!pupil) return;
      const asg = assignmentId(pupil);
      const ev = findProgressEvent(cloud, code, cfg, asg);
      wrap.appendChild(buildCard(code, pupil, cfg, ev));
    });
  }

  function render() {
    window.SITE_ANALYTICS.getEvents(function (events, source) {
      const ok = source === "cloud+local";
      modeBadge.textContent = ok ? "☁ Облако" : "⚠ Локально (нет связи с таблицей)";
      if (syncStatus) syncStatus.textContent = ok
        ? "● Облачная синхронизация с Google Таблицей активна"
        : "● Нет связи с таблицей — показаны локальные данные этого браузера";
      renderPupilCards(events);
      renderCards(events);
      renderVisitsTable(events);
    });
  }

  try {
    if (localStorage.getItem(OWNER_KEY) === "true") showPanel();
    else showLogin();
  } catch (e) {
    showLogin();
  }

  // Автообновление карточек из облака каждые 60 с, пока панель открыта
  setInterval(function () {
    if (!panelView.hidden) render();
  }, 60000);
})();