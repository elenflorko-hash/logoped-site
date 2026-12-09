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
    cog: "Начни с игры «Найди тень»: выбери животное и найди его тень.",
    art: "Задание подготовит логопед и пришлёт после занятия."
  };
  var SHADOW = [
    { id: "a1", name: "пёс", c: "img/shadow/a1_c.png?v=2", s: "img/shadow/a1_s.png?v=2" },
    { id: "a2", name: "кошка", c: "img/shadow/a2_c.png?v=2", s: "img/shadow/a2_s.png?v=2" },
    { id: "a3", name: "поросёнок", c: "img/shadow/a3_c.png?v=2", s: "img/shadow/a3_s.png?v=2" },
    { id: "a4", name: "барашек", c: "img/shadow/a4_c.png?v=2", s: "img/shadow/a4_s.png?v=2" },
    { id: "a5", name: "корова", c: "img/shadow/a5_c.png?v=2", s: "img/shadow/a5_s.png?v=2" },
    { id: "a6", name: "лошадка", c: "img/shadow/a6_c.png?v=2", s: "img/shadow/a6_s.png?v=2" },
    { id: "b1", name: "хамелеон", c: "img/shadow/b1_c.png?v=3", s: "img/shadow/b1_s.png?v=3" },
    { id: "b2", name: "улитка", c: "img/shadow/b2_c.png?v=3", s: "img/shadow/b2_s.png?v=3" },
    { id: "b3", name: "ёжик", c: "img/shadow/b3_c.png?v=3", s: "img/shadow/b3_s.png?v=3" },
    { id: "b4", name: "лягушка", c: "img/shadow/b4_c.png?v=3", s: "img/shadow/b4_s.png?v=3" },
    { id: "b5", name: "щенок", c: "img/shadow/b5_c.png?v=3", s: "img/shadow/b5_s.png?v=3" },
    { id: "b6", name: "котёнок", c: "img/shadow/b6_c.png?v=3", s: "img/shadow/b6_s.png?v=3" }
  ];
  var GAMES = [
    { id: "shadow", name: "Найди тень", sub: "Найди тень животного", ready: true,
      icon: '<circle cx="12" cy="15.5" r="5.2"/><circle cx="5.6" cy="9.5" r="2.3"/><circle cx="10" cy="6.8" r="2.3"/><circle cx="14.6" cy="6.8" r="2.3"/><circle cx="18.6" cy="9.5" r="2.3"/>' },
    { id: "pairs", name: "Парные картинки", sub: "Скоро", ready: false,
      icon: '<rect x="3" y="5" width="8.4" height="12" rx="1.6" fill="none" stroke="currentColor" stroke-width="2"/><rect x="12.6" y="7.5" width="8.4" height="12" rx="1.6" fill="none" stroke="currentColor" stroke-width="2"/>' },
    { id: "odd", name: "Что лишнее?", sub: "Скоро", ready: false,
      icon: '<circle cx="12" cy="12" r="8.6" fill="none" stroke="currentColor" stroke-width="2"/><path d="M9.2 9.3c0-1.7 1.2-2.9 2.8-2.9s2.8 1.1 2.8 2.7c0 1.4-.8 1.9-1.7 2.6-.7.5-.9 1-.9 1.9" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="12" cy="17.4" r="1.15"/>' },
    { id: "diff", name: "Найди отличия", sub: "Скоро", ready: false,
      icon: '<circle cx="10" cy="10" r="5.6" fill="none" stroke="currentColor" stroke-width="2"/><path d="M14.2 14.2 19.5 19.5" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><path d="M8.4 8.4h3.2M8.4 11.6h2" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>' },
    { id: "pattern", name: "Сложи узор", sub: "Скоро", ready: false,
      icon: '<rect x="4" y="4" width="7" height="7" rx="1.4" fill="none" stroke="currentColor" stroke-width="2"/><rect x="13" y="4" width="7" height="7" rx="1.4" fill="none" stroke="currentColor" stroke-width="2"/><rect x="4" y="13" width="7" height="7" rx="1.4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="16.5" cy="16.5" r="3.5" fill="none" stroke="currentColor" stroke-width="2"/>' },
    { id: "maze", name: "Лабиринт", sub: "Скоро", ready: false,
      icon: '<rect x="4" y="4" width="16" height="16" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M8 4v6h6V8m2 6v4h-8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>' }
  ];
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
      "#endryuRoot .star-game::before,#endryuRoot .attn-stage::before{content:\"\";position:absolute;inset:-9px;border:1.5px dashed rgba(111,168,220,.55);border-radius:24px;pointer-events:none}" +
      "#endryuRoot .star-game.is-fs::before{display:none}" +
      "#endryuRoot .edx-note{color:#7a6541;margin:8px 0 0}" +
      "#endryuRoot .edx-cat{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:12px;margin-top:12px}" +
      "#endryuRoot .edx-gamecard{position:relative;background:radial-gradient(circle at 90% 4%,rgba(111,182,221,.16),transparent 46%),#fffdf8;border:1.5px solid rgba(158,148,112,.45);border-radius:16px;padding:14px 10px 12px;text-align:center;box-shadow:0 0 0 3px rgba(232,220,192,.30)}" +
      "#endryuRoot .edx-gamecard svg{width:44px;height:44px;color:#58643f}" +
      "#endryuRoot .edx-gamecard b{display:block;margin:6px 0 2px;color:#4a3b26}" +
      "#endryuRoot .edx-gamecard span{font-size:.8rem;color:#8a7a5c}" +
      "#endryuRoot .edx-gamecard--soon{opacity:.68}" +
      "#endryuRoot .edx-soon{position:absolute;top:8px;right:8px;font-size:.68rem;background:#efe6d2;color:#8a6d3b;padding:3px 9px;border-radius:999px;font-weight:700}" +
      "#endryuRoot .edx-play{margin-top:10px;padding:9px 18px;border-radius:999px;border:none;background:radial-gradient(circle at 82% 18%,rgba(255,255,255,.25),transparent 45%),linear-gradient(180deg,#8dd679,#5faf4e);color:#1e3b16;font-family:inherit;font-weight:800;font-size:.95rem;cursor:pointer;box-shadow:0 0 0 4px rgba(141,214,121,.18),0 6px 14px rgba(60,110,40,.25)}" +
      "#endryuRoot .edx-sg{margin-top:12px;padding:16px 14px;position:relative}" +
      "#endryuRoot .edx-sg__bar{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:10px}" +
      "#endryuRoot .edx-sg__bar b{color:#3f6a86}" +
      "#endryuRoot .edx-sg__q{text-align:center;font-weight:800;color:#4a3b26;font-size:1.05rem;margin:2px 0 12px}" +
      "#endryuRoot .edx-sg__who{display:flex;gap:16px;align-items:center;justify-content:center;flex-wrap:wrap}" +
      "#endryuRoot .edx-sg__color{background:#fff;border:2px solid rgba(111,182,221,.6);border-radius:16px;padding:8px;width:150px}" +
      "#endryuRoot .edx-sg__opts{display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin-top:14px}" +
      "#endryuRoot .edx-sg__opt{background:#fbfdff;border:2px solid rgba(111,168,220,.5);border-radius:16px;padding:8px;cursor:pointer;width:120px;font-family:inherit;transition:transform .15s,border-color .15s,background .15s}" +
      "#endryuRoot .edx-sg__opt img,#endryuRoot .edx-sg__color img{width:100%;height:auto;display:block}" +
      "#endryuRoot .edx-sg__opt:hover{transform:translateY(-3px)}" +
      "#endryuRoot .edx-sg__opt.is-correct{border-color:#5faf4e;background:rgba(141,214,121,.28);transform:scale(1.06)}" +
      "#endryuRoot .edx-sg__opt.is-wrong{opacity:.4;cursor:default;animation:edxShake .4s}" +
      "@keyframes edxShake{0%,100%{transform:translateX(0)}25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}" +
      "#endryuRoot .edx-sg__msg{min-height:26px;text-align:center;font-weight:800;color:#3c6b2e;margin-top:12px}" +
      "#endryuRoot .edx-sg__done{text-align:center}" +
      "#endryuRoot .edx-sg__done svg{width:74px;height:74px;color:#f4bb42}" +
      "#endryuRoot .edx-sg__done p{font-size:1.15rem;font-weight:800;color:#4a3b26;margin:8px 0 14px}" +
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
      ".edx-modal textarea{width:100%;border-radius:12px;border:1.5px solid #e3d5b4;padding:10px;font:inherit;box-sizing:border-box}" +
      "#endryuRoot .edx-hear{margin-top:12px}#endryuRoot .edx-hear__top{display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin-bottom:10px}#endryuRoot .edx-hear__set{padding:9px 12px;border-radius:999px;border:1px solid #d8cfbc;background:#f7f4ea;color:#5b4a30;font:inherit;font-weight:700}#endryuRoot .edx-hm{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:2px 0 10px}#endryuRoot .edx-hm__b{font-family:inherit;font-weight:800;font-size:.92rem;color:#5b6b46;background:#f4f1e6;border:1px solid #d8cfbc;border-radius:999px;padding:8px 14px;cursor:pointer}#endryuRoot .edx-hm__b.is-on{background:#eef3df;border-color:#9aa87a;color:#34461f}#endryuRoot .edx-hear__panel{background:#f8f4ec;border:1.5px solid #e2d9c8;border-radius:20px;padding:10px 14px 12px;display:flex;flex-direction:column;gap:10px;box-shadow:0 0 0 4px rgba(232,220,192,.25),0 4px 12px rgba(90,60,10,.06)}#endryuRoot .edx-hear__bar{display:flex;gap:8px;justify-content:center;align-items:center;flex-wrap:wrap}#endryuRoot .edx-hear__action,#endryuRoot .edx-hear__nav{padding:9px 15px;border-radius:999px;border:1px solid rgba(88,100,63,.42);background:radial-gradient(circle at 82% 18%,rgba(255,255,255,.20),transparent 45%),linear-gradient(180deg,#79805f,#58643f);color:#fdfbf3;font-family:inherit;font-weight:800;cursor:pointer}#endryuRoot .edx-hear__action:disabled,#endryuRoot .edx-hear__nav:disabled{opacity:.45;cursor:not-allowed}#endryuRoot .edx-hear__action--ghost,#endryuRoot .edx-hear__nav--ghost{background:#fffdf8;color:#6b4f1d;border-color:rgba(158,148,112,.48)}#endryuRoot .edx-hear__grid{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;align-items:end}#endryuRoot .edx-hear__card{position:relative;width:112px;min-height:128px;background:#fff;border:2px solid rgba(111,182,221,.55);border-radius:18px;padding:8px;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:5px}#endryuRoot .edx-hear__card img{width:78px;height:78px;object-fit:contain}#endryuRoot .edx-hear__fallback{width:78px;height:78px;color:#7d8966}#endryuRoot .edx-hear__cap{font-size:.78rem;font-weight:800;text-align:center}#endryuRoot .edx-hear__card.is-correct{border-color:#5faf4e;background:rgba(141,214,121,.22)}#endryuRoot .edx-hear__card.is-wiggle{animation:edxWiggle .35s}#endryuRoot .edx-hear__star{position:absolute;top:5px;right:5px;width:20px;height:20px;color:#f4bb42}#endryuRoot .edx-hear__tip{position:absolute;top:-9px;left:50%;transform:translate(-50%,-100%);background:#79805f;color:#fff;border-radius:999px;font-size:.7rem;padding:2px 7px;font-weight:800}#endryuRoot .edx-hear__msg{min-height:24px;text-align:center;font-weight:800;color:#3c6b2e}#endryuRoot .edx-hear__note{font-size:.85rem;color:#7a6541}#endryuRoot .edx-hear__big{width:180px;min-height:210px}#endryuRoot .edx-hear__big img{width:145px;height:145px}#endryuRoot .edx-hear__big .edx-hear__fallback{width:145px;height:145px}#endryuRoot .edx-hear__near{width:155px;min-height:190px}#endryuRoot .edx-hear__near img{width:125px;height:125px}#endryuRoot .edx-hear__far{width:86px;min-height:104px}#endryuRoot .edx-hear__far img{width:58px;height:58px}@keyframes edxWiggle{0%,100%{transform:translateX(0)}25%{transform:translateX(-7px)}75%{transform:translateX(7px)}}";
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
      '><div class="edx-card"><div class="hw-block__head"><h3>Слух: неречевой слух</h3><button type="button" class="hw-done" data-edone="1" aria-pressed="false">Отметить выполненным</button></div></div><div id="endryuHearHost"></div><div id="edxHearGame"></div></section>';
    for (var j = 2; j < 5; j++) {
      var b = BLOCKS[j];
      html += '<section class="edx-panel" data-spanel="' + b.id + '"' + (curStab === b.id ? "" : " hidden") +
        '><div class="edx-card"><div class="hw-block__head"><h3>' + b.short + '</h3><button type="button" class="hw-done" data-edone="' + j + '" aria-pressed="false">Отметить выполненным</button></div><p class="edx-note">' + NOTES[b.id] + "</p>" +
        (b.id === "cog" ? '<div id="endryuCogHost"></div>' : "") + "</div></section>";
    }
    html += '<section class="edx-panel" data-spanel="mom"' + (curStab === "mom" ? "" : " hidden") +
      '><div class="edx-card"><div class="hw-block__head"><h3>Информация для мамы</h3><button type="button" class="hw-done" data-edone="5" aria-pressed="false">Отметить прочитанным</button></div><p class="edx-note">Памятку для Александры логопед добавит после занятия: что тренировать дома, как делать упражнения на выдох и слуховые игры.</p></div></section>';

    root.innerHTML = html;
    p.insertBefore(root, $("hwContent").nextSibling);

    diaryBtn = document.createElement("div");
    diaryBtn.id = "edxDiary";
    $("hwDiaryList").appendChild(diaryBtn);

    built = true;
    renderCog();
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

  var COG = { mode: "menu", order: [], round: 0, opts: [], correct: "", picked: "", wrong: [], timer: 0 };
  function shuffle(a) {
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function cogCatalog() { COG.mode = "catalog"; renderCog(); }
  function cogStart() {
    COG.mode = "game";
    COG.order = shuffle(SHADOW.slice()).slice(0, 6);
    COG.round = 0;
    cogNewRound();
    renderCog();
  }
  function cogNewRound() {
    var pair = COG.order[COG.round];
    var rest = shuffle(SHADOW.filter(function (p) { return p.id !== pair.id; })).slice(0, 2);
    COG.opts = shuffle([pair].concat(rest));
    COG.correct = pair.id;
    COG.picked = "";
    COG.wrong = [];
  }
  function cogPick(oid) {
    if (COG.picked) return;
    if (oid === COG.correct) {
      COG.picked = oid;
      renderCog();
      COG.timer = window.setTimeout(function () {
        COG.round++;
        if (COG.round >= COG.order.length) {
          COG.mode = "done";
          if (!state.done[3]) {
            state.done[3] = true;
            saveDone();
            updateDoneButtons();
            updateHeadProgress();
            renderDiary();
          }
        } else cogNewRound();
        renderCog();
      }, 1500);
    } else if (COG.wrong.indexOf(oid) < 0) {
      COG.wrong.push(oid);
      renderCog();
    }
  }
  function renderCog() {
    var host = $("endryuCogHost");
    if (!host) return;
    if (COG.timer) { window.clearTimeout(COG.timer); COG.timer = 0; }
    var h = "";
    if (COG.mode === "menu") {
      h = '<div style="margin-top:12px"><button type="button" class="edx-play" data-cog="catalog">' +
        '<svg viewBox="0 0 24 24" fill="currentColor" style="width:18px;height:18px" aria-hidden="true"><path d="M8 5.5 18.5 12 8 18.5z"/></svg> Выбрать игру</button></div>';
    } else if (COG.mode === "catalog") {
      var cards = "";
      for (var g = 0; g < GAMES.length; g++) {
        var gm = GAMES[g];
        cards += '<div class="edx-gamecard' + (gm.ready ? "" : " edx-gamecard--soon") + '">' +
          (gm.ready ? "" : '<span class="edx-soon">Скоро</span>') +
          '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">' + gm.icon + "</svg>" +
          "<b>" + esc(gm.name) + "</b>" +
          (gm.ready ? '<button type="button" class="edx-play" data-cog="shadow">Играть</button>' : "<span>" + esc(gm.sub) + "</span>") +
          "</div>";
      }
      h = '<div class="edx-cat">' + cards + "</div>";
    } else if (COG.mode === "game") {
      var pair = COG.order[COG.round];
      var opts = "";
      for (var o = 0; o < COG.opts.length; o++) {
        var op = COG.opts[o];
        var cls = op.id === COG.picked ? " is-correct" : (COG.wrong.indexOf(op.id) >= 0 ? " is-wrong" : "");
        opts += '<button type="button" class="edx-sg__opt' + cls + '" data-cog="opt" data-oid="' + op.id + '"' +
          (COG.picked ? " disabled" : "") + '><img src="' + op.s + '" alt="тень" draggable="false"></button>';
      }
      var msg = COG.picked ? "Это " + pair.name + "! Молодец!" : "";
      h = '<div class="attn-stage" style="position:relative;padding:16px 14px">' +
        '<div class="edx-sg__bar"><b>Найди тень</b><span>Раунд ' + (COG.round + 1) + " из " + COG.order.length + "</span>" +
        '<button type="button" class="edx-play" style="background:#efe6d2;color:#6b4f1d;box-shadow:none" data-cog="catalog">К играм</button></div>' +
        '<p class="edx-sg__q">Где тень этого животного?</p>' +
        '<div class="edx-sg__who"><div class="edx-sg__color"><img src="' + pair.c + '" alt="' + esc(pair.name) + '" draggable="false"></div></div>' +
        '<div class="edx-sg__opts">' + opts + "</div>" +
        '<div class="edx-sg__msg" aria-live="polite">' + msg + "</div></div>";
    } else if (COG.mode === "done") {
      h = '<div class="attn-stage" style="position:relative;padding:20px 14px"><div class="edx-sg__done">' +
        '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m12 3 2.5 5.4 5.9.6-4.4 4 1.2 5.8L12 15.9 6.8 18.8 8 13 3.6 9l5.9-.6z"/></svg>' +
        "<p>Все тени найдены! Умница!</p>" +
        '<div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">' +
        '<button type="button" class="edx-play" data-cog="again">Играть ещё</button>' +
        '<button type="button" class="edx-play" style="background:#efe6d2;color:#6b4f1d;box-shadow:none" data-cog="catalog">К играм</button>' +
        "</div></div></div>";
    }
    host.innerHTML = h;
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
        return;
      }
      var cb = el.closest ? el.closest("[data-cog]") : null;
      if (cb) {
        var act = cb.getAttribute("data-cog");
        if (act === "catalog") cogCatalog();
        else if (act === "shadow" || act === "again") cogStart();
        else if (act === "opt") cogPick(cb.getAttribute("data-oid"));
      }
      var hb = el.closest ? el.closest("[data-hear]") : null;
      if (hb && hb.tagName !== "SELECT") hearEvent(hb);
      if (stab && stab.getAttribute("data-stab") === "hear") renderHear();
    });
    root.addEventListener("change", function (e) {
      var el = e.target, sb = el.closest ? el.closest("[data-hear]") : null;
      if (sb && sb.tagName === "SELECT") hearEvent(sb);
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

  var LSK_HEAR = "florko_endryu_hear_v1";
  var HEAR_SETS = [
    { n: "Бытовые звуки (1–20)", a: 0, b: 20 },
    { n: "Природа (21–50)", a: 20, b: 50 },
    { n: "Город и транспорт (51–72)", a: 50, b: 72 },
    { n: "Люди и животные (73–99)", a: 72, b: 100 }
  ];
  var HEAR = {
    set: 0, count: 2, cards: [], seq: [], picked: [], phase: "idle", msg: "",
    audio: null, timer: 0
  };
  function hearBase() { return window.ATTN_SOUNDS || []; }
  function hearPool() {
    var b = hearBase(); if (!b.length) return [];
    var s = HEAR_SETS[HEAR.set] || HEAR_SETS[0];
    var out = [];
    for (var i = s.a; i < Math.min(s.b, b.length); i++) out.push(b[i]);
    return out.length ? out : b.slice();
  }
  function hearImg(it) { return (window.ATTN_IMG && window.ATTN_IMG[it.f]) || ""; }
  function hearSvg(name) {
    if (name === "star") return '<svg class="edx-hear__star" viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3 2.5 5.4 5.9.6-4.4 4 1.2 5.8L12 15.9 6.8 18.8 8 13 3.6 9l5.9-.6z"/></svg>';
    return '<svg class="edx-hear__fallback" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M11 5 6.5 9H3v6h3.5L11 19z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 6a8 8 0 0 1 0 12"/></svg>';
  }
  function hearCardHTML(it, cls, idx, disabled, tip, star) {
    var img = hearImg(it);
    var picHtml = img ? '<img src="' + esc(img) + '" alt="' + esc(it.t) + '" draggable="false">' : hearSvg("fallback");
    return '<button type="button" class="edx-hear__card ' + (cls || "") + '" data-hear="pick" data-idx="' + idx + '"' + (disabled ? " disabled" : "") + ">" +
      (tip ? '<span class="edx-hear__tip">' + esc(tip) + "</span>" : "") + (star ? hearSvg("star") : "") + picHtml +
      '<span class="edx-hear__cap">' + esc(it.t) + "</span></button>";
  }
  function hearCountSelect() {
    var h = '<label>Карточек: <select class="edx-hear__set" data-hear="count">';
    for (var i = 2; i <= 8; i++) h += '<option value="' + i + '"' + (HEAR.count === i ? " selected" : "") + ">" + i + "</option>";
    return h + "</select></label>";
  }
  function hearSetSelect() {
    var h = '<label>Набор: <select class="edx-hear__set" data-hear="set">';
    for (var i = 0; i < HEAR_SETS.length; i++) h += '<option value="' + i + '"' + (HEAR.set === i ? " selected" : "") + ">" + esc(HEAR_SETS[i].n) + "</option>";
    return h + "</select></label>";
  }
  function hearNote(t) { return '<details class="edx-hear__note"><summary>Памятка для мамы</summary><p>' + t + "</p></details>"; }
  function hearStop() {
    if (HEAR.timer) { window.clearTimeout(HEAR.timer); HEAR.timer = 0; }
    if (HEAR.audio) { HEAR.audio.pause(); HEAR.audio.currentTime = 0; }
  }
  function hearSound(it, vol, cb) {
    if (!it || !it.f) { if (cb) window.setTimeout(cb, 150); return; }
    var a = HEAR.audio || new Audio(); HEAR.audio = a;
    a.onended = function () { if (cb) cb(); }; a.onerror = function () { if (cb) cb(); };
    a.volume = vol || 1; a.src = "assets/sounds/attn/" + it.f; a.play().catch(function () { if (cb) window.setTimeout(cb, 150); });
  }
  function hearNewRound() {
    var p = hearPool(), n = Math.min(Math.max(2, HEAR.count), p.length);
    HEAR.cards = shuffle(p.slice()).slice(0, n);
    HEAR.seq = shuffle(HEAR.cards.slice()).slice(0, n);
    HEAR.picked = []; HEAR.phase = "idle"; HEAR.msg = "Нажми «Послушать».";
  }
  function hearPlaySeq() {
    HEAR.phase = "listen"; HEAR.picked = []; HEAR.msg = "Слушаю..."; renderHear();
    var i = 0;
    function next() {
      if (HEAR.phase !== "listen") return;
      if (i >= HEAR.seq.length) { HEAR.phase = "pick"; HEAR.msg = "Теперь нажми карточки по порядку."; renderHear(); return; }
      hearSound(HEAR.seq[i++], 1, function () { HEAR.timer = window.setTimeout(next, 320); });
    }
    next();
  }
  function hearPick(idx) {
    if (HEAR.phase !== "pick") return;
    idx = +idx;
    var it = HEAR.cards[idx], need = HEAR.seq[HEAR.picked.length];
    if (it === need) {
      HEAR.picked.push(it);
      if (HEAR.picked.length === HEAR.seq.length) {
        HEAR.msg = "Молодец! Порядок найден!"; HEAR.phase = "done";
        HEAR.timer = window.setTimeout(function () { hearNewRound(); renderHear(); }, 1500);
      } else {
        HEAR.msg = "Верно! Слушай дальше.";
      }
    } else {
      HEAR.msg = "Пока не то. Послушай ещё раз."; HEAR.phase = "idle"; HEAR.picked = [];
      HEAR.timer = window.setTimeout(function () { HEAR.phase = "pick"; renderHear(); }, 450);
    }
    renderHear();
  }
  function hearMode1HTML() {
    var cards = "";
    for (var i = 0; i < HEAR.cards.length; i++) {
      var it = HEAR.cards[i], pos = HEAR.picked.indexOf(it);
      cards += hearCardHTML(it, pos >= 0 ? "is-correct" : "", i, HEAR.phase !== "pick", pos >= 0 ? (pos + 1) + "-й" : "", false);
    }
    return '<div class="edx-hear__panel"><div class="edx-hear__bar"><button type="button" class="edx-hear__action" data-hear="play"' + (HEAR.phase === "listen" ? " disabled" : "") + ">Послушать</button>" +
      '<button type="button" class="edx-hear__action edx-hear__action--ghost" data-hear="new">Заново</button></div><div class="edx-hear__grid">' + cards +
      '</div><div class="edx-hear__msg">' + esc(HEAR.msg) + "</div>" + hearNote("Покажи ребёнку, что нужно нажать на карточки в том же порядке, в котором звучат звуки. Начни с 2–3 карточек.") + "</div>";
  }
  function resetHearMode() {
    HEAR.cards = []; HEAR.seq = []; HEAR.picked = []; HEAR.phase = "idle"; HEAR.msg = "";
  }
  function renderHear() {
    var host = $("edxHearGame"); if (!host) return;
    if (!HEAR.cards.length) hearNewRound();
    var h = '<div class="edx-hear"><div class="edx-hear__top">' + hearSetSelect() + hearCountSelect() + "</div>" + hearMode1HTML();
    host.innerHTML = h + "</div>";
  }
  function saveHear() { try { LS.setItem(LSK_HEAR, JSON.stringify({ set: HEAR.set, count: HEAR.count })); } catch (e) {} }
  function loadHear() {
    try { var v = JSON.parse(LS.getItem(LSK_HEAR) || "null"); if (v) { HEAR.set = +v.set || 0; HEAR.count = +v.count || 2; } } catch (e) {}
    resetHearMode(); hearNewRound();
  }
  function hearEvent(el) {
    var act = el.getAttribute("data-hear");
    if (act === "set") { HEAR.set = +el.value || 0; resetHearMode(); saveHear(); renderHear(); return; }
    if (act === "count") { HEAR.count = +el.value || 2; hearNewRound(); saveHear(); renderHear(); return; }
    if (act === "play") { hearPlaySeq(); return; }
    if (act === "new") { hearNewRound(); renderHear(); return; }
    if (act === "pick") { hearPick(el.getAttribute("data-idx")); }
  }
  function HEAR_INSERT2G() {}
  function HEAR_INSERT2F() {}
  function HEAR_INSERT2E() {}
  function HEAR_INSERT2D() {}
  function HEAR_INSERT2C() {}
  function HEAR_INSERT2B() {}
  function HEAR_INSERT2A() {}
  function HEAR_INSERT2() {}
  function HEAR_INSERT() {}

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
      hw3.hidden = true;
      var d3 = $("hwDone3");
      if (d3) d3.hidden = true;
    }
    loadHear();
    renderHear();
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
      var d3 = $("hwDone3");
      if (d3) d3.hidden = false;
    }
    if (HEAR.audio) { HEAR.audio.pause(); HEAR.audio = null; }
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
