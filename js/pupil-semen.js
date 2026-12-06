/* Профиль «Семён Заграй» (код СЕМЕН/СЁМЕН/СЕМЁН): данные + режим 5 индивидуальных блоков.
   Модуль лёгкий, загружается ДО js/pupils-data.js и js/homework.js.
   Структура Амира (7 блоков, js/homework.js) не изменяется. */
(function () {
  "use strict";
  var HW_ID = "2026-12-05";

  window.SEMEN_HW = {
    name: "Семён Заграй",
    goal: "Дислексия и дисграфия: мягкий знак (Ь) и звук [Л].",
    mom: "Ирина",
    schedule: "2 класс",
    hwId: HW_ID,
    hwDate: HW_ID,
    avatarIcon: "saturn",
    hwGiven: true
  };

  var CODE = "СЕМЕН";
  var BLOCKS = [
    { id: "exhale", tab: "1. Выдох", short: "Речевой выдох" },
    { id: "hearing", tab: "2. Слух", short: "Слух" },
    { id: "soundl", tab: "3. Звук [Л]", short: "Автоматизация [Л]" },
    { id: "dys", tab: "4. Дисграфия", short: "Дисграфия и дислексия" },
    { id: "text", tab: "5. Текст", short: "Работа с текстом" }
  ];
  var NOTE = "На последних занятиях: гласные Ю, Ё, Я, Й (две буквы на два звука), ЖИ-ШИ. Спроси, что нового. Фокус недели — мягкий знак (Ь) и звук [Л].";

  var PAIRS = [["л", "ль"], ["н", "нь"], ["т", "ть"], ["д", "дь"], ["с", "сь"], ["р", "рь"]];
  var SYLS = [["ля", "лья"], ["лё", "льё"], ["ню", "нью"], ["тя", "тья"], ["дю", "дью"], ["си", "сьи"]];
  var WORDS = [["Соль", 1], ["стол", 0], ["конь", 1], ["сон", 0], ["день", 1], ["дом", 0], ["пить", 1], ["кот", 0], ["дождь", 1], ["мост", 0], ["ель", 1], ["пол", 0], ["пьёт", 1], ["поёт", 0], ["льёт", 1], ["лот", 0], ["мальчик", 1], ["банан", 0], ["сильный", 1], ["пушистый", 0]];
  var LWORDS = ["наступил", "синица", "лопата", "гулять", "льдинку", "ель", "льёт", "сладкий", "любят", "читать"];
  var QUIZ = [["_ом", "Д"], ["_очка", "Т"], ["_ачка", "Д"], ["у_очка", "Д"], ["_рава", "Т"], ["_рова", "Д"], ["пло_ы", "Д"], ["во_а", "Д"], ["ва_а", "Т"], ["дож_ь", "Д"], ["те_радь", "Т"]];
  var TEXT1 = "Наступил морозный день. На ветке сидит синица. К дому бежит рыжий кот. У двери стоит лопата. Дети идут гулять в парк. Они берут санки и льдинку.";
  var TEXT2 = "У дома растёт высокая ель. На улице льёт дождь. Юра и Таня сидят дома. Они пьют сладкий чай с мёдом. У Тани есть тетрадь. Дети любят читать сказки.";
  var TASKS = [
    { id: "t1", q: "Посчитай предложения. Сколько их?", a: "Ответ: 6 предложений." },
    { id: "t2", q: "Самодиктант: назови 3–4 слова с мягким знаком (Ь) и запиши их в тетрадь.", a: "" },
    { id: "t3", q: "Раздели слова чертой на слоги: льёт, ель, синица, чай.", a: "" },
    { id: "t4", q: "Обведи зелёным заглавные буквы и букву Ь. Какую букву смягчил Ь?", a: "Ответ: Ь смягчает предшествующую согласную: л→ль, с→сь, н→нь." },
    { id: "t5", q: "Разбери 2–3 слова по буквам: сколько букв, сколько звуков?", a: "" }
  ];

  var LS = window.localStorage;

  function norm(s) {
    return String(s || "").toUpperCase().trim().replace(/\s+/g, "").replace(/Ё/g, "Е");
  }

  function urlParam(name) {
    try { return new URLSearchParams(window.location.search).get(name) || ""; } catch (e) { return ""; }
  }
  // Тестовый режим логопеда: ?mode=teacher или код ELENA2026 — весь прогресс пишется
  // только в изолированные ключи florko_test_... и не уходит в облако.
  var TEST = urlParam("mode") === "teacher" ||
    norm(urlParam("pupil")) === "ELENA2026" ||
    norm(LS.getItem("florko_pupil_code") || "") === "ELENA2026";

  var LSK_DONE = (TEST ? "florko_test_semen_done_v1_" : "florko_semen_done_v1_");
  var LSK_TRACK = (TEST ? "florko_test_semen_track_v1_" : "florko_semen_track_v1_");
  var LSK_LV = (TEST ? "florko_test_semen_lv_v1_" : "florko_semen_lv_v1_");
  var MEM_PFX = TEST ? "florko_test_hw_semen_mem_" : "florko_hw_semen_mem_";
  function $(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  var active = false, built = false;
  var panel1OrigParent = null;
  var state = { done: [false, false, false, false, false], track: {}, lv: {} };

  function loadState() {
    try {
      var d = JSON.parse(LS.getItem(LSK_DONE + HW_ID) || "null");
      if (Array.isArray(d) && d.length === 5) state.done = d.map(Boolean);
      state.track = JSON.parse(LS.getItem(LSK_TRACK + HW_ID) || "{}") || {};
      state.lv = JSON.parse(LS.getItem(LSK_LV + HW_ID) || "{}") || {};
    } catch (e) {}
  }
  function saveDone() { try { LS.setItem(LSK_DONE + HW_ID, JSON.stringify(state.done)); } catch (e) {} sendCloud(); }
  function saveTrack() { try { LS.setItem(LSK_TRACK + HW_ID, JSON.stringify(state.track)); } catch (e) {} checkAuto(); sendCloud(); }
  function saveLv() { try { LS.setItem(LSK_LV + HW_ID, JSON.stringify(state.lv)); } catch (e) {} sendCloud(); }

  // Отправка прогресса и разбора «Удалось!/Тренируемся» в облако (для панели логопеда)
  function sendCloud() {
    if (TEST) return;
    try {
      if (!window.SITE_ANALYTICS || typeof window.SITE_ANALYTICS.trackProgress !== "function") return;
      var tags = ["Выдох", "Слух", "Звук [Л]", "Дисграфия", "Текст"];
      var names = [];
      for (var i = 0; i < 5; i++) if (state.done[i]) names.push(tags[i]);
      var n = names.length;
      var LBL = {
        hold: "л-л-л удержание", sheets: "Лист дисграфии",
        t1: "Задание: предложения", t2: "Задание: самодиктант", t3: "Задание: слоги",
        t4: "Задание: заглавные и Ь", t5: "Задание: буквы и звуки"
      };
      function lbl(k) {
        if (LBL[k]) return LBL[k];
        var m = /^lw(\d+)$/.exec(k);
        return m ? (LWORDS[+m[1]] || k) : k;
      }
      var okArr = [], tryArr = [];
      for (var k in state.track) {
        if (k === "days") continue;
        var v = state.track[k];
        if (v === "ok") okArr.push(lbl(k));
        else if (v === "try") tryArr.push(lbl(k));
      }
      var days = trackDays(), daysOk = 0;
      for (var d = 0; d < days.length; d++) if (days[d] === "ok") daysOk++;
      var lw = 0; for (var j = 0; j < LWORDS.length; j++) if (state.track["lw" + j] === "ok") lw++;
      var qc = 0; for (var q = 0; q < QUIZ.length; q++) if (state.track["q" + q] === "right") qc++;
      var lvT = PAIRS.length + SYLS.length + WORDS.length, lvC = 0;
      for (var m2 in state.lv) if (state.lv[m2]) lvC++;
      var memPart = "";
      var mb = memBest();
      if (mb !== null) memPart = ";mem:" + mb + "/10";
      window.SITE_ANALYTICS.trackProgress({
        code: CODE,
        student: window.SEMEN_HW.name,
        hwDate: HW_ID,
        assignmentId: HW_ID,
        done: n,
        total: 5,
        count: n + " / 5",
        percent: Math.round((n / 5) * 100) + "%",
        blocks: names.join(", "),
        details: "ok:" + okArr.join(",") + ";try:" + tryArr.join(",") + ";lw:" + lw + "/" + LWORDS.length +
          ";quiz:" + qc + "/" + QUIZ.length + ";days:" + days.length + "/5;daysOk:" + daysOk + ";lv:" + lvC + "/" + lvT + memPart
      });
    } catch (e) {}
  }

  var root, diaryBtn;
  function ensureCss() {
    if ($("semenCss")) return;
    var css =
      "#semenRoot{margin-top:4px}" +
      ".semen-nav{display:flex;flex-wrap:wrap;gap:8px;margin:14px 0 16px}" +
      ".semen-tab{border:1px solid #d8c9a3;background:#fffdf5;border-radius:999px;padding:8px 14px;font:inherit;font-weight:600;color:#5a4a2a;cursor:pointer}" +
      ".semen-tab.is-active{background:#3f6d4e;border-color:#3f6d4e;color:#fff}" +
      ".semen-card{background:#fff;border:1px solid #e6dcc2;border-radius:16px;padding:16px 18px;margin:0 0 14px;box-shadow:0 2px 10px rgba(80,60,20,.05)}" +
      ".semen-card h4{margin:0 0 8px;font-size:1.02rem}" +
      ".semen-note{font-size:.92rem;color:#6b5c3d;background:#faf6ea;border-radius:10px;padding:10px 12px;margin:8px 0}" +
      ".semen-chips{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0}" +
      ".semen-chip{border:1.5px solid #d8c9a3;background:#fffdf5;border-radius:12px;padding:8px 14px;font:inherit;font-weight:600;color:#4a3c22;cursor:pointer}" +
      ".semen-chip.is-done{background:#e3f1e4;border-color:#3f6d4e;color:#28513a}" +
      ".semen-chip .badge{display:inline-block;font-size:.72rem;margin-left:6px;border-radius:8px;padding:1px 6px;background:#3f6d4e;color:#fff}" +
      ".semen-chip .badge--hard{background:#8a6d3b}" +
      ".semen-lvl{border-left:3px solid #d8c9a3;padding-left:12px;margin:12px 0}" +
      ".semen-lvl__cnt{font-size:.85rem;color:#6b5c3d;margin-left:8px}" +
      ".semen-minicnt{font-size:.85rem;color:#6b5c3d;margin-left:8px}" +
      ".semen-acts{display:flex;gap:8px;margin:6px 0;flex-wrap:wrap}" +
      ".semen-mini{border:1px solid #cbbd9c;background:#fffdf5;border-radius:9px;padding:4px 10px;font:inherit;font-size:.85rem;cursor:pointer;color:#4a3c22}" +
      ".semen-mini.is-on{background:#3f6d4e;border-color:#3f6d4e;color:#fff}" +
      ".semen-mini--try.is-on{background:#a8762f;border-color:#a8762f;color:#fff}" +
      ".semen-word{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:7px 10px;border-bottom:1px dashed #e0d6bc}" +
      ".semen-word:last-child{border-bottom:0}" +
      ".semen-word.is-ok{background:#eaf5eb;border-radius:8px}" +
      ".semen-word.is-try{background:#fbf2e2;border-radius:8px}" +
      ".semen-tracker{display:flex;gap:8px;margin:10px 0;flex-wrap:wrap}" +
      ".semen-day{width:44px;height:44px;border-radius:10px;border:1.5px solid #d8c9a3;background:#fffdf5;color:#5a4a2a;font-weight:700;display:flex;align-items:center;justify-content:center}" +
      ".semen-day.is-ok{background:#3f6d4e;border-color:#3f6d4e;color:#fff}" +
      ".semen-day.is-try{background:#a8762f;border-color:#a8762f;color:#fff}" +
      ".semen-quiz{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0}" +
      ".semen-quiz__item{display:flex;align-items:center;gap:6px}" +
      ".semen-quiz__w{font-weight:700;border:1.5px solid #d8c9a3;border-radius:10px;padding:6px 10px;background:#fffdf5}" +
      ".semen-quiz__w.is-right{border-color:#3f6d4e;background:#e3f1e4;color:#28513a}" +
      ".semen-quiz__w.is-wrong{border-color:#b4453c;background:#fbe6e4;color:#8c2f28}" +
      ".semen-notebook{position:relative;font-family:Georgia,'Times New Roman',serif;font-size:1.06rem;line-height:34px;color:#2b3a55;border:1px solid #e0d6bc;border-radius:12px;padding:10px 14px 10px 46px;margin:8px 0;background-image:repeating-linear-gradient(to bottom,transparent 0,transparent 33px,#cfe0ef 33px,#cfe0ef 34px)}" +
      ".semen-notebook::before{content:'';position:absolute;top:0;bottom:0;left:36px;width:1.5px;background:#e7a9a2}" +
      ".semen-notebook mark{background:#ffe9a8;color:inherit;border-radius:3px}" +
      ".semen-subtabs{display:flex;gap:8px;margin:10px 0;flex-wrap:wrap}" +
      ".semen-diary{border:1.5px dashed #d8c9a3;border-radius:16px;padding:14px 16px;background:#fffdf5}" +
      ".semen-diary__spread{display:grid;grid-template-columns:1fr 1fr;gap:12px 24px;align-items:stretch}" +
      ".semen-diary__left{display:flex;flex-direction:column;justify-content:space-between;gap:10px;min-width:0}" +
      ".semen-diary__left .semen-row{margin-top:0}" +
      ".semen-diary__marks{display:grid;grid-template-columns:1fr 1fr;gap:16px;min-width:0}" +
      ".semen-diary__status{font-size:.95rem;margin:0;color:#5a4a2a}" +
      "@media(max-width:640px){.semen-diary__spread{grid-template-columns:1fr;gap:12px}}" +
      ".semen-dmarkcol{display:flex;flex-direction:column;min-width:0}" +
      ".semen-drow{display:flex;align-items:center;height:28px;padding:0 8px;background:none;border:0;font-family:inherit;font-style:normal;font-size:13.5px;color:#4a3c22;text-align:left;cursor:pointer;border-radius:6px}" +
      ".semen-drow:hover{background:rgba(122,101,64,.08)}" +
      ".semen-drow__name{flex:1;min-width:0}" +
      ".semen-drow__cell{flex:none;width:56px;text-align:center;border-left:1.5px solid #cbb98e;font-weight:800;color:#b9a67a}" +
      ".semen-drow.is-done .semen-drow__cell{color:#28513a}" +
      ".semen-drow.is-done .semen-drow__name{color:#28513a}" +
      ".semen-modal{position:fixed;inset:0;background:rgba(25,22,15,.55);z-index:90;display:flex;align-items:center;justify-content:center;padding:16px}" +
      ".semen-modal__box{background:#fff;border-radius:16px;max-width:560px;width:100%;padding:18px 20px;max-height:86vh;overflow:auto}" +
      ".semen-modal textarea{width:100%;min-height:180px;font:inherit;border:1px solid #d8c9a3;border-radius:10px;padding:10px;box-sizing:border-box}" +
      ".semen-row{display:flex;gap:10px;flex-wrap:wrap;margin-top:12px}" +
      ".semen-btn{border:0;border-radius:10px;padding:10px 16px;font:inherit;font-weight:700;cursor:pointer;background:#3f6d4e;color:#fff}" +
      ".semen-btn--ghost{background:#efe7d2;color:#5a4a2a}" +
      ".semen-hint{font-size:.86rem;color:#6b5c3d}";
    var st = document.createElement("style");
    st.id = "semenCss";
    st.textContent = css;
    document.head.appendChild(st);
  }

  function chipList(id, items, flagMode) {
    var h = "";
    for (var i = 0; i < items.length; i++) {
      var it = items[i];
      var label = flagMode ? esc(it[0]) : esc(it.join(" — "));
      h += '<button type="button" class="semen-chip" data-lv="' + id + '" data-i="' + i + '">' + label +
        (flagMode ? '<span class="badge' + (it[1] ? "" : " badge--hard") + '" hidden>' + (it[1] ? "хлоп 🙌" : "топ 🦶") + "</span>" : "") +
        "</button>";
    }
    return h;
  }

  function lvlBlock(id, title, note, items, flagMode) {
    var caught = 0;
    for (var i = 0; i < items.length; i++) if (state.lv[id + ":" + i]) caught++;
    return '<div class="semen-lvl"><h4>' + title + '</h4><p class="semen-hint">' + note +
      '</p><div class="semen-chips">' + chipList(id, items, flagMode) +
      '</div><div class="semen-acts"><button type="button" class="semen-mini" data-lvreset="' + id + '">Сбросить</button>' +
      '<span class="semen-lvl__cnt" data-lvcnt="' + id + '">Поймано: ' + caught + " из " + items.length + "</span></div></div>";
  }

  function wordRow(key, word) {
    var v = state.track[key] || "";
    return '<div class="semen-word' + (v === "ok" ? " is-ok" : v === "try" ? " is-try" : "") + '"><span>' + esc(word) +
      '</span><span class="semen-acts"><button type="button" class="semen-mini semen-mini--ok' + (v === "ok" ? " is-on" : "") +
      '" data-track="' + key + '" data-v="ok">Удалось!</button><button type="button" class="semen-mini semen-mini--try' + (v === "try" ? " is-on" : "") +
      '" data-track="' + key + '" data-v="try">Тренируемся</button></span></div>';
  }

  function taskCard(id, q, a) {
    var v = state.track[id] || "";
    return '<div class="semen-word' + (v === "ok" ? " is-ok" : v === "try" ? " is-try" : "") + '" style="display:block"><p style="margin:0 0 6px">' + esc(q) + "</p>" +
      (a ? '<details class="hw-spoiler"><summary>Подсказка для мамы</summary><p>' + esc(a) + "</p></details>" : "") +
      '<span class="semen-acts"><button type="button" class="semen-mini semen-mini--ok' + (v === "ok" ? " is-on" : "") +
      '" data-track="' + id + '" data-v="ok">Удалось!</button><button type="button" class="semen-mini semen-mini--try' + (v === "try" ? " is-on" : "") +
      '" data-track="' + id + '" data-v="try">Тренируемся</button></span></div>';
  }

  function blockHead(idx) {
    var b = BLOCKS[idx];
    return '<div class="semen-card"><div class="hw-block__head"><h3>' + b.tab.replace(/^\d+\.\s*/, "") +
      '</h3><button type="button" class="hw-done" data-sdone="' + idx + '" aria-pressed="false">Отметить выполненным</button></div></div>';
  }

  function subtabMarkup(zone) {
    return '<div class="semen-subtabs">' +
      '<button type="button" class="semen-mini' + (zone === "attn" ? " is-on" : "") + '" data-subtab="attn">Слуховое внимание</button>' +
      '<button type="button" class="semen-mini' + (zone === "mem" ? " is-on" : "") + '" data-subtab="mem">Слухоречевая память</button>' +
      '<button type="button" class="semen-mini' + (zone === "phon" ? " is-on" : "") + '" data-subtab="phon">Фонематический слух: Мягкий знак (Ь)</button>' +
      "</div>";
  }
  function build() {
    if (built) return;
    var p = $("hwContent").parentNode;
    root = document.createElement("div");
    root.id = "semenRoot";
    root.hidden = true;

    var html = '<nav class="semen-nav" role="tablist" aria-label="Блоки домашнего задания">';
    for (var i = 0; i < BLOCKS.length; i++) {
      html += '<button type="button" class="semen-tab' + (i === 0 ? " is-active" : "") + '" data-stab="' + BLOCKS[i].id + '" role="tab" aria-selected="' + (i === 0) + '">' + BLOCKS[i].tab + "</button>";
    }
    html += "</nav>";

    html += '<section class="semen-panel" data-spanel="exhale">' + blockHead(0) + '<div id="semenPanel1Host"></div></section>';

    html += '<section class="semen-panel" data-spanel="hearing" hidden>' + blockHead(1) +
      '<div class="semen-card">' + subtabMarkup("attn") +
      '<div id="semenAttnZone">' +
      '<p class="hw-note"><strong>Инструкция для мамы:</strong> нажми «Начать» — 5 минут звучат случайные звуки, ребёнок угадывает, что это. «Дальше →» показывает карточку-ответ и включает следующий звук.</p>' +
      '<div class="attn-hud" id="semenAttnHud" hidden><span class="attn-heard">Прослушано: <b id="semenAttnHeard">0</b></span></div>' +
      '<div class="attn-stage" id="semenAttnStage">' +
      '<button type="button" class="attn-start" id="semenAttnStart">▶ Начать</button>' +
      '<div class="attn-play" id="semenAttnPlay" hidden><p class="attn-question">Что звучит?</p>' +
      '<div class="attn-actions"><button type="button" class="attn-mini" id="semenAttnReplay">↻ Ещё раз</button>' +
      '<button type="button" class="attn-mini" id="semenAttnStop">■ Стоп</button>' +
      '<button type="button" class="attn-next" id="semenAttnNext">Дальше →</button></div></div>' +
      '<div class="attn-reveal" id="semenAttnReveal" hidden><div class="attn-card attn-card--answer">' +
      '<span class="attn-emoji" id="semenAttnEmoji"></span><span class="attn-title" id="semenAttnTitle"></span></div></div>' +
      '<div class="attn-end" id="semenAttnEnd" hidden><p class="attn-end__title">Время вышло!</p>' +
      '<p class="attn-end__score">Прослушано звуков: <b id="semenAttnCount">0</b></p>' +
      '<button type="button" class="attn-next" id="semenAttnAgain">Пройти ещё раз</button></div></div></div>' +
      '<div id="semenPhonZone" hidden>' +
      '<div class="semen-note">Правило игры: услышал мягкий звук — <strong>хлопай</strong> 🙌, твёрдый — <strong>топай</strong> 🦶. Нажимай на карточку, когда поймали звук.</div>' +
      lvlBlock("lv1", "Уровень 1. Твёрдо-мягкие пары", "Называете пару (л — ль): ребёнок хлопает на мягкий звук.", PAIRS, false) +
      lvlBlock("lv2", "Уровень 2. Слоги с разделительным Ь", "Хлопай на мягкий слог (второй в паре).", SYLS, false) +
      lvlBlock("lv3", "Уровень 3. Слова: ловим Ь (20 слов)", "Хлоп — мягкий звук в слове, топ — твёрдый. После нажатия появится подсказка.", WORDS, true) +
      '<div class="semen-acts"><button type="button" class="semen-mini" data-semenhint="1">Показать подсказки (хлоп/топ)</button></div>' +
      "</div>" +
      '<div id="semenMemZone" hidden><div id="semenMemHost"></div></div>' +
      "</div></section>";

    html += '<section class="semen-panel" data-spanel="soundl" hidden>' + blockHead(2) +
      '<div class="semen-card"><h4>Шаг 1. Удерживай «л-л-л»</h4><p class="semen-note">Перед зеркалом потяни «л-л-л» 20–30 секунд: кончик языка — на бугорок за верхними зубами, голос включён. Затем — выдох «л-л-л» на одной ноте.</p>' +
      wordRow("hold", "л-л-л (удержание 20 секунд)") + "</div>" +
      '<div class="semen-card"><h4>Шаг 2. Слова и фразы со звуком [Л]</h4><div id="semenLwords">' +
      (function () { var h = ""; for (var i = 0; i < LWORDS.length; i++) h += wordRow("lw" + i, LWORDS[i]); return h; })() +
      '</div><div class="semen-acts"><span class="semen-minicnt" id="semenLcnt"></span></div></div></section>';

    html += '<section class="semen-panel" data-spanel="dys" hidden>' + blockHead(3) +
      '<div class="semen-card"><h4>✍️ Тетрадь Субботиной (почерк)</h4><p class="semen-note">Полстраницы в день, не отрывая руки от строки. Следи за осанкой и постановкой ручки.</p>' +
      '<div class="semen-tracker" id="semenTracker"></div><div class="semen-acts">' +
      '<button type="button" class="semen-mini" data-day="ok">Удалось!</button>' +
      '<button type="button" class="semen-mini semen-mini--try" data-day="try">Тренируемся</button>' +
      '<button type="button" class="semen-mini" data-dayreset="1">Сбросить неделю</button>' +
      '<span class="semen-minicnt" id="semenDcnt"></span></div></div>' +
      '<div class="semen-card"><h4>📄 Новые листы по дисграфии</h4><p class="semen-note">На занятии выдали новые листы — делайте по одному в день: обводка, штриховка по стрелкам, «рисуй по клеточкам».</p>' +
      wordRow("sheets", "Лист по дисграфии сделан") + "</div>" +
      '<div class="semen-card"><h4>Мини-тренажёр «Вставь Д или Т»</h4><p class="semen-note">Д — гордо звенит (дз-з), Т — коротко стучит. Выбери нужную букву.</p><div class="semen-quiz" id="semenQuiz"></div>' +
      '<div class="semen-acts"><button type="button" class="semen-mini" data-quizreset="1">Заново</button><span class="semen-minicnt" id="semenQcnt"></span></div></div></section>';

    var t1 = '<div class="semen-notebook" data-tn="1">' + esc(TEXT1) + "</div>";
    var t2 = '<div class="semen-notebook" data-tn="2">' + esc(TEXT2) + "</div>";
    html += '<section class="semen-panel" data-spanel="text" hidden>' + blockHead(4) +
      '<div class="semen-card"><h4>📖 Текст «Зимний день»</h4>' + t1 +
      '<div class="semen-acts"><button type="button" class="semen-mini" data-mark="1">Подсветить заглавные и Ь</button></div></div>' +
      '<div class="semen-card"><h4>📖 Текст «Вкусный чай»</h4>' + t2 +
      '<div class="semen-acts"><button type="button" class="semen-mini" data-mark="2">Подсветить заглавные и Ь</button></div></div>' +
      '<div class="semen-card"><h4>Задания к текстам</h4>' +
      (function () { var h = ""; for (var i = 0; i < TASKS.length; i++) h += taskCard(TASKS[i].id, TASKS[i].q, TASKS[i].a); return h; })() +
      "</div></section>";

    root.innerHTML = html;
    p.insertBefore(root, $("hwContent").nextSibling);

    diaryBtn = document.createElement("div");
    diaryBtn.id = "semenDiary";
    $("hwDiaryList").appendChild(diaryBtn);

    built = true;
    renderTracker();
    renderQuiz();
    updateLcnt();
    updateDcnt();
    updateQcnt();
  }
  function doneCount() {
    var n = 0;
    for (var i = 0; i < 5; i++) if (state.done[i]) n++;
    return n;
  }

  function updateDoneButtons() {
    var btns = root.querySelectorAll("[data-sdone]");
    for (var i = 0; i < btns.length; i++) {
      var d = state.done[+btns[i].getAttribute("data-sdone")];
      btns[i].textContent = d ? "Выполнено ✓" : "Отметить выполненным";
      btns[i].setAttribute("aria-pressed", d ? "true" : "false");
      btns[i].classList.toggle("is-done", !!d);
    }
  }

  function updateHeadProgress() {
    var n = doneCount();
    var lbl = $("progressLabel"), fill = $("progressFill");
    if (lbl) lbl.textContent = "Выполнено: " + n + " из 5 блоков";
    if (fill) fill.style.width = (n / 5 * 100) + "%";
  }

  // Авто-галочка «Выполнено ✓»: ставится сама, когда в блоке проставлены все статусы.
  function markDone(idx) {
    if (state.done[idx]) return;
    state.done[idx] = true;
    saveDone();
    updateDoneButtons();
    updateHeadProgress();
    renderDiary();
  }
  function allTracked(keys) {
    for (var i = 0; i < keys.length; i++) {
      var v = state.track[keys[i]];
      if (v !== "ok" && v !== "try") return false;
    }
    return true;
  }
  function checkAuto() {
    var lk = ["hold"];
    for (var i = 0; i < LWORDS.length; i++) lk.push("lw" + i);
    if (allTracked(lk)) markDone(2);
    var allq = trackDays().length >= 5;
    if (allq) {
      if (state.track.sheets !== "ok" && state.track.sheets !== "try") allq = false;
      for (var q = 0; allq && q < QUIZ.length; q++) if (state.track["q" + q] !== "right") allq = false;
    }
    if (allq) markDone(3);
    var tk = [];
    for (var t = 0; t < TASKS.length; t++) tk.push(TASKS[t].id);
    if (allTracked(tk)) markDone(4);
  }

  function renderDiary() {
    var list = $("hwDiaryList");
    if (!list || !diaryBtn) return;
    list.innerHTML = "";
    list.appendChild(diaryBtn);
    var n = doneCount();
    var status = n === 0 ? "Задание выдано" : n === 5 ? "Выполнено учеником" : "Начато";
    var rowsA = "", rowsB = "";
    var half = Math.ceil(BLOCKS.length / 2);
    for (var i = 0; i < BLOCKS.length; i++) {
      var r = '<button type="button" class="semen-drow' + (state.done[i] ? " is-done" : "") + '" data-srow="' + BLOCKS[i].id + '"><span class="semen-drow__name">' + BLOCKS[i].short +
        '</span><span class="semen-drow__cell">' + (state.done[i] ? "✓" : "—") + "</span></button>";
      if (i < half) rowsA += r; else rowsB += r;
    }
    diaryBtn.innerHTML = '<div class="semen-diary"><div class="semen-diary__spread">' +
      '<div class="semen-diary__left"><p class="semen-diary__status"><b>Текущее задание · 05.12.2026.</b> ' + status +
      " · <b>" + n + " из 5</b> · " + (n * 20) + "%" +
      (TEST ? ' <span style="color:#8a6d3b">· тест логопеда: прогресс не уходит в облако</span>' : "") + "</p>" +
      '<div class="semen-note">🗣 Заметка логопеда: ' + NOTE + "</div>" +
      '<div class="semen-row"><button type="button" class="semen-btn" data-sopen>Открыть задания →</button>' +
      '<button type="button" class="semen-btn semen-btn--ghost" data-sreport>Отправить отчёт логопеду</button></div></div>' +
      '<div class="semen-diary__marks"><div class="semen-dmarkcol">' + rowsA + "</div><div class=\"semen-dmarkcol\">" + rowsB + "</div></div>" +
      "</div></div>";
  }

  function updateLvCnt(id) {
    var items = id === "lv1" ? PAIRS : id === "lv2" ? SYLS : WORDS;
    var c = 0;
    for (var i = 0; i < items.length; i++) if (state.lv[id + ":" + i]) c++;
    var el = root.querySelector('[data-lvcnt="' + id + '"]');
    if (el) el.textContent = "Поймано: " + c + " из " + items.length;
  }

  function updateLcnt() {
    var total = LWORDS.length + 1, c = 0;
    if (state.track.hold === "ok") c++;
    for (var i = 0; i < LWORDS.length; i++) if (state.track["lw" + i] === "ok") c++;
    var el = $("semenLcnt");
    if (el) el.textContent = "Отлично: " + c + " из " + total;
  }

  function trackDays() {
    var d = String(state.track.days || "");
    return d ? d.split(",") : [];
  }

  function renderTracker() {
    var el = $("semenTracker");
    if (!el) return;
    var days = trackDays(), h = "";
    for (var i = 0; i < 5; i++) {
      var v = days[i] || "";
      h += '<span class="semen-day' + (v === "ok" ? " is-ok" : v === "try" ? " is-try" : "") + '">' + (v === "ok" ? "✓" : v === "try" ? "…" : (i + 1)) + "</span>";
    }
    el.innerHTML = h;
  }

  function updateDcnt() {
    var days = trackDays(), ok = 0;
    for (var i = 0; i < days.length; i++) if (days[i] === "ok") ok++;
    var el = $("semenDcnt");
    if (el) el.textContent = "Дней: " + days.length + " из 5 · без ошибок: " + ok;
  }

  function renderQuiz() {
    var el = $("semenQuiz");
    if (!el) return;
    var h = "";
    for (var i = 0; i < QUIZ.length; i++) {
      var right = state.track["q" + i] === "right";
      h += '<div class="semen-quiz__item"><span class="semen-quiz__w' + (right ? " is-right" : "") + '" data-qw="' + i + '">' + esc(QUIZ[i][0]) + "</span>" +
        '<button type="button" class="semen-mini" data-q="' + i + '" data-b="Д">Д</button>' +
        '<button type="button" class="semen-mini" data-q="' + i + '" data-b="Т">Т</button></div>';
    }
    el.innerHTML = h;
  }

  function updateQcnt() {
    var c = 0;
    for (var i = 0; i < QUIZ.length; i++) if (state.track["q" + i] === "right") c++;
    var el = $("semenQcnt");
    if (el) el.textContent = "Верно: " + c + " из " + QUIZ.length;
  }
  function reportText() {
    var n = doneCount();
    var lines = ["Домашнее задание · " + window.SEMEN_HW.name, "Дата: 05.12.2026", "Блоки выполнены: " + n + " из 5"];
    for (var i = 0; i < BLOCKS.length; i++) lines.push((state.done[i] ? "✓" : "—") + " " + BLOCKS[i].short);
    var days = trackDays();
    var lw = 0;
    for (var j = 0; j < LWORDS.length; j++) if (state.track["lw" + j] === "ok") lw++;
    var qc = 0;
    for (var k = 0; k < QUIZ.length; k++) if (state.track["q" + k] === "right") qc++;
    var caught = 0;
    for (var m in state.lv) if (state.lv[m]) caught++;
    lines.push("Слова [Л]: " + lw + "/" + LWORDS.length + " · Д/Т: " + qc + "/" + QUIZ.length + " · Поймано Ь: " + caught + " · Почерк: " + days.length + "/5 дней");
    var mb2 = memBest();
    lines.push("Слухоречевая память: " + (mb2 !== null ? mb2 + "/10" : "ещё не играли"));
    return lines.join("\n");
  }

  function openReport() {
    var ov = document.createElement("div");
    ov.id = "semenReport";
    ov.className = "semen-modal";
    ov.innerHTML = '<div class="semen-modal__box"><h3 style="margin:0 0 10px">Отчёт логопеду</h3>' +
      "<textarea id=\"semenReportText\" rows=\"10\">" + esc(reportText()) + "</textarea>" +
      '<div class="semen-row"><a class="semen-btn" id="semenWaLink" target="_blank" rel="noopener" href="#">Отправить в WhatsApp</a>' +
      '<button type="button" class="semen-btn semen-btn--ghost" id="semenReportClose">Закрыть</button></div></div>';
    document.body.appendChild(ov);
    var upd = function () {
      $("semenWaLink").href = "https://wa.me/?text=" + encodeURIComponent($("semenReportText").value);
    };
    $("semenReportText").addEventListener("input", upd);
    upd();
    $("semenReportClose").addEventListener("click", function () { ov.remove(); });
    ov.addEventListener("click", function (e) { if (e.target === ov) ov.remove(); });
  }

  var attn = { order: [], idx: 0, heard: 0, left: 300, iv: null, running: false, audio: null };

  function aHud() {
    var hud = $("semenAttnHud");
    hud.hidden = false;
    hud.innerHTML = '<div class="attn-timer"><span class="attn-time" id="semenAttnTime">5:00</span></div>' +
      '<span class="attn-heard">Прослушано: <b id="semenAttnHeard">' + attn.heard + "</b></span>";
  }

  function aPlay() {
    var S = window.ATTN_SOUNDS || [];
    if (!S.length) return;
    var item = S[attn.order[attn.idx]];
    if (!attn.audio) attn.audio = new Audio();
    attn.audio.src = "assets/sounds/attn/" + item.f;
    attn.audio.play().catch(function () {});
    $("semenAttnReveal").hidden = true;
    $("semenAttnPlay").hidden = false;
  }

  function aNext() {
    var S = window.ATTN_SOUNDS || [];
    var item = S[attn.order[attn.idx]];
    if (attn.audio) attn.audio.pause();
    $("semenAttnPlay").hidden = true;
    $("semenAttnReveal").hidden = false;
    $("semenAttnEmoji").textContent = item.e || "";
    $("semenAttnTitle").textContent = item.t;
    attn.heard++;
    var h = $("semenAttnHeard");
    if (h) h.textContent = attn.heard;
    attn.idx++;
    if (attn.idx >= attn.order.length) attn.idx = 0;
    window.setTimeout(function () { if (attn.running) aPlay(); }, 1500);
  }

  function aStart() {
    var S = window.ATTN_SOUNDS || [];
    if (!S.length) return;
    attn.order = [];
    for (var i = 0; i < S.length; i++) attn.order.push(i);
    for (var j = attn.order.length - 1; j > 0; j--) {
      var k = Math.floor(Math.random() * (j + 1));
      var t = attn.order[j]; attn.order[j] = attn.order[k]; attn.order[k] = t;
    }
    attn.idx = 0; attn.heard = 0; attn.left = 300; attn.running = true;
    $("semenAttnStart").hidden = true;
    $("semenAttnEnd").hidden = true;
    $("semenAttnStage").hidden = false;
    aHud();
    if (attn.iv) window.clearInterval(attn.iv);
    attn.iv = window.setInterval(function () {
      attn.left--;
      var el = $("semenAttnTime");
      if (el) el.textContent = Math.floor(attn.left / 60) + ":" + ("0" + (attn.left % 60)).slice(-2);
      if (attn.left <= 0) aEnd();
    }, 1000);
    aPlay();
  }

  function aStop() {
    attn.running = false;
    if (attn.iv) window.clearInterval(attn.iv);
    if (attn.audio) attn.audio.pause();
    $("semenAttnPlay").hidden = true;
    $("semenAttnReveal").hidden = true;
    $("semenAttnHud").hidden = true;
    $("semenAttnStart").hidden = false;
  }

  function aEnd() {
    aStop();
    $("semenAttnEnd").hidden = false;
    $("semenAttnCount").textContent = attn.heard;
  }

  function aReplay() {
    if (attn.audio) attn.audio.play().catch(function () {});
  }

  var semenMemCtl = null;
  function memEnsure() {
    if (semenMemCtl) return semenMemCtl;
    if (!window.HW_MEM || typeof window.HW_MEM.create !== "function") return null;
    var host = $("semenMemHost");
    if (!host) return null;
    semenMemCtl = window.HW_MEM.create({
      host: host,
      storePrefix: MEM_PFX,
      code: function () { return CODE; },
      onScore: function () { sendCloud(); }
    });
    var endEl = host.querySelector(".mem-end");
    if (endEl) {
      new MutationObserver(function () {
        if (!endEl.hidden) markDone(1);
      }).observe(endEl, { attributes: true, attributeFilter: ["hidden"] });
    }
    return semenMemCtl;
  }
  function memBest() {
    var v = NaN;
    try { v = parseInt(LS.getItem(MEM_PFX + CODE) || "", 10); } catch (e) {}
    return isNaN(v) ? null : v;
  }
  function highlightText(nb) {
    if (!nb._raw) nb._raw = nb.textContent;
    if (nb._on) { nb.textContent = nb._raw; nb._on = false; return; }
    var s = nb._raw.replace(/([А-ЯЁЬ])/g, "<mark>$1</mark>");
    nb.innerHTML = s;
    nb._on = true;
  }

  function bind() {
    root.addEventListener("click", function (e) {
      var el = e.target;
      var stab = el.closest ? el.closest("[data-stab]") : null;
      if (stab) {
        var panels = root.querySelectorAll("[data-spanel]");
        for (var i = 0; i < panels.length; i++) panels[i].hidden = panels[i].getAttribute("data-spanel") !== stab.getAttribute("data-stab");
        var tabs = root.querySelectorAll("[data-stab]");
        for (var j = 0; j < tabs.length; j++) {
          var on = tabs[j] === stab;
          tabs[j].classList.toggle("is-active", on);
          tabs[j].setAttribute("aria-selected", on ? "true" : "false");
        }
        return;
      }
      var sd = el.closest ? el.closest("[data-sdone]") : null;
      if (sd) {
        var bi = +sd.getAttribute("data-sdone");
        state.done[bi] = !state.done[bi];
        saveDone();
        updateDoneButtons();
        updateHeadProgress();
        renderDiary();
        return;
      }
      var chip = el.closest ? el.closest("[data-lv]") : null;
      if (chip) {
        var lid = chip.getAttribute("data-lv"), ii = +chip.getAttribute("data-i"), key = lid + ":" + ii;
        state.lv[key] = !state.lv[key];
        chip.classList.toggle("is-done", !!state.lv[key]);
        var bd = chip.querySelector(".badge");
        if (bd) bd.hidden = !state.lv[key];
        saveLv();
        updateLvCnt(lid);
        return;
      }
      var lvr = el.closest ? el.closest("[data-lvreset]") : null;
      if (lvr) {
        var rid = lvr.getAttribute("data-lvreset");
        for (var kk in state.lv) if (kk.indexOf(rid + ":") === 0) delete state.lv[kk];
        saveLv();
        build_lvReset(rid);
        return;
      }
      var hint = el.closest ? el.closest("[data-semenhint]") : null;
      if (hint) {
        var on = hint.getAttribute("data-on") === "1";
        hint.setAttribute("data-on", on ? "0" : "1");
        hint.textContent = on ? "Показать подсказки (хлоп/топ)" : "Скрыть подсказки";
        var badges = root.querySelectorAll("#semenPhonZone .badge");
        for (var b = 0; b < badges.length; b++) badges[b].hidden = on;
        return;
      }
      var tr = el.closest ? el.closest("[data-track]") : null;
      if (tr) {
        var tk = tr.getAttribute("data-track"), tv = tr.getAttribute("data-v");
        state.track[tk] = state.track[tk] === tv ? "" : tv;
        saveTrack();
        refreshTrackRows();
        updateLcnt();
        return;
      }
      var day = el.closest ? el.closest("[data-day]") : null;
      if (day) {
        var days = trackDays();
        if (days.length < 5) { days.push(day.getAttribute("data-day")); state.track.days = days.join(","); saveTrack(); renderTracker(); updateDcnt(); }
        return;
      }
      if (el.closest && el.closest("[data-dayreset]")) {
        state.track.days = "";
        saveTrack(); renderTracker(); updateDcnt();
        return;
      }
      var q = el.closest ? el.closest("[data-q]") : null;
      if (q) {
        var qi = +q.getAttribute("data-q"), letter = q.getAttribute("data-b");
        var wEl = root.querySelector('[data-qw="' + qi + '"]');
        if (letter === QUIZ[qi][1]) {
          state.track["q" + qi] = "right";
          if (wEl) { wEl.classList.add("is-right"); wEl.classList.remove("is-wrong"); }
        } else if (wEl) {
          wEl.classList.add("is-wrong");
          window.setTimeout(function () { wEl.classList.remove("is-wrong"); }, 600);
        }
        saveTrack();
        updateQcnt();
        return;
      }
      if (el.closest && el.closest("[data-quizreset]")) {
        for (var qi2 = 0; qi2 < QUIZ.length; qi2++) delete state.track["q" + qi2];
        saveTrack();
        renderQuiz();
        updateQcnt();
        return;
      }
      var mk = el.closest ? el.closest("[data-mark]") : null;
      if (mk) {
        var nb = root.querySelector('.semen-notebook[data-tn="' + mk.getAttribute("data-mark") + '"]');
        if (nb) highlightText(nb);
        return;
      }
      var sub = el.closest ? el.closest("[data-subtab]") : null;
      if (sub) {
        var z = sub.getAttribute("data-subtab");
        $("semenAttnZone").hidden = z !== "attn";
        $("semenPhonZone").hidden = z !== "phon";
        var mz = $("semenMemZone");
        if (mz) mz.hidden = z !== "mem";
        if (z === "mem") memEnsure();
        else if (semenMemCtl) semenMemCtl.pause();
        var subs = root.querySelectorAll("[data-subtab]");
        for (var s = 0; s < subs.length; s++) subs[s].classList.toggle("is-on", subs[s] === sub);
        if (z !== "attn") aStop();
        return;
      }
    });

    $("semenAttnStart").addEventListener("click", aStart);
    $("semenAttnNext").addEventListener("click", aNext);
    $("semenAttnReplay").addEventListener("click", aReplay);
    $("semenAttnStop").addEventListener("click", aStop);
    $("semenAttnAgain").addEventListener("click", aStart);

    diaryBtn.addEventListener("click", function (e) {
      var el = e.target;
      if (el.closest && el.closest("[data-sopen]")) {
        $("hwDiary").hidden = true;
        root.hidden = false;
        return;
      }
      var srow = el.closest ? el.closest("[data-srow]") : null;
      if (srow) {
        $("hwDiary").hidden = true;
        root.hidden = false;
        var stabBtn = root.querySelector('[data-stab="' + srow.getAttribute("data-srow") + '"]');
        if (stabBtn) stabBtn.click();
        try { window.scrollTo({ top: 0, behavior: "smooth" }); } catch (e2) { window.scrollTo(0, 0); }
        return;
      }
      if (el.closest && el.closest("[data-sreport]")) openReport();
    });
  }

  function build_lvReset(rid) {
    var items = rid === "lv1" ? PAIRS : rid === "lv2" ? SYLS : WORDS;
    var chips = root.querySelectorAll('[data-lv="' + rid + '"]');
    for (var i = 0; i < chips.length; i++) {
      chips[i].classList.remove("is-done");
      var bd = chips[i].querySelector(".badge");
      if (bd) bd.hidden = true;
    }
    updateLvCnt(rid);
  }

  function refreshTrackRows() {
    var rows = root.querySelectorAll("[data-track]");
    for (var i = 0; i < rows.length; i++) {
      var k = rows[i].getAttribute("data-track"), v = rows[i].getAttribute("data-v");
      rows[i].classList.toggle("is-on", state.track[k] === v);
      var row = rows[i].closest(".semen-word");
      if (row) {
        row.classList.toggle("is-ok", state.track[k] === "ok");
        row.classList.toggle("is-try", state.track[k] === "try");
      }
    }
  }

  var AVATAR = '<svg viewBox="0 0 48 48" width="56" height="56" aria-hidden="true">' +
    '<circle cx="24" cy="24" r="22" fill="#eef4ec"/>' +
    '<path d="M10 33V14c5-2 9-2 14 0v19c-5-2-9-2-14 0z" fill="#fff" stroke="#3f6d4e" stroke-width="2"/>' +
    '<path d="M38 33V14c-5-2-9-2-14 0v19c5-2 9-2 14 0z" fill="#fff" stroke="#3f6d4e" stroke-width="2"/>' +
    '<circle cx="24" cy="24" r="7" fill="#fffdf5" stroke="#a8762f" stroke-width="2"/>' +
    '<path d="M24 18.5 26 24l-2 5.5L22 24z" fill="#a8762f"/></svg>';

  function activate() {
    if (active) return;
    ensureCss();
    loadState();
    build();
    var hw1 = $("hwPanel1");
    if (hw1) {
      panel1OrigParent = hw1.parentNode;
      $("semenPanel1Host").appendChild(hw1);
      hw1.hidden = false;
      var d1 = $("hwDone1");
      if (d1) d1.hidden = true;
    }
    $("hwNav").hidden = true;
    $("hwContent").hidden = true;
    var empty = $("hwEmpty");
    if (empty) empty.hidden = true;
    root.hidden = true;
    var avatar = $("pupilAvatar");
    if (avatar) avatar.innerHTML = AVATAR;
    var rs = $("rowSchedule");
    if (rs) {
      var sp = rs.querySelector("span");
      if (sp) sp.textContent = "Класс:";
    }
    updateDoneButtons();
    updateHeadProgress();
    renderDiary();
    $("hwDiary").hidden = false;
    active = true;
  }

  function deactivate() {
    if (!active) return;
    aStop();
    var hw1 = $("hwPanel1");
    if (hw1 && panel1OrigParent) {
      panel1OrigParent.appendChild(hw1);
      hw1.hidden = true;
      var d1 = $("hwDone1");
      if (d1) d1.hidden = false;
    }
    if (root) root.hidden = true;
    var rs = $("rowSchedule");
    if (rs) {
      var sp = rs.querySelector("span");
      if (sp) sp.textContent = "Расписание занятий:";
    }
    var list = $("hwDiaryList");
    if (list && diaryBtn && diaryBtn.parentNode === list) list.removeChild(diaryBtn);
    active = false;
  }

  function isSemenLogin() {
    var code = "";
    try { code = LS.getItem("florko_pupil_code") || ""; } catch (e) {}
    return norm(code) === CODE;
  }

  function guard(e) {
    if (!active) return;
    var el = e.target;
    if (el && el.closest && el.closest("[data-goto],[data-tab],[data-zone]")) {
      e.stopPropagation();
      e.preventDefault();
    }
  }
  document.addEventListener("click", guard, true);

  function watch() {
    var cabinet = $("cabinetView"), gate = $("gateView");
    if (!cabinet) { window.setTimeout(watch, 300); return; }
    var schedule = function () {
      window.setTimeout(function () {
        if (isSemenLogin()) activate(); else deactivate();
      }, 0);
    };
    var mo = new MutationObserver(schedule);
    mo.observe(cabinet, { attributes: true, attributeFilter: ["hidden"] });
    if (gate) mo.observe(gate, { attributes: true, attributeFilter: ["hidden"] });
    schedule();
  }

  function bindAttnZoneGuard() {}

  watch();
//__END__
})();
