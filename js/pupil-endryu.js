/* Кабинет Эндрю Сабера (код входа ЭНДРЮ САБЕР). Самостоятельный модуль:
   переиспользует готовые панели Амира #hwPanel1 (выдох) и #hwPanel3 (слух). */
(function () {
  "use strict";
  var HW_ID = "2026-12-05";

  window.ENDRYU_HW = {
    name: "Эндрю Сабер",
    goal: "Задержка речевого развития (ЗРР) сенсомоторного типа.",
    birth: "2 года 10 месяцев",
    mom: "Александра",
    schedule: "он-лайн",
    hwId: HW_ID,
    hwDate: HW_ID,
    avatarIcon: "star",
    hwGiven: true
  };

  var CODE = "ЭНДРЮ САБЕР";
  var LOGIN_CODES = ["ЭНДРЮСАБЕР", "ЭНДРЮ"];
  var BLOCKS = [
    { id: "breath", tab: "1. Выдох", short: "Речевой выдох" },
    { id: "hear", tab: "2. Слух", short: "Слух" },
    { id: "verb", tab: "3. Глагольный тренинг", short: "Глагольный тренинг" },
    { id: "cog", tab: "4. Когнитивка", short: "Когнитивка" },
    { id: "art", tab: "5. Артикуляция", short: "Артикуляция" },
    { id: "mom", tab: "6. Информация для мамы", short: "Информация для мамы" }
  ];
  var NOTES = {
    verb: "Задание подготовит логопед и пришлёт после занятия.",
    cog: "Задание подготовит логопед и пришлёт после занятия.",
    art: "Задание подготовит логопед и пришлёт после занятия."
  };
  var AVATAR = '<svg viewBox="0 0 96 96" aria-hidden="true">' +
    '<circle cx="48" cy="48" r="45" fill="#f7f4e7"/>' +
    '<rect x="37" y="14" width="14" height="13" fill="#58643f"/>' +
    '<rect x="33" y="8" width="22" height="7" rx="3.5" fill="#79805f"/>' +
    '<path d="M22 34c0-4 3-7 7-7h26c5 0 9 4 9 9v17H22z" fill="#79805f" stroke="#58643f" stroke-width="2" stroke-linejoin="round"/>' +
    '<rect x="64" y="24" width="20" height="28" rx="4" fill="#58643f"/>' +
    '<rect x="68" y="29" width="12" height="10" rx="2" fill="#6fb6dd" stroke="#3f7ea6" stroke-width="1.5"/>' +
    '<rect x="14" y="49" width="70" height="9" rx="4" fill="#58643f"/>' +
    '<circle cx="26" cy="66" r="9" fill="#f4d35e" stroke="#58643f" stroke-width="2.5"/><circle cx="26" cy="66" r="3" fill="#58643f"/>' +
    '<circle cx="46" cy="66" r="9" fill="#f4d35e" stroke="#58643f" stroke-width="2.5"/><circle cx="46" cy="66" r="3" fill="#58643f"/>' +
    '<circle cx="69" cy="66" r="7" fill="#f4d35e" stroke="#58643f" stroke-width="2.5"/><circle cx="69" cy="66" r="2.5" fill="#58643f"/>' +
    '<circle cx="21" cy="41" r="5" fill="#fdfbf3" stroke="#58643f" stroke-width="2"/><circle cx="21" cy="41" r="1.8" fill="#58643f"/>' +
    '<circle cx="56" cy="9" r="3.2" fill="#dfe7d2"/><circle cx="63" cy="4" r="2.4" fill="#e8eee0"/>' +
    '</svg>';

  function $(id) { return document.getElementById(id); }
  function norm(s) {
    return String(s || "").toUpperCase().trim().replace(/\s+/g, "").replace(/Ё/g, "Е");
  }
  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function pic(name) {
    var p = {
      arrow: '<path d="M4.5 12h13.5M13 6.5 18.8 12 13 17.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>',
      sheet: '<path d="M6.5 3.5h8l4 4v13h-12z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M14.5 3.5v4h4M9 12h6M9 16h6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
      pencil: '<path d="M4.4 19.6l1.3-4.2L16.5 4.6l3 3L8.6 18.4z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M14.4 6.6l3 3" fill="none" stroke="currentColor" stroke-width="2"/>'
    };
    return '<svg class="edx-ico" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">' + (p[name] || "") + "</svg>";
  }

  var LS = window.localStorage;
  function urlParam(name) {
    try { return new URLSearchParams(window.location.search).get(name) || ""; } catch (e) { return ""; }
  }
  var TEST = urlParam("mode") === "teacher" ||
    norm(urlParam("pupil")) === "ELENA2026" ||
    norm(LS.getItem("florko_pupil_code") || "") === "ELENA2026";

  var LSK_DONE = (TEST ? "florko_test_endryu_done_v1_" : "florko_endryu_done_v1_");
  var LSK_VIEW = "florko_endryu_view_v1";

  var active = false, built = false, root = null, diaryBtn = null;
  var panel1OrigParent = null, panel3OrigParent = null, savedLabels = {};
  var state = { done: [false, false, false, false, false, false] };
  var view = { open: false, stab: "breath" };

  function ensureCss() {
    if ($("edxStyle")) return;
    var FL = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%236fa8dc' stroke-width='1.5' stroke-linecap='round'%3E%3Cpath d='M12 2.5v19M3.75 7.25l16.5 9.5M20.25 7.25l-16.5 9.5'/%3E%3Cpath d='M12 7.4 9.6 5m2.4 2.4L14.4 5M12 16.6 9.6 19m2.4-2.4L14.4 19'/%3E%3Cpath d='m7 9.3-2.8-1.4M7 9.3 5.6 12.1m10 2.6 2.8 1.4m-2.8-1.4 1.4-2.8'/%3E%3Cpath d='M7 14.7l-2.8 1.4M7 14.7 5.6 11.9m10-2.6-2.8-1.4m2.8 1.4 1.4 2.8'/%3E%3C/svg%3E\")";
    var s = document.createElement("style");
    s.id = "edxStyle";
    s.textContent =
      "#endryuRoot{margin:8px 0 18px;padding:10px 12px 6px;border-radius:24px;background:" +
      "radial-gradient(ellipse 24% 30% at 5% 10%,rgba(111,182,221,.15),transparent 70%)," +
      "radial-gradient(ellipse 20% 26% at 93% 5%,rgba(244,187,66,.17),transparent 70%)," +
      "radial-gradient(ellipse 26% 32% at 86% 90%,rgba(141,214,121,.13),transparent 72%)," +
      "radial-gradient(ellipse 18% 24% at 10% 94%,rgba(240,144,106,.13),transparent 70%)," +
      "radial-gradient(14px at 22% 28%,rgba(111,182,221,.30) 35%,transparent 65%)," +
      "radial-gradient(9px at 76% 18%,rgba(244,187,66,.35) 35%,transparent 65%)," +
      "radial-gradient(11px at 66% 82%,rgba(141,214,121,.30) 35%,transparent 65%)," +
      "radial-gradient(7px at 34% 68%,rgba(240,144,106,.35) 35%,transparent 65%)," +
      "radial-gradient(6px at 52% 12%,rgba(201,160,220,.35) 35%,transparent 65%)," +
      "radial-gradient(8px at 90% 52%,rgba(127,201,180,.30) 35%,transparent 65%)}" +
      "#endryuRoot .hw-tabs{display:flex;flex-wrap:nowrap;gap:8px;margin:2px 0 16px}" +
      "#endryuRoot .hw-tab{font-weight:600}" +
      "#endryuRoot .edx-card{background:radial-gradient(circle at 94% 2%,rgba(244,187,66,.16),transparent 46%),radial-gradient(circle at 4% 98%,rgba(141,214,121,.13),transparent 42%),radial-gradient(9px at 14% 20%,rgba(111,182,221,.32) 35%,transparent 65%),radial-gradient(7px at 86% 76%,rgba(201,160,220,.32) 35%,transparent 65%),radial-gradient(5px at 68% 10%,rgba(240,144,106,.34) 35%,transparent 65%),#fffdf8;border:1.5px solid rgba(158,148,112,.45);border-radius:18px;padding:14px 18px;box-shadow:0 0 0 4px rgba(232,220,192,.30),0 6px 18px rgba(90,60,10,.08)}" +
      "#endryuRoot .attn-stage{background:radial-gradient(circle at 90% 6%,rgba(111,168,220,.12),transparent 45%),#fbfdff;border:1px solid rgba(111,168,220,.5);border-radius:16px;box-shadow:0 12px 28px rgba(35,70,120,.14)}" +
      "#endryuRoot .star-game::before,#endryuRoot .attn-stage::before{content:\"\";position:absolute;inset:-9px;border:1.5px dashed rgba(111,168,220,.55);border-radius:24px;pointer-events:none;background:" +
      FL + " 7px 7px/24px 24px no-repeat," +
      FL + " right 7px top 7px/24px 24px no-repeat," +
      FL + " left 7px bottom 7px/24px 24px no-repeat," +
      FL + " right 7px bottom 7px/24px 24px no-repeat}" +
      "#endryuRoot .star-game.is-fs::before{display:none}" +
      "#endryuRoot .edx-note{color:#7a6541;margin:8px 0 0}" +
      "#endryuRoot .hw-block__head{display:flex;justify-content:space-between;align-items:center;gap:10px}" +
      "#edxDiary .edx-row{display:flex;flex-wrap:wrap;gap:10px;margin:0 0 12px}" +
      "#edxDiary .edx-btn{padding:11px 18px;border-radius:999px;border:1px solid rgba(88,100,63,.55);background:radial-gradient(circle at 82% 18%,rgba(255,255,255,.20),transparent 45%),radial-gradient(circle at 12% 88%,rgba(20,28,12,.22),transparent 50%),linear-gradient(180deg,#79805f,#58643f);color:#fdfbf3;font:inherit;font-weight:700;cursor:pointer;text-decoration:none;display:inline-flex;align-items:center;gap:8px;box-shadow:0 0 0 4px rgba(121,128,95,.14),0 6px 16px rgba(76,84,60,.28)}" +
      "#edxDiary .edx-btn--ghost{background:radial-gradient(circle at 85% 15%,rgba(244,187,66,.12),transparent 50%),#fffdf8;color:#6b4f1d;border:1px solid rgba(158,148,112,.5);box-shadow:0 0 0 4px rgba(232,220,192,.25)}" +
      "#edxDiary .edx-ico{width:18px;height:18px;flex-shrink:0;vertical-align:-3px}" +
      "#edxDiary .hw-diary__entry{background-image:radial-gradient(circle at 10% 6%,rgba(111,182,221,.16),transparent 40%),radial-gradient(circle at 94% 8%,rgba(244,187,66,.18),transparent 36%),radial-gradient(circle at 84% 96%,rgba(141,214,121,.14),transparent 42%),radial-gradient(8px at 70% 22%,rgba(201,160,220,.30) 35%,transparent 65%),radial-gradient(6px at 26% 84%,rgba(240,144,106,.32) 35%,transparent 65%),repeating-linear-gradient(180deg,transparent,transparent 27px,#eceadb 27px,#eceadb 28px);border-color:rgba(158,148,112,.5);box-shadow:0 0 0 4px rgba(232,220,192,.28),0 8px 22px rgba(90,60,10,.10)}" +
      "#edxDiary .hw-diary__title{background:#eef1e5;border-radius:999px;padding:4px 14px;font-weight:800;color:#58643f}" +
      "#edxDiary .edx-testflag{font-size:.78rem;color:#8a6d3b}" +
      "#edxDiary .hw-diary__bar{height:10px;max-width:260px}" +
      "#edxDiary .hw-diary__mrow{height:38px;font-size:15px;font-weight:600}" +
      "#edxDiary .hw-diary__mrow:hover{background:rgba(121,128,95,.12)}" +
      "#edxDiary .hw-diary__mlesson::before{content:\"\";display:inline-block;width:10px;height:10px;border-radius:50%;margin-right:9px;background:#d8cfb8;vertical-align:baseline}" +
      "#edxDiary .hw-diary__markcol .hw-diary__mrow:nth-child(3n+1) .hw-diary__mlesson::before{background:#6fb6dd}" +
      "#edxDiary .hw-diary__markcol .hw-diary__mrow:nth-child(3n+2) .hw-diary__mlesson::before{background:#f4bb42}" +
      "#edxDiary .hw-diary__markcol .hw-diary__mrow:nth-child(3n+3) .hw-diary__mlesson::before{background:#8dd679}" +
      "#edxDiary .hw-diary__mrow.is-done{background:linear-gradient(90deg,rgba(141,214,121,.28),rgba(141,214,121,.05) 80%)}" +
      "#edxDiary .hw-diary__mrow.is-done .hw-diary__mgrade{font-size:16px}" +
      ".edx-modal{position:fixed;inset:0;background:rgba(30,20,5,.5);display:flex;align-items:center;justify-content:center;z-index:90;padding:14px}" +
      ".edx-modal__box{background:#fff;border-radius:18px;padding:18px;max-width:520px;width:100%}" +
      ".edx-modal textarea{width:100%;border-radius:12px;border:1.5px solid #e3d5b4;padding:10px;font:inherit;box-sizing:border-box}";
    document.head.appendChild(s);
  }

  function setHeadHidden(h) {
    var ph = document.querySelector(".pupil-head");
    if (ph) ph.hidden = !!h;
  }
  function setDiaryBtnShown(shown) {
    var bd = $("hwBackToDiary");
    if (bd) { bd.hidden = !shown; bd.style.display = shown ? "" : "none"; }
  }
  function setNavHidden(panel, hide) {
    var nav = panel ? panel.querySelector(".hw-panel__nav") : null;
    if (nav) nav.style.display = hide ? "none" : "";
  }

  function saveView() { try { LS.setItem(LSK_VIEW, JSON.stringify(view)); } catch (e) {} }
  function loadView() {
    try {
      var v = JSON.parse(LS.getItem(LSK_VIEW) || "null");
      if (v && typeof v === "object") view = { open: !!v.open, stab: v.stab || "breath" };
    } catch (e) {}
  }
  function loadState() {
    try {
      var d = JSON.parse(LS.getItem(LSK_DONE + HW_ID) || "null");
      if (Array.isArray(d) && d.length === 6) state.done = d.map(Boolean);
    } catch (e) {}
  }
  function saveDone() { try { LS.setItem(LSK_DONE + HW_ID, JSON.stringify(state.done)); } catch (e) {} sendCloud(); }

  function doneCount() {
    var n = 0;
    for (var i = 0; i < 6; i++) if (state.done[i]) n++;
    return n;
  }
  function updateDoneButtons() {
    var btns = root.querySelectorAll("[data-edone]");
    for (var i = 0; i < btns.length; i++) {
      var idx = +btns[i].getAttribute("data-edone");
      var d = state.done[idx];
      var read = idx === 5;
      btns[i].textContent = d ? (read ? "Прочитано ✓" : "Выполнено ✓") : (read ? "Отметить прочитанным" : "Отметить выполненным");
      btns[i].setAttribute("aria-pressed", d ? "true" : "false");
      btns[i].classList.toggle("is-done", !!d);
    }
    var tabs = root.querySelectorAll("[data-stab]");
    for (var t = 0; t < tabs.length; t++) {
      var bi = -1;
      for (var b = 0; b < BLOCKS.length; b++) if (BLOCKS[b].id === tabs[t].getAttribute("data-stab")) bi = b;
      if (bi >= 0) tabs[t].classList.toggle("is-done", !!state.done[bi]);
    }
  }
  function updateHeadProgress() {
    var n = doneCount();
    var lbl = $("progressLabel"), fill = $("progressFill");
    if (lbl) lbl.textContent = "Выполнено: " + n + " из 6 блоков";
    if (fill) fill.style.width = (n / 6 * 100) + "%";
  }

  function sendCloud() {
    if (TEST) return;
    try {
      if (!window.SITE_ANALYTICS || typeof window.SITE_ANALYTICS.trackProgress !== "function") return;
      var names = [], okArr = [], tryArr = [], n = 0, i;
      for (i = 0; i < 6; i++) {
        if (state.done[i]) { n++; names.push(BLOCKS[i].short); okArr.push(BLOCKS[i].short); }
        else tryArr.push(BLOCKS[i].short);
      }
      window.SITE_ANALYTICS.trackProgress({
        code: CODE,
        student: window.ENDRYU_HW.name,
        hwDate: HW_ID,
        assignmentId: HW_ID,
        done: n,
        total: 6,
        count: n + " / 6",
        percent: Math.round((n / 6) * 100) + "%",
        blocks: names.join(", "),
        details: "ok:" + okArr.join(",") + ";try:" + tryArr.join(",")
      });
    } catch (e) {}
  }

  function build() {
    if (built) return;
    var p = $("hwContent").parentNode;
    loadView();
    var curStab = "breath";
    for (var cs = 0; cs < BLOCKS.length; cs++) if (BLOCKS[cs].id === view.stab) curStab = view.stab;
    root = document.createElement("div");
    root.id = "endryuRoot";
    root.hidden = true;

    var html = '<nav class="hw-tabs" role="tablist" aria-label="Блоки домашнего задания">';
    for (var i = 0; i < BLOCKS.length; i++) {
      html += '<button type="button" class="hw-tab' + (BLOCKS[i].id === curStab ? " is-active" : "") + '" data-stab="' + BLOCKS[i].id + '" role="tab" aria-selected="' + (BLOCKS[i].id === curStab) + '">' + BLOCKS[i].tab + "</button>";
    }
    html += "</nav>";
    html += '<section class="edx-panel" data-spanel="breath"' + (curStab === "breath" ? "" : " hidden") +
      '><div class="edx-card"><div class="hw-block__head"><h3>Речевой выдох</h3><button type="button" class="hw-done" data-edone="0" aria-pressed="false">Отметить выполненным</button></div></div><div id="endryuP1Host"></div></section>';
    html += '<section class="edx-panel" data-spanel="hear"' + (curStab === "hear" ? "" : " hidden") +
      '><div class="edx-card"><div class="hw-block__head"><h3>Слух: неречевой слух и слухоречевая память</h3><button type="button" class="hw-done" data-edone="1" aria-pressed="false">Отметить выполненным</button></div></div><div id="endryuHearHost"></div></section>';
    for (var j = 2; j < 5; j++) {
      var b = BLOCKS[j];
      html += '<section class="edx-panel" data-spanel="' + b.id + '"' + (curStab === b.id ? "" : " hidden") +
        '><div class="edx-card"><div class="hw-block__head"><h3>' + b.short + '</h3><button type="button" class="hw-done" data-edone="' + j + '" aria-pressed="false">Отметить выполненным</button></div><p class="edx-note">' + NOTES[b.id] + "</p></div></section>";
    }
    html += '<section class="edx-panel" data-spanel="mom"' + (curStab === "mom" ? "" : " hidden") +
      '><div class="edx-card"><div class="hw-block__head"><h3>Информация для мамы</h3><button type="button" class="hw-done" data-edone="5" aria-pressed="false">Отметить прочитанным</button></div><p class="edx-note">Памятку для Александры логопед добавит после занятия: что тренировать дома, как делать упражнения на выдох и слуховые игры.</p></div></section>';

    root.innerHTML = html;
    p.insertBefore(root, $("hwContent").nextSibling);

    diaryBtn = document.createElement("div");
    diaryBtn.id = "edxDiary";
    $("hwDiaryList").appendChild(diaryBtn);

    built = true;
    bind();
    updateDoneButtons();
  }

  function renderDiary() {
    var list = $("hwDiaryList");
    if (!list || !diaryBtn) return;
    list.innerHTML = "";
    list.appendChild(diaryBtn);
    var n = doneCount();
    var pct = Math.round((n / 6) * 100);
    var status = n === 0 ? "Задание выдано" : n === 6 ? "Выполнено учеником" : "Начато";
    var cols = [[], []];
    for (var i = 0; i < BLOCKS.length; i++) {
      cols[i % 2].push('<button type="button" class="hw-diary__mrow' + (state.done[i] ? " is-done" : "") + '" data-erow="' + BLOCKS[i].id +
        '"><span class="hw-diary__mlesson">' + BLOCKS[i].short + '</span><span class="hw-diary__mgrade">' + (state.done[i] ? "✓" : "—") + "</span></button>");
    }
    diaryBtn.innerHTML =
      '<article class="hw-diary__entry is-current"><div class="hw-diary__spread">' +
      '<div class="hw-diary__left">' +
      '<div class="hw-diary__top"><span class="hw-diary__title">Текущее задание</span>' +
      (TEST ? '<span class="edx-testflag">тест логопеда: прогресс не уходит в облако</span>' : "") + "</div>" +
      '<div class="hw-diary__prog"><span class="hw-diary__prog-text">' + status + " · <b>" + n + " из 6</b> · " + pct + "%</span>" +
      '<span class="hw-diary__bar"><i class="hw-diary__bar-fill" style="width:' + pct + '%"></i></span></div>' +
      '<div class="hw-diary__actions"><button type="button" class="hw-diary__open" data-eopen>Открыть задания ' + pic("arrow") + "</button>" +
      '<button type="button" class="hw-diary__open hw-diary__open--report" data-ereport>Отправить отчёт логопеду</button></div>' +
      "</div>" +
      '<div class="hw-diary__marks"><div class="hw-diary__markcol">' + cols[0].join("") + "</div>" +
      '<div class="hw-diary__markcol">' + cols[1].join("") + "</div></div>" +
      "</div></article>";
  }

  function reportText() {
    var n = doneCount();
    var lines = ["Домашнее задание · " + window.ENDRYU_HW.name, "Дата: 05.12.2026", "Блоки выполнены: " + n + " из 6"];
    for (var i = 0; i < BLOCKS.length; i++) lines.push((state.done[i] ? "✓" : "—") + " " + BLOCKS[i].short);
    return lines.join("\n");
  }
  function openReport() {
    var ov = document.createElement("div");
    ov.id = "edxReport";
    ov.className = "edx-modal";
    ov.innerHTML = '<div class="edx-modal__box"><h3 style="margin:0 0 10px">Отчёт логопеду</h3>' +
      '<textarea rows="10" id="edxReportText">' + esc(reportText()) + "</textarea>" +
      '<div class="edx-row" style="margin-top:10px"><a class="edx-btn" id="edxWaLink" target="_blank" rel="noopener" href="#">Отправить в WhatsApp</a>' +
      '<button type="button" class="edx-btn edx-btn--ghost" id="edxReportClose">Закрыть</button></div></div>';
    document.body.appendChild(ov);
    var upd = function () { $("edxWaLink").href = "https://wa.me/?text=" + encodeURIComponent($("edxReportText").value); };
    $("edxReportText").addEventListener("input", upd);
    upd();
    $("edxReportClose").addEventListener("click", function () { ov.remove(); });
    ov.addEventListener("click", function (e) { if (e.target === ov) ov.remove(); });
  }

  function scrollToTasks() {
    if (!root || root.hidden) return;
    var hdr = document.getElementById("header");
    var hh = hdr ? hdr.getBoundingClientRect().height : 0;
    var top = root.getBoundingClientRect().top + (window.pageYOffset || document.documentElement.scrollTop || 0);
    var y = Math.max(0, top - hh - 8);
    try { window.scrollTo({ top: y, behavior: "smooth" }); } catch (e) { window.scrollTo(0, y); }
  }

  function openTasks(stab) {
    $("hwDiary").hidden = true;
    root.hidden = false;
    view.open = true;
    view.stab = stab || view.stab || "breath";
    saveView();
    setHeadHidden(true);
    setDiaryBtnShown(true);
    var stabBtn = root.querySelector('[data-stab="' + view.stab + '"]');
    if (stabBtn) stabBtn.click();
    window.setTimeout(scrollToTasks, 30);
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
        view.open = true;
        view.stab = stab.getAttribute("data-stab");
        saveView();
        return;
      }
      var ed = el.closest ? el.closest("[data-edone]") : null;
      if (ed) {
        var bi = +ed.getAttribute("data-edone");
        state.done[bi] = !state.done[bi];
        saveDone();
        updateDoneButtons();
        updateHeadProgress();
        renderDiary();
      }
    });
    diaryBtn.addEventListener("click", function (e) {
      var el = e.target;
      if (el.closest && el.closest("[data-eopen]")) { openTasks("breath"); return; }
      var erow = el.closest ? el.closest("[data-erow]") : null;
      if (erow) { openTasks(erow.getAttribute("data-erow")); return; }
      if (el.closest && el.closest("[data-ereport]")) openReport();
    });
    var backBtn = $("hwBackToDiary");
    if (backBtn) {
      backBtn.addEventListener("click", function () {
        if (!active || !root || root.hidden) return;
        view.open = false;
        saveView();
        root.hidden = true;
        $("hwDiary").hidden = false;
        setHeadHidden(false);
        try { window.scrollTo({ top: 0, behavior: "smooth" }); } catch (e2) { window.scrollTo(0, 0); }
      });
    }
  }

  function activate() {
    if (active) return;
    ensureCss();
    loadState();
    build();
    var hw1 = $("hwPanel1");
    if (hw1) {
      panel1OrigParent = hw1.parentNode;
      $("endryuP1Host").appendChild(hw1);
      hw1.hidden = false;
      setNavHidden(hw1, true);
      var d1 = $("hwDone1");
      if (d1) d1.hidden = true;
    }
    var hw3 = $("hwPanel3");
    if (hw3) {
      panel3OrigParent = hw3.parentNode;
      $("endryuHearHost").appendChild(hw3);
      hw3.hidden = false;
      setNavHidden(hw3, true);
      var d3 = $("hwDone3");
      if (d3) d3.hidden = true;
      var psub = hw3.querySelector('.hw-subtab[data-zone="phon"]');
      if (psub) psub.style.display = "none";
      var pz = $("phonZone");
      if (pz) pz.hidden = true;
      var attn = hw3.querySelector('.hw-subtab[data-zone="attn"]');
      if (attn) { savedLabels.attn = attn.textContent; attn.textContent = "Неречевой слух"; }
    }
    $("hwNav").hidden = true;
    $("hwContent").hidden = true;
    var empty = $("hwEmpty");
    if (empty) empty.hidden = true;
    root.hidden = true;
    var av = $("pupilAvatar");
    if (av) av.innerHTML = AVATAR;
    var rb = $("rowBirth");
    if (rb) {
      var spb = rb.querySelector("span");
      if (spb) { savedLabels.birth = spb.textContent; spb.textContent = "Возраст:"; }
    }
    var rs = $("rowSchedule");
    if (rs) {
      var sps = rs.querySelector("span");
      if (sps) { savedLabels.schedule = sps.textContent; sps.textContent = "Занятия:"; }
    }
    updateDoneButtons();
    updateHeadProgress();
    var hp = document.querySelector(".pupil-head__progress");
    if (hp) { savedLabels.hpHidden = hp.hidden; hp.hidden = false; }
    renderDiary();
    $("hwDiary").hidden = false;
    setHeadHidden(false);
    setDiaryBtnShown(false);
    active = true;
    if (view.open && root) {
      $("hwDiary").hidden = true;
      root.hidden = false;
      setHeadHidden(true);
      setDiaryBtnShown(true);
      window.setTimeout(scrollToTasks, 30);
    }
  }

  function deactivate() {
    if (!active) return;
    setHeadHidden(false);
    setDiaryBtnShown(false);
    var hw1 = $("hwPanel1");
    if (hw1 && panel1OrigParent) {
      panel1OrigParent.appendChild(hw1);
      hw1.hidden = true;
      setNavHidden(hw1, false);
      var d1 = $("hwDone1");
      if (d1) d1.hidden = false;
    }
    var hw3 = $("hwPanel3");
    if (hw3 && panel3OrigParent) {
      panel3OrigParent.appendChild(hw3);
      hw3.hidden = true;
      setNavHidden(hw3, false);
      var d3 = $("hwDone3");
      if (d3) d3.hidden = false;
      var psub = hw3.querySelector('.hw-subtab[data-zone="phon"]');
      if (psub) psub.style.display = "";
      var attn = hw3.querySelector('.hw-subtab[data-zone="attn"]');
      if (attn && savedLabels.attn) attn.textContent = savedLabels.attn;
    }
    if (root) root.hidden = true;
    var hp = document.querySelector(".pupil-head__progress");
    if (hp && savedLabels.hpHidden) hp.hidden = true;
    var rb = $("rowBirth");
    if (rb && savedLabels.birth) {
      var spb = rb.querySelector("span");
      if (spb) spb.textContent = savedLabels.birth;
    }
    var rs = $("rowSchedule");
    if (rs && savedLabels.schedule) {
      var sps = rs.querySelector("span");
      if (sps) sps.textContent = savedLabels.schedule;
    }
    var list = $("hwDiaryList");
    if (list && diaryBtn && diaryBtn.parentNode === list) list.removeChild(diaryBtn);
    active = false;
  }

  function isEndryuLogin() {
    var code = "";
    try { code = LS.getItem("florko_pupil_code") || ""; } catch (e) {}
    var nk = norm(code);
    for (var i = 0; i < LOGIN_CODES.length; i++) {
      if (nk === LOGIN_CODES[i]) return true;
    }
    return false;
  }

  function guard(e) {
    if (!active) return;
    var el = e.target;
    if (el && el.closest && el.closest("[data-goto],[data-tab]")) {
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
        if (isEndryuLogin()) activate(); else deactivate();
      }, 0);
    };
    var mo = new MutationObserver(schedule);
    mo.observe(cabinet, { attributes: true, attributeFilter: ["hidden"] });
    if (gate) mo.observe(gate, { attributes: true, attributeFilter: ["hidden"] });
    schedule();
  }

  watch();
})();
