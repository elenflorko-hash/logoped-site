/* Профиль «Семён Заграй» (основной код СЕМЕН ЗАГРАЙ, алиасы СЕМЕН/СЕМЁН): данные + режим 5 индивидуальных блоков.
   Модуль лёгкий, загружается ДО js/pupils-data.js и js/homework.js.
   Структура Амира (7 блоков, js/homework.js) не изменяется. */
(function () {
  "use strict";

  /* ═══ КОНСТРУКТОР «ФОНЕМАТИЧЕСКИЙ СЛУХ» (менять здесь) ═══
     level1Buttons — любое число букв 1–4+ для Уровня 1 (гласные в слове):
        каждая кнопка-фишка появится на поле сама.
       level2Pairs — пары контрастных слогов Уровня 2: ["ЛЯ", "ЛЬЯ"], ["НЮ", "НЬЮ"]…
          Первая — твёрдый слог, вторая — мягкий с Ь. Впиши свои пары.
      rounds — число раундов (0 = 10).  rate / pitch — темп и тон живого голоса.
      prefer / avoid — приоритет голосов и список голосов, которых избегаем. */
  var PHONEMIC_LEVELS = {
      level1Buttons: ["Й", "Я", "Ю"],                 // гласные — впиши 1, 2, 3, 4 и больше
      level2Pairs: [                                  // 2 уровень: пары слогов [твёрдый, мягкий] — впиши свои
        ["ЛЯ", "ЛЬЯ"], ["ЛЁ", "ЛЬЁ"], ["ЛЮ", "ЛЬЮ"], ["ЛИ", "ЛЬИ"],
        ["НЯ", "НЬЯ"], ["НЁ", "НЬЁ"], ["НЮ", "НЬЮ"], ["ТЯ", "ТЬЯ"],
        ["ТЁ", "ТЬЁ"], ["ДЯ", "ДЬЯ"], ["ВЯ", "ВЬЯ"], ["ПЯ", "ПЬЯ"]
      ],
      rounds: 10,
      rate: 0.78,
      pitch: 1.08,
    prefer: ["microsoft pavel", "pavel", "павел"],
    avoid: []
  };

  /* Банк слов тренажёра: игра берёт короткие слова с целевыми буквами и подмешивает
      слова-ловушки без них (кнопка «Нет в слове»). Можно дописывать свои слова. */
  var PHON_WORDS = [
    "майка", "юла", "яма", "лук", "чайка", "юбка", "клюв", "ёж", "лейка", "ряд",
    "поют", "мяч", "Яна", "семья", "люк", "змейка", "юркий", "ель", "мой", "тень",
    "йод", "ёлка", "письмо", "конь", "пальто", "кольцо", "льёт", "вьюга", "ручьи", "пеньки",
    "листья", "стулья", "дом", "кот", "стол", "суп", "сыр", "мак", "юг", "якорь",
    "зайка", "соловей", "ручей", "сарай", "трамвай", "сумка", "тюк", "репка", "пруд", "глаз",
    "кран", "телефон", "сентябрь", "май", "помидор", "капуста", "берёзка", "осина", "липа", "тюльпан",
    "тюлень", "тётя", "табуретка", "серьги", "валун", "гитара", "гараж", "гусеница", "бабочка", "паук",
    "звук", "кнут", "плащ", "ночь", "овощи", "карта", "парта", "печка", "шапка", "тапка",
    "мишка", "зайчонок", "белка", "утка", "гусята", "индюк", "корова", "коза", "ослик", "ещё",
    "июль", "июнь", "октябрь", "февраль", "январь", "неделя", "пятница", "дневник", "ученик", "урок",
    "дверь", "полка", "одеяло", "варежки", "след", "дорога", "поезд", "вагон", "ключ", "плитка",
    "цветок", "мост", "лист", "сад", "вода", "медведь", "лошадь", "обед", "хлеб", "молоко",
    "тетрадь", "огонь", "камень", "сирень", "верёвка", "осень", "пыль", "дождь", "мышь", "гусь",
    "озеро", "мёд", "поёт", "лягушка", "утюг"
  ];

  /* Уровень 2: пары контрастных слогов (level2Pairs). Диктор (Павел) озвучивает
       слог естественно и размеренно, без фонетических подмен в тексте. */


  /* Уровень 3: пары слов, отличающихся ТОЛЬКО наличием Ь (ест — есть, угол — уголь…).
     Первое слово в паре — без Ь («Нет Ь»), второе — с Ь («Есть Ь»).
     Игра берёт 10 случайных пар, внутри пары слова идут в разнобой, пары перемешаны.
     Можно дописывать свои пары — только настоящими словами с обеих сторон. */
  var PHON_L3_PAIRS = [
    ["ест", "есть"], ["мел", "мель"], ["угол", "уголь"], ["пыл", "пыль"],
    ["стал", "сталь"], ["хор", "хорь"], ["кон", "конь"], ["ел", "ель"],
    ["полка", "полька"], ["банка", "банька"]
  ];

  var HW_ID = "2026-12-05";

  window.SEMEN_HW = {
    name: "Семён Заграй",
    goal: "Коррекция дислексии и дисграфии. Автоматизация звука [л].",
    mom: "Ирина",
    schedule: "2 класс",
    studyDays: "понедельник, пятница 15:00",
    hwId: HW_ID,
    hwDate: "2026-12-07",
    avatarIcon: "saturn",
    hwGiven: true,
    hwDoneStamp: "2026-12-11" // красный штамп «Выполнено» и закрытый вход в задания. Удали строку, чтобы снова открыть.
  };

  var CODE = "СЕМЕН";
  var LOGIN_CODES = ["СЕМЕН", "СЕМЕНЗАГРАЙ"];
  var BLOCKS = [
    { id: "exhale", tab: "1. Выдох", short: "Речевой выдох" },
    { id: "hearing", tab: "2. Слух", short: "Слух" },
    { id: "soundl", tab: "3. Звук [Л]", short: "Автоматизация [Л]" },
    { id: "dys", tab: "4. Дисграфия и дислексия", short: "Дисграфия и дислексия" },
    { id: "text", tab: "5. Работа с текстом", short: "Работа с текстом" }
  ];

  var LWORDS = ["наступил", "синица", "лопата", "гулять", "льдинку", "ель", "льёт", "сладкий", "любят", "читать"];
  var QUIZ = [["холо_", "Д"], ["лес_ница", "Т"], ["_рова", "Д"], ["горо_", "Д"], ["мес_о", "Т"], ["во_а", "Д"], ["ва_а", "Т"], ["дож_ь", "Д"], ["те_радь", "Т"]];
  var TEXT1 = "У дома растёт высокая ель. На улице льёт дождь. Юра и Таня сидят дома. Они пьют сладкий чай с мёдом. У Тани есть тетрадь. Дети любят читать сказки.";
  var TEXT2 = "Наступила холодная ночь. Тихий лес укрыт пушистым снегом. В чаще спит медведь. На ветках ёлки горят снегири. У окна растёт герань. Дети лепят снежки и строят ледяную крепость.";
  /* Стихи для автоматизации звука [Л] (стр. 53): читаем выразительно, [Л] подсвечено. */
  var POEMS = [
    { t: "Мила и мыло", a: "И. Демьянов", lines: [
      "Не жалела мама мыла.",
      "Мама Милу мылом мыла.",
      "Мила мыла не любила.",
      "Миле в глаз попало мыло.",
      "«Что ты плачешь, наша Мила?»",
      "— Я выплакиваю мыло."
    ] },
    { t: "Белый цвет", a: "Е. Измайлов", lines: [
      "Белый снег, белый мел,",
      "Белый заяц тоже бел.",
      "А вот белка не бела,",
      "Белой даже не была."
    ] },
    { t: "Плотник", a: "Г. Сапгир", lines: [
      "Летят опилки белые,",
      "Летят из-под пилы.",
      "Это плотник делает",
      "Окна и полы."
    ] }
  ];
  function poemsHtml() {
    var h = '<div class="semen-poems">', i, j, lines;
    for (i = 0; i < POEMS.length; i++) {
      lines = "";
      for (j = 0; j < POEMS[i].lines.length; j++) {
        if (j) lines += "<br>";
        lines += esc(POEMS[i].lines[j]);
      }
      h += '<div class="semen-poem"><p class="semen-poem__t">' + esc(POEMS[i].t) +
        '</p><p class="semen-poem__body">' + lines +
        '</p><p class="semen-poem__a">' + esc(POEMS[i].a) + "</p></div>";
    }
    return h + "</div>";
  }
  var LPHR = ["кислая слива", "белый лёд", "белая лента", "светлая лодка", "смелый лев", "весёлый денёк"];
  var FILL_OE = [["щ_тка", "ё"], ["меш_к", "о"], ["девч_нка", "о"], ["ж_лудь", "ё"], ["ш_колад", "о"], ["зайч_нок", "о"], ["ч_рный", "ё"], ["св_кла", "ё"], ["т_плый", "ё"], ["пол_т", "ё"], ["уш_л", "ё"], ["ещ_", "ё"], ["вар_ный", "ё"], ["ш_рох", "о"]];
  var FILL_Y = [["медвед_", "ь"], ["гор_ко", "ь"], ["Соф_я", "ь"], ["Ол_га", "ь"], ["ден_ги", "ь"], ["руж_ё", "ь"], ["помощ_", "ь"], ["сентябр_", "ь"], ["печ_ка", "-"], ["мал_чик", "ь"], ["доч_ка", "-"], ["Ил_я", "ь"]];



  var LS = window.localStorage;

  function norm(s) {
    return String(s || "").toUpperCase().trim().replace(/\s+/g, "").replace(/Ё/g, "Е");
  }

  function urlParam(name) {
    try { return new URLSearchParams(window.location.search).get(name) || ""; } catch (e) { return ""; }
  }
  // Тестовый режим логопеда: ?mode=teacher или код ELENA2026 — без штампов и блокировок.
  // Комната ELENA2026 (ISOLATE) дополнительно пишет прогресс только в изолированные
  // ключи florko_test_... и не уходит в облако; mode=teacher — в реальные ключи ученика.
  var ISOLATE = norm(urlParam("pupil")) === "ELENA2026" ||
    norm(LS.getItem("florko_pupil_code") || "") === "ELENA2026";
  var TEST = urlParam("mode") === "teacher" || ISOLATE;

  var LSK_DONE = (ISOLATE ? "florko_test_semen_done_v1_" : "florko_semen_done_v1_");
  var LSK_TRACK = (ISOLATE ? "florko_test_semen_track_v1_" : "florko_semen_track_v1_");
  var LSK_PHON = (ISOLATE ? "florko_test_semen_phon_v1_" : "florko_semen_phon_v1_");
  var LSK_PHLETS = (ISOLATE ? "florko_test_semen_phlets_v1_" : "florko_semen_phlets_v1_");
  var MEM_PFX = ISOLATE ? "florko_test_hw_semen_mem_" : "florko_hw_semen_mem_";
  var LSK_VIEW = "florko_semen_view_v1";
  function $(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  /* Чистые векторные иконки одним штрихом — вместо системных эмодзи. */
  function pic(name) {
    var p = {
      sound: '<path d="M4 9.5h3.2L12 5.4v13.2L7.2 14.5H4z"/><path d="M15.5 9.2a4.2 4.2 0 0 1 0 5.6M18.2 6.6a8 8 0 0 1 0 10.8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
      play: '<path d="M8 5.6v12.8l10.4-6.4z"/>',
      stop: '<rect x="6.5" y="6.5" width="11" height="11" rx="2.4"/>',
      replay: '<path d="M19.5 12a7.5 7.5 0 1 1-2.2-5.3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M19.8 3.6v3.9h-3.9" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
      arrow: '<path d="M4.5 12h13.5M13 6.5 18.8 12 13 17.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>',
      mic: '<rect x="9.2" y="3.2" width="5.6" height="10.6" rx="2.8" fill="none" stroke="currentColor" stroke-width="2"/><path d="M5.6 12.2a6.4 6.4 0 0 0 12.8 0M12 18.8V21M8.8 21h6.4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
      rainbow: '<path d="M3 18.5a9 9 0 0 1 18 0M6.6 18.5a5.4 5.4 0 0 1 10.8 0M10.2 18.5a1.8 1.8 0 0 1 3.6 0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
      soft: '<path d="M9.4 4.2v15.6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><path d="M9.4 12.3c4.4 0 6.6-2 6.6-4.3 0-2.3-2.2-3.8-6.6-3.8" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>',
      spark: '<path d="M12 3.8l1.9 5.1 5.1 1.9-5.1 1.9L12 17.8l-1.9-5.2-5.1-1.9 5.1-1.9z"/><path d="M18.4 15.6l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z"/>',
      pencil: '<path d="M4.4 19.6l1.3-4.2L16.5 4.6l3 3L8.6 18.4z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M14.4 6.6l3 3" fill="none" stroke="currentColor" stroke-width="2"/>',
      sheet: '<path d="M6.5 3.5h8l4 4v13h-12z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M14.5 3.5v4h4M9 12h6M9 16h6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
      book: '<path d="M12 6.4C10 5 6.8 4.4 4 4.4v14c2.8 0 6 .6 8 2 2-1.4 5.2-2 8-2v-14c-2.8 0-6 .6-8 2z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M12 6.4v14" fill="none" stroke="currentColor" stroke-width="2"/>',
      basket: '<path d="M4.6 8.6h14.8M9.2 8.6 10 5.3h4l.8 3.3M6.6 8.6l.9 11.7h9l.9-11.7M10.3 11.7v5.4M13.7 11.7v5.4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'
    };
    return '<svg class="phx-ico" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">' + (p[name] || "") + "</svg>";
  }

  var active = false, built = false;
  var panel1OrigParent = null;
  var state = { done: [false, false, false, false, false], track: {}, phon: null, phlets: null };
  var view = { open: false, stab: "exhale", zone: "" };
  function saveView() { try { LS.setItem(LSK_VIEW, JSON.stringify(view)); } catch (e) {} }
  function loadView() {
    try {
      var v = JSON.parse(LS.getItem(LSK_VIEW) || "null");
      if (v && typeof v === "object") view = { open: !!v.open, stab: v.stab || "exhale", zone: v.zone || "" };
    } catch (e) {}
  }
  function setHeadHidden(h) {
    var ph = document.querySelector(".pupil-head");
    if (ph) ph.hidden = !!h;
  }
  function setDiaryBtnShown(shown) {
    var bd = $("hwBackToDiary");
    if (bd) { bd.hidden = !shown; bd.style.display = shown ? "" : "none"; }
  }

  function loadState() {
    try {
      var d = JSON.parse(LS.getItem(LSK_DONE + HW_ID) || "null");
      if (Array.isArray(d) && d.length === 5) state.done = d.map(Boolean);
      state.track = JSON.parse(LS.getItem(LSK_TRACK + HW_ID) || "{}") || {};
      state.phon = JSON.parse(LS.getItem(LSK_PHON + HW_ID) || "null");
      var pl = JSON.parse(LS.getItem(LSK_PHLETS + HW_ID) || "null");
      if (Array.isArray(pl)) state.phlets = pl.map(function (x) { return String(x).toUpperCase(); });
    } catch (e) {}
  }
  function saveDone() { try { LS.setItem(LSK_DONE + HW_ID, JSON.stringify(state.done)); } catch (e) {} sendCloud(); }
  function saveTrack() { try { LS.setItem(LSK_TRACK + HW_ID, JSON.stringify(state.track)); } catch (e) {} checkAuto(); sendCloud(); }
  function savePhon() { try { LS.setItem(LSK_PHON + HW_ID, JSON.stringify(state.phon)); } catch (e) {} sendCloud(); }

  // Отправка прогресса и разбора «Удалось!/Тренируемся» в облако (для панели логопеда)
  function sendCloud() {
    if (ISOLATE) return;
    try {
      if (!window.SITE_ANALYTICS || typeof window.SITE_ANALYTICS.trackProgress !== "function") return;
      var tags = ["Выдох", "Слух", "Звук [Л]", "Дисграфия", "Текст"];
      var names = [];
      for (var i = 0; i < 5; i++) if (state.done[i]) names.push(tags[i]);
      var n = names.length;
      var LBL = {
        hold: "Чтение с [Л]", retell: "Пересказ текста с [Л]", lphr: "Чёткие словосочетания с [Л]", sheets: "Лист дисграфии",
        t1: "Задание: предложения", t2: "Задание: диктант", t3: "Задание: слоги",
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
      var ld = (state.track.hold === "ok" ? 1 : 0) + (state.track.retell === "ok" ? 1 : 0);
      var qc = 0; for (var q = 0; q < QUIZ.length; q++) if (state.track["q" + q] === "right") qc++;
      var phonPart = "";
      if (state.phon && state.phon.total) phonPart = ";phon:" + state.phon.ok + "/" + state.phon.total;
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
        details: "ok:" + okArr.join(",") + ";try:" + tryArr.join(",") + ";read:" + ld + "/2" +
          ";quiz:" + qc + "/" + QUIZ.length + ";days:" + days.length + "/5;daysOk:" + daysOk + phonPart + memPart
      });
    } catch (e) {}
  }

  var root, diaryBtn;
  function ensureCss() {
    if ($("semenCss")) return;
    var css =
      "#semenRoot{margin-top:4px}" +
      ".semen-nav{display:flex;flex-wrap:wrap;gap:8px;margin:14px 0 16px}" +
      ".semen-tab{border:0;background:rgba(255,255,255,.65);border-radius:10px;padding:10px 14px;font:inherit;font-size:14.5px;line-height:1;font-weight:500;color:#454b3b;white-space:nowrap;cursor:pointer;transition:background .2s,color .2s,box-shadow .2s}" +
      ".semen-tab:hover{background:#fff;color:#2f3527}" +
      ".semen-tab.is-active{background:var(--olive-dark);color:#fff;box-shadow:0 4px 12px rgba(88,100,63,.26)}" +
      ".semen-card{background:#fff;border:1px solid #e6dcc2;border-radius:16px;padding:16px 18px;margin:0 0 14px;box-shadow:0 2px 10px rgba(80,60,20,.05)}" +
       ".semen-card h4{margin:0 0 8px;font-size:1.02rem}" +
       ".semen-card h4 .phx-ico,.semen-note .phx-ico{width:1.15em;height:1.15em;vertical-align:-3px;margin-right:2px}" +
      ".semen-note{font-size:.92rem;color:#6b5c3d;background:#faf6ea;border-radius:10px;padding:10px 12px;margin:8px 0}" +
      ".semen-chips{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0}" +
      ".semen-chip{border:1.5px solid #d8c9a3;background:#fffdf5;border-radius:12px;padding:8px 14px;font:inherit;font-weight:600;color:#4a3c22;cursor:pointer}" +
      ".semen-chip.is-done{background:#e3f1e4;border-color:#3f6d4e;color:#28513a}" +
      ".semen-chip .badge{display:inline-block;font-size:.72rem;margin-left:6px;border-radius:8px;padding:1px 6px;background:#3f6d4e;color:#fff}" +
      ".semen-chip .badge--hard{background:#8a6d3b}" +
      ".semen-lvl{border-left:3px solid #d8c9a3;padding-left:12px;margin:12px 0}" +
      "#semenAttnEmoji img{max-width:min(260px,58vw);max-height:260px;border-radius:14px;display:inline-block;background:#fff}" +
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
      ".semen-quiz{margin:6px 0}" +
      ".semen-quiz__w{font-weight:700;color:#2b3a55;padding:1px 5px;border-radius:6px}" +
      ".semen-quiz__w.is-right{background:#e3f1e4;color:#28513a}" +
      ".semen-quiz__w.is-wrong{background:#fbe6e4;color:#8c2f28}" +
      ".semen-quiz__b{border:1.5px solid #cbbd9c;background:#fffdf5;border-radius:8px;padding:0 9px;font:inherit;font-size:.95rem;font-weight:700;line-height:26px;height:26px;vertical-align:4px;cursor:pointer;color:#4a3c22;margin:0 1px}" +
      ".semen-notebook{position:relative;font-family:Georgia,'Times New Roman',serif;font-size:1.06rem;line-height:34px;color:#2b3a55;border:1px solid #e0d6bc;border-radius:12px;padding:10px 14px 10px 46px;margin:8px 0;background-image:repeating-linear-gradient(to bottom,transparent 0,transparent 33px,#cfe0ef 33px,#cfe0ef 34px)}" +
      ".semen-notebook::before{content:'';position:absolute;top:0;bottom:0;left:36px;width:1.5px;background:#e7a9a2}" +
      ".semen-notebook mark{background:#ffe9a8;color:inherit;border-radius:3px}" +
      ".semen-notebook--big{font-size:1.62rem;line-height:42px;padding:8px 16px 6px 52px;background-image:repeating-linear-gradient(to bottom,transparent 0,transparent 41px,#cfe0ef 41px,#cfe0ef 42px)}" +
      ".semen-notebook--big::before{left:40px}" +
      ".semen-lphr{padding:4px 14px;line-height:32px;background:#fffdf8;background-image:repeating-linear-gradient(180deg,transparent 0,transparent 31px,#c8d7ea 31px,#c8d7ea 32px)}" +
      ".semen-lphr::before{display:none}" +
      ".semen-lphr::after{content:'';display:table;clear:both}" +
      ".semen-lphr__col{float:left;width:50%;box-sizing:border-box;min-width:0}" +
      ".semen-lphr__w{display:block;box-sizing:border-box;height:32px;border:1px solid transparent;border-radius:8px;font-size:1.18rem;font-weight:400;color:#2b3a55;cursor:pointer;padding:0 10px;transition:background .15s,border-color .15s}" +
      ".semen-lphr__w:hover{background:#fff}" +
      ".semen-lphr__w.is-done{background:#e3f1e4;border-color:#7d9a6f;color:#28513a}" +
      ".semen-qcols{column-count:2;column-gap:18px;margin:4px 0}" +
      ".semen-qitem{display:block;break-inside:avoid;padding:3px 0}" +
      ".semen-note--gap{margin-top:18px;padding-top:14px;border-top:1px dashed #e0d6bc}" +
      ".semen-subtabs{display:flex;gap:8px;margin:10px 0;flex-wrap:wrap}" +
      ".semen-diary{position:relative;border:1.5px dashed #d8c9a3;border-radius:16px;padding:14px 16px;background:#fffdf5}" +
      ".semen-rules{margin:10px 0;padding:0;list-style:none;display:flex;flex-direction:column;gap:4px}" +
      ".semen-rules li{display:flex;gap:10px;align-items:flex-start;padding:2px 2px;font-size:.95rem;color:#4a3c22;line-height:1.3}" +
      ".semen-rules li::before{content:'';flex:none;width:9px;height:9px;margin-top:5px;border-radius:50%;background:#3f6d4e}" +
      ".semen-rules li b{color:#28513a}" +
      ".semen-grid{display:flex;flex-wrap:wrap;gap:6px 8px;margin:10px 0}" +
      ".semen-chip{border:1.5px solid #d8c9a3;border-radius:9px;padding:5px 10px;background:#fffdf5;color:#4a3c22;font-weight:600;display:inline-flex;align-items:center;white-space:nowrap}" +
      ".semen-blank{display:inline-block;min-width:28px;height:1.1em;border-bottom:2px solid #a8762f;margin:0 1px;vertical-align:-2px}" +
      ".semen-diary__spread{display:grid;grid-template-columns:1fr 1fr;gap:12px 24px;align-items:stretch}" +
      ".semen-diary__left{display:flex;flex-direction:column;justify-content:space-between;gap:10px;min-width:0}" +
      ".semen-diary__left .semen-row{margin-top:0}" +
      ".semen-diary__marks{display:grid;grid-template-columns:1fr 1fr;gap:16px;min-width:0}" +
      ".semen-diary__status{font-size:.95rem;margin:0;color:#5a4a2a}" +
      "@media(max-width:640px){.semen-diary__spread{grid-template-columns:1fr;gap:12px}}" +
      ".semen-dmarkcol{display:flex;flex-direction:column;min-width:0}" +
      ".semen-drow{display:flex;align-items:center;min-height:28px;padding:0 8px;background:none;border:0;font-family:inherit;font-style:normal;font-size:13.5px;color:#4a3c22;text-align:left;cursor:pointer;border-radius:6px}" +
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
        ".semen-btn--sent{background:#5c634d}" +
       ".semen-row .hw-diary__open{margin-top:0}" +
       ".semen-row .hw-diary__open--report{padding:9px 18px}" +
    ".semen-poems{margin:12px 0 4px;padding:0 14px;background:#fffdf8 repeating-linear-gradient(180deg,transparent 0,transparent 31px,#c8d7ea 31px,#c8d7ea 32px)}" +
    ".semen-poem{padding:0 0 32px}" +
    ".semen-poem:last-child{padding-bottom:0}" +
    ".semen-poem__t{margin:0;line-height:32px;font-size:1.06rem;font-weight:800;color:#28513a}" +
    ".semen-poem__body{margin:0;font-family:Georgia,'Times New Roman',serif;font-size:1.18rem;line-height:32px;color:#2b3a55}" +
    ".semen-poem__a{margin:0;text-align:right;font-style:italic;font-size:.92rem;line-height:32px;color:#6b5c3d}" +
      ".semen-hint{font-size:.86rem;color:#6b5c3d}" +
      "[data-spanel=\"text\"] .semen-notebook--big{font-size:1.06rem;line-height:34px;background-image:repeating-linear-gradient(to bottom,transparent 0,transparent 33px,#cfe0ef 33px,#cfe0ef 34px)}";
    var st = document.createElement("style");
    st.id = "semenCss";
    st.textContent = css;
    document.head.appendChild(st);
  }

  function wordRow(key, word) {
    var v = state.track[key] || "";
    return '<div class="semen-word' + (v === "ok" ? " is-ok" : v === "try" ? " is-try" : "") + '"><span>' + esc(word) +
      '</span><span class="semen-acts"><button type="button" class="semen-mini semen-mini--ok' + (v === "ok" ? " is-on" : "") +
      '" data-track="' + key + '" data-v="ok">Удалось!</button><button type="button" class="semen-mini semen-mini--try' + (v === "try" ? " is-on" : "") +
      '" data-track="' + key + '" data-v="try">Тренируемся</button></span></div>';
  }

  function lhl(s) {
    return esc(s).replace(/[Лл]/g, "<b>$&</b>");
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
      '<button type="button" class="semen-mini' + (zone === "phon" ? " is-on" : "") + '" data-subtab="phon">Фонематический слух</button>' +
      "</div>";
  }
  function build() {
    if (built) return;
    var p = $("hwContent").parentNode;
    root = document.createElement("div");
    root.id = "semenRoot";
    root.hidden = true;

    loadView();
    var curStab = "exhale";
    for (var cs = 0; cs < BLOCKS.length; cs++) if (BLOCKS[cs].id === view.stab) curStab = view.stab;

    var html = '<nav class="semen-nav" role="tablist" aria-label="Блоки домашнего задания">';
    for (var i = 0; i < BLOCKS.length; i++) {
      html += '<button type="button" class="semen-tab' + (BLOCKS[i].id === curStab ? " is-active" : "") + '" data-stab="' + BLOCKS[i].id + '" role="tab" aria-selected="' + (BLOCKS[i].id === curStab) + '">' + BLOCKS[i].tab + "</button>";
    }
    html += "</nav>";

    html += '<section class="semen-panel" data-spanel="exhale"' + (curStab === "exhale" ? "" : " hidden") + '>' + blockHead(0) + '<div id="semenPanel1Host"></div></section>';

    html += '<section class="semen-panel" data-spanel="hearing"' + (curStab === "hearing" ? "" : " hidden") + '>' + blockHead(1) +
      '<div class="semen-card">' + subtabMarkup("attn") +
      '<div id="semenAttnZone">' +
      '<p class="hw-note"><strong>Инструкция для мамы:</strong> нажми «Начать» — 5 минут звучат случайные звуки, ребёнок угадывает, что это. «Дальше» показывает карточку-ответ и включает следующий звук.</p>' +
      '<div class="attn-hud" id="semenAttnHud" hidden><span class="attn-heard">Прослушано: <b id="semenAttnHeard">0</b></span></div>' +
      '<div class="attn-stage" id="semenAttnStage">' +
      '<button type="button" class="attn-start" id="semenAttnStart">' + pic("play") + " Начать</button>" +
      '<div class="attn-play" id="semenAttnPlay" hidden><p class="attn-question">Что звучит?</p>' +
      '<div class="attn-actions"><button type="button" class="attn-mini" id="semenAttnReplay">' + pic("replay") + " Ещё раз</button>" +
      '<button type="button" class="attn-mini" id="semenAttnStop">' + pic("stop") + " Стоп</button>" +
      '<button type="button" class="attn-next" id="semenAttnNext">Дальше ' + pic("arrow") + "</button></div></div>" +
      '<div class="attn-reveal" id="semenAttnReveal" hidden><div class="attn-card attn-card--answer">' +
      '<span class="attn-emoji" id="semenAttnEmoji"></span><span class="attn-title" id="semenAttnTitle"></span></div></div>' +
      '<div class="attn-end" id="semenAttnEnd" hidden><p class="attn-end__title">Время вышло!</p>' +
      '<p class="attn-end__score">Прослушано звуков: <b id="semenAttnCount">0</b></p>' +
      '<button type="button" class="attn-next" id="semenAttnAgain">Пройти ещё раз</button></div></div></div>' +
      '<div id="semenPhonZone" hidden><div class="phx-levels" id="semenPhonLevels">' +
       '<button type="button" class="phx-lvl is-on" data-phlvl="1">' + pic("rainbow") + " 1 · Гласные в слове</button>" +
       '<button type="button" class="phx-lvl" data-phlvl="2">' + pic("soft") + " 2 · Сочетания с Ь и без</button>" +
       '<button type="button" class="phx-lvl" data-phlvl="3">' + pic("spark") + " 3 · Есть Ь в слове или нет</button>" +
       '</div><div class="phx-head"><span class="phx-head__lbl">' + pic("mic") + " Голос:</span>" +
      '<select id="semenPhonVoice" class="phx-voice" hidden aria-label="Выбор голоса озвучки"></select>' +
      '<span class="phx-head__hint" id="semenPhonVoiceHint"></span></div>' +
      '<div class="phx-stage" id="semenPhonStage">' +
       '<div class="phx-intro" id="semenPhonIntro">' +
       '<p class="semen-note" id="semenPhonNote"></p>' +
       '<div class="phx-pickwrap" id="semenPhonPickWrap" hidden><div class="phx-pick__title">' + pic("soft") + " Выбери, какие буквы будем искать:</div>" +
       '<div class="phx-pick" id="semenPhonPick"></div>' +
       '<div class="phx-pick__hint" id="semenPhonPickHint"></div></div>' +
       '<div class="phx-startwrap"><button type="button" class="phx-start" id="semenPhonStart">' + pic("play") + " Играть!</button></div></div>" +
      '<div id="semenPhonGame" hidden><div class="phx-hud">' +
       '<span class="phx-cnt" id="semenPhonCnt"></span></div>' +
      '<p class="phx-task" id="semenPhonTask"></p>' +
      '<div class="phx-listenwrap">' +
      '<button type="button" class="phx-listen" id="semenPhonListen">' +
      '<span class="phx-wave phx-wave--a"></span><span class="phx-wave phx-wave--b"></span>' +
      '<span class="phx-listen__txt">' + pic("sound") + " Послушать слово</span></button></div>" +
      '<div class="phx-word" id="semenPhonWord" aria-live="polite"></div>' +
      '<div class="phx-chips" id="semenPhonBtns"></div></div>' +
      '<div class="phx-result" id="semenPhonResult" hidden><p id="semenPhonResultText"></p>' +
      '<button type="button" class="attn-next" id="semenPhonAgain" hidden>Пройти ещё раз</button></div>' +
      '</div></div>' +
      '<div id="semenMemZone" hidden><div id="semenMemHost"></div></div>' +
      "</div></section>";

    html += '<section class="semen-panel" data-spanel="soundl"' + (curStab === "soundl" ? "" : " hidden") + '>' + blockHead(2) +
      '<div class="semen-card">' +
      '<h4>' + pic("book") + ' Прочитай выразительно, выделяя звук [Л]</h4>' +
      poemsHtml() +
      '<div class="semen-acts">' + wordRow("hold", "Прочитал выразительно") + '<span class="semen-minicnt" id="semenLcnt"></span></div>' +
      '<p class="semen-note">Перескажи любое стихотворение маме или логопеду.</p>' +
      '<div class="semen-acts">' + wordRow("retell", "Пересказ рассказал") + "</div>" +
      '<p class="semen-note semen-note--gap">Произнеси медленно и нажимай на карточку, когда проговорил.</p>' +
      '<div class="semen-notebook semen-lphr">' + (function () { var c1 = "", c2 = ""; for (var i = 0; i < LPHR.length; i++) { var s = '<span class="semen-lphr__w' + (state.track["lphr" + i] === "d" ? " is-done" : "") + '" data-lp="' + i + '">' + lhl(LPHR[i]) + "</span>"; if (i < Math.ceil(LPHR.length / 2)) c1 += s; else c2 += s; } return '<span class="semen-lphr__col">' + c1 + '</span><span class="semen-lphr__col">' + c2 + "</span>"; })() + "</div>" +
      '<div class="semen-acts">' + wordRow("lphr", "Словосочетания проговорены") + "</div></div></section>";

    html += '<section class="semen-panel" data-spanel="dys"' + (curStab === "dys" ? "" : " hidden") + '>' + blockHead(3) +
      '<div class="semen-card"><h4>' + pic("book") + ' О или Ё</h4>' +
      '<p class="semen-note">Прочитай слово и нажми нужную букву.</p>' +
      '<div class="semen-notebook semen-quiz" id="semenFillOe"></div><div class="semen-acts"><button type="button" class="semen-mini" data-oreset="1">Заново</button><span class="semen-minicnt" id="semenOEcnt"></span></div></div>' +
      '<div class="semen-card"><h4>' + pic("soft") + ' Мягкий знак Ь</h4>' +
      '<p class="semen-note">Нажми «Ь», если он нужен в слове, или «—», если не нужен.</p>' +
      '<div class="semen-notebook semen-quiz" id="semenFillY"></div><div class="semen-acts"><button type="button" class="semen-mini" data-yreset="1">Заново</button><span class="semen-minicnt" id="semenYcnt"></span></div></div>' +
      '<div class="semen-card"><h4>Д-Т</h4><p class="semen-note">Выбери нужную букву.</p><div class="semen-notebook semen-quiz" id="semenQuiz"></div>' +
      '<div class="semen-acts"><button type="button" class="semen-mini" data-quizreset="1">Заново</button><span class="semen-minicnt" id="semenQcnt"></span></div></div></section>';

    html += '<section class="semen-panel" data-spanel="text"' + (curStab === "text" ? "" : " hidden") + '>' + blockHead(4) +
      '<div class="semen-card"><p class="semen-note">' + pic("pencil") + ' <b>СУББОТИНА — ПОЧЕРК каждый день!</b></p>' +
      '<h4>' + pic("book") + ' «Высокая ель»</h4>' +
      '<p class="semen-note">Мама читает текст, считаем предложения. Под диктовку пишем весь текст или 3 предложения на выбор.</p>' +
      '<div class="semen-notebook semen-notebook--big">' + esc(TEXT1) + "</div></div>" +
      '<div class="semen-card"><h4>' + pic("book") + ' «Зимняя ночь»</h4>' +
      '<div class="semen-notebook semen-notebook--big">' + esc(TEXT2) + "</div></div>" +
      '<div class="semen-card"><h4>' + pic("sheet") + ' Правила</h4><ul class="semen-rules">' +
      '<li>Считаем предложения: сколько точек, столько предложений.</li>' +
      '<li>Заглавную букву пишем сразу зелёной ручкой, слова с ь проговариваем по буквам.</li>' +
      '<li>Хлопаем слоги и делим слово вертикальной чертой карандашом.</li>' +
      '<li>Зелёным обводим заглавные и все Ь: какую букву смягчил мягкий знак?</li>' +
      '<li>2–3 слова из текста собираем из букв и разбираем на буквы.</li>' +
      '</ul></div></section>';

    root.innerHTML = html;
    p.insertBefore(root, $("hwContent").nextSibling);

    diaryBtn = document.createElement("div");
    diaryBtn.id = "semenDiary";
    $("hwDiaryList").appendChild(diaryBtn);

    built = true;
    renderTracker();
    renderQuiz();
    renderFill();
    updateLcnt();
    updateDcnt();
    updateQcnt();
    updateFc();
    bind();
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
    var lk = ["hold", "retell", "lphr"];
    if (allTracked(lk)) markDone(2);
    var allq = true;
    for (var q = 0; allq && q < QUIZ.length; q++) if (state.track["q" + q] !== "right") allq = false;
    for (var fq = 0; allq && fq < FILL_OE.length + FILL_Y.length; fq++) if (state.track["f" + fq] !== "right") allq = false;
    if (allq) markDone(3);
  }

  /* Плашка «чей дневник» в шапке — показываем только в режиме блоков (как в homework.js). */
  function setDiaryTag(shown) {
    var t = document.getElementById("logoDiary");
    if (!t) return;
    t.hidden = !shown;
    t.style.display = shown ? "" : "none";
  }
  function hwSemenStamp() {
    if (window.HW_NO_STAMPS || TEST) return null;
    if (window.HW_SCHEDULE) return HW_SCHEDULE.stampState(SEMEN_HW, "СЕМЕН");
    return SEMEN_HW.hwDoneStamp ? "manual" : null;
  }
  function semenDlLabel() {
    if (!window.HW_SCHEDULE) return "";
    return HW_SCHEDULE.fmtDl(HW_SCHEDULE.deadline(SEMEN_HW));
  }
  function renderDiary() {
    var list = $("hwDiaryList");
    if (!list || !diaryBtn) return;
    list.innerHTML = "";
    list.appendChild(diaryBtn);
    var n = doneCount();
    var st = hwSemenStamp();
    var stamped = !!st;
    var status = st === "sent" ? "Отчёт отправлен" : st === "closed" ? "Задание закрыто" : stamped ? "Выполнено учеником" : n === 0 ? "Задание выдано" : n === 5 ? "Выполнено учеником" : "Начато";
    var stampHtml = "";
    if (stamped) {
      var word = st === "sent" ? "Отправлено логопеду" : st === "closed" ? "Задание закрыто" : "Выполнено";
      var meta = st === "manual" ? n + " из 5 · " + String(SEMEN_HW.hwDoneStamp).split("-").reverse().join(".") : HW_SCHEDULE.stampMeta(st, SEMEN_HW, "СЕМЕН");
      var sIcon = st === "closed"
        ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>'
        : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>';
      stampHtml = '<div class="hw-stamp' + (st === "sent" ? " hw-stamp--sent" : st === "closed" ? " hw-stamp--closed" : "") + '" aria-hidden="true"><span class="hw-stamp__word">' + word + '</span><span class="hw-stamp__meta">' + meta + '</span>' + sIcon + "</div>";
    }
    var rowsA = "", rowsB = "";
    var half = Math.ceil(BLOCKS.length / 2);
    for (var i = 0; i < BLOCKS.length; i++) {
      var r = '<button type="button" class="semen-drow' + (state.done[i] ? " is-done" : "") + '" data-srow="' + BLOCKS[i].id + '"><span class="semen-drow__name">' + BLOCKS[i].short +
        '</span><span class="semen-drow__cell">' + (state.done[i] ? "✓" : "—") + "</span></button>";
      if (i < half) rowsA += r; else rowsB += r;
    }
    diaryBtn.innerHTML = '<div class="semen-diary">' + stampHtml + '<div class="semen-diary__spread">' +
      '<div class="semen-diary__left"><p class="semen-diary__status"><b>Текущее задание · 07.12.2026.</b> ' + status +
      " · <b>" + n + " из 5</b> · " + (n * 20) + "%" +
      (ISOLATE ? ' <span style="color:#8a6d3b">· тест логопеда: прогресс не уходит в облако</span>' : "") + "</p>" +
      '<div class="semen-row">' + (stamped
        ? '<button type="button" class="semen-btn" disabled>' + (st === "sent" ? "Отчёт отправлен" : st === "closed" ? "Задание закрыто" : "Задания закрыты") + "</button>"
        : '<button type="button" class="semen-btn" data-sopen>Открыть задания ' + pic("arrow") + "</button>") +
      '<button type="button" class="hw-diary__open hw-diary__open--report' + (stamped ? " hw-diary__open--closed" : "") + '" data-sreport' + (stamped ? " disabled" : "") + '>Отправить отчёт логопеду</button></div>' +
      (stamped ? '<p class="hw-closed-note">' + (st === "sent" ? "Молодец! Отчёт у логопеда. Задания откроются после следующего занятия." : st === "closed" ? "Недельное задание не принято к занятию (" + semenDlLabel() + "). Новые задания появятся после выдачи." : "Недельное задание принято и выполнено. Новые задания откроются после следующего занятия.") + "</p>" : "") +
      "</div>" +
      '<div class="semen-diary__marks"><div class="semen-dmarkcol">' + rowsA + "</div><div class=\"semen-dmarkcol\">" + rowsB + "</div></div>" +
      "</div></div>";
  }

  function updateLcnt() {
    var total = 3, c = 0;
    if (state.track.hold === "ok") c++;
    if (state.track.retell === "ok") c++;
    if (state.track.lphr === "ok") c++;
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
    var h = '<div class="semen-qcols">', i;
    for (i = 0; i < QUIZ.length; i++) {
      var right = state.track["q" + i] === "right";
      var parts = esc(QUIZ[i][0]).split("_"), w = "", j;
      for (j = 0; j < parts.length; j++) {
        if (j) w += right ? esc(QUIZ[i][1].toLowerCase()) : '<span class="semen-blank"></span>';
        w += parts[j];
      }
      h += '<span class="semen-qitem"><span class="semen-quiz__w' + (right ? " is-right" : "") + '" data-qw="' + i + '">' + w + "</span>" +
        '<button type="button" class="semen-quiz__b" data-q="' + i + '" data-b="Д">Д</button>' +
        '<button type="button" class="semen-quiz__b" data-q="' + i + '" data-b="Т">Т</button></span>';
    }
    el.innerHTML = h + "</div>";
  }

  function updateQcnt() {
    var c = 0;
    for (var i = 0; i < QUIZ.length; i++) if (state.track["q" + i] === "right") c++;
    var el = $("semenQcnt");
    if (el) el.textContent = "Верно: " + c + " из " + QUIZ.length;
  }

  function fillHost(id, arr, a, b, off) {
    var el = $(id);
    if (!el) return;
    var h = '<div class="semen-qcols">', i;
    for (i = 0; i < arr.length; i++) {
      var idx = off + i, right = state.track["f" + idx] === "right", parts = arr[i][0].split("_"), w = "";
      for (var j = 0; j < parts.length; j++) {
        if (j) w += right ? esc(arr[i][1] === "-" ? "" : arr[i][1]) : '<span class="semen-blank"></span>';
        w += esc(parts[j]);
      }
      h += '<span class="semen-qitem"><span class="semen-quiz__w' + (right ? " is-right" : "") + '" data-fw="' + idx + '">' + w + "</span>" +
        '<button type="button" class="semen-quiz__b" data-f="' + idx + '" data-bv="' + esc(a) + '">' + esc(a.toUpperCase()) + "</button>" +
        '<button type="button" class="semen-quiz__b" data-f="' + idx + '" data-bv="' + esc(b) + '">' + esc(b.toUpperCase()) + "</button></span>";
    }
    el.innerHTML = h + "</div>";
  }
  function renderFill() {
    fillHost("semenFillOe", FILL_OE, "о", "ё", 0);
    fillHost("semenFillY", FILL_Y, "ь", "—", FILL_OE.length);
  }
  function fillItem(idx) {
    return idx < FILL_OE.length ? FILL_OE[idx] : FILL_Y[idx - FILL_OE.length];
  }
  function fillCount(arr, off) {
    var c = 0;
    for (var i = 0; i < arr.length; i++) if (state.track["f" + (off + i)] === "right") c++;
    return c;
  }
  function updateFc() {
    var e1 = $("semenOEcnt");
    if (e1) e1.textContent = "Верно: " + fillCount(FILL_OE, 0) + " из " + FILL_OE.length;
    var e2 = $("semenYcnt");
    if (e2) e2.textContent = "Верно: " + fillCount(FILL_Y, FILL_OE.length) + " из " + FILL_Y.length;
  }
  function reportText() {
    var n = doneCount();
    var lines = ["Домашнее задание · " + window.SEMEN_HW.name, "Дата: 07.12.2026", "Блоки выполнены: " + n + " из 5"];
    for (var i = 0; i < BLOCKS.length; i++) lines.push((state.done[i] ? "✓" : "—") + " " + BLOCKS[i].short);
    var ld = (state.track.hold === "ok" ? 1 : 0) + (state.track.retell === "ok" ? 1 : 0) + (state.track.lphr === "ok" ? 1 : 0);
    var qc = 0;
    for (var k = 0; k < QUIZ.length; k++) if (state.track["q" + k] === "right") qc++;
    var fc = fillCount(FILL_OE, 0) + fillCount(FILL_Y, FILL_OE.length), ft = FILL_OE.length + FILL_Y.length;
    lines.push("Чтение с [Л]: " + ld + "/3 · Д/Т: " + qc + "/" + QUIZ.length + " · Вставь букву: " + fc + "/" + ft);
    var ph = state.phon;
    lines.push("Фонематический слух" + (ph && ph.level ? " (ур." + ph.level + ")" : "") + ": " + (ph && ph.total ? ph.ok + "/" + ph.total : "ещё не играли"));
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
      ((window.HW_NO_STAMPS || TEST) ? "" : '<button type="button" class="semen-btn semen-btn--sent" id="semenReportSent">Я отправил(а) отчёт</button>') +
      '<button type="button" class="semen-btn semen-btn--ghost" id="semenReportClose">Закрыть</button></div></div>';
    document.body.appendChild(ov);
    var upd = function () {
      $("semenWaLink").href = "https://wa.me/?text=" + encodeURIComponent($("semenReportText").value);
    };
    $("semenReportText").addEventListener("input", upd);
    upd();
    var sentBtn = $("semenReportSent");
    if (sentBtn) sentBtn.addEventListener("click", function () {
      if (window.HW_SCHEDULE) HW_SCHEDULE.markSent("СЕМЕН", HW_ID);
      ov.remove();
      renderDiary();
    });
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
    var em = $("semenAttnEmoji");
    var img = (window.ATTN_IMG && window.ATTN_IMG[item.f]) || "";
    if (img) em.innerHTML = '<img class="attn-img" src="' + esc(img) + '" alt="">';
    else em.textContent = item.e || "";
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

  /* Конструктор «Фонематический слух»: 3 уровня (PHONEMIC_LEVELS), живой голос, фишки-кнопки */
  var phon = {
    level: 1, queue: [], i: 0, ok: 0, total: 0, item: null, word: "",
    wordShown: false, locked: false, running: false, voiceName: "", userChosen: false, iv: null
  };

  function phonNorm(s) {
    return String(s || "").toUpperCase().replace(/Ё/g, "Е");
  }

  function phonCfg() { return PHONEMIC_LEVELS || {}; }

  function phonListCfg(a, fb) {
    var b = a || [], t = [];
    for (var i = 0; i < b.length; i++) {
      var s = phonNorm(b[i]);
      if (s && t.indexOf(s) < 0) t.push(s);
    }
    return t.length ? t : fb;
  }
  function l1Buttons() {
    if (Array.isArray(state.phlets)) {
      var t = [];
      for (var i = 0; i < state.phlets.length; i++) {
        var s = String(state.phlets[i] == null ? "" : state.phlets[i]).toUpperCase();
        if (s && t.indexOf(s) < 0) t.push(s);
      }
      if (t.length) return t;
    }
    return phonListCfg(phonCfg().level1Buttons, ["Й"]);
  }
  function l2Pairs() {
    var P = phonCfg().level2Pairs, t = [], i;
    if (Array.isArray(P))
      for (i = 0; i < P.length; i++) {
        var pr = P[i] || [];
        var a = String(pr[0] == null ? "" : pr[0]).toUpperCase();
        var b = String(pr[1] == null ? "" : pr[1]).toUpperCase();
        if (a && b && phonNorm(a) !== phonNorm(b) && t.indexOf(a) < 0) t.push([a, b]);
      }
    if (t.length) return t;
    return [["ЛЯ", "ЛЬЯ"], ["ЛЁ", "ЛЬЁ"], ["ЛЮ", "ЛЬЮ"], ["ЛИ", "ЛЬИ"],
      ["НЯ", "НЬЯ"], ["НЁ", "НЬЁ"], ["НЮ", "НЬЮ"], ["ТЯ", "ТЬЯ"],
      ["ТЁ", "ТЬЁ"], ["ДЯ", "ДЬЯ"], ["ВЯ", "ВЬЯ"], ["ПЯ", "ПЬЯ"]];
  }
  function phonShuffle(a) {
    for (var j = a.length - 1; j > 0; j--) {
      var k = Math.floor(Math.random() * (j + 1)), tmp = a[j];
      a[j] = a[k]; a[k] = tmp;
    }
    return a;
  }

  function phonSyls(w) {
    var n = phonNorm(w).match(/[аеиоуыэюя]/g);
    return n ? n.length : 0;
  }

  function phonRanges(word, re) {
    var nw = phonNorm(word), m, out = [];
    re.lastIndex = 0;
    while ((m = re.exec(nw))) out.push([m.index, m.index + m[0].length]);
    return out;
  }

  /* Живой голос: приоритет современным природным голосам, глухие избегаем. */
  function phonIsPavelVoice(name) {
    var nm = String(name || "").toLowerCase();
    return nm.indexOf("pavel") >= 0 || nm.indexOf("павел") >= 0;
  }

  function phonVoiceScore(v) {
    var nm = (v.name || "").toLowerCase(), sc = 0, i, c;
    var cfg = phonCfg();
    var pref = cfg.prefer && cfg.prefer.length ? cfg.prefer
      : ["microsoft pavel", "pavel", "павел"];
    var avoid = cfg.avoid && cfg.avoid.length ? cfg.avoid : [];
    for (i = 0; i < pref.length; i++)
      if (nm.indexOf(String(pref[i]).toLowerCase()) >= 0) sc += 2000 - i * 100;
    for (i = 0; i < avoid.length; i++)
      if (nm.indexOf(String(avoid[i]).toLowerCase()) >= 0) sc -= 1500;
    if (nm.indexOf("online") >= 0) sc -= 1200;
    var good = ["neural", "natural", "google", "светлана", "милена", "катя", "алёна", "irina", "female", "женск"];
    for (i = 0; i < good.length; i++)
      if (nm.indexOf(good[i]) >= 0) sc += 150 - i * 10;
    if (v.localService) sc += 400; else sc -= 300;
    return sc;
  }

  function phonVoicesSorted() {
    try {
      var vs = window.speechSynthesis.getVoices() || [], ru = [], pavel = [];
      for (var i = 0; i < vs.length; i++) if (/^ru/i.test(vs[i].lang || "")) ru.push(vs[i]);
      ru.sort(function (a, b) { return phonVoiceScore(b) - phonVoiceScore(a); });
      for (i = 0; i < ru.length; i++) if (phonIsPavelVoice(ru[i].name)) pavel.push(ru[i]);
      return pavel.length ? pavel : ru;
    } catch (e) { return []; }
  }

  function phonFillVoices() {
    var sel = $("semenPhonVoice"), hs = $("semenPhonVoiceHint");
    if (!sel || !("speechSynthesis" in window)) return;
    var all = [];
    try { all = window.speechSynthesis.getVoices() || []; } catch (e) {}
    var ru = [], pavel = [], i;
    for (i = 0; i < all.length; i++) if (/^ru/i.test(all[i].lang || "")) ru.push(all[i]);
    ru.sort(function (a, b) { return phonVoiceScore(b) - phonVoiceScore(a); });
    for (i = 0; i < ru.length; i++) if (phonIsPavelVoice(ru[i].name)) pavel.push(ru[i]);
    var ruOnlyPavel = pavel.length > 0;
    var list = ruOnlyPavel ? pavel : ru;
    if (!list.length) {
      if (hs) hs.textContent = "русские голоса не найдены";
      sel.innerHTML = "";
      sel.hidden = true;
      return;
    }
    var h = "";
    for (i = 0; i < list.length; i++)
      h += '<option value="' + esc(list[i].name) + '"' + (i === 0 ? ' selected' : '') + '>' +
        esc(list[i].name) + (ruOnlyPavel ? "" : (i === 0 ? " — лучший" : "")) + "</option>";
    sel.innerHTML = h;
    sel.hidden = ruOnlyPavel;
    if (hs) hs.textContent = ruOnlyPavel ? "только голос: " + list[0].name : "голос Павел не найден";
    if (!phon.userChosen || !ruOnlyPavel) phon.voiceName = list[0].name;
    else {
      var keep = "";
      for (i = 0; i < list.length; i++)
        if (list[i].name === phon.voiceName) { keep = list[i].name; break; }
      if (!keep) phon.voiceName = list[0].name;
    }
    sel.value = phon.voiceName;
  }

  function phonVoiceAt(i) {
    var ru = phonVoicesSorted(), out = [], j;
    if (phon.voiceName)
      for (j = 0; j < ru.length; j++) if (ru[j].name === phon.voiceName) { out.push(ru[j]); ru.splice(j, 1); break; }
    out = out.concat(ru);
    return out.length ? out[Math.min(i, out.length - 1)] : null;
  }

  /* Ровная реплика диктору: без лишних точек и пробелов — иначе сетевой голос
     начинает читать «слово...» по буквам. Дефис после мягкого окончания
     сохраняем: он держит Ь произнесённым («есть-…»), окончание не оглушается. */
  function phonSayFix(w) {
    return String(w == null ? "" : w).replace(/\s+/g, "") + "\u2026";
  }

  /* Озвучка с самостраховкой: молчаливый голос, фальшивый старт (онлайн-голос
     пискнул и сразу «закончился») и обрывы лечатся перезапуском другим голосом. */
  function phonSpeak(word, vIdx, after) {
    var lb = $("semenPhonListen");
    if (!("speechSynthesis" in window)) {
      $("semenPhonCnt").textContent = "Голос недоступен в этом браузере";
      return;
    }
    vIdx = vIdx || 0;
    var v = phonVoiceAt(vIdx);
    var u = new SpeechSynthesisUtterance(phonSayFix(word));
    u.lang = "ru-RU";
    var cfg = phonCfg(), r = +cfg.rate, p = +cfg.pitch;
    if (phon.level === 2) r = 0.68; /* уровень 2: размеренно, чтобы слог звучал целиком */
    r = r > 0 ? r : 0.78;
    u.rate = Math.max(0.4, Math.min(1, r));
    u.pitch = Math.max(0.4, Math.min(2, p > 0 ? p : 1.08));
    u.volume = 1;
    if (v) u.voice = v;
    var started = false, settled = false, t0 = 0, ka = null;
    function stopKa() { if (ka) { window.clearInterval(ka); ka = null; } }
    function retry() {
      if (settled) return;
      settled = true;
      stopKa();
      try { window.speechSynthesis.cancel(); } catch (e) {}
      if (lb) lb.classList.remove("is-speaking");
      if (vIdx < 2) phonSpeak(word, vIdx + 1);
    }
    var watchdog = window.setTimeout(function () {
      if (!started) retry();
    }, 1600);
    u.onstart = function () {
      started = true; t0 = Date.now();
      if (lb) lb.classList.add("is-speaking");
      if (!ka) ka = window.setInterval(function () {
        try {
          var ss = window.speechSynthesis;
          if (ss.speaking && !ss.paused) { ss.pause(); ss.resume(); }
        } catch (e) {}
      }, 8000);
    };
    u.onend = function () {
      window.clearTimeout(watchdog);
      if (!settled && started && Date.now() - t0 < 300 && String(word).length > 1) { retry(); return; }
      settled = true; stopKa();
      if (lb) lb.classList.remove("is-speaking");
      if (started && after) window.setTimeout(after, 700);
    };
    u.onerror = function (ev) {
      window.clearTimeout(watchdog);
      var e = ev && ev.error;
      if (!settled && e !== "interrupted" && e !== "canceled") { retry(); return; }
      stopKa();
      if (lb) lb.classList.remove("is-speaking");
    };
    try {
      var ss = window.speechSynthesis;
      ss.cancel();
      try { ss.resume(); } catch (e) {}
      /* Держим ссылку на глобальной: Chrome снимает с озвучки utterance без живых ссылок */
      window._currentUtterance = u;
      window.setTimeout(function () {
        try {
          if (window.speechSynthesis.paused) window.speechSynthesis.resume();
          window.speechSynthesis.speak(u);
        } catch (e) {}
      }, 60);
    } catch (e) {}
  }

  function phonChip(i, label, extra) {
    return '<button type="button" class="phx-chip phx-chip--c' + (i % 6) + (extra || "") +
      '" style="--pd:' + (i * 80) + 'ms" data-phbtn="' + i + '">' + esc(label) + "</button>";
  }

  function phonBuildBtns() {
    var lvl = phon.level, h = "", i, T;
    if (lvl === 3) {
      h += '<button type="button" class="phx-chip phx-chip--big phx-chip--yes" style="--pd:0ms" data-phbtn="1">Есть Ь</button>' +
        '<button type="button" class="phx-chip phx-chip--big phx-chip--no" style="--pd:80ms" data-phbtn="0">Нет Ь</button>';
    } else if (lvl === 2) {
      var O = (phon.item && phon.item.opts) || [];
      for (i = 0; i < O.length; i++) h += phonChip(i, O[i], " phx-chip--combo");
    } else {
      T = l1Buttons();
      for (i = 0; i < T.length; i++) h += phonChip(i, T[i], "");
      h += '<button type="button" class="phx-chip phx-chip--none" style="--pd:' +
        (T.length * 80) + 'ms" data-phbtn="-1" title="Нет в слове" aria-label="Нет в слове">' +
        pic("basket") + "</button>";
    }
    $("semenPhonBtns").innerHTML = h;
  }

  var PHON_LETTERS = ["А", "О", "У", "Ы", "Э", "Е", "Ё", "И", "Я", "Ю", "Й"];

  function phonRenderPick() {
    var w = $("semenPhonPickWrap");
    if (!w) return;
    w.hidden = phon.level !== 1;
    if (phon.level !== 1) return;
    var sel = l1Buttons(), h = "";
    for (var i = 0; i < PHON_LETTERS.length; i++) {
      var L = PHON_LETTERS[i];
      h += '<button type="button" class="phx-letter' + (sel.indexOf(L) >= 0 ? " is-on" : "") +
        '" data-phletter="' + L + '">' + L + "</button>";
    }
    $("semenPhonPick").innerHTML = h;
    var hint = $("semenPhonPickHint");
    if (hint) hint.textContent = sel.length ? "Будем искать: " + sel.join(", ") : "Выбери хотя бы одну букву!";
  }

  function phonToggleLetter(L) {
    var sel = l1Buttons().slice(), i = sel.indexOf(L);
    if (i >= 0) sel.splice(i, 1); else sel.push(L);
    state.phlets = sel;
    try { LS.setItem(LSK_PHLETS + HW_ID, JSON.stringify(sel)); } catch (e) {}
    phonRenderPick();
  }

  function phonRoundN() {
    var n = +phonCfg().rounds;
    return n > 0 ? n : 10;
  }

  /* Уровень 1: короткие слова с целевыми буквами + слова-ловушки («Нет в слове») */
  function queueLevel1() {
    var T = l1Buttons(), hits = [], traps = [];
    for (var i = 0; i < PHON_WORDS.length; i++) {
      var w = PHON_WORDS[i];
      if (phonSyls(w) > 2) continue;
      var nw = phonNorm(w), rw = String(w).toUpperCase(), ms = [];
      for (var j = 0; j < T.length; j++) if ((T[j] === "Ё" ? rw : nw).indexOf(T[j]) >= 0) ms.push(j);
      if (ms.length) hits.push({ word: w, matches: ms });
      else traps.push({ word: w, matches: [] });
    }
    phonShuffle(hits); phonShuffle(traps);
    var n = phonRoundN();
    var nTr = Math.min(traps.length, 2 + Math.floor(Math.random() * 2));
    var nHit = Math.min(hits.length, Math.max(1, n - nTr));
    return phonShuffle(hits.slice(0, nHit).concat(traps.slice(0, nTr)));
  }

  /* Уровень 2: пары контрастных слогов из конфига (ЛЯ/ЛЬЯ, НЮ/НЬЮ…).
      Диктор (Павел) читает загаданный слог целиком и неспешно (rate 0.68).
      opts: две карточки на раунд; matches: [индекс верной карточки]. */
  function queueLevel2() {
    var P = l2Pairs();
    if (!P.length) return [];
    P = phonShuffle(P.slice());
    var out = [], n = phonRoundN(), i;
    for (i = 0; i < n; i++) {
      var pr = P[i % P.length];
      var soft = Math.random() < 0.5, ans = soft ? pr[1] : pr[0];
      var order = Math.random() < 0.5 ? [pr[0], pr[1]] : [pr[1], pr[0]];
      out.push({
        word: ans.toLowerCase(),
        speak: ans.toLowerCase(),
        opts: order,
        matches: [order.indexOf(ans)]
      });
    }
    return out;
  }

  /* Уровень 3: есть Ь в слове или нет. Пара (ест — есть) даёт два раунда подряд:
      сначала одно слово, потом второе — ученик слышит разницу. Порядок в паре и
      порядок пар — случайный. matches: [0]=«Нет Ь», [1]=«Есть Ь».
      После слова с Ь ставим дефис перед паузой: так диктор не «оглушает» и не
      отверждает мягкое окончание (есть-… → [ес'], а не [ест]). */
  function queueLevel3() {
    var P = (PHON_L3_PAIRS || []).slice();
    phonShuffle(P);
    var out = [], n = phonRoundN(), i;
    for (i = 0; i < P.length && out.length < n; i++) {
      var order = Math.random() < 0.5 ? [P[i][0], P[i][1]] : [P[i][1], P[i][0]];
      for (var k = 0; k < 2 && out.length < n; k++) {
        var w = order[k], soft = phonNorm(w).indexOf("Ь") >= 0;
        out.push({ word: w, speak: soft ? w + "-" : w, matches: soft ? [1] : [0] });
      }
    }
    return out;
  }

  function phonStart() {
    if (phon.level === 1 && (!Array.isArray(state.phlets) || !state.phlets.length)) {
      var hint = $("semenPhonPickHint"), pk = $("semenPhonPick");
      if (hint) hint.textContent = "Сначала выбери хотя бы одну букву!";
      if (pk) { pk.classList.remove("is-shake"); void pk.offsetWidth; pk.classList.add("is-shake"); }
      return;
    }
    phon.queue = phon.level === 1 ? queueLevel1() : phon.level === 2 ? queueLevel2() : queueLevel3();
    if (!phon.queue.length) return;
    phon.total = phon.queue.length;
    phon.i = 0; phon.ok = 0; phon.item = null; phon.word = ""; phon.wordShown = false;
    $("semenPhonIntro").hidden = true;
    $("semenPhonResult").hidden = true;
    $("semenPhonAgain").hidden = true;
    $("semenPhonGame").hidden = false;
    phon.running = true;
    phonNext();
  }

  function phonTaskText() {
    if (phon.level === 1) return "Послушай слово и нажми фишку со слышимой буквой. Если такой нет — жми «Нет в слове»!";
    if (phon.level === 2)
      return "Послушай слог и нажми карточку, которая слышится: твёрдый слог или мягкий с Ь!";
    return "Послушай слово: есть в нём мягкий знак (Ь) или нет?";
  }

  function phonHintText() {
    if (phon.level === 1) return phonTaskText();
    if (phon.level === 2) return "прислушайся…";
    return "есть Ь или нет?";
  }

  function phonNext() {
    if (!phon.running) return;
    if (phon.i >= phon.total) return phonFinish();
    phon.locked = false;
    phon.item = phon.queue[phon.i];
    phon.word = phon.item.word;
    phon.wordShown = false;
    phonBuildBtns();
    $("semenPhonCnt").textContent = "Раунд " + (phon.i + 1) + " из " + phon.total + " · верно: " + phon.ok;
    var tk = $("semenPhonTask");
    if (tk) tk.textContent = "";
    var wd = $("semenPhonWord");
    wd.innerHTML = esc(phonHintText());
    wd.classList.remove("is-ok", "is-bad", "is-shown");
    wd.classList.add("phx-word--hint");
    var cur = phon.item;
    window.setTimeout(function () {
      if (!phon.running || phon.wordShown || phon.item !== cur || phon.locked) return;
      phonSpeak(cur.speak || phon.word, 0);
    }, 450);
  }

  function phonReplay() {
    if (!phon.running || !phon.word) return;
    try { window.speechSynthesis.cancel(); } catch (e) {}
    window.setTimeout(function () {
      if (phon.running && phon.word) phonSpeak((phon.item && phon.item.speak) || phon.word, 0);
    }, 50);
  }

  function phonReveal() {
    var w = String(phon.word || ""), marks = [], it = phon.item, i;
    if (!it) return;
    if (phon.level === 1) {
      var T = l1Buttons(), nw = phonNorm(w), rw = w.toUpperCase();
      for (i = 0; i < T.length; i++)
        for (var from = 0;; ) {
          var p = (T[i] === "Ё" ? rw : nw).indexOf(T[i], from);
          if (p < 0) break;
          marks.push([p, p + T[i].length]);
          from = p + T[i].length;
        }
    } else if (phon.level === 2) {
      var p2 = w.toLowerCase().indexOf("ь");
      if (p2 >= 0) marks.push([p2, p2 + 1]);
    } else {
      marks = phonRanges(w, /Ь/g);
    }
    marks.sort(function (a, b) { return a[0] - b[0]; });
    var h = "", cur = 0;
    for (i = 0; i < marks.length; i++) {
      if (marks[i][0] < cur) continue;
      h += esc(w.slice(cur, marks[i][0])) + "<mark>" + esc(w.slice(marks[i][0], marks[i][1])) + "</mark>";
      cur = marks[i][1];
    }
    h += esc(w.slice(cur));
    var wd = $("semenPhonWord");
    wd.innerHTML = h;
    wd.classList.remove("is-shown", "phx-word--hint");
    void wd.offsetWidth;
    wd.classList.add("is-shown");
    phon.wordShown = true;
  }

  function phonAnswer(idx) {
    if (!phon.running || phon.locked || !phon.item) return;
    var matches = phon.item.matches;
    var correct = idx === -1 ? matches.length === 0 : matches.indexOf(idx) >= 0;
    var btns = root.querySelectorAll("[data-phbtn]"), i;
    phon.locked = true;
    for (i = 0; i < btns.length; i++) {
      var bi = +btns[i].getAttribute("data-phbtn");
      if (bi === idx) btns[i].classList.add(correct ? "is-ok" : "is-wrong");
      else if (!correct && (matches.indexOf(bi) >= 0 || (!matches.length && bi === -1))) btns[i].classList.add("is-correct");
    }
    $("semenPhonWord").classList.add(correct ? "is-ok" : "is-bad");
    phonReveal();
    var tk = $("semenPhonTask");
    if (tk) {
      var good = ["Верно! Молодец!", "Точно в точку!", "Отлично слышишь!", "Ушастый привет — верно!"];
      var bad = ["Почти! Послушай ещё разок.", "Пришелец хитрит — будь повнимательнее!", "Совсем рядом — попробуем ещё!"];
      tk.textContent = correct ? good[phon.i % good.length] : bad[phon.i % bad.length];
      tk.classList.remove("phx-task--ok", "phx-task--bad");
      tk.classList.add(correct ? "phx-task--ok" : "phx-task--bad");
    }
    if (correct) { phon.ok++; phonFireworks(); }
    phon.i++;
    phon.iv = window.setTimeout(phonNext, correct ? 1600 : 2300);
  }

  /* Мини-салют в честь верного ответа */
  function phonFireworks() {
    try {
      var stage = $("semenPhonStage");
      if (!stage) return;
      var cols = ["#ff9f1c", "#ffd23f", "#2ec4b6", "#e71d36", "#4f7fc4", "#9b59b6", "#ff5da2", "#3ddc84"];
      for (var i = 0; i < 24; i++) {
        var s = document.createElement("span");
        s.className = "phx-spark" + (i % 4 === 0 ? " phx-spark--streak" : "");
        s.style.background = cols[i % cols.length];
        s.style.left = (8 + Math.random() * 84) + "%";
        s.style.top = (20 + Math.random() * 35) + "%";
        var a = Math.random() * Math.PI * 2, d = 70 + Math.random() * 130;
        s.style.setProperty("--dx", Math.cos(a) * d + "px");
        s.style.setProperty("--dy", (Math.sin(a) * d - 60) + "px");
        s.style.setProperty("--rot", Math.floor(Math.random() * 720 - 360) + "deg");
        s.style.animationDelay = (Math.random() * 0.2) + "s";
        stage.appendChild(s);
        window.setTimeout(function (el) { return function () { if (el.parentNode) el.parentNode.removeChild(el); }; }(s), 1400);
      }
    } catch (e) {}
  }

  function phonFinish() {
    phon.running = false;
    try { window.speechSynthesis.cancel(); } catch (e) {}
    $("semenPhonGame").hidden = true;
    $("semenPhonResultText").innerHTML =
      '<span class="phx-res__title">' + pic("spark") + " Уровень " + phon.level + " пройден!</span>" +
      '<span class="phx-res__score">' + phon.ok + " из " + phon.total + "</span>" +
      '<span class="phx-res__word">' +
      (phon.ok === phon.total ? "Без единой ошибки — пришельцы в восторге!"
        : phon.ok * 10 >= phon.total * 7 ? "Хороший результат — ещё чуть-чуть до идеала!"
        : "Хорошее начало — потренируемся ещё разок!") + "</span>";
    $("semenPhonResult").hidden = false;
    $("semenPhonAgain").hidden = false;
    if (!ISOLATE) {
      state.phon = { ok: phon.ok, total: phon.total, level: phon.level };
      savePhon();
    }
    renderDiary();
  }

  function phonStop() {
    phon.running = false;
    phon.locked = false;
    if (phon.iv) window.clearTimeout(phon.iv);
    phon.iv = null;
    try { window.speechSynthesis.cancel(); } catch (e) {}
  }

  function phonResume() {
    if (!phon.level) phon.level = 1;
    phonNote();
    phonRenderPick();
    phonFillVoices();
    if (phon.running && !phon.wordShown && phon.word) phonSpeak((phon.item && phon.item.speak) || phon.word);
  }

  function phonNote() {
    var el = $("semenPhonNote");
    if (!el) return;
    el.textContent = phon.level === 1
      ? "Шаг 1 — нажми буквы, которые будем искать (можно несколько). Шаг 2 — жми «Играть». Услышишь слово — выбирай фишку со звуком, который слышишь. Нет такого звука — жми «Нет в слове»."
      : phon.level === 2
      ? "Уровень 2: «Сочетания с Ь и без». Звучит слог — жми карточку, которую слышишь."
      : "Уровень 3: «Есть Ь в слове или нет». Слушай слово и жми «Есть Ь» или «Нет Ь».";
  }

  function phonLevelSwitch(n) {
    n = +n;
    if (!(n >= 1 && n <= 3) || n === phon.level && !phon.running) return;
    phonStop();
    phon.level = n;
    var tabs = root.querySelectorAll("[data-phlvl]");
    for (var i = 0; i < tabs.length; i++)
      tabs[i].classList.toggle("is-on", +tabs[i].getAttribute("data-phlvl") === n);
    $("semenPhonGame").hidden = true;
    $("semenPhonResult").hidden = true;
    $("semenPhonIntro").hidden = false;
    phonNote();
    phonRenderPick();
    phonFillVoices();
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
  function scrollToTasks() {
    if (!root || root.hidden) return;
    var hdr = document.getElementById("header");
    var hh = hdr ? hdr.getBoundingClientRect().height : 0;
    var top = root.getBoundingClientRect().top + (window.pageYOffset || document.documentElement.scrollTop || 0);
    var y = Math.max(0, top - hh - 8);
    try { window.scrollTo({ top: y, behavior: "smooth" }); } catch (e) { window.scrollTo(0, y); }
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
        if (stab.getAttribute("data-stab") !== "hearing") {
          aStop();
          phonStop();
          if (semenMemCtl) semenMemCtl.pause();
        }
        view.open = true;
        view.stab = stab.getAttribute("data-stab");
        saveView();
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
      var pb = el.closest ? el.closest("[data-phbtn]") : null;
      if (pb) { phonAnswer(+pb.getAttribute("data-phbtn")); return; }
      var pl = el.closest ? el.closest("[data-phlvl]") : null;
      if (pl) { phonLevelSwitch(pl.getAttribute("data-phlvl")); return; }
      var pt = el.closest ? el.closest("[data-phletter]") : null;
      if (pt) { phonToggleLetter(pt.getAttribute("data-phletter")); return; }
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
          saveTrack(); renderQuiz(); updateQcnt();
          return;
        }
        if (wEl) {
          wEl.classList.add("is-wrong");
          window.setTimeout(function () { wEl.classList.remove("is-wrong"); }, 600);
        }
        saveTrack();
        updateQcnt();
        return;
      }
      if (el.closest && (el.closest("[data-quizreset]") || el.closest("[data-oreset]") || el.closest("[data-yreset]"))) {
        if (el.closest("[data-quizreset]")) {
          for (var qi2 = 0; qi2 < QUIZ.length; qi2++) delete state.track["q" + qi2];
          renderQuiz();
          updateQcnt();
        }
        if (el.closest("[data-oreset]")) for (var oi = 0; oi < FILL_OE.length; oi++) delete state.track["f" + oi];
        if (el.closest("[data-yreset]")) for (var yj = 0; yj < FILL_Y.length; yj++) delete state.track["f" + (FILL_OE.length + yj)];
        if (el.closest("[data-oreset]") || el.closest("[data-yreset]")) {
          renderFill();
          updateFc();
        }
        saveTrack();
        return;
      }
      var f = el.closest ? el.closest("[data-f]") : null;
      if (f) {
        var fi = +f.getAttribute("data-f"), ans = fillItem(fi)[1];
        if (f.getAttribute("data-bv") === (ans === "-" ? "—" : ans)) {
          state.track["f" + fi] = "right";
          saveTrack();
          renderFill();
          updateFc();
        } else {
          var fw = root.querySelector('[data-fw="' + fi + '"]');
          if (fw) { fw.classList.add("is-wrong"); window.setTimeout(function () { fw.classList.remove("is-wrong"); }, 600); }
        }
        return;
      }
      var lp = el.closest ? el.closest("[data-lp]") : null;
      if (lp) {
        var li = +lp.getAttribute("data-lp");
        if (state.track["lphr" + li] === "d") delete state.track["lphr" + li];
        else state.track["lphr" + li] = "d";
        lp.classList.toggle("is-done", state.track["lphr" + li] === "d");
        var alld = true;
        for (var lj = 0; lj < LPHR.length; lj++) if (state.track["lphr" + lj] !== "d") alld = false;
        if (alld) {
          state.track.lphr = "ok";
          var lo = root.querySelector('[data-track="lphr"][data-v="ok"]');
          if (lo) lo.classList.add("is-on");
        }
        saveTrack();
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
        if (z !== "phon") phonStop();
        if (z === "phon") phonResume();
        view.open = true;
        view.zone = z;
        saveView();
        return;
      }
    });

    $("semenAttnStart").addEventListener("click", aStart);
    $("semenAttnNext").addEventListener("click", aNext);
    $("semenAttnReplay").addEventListener("click", aReplay);
    $("semenAttnStop").addEventListener("click", aStop);
    $("semenAttnAgain").addEventListener("click", aStart);

    $("semenPhonStart").addEventListener("click", phonStart);
    $("semenPhonAgain").addEventListener("click", phonStart);
    $("semenPhonListen").addEventListener("click", phonReplay);
    var pvs = $("semenPhonVoice");
    if (pvs) pvs.addEventListener("change", function () { phon.voiceName = pvs.value; phon.userChosen = true; });
    if ("speechSynthesis" in window) {
      try {
        window.speechSynthesis.onvoiceschanged = function () {
          if (!$("semenPhonZone").hidden) phonFillVoices();
        };
      } catch (e) {}
    }

    document.addEventListener("visibilitychange", function () {
      if (!document.hidden || !active) return;
      aStop();
      phonStop();
      if (semenMemCtl) semenMemCtl.pause();
    });

    diaryBtn.addEventListener("click", function (e) {
      var el = e.target;
      if (el.closest && el.closest("[data-sopen]")) {
        if (hwSemenStamp()) { renderDiary(); return; }
        $("hwDiary").hidden = true;
        root.hidden = false;
        setDiaryTag(true);
        view.open = true;
        if (!view.stab) view.stab = "exhale";
        saveView();
        setHeadHidden(true);
        setDiaryBtnShown(true);
        var sopenBtn = root.querySelector('[data-stab="' + view.stab + '"]');
        if (sopenBtn && view.stab !== "exhale") sopenBtn.click();
        window.setTimeout(scrollToTasks, 30);
        return;
      }
      var srow = el.closest ? el.closest("[data-srow]") : null;
      if (srow && hwSemenStamp()) return;
      if (srow) {
        $("hwDiary").hidden = true;
        root.hidden = false;
        setDiaryTag(true);
        view.open = true;
        view.stab = srow.getAttribute("data-srow") || "exhale";
        saveView();
        setHeadHidden(true);
        setDiaryBtnShown(true);
        var stabBtn = root.querySelector('[data-stab="' + srow.getAttribute("data-srow") + '"]');
        if (stabBtn) stabBtn.click();
        window.setTimeout(scrollToTasks, 30);
        return;
      }
      if (el.closest && el.closest("[data-sreport]")) openReport();
    });
    var backBtn = $("hwBackToDiary");
    if (backBtn) {
      backBtn.addEventListener("click", function () {
        if (!active || !root || root.hidden) return;
        aStop();
        phonStop();
        if (semenMemCtl) semenMemCtl.pause();
        view.open = false;
        view.zone = "";
        saveView();
        root.hidden = true;
        $("hwDiary").hidden = false;
        setDiaryTag(false);
        setHeadHidden(false);
        try { window.scrollTo({ top: 0, behavior: "smooth" }); } catch (e2) { window.scrollTo(0, 0); }
      });
    }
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

  var AVATAR = '<svg viewBox="0 0 96 96" aria-hidden="true"><defs>' +
    '<linearGradient id="hwSatSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e4edff"/><stop offset="1" stop-color="#a9c0ea"/></linearGradient>' +
    '<radialGradient id="hwSatBall" cx="0.36" cy="0.3" r="1"><stop offset="0" stop-color="#ffedbb"/><stop offset="0.45" stop-color="#f7a51f"/><stop offset="0.85" stop-color="#e0660d"/><stop offset="1" stop-color="#a83e07"/></radialGradient>' +
    '<linearGradient id="hwSatRing" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#b9772f"/><stop offset="0.3" stop-color="#fbd38d"/><stop offset="0.55" stop-color="#c07a2c"/><stop offset="1" stop-color="#8f5620"/></linearGradient>' +
    '<clipPath id="hwSatClip"><circle cx="48" cy="47" r="19"/></clipPath></defs>' +
    '<rect width="96" height="96" rx="19" fill="url(#hwSatSky)"/>' +
    '<circle cx="14" cy="15" r="1.7" fill="#fff"/><circle cx="30" cy="9" r="1.2" fill="#8aa3cf"/>' +
    '<circle cx="83" cy="12" r="1.5" fill="#fff"/><circle cx="12" cy="42" r="1.3" fill="#8aa3cf"/>' +
    '<circle cx="88" cy="38" r="1.2" fill="#fff"/><circle cx="16" cy="78" r="1.5" fill="#fff"/>' +
    '<circle cx="78" cy="82" r="1.3" fill="#8aa3cf"/><circle cx="58" cy="12" r="1.1" fill="#f5b942"/>' +
    '<path d="M25 62l1.1 2.8 2.8 1.1-2.8 1.1-1.1 2.8-1.1-2.8-2.8-1.1 2.8-1.1z" fill="#f5b942"/>' +
    '<circle cx="75" cy="24" r="4.6" fill="#f2f5fa" stroke="#c6d2e6" stroke-width="1"/>' +
    '<circle cx="76.6" cy="25.4" r="3.2" fill="#c9d5e8" opacity="0.55"/>' +
    '<g transform="rotate(-17 48 47)"><ellipse cx="48" cy="47" rx="33" ry="10" fill="none" stroke="url(#hwSatRing)" stroke-width="5.5"/></g>' +
    '<circle cx="48" cy="47" r="19" fill="url(#hwSatBall)"/>' +
    '<g clip-path="url(#hwSatClip)">' +
    '<path d="M27 39q21-5 42 0v3.6q-21-5-42 0z" fill="#c6560b" opacity="0.35"/>' +
    '<path d="M27 51q21-4 42 0v4.4q-21-4-42 0z" fill="#8f3d07" opacity="0.3"/></g>' +
    '<ellipse cx="41" cy="39" rx="6.5" ry="4.6" fill="#fff6dd" opacity="0.6" transform="rotate(-22 41 39)"/>' +
    '<g transform="rotate(-17 48 47)"><path d="M15 47A33 10 0 0 0 81 47" fill="none" stroke="url(#hwSatRing)" stroke-width="5.5"/></g></svg>';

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
    var sd = $("rowStudyDays");
    if (!sd) {
      sd = document.createElement("p");
      sd.id = "rowStudyDays";
      sd.className = "pupil-info__row";
      sd.innerHTML = "<span>Дни занятий:</span> <b>" + esc(window.SEMEN_HW.studyDays) + "</b>";
    }
    if (rs && rs.parentNode) rs.parentNode.insertBefore(sd, rs.nextSibling);
    sd.hidden = false;
    updateDoneButtons();
    updateHeadProgress();
    renderDiary();
    $("hwDiary").hidden = false;
    setHeadHidden(false);
    setDiaryBtnShown(false);
    active = true;
    loadView();
    if (view.open && window.__hwRestoreView !== false && root) {
      $("hwDiary").hidden = true;
      root.hidden = false;
      setDiaryTag(true);
      setHeadHidden(true);
      setDiaryBtnShown(true);
      window.setTimeout(scrollToTasks, 30);
    }
  }

  function deactivate() {
    if (!active) return;
    aStop();
    phonStop();
    if (semenMemCtl) semenMemCtl.pause();
    setHeadHidden(false);
    setDiaryBtnShown(false);
    var hw1 = $("hwPanel1");
    if (hw1 && panel1OrigParent) {
      panel1OrigParent.appendChild(hw1);
      hw1.hidden = true;
      var d1 = $("hwDone1");
      if (d1) d1.hidden = false;
    }
    if (root) root.hidden = true;
    setDiaryTag(false);
    var rs = $("rowSchedule");
    if (rs) {
      var sp = rs.querySelector("span");
      if (sp) sp.textContent = "Расписание занятий:";
    }
    var sd = $("rowStudyDays");
    if (sd && sd.parentNode) sd.parentNode.removeChild(sd);
    var list = $("hwDiaryList");
    if (list && diaryBtn && diaryBtn.parentNode === list) list.removeChild(diaryBtn);
    active = false;
  }

  function isSemenLogin() {
    // В режиме логопеда (?pupil=…&mode=teacher) homework.js не пишет florko_pupil_code,
    // поэтому проверяем и код из URL, иначе индивидуальный дневник Семёна не активируется.
    var cand = [];
    try { cand.push(urlParam("pupil")); } catch (e) {}
    try { cand.push(LS.getItem("florko_pupil_code") || ""); } catch (e) {}
    for (var c = 0; c < cand.length; c++) {
      var nk = norm(cand[c]);
      for (var i = 0; i < LOGIN_CODES.length; i++) {
        if (nk === LOGIN_CODES[i]) return true;
      }
    }
    return false;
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
