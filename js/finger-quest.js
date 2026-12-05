/* Пальчиковая гимнастика: комплекс из 11 упражнений на тетрадном листе.
   Ребенок отмечает каждое упражнение кнопкой, прогресс сохраняется по коду ученика. */
window.FINGERS_HW = (function () {
  var EX = [
    { n: "«Пальчики здороваются»", d: "Кончиком большого пальца правой руки касайся кончиков всех остальных пальцев по очереди. Потом то же самое левой рукой, а потом двумя руками сразу." },
    { n: "«Руки здороваются»", d: "Пальцы правой руки «здороваются» — по очереди касаются пальцев левой руки." },
    { n: "«В кулачок — 1»", d: "Поочерёдно собирай в кулак пальцы руки, начиная с большого. Делай правой, левой рукой и обеими руками." },
    { n: "«В кулачок — 2»", d: "Поочерёдно собирай в кулак пальцы, начиная с мизинца. Делай правой, левой рукой и обеими руками." },
    { n: "«Из кулачка — 1»", d: "Собери в кулак пальцы (большой палец наверху), а затем поочерёдно выпрямляй их, начиная с большого пальца. Делай правой, левой рукой и обеими руками." },
    { n: "«Из кулачка — 2»", d: "Собери в кулак пальцы (большой палец — внутри кулака), а затем поочерёдно выпрямляй их, начиная с мизинца. Делай правой, левой рукой и обеими руками." },
    { n: "«Коза»", d: "Выпрями указательный палец и мизинец, большой палец придерживает согнутые средний и безымянный пальцы. Делай правой, левой рукой и обеими руками." },
    { n: "«Зайчик»", d: "Выпрями вверх указательный и средний пальцы, а кончики выпрямленных безымянного пальца и мизинца соедини с кончиком большого пальца." },
    { n: "«Зайчик играет на барабане»", d: "Сделай «зайчика», а потом постукивай попеременно безымянным пальцем и мизинцем по большому пальцу, произнося: «бум-бум». Делай правой, левой рукой и обеими руками." },
    { n: "«Кошка»", d: "Выпрями вверх указательный палец и мизинец, а кончики выпрямленных среднего и безымянного пальцев соедини с кончиком большого пальца. Делай правой, левой рукой и обеими руками." },
    { n: "«Кошка мяукает»", d: "Сделай «кошку», а потом разводи и своди средний и безымянный пальцы с большим пальцем, произнося: «мяу-мяу». Делай правой, левой рукой и обеими руками." }
  ];
  var N = EX.length;
  var code = "";
  var built = false;
  var st = [];
  var book, stepLabel, progressLabel, list;

  function $(id) { return document.getElementById(id); }
  function key() { return "florko_hw_fbook_v1_" + code; }

  function load() {
    st = [];
    for (var i = 0; i < N; i++) st.push(false);
    try {
      var raw = JSON.parse(localStorage.getItem(key()) || "null");
      if (Array.isArray(raw)) {
        for (var j = 0; j < N; j++) st[j] = !!raw[j];
      }
    } catch (e) {}
  }

  function save() {
    try { localStorage.setItem(key(), JSON.stringify(st)); } catch (e) {}
  }

  function doneCount() {
    var c = 0;
    for (var i = 0; i < N; i++) if (st[i]) c++;
    return c;
  }

  function confetti() {
    if (!book) return;
    var colors = ["#8aa85a", "#e8a7a0", "#f2c94c", "#7fb2e5"];
    for (var i = 0; i < 22; i++) {
      var p = document.createElement("span");
      p.className = "fq-conf";
      p.style.left = (Math.random() * 96) + "%";
      p.style.background = colors[i % colors.length];
      p.style.setProperty("--dx", Math.round(Math.random() * 160 - 80) + "px");
      book.appendChild(p);
      setTimeout((function (el) {
        return function () { if (el.parentNode) el.parentNode.removeChild(el); };
      })(p), 1500);
    }
  }

  function build() {
    book = $("fbook");
    stepLabel = $("fbookStep");
    progressLabel = $("fbookProgress");
    list = $("fbookList");
    if (!book || !list) return false;
    if (!built) {
      for (var i = 0; i < N; i++) {
        (function (idx) {
          var li = document.createElement("li");
          li.className = "fbook__item";
          li.innerHTML = '<div class="fbook__text"><span class="fbook__name">' + EX[idx].n + "</span>" +
            '<div class="fbook__desc">' + EX[idx].d + "</div></div>" +
            '<button type="button" class="fbook__done" aria-pressed="false">Выполнено</button>';
          li.querySelector(".fbook__done").addEventListener("click", function () {
            st[idx] = !st[idx];
            save();
            var all = doneCount() === N;
            if (st[idx] && all) confetti();
            render();
            var doneBtn = $("hwDone2");
            if (doneBtn && all && doneBtn.getAttribute("aria-pressed") !== "true") doneBtn.click();
          });
          list.appendChild(li);
        })(i);
      }
      built = true;
    }
    return true;
  }

  function render() {
    var done = doneCount();
    if (stepLabel) stepLabel.textContent = "Упражнения";
    if (progressLabel) progressLabel.textContent = "Сделано: " + done + " из " + N;
    var items = list.querySelectorAll(".fbook__item");
    for (var i = 0; i < items.length; i++) {
      var isDone = !!st[i];
      items[i].classList.toggle("is-done", isDone);
      var btn = items[i].querySelector(".fbook__done");
      btn.setAttribute("aria-pressed", isDone ? "true" : "false");
      btn.textContent = isDone ? "Готово ✓" : "Выполнено";
    }
  }

  return {
    onOpen: function (c) {
      code = String(c || "");
      if (!build()) return;
      load();
      render();
    },
    onClose: function () {}
  };
})();
