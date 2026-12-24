/* Игра «Доббль» — автоматизация звуков: колода как в генераторе Picto Selector «Dobble Cards Generator»:
   k символов на карточке, любые две карточки имеют ровно один общий символ (проективная плоскость порядка k-1).
   Символы: слоги или картинки слов со звуком [С] (assets/homework/l2, l4z, l16). */
window.HWDobble = (function () {
  "use strict";
  function gfmul(a, b) {
    var r = 0;
    while (b) { if (b & 1) r ^= a; if (a & 4) a = ((a << 1) & 7) ^ 3; else a = (a << 1) & 7; b >>= 1; }
    return r;
  }
  function buildDeck(k) {
    var q = k - 1, prime = q === 2 || q === 3 || q === 5 || q === 7;
    var addf = prime ? function (x, y) { return (x + y) % q; } : function (x, y) { return x ^ y; };
    var mulf = prime ? function (x, y) { return (x * y) % q; } : gfmul;
    var cards = [], a, b, x, y, c, m;
    for (a = 0; a < q; a++) for (b = 0; b < q; b++) {
      var card = [];
      for (x = 0; x < q; x++) card.push(x * q + addf(mulf(a, x), b));
      card.push(q * q + a);
      cards.push(card);
    }
    for (c = 0; c < q; c++) {
      var v = [];
      for (y = 0; y < q; y++) v.push(c * q + y);
      v.push(q * q + q);
      cards.push(v);
    }
    var inf = [];
    for (m = 0; m < q; m++) inf.push(q * q + m);
    inf.push(q * q + q);
    cards.push(inf);
    return cards;
  }
  var CONS = ["С", "З", "Р", "Л", "Ж", "Ш", "Ч", "К", "М", "Т", "П", "Н", "В", "Д", "Б", "Г", "Ф", "Х"];
  var VOW = ["А", "О", "У", "Ы", "Э", "И", "Е", "Ё", "Ю", "Я"];
  function buildLabels(k) {
    var need = (k - 1) * (k - 1) + (k - 1) + 1, out = [], ci, vi;
    for (ci = 0; ci < CONS.length && out.length < need; ci++)
      for (vi = 0; vi < VOW.length && out.length < need; vi++) out.push(CONS[ci] + VOW[vi]);
    return out;
  }
  function intersect(a, b) {
    var seen = {}, out = [], i;
    for (i = 0; i < a.length; i++) seen[a[i]] = 1;
    for (i = 0; i < b.length; i++) if (seen[b[i]]) out.push(b[i]);
    return out;
  }
  var ROUNDS = 10;
  var PIC_S = [
    ["assets/homework/dobble/zima/бенгальский_огонь.png?v=3", "бенгальский огонь"],
    ["assets/homework/dobble/zima/бубенцы.png?v=3", "бубенцы"],
    ["assets/homework/dobble/zima/ведерко_и_лопатка.png?v=3", "ведерко и лопатка"],
    ["assets/homework/dobble/zima/велосипед_детский.png?v=3", "велосипед детский"],
    ["assets/homework/dobble/zima/вертолет_игрушечный.png?v=3", "вертолет игрушечный"],
    ["assets/homework/dobble/zima/водный_пистолет.png?v=3", "водный пистолет"],
    ["assets/homework/dobble/zima/воздушные_шары.png?v=3", "воздушные шары"],
    ["assets/homework/dobble/zima/воздушный_змей.png?v=3", "воздушный змей"],
    ["assets/homework/dobble/zima/гирлянда.png?v=3", "гирлянда"],
    ["assets/homework/dobble/zima/глобус.png?v=3", "глобус"],
    ["assets/homework/dobble/zima/гном.png?v=3", "гном"],
    ["assets/homework/dobble/zima/горячий_шоколад.png?v=3", "горячий шоколад"],
    ["assets/homework/dobble/zima/дед_мороз.png?v=3", "дед мороз"],
    ["assets/homework/dobble/zima/детская_гитара.png?v=3", "детская гитара"],
    ["assets/homework/dobble/zima/детская_палатка.png?v=3", "детская палатка"],
    ["assets/homework/dobble/zima/домино.png?v=3", "домино"],
    ["assets/homework/dobble/zima/елка.png?v=3", "елка"],
    ["assets/homework/dobble/zima/елочная_игрушка.png?v=3", "елочная игрушка"],
    ["assets/homework/dobble/zima/елочные_бусы.png?v=3", "елочные бусы"],
    ["assets/homework/dobble/zima/елочный_домик.png?v=3", "елочный домик"],
    ["assets/homework/dobble/zima/елочный_шар.png?v=3", "елочный шар"],
    ["assets/homework/dobble/zima/железная_дорога.png?v=3", "железная дорога"],
    ["assets/homework/dobble/zima/зайчик_игрушка.png?v=3", "зайчик игрушка"],
    ["assets/homework/dobble/zima/звезда.png?v=3", "звезда"],
    ["assets/homework/dobble/zima/иглу.png?v=3", "иглу"],
    ["assets/homework/dobble/zima/игрушечная_кухня.png?v=3", "игрушечная кухня"],
    ["assets/homework/dobble/zima/игрушечный_барабан.png?v=3", "игрушечный барабан"],
    ["assets/homework/dobble/zima/игрушечный_телефон.png?v=3", "игрушечный телефон"],
    ["assets/homework/dobble/zima/игрушка_паровозик.png?v=3", "игрушка паровозик"],
    ["assets/homework/dobble/zima/имбирный_домик.png?v=3", "имбирный домик"],
    ["assets/homework/dobble/zima/камин.png?v=3", "камин"],
    ["assets/homework/dobble/zima/кегли.png?v=3", "кегли"],
    ["assets/homework/dobble/zima/книжка_раскраска.png?v=3", "книжка раскраска"],
    ["assets/homework/dobble/zima/колокольчик.png?v=3", "колокольчик"],
    ["assets/homework/dobble/zima/конфета.png?v=3", "конфета"],
    ["assets/homework/dobble/zima/конфетти.png?v=3", "конфетти"],
    ["assets/homework/dobble/zima/коньки.png?v=3", "коньки"],
    ["assets/homework/dobble/zima/куранты.png?v=3", "куранты"],
    ["assets/homework/dobble/zima/леденец_петушок.png?v=3", "леденец петушок"],
    ["assets/homework/dobble/zima/леденец_трость.png?v=3", "леденец трость"],
    ["assets/homework/dobble/zima/ледяной_замок.png?v=3", "ледяной замок"],
    ["assets/homework/dobble/zima/мандарин.png?v=3", "мандарин"],
    ["assets/homework/dobble/zima/мандарины_в_шоколаде.png?v=3", "мандарины в шоколаде"],
    ["assets/homework/dobble/zima/маска.png?v=3", "маска"],
    ["assets/homework/dobble/zima/мешок_подарков.png?v=3", "мешок подарков"],
    ["assets/homework/dobble/zima/мишура.png?v=3", "мишура"],
    ["assets/homework/dobble/zima/морс_клюквенный.png?v=3", "морс клюквенный"],
    ["assets/homework/dobble/zima/носок_с_игрушками.png?v=3", "носок с игрушками"],
    ["assets/homework/dobble/zima/олень.png?v=3", "олень"],
    ["assets/homework/dobble/zima/открытка.png?v=3", "открытка"],
    ["assets/homework/dobble/zima/пингвин.png?v=3", "пингвин"],
    ["assets/homework/dobble/zima/подарок.png?v=3", "подарок"],
    ["assets/homework/dobble/zima/пряник.png?v=3", "пряник"],
    ["assets/homework/dobble/zima/рождественский_венок.png?v=3", "рождественский венок"],
    ["assets/homework/dobble/zima/рыбка_игрушка.png?v=3", "рыбка игрушка"],
    ["assets/homework/dobble/zima/салат_оливье.png?v=3", "салат оливье"],
    ["assets/homework/dobble/zima/санки.png?v=3", "санки"],
    ["assets/homework/dobble/zima/свечи_в_подсвечнике.png?v=3", "свечи в подсвечнике"],
    ["assets/homework/dobble/zima/серпантин.png?v=3", "серпантин"],
    ["assets/homework/dobble/zima/снегирь.png?v=3", "снегирь"],
    ["assets/homework/dobble/zima/снеговик.png?v=3", "снеговик"],
    ["assets/homework/dobble/zima/снегурочка.png?v=3", "снегурочка"],
    ["assets/homework/dobble/zima/снежинка.png?v=3", "снежинка"],
    ["assets/homework/dobble/zima/снежная_крепость.png?v=3", "снежная крепость"],
    ["assets/homework/dobble/zima/снежный_шар.png?v=3", "снежный шар"],
    ["assets/homework/dobble/zima/сова.png?v=3", "сова"],
    ["assets/homework/dobble/zima/сосулька.png?v=3", "сосулька"],
    ["assets/homework/dobble/zima/торт.png?v=3", "торт"],
    ["assets/homework/dobble/zima/уличный_фонарь.png?v=3", "уличный фонарь"],
    ["assets/homework/dobble/zima/фонарик.png?v=3", "фонарик"],
    ["assets/homework/dobble/zima/хлопушка.png?v=3", "хлопушка"],
    ["assets/homework/dobble/zima/шишка_игрушка.png?v=3", "шишка игрушка"],
    ["assets/homework/dobble/zima/щелкунчик.png?v=3", "щелкунчик"]
  ];
  var ROUNDS = 10;
  var GAME = PIC_S.slice();
  var lastRebuild = null;
  function stripWhite(url, done) {
    var im = new Image();
    im.onload = function () {
      try {
        var c = document.createElement("canvas");
        c.width = im.width; c.height = c.height = im.height;
        var g = c.getContext("2d");
        g.drawImage(im, 0, 0);
        var d = g.getImageData(0, 0, c.width, c.height);
        var w = c.width, h = c.height, px = d.data;
        var white = new Uint8Array(w * h), i, o;
        for (i = 0; i < w * h; i++) {
          o = i * 4;
          white[i] = Math.min(px[o], px[o + 1], px[o + 2]) > 232 ? 1 : 0;
        }
        var stack = [], x, y, ii;
        function push(xx, yy) { var j = yy * w + xx; if (white[j] === 1) { white[j] = 2; stack.push(j); } }
        for (x = 0; x < w; x++) { push(x, 0); push(x, h - 1); }
        for (y = 0; y < h; y++) { push(0, y); push(w - 1, y); }
        while (stack.length) {
          ii = stack.pop(); x = ii % w; y = (ii / w) | 0;
          if (x > 0) push(x - 1, y);
          if (x < w - 1) push(x + 1, y);
          if (y > 0) push(x, y - 1);
          if (y < h - 1) push(x, y + 1);
        }
        for (i = 0; i < w * h; i++) if (white[i] === 2) px[i * 4 + 3] = 0;
        g.putImageData(d, 0, 0);
        var minX = w, minY = h, maxX = -1, maxY = -1, x2, y2;
        for (y2 = 0; y2 < h; y2++) for (x2 = 0; x2 < w; x2++) {
          if (white[y2 * w + x2] !== 2) {
            if (x2 < minX) minX = x2; if (x2 > maxX) maxX = x2;
            if (y2 < minY) minY = y2; if (y2 > maxY) maxY = y2;
          }
        }
        if (maxX > minX) {
          var pad = Math.round(0.015 * w);
          minX = Math.max(0, minX - pad); minY = Math.max(0, minY - pad);
          maxX = Math.min(w - 1, maxX + pad); maxY = Math.min(h - 1, maxY + pad);
          var c2 = document.createElement("canvas");
          c2.width = maxX - minX + 1; c2.height = maxY - minY + 1;
          c2.getContext("2d").drawImage(c, minX, minY, c2.width, c2.height, 0, 0, c2.width, c2.height);
          done(c2.toDataURL("image/png"));
        } else done(c.toDataURL("image/png"));
      } catch (e) { done(url); }
    };
    im.onerror = function () { done(url); };
    im.src = url;
  }
  function addPic(url, word) {
    var entry = [url, word || ""];
    GAME.push(entry);
    stripWhite(url, function (clean) { if (clean && clean !== url) entry[0] = clean; });
  }
  function resetPics() { GAME.length = 0; }
  var COLS = { 3: 3, 4: 2, 6: 3, 8: 3 };
  var CELL = { 3: 170, 4: 220, 6: 200, 8: 170 };
  function shuffle(arr) {
    for (var i = arr.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1)), t = arr[i]; arr[i] = arr[j]; arr[j] = t;
    }
    return arr;
  }
  function pairList(deck, labels, letter) {
    var pairs = [], i, j, inter;
    for (i = 0; i < deck.length; i++) for (j = i + 1; j < deck.length; j++) {
      inter = intersect(deck[i], deck[j]);
      if (inter.length === 1 && (!letter || labels[inter[0]].charAt(0) === letter)) pairs.push([i, j]);
    }
    return shuffle(pairs);
  }
  function mount(host) {
    if (!host || host.dataset.dbOn) return;
    host.dataset.dbOn = "1";
    host.innerHTML =
      '<div class="db-game">' +
      '<p class="db-task">Найди одинаковый символ на двух карточках, нажми его на обеих карточках и скажи вслух.</p>' +
      '<div class="db-top">' +
      '<button type="button" class="db-start" id="dbStart">Играть</button>' +
      '<select id="dbK" title="Рисунков на карточке"><option value="4">4 рисунка</option><option value="6">6 рисунков</option><option value="8">8 картинок</option></select>' +
      '<span class="db-score" id="dbScore">Раунд 0 из ' + ROUNDS + "</span></div>" +
      '<div class="db-cards"><div class="db-card" id="dbCardA"></div><div class="db-card" id="dbCardB"></div></div>' +
      '<p class="db-say" id="dbSay"></p>' +
      '<button type="button" class="db-next" id="dbNext" hidden>Дальше &rarr;</button></div>';
    var startBtn = host.querySelector("#dbStart"), nextBtn = host.querySelector("#dbNext");
    var scoreEl = host.querySelector("#dbScore"), sayEl = host.querySelector("#dbSay");
    var cardA = host.querySelector("#dbCardA"), cardB = host.querySelector("#dbCardB");
    var cardsEl = host.querySelector(".db-cards");
    var kSel = host.querySelector("#dbK");
    if (kSel) kSel.addEventListener("change", function () { rebuild(); });
    var round = 0, deck = [], labels = [], imgs = [], pairs = [], pos = 0, pic = true;
    var cur = null, firstHit = null, done = false, finished = false, flat = false, sclMin = 0.9, sclMax = 1.25;
    function score() { scoreEl.textContent = "Раунд " + round + " из " + ROUNDS; }
    function rnd(a, b) { return a + Math.random() * (b - a); }
    function cellHTML(sym) {
      var tf = flat ? "transform:rotate(" + rnd(-13, 13).toFixed(1) + "deg) scale(" + rnd(sclMin, sclMax).toFixed(2) + ") translate(" + rnd(-6, 6).toFixed(0) + "px," + rnd(-6, 6).toFixed(0) + "px)" : "transform:rotate(" + rnd(-14, 14).toFixed(1) + "deg) scale(" + rnd(0.8, 1.25).toFixed(2) + ") translate(" + rnd(-8, 8).toFixed(0) + "px," + rnd(-8, 8).toFixed(0) + "px)";
      var inner;
      if (pic) {
        inner = '<span class="db-sym__in" style="' + tf + '"><img src="' + imgs[sym] + '" alt="' + labels[sym] + '"></span>';
      } else {
        inner = '<span class="db-sym__in" style="' + tf + '">' + labels[sym] + "</span>";
      }
      return '<button type="button" class="db-sym" data-sym="' + sym + '">' + inner + "</button>";
    }
    function rebuild() {
      pic = true;
      var want = kSel ? parseInt(kSel.value, 10) : 4;
      var k = 3;
      var maxLen = window.DOBBL_GAMEDECK !== false ? GAME.length : PIC_S.length;
      [4, 6, 8].forEach(function (c) { if (c <= want && (c - 1) * (c - 1) + (c - 1) + 1 <= maxLen) k = c; });
      flat = true;
      deck = buildDeck(k);
      imgs = [];
      if (pic) {
        var need = (k - 1) * (k - 1) + (k - 1) + 1;
        var src = window.DOBBL_GAMEDECK !== false ? GAME : PIC_S;
        var chosen = shuffle(src.slice()).slice(0, need);
        var syl = buildLabels(k);
        labels = []; imgs = [];
        for (var li = 0; li < need; li++) {
          if (li < chosen.length) { labels[li] = chosen[li][1] || syl[li]; imgs[li] = chosen[li][0]; }
          else { labels[li] = syl[li]; imgs[li] = null; }
        }
        pic = chosen.length > 0;
      } else {
        labels = buildLabels(k);
      }
      pairs = pairList(deck, labels, "");
      pos = 0; round = 0; finished = false;
      var cn = COLS[k] || 4;
      var avail = (host.parentElement && host.parentElement.clientWidth) || 750;
      var sheetW = Math.min(avail, 1100);
      var vw = k === 4 ? Math.min(sheetW, 750) : sheetW;
      host.style.width = vw + "px";
      cardsEl.style.flexDirection = "row";
      cardsEl.style.alignItems = "center";
      var cell = flat ? Math.floor((vw - 24) / (2 * cn)) : Math.min(CELL[k] || 140, Math.floor((vw - 90) / (2 * cn)));
      cell = Math.max(60, cell);
      var cols = "repeat(" + cn + ", " + cell + "px)";
      var rows = Math.ceil(k / cn);
      var rowH = Math.round(cell * cn / rows);
      var ratio = rowH / cell;
      sclMax = ratio > 1.1 ? Math.min(1.3, ratio * 0.85) : 1.15;
      sclMin = ratio > 1.1 ? sclMax * 0.72 : 0.85;
      var cls = flat ? "db-card db-card--flat" : "db-card db-card--round";
      [cardA, cardB].forEach(function (c) {
        c.style.gridTemplateColumns = cols;
        c.style.gridAutoRows = rowH + "px";
        c.className = cls;
        c.innerHTML = "";
      });
      sayEl.textContent = k < want ? "Для " + want + " рисунков нужно " + ((want - 1) * (want - 1) + want) + " картинок в колоде — загрузи ещё " + ((want - 1) * (want - 1) + want - GAME.length) + "." : "";
      nextBtn.hidden = true;
      score();
    }
    function next() {
      if (finished) return;
      round++;
      if (round > ROUNDS) {
        finished = true;
        sayEl.textContent = "Отлично! Все раунды пройдены.";
        nextBtn.hidden = true;
        score();
        return;
      }
      if (pos >= pairs.length) { pairs = shuffle(pairs); pos = 0; }
      var pr = pairs[pos++];
      cur = { a: deck[pr[0]], b: deck[pr[1]], common: intersect(deck[pr[0]], deck[pr[1]])[0] };
      firstHit = null; done = false;
      sayEl.textContent = ""; nextBtn.hidden = true;
      var cn = COLS[cur.a.length] || cur.a.length, pad = "";
      for (var q = cn * Math.ceil(cur.a.length / cn) - cur.a.length; q > 0; q--) pad += '<span class="db-blank" aria-hidden="true"></span>';
      cardA.innerHTML = cur.a.map(cellHTML).join("") + pad;
      cardB.innerHTML = cur.b.map(cellHTML).join("") + pad;
      score();
    }
    function bad(cell) {
      cell.classList.remove("is-bad");
      void cell.offsetWidth;
      cell.classList.add("is-bad");
      setTimeout(function () { cell.classList.remove("is-bad"); }, 600);
    }
    host.addEventListener("click", function (e) {
      var cell = e.target.closest ? e.target.closest(".db-sym") : null;
      if (!cell || !cur || done) return;
      var sym = parseInt(cell.getAttribute("data-sym"), 10);
      if (sym !== cur.common) { bad(cell); return; }
      if (firstHit === null) {
        firstHit = cell;
        cell.classList.add("is-sel");
        sayEl.textContent = "А теперь найди такой же символ на второй карточке.";
        return;
      }
      if (firstHit === cell) { bad(cell); return; }
      done = true;
      var cells = host.querySelectorAll('.db-sym[data-sym="' + cur.common + '"]');
      for (var i = 0; i < cells.length; i++) {
        cells[i].classList.remove("is-sel");
        cells[i].classList.add("is-ok");
      }
      sayEl.textContent = "Скажи вслух: " + labels[cur.common] + "!";
      nextBtn.hidden = false;
      setTimeout(function () { if (done && !finished) next(); }, 1800);
    });
    startBtn.addEventListener("click", function () { rebuild(); next(); });
    nextBtn.addEventListener("click", next);
    lastRebuild = rebuild;
    rebuild();
  }
  function init() { mount(document.getElementById("dobbleHost")); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
  return { mount: mount, addPic: addPic, resetPics: resetPics, rebuild: function () { if (lastRebuild) lastRebuild(); }, buildDeck: buildDeck, buildLabels: buildLabels, pairList: pairList, intersect: intersect, PIC_S: PIC_S, GAME: GAME };
})();