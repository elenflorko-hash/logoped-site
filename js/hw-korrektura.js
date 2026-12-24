/* «Рейка» — корректурные пробы (кольцо Бурдона): ряды знаков, ребёнок вычёркивает заданный знак.
   Режимы: буквы, цифры, фигуры. Учёт: найдено / пропуски / ошибки, секундомер. */
window.HWKorrektura = (function () {
  "use strict";
  var LETTERS = ["А", "О", "У", "К", "М", "Н", "С", "Т"];
  var DIGITS = ["1", "2", "3", "5", "7"];
  var ICONS = {
    circle: "Круг", square: "Квадрат", triangle: "Треугольник", cross: "Плюс",
    star: "Звезда", diamond: "Ромб", heart: "Сердечко", flag: "Флажок",
    house: "Домик", sun: "Солнышко", moon: "Месяц", snow: "Снежинка",
    drop: "Капелька", bolt: "Молния", bell: "Колокольчик", key: "Ключик",
    umbrella: "Зонтик", tree: "Ёлочка", arrow: "Стрелка", cloud: "Тучка",
    apple: "Яблоко", mushroom: "Грибок", tulip: "Тюльпан", boat: "Кораблик", balloon: "Шарик"
  };
  var SVG = {
    circle: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/></svg>',
    square: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="2.5"/></svg>',
    triangle: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.5l9 16.5H3z"/></svg>',
    cross: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.2 3.8h5.6c.7 0 1.2.5 1.2 1.2v3h3c.7 0 1.2.5 1.2 1.2v5.6c0 .7-.5 1.2-1.2 1.2h-3v3c0 .7-.5 1.2-1.2 1.2H9.2c-.7 0-1.2-.5-1.2-1.2v-3H5c-.7 0-1.2-.5-1.2-1.2V9.2C3.8 8.5 4.3 8 5 8h3V5c0-.7.5-1.2 1.2-1.2z"/></svg>',
    star: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.6l2.7 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17l-5.5 3 1.1-6.3L3 9.3l6.3-.9z"/></svg>',
    diamond: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5l9.5 9.5-9.5 9.5-9.5-9.5z"/></svg>',
    heart: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5C6 16.5 3 13 3 9.4 3 6.4 5.3 4 8 4c1.7 0 3.2.9 4 2.4C12.8 4.9 14.3 4 16 4c2.7 0 5 2.4 5 5.4 0 3.6-3 7.1-9 11.1z"/></svg>',
    flag: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 21V3.4M6.5 4l6.7 2.2L20 4v10.4l-6.8-2.2L6.5 14.4"/></svg>',
    house: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.8 11.2L12 3.6l8.2 7.6M6.4 9.4V20.4h11.2V9.4"/></svg>',
    sun: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.8"/><path d="M12 2.4v2.8M12 18.8v2.8M2.4 12h2.8M18.8 12h2.8M5.2 5.2l2 2M16.8 16.8l2 2M18.8 5.2l-2 2M7.2 16.8l-2 2"/></svg>',
    moon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19.5 14.5A8.5 8.5 0 1 1 9.5 4.5a7 7 0 0 0 10 10z"/></svg>',
    snow: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v18M4.5 7.5l15 9M19.5 7.5l-15 9M12 5.5L9.6 3.4M12 5.5l2.4-2.1M12 18.5l-2.4 2.1M12 18.5l2.4 2.1"/></svg>',
    drop: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3c3.5 4.4 6.5 7.8 6.5 11a6.5 6.5 0 0 1-13 0C5.5 10.8 8.5 7.4 12 3z"/></svg>',
    bolt: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.5 2.5L5 13.5h5L9 21.5l9.5-11.5h-5.5z"/></svg>',
    bell: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.5a6 6 0 0 0-6 6c0 4-1.5 5.5-2.5 6.5h17C19.5 15 18 13.5 18 9.5a6 6 0 0 0-6-6zM10 19.5a2.2 2.2 0 0 0 4 0"/></svg>',
    key: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="8" cy="15" r="4.5"/><path d="M11.2 11.8L20 3M15.5 7.5l3 3"/></svg>',
    umbrella: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 11a9 9 0 0 1 18 0zM12 11v7.5a2.5 2.5 0 0 0 5 0"/></svg>',
    tree: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8l4.4 5.2h-2.2l3.6 4.4h-2.4l3 4.4H5.6l3-4.4H6.2l3.6-4.4H7.6zM10.4 16.8h3.2V21h-3.2z"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 12h15M13 5.5L19.5 12 13 18.5"/></svg>',
    cloud: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7.5 18.5h9.8c2.6 0 4.2-2.1 3.4-4.4-.5-1.5-1.9-2.4-3.3-2.5-.8-2.6-3-4.1-5.4-4.1-2.9 0-5.3 2.1-5.6 5-2 .4-3.2 2-2.9 3.8.3 1.3 1.6 2.2 4 2.2z"/></svg>',
    apple: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 7c-1-1.2-2.3-1.8-3.8-1.6C5.8 5.7 4.2 7.7 4.2 10.3c0 4.3 3.3 8.5 6.8 9.9 3.5-1.4 6.8-5.6 6.8-9.9 0-2.6-1.6-4.6-4-4.9-1.5-.2-2.8.4-3.8 1.6z"/><path d="M12 7c0-1.8.7-3.2 2.3-3.8"/></svg>',
    mushroom: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 10.5C7 6.6 9 4.2 12 4.2s5 2.4 5.5 6.3c.1.8-.5 1.3-1.3 1.3H7.8c-.8 0-1.4-.5-1.3-1.3zM9.8 12.1v6.3c0 1.7 4.4 1.7 4.4 0v-6.3"/></svg>',
    tulip: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21c4.2 0 6.3-2.6 6.3-6.3 0-2-.8-3.8-2.3-5.2l-1 2.8-3-6.3-3 6.3-1-2.8C7.5 10.9 6.7 12.7 6.7 14.7 6.7 18.4 8.8 21 12 21zM12 14.4V21"/></svg>',
    boat: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 14.5h15l-2 4.8H6.5zM12 3.5V14M12 5.2l6 7H12z"/></svg>',
    balloon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.2c-3.6 0-5.8 2.7-5.8 5.9 0 3.4 2.8 6.6 5.8 8.7 3-2.1 5.8-5.3 5.8-8.7 0-3.2-2.2-5.9-5.8-5.9zM10.8 19.4h2.4L12 21.4z"/></svg>'
  };
  var ICON_KEYS = Object.keys(ICONS);
  function rnd(n) { return Math.floor(Math.random() * n); }
  function lens(n) { var a = [], i; for (i = 0; i < n; i++) a.push(i); return a; }
  function shuffle(a) {
    var i, j, t;
    for (i = a.length - 1; i > 0; i--) { j = rnd(i + 1); t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  function mount(host) {
    if (!host || host.dataset.ktOn) return;
    host.dataset.ktOn = "1";
    host.innerHTML =
      '<div class="kt-controls">' +
      '<label class="kt-lbl">Знаки <select id="ktMode"><option value="letters">Буквы</option><option value="digits">Цифры</option><option value="shapes" selected>Иконки</option></select></label>' +
      '<label class="kt-lbl" id="ktTargetWrap">Ищем <select id="ktTarget"></select></label>' +
      '<label class="kt-lbl">Рядов <select id="ktRows"><option value="4">4</option><option value="6" selected>6</option><option value="8">8</option><option value="10">10</option></select></label>' +
      '<label class="kt-lbl">В ряду <select id="ktLen"><option value="10">10</option><option value="14" selected>14</option><option value="18">18</option></select></label>' +
      '<label class="kt-lbl">Время <select id="ktTime"><option value="0">без лимита</option><option value="60">1 мин</option><option value="120" selected>2 мин</option><option value="180">3 мин</option></select></label>' +
      '<button type="button" class="btn btn--tiny" id="ktNew">Новая рейка</button>' +
      '<button type="button" class="btn btn--tiny btn--main" id="ktStart">Старт</button>' +
      '<span class="kt-stats" id="ktStats"></span></div>' +
      '<div class="kt-icons" id="ktIcons"></div>' +
      '<div class="kt-rail" id="ktRail" hidden></div>' +
      '<p class="kt-msg" id="ktMsg">Выбери иконку из палитры (или буквы/цифры) и жми «Старт» &mdash; вычёркивай нужный знак в рядах слева направо.</p>';
    var modeSel = host.querySelector("#ktMode"), targetSel = host.querySelector("#ktTarget");
    var targetWrap = host.querySelector("#ktTargetWrap"), iconsEl = host.querySelector("#ktIcons");
    var rowsSel = host.querySelector("#ktRows"), lenSel = host.querySelector("#ktLen"), timeSel = host.querySelector("#ktTime");
    var newBtn = host.querySelector("#ktNew"), startBtn = host.querySelector("#ktStart");
    var rail = host.querySelector("#ktRail"), statsEl = host.querySelector("#ktStats"), msg = host.querySelector("#ktMsg");
    var cells = [], target = ICON_KEYS[0], total = 0, timer = 0, left = 0, running = false, finished = false;

    function pool() {
      return modeSel.value === "letters" ? LETTERS : modeSel.value === "digits" ? DIGITS : ICON_KEYS;
    }
    function isShapes() { return modeSel.value === "shapes"; }
    function fillTargets() {
      targetWrap.hidden = isShapes();
      iconsEl.hidden = !isShapes();
      if (isShapes()) {
        iconsEl.innerHTML = ICON_KEYS.map(function (k) {
          return '<button type="button" class="kt-ico' + (k === target ? " is-on" : "") + '" data-ico="' + k +
            '" title="' + ICONS[k] + '" aria-label="' + ICONS[k] + '">' + SVG[k] + "</button>";
        }).join("");
      } else {
        var p = pool();
        if (p.indexOf(target) < 0) target = p[0];
        targetSel.innerHTML = p.map(function (s) {
          return '<option value="' + s + '"' + (s === target ? " selected" : "") + ">" + s + "</option>";
        }).join("");
      }
    }
    function draw(it) { return ICONS[it] ? SVG[it] : it; }
    function build() {
      var rows = parseInt(rowsSel.value, 10), len = parseInt(lenSel.value, 10);
      var pl = pool(), i, h = "";
      if (!isShapes()) target = targetSel.value;
      cells = []; total = 0; finished = false;
      var pl2 = pool(), r0, j;
      for (r0 = 0; r0 < rows; r0++) {
        var marks = shuffle(lens(len)).slice(0, 2 + rnd(3));
        for (j = 0; j < len; j++) {
          var it = marks.indexOf(j) >= 0 ? target : pl2[rnd(pl2.length)];
          if (it === target) total++;
          cells.push({ it: it, marked: false });
        }
      }
      h = "";
      for (i = 0; i < cells.length; i++) {
        if (i % len === 0) h += '<div class="kt-row">';
        h += '<button type="button" class="kt-item" data-i="' + i + '">' + draw(cells[i].it) + "</button>";
        if (i % len === len - 1) h += "</div>";
      }
      rail.innerHTML = h;
      rail.hidden = false;
      startBtn.disabled = false;
      msg.textContent = "Готово: знаков «" + (ICONS[target] || target) + "» — " + total + ". Жми «Старт».";
      renderStats();
    }
    function isTarget(c) { return c.it === target; }
    function renderStats() {
      var found = 0, wrong = 0, skip = 0, i;
      for (i = 0; i < cells.length; i++) {
        if (cells[i].marked) { if (isTarget(cells[i])) found++; else wrong++; }
        else if (isTarget(cells[i])) skip++;
      }
      statsEl.textContent = "Найдено: " + found + "/" + total +
        " · Пропуски: " + skip + " · Ошибки: " + wrong +
        (running ? " · Осталось: " + fmt(left) : "");
      return { found: found, wrong: wrong, skip: skip };
    }
    function fmt(s) {
      var m = (s / 60) | 0, r = s % 60;
      return (m < 10 ? "0" : "") + m + ":" + (r < 10 ? "0" : "") + r;
    }
    function finish(reason) {
      running = false; finished = true;
      clearInterval(timer);
      var st = renderStats();
      var verdict = st.wrong === 0 && st.skip === 0 ? "Отлично, ни одной ошибки!" :
        st.wrong + st.skip <= 3 ? "Хорошо! Проверь пару знаков." : "Попробуй ещё раз помедленнее.";
      msg.textContent = reason + " Найдено " + st.found + " из " + total +
        ", пропусков " + st.skip + ", ошибок " + st.wrong + ". " + verdict;
      startBtn.textContent = "Заново";
    }
    rail.addEventListener("click", function (e) {
      var b = e.target.closest ? e.target.closest(".kt-item") : null;
      if (!b || finished) return;
      var c = cells[parseInt(b.getAttribute("data-i"), 10)];
      c.marked = !c.marked;
      b.classList.toggle("is-mark", c.marked);
      var st = renderStats();
      if (st.found === total) finish("Все знаки найдены!");
    });
    startBtn.addEventListener("click", function () {
      if (running) return;
      if (startBtn.textContent === "Заново" || !cells.length) { build(); startBtn.textContent = "Старт"; }
      running = true;
      msg.textContent = "Поехали! Вычёркивай «" + (ICONS[target] || target) + "» ряд за рядом.";
      var lim = parseInt(timeSel.value, 10);
      if (lim) {
        left = lim;
        timer = setInterval(function () {
          left--;
          renderStats();
          if (left <= 0) finish("Время вышло!");
        }, 1000);
      }
      renderStats();
    });
    newBtn.addEventListener("click", function () { clearInterval(timer); running = false; startBtn.textContent = "Старт"; build(); });
    iconsEl.addEventListener("click", function (e) {
      var b = e.target.closest ? e.target.closest("[data-ico]") : null;
      if (!b) return;
      target = b.getAttribute("data-ico");
      fillTargets();
      if (cells.length && !running) build();
    });
    modeSel.addEventListener("change", function () { fillTargets(); newBtn.click(); });
    [rowsSel, lenSel, targetSel].forEach(function (s) { s.addEventListener("change", function () { if (cells.length && !running) build(); }); });
    fillTargets();
    build();
    startBtn.disabled = false;
  }
  function init() { mount(document.getElementById("korrekturaHost")); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
  return { mount: mount };
})();
