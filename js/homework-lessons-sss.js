/* ============ Блок «Лексическая тема» (hwPanel7): пособие Е. Н. Четверушкиной ============ */
(function () {
  var root = document.getElementById("sssTasks");
  var stickersBox = document.getElementById("sssStickers");
  var lesson = document.getElementById("sssLesson");
  var pending = document.getElementById("sssPending");
  var titleEl = document.getElementById("sssTitle");
  if (!root || !stickersBox) return;
  var IMG = "assets/homework/sss/";
  function zp(w) { return '<i class="zpop" data-c="1"><b>' + w + "</b></i>"; }
  function fig(src, cap) {
    return '<figure class="sss-fig"><img src="' + IMG + src + '?v=1" alt="' + cap + '" loading="lazy"><figcaption>' + cap + "</figcaption></figure>";
  }
  var T1 = [];
  window.SSS_BUILD_T1 = function () { return T1; };
  var READY = { 1: "Первые слова: хлопки, «один — много», словоизменение, чистоговорки",
    2: "«Один — много» с -и, детеныши, глаголы, чьи вещи, чистоговорки",
    3: "«Много — один», счёт от 1 до 5, «наоборот», описание слов",
    4: "Слова 4-го типа: слоги, «добавь звук», «ласково», «один предмет», загадки" };
  function taskCard(item, i) {
    var mark = item.h.indexOf("sss-mark") > -1 ? "" :
      '<div class="sss-mark"><button type="button" class="btn btn--tiny sss-reset">Заново</button><span class="sss-v sss-v--ok" data-mark="ok">Удалось</span><span class="sss-v sss-v--try" data-mark="try">Тренируемся</span></div>';
    return '<article class="l8-task" data-l8="' + (i + 1) + '"><div class="l8-task__body">' +
      '<div class="l8-task__head"><span class="l8-task__num">' + (i + 1) + "</span>" +
      '<p class="l8-task__name">' + item.name + "</p></div>" +
      '<div class="l8-speech">' + item.h + "</div>" + mark + "</div></article>";
  }
  function show(n, txt) {
    var isReady = !!READY[n];
    if (txt === undefined) {
      try { txt = localStorage.getItem("florko_sss_txt") === "1" && !!TEXTLESSONS[n]; } catch (e) { txt = false; }
    }
    if (!TEXTLESSONS[n]) txt = false;
    if (lesson) lesson.hidden = !isReady;
    if (pending) {
      pending.hidden = isReady;
      var pt = document.getElementById("sssPendingTitle");
      if (pt) pt.textContent = "Задание " + n;
    }
    if (titleEl) titleEl.textContent = "Задание " + n + (READY[n] ? (txt ? " — текстовая версия" : " — " + READY[n]) : "");
    if (isReady) renderTasks(n, txt);
    Array.prototype.forEach.call(stickersBox.children, function (b) {
      var on = parseInt(b.getAttribute("data-sss"), 10) === n && !txt;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-selected", on ? "true" : "false");
    });
    var helpBox = document.getElementById("sssHelpers");
    if (helpBox) Array.prototype.forEach.call(helpBox.children, function (b) {
      var on = parseInt(b.getAttribute("data-sss"), 10) === n && txt;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-selected", on ? "true" : "false");
    });
    try {
      localStorage.setItem("florko_sss_task", String(n));
      localStorage.setItem("florko_sss_txt", txt ? "1" : "0");
    } catch (e) {}
  }
  /* стикеры 1–14 */
  var html = "";
  for (var n = 1; n <= 14; n++) {
    html += '<button type="button" class="zst ' + (READY[n] ? "sss-on" : "sss-soon") + '" data-sss="' + n + '" role="tab" aria-selected="false"' +
      (READY[n] ? "" : ' title="Скоро: материалы готовятся"') + ">" + n + "</button>";
  }
  stickersBox.innerHTML = html;
  stickersBox.addEventListener("click", function (e) {
    var b = e.target.closest("button[data-sss]");
    if (!b) return;
    var lexB = document.getElementById("sssLex");
    if (lexB && !lexB.hidden) setPlaque(false);
    show(parseInt(b.getAttribute("data-sss"), 10), false);
  });
  /* мини-стикеры-помощники: тот же номер, текстовая версия без картинок */
  var HELPERS = {};
  if (window.SSS_LESSON1) HELPERS[1] = true;
  (function () {
    var hb = document.getElementById("sssHelpers");
    if (!hb) return;
    var hh = "";
    Object.keys(HELPERS).forEach(function (k) {
      hh += '<button type="button" class="zst sss-help" data-sss="' + k + '" role="tab" aria-selected="false" title="Текстовая версия без картинок">' + k + "</button>";
    });
    hb.innerHTML = hh;
    hb.addEventListener("click", function (e) {
      var b = e.target.closest("button[data-sss]");
      if (!b) return;
      var lexB = document.getElementById("sssLex");
      if (lexB && !lexB.hidden) setPlaque(false);
      show(parseInt(b.getAttribute("data-sss"), 10), true);
    });
  })();
  /* плашки: Лексическая тема (заглушка) / Развитие речи */
  function setPlaque(lex) {
    try { localStorage.setItem("florko_hw7_plaque", lex ? "lex" : "rech"); } catch (e) {}
    var pLex = document.getElementById("sssPlaqueLex");
    var pRech = document.getElementById("sssPlaqueRech");
    var lexB = document.getElementById("sssLex");
    if (pLex) { pLex.classList.toggle("is-active", lex); pLex.setAttribute("aria-pressed", lex ? "true" : "false"); }
    if (pRech) { pRech.classList.toggle("is-active", !lex); pRech.setAttribute("aria-pressed", lex ? "false" : "true"); }
    if (lexB) lexB.hidden = !lex;
    var gSss = document.getElementById("sssRailGroup");
    var gLex = document.getElementById("lexRailGroup");
    if (gSss) gSss.hidden = lex;
    if (gLex) gLex.hidden = !lex;
    if (lex) { if (lesson) lesson.hidden = true; if (pending) pending.hidden = true; }
    else {
      var saved = 1;
      try { saved = parseInt(localStorage.getItem("florko_sss_task"), 10) || 1; } catch (e) {}
      show(saved);
    }
  }
  (function () {
    var pLex = document.getElementById("sssPlaqueLex");
    var pRech = document.getElementById("sssPlaqueRech");
    if (pLex) pLex.addEventListener("click", function () { setPlaque(true); });
    if (pRech) pRech.addEventListener("click", function () { setPlaque(false); });
    try {
      var saved7 = localStorage.getItem("florko_hw7_plaque");
      if (saved7 === "lex" && pLex && !pLex.classList.contains("is-active")) setPlaque(true);
    } catch (e) {}
    var pBtn = document.getElementById("hwPrint7");
    if (pBtn) pBtn.addEventListener("click", function () { window.print(); });
    var pBtn6 = document.getElementById("hwPrint6");
    if (pBtn6) pBtn6.addEventListener("click", function () { window.print(); });
    function printText() {
      document.body.classList.add("print-text");
      window.print();
      setTimeout(function () { document.body.classList.remove("print-text"); }, 600);
    }
    var pt7 = document.getElementById("hwPrintT7");
    if (pt7) pt7.addEventListener("click", printText);
    var pt6 = document.getElementById("hwPrintT6");
    if (pt6) pt6.addEventListener("click", printText);
  })();
  /* рейка лексической темы: Арбекова 4-5 / 5-6 / 6-7 + мини-стикеры тем */
  (function () {
    var box = document.getElementById("lexStickers");
    var minis = document.getElementById("lexMinis");
    if (!box || !minis) return;
    var BOOKS = ["4-5", "5-6", "6-7"];
    var TOPICS = ["Зимующие птицы", "Овощи", "Фрукты", "Одежда", "Игрушки"];
    var st = { b: BOOKS[0], t: TOPICS[0] };
    try {
      var raw = JSON.parse(localStorage.getItem("florko_lex") || "null");
      if (raw && BOOKS.indexOf(raw.b) > -1 && TOPICS.indexOf(raw.t) > -1) st = raw;
    } catch (e) {}
    var A = "assets/homework/lex-zim/";
    function img(n, w, cap) {
      return '<figure class="lexb-img"><img src="' + A + n + '.png?v=1" alt="' + cap + '" loading="lazy">' +
             (cap ? '<figcaption>' + cap + "</figcaption>" : "") + "</figure>";
    }
    function zimHtml() {
      return '<div class="lexb">' +
        '<div class="lexb-task"><span class="lexb-num">1</span><p class="lexb-txt">Это зимующие птицы. Назови их. (<i>Синица, голубь, ворона, воробей.</i>) Рассмотри символы внизу и расскажи о строении и цвете оперения каждой птицы.</p>' +
        '<div class="lexb-row">' + img("sinica", 0, "Синица") + img("golub", 0, "Голубь") + img("vorona", 0, "Ворона") + img("vorobey", 0, "Воробей") + "</div>" +
        '<div class="lexb-symbols"><figure class="lexb-img"><img src="' + A + 'stroenie.png?v=1" alt="Символ: строение" loading="lazy"><figcaption>Строение</figcaption></figure>' +
        '<figure class="lexb-img"><img src="' + A + 'cveta.png?v=1" alt="Символ: цвет оперения" loading="lazy"><figcaption>Цвет оперения</figcaption></figure></div></div>' +
        '<div class="lexb-task"><span class="lexb-num">2</span><p class="lexb-txt">Составь предложения о зимующих птицах по образцу: <i>У синицы маленькая чёрная голова с белыми щёчками, жёлтая грудка, чёрный хвост, два пёстрых крыла и две серые лапки.</i></p></div>' +
        '<div class="lexb-task"><span class="lexb-num">3</span><p class="lexb-txt">Послушай рассказ: <i>«Однажды зимой Ваня вместе с папой решили прогуляться по заснеженному парку. В парке было много зимующих птиц. Ваня и папа подошли к кормушке и насыпали в неё семечки и хлебные крошки. К кормушке подлетали разные птички и с удовольствием клевали угощение»</i>.</p></div>' +
        '<div class="lexb-task"><span class="lexb-num">4</span><p class="lexb-txt">Рассмотри опорные картинки и составь по ним пересказ.</p>' +
        '<div class="lexb-chain"><div class="lexb-col">' + img("deti", 0, "") + img("park", 0, "") + img("kormushka", 0, "") + img("korm-semena", 0, "") + "</div>" +
        '<div class="lexb-col">' + img("park", 0, "") + img("pticy-korm", 0, "") + img("semena", 0, "") + img("pticy-korm", 0, "") + "</div></div></div>" +
        '<div class="lexb-task"><span class="lexb-num">5</span><p class="lexb-txt">«Отгадай загадки». По картинкам-подсказкам «прочитай» загадку снегиря. Образец: <i>У этой птицы чёрная голова, бело-чёрные крылья и длинный чёрный хвост.</i> Соедини линию каждой загадки с картинкой-отгадкой.</p>' +
        '<div class="lexb-row">' + img("snegir", 0, "Снегирь") + img("golub", 0, "Голубь") + img("soroka", 0, "Сорока") + img("sinica", 0, "Синица") + "</div></div>" +
        "</div>";
    }
    function paint() {
      Array.prototype.forEach.call(box.children, function (b) {
        var on = b.getAttribute("data-lb") === st.b;
        b.classList.toggle("is-active", on);
        b.setAttribute("aria-selected", on ? "true" : "false");
      });
      Array.prototype.forEach.call(minis.children, function (b) {
        var on = b.getAttribute("data-lt") === st.t;
        b.classList.toggle("is-active", on);
        b.setAttribute("aria-selected", on ? "true" : "false");
      });
      var tt = document.getElementById("sssLexTitle");
      var tx = document.getElementById("sssLexText");
      if (tt) tt.textContent = "Арбекова " + st.b + " · " + st.t;
      if (tx) {
        if (st.t === "Зимующие птицы") { tx.className = "lexb-wrap"; tx.innerHTML = zimHtml(); }
        else { tx.className = "l8-pending"; tx.textContent = "Отдыхаем — пособие «" + st.t + "» (" + st.b + ") появится здесь позже."; }
      }
    }
    box.innerHTML = '<span class="lex-cap">Пособие</span>' + BOOKS.map(function (b) {
      return '<button type="button" class="zst sss-soon" data-lb="' + b + '" role="tab" aria-selected="false">Арбекова ' + b + "</button>";
    }).join("");
    minis.innerHTML = '<span class="lex-cap">Тема</span>' + TOPICS.map(function (t) {
      return '<button type="button" class="zst sss-soon" data-lt="' + t + '" role="tab" aria-selected="false">' + t + "</button>";
    }).join("");
    box.addEventListener("click", function (e) {
      var b = e.target.closest("button[data-lb]");
      if (!b) return;
      st.b = b.getAttribute("data-lb");
      try { localStorage.setItem("florko_lex", JSON.stringify(st)); } catch (err) {}
      paint();
    });
    minis.addEventListener("click", function (e) {
      var b = e.target.closest("button[data-lt]");
      if (!b) return;
      st.t = b.getAttribute("data-lt");
      try { localStorage.setItem("florko_lex", JSON.stringify(st)); } catch (err) {}
      paint();
    });
    paint();
  })();
  /* счётная таблица 1–5: фишки встают в клеточки, стрелки ← → двигают фишку */
  var cnt5Active = null;
  function cnt5SetActive(chip) {
    if (cnt5Active) cnt5Active.classList.remove("is-active");
    cnt5Active = chip;
    if (chip) chip.classList.add("is-active");
  }
  function cnt5Sync(board) {
    var filled = board.querySelectorAll(".sss-cnt5__slot > .sss-cnt5__chip").length;
    board.classList.toggle("is-done", filled === 5);
  }
  if (root) root.addEventListener("click", function (e) {
    var chip = e.target.closest(".sss-cnt5__chip");
    if (!chip) return;
    var board = chip.closest(".sss-cnt5");
    if (!board) return;
    if (chip.parentNode.classList.contains("sss-cnt5__slot")) {
      board.querySelector(".sss-cnt5__tray").appendChild(chip);
      cnt5SetActive(null);
    } else {
      var slots = board.querySelectorAll(".sss-cnt5__slot");
      for (var i = 0; i < slots.length; i++) {
        if (!slots[i].firstChild) { slots[i].appendChild(chip); break; }
      }
      cnt5SetActive(chip);
    }
    cnt5Sync(board);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    if (!cnt5Active || !document.body.contains(cnt5Active)) return;
    var board = cnt5Active.closest(".sss-cnt5");
    if (!board || !board.classList.contains("sss-cnt5")) return;
    var slots = board.querySelectorAll(".sss-cnt5__slot");
    var idx = -1;
    for (var i = 0; i < slots.length; i++) {
      if (slots[i].firstChild === cnt5Active) { idx = i; break; }
    }
    if (idx === -1) return;
    if (e.key === "ArrowRight") {
      if (idx === 4) {
        board.querySelector(".sss-cnt5__tray").appendChild(cnt5Active);
        board.classList.add("is-done");
        cnt5SetActive(null);
      } else if (!slots[idx + 1].firstChild) slots[idx + 1].appendChild(cnt5Active);
    }
    else if (e.key === "ArrowLeft") {
      if (idx > 0 && !slots[idx - 1].firstChild) slots[idx - 1].appendChild(cnt5Active);
      else if (idx === 0) board.querySelector(".sss-cnt5__tray").appendChild(cnt5Active);
    }
    e.preventDefault();
    if (e.key === "ArrowLeft") cnt5Sync(board);
  });
  /* окошки с ответом */
  function setVerdict(card) {
    if (!card) return;
    var vOk = card.querySelector(".sss-v--ok"), vTry = card.querySelector(".sss-v--try");
    if (!vOk || !vTry) return;
    var total = card.querySelectorAll(".sss-step").length + card.querySelectorAll(".sss-ring").length + card.querySelectorAll(".sss-fix").length + card.querySelectorAll(".zpop[data-c]").length + card.querySelectorAll(".sss-gift").length + card.querySelectorAll(".sss-cnt5").length + card.querySelectorAll(".sss-riddle").length + card.querySelectorAll(".sss-odd").length + card.querySelectorAll(".sss-syl").length + card.querySelectorAll(".sss-mem").length;
    var done = card.querySelectorAll(".sss-step.is-ok").length + card.querySelectorAll(".sss-ring.is-done").length + card.querySelectorAll(".sss-fix.is-fixed").length + card.querySelectorAll(".zpop[data-c].is-open").length + card.querySelectorAll(".sss-gift.is-done").length + card.querySelectorAll(".sss-cnt5.is-done").length + card.querySelectorAll(".sss-riddle.is-open").length + card.querySelectorAll(".sss-odd.is-done").length + card.querySelectorAll(".sss-syl.is-done").length + card.querySelectorAll(".sss-mem.is-ok").length;
    var autoOk = total > 0 && done === total;
    var autoTry = done > 0 && done < total;
    var okOn = card.classList.contains("m-ok") || autoOk;
    vOk.classList.toggle("is-on", okOn);
    vTry.classList.toggle("is-on", !okOn && (card.classList.contains("m-try") || autoTry));
  }
  root.addEventListener("click", function (e) {
    var om = e.target.closest(".sss-om-card");
    if (om) {
      om.classList.toggle("is-many");
      var zo = om.querySelector(".zpop[data-c]");
      if (zo) zo.classList.toggle("is-open", om.classList.contains("is-many"));
      setVerdict(om.closest(".l8-task"));
      return;
    }
    var rd = e.target.closest(".sss-riddle");
    if (rd) { rd.classList.toggle("is-open"); setVerdict(rd.closest(".l8-task")); return; }
    var mm = e.target.closest(".sss-mem");
    if (mm) { mm.classList.toggle("is-ok"); setVerdict(mm.closest(".l8-task")); return; }
    var oi = e.target.closest(".sss-odd__i");
    if (oi) {
      var orow = oi.closest(".sss-odd");
      if (!orow || orow.classList.contains("is-done")) return;
      if (oi.getAttribute("data-k") === orow.getAttribute("data-x")) { oi.classList.add("is-ok"); orow.classList.add("is-done"); }
      else { oi.classList.add("is-wrong"); setTimeout(function () { oi.classList.remove("is-wrong"); }, 600); }
      setVerdict(orow.closest(".l8-task"));
      return;
    }
    var sn = e.target.closest(".sss-syl__n");
    if (sn) {
      var srow = sn.closest(".sss-syl");
      if (!srow || srow.classList.contains("is-done")) return;
      if (sn.getAttribute("data-n") === srow.getAttribute("data-n")) { srow.classList.add("is-done"); sn.classList.add("is-ok"); }
      else { sn.classList.add("is-wrong"); setTimeout(function () { sn.classList.remove("is-wrong"); }, 600); }
      setVerdict(srow.closest(".l8-task"));
      return;
    }
    var z = e.target.closest(".zpop[data-c]");
    if (z) { z.classList.toggle("is-open"); setVerdict(z.closest(".l8-task")); return; }
    var v = e.target.closest(".sss-v[data-mark]");
    if (v) {
      var vc = v.closest(".l8-task");
      if (vc) {
        var isOk = v.getAttribute("data-mark") === "ok";
        vc.classList.toggle("m-ok", isOk && !vc.classList.contains("m-ok"));
        vc.classList.toggle("m-try", !isOk && !vc.classList.contains("m-try"));
        if (isOk && vc.classList.contains("m-ok")) vc.classList.remove("m-try");
        if (!isOk && vc.classList.contains("m-try")) vc.classList.remove("m-ok");
        setVerdict(vc);
      }
      return;
    }
    var fx = e.target.closest(".sss-fix");
    if (fx) { fx.classList.toggle("is-fixed"); setVerdict(fx.closest(".l8-task")); return; }
    var rs = e.target.closest(".sss-reset");
    if (rs) {
      var card = rs.closest(".l8-task");
      if (card) {
        var marked = card.querySelectorAll(".is-fixed, .is-ok, .is-cut, .is-cur, .is-locked, .is-ready, .is-done, .zpop.is-open, .sss-riddle.is-open, .is-many");
        Array.prototype.forEach.call(marked, function (el) { el.classList.remove("is-fixed", "is-ok", "is-cut", "is-cur", "is-locked", "is-ready", "is-done", "is-open", "is-many"); });
        card.classList.remove("m-ok", "m-try");
        Array.prototype.forEach.call(card.querySelectorAll(".sss-cnt5__slot > .sss-cnt5__chip"), function (ch) {
          var b = ch.closest(".sss-cnt5");
          if (b) b.querySelector(".sss-cnt5__tray").appendChild(ch);
        });
        if (card._chainCtl) card._chainCtl.reset();
        if (card._ringCtl) card._ringCtl.reset();
        if (card._giftCtl) card._giftCtl.reset();
        setVerdict(card);
      }
    }
  });
  function enhance(scope) {
    Array.prototype.forEach.call(scope.querySelectorAll(".sss-lines"), function (el) {
      var frag = document.createDocumentFragment(), run = [];
      function flushRun() {
        var hasText = run.some(function (n) { return n.nodeType === 3 && /\S/.test(n.nodeValue); });
        if (hasText) {
          var s = document.createElement("span"); s.className = "sss-w";
          run.forEach(function (n) { s.appendChild(n); });
          frag.appendChild(s);
        } else { run.forEach(function (n) { frag.appendChild(n); }); }
        run = [];
      }
      [].slice.call(el.childNodes).forEach(function (n) {
        if (n.nodeName === "BR") { flushRun(); frag.appendChild(n); }
        else if (n.nodeType === 3 || (n.nodeType === 1 && n.classList.contains("zpop"))) { run.push(n); }
        else { flushRun(); frag.appendChild(n); }
      });
      flushRun();
      el.appendChild(frag);
    });
    Array.prototype.forEach.call(scope.querySelectorAll(".sss-sent"), function (el) {
      var frag = document.createDocumentFragment();
      [].slice.call(el.childNodes).forEach(function (n) {
        if (n.nodeType === 3) {
          n.nodeValue.split(/(\s+)/).forEach(function (piece) {
            if (!piece) return;
            if (/^\s+$/.test(piece)) { frag.appendChild(document.createTextNode(piece)); return; }
            var s = document.createElement("span"); s.className = "sss-w"; s.textContent = piece;
            frag.appendChild(s); frag.appendChild(document.createTextNode(" "));
          });
        } else frag.appendChild(n);
      });
      el.appendChild(frag);
    });
    function wrapWordsIn(el) {
      [].slice.call(el.childNodes).forEach(function (n) {
        if (n.nodeType !== 3) return;
        var frag = document.createDocumentFragment();
        n.nodeValue.split(/(\s+)/).forEach(function (piece) {
          if (!piece) return;
          if (/^\s+$/.test(piece)) { frag.appendChild(document.createTextNode(piece)); return; }
          if (/[а-яёА-ЯЁ0-9]/i.test(piece)) { var s = document.createElement("span"); s.className = "sss-w"; s.textContent = piece; frag.appendChild(s); }
          else frag.appendChild(document.createTextNode(piece));
        });
        el.replaceChild(frag, n);
      });
    }
    Array.prototype.forEach.call(scope.querySelectorAll(".sss-say, .sss-say > div"), function (el) {
      wrapWordsIn(el);
    });
  }
  function initChains(scope) {
    Array.prototype.forEach.call(scope.querySelectorAll(".sss-chains"), function (box) {
      var chainEls = [].slice.call(box.querySelectorAll(".sss-chain"));
      var chains = chainEls.map(function (ch) { return [].slice.call(ch.querySelectorAll(".sss-step")); });
      var card = box.closest(".l8-task");
      var st = { t: 0, i: 0, vis: {} };
      function vk(t, i) { return t + ":" + i; }
      function paint() {
        chains.forEach(function (steps, t) {
          steps.forEach(function (s, i) {
            s.classList.toggle("is-ok", !!st.vis[vk(t, i)]);
            s.classList.toggle("is-cur", t === st.t && i === st.i);
          });
        });
        setVerdict(card);
      }
      function focusCur() { chains[st.t][st.i].focus(); }
      function right() { st.vis[vk(st.t, st.i)] = 1; if (st.i < chains[st.t].length - 1) st.i++; paint(); focusCur(); }
      function left() { if (st.i > 0) st.i--; paint(); focusCur(); }
      function down() {
        var last = chains[st.t].length - 1;
        if (st.i !== last) return;
        st.vis[vk(st.t, last)] = 1;
        if (st.t < chains.length - 1) { st.t++; st.i = 0; paint(); focusCur(); }
      }
      function up() { if (st.t > 0) { st.t--; st.i = 0; paint(); focusCur(); } }
      box.addEventListener("click", function (e) {
        var b = e.target.closest(".sss-step");
        if (!b) return;
        for (var t = 0; t < chains.length; t++) {
          var idx = chains[t].indexOf(b);
          if (idx > -1) {
            for (var j = 0; j < idx; j++) st.vis[vk(t, j)] = 1;
            st.t = t; st.i = idx; paint();
          }
        }
      });
      box.addEventListener("keydown", function (e) {
        if (["ArrowRight", "ArrowLeft", "ArrowDown", "ArrowUp"].indexOf(e.key) === -1) return;
        e.stopPropagation();
        if (e.key === "ArrowRight") { e.preventDefault(); right(); }
        else if (e.key === "ArrowLeft") { e.preventDefault(); left(); }
        else if (e.key === "ArrowDown") { e.preventDefault(); down(); }
        else if (e.key === "ArrowUp") { e.preventDefault(); up(); }
      });
      if (card) card._chainCtl = { reset: function () { st = { t: 0, i: 0, vis: {} }; paint(); } };
      paint();
    });
  }
  function initRings(scope) {
    var ctls = [];
    Array.prototype.forEach.call(scope.querySelectorAll(".sss-ring"), function (box) {
      var items = [].slice.call(box.querySelectorAll(".sss-ring__item"));
      var center = box.querySelector(".sss-ring__center");
      var phrase = box.nextElementSibling && box.nextElementSibling.hasAttribute("data-phrase") ? box.nextElementSibling : null;
      var who = box.getAttribute("data-who") || "";
      var st = { on: false, i: 0, vis: {} };
      function word(i) { var c = items[i].querySelector(".sss-ring__cap"); return c ? c.textContent : ""; }
      function setPhrase() {
        if (!phrase) return;
        if (!st.on) { phrase.textContent = "Нажми на " + who + " — и по стрелкам говори: «У " + who.replace("е", "ы") + " …»"; return; }
        if (Object.keys(st.vis).length >= items.length) { phrase.textContent = "Молодец! Вся фраза собрана."; return; }
        phrase.textContent = "У " + who.replace("е", "ы") + " — " + word(st.i);
      }
      function paint() {
        center.classList.toggle("is-ok", st.on);
        center.classList.toggle("is-ready", !st.on);
        items.forEach(function (b, i) {
          b.classList.toggle("is-ok", !!st.vis[i]);
          b.classList.toggle("is-cur", st.on && i === st.i);
        });
        box.classList.toggle("is-done", st.on && Object.keys(st.vis).length >= items.length);
        setPhrase();
        setVerdict(box.closest(".l8-task"));
      }
      function mark(i) { for (var j = 0; j <= i; j++) st.vis[j] = 1; }
      function move(d) {
        if (!st.on) return;
        var n = st.i + d;
        if (n < 0 || n >= items.length) return;
        mark(Math.max(st.i, 0));
        st.i = n; mark(n); paint(); items[n].focus();
      }
      center.addEventListener("click", function () { st.on = true; st.i = 0; mark(0); paint(); items[0].focus(); });
      box.addEventListener("click", function (e) {
        var b = e.target.closest(".sss-ring__item");
        if (!b || !st.on) return;
        var idx = items.indexOf(b);
        if (idx > Math.max.apply(null, Object.keys(st.vis).map(Number).concat([0])) + 1) return;
        mark(idx); st.i = idx; paint();
      });
      box.addEventListener("keydown", function (e) {
        if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
        e.stopPropagation();
        if (e.key === "ArrowRight") { e.preventDefault(); move(1); }
        else if (e.key === "ArrowLeft") { e.preventDefault(); move(-1); }
      });
      var ctlObj = { reset: function () { st = { on: false, i: 0, vis: {} }; paint(); } };
      var task = box.closest(".l8-task");
      if (task) {
        if (!task._ringCtl) { task._ringCtl = { list: [], reset: function () { this.list.forEach(function (r) { r.reset(); }); } }; }
        task._ringCtl.list.push(ctlObj);
      }
      paint();
    });
  }
  function initGifts(scope) {
    Array.prototype.forEach.call(scope.querySelectorAll(".sss-gift"), function (box) {
      var face = box.querySelector(".sss-gift__face");
      var log = box.querySelector(".sss-gift__log");
      var items = [].slice.call(box.querySelectorAll(".sss-gift__item"));
      var who = box.getAttribute("data-gen") || "";
      var name = box.getAttribute("data-name") || "";
      var f = box.getAttribute("data-f") === "1";
      var pos = f ? "её" : "его";
      var st = { on: false, got: {}, found: 0, lostNow: null };
      function words() { return items.map(function (b) { return b.getAttribute("data-w"); }); }
      function hideRandom() {
        var pool = items.filter(function (b) { return !b.classList.contains("is-found"); });
        if (!pool.length) { return; }
        var b = pool[Math.floor(Math.random() * pool.length)];
        b.classList.add("is-lost");
        st.lostNow = b;
        log.textContent = "Ой! У " + name + " что-то пропало. Куда смотрим?";
      }
      function paint() {
        face.classList.toggle("is-on", st.on);
        setVerdict(box.closest(".l8-task"));
      }
      face.addEventListener("click", function () {
        if (st.on) return;
        st.on = true; paint();
        log.textContent = name + " ждёт! Нажимай на " + pos + " вещи и говори: «У " + who + " …»";
      });
      box.addEventListener("click", function (e) {
        var b = e.target.closest(".sss-gift__item");
        if (!b) return;
        if (b.classList.contains("is-lost")) {
          b.classList.remove("is-lost");
          b.classList.add("is-found");
          st.found++;
          st.lostNow = null;
          var w = b.getAttribute("data-w");
          log.textContent = "Нашли! " + name + " " + (f ? "потеряла" : "потерял") + " «" + w + "», а теперь она снова тут. Скажи: «У " + who + " " + w + "».";
          if (st.found >= 3) {
            box.classList.add("is-done");
            log.textContent = "Все потеряшки найдены — " + name + " " + (f ? "довольна" : "доволен") + "!";
          } else {
            setTimeout(hideRandom, 900);
          }
          paint();
          return;
        }
        if (!st.on) { log.textContent = "Сначала нажми на " + name + " в центре!"; return; }
        if (b.classList.contains("is-ok") || b.classList.contains("is-lost")) return;
        b.classList.add("is-ok");
        st.got[w = b.getAttribute("data-w")] = 1;
        var n = Object.keys(st.got).length;
        log.textContent = "У " + who + " — " + w + ". Собрано " + n + " из " + items.length + ".";
        if (n === items.length) {
          log.textContent = name + " " + (f ? "собрала" : "собрал") + " все вещи! Теперь будь внимательным: начнём искать потеряшки…";
          setTimeout(hideRandom, 1200);
        }
        paint();
      });
      if (box.closest(".l8-task")) {
        var task = box.closest(".l8-task");
        if (!task._giftCtl) { task._giftCtl = { list: [], reset: function () { this.list.forEach(function (r) { r.reset(); }); } }; }
        task._giftCtl.list.push({ reset: function () {
          st = { on: false, got: {}, found: 0, lostNow: null };
          items.forEach(function (b) { b.classList.remove("is-ok", "is-lost", "is-found"); });
          box.classList.remove("is-done");
          log.textContent = "Нажми на " + name + " — и начинай собирать " + pos + " вещи.";
          paint();
        } });
      }
      paint();
    });
  }
  /* липкая правая колонка стикеров, как в блоке «Звук» */
  (function () {
    var rail = document.querySelector("#hwPanel7 .z-rail");
    var p7 = document.getElementById("hwPanel7");
    if (!rail || !p7) return;
    function railSync() {
      if (p7.hidden) { rail.style.visibility = "hidden"; return; }
      var pr = p7.getBoundingClientRect();
      if (pr.width === 0) { rail.style.visibility = "hidden"; return; }
      rail.style.visibility = "";
      rail.style.position = "fixed";
      rail.style.zIndex = "6";
      rail.style.left = Math.round(pr.right - 196) + "px";
      rail.style.top = Math.max(Math.round(pr.top), -2) + "px";
    }
    window.addEventListener("scroll", railSync, { passive: true });
    window.addEventListener("resize", railSync);
    if (window.MutationObserver) { new MutationObserver(railSync).observe(p7, { attributes: true, attributeFilter: ["hidden"] }); }
    railSync();
  })();
  /* контент занятий */
  var LESSONS = { 1: T1 };
  T1.push.apply(T1, window.SSS_LESSON1(zp, fig));
  if (window.SSS_LESSON1_GAMES) T1.push.apply(T1, window.SSS_LESSON1_GAMES());
  if (window.SSS_LESSON2) {
    var T2 = [];
    T2.push.apply(T2, window.SSS_LESSON2(zp));
    LESSONS[2] = T2;
  }
  if (window.SSS_LESSON3) {
    var T3 = [];
    T3.push.apply(T3, window.SSS_LESSON3(zp));
    LESSONS[3] = T3;
  }
  if (window.SSS_LESSON4) {
    var T4 = [];
    T4.push.apply(T4, window.SSS_LESSON4(zp));
    LESSONS[4] = T4;
  }
  /* текстовые версии занятий (для мини-стикера-помощника): без картинок */
  var TEXTLESSONS = {};
  function makeText(arr) {
    var out = [];
    arr.forEach(function (it) {
      if (it.name.indexOf("Гостинец") > -1) return;
      var h = it.h
        .replace(/<img[^>]*>/g, "")
        .replace(/<div class="sss-zoo">[\s\S]*?<\/div>/g, "")
        .replace(/Нажми на карточку — картинка умножится! /g, "")
        .replace(/<div class="l8-chips">[\s\S]*?<\/div>/g,
          '<div class="l8-cols l8-cols--3"><div>ива<br>ноги<br>ухо</div><div>дыня<br>губы<br>мыло</div><div>муха<br>духи<br>лото · вата</div></div>');
      out.push({ name: it.name, h: h });
    });
    return out;
  }
  if (LESSONS[1]) TEXTLESSONS[1] = makeText(LESSONS[1]);
  var shown = 0;
  function renderTasks(n, txt) {
    var src = txt && TEXTLESSONS[n] ? TEXTLESSONS : LESSONS;
    if (!src[n] || shown === (n + (txt ? "t" : ""))) return;
    shown = n + (txt ? "t" : "");
    root.innerHTML = src[n].map(taskCard).join("");
    initChains(root);
    initRings(root);
    initGifts(root);
    if (sssNav && sssNav.rebuild) sssNav.rebuild();
  }
  var sssCtl = {
    setAuto: function (n, v) {
      var row = document.querySelector('#sssTasks .l8-task[data-l8="' + n + '"]');
      if (!row) return;
      if (v === "ok") { row.classList.add("m-ok"); row.classList.remove("m-try"); }
      else if (v === "try") { row.classList.add("m-try"); row.classList.remove("m-ok"); }
      else { row.classList.remove("m-ok", "m-try"); }
      setVerdict(row);
    }
  };
  var sssNav = null;
  if (window.florkoMakeStepNav) {
    sssNav = window.florkoMakeStepNav(document.getElementById("sssLesson"), function () { return sssCtl; });
    if (window.MutationObserver && lesson) {
      new MutationObserver(function () { if (sssNav && sssNav.rebuild) sssNav.rebuild(); }).observe(lesson, { attributes: true, attributeFilter: ["hidden"] });
    }
  }
  window.SSS_PUPIL_MODE = function (on) {
    if (on) { setPlaque(false); show(1, false); }
    else {
      var sv = 1;
      try { sv = parseInt(localStorage.getItem("florko_sss_task"), 10) || 1; } catch (e) {}
      show(sv);
    }
  };
  var saved = "1";
  try { saved = localStorage.getItem("florko_sss_task") || "1"; } catch (e) {}
  show(parseInt(saved, 10) || 1);
})();
