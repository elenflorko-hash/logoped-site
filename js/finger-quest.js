/* Пальчиковая гимнастика: комплекс из 11 упражнений на тетрадном листе.
   Ребенок отмечает каждое упражнение кнопкой, прогресс сохраняется по коду ученика. */
window.FINGERS_HW = (function () {
  var EX = [
    { n: "«Пальчики здороваются»", d: "Кончиком большого пальца правой руки касайся кончиков всех остальных пальцев по очереди. Потом то же самое левой рукой, а потом двумя руками сразу.",
      p: [
        ["assets/homework/fingers/zdorav-index.png?v=6", "Большой палец и указательный"],
        ["assets/homework/fingers/zdorav-middle.png?v=5", "Большой палец и средний"],
        ["assets/homework/fingers/zdorav-ring.png?v=6", "Большой палец и безымянный"],
        ["assets/homework/fingers/zdorav-pinky.png?v=6", "Большой палец и мизинец"]
      ] },
    { n: "«Руки здороваются»", d: "Пальцы правой руки «здороваются» — по очереди касаются пальцев левой руки." },
    { n: "«В кулачок — 1»", d: "Поочерёдно собирай в кулак пальцы руки, начиная с большого. Делай правой, левой рукой и обеими руками.",
      p: [["assets/homework/fingers/vk1-open.png?v=2", "Ладонь раскрыта"],
          ["assets/homework/fingers/vk1-4.png?v=4", "Согнули большой палец"],
          ["assets/homework/fingers/vk1-3.png?v=6", "Согнули указательный"],
          ["assets/homework/fingers/vk1-2.png?v=4", "Согнули средний"],
          ["assets/homework/fingers/vk1-1.png?v=4", "Согнули мизинец — кулачок готов!"]] },
    { n: "«В кулачок — 2»", d: "Поочерёдно собирай в кулак пальцы, начиная с мизинца. Делай правой, левой рукой и обеими руками.",
      p: [["assets/homework/fingers/kulachok2.png?v=5", "Кулачок: большой палец внутри"]] },
    { n: "«Из кулачка — 1»", d: "Собери в кулак пальцы (большой палец наверху), а затем поочерёдно выпрямляй их, начиная с большого пальца. Делай правой, левой рукой и обеими руками.",
      p: [["assets/homework/fingers/kulachok1.png?v=4", "Старт: большой палец наверху"],
          ["assets/homework/fingers/rysy/fist-thumb-up.jpg?v=1", "Кулак: большой палец сверху"]] },
    { n: "«Из кулачка — 2»", d: "Собери в кулак пальцы (большой палец — внутри кулака), а затем поочерёдно выпрямляй их, начиная с мизинца. Делай правой, левой рукой и обеими руками.",
      p: [["assets/homework/fingers/kulachok2.png?v=5", "Старт: плотный кулачок"],
          ["assets/homework/fingers/rysy/fist.jpg?v=1", "Кулак: большой палец внутри"],
          ["assets/homework/fingers/iz2-pinky.png?v=4", "Первым выпрямляем мизинец"],
          ["assets/homework/fingers/iz2-open.png?v=4", "Почти раскрыли — большой ещё внутри"]] },
    { n: "«Коза»", d: "Выпрями указательный палец и мизинец, большой палец придерживает согнутые средний и безымянный пальцы. Делай правой, левой рукой и обеими руками." },
    { n: "«Зайчик»", d: "Выпрями вверх указательный и средний пальцы, а кончики выпрямленных безымянного пальца и мизинца соедини с кончиком большого пальца.",
      p: [["assets/homework/fingers/rysy/zayac.jpg?v=1", "Зайчик: ушки вверх"]] },
    { n: "«Зайчик играет на барабане»", d: "Сделай «зайчика», а потом постукивай попеременно безымянным пальцем и мизинцем по большому пальцу, произнося: «бум-бум». Делай правой, левой рукой и обеими руками.",
      p: [["assets/homework/fingers/rysy/zayac-drum.jpg?v=1", "Зайчик стучит по барабану"],
          ["assets/homework/fingers/rysy/zayac-drum2.jpg?v=1", "Попеременно: безымянный и мизинец"]] },
    { n: "«Кошка»", d: "Выпрями вверх указательный палец и мизинец, а кончики выпрямленных среднего и безымянного пальцев соедини с кончиком большого пальца. Делай правой, левой рукой и обеими руками.",
      p: [["assets/homework/fingers/koshka.png?v=5", "Вот такая кошка должна получиться"],
          ["assets/homework/fingers/rysy/cat.jpg?v=1", "Кошка: коготки готовы"]] },
    { n: "«Кошка мяукает»", d: "Сделай «кошку», а потом разводи и своди средний и безымянный пальцы с большим пальцем, произнося: «мяу-мяу». Делай правой, левой рукой и обеими руками.",
      p: [["assets/homework/fingers/rysy/cat-meow.jpg?v=1", "Кошка мяукает: пальчики двигаются"]] },
    { n: "«Мышка»", d: "Сделай «кошку», указательный палец и мизинец сильно согни, подведя их к среднему и безымянному пальцам. Делай правой, левой рукой и обеими руками.",
      p: [["assets/homework/fingers/rysy/mouse.jpg?v=1", "Мышка: пальчики согнуты"],
          ["assets/homework/fingers/rysy/mouse1.jpg?v=1", "Носик и ушки мышки"]] },
    { n: "«Мышка пищит»", d: "Сделай «мышку», а потом разводи и своди средний и безымянный пальцы с большим пальцем, произнося: «пи-пи-пи». Делай правой, левой рукой и обеими руками.",
      p: [["assets/homework/fingers/rysy/mouse-squeak.jpg?v=1", "Мышка пищит: пальчики двигаются"]] },
    { n: "«Лошадь скачет»", d: "Вытяни средний палец, остальные пальцы «скачут» по столу, цокая при этом языком.",
      p: [["assets/homework/fingers/rysy/horse.jpg?v=1", "Лошадка: копытца стучат"]] },
    { n: "«Собака бежит»", d: "Вытяни средний палец, остальные пальцы «бегут» по столу.",
      p: [["assets/homework/fingers/rysy/dog-run.jpg?v=1", "Собачка бежит лапками по столу"]] },
    { n: "«Улитка»", d: "Положи ладонь на стол, подними указательный и средний пальцы («усики улитки»). Делай правой, левой рукой и обеими руками.",
      p: [["assets/homework/fingers/rysy/snail.jpg?v=1", "Улитка: усики вверх"]] },
    { n: "«Улитка ползёт»", d: "Сделай «улитку», а потом медленно передвигай руку по столу, не приподнимая большой и безымянный пальцы, мизинец. Делай это правой, левой рукой и обеими руками.",
      p: [["assets/homework/fingers/rysy/snail-crawl.jpg?v=1", "Улитка ползёт по столу"]] },
    { n: "«Собака»", d: "Соедини указательный, средний и безымянный пальцы, большой палец подними вверх, мизинец опусти вниз (ладонь расположена ребром). Делай это правой, левой рукой и обеими руками.",
      p: [["assets/homework/fingers/rysy/dog.jpg?v=1", "Собачка: голова и хвостик"]] },
    { n: "«Собака лает»", d: "Сделай «собаку», и двигай мизинцем вверх (до безымянного пальца) — вниз, произнося: «гав-гав». Делай это правой, левой рукой и обеими руками.",
      p: [["assets/homework/fingers/rysy/dog-bark.jpg?v=1", "Собачка лает: хвостик вверх-вниз"]] },
    { n: "«Оса»", d: "Выпрями указательный палец (остальные пальцы придерживает большой палец) и вращай им по часовой стрелке и против часовой стрелки, произнося: «з-з-з». Делай это правой, левой рукой и обеими руками.",
      p: [["assets/homework/fingers/rysy/wasp1.jpg?v=1", "Оса: крылышко готово"],
          ["assets/homework/fingers/rysy/wasp2.jpg?v=1", "Оса летит по кругу"],
          ["assets/homework/fingers/rysy/wasp3.jpg?v=1", "Крылышко жужжит з-з-з"]] },
    { n: "«Человечек»", d: "Указательный и средний пальцы «ходят-бегают» по столу (остальные пальцы придерживает большой палец). Делай это правой, левой рукой и обеими руками.",
      p: [["assets/homework/fingers/rysy/person1.jpg?v=1", "Человечек стоит на пальчиках"],
          ["assets/homework/fingers/rysy/person2.jpg?v=1", "Человечек шагает"],
          ["assets/homework/fingers/rysy/person3.jpg?v=1", "Человечек бежит"],
          ["assets/homework/fingers/rysy/person4.jpg?v=1", "Человечек дошёл до цели"]] },
    { n: "«Пианино»", d: "Поочерёдно ставь пальцы на стол, не двигая кистью руки (начиная с большого пальца, идти до мизинца, потом обратно). Делай правой, левой и обеими руками одновременно.",
      p: [["assets/homework/fingers/rysy/piano1.jpg?v=1", "Пальчики на клавишах"],
          ["assets/homework/fingers/rysy/piano2.jpg?v=1", "Большой и указательный"],
          ["assets/homework/fingers/rysy/piano3.jpg?v=1", "Средний пальчик играет"],
          ["assets/homework/fingers/rysy/piano4.jpg?v=1", "Безымянный и мизинец"],
          ["assets/homework/fingers/rysy/piano5.jpg?v=1", "Все пальчики играют"]] },
    { n: "«Замок»", d: "Ладони рук прижать друг к другу, переплести пальцы." },
    { n: "«Ежик»", d: "Переплести пальцы обеих рук, а потом поднять их вверх." },
    { n: "«Колечки»", d: "Работают две руки: сделай «кольцо» на левой руке между большим и указательным пальцами и удерживай его; последовательно касаться большим пальцем правой руки остальных пальцев с указательного до мизинца, пропуская пальцы в «кольцо» левой руки. Затем поменяй руки.",
      p: [["assets/homework/fingers/rysy/no-rings.jpg?v=1", "Старт: пальчики без колечек"]] },
    { n: "«Сложные колечки»", d: "Работают две руки одновременно и согласованно: последовательно делай «кольца» правой и левой рукой, пропуская их друг через дружку.",
      p: [["assets/homework/fingers/rysy/ring-thumb-middle.jpg?v=1", "Колечко: большой и средний"],
          ["assets/homework/fingers/rysy/ring-thumb-ring.jpg?v=1", "Колечко: большой и безымянный"],
          ["assets/homework/fingers/rysy/ring-thumb-pinky.jpg?v=1", "Колечко: большой и мизинец"]] },
    { n: "«Цепочка»", d: "Делай «сложные колечки» двумя руками, вращая на каждое следующее «кольцо» кисти рук вокруг своей оси." },
    { b: true, n: "«Ладонь вверх — ладонь вниз»", d: "Положи ладонь на стол вниз, пальцы вместе. Теперь переверни ладонь вверх, не отрывая её от стола. Чередуй: вниз — вверх. Делай правой, левой рукой и обеими руками.",
      p: [["assets/homework/fingers/rysy/palm-down.jpg?v=1", "Ладонь лежит на столе вниз"],
          ["assets/homework/fingers/rysy/palm-up.jpg?v=1", "Ладонь перевернута вверх"]] },
    { b: true, n: "«Сколько пальчиков?»", d: "Ладонь лежит на столе. Поднимай по одному пальчику: сначала мизинец, потом два пальчика, три, четыре — и все пять! Потом считай в обратном порядке. Делай правой и левой рукой.",
      p: [["assets/homework/fingers/rysy/two-fingers.jpg?v=1", "Два пальчика"],
          ["assets/homework/fingers/rysy/three-fingers.jpg?v=1", "Три пальчика"],
          ["assets/homework/fingers/rysy/four-fingers.jpg?v=1", "Четыре пальчика"],
          ["assets/homework/fingers/rysy/five-fingers.jpg?v=1", "Все пять пальчиков"]] },
    { b: true, n: "«Ладошка ребром»", d: "Поставь ладонь на стол ребром — мизинец внизу, большой палец сверху. Держи ровно, как ножик, потом перекати ладонь с ребра на всю ладонь. Делай правой и левой рукой.",
      p: [["assets/homework/fingers/rysy/palms-edge.jpg?v=1", "Ладонь стоит на столе ребром"]] },
    { b: true, n: "«Лайк»", d: "Согни четыре пальца в кулачок, а большой палец подними вверх — получается «лайк». Держи большой пальчик прямо и не заваливай его. Делай правой и левой рукой.",
      p: [["assets/homework/fingers/rysy/like.jpg?v=1", "Молодец! Большой пальчик вверх"]] },
    { b: true, n: "«Пинька-мизинец»", d: "Согни пальцы в кулачок, а мизинец подними вверх и держи прямо — это пальчик «пинька». Остальными пальцами не помогай. Делай правой и левой рукой.",
      p: [["assets/homework/fingers/rysy/pinky.jpg?v=1", "Мизинец смотрит вверх"]] },
    { b: true, n: "«Пальчики просыпаются»", d: "Положи руку на стол тыльной стороной (пальцы спрятаны). Выпрямляй пальчики по одному, начиная с мизинца: мизинец, безымянный, средний, указательный — пальчики проснулись! Делай правой и левой рукой.",
      p: [["assets/homework/fingers/rysy/iz-ladoni-pinky.jpg?v=1", "Проснулся мизинец"],
          ["assets/homework/fingers/rysy/iz-ladoni-pinky-ring.jpg?v=1", "Мизинец и безымянный"],
          ["assets/homework/fingers/rysy/iz-ladoni-mbs.jpg?v=1", "И средний тоже"],
          ["assets/homework/fingers/rysy/iz-ladoni-all.jpg?v=1", "И указательный — все проснулись!"]] }
  ];
  var N = EX.length;
  var code = "";
  var built = false;
  var st = [];
  var book, stepLabel, progressLabel, list, rail;
  var NG = 10;
  var curG = 1;
  var pupilMode = false;
  var sel = null;
  var builtSel = "";

  function pickSel(seed) {
    var h = 2166136261;
    for (var i = 0; i < seed.length; i++) { h ^= seed.charCodeAt(i); h = Math.imul(h, 16777619); }
    var a = h >>> 0;
    function rnd() {
      a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    }
    var idxs = [];
    for (var j = 0; j < N; j++) if (!EX[j].b) idxs.push(j);
    for (var k = N - 1; k > 0; k--) { var r = Math.floor(rnd() * (k + 1)); var tmp = idxs[k]; idxs[k] = idxs[r]; idxs[r] = tmp; }
    idxs.sort(function (x, y) { return x - y; });
    return idxs.slice(0, 5);
  }

  function grp(i) {
    return 1;
  }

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

  function targetCount() { return (pupilMode && sel) ? sel.length : N; }

  function doneInView() {
    if (!pupilMode || !sel) return doneCount();
    var c = 0;
    for (var i = 0; i < sel.length; i++) if (st[sel[i]]) c++;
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
    rail = $("fbookRail");
    if (!book || !list) return false;
    if (!built) {
      if (rail && !pupilMode) {
        var pal = ["#6ba3dd", "#e0894a", "#7fae62", "#c95f55", "#4a7cbf", "#e09086", "#5e9146", "#8fbc72", "#3a67a8", "#8aa85a"];
        for (var g = 1; g <= NG; g++) {
          (function (gNum) {
            var b = document.createElement("button");
            b.type = "button";
            b.className = "zst";
            b.style.background = pal[gNum - 1];
            b.textContent = gNum;
            b.setAttribute("role", "tab");
            b.setAttribute("aria-selected", gNum === curG ? "true" : "false");
            b.addEventListener("click", function () {
              curG = gNum;
              render();
              if (book.scrollIntoView) book.scrollIntoView({ block: "nearest" });
            });
            rail.appendChild(b);
          })(g);
        }
      }
      for (var i = 0; i < N; i++) {
        if (pupilMode && EX[i].b) continue;
        if (sel && sel.indexOf(i) < 0) continue;
        (function (idx) {
          var li = document.createElement("li");
          li.className = "fbook__item";
          li.setAttribute("data-i", idx);
          var pics = "";
          if (EX[idx].p && !pupilMode) {
            pics = '<div class="fbook__pics">';
            for (var k = 0; k < EX[idx].p.length; k++) {
              pics += '<img src="' + EX[idx].p[k][0] + '" alt="' + EX[idx].p[k][1] + '" loading="lazy" width="120" height="120">';
            }
            pics += "</div>";
          }
          li.innerHTML = '<div class="fbook__text"><span class="fbook__name">' + EX[idx].n + "</span>" +
            '<div class="fbook__desc">' + EX[idx].d + "</div>" + pics + "</div>" +
            '<button type="button" class="fbook__done" aria-pressed="false">Выполнено</button>';
          Array.prototype.forEach.call(li.querySelectorAll(".fbook__pics img"), function (im) {
            im.addEventListener("click", function () {
              var lb = document.getElementById("lightbox");
              if (!lb) return;
              var lbi = lb.querySelector("img");
              lbi.src = im.src; lbi.alt = im.alt;
              lb.hidden = false;
              document.body.style.overflow = "hidden";
            });
          });
          li.querySelector(".fbook__done").addEventListener("click", function () {
            st[idx] = !st[idx];
            save();
            var all = doneInView() === targetCount();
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
    var done = doneInView();
    if (stepLabel) stepLabel.textContent = "Упражнения";
    if (progressLabel) progressLabel.textContent = "Сделано: " + done + " из " + targetCount();
    var items = list.querySelectorAll(".fbook__item");
    for (var i = 0; i < items.length; i++) {
      var gi = Number(items[i].getAttribute("data-i"));
      var isDone = !!st[gi];
      items[i].classList.toggle("is-done", isDone);
      items[i].style.display = grp(i) === curG ? "" : "none";
      var btn = items[i].querySelector(".fbook__done");
      btn.setAttribute("aria-pressed", isDone ? "true" : "false");
      btn.textContent = isDone ? "Готово ✓" : "Выполнено";
    }
    if (rail) {
      var sts = rail.querySelectorAll(".zst");
      for (var s = 0; s < sts.length; s++) {
        var act = (s + 1) === curG;
        sts[s].classList.toggle("is-active", act);
        sts[s].setAttribute("aria-selected", act ? "true" : "false");
      }
    }
  }

  return {
    onOpen: function (c, hwId) {
      code = String(c || "");
      pupilMode = !document.body.classList.contains("hw-is-boltun") && !document.body.classList.contains("hw-is-teacher");
      sel = pupilMode ? pickSel(code + "|" + String(hwId || "")) : null;
      var selKey = sel ? sel.join(",") : "";
      if (built && selKey !== builtSel) {
        if (list) list.innerHTML = "";
        if (rail) rail.innerHTML = "";
        built = false;
      }
      if (!build()) return;
      builtSel = selKey;
      load();
      render();
    },
    onClose: function () {}
  };
})();
