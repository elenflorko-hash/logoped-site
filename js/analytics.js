/* ============ Трекер посещений и кликов (загружается на index.html и homework.html) ============
   Как это работает:
   1. Если в браузере стоит флаг is_site_owner = true (вы входили в admin.html по
      мастер-паролю) — визиты и клики НЕ записываются. Так ваши собственные
      заходы с компьютера и телефона не попадают в статистику.
   2. Для всех остальных посетителей события пишутся в localStorage этого браузера.
   3. ANALYTICS_API_URL — ссылка на ваш Google Apps Script (веб-приложение), уже
       подключена. События отправляются POST-запросом (mode: 'no-cors'), а
       admin.html читает статистику GET-запросом (облако + локальные данные).

   Клики отслеживаются по атрибуту data-track у кнопок и ссылок (уже проставлен
   на «Записаться», Telegram, WhatsApp и «Отметить выполненным» в ДЗ).
*/
const ANALYTICS_API_URL = 'https://script.google.com/macros/s/AKfycbyTt6DZgfzShDc6NoflJE6X_Ba0EIwmxmB9R99sTKhT3F-vQEpCT-6NdMd1Bw1g-1kB/exec';

(function () {
  const EVENTS_KEY = "florko_site_events_v1";
  const VID_KEY = "florko_visitor_id";
  const OWNER_KEY = "is_site_owner";
  const CODE_KEY = "florko_pupil_code";
  const MAX_EVENTS = 3000;

  // Единый код входа Семёна Заграй: старые варианты кода пишутся в облако им
  const PUPIL_CODE_BIND = {
    "СЕМЕН": "СЕМЕН ЗАГРАЙ",
    "СЕМЁН": "СЕМЕН ЗАГРАЙ",
    "СЁМЕН": "СЕМЕН ЗАГРАЙ",
    "СЕМЁН ЗАГРАЙ": "СЕМЕН ЗАГРАЙ",
    "СЕМЕН ЗАГРАЙ": "СЕМЕН ЗАГРАЙ",
    "ЭНДРЮ": "ЭНДРЮ САБЕР",
    "ЭНДРЮСАБЕР": "ЭНДРЮ САБЕР",
    "ЭНДРЮ САБЕР": "ЭНДРЮ САБЕР"
  };

  function bindPupilCode(code) {
    const key = String(code || "").trim().replace(/\s+/g, " ").toUpperCase();
    return PUPIL_CODE_BIND[key] || "";
  }

  function storeGet(key) {
    try { return localStorage.getItem(key) || ""; } catch (e) { return ""; }
  }

  function storeSet(key, value) {
    try { localStorage.setItem(key, value); } catch (e) {}
  }

  function isOwner() {
    return storeGet(OWNER_KEY) === "true";
  }

  function visitorId() {
    let v = storeGet(VID_KEY);
    if (!v) {
      v = "v" + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
      storeSet(VID_KEY, v);
    }
    return v;
  }

  function currentPage() {
    return /homework/i.test(location.pathname) ? "Кабинет ученика" : "Главная";
  }

  function pupilCode() {
    const raw = storeGet(CODE_KEY);
    return bindPupilCode(raw) || raw;
  }

  function source() {
    const param = new URLSearchParams(location.search).get("utm_source") ||
                  new URLSearchParams(location.search).get("from") || "";
    const ref = document.referrer || "";
    let host = "";
    try { host = ref ? new URL(ref).hostname.toLowerCase() : ""; } catch (e) { host = ""; }
    const key = (param + " " + host).toLowerCase();
    if (!ref && !param) return "Прямой заход";
    if (key.indexOf("vk") !== -1) return "ВК";
    if (key.indexOf("yandex") !== -1) return "Яндекс";
    if (key.indexOf("google") !== -1) return "Google";
    if (key.indexOf("t.me") !== -1 || key.indexOf("telegram") !== -1) return "Telegram";
    if (key.indexOf("whatsapp") !== -1) return "WhatsApp";
    if (host && host.indexOf(location.hostname.toLowerCase()) !== -1) return "Этот сайт";
    return host || param || "Другой сайт";
  }

  function localEvents() {
    let arr = [];
    try { arr = JSON.parse(storeGet(EVENTS_KEY) || "[]"); } catch (e) {}
    if (!Array.isArray(arr)) arr = [];
    return arr;
  }

  function saveLocal(ev) {
    const arr = localEvents();
    arr.push(ev);
    if (arr.length > MAX_EVENTS) arr.splice(0, arr.length - MAX_EVENTS);
    storeSet(EVENTS_KEY, JSON.stringify(arr));
  }

  // POST на Google Apps Script (mode: 'no-cors' — как в задании)
  function pushCloud(ev) {
    if (!ANALYTICS_API_URL) return;
    try {
      fetch(ANALYTICS_API_URL, {
        method: "POST",
        mode: "no-cors",
        body: JSON.stringify(ev)
      });
    } catch (e) {}
  }

  function record(ev) {
    if (isOwner()) return;
    ev.t = new Date().toISOString();
    ev.vid = visitorId();
    saveLocal(ev);
    pushCloud(ev);
  }

  // На самом admin.html ничего не записываем — там файл нужен только для чтения статистики
  const isAdmin = /admin/i.test(location.pathname);

  // Визит: отправляется при каждом открытии страницы
  const page = currentPage();
  if (!isAdmin) {
    record({
      type: "visit",
      page: page,
      source: source(),
      action: "Открытие страницы",
      code: page === "Кабинет ученика" ? pupilCode() : ""
    });
  }

  // Клики по важным кнопкам (атрибут data-track)
  if (!isAdmin) {
    document.addEventListener("click", function (e) {
      const el = e.target && e.target.closest ? e.target.closest("[data-track]") : null;
      if (!el) return;
      record({
        type: "visit",
        page: page,
        source: source(),
        action: el.getAttribute("data-track") || (el.textContent || "").trim().slice(0, 40),
        code: page === "Кабинет ученика" ? pupilCode() : ""
      });
    }, true);
  }

  // Прогресс ученика (от homework.html при изменении отметок ДЗ)
  function trackProgress(data) {
    if (isAdmin || isOwner() || !data) return;
    const done = typeof data.done === "number" ? data.done : "";
    const total = typeof data.total === "number" ? data.total : "";
    record({
      type: "progress",
      page: "Кабинет ученика",
      source: source(),
      code: bindPupilCode(data.code) || data.code || pupilCode(),
      student: data.student || "",
      hwDate: data.hwDate || "",
      assignmentId: data.assignmentId || data.hwDate || "",
      done: done,
      total: total,
      count: data.count || "",
      percent: data.percent || "",
      blocks: data.blocks || "",
      details: data.details || ""
    });
  }

  // Google Таблица хранит даты как ячейки-даты (полночь GMT+3), поэтому в JSON
  // hwId "2026-12-05" возвращается как "2026-12-04T21:00:00.000Z" — возвращаем дату как есть.
  function normDate(v) {
    const s = String(v || "").trim();
    if (!/^\d{4}-\d{2}-\d{2}[T ]/.test(s)) return s;
    const d = new Date(s);
    if (isNaN(d)) return s;
    return new Date(d.getTime() + 3 * 3600 * 1000).toISOString().slice(0, 10);
  }

  // doGet уже работает: {"visits":[...], "progress":[[ученик, hwDate, "4 / 5", блоки, получено]]}
  function cloudEvents(data) {
    if (Array.isArray(data)) return data;
    if (data && Array.isArray(data.events)) return data.events;
    const out = [];
    if (data && Array.isArray(data.progress)) {
      data.progress.forEach(function (row) {
        if (!Array.isArray(row)) return;
        const asg = normDate(row[1]);
        out.push({
          t: String(row[4] || row[1] || ""),
          type: "progress",
          student: String(row[0] || ""),
          hwDate: asg,
          assignmentId: asg,
          count: String(row[2] || ""),
          blocks: String(row[3] || "")
        });
      });
    }
    return out;
  }

  // Общий доступ для admin.html и homework.js
  window.SITE_ANALYTICS = {
    EVENTS_KEY: EVENTS_KEY,
    ANALYTICS_API_URL: ANALYTICS_API_URL,
    isOwner: isOwner,
    trackProgress: trackProgress,
    getEvents: function (callback) {
      const local = localEvents();
      if (!ANALYTICS_API_URL) { callback(local, "local"); return; }
      fetch(ANALYTICS_API_URL + "?action=events")
        .then(function (r) { return r.json(); })
        .then(function (data) {
          const cloud = cloudEvents(data);
          const seen = {};
          const merged = [];
          cloud.concat(local).forEach(function (ev) {
            const key = (ev.t || "") + "|" + (ev.vid || "") + "|" + (ev.type || "") + "|" +
                        (ev.action || ev.label || "") + "|" + (ev.code || "") + "|" + (ev.student || "") + "|" +
                        (ev.assignmentId || ev.hwDate || "") + "|" + (ev.count || "") + "|" + (ev.details || "");
            if (!seen[key]) { seen[key] = 1; merged.push(ev); }
          });
          callback(merged, "cloud+local");
        })
        .catch(function () { callback(local, "local-only-network-error"); });
    }
  };
})();
