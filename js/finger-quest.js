/* Пальчиковая гимнастика: комплекс из 11 упражнений на тетрадном листе.
   Ребенок отмечает каждое упражнение кнопкой, прогресс сохраняется по коду ученика. */
window.FINGERS_HW = (function () {
  var EX = [
    { n: "«Пальчики здороваются»", d: "Кончиком большого пальца правой руки касайся кончиков всех остальных пальцев по очереди. Потом то же самое левой рукой, а потом двумя руками сразу.",
      p: [
        ["assets/homework/fingers/koltso-1.png?v=5", "Большой палец и указательный"],
        ["assets/homework/fingers/koltso-2.png?v=5", "Большой палец и средний"],
        ["assets/homework/fingers/koltso-3.png?v=5", "Большой палец и безымянный"],
        ["assets/homework/fingers/koltso-4.png?v=5", "Большой палец и мизинец"]
      ] },
    { n: "«Руки здороваются»", d: "Пальцы правой руки «здороваются» — по очереди касаются пальцев левой руки." },
    { n: "«В кулачок — 1»", d: "Поочерёдно собирай в кулак пальцы руки, начиная с большого. Делай правой, левой рукой и обеими руками.",
      p: [["assets/homework/fingers/vk1-open.png?v=7", "Ладонь раскрыта"],
          ["assets/homework/fingers/vk1-4.png?v=9", "Согнули большой палец"],
          ["assets/homework/fingers/vk1-3.png?v=11", "Согнули указательный"],
          ["assets/homework/fingers/vk1-2.png?v=9", "Согнули средний"],
          ["assets/homework/fingers/vk1-1.png?v=9", "Согнули мизинец — кулачок готов!"],
          ["assets/homework/fingers/fist-in.png?v=19", "Плотный кулачок: большой палец внутри"]] },
    { n: "«В кулачок — 2»", d: "Поочерёдно собирай в кулак пальцы, начиная с мизинца. Делай правой, левой рукой и обеими руками.",
      p: [["assets/homework/fingers/vk2-open.png?v=6", "Ладонь раскрыта"],
          ["assets/homework/fingers/vk2-4.png?v=9", "Согнули мизинец"],
          ["assets/homework/fingers/vk2-3.png?v=6", "Согнули безымянный"],
          ["assets/homework/fingers/vk2-2.png?v=6", "Согнули средний"],
          ["assets/homework/fingers/vk2-1.png?v=6", "Согнули указательный"],
          ["assets/homework/fingers/vk2-top.png?v=6", "Кулачок готов: большой палец сверху"]] },
    { n: "«Из кулачка — 1»", d: "Собери в кулак пальцы (большой палец наверху), а затем поочерёдно выпрямляй их, начиная с большого пальца. Делай правой, левой рукой и обеими руками.",
      p: [["assets/homework/fingers/vk2-top.png?v=6", "Старт: кулачок, большой палец сверху"],
          ["assets/homework/fingers/vk2-1.png?v=6", "Разогнули указательный"],
          ["assets/homework/fingers/vk2-2.png?v=6", "Разогнули средний"],
          ["assets/homework/fingers/vk2-3.png?v=6", "Разогнули безымянный"],
          ["assets/homework/fingers/vk2-4.png?v=6", "Разогнули мизинец"],
          ["assets/homework/fingers/vk2-open.png?v=6", "Ладонь раскрыта"]] },
    { n: "«Из кулачка — 2»", d: "Собери в кулак пальцы (большой палец — внутри кулака), а затем поочерёдно выпрямляй их, начиная с мизинца. Делай правой, левой рукой и обеими руками.",
      p: [["assets/homework/fingers/fist-in.png?v=19", "Старт: кулачок, большой палец внутри"],
          ["assets/homework/fingers/vk1-1.png?v=9", "Все четыре пальцы собраны"],
          ["assets/homework/fingers/vk1-2.png?v=9", "Выпрямили мизинец и безымянный"],
          ["assets/homework/fingers/vk1-3.png?v=11", "Выпрямили средний"],
          ["assets/homework/fingers/vk1-4.png?v=9", "Выпрямили указательный"],
          ["assets/homework/fingers/vk1-open.png?v=7", "Выпрямили большой палец — ладонь раскрыта"]] },
    { n: "«Коза»", d: "Выпрями указательный палец и мизинец, большой палец придерживает согнутые средний и безымянный пальцы. Делай правой, левой рукой и обеими руками.",
      p: [["assets/homework/fingers/koza.png?v=1", "Коза: указательный и мизинец вверх"]] },
    { n: "«Зайчик»", d: "Выпрями вверх указательный и средний пальцы, а кончики выпрямленных безымянного пальца и мизинца соедини с кончиком большого пальца.",
      p: [["assets/homework/fingers/zayac.png?v=3", "Зайчик: ушки вверх"]] },
    { n: "«Зайчик играет на барабане»", d: "Сделай «зайчика», а потом постукивай попеременно безымянным пальцем и мизинцем по большому пальцу, произнося: «бум-бум». Делай правой, левой рукой и обеими руками.",
      p: [["assets/homework/fingers/zayac-drum.png?v=1", "Зайчик стучит по барабану"],
          ["assets/homework/fingers/zayac-drum2.png?v=1", "Попеременно: безымянный и мизинец"]] },
    { n: "«Кошка»", d: "Выпрями вверх указательный палец и мизинец, а кончики выпрямленных среднего и безымянного пальцев соедини с кончиком большого пальца. Делай правой, левой рукой и обеими руками.",
      p: [["assets/homework/fingers/cat.png?v=1", "Кошка: коготки готовы"]] },
    { n: "«Кошка мяукает»", d: "Сделай «кошку», а потом разводи и своди средний и безымянный пальцы с большим пальцем, произнося: «мяу-мяу». Делай правой, левой рукой и обеими руками.",
      p: [["assets/homework/fingers/cat.png?v=1", "Кошка: коготки готовы"],
          ["assets/homework/fingers/cat-meow.png?v=1", "Кошка мяукает: пальчики двигаются"]] },
    { n: "«Мышка»", d: "Сделай «кошку», указательный палец и мизинец сильно согни, подведя их к среднему и безымянному пальцам. Делай правой, левой рукой и обеими руками.",
      p: [["assets/homework/fingers/mouse.png?v=1", "Мышка: пальчики согнуты"]] },
    { n: "«Мышка пищит»", d: "Сделай «мышку», а потом разводи и своди средний и безымянный пальцы с большим пальцем, произнося: «пи-пи-пи». Делай правой, левой рукой и обеими руками.",
      p: [["assets/homework/fingers/mouse.png?v=1", "Мышка: пальчики согнуты"],
          ["assets/homework/fingers/mouse-squeak.png?v=2", "Мышка пищит: пальчики двигаются"]] },
    { n: "«Лошадь скачет»", d: "Вытяни средний палец, остальные пальцы «скачут» по столу, цокая при этом языком.",
      p: [["assets/homework/fingers/horse.png?v=2", "Лошадка: копытца стучат"]] },
    { n: "«Улитка»", d: "Положи ладонь на стол, подними указательный и средний пальцы («усики улитки»). Делай правой, левой рукой и обеими руками.",
      p: [["assets/homework/fingers/snail-crawl.png?v=1", "Улитка: усики вверх"]] },
    { n: "«Улитка ползёт»", d: "Сделай «улитку», а потом медленно передвигай руку по столу, не приподнимая большой и безымянный пальцы, мизинец. Делай это правой, левой рукой и обеими руками.",
      p: [["assets/homework/fingers/snail-crawl-move.png?v=3", "Улитка ползёт по столу"]] },
    { n: "«Собака»", d: "Соедини указательный, средний и безымянный пальцы, большой палец подними вверх, мизинец опусти вниз (ладонь расположена ребром). Делай это правой, левой рукой и обеими руками.",
      p: [["assets/homework/fingers/dog.png?v=5", "Собачка: три пальца вместе, большой вверх, мизинец вниз"]] },
    { n: "«Собака лает»", d: "Сделай «собаку», и двигай мизинцем вверх (до безымянного пальца) — вниз, произнося: «гав-гав». Делай это правой, левой рукой и обеими руками.",
      p: [["assets/homework/fingers/dog-bark.png?v=2", "Собачка лает: хвостик вверх-вниз"]] },
    { n: "«Оса»", d: "Выпрями указательный палец (остальные пальцы придерживает большой палец) и вращай им по часовой стрелке и против часовой стрелки, произнося: «з-з-з». Делай это правой, левой рукой и обеими руками.",
      p: [["assets/homework/fingers/wasp1.png?v=1", "Оса: крылышко готово"],
          ["assets/homework/fingers/wasp2.png?v=1", "Оса летит по кругу"],
          ["assets/homework/fingers/wasp3.png?v=1", "Крылышко жужжит з-з-з"]] },
    { n: "«Человечек»", d: "Указательный и средний пальцы «ходят-бегают» по столу (остальные пальцы придерживает большой палец). Делай это правой, левой рукой и обеими руками.",
      p: [["assets/homework/fingers/person2.png?v=2", "Человечек стоит на пальчиках"],
          ["assets/homework/fingers/person1.png?v=2", "Человечек шагает"],
          ["assets/homework/fingers/person4.png?v=2", "Человечек бежит"],
          ["assets/homework/fingers/person3.png?v=2", "Человечек дошёл до цели"]] },
    { n: "«Пианино»", d: "Поочерёдно ставь пальцы на стол, не двигая кистью руки (начиная с большого пальца, идти до мизинца, потом обратно). Делай правой, левой и обеими руками одновременно.",
      p: [["assets/homework/fingers/piano1.png?v=1", "Пальчики на клавишах"],
          ["assets/homework/fingers/piano2.png?v=1", "Большой и указательный"],
          ["assets/homework/fingers/piano3.png?v=1", "Средний пальчик играет"],
          ["assets/homework/fingers/piano4.png?v=1", "Безымянный и мизинец"],
          ["assets/homework/fingers/piano5.png?v=1", "Все пальчики играют"]] },
    { n: "«Замок»", d: "Ладони рук прижать друг к другу, переплести пальцы.",
      p: [["assets/homework/fingers/zamok.png?v=8", "Замок: ладони вместе, пальцы переплетены"]] },
    { n: "«Ежик»", d: "Переплести пальцы обеих рук, а потом поднять их вверх.",
      p: [["assets/homework/fingers/ezhik1.png?v=8", "Ёжик: пальцы переплетены"],
          ["assets/homework/fingers/ezhik2.png?v=8", "Ёжик: поднял переплетённые пальцы вверх"]] },
    { n: "«Колечки»", d: "Работают две руки: сделай «кольцо» на левой руке между большим и указательным пальцами и удерживай его; последовательно касаться большим пальцем правой руки остальных пальцев с указательного до мизинца, пропуская пальцы в «кольцо» правой руки. Затем поменяй руки.",
      p: [["assets/homework/fingers/kol1.png?v=8", "Колечки: шаг 1"],
          ["assets/homework/fingers/kol2.png?v=8", "Колечки: шаг 2"],
          ["assets/homework/fingers/kol3.png?v=8", "Колечки: шаг 3"],
          ["assets/homework/fingers/kol4.png?v=8", "Колечки: шаг 4"]] },
    { n: "«Сложные колечки»", d: "Работают две руки одновременно и согласованно: последовательно делай «кольца» правой и левой рукой, пропуская их друг через дружку.",
      p: [["assets/homework/fingers/slo1.png?v=8", "Сложные колечки: шаг 1"],
          ["assets/homework/fingers/slo2.png?v=8", "Сложные колечки: шаг 2"],
          ["assets/homework/fingers/slo3.png?v=8", "Сложные колечки: шаг 3"],
          ["assets/homework/fingers/slo4.png?v=8", "Сложные колечки: шаг 4"]] },
    { b: true, n: "«Ладонь вверх — ладонь вниз»", d: "Положи ладонь на стол вниз, пальцы вместе. Теперь переверни ладонь вверх, не отрывая её от стола. Чередуй: вниз — вверх. Делай правой, левой рукой и обеими руками.",
      p: [["assets/homework/fingers/palm-down.png?v=1", "Ладонь лежит на столе вниз"],
          ["assets/homework/fingers/palm-up.png?v=1", "Ладонь перевернута вверх"]] },
    { b: true, n: "«Ухо — нос»", d: "Левой рукой взяться за кончик носа, правой — за противоположное ухо. Отпустить, хлопнуть в ладоши и поменять руки местами.",
      p: [["assets/homework/fingers/uhonos.png?v=8", "Ухо — нос: одна рука на носу, другая на ухе"],
          ["assets/homework/fingers/uhonos2.png?v=7", "Ухо — нос: меняем руки местами"]] },
    { b: true, n: "«Зайчик — колечко»", d: "На правой руке показать «Зайчика» (указательный и средний вверх), на левой — «Колечко» (большой и указательный соединены). По сигналу одновременно поменять позы между руками.",
      p: [["assets/homework/fingers/zayac.png?v=3", "Правая рука: «зайчик»"],
          ["assets/homework/fingers/koltso-1.png?v=5", "Левая рука: «колечко»"]] },
    { b: true, n: "«Коза — колечко»", d: "На правой руке показать «Козу» (указательный и мизинец вверх), на левой — «Колечко» (большой и указательный соединены). По сигналу одновременно поменять позы между руками.",
      p: [["assets/homework/fingers/koza.png?v=1", "Правая рука: «коза»"],
          ["assets/homework/fingers/koltso-1.png?v=5", "Левая рука: «колечко»"]] },
    { b: true, n: "«Зайчик — кулак»", d: "На правой руке показать «Зайчика» (указательный и средний вверх), на левой — кулак (большой палец сверху). По сигналу одновременно поменять позы между руками.",
      p: [["assets/homework/fingers/zayac.png?v=3", "Правая рука: «зайчик»"],
          ["assets/homework/fingers/vk2-top.png?v=6", "Левая рука: кулак"]] },
    { b: true, n: "«Коза — кулак»", d: "На правой руке показать «Козу» (указательный и мизинец вверх), на левой — кулак. По сигналу одновременно поменять позы между руками.",
      p: [["assets/homework/fingers/koza.png?v=1", "Правая рука: «коза»"],
          ["assets/homework/fingers/vk2-top.png?v=6", "Левая рука: кулак"]] },
    { b: true, n: "«Лайк — два пальца»", d: "На правой руке показать «Лайк» (большой палец вверх), на левой — два пальца (указательный и средний). По сигналу одновременно поменять позы между руками." },
    { b: true, n: "«Коза — лайк»", d: "На правой руке показать «Козу» (указательный и мизинец вверх), на левой — «Лайк» (большой палец вверх). По сигналу одновременно поменять позы между руками.",
      p: [["assets/homework/fingers/koza.png?v=1", "Правая рука: «коза»"],
          ["assets/homework/fingers/like.png?v=1", "Левая рука: «лайк»"]] },
    { b: true, n: "«Три пальца — мизинец»", d: "На правой руке показать три пальца (указательный, средний и мизинец), на левой — только мизинец. По сигналу одновременно поменять позы между руками." },
    { b: true, n: "«Лошадь — улитка»", d: "На правой руке показать «Лошадь» (средний палец вытянут, остальные пальцы «скачут»), на левой — «Улитку» (указательный и средний вверх, «усики»). По сигналу одновременно поменять позы между руками.",
      p: [["assets/homework/fingers/horse.png?v=2", "Правая рука: «лошадка»"],
          ["assets/homework/fingers/snail-crawl.png?v=1", "Левая рука: «улитка»"]] },
    { b: true, n: "«Кулак — ребро — ладонь»", d: "Три положения кисти на столе сменяют друг друга подряд. Сначала одной рукой, затем второй, потом двумя руками вместе, а на усложнении — со сдвигом на один шаг (правая ставит кулак, когда левая уже на ребре).",
      p: [["assets/homework/fingers/kulak-table.png?v=6", "Кулак на столе"],
          ["assets/homework/fingers/rebro.png?v=6", "Ребро на столе"],
          ["assets/homework/fingers/palm-down.png?v=1", "Ладонь на столе"]] },
    { b: true, n: "«Ладонь — кулак со сменой»", d: "Обе руки лежат на столе, но правая сжата в кулак, а левая раскрыта ладонью вниз. Одновременно менять обе руки, проговаривая нужный слог на каждое переключение.",
      p: [["assets/homework/fingers/fist-in.png?v=19", "Кулак: правая рука сжата"],
          ["assets/homework/fingers/palm-down.png?v=1", "Ладонь: левая рука раскрыта на столе"]] },

  ];
  var N = EX.length;
  var code = "";
  var built = false;
  var st = [];
  var book, stepLabel, progressLabel, list, rail;
  var NG = 7;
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
    if (i < 13) return 1;
    if (i < 27) return 2;
    if (i < 37) return 3;
    return 4;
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
      try {
        var g0 = parseInt(sessionStorage.getItem("florko_fq_g_" + code) || "1", 10);
        if (g0 >= 1 && g0 <= NG) curG = g0; else curG = 1;
      } catch (e) { curG = 1; }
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
              try { sessionStorage.setItem("florko_fq_g_" + code, String(curG)); } catch (e) {}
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
