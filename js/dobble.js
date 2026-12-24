/* Мастер карточек «Доббль»: колоды 13/31/57 карточек (проективная плоскость через HWDobble.buildDeck),
   загрузка картинок (файлы или папка из манифеста), круглые карточки с пунктиром для вырезания,
   раскладка на А4 по 6 кругов (2×3, диаметр ~8,5 см) и печать в PDF */
window.HWDobbleMaker = (function () {
  "use strict";
  var NEED = { 4: 13, 6: 31, 8: 57 };
  var PER_SHEET = 4;
  var SHAPE = "r";
  var COLORS = ["#e05a5a", "#e0894a", "#7fae62", "#4a7cbf", "#7a5fb5", "#c95f55", "#2f9e8f", "#b5894a"];
  function rnd(a, b) { return a + Math.random() * (b - a); }
  /* расстановка без наложений: попытки со случайным углом, при неудаче размер уменьшается */
  function place(k) {
    var placed = [], i, t, j;
    for (i = 0; i < k; i++) {
      var SZ = k >= 8 ? [34, 30, 26] : (k >= 6 ? [40, 36, 31] : [44, 40, 35]);
      var S0 = SZ[Math.floor(Math.random() * SZ.length)];
      var ok = null;
        for (var si = 0; si < 6 && !ok; si++) {
          var S = Math.max(12, S0 - si * 4);
          for (t = 0; t < 900 && !ok; t++) {
            var a = t * 2.39996 + rnd(0, 0.8);
          var r = (i === 0 ? Math.sqrt(Math.random()) * 10 : Math.sqrt(Math.random()) * (49 - S / 2));
          var x = 50 + r * Math.cos(a), y = 50 + r * Math.sin(a), bad = false;
          for (j = 0; j < placed.length; j++) {
            var dx = x - placed[j].x, dy = y - placed[j].y;
            if (Math.sqrt(dx * dx + dy * dy) < (S + placed[j].s) / 2 - 2) { bad = true; break; }
          }
          if (!bad) ok = { x: x, y: y, s: S, rot: rnd(0, 360) };
        }
      }
      if (!ok) {
        var bestS = -1, bx = 50, by = 50, a2, x2, y2, r2, md, cap, dx3, dy3;
        var RS = [36, 30, 24, 18, 12, 6];
        for (t = 0; t < 48 && bestS < 40; t++) {
          a2 = t * Math.PI / 24 + rnd(0, 0.13);
          for (var ri = 0; ri < RS.length; ri++) {
            r2 = RS[ri];
            x2 = 50 + r2 * Math.cos(a2); y2 = 50 + r2 * Math.sin(a2);
            md = 1e9;
            for (j = 0; j < placed.length; j++) {
              dx3 = x2 - placed[j].x; dy3 = y2 - placed[j].y;
              md = Math.min(md, Math.sqrt(dx3 * dx3 + dy3 * dy3) - placed[j].s / 2);
            }
             cap = Math.min(54, Math.floor(2 * (md + 1)));
            if (cap > bestS) { bestS = cap; bx = x2; by = y2; }
            if (bestS >= 46) break;
          }
        }
        for (t = 0; t < 300 && bestS < 12; t++) {
          var rr = Math.sqrt(Math.random()) * 36;
          var aa = Math.random() * Math.PI * 2;
          x2 = 50 + rr * Math.cos(aa); y2 = 50 + rr * Math.sin(aa);
          md = 1e9;
          for (j = 0; j < placed.length; j++) {
            dx3 = x2 - placed[j].x; dy3 = y2 - placed[j].y;
            md = Math.min(md, Math.sqrt(dx3 * dx3 + dy3 * dy3) - placed[j].s / 2);
          }
          cap = Math.min(54, Math.floor(2 * (md + 1)));
          if (cap > bestS) { bestS = cap; bx = x2; by = y2; }
        }
        ok = { x: bx, y: by, s: Math.max(10, bestS), rot: rnd(0, 360) };
      }
      placed.push(ok);
    }
    return placed;
  }
  /* прямоугольная карточка: сетка с лёгким джиттером */
  function placeRect(k) {
    var cols = k <= 4 ? 2 : 3, rows = Math.ceil(k / cols);
    var cw = 90 / cols, s = Math.min(cw, 90 / rows) * (k === 4 ? 1.05 : k === 6 ? 1.12 : 1.08);
    var placed = [], i;
    for (i = 0; i < k; i++) {
      var gx = (i % cols) * cw + cw / 2 + 5 + rnd(-3, 3);
      var gy = ((i / cols) | 0) * (90 / rows) + (90 / rows) / 2 + 5 + rnd(-3, 3);
      placed.push({ x: gx, y: gy, s: s, rot: rnd(-18, 18) });
    }
    return placed;
  }
  function cardHTML(ids, pool, ci, pos) {
    pos = pos || place(ids.length);
    var h = "", i;
    for (i = 0; i < ids.length; i++) {
      var p = pos[i];
      h += '<span class="dm-sym" style="left:' + p.x.toFixed(1) + "%;top:" + p.y.toFixed(1) +
        "%;width:" + p.s + "%;height:" + p.s + "%;transform:translate(-50%,-50%) rotate(" + p.rot.toFixed(0) +
        'deg)"><img src="' + (pool[ids[i]].clean || pool[ids[i]].url) + '" alt="" draggable="false"></span>';
    }
    return '<div class="dm-card' + (SHAPE === "r" ? " dm-card--rect" : "") + '" style="--c:' + COLORS[ci % COLORS.length] + '">' + h + "</div>";
  }
  function sheetsHTML(deck, pool, per, pos) {
    per = per || PER_SHEET;
    var h = "", s, i, sheets = Math.ceil(deck.length / per);
    for (s = 0; s < sheets; s++) {
      h += '<div class="dm-sheet dm-sheet--' + per + '">';
      for (i = s * per; i < Math.min(deck.length, (s + 1) * per); i++) h += cardHTML(deck[i], pool, i, pos && pos[i]);
      h += "</div>";
    }
    return h;
  }
  /* удаление белого фона (заливка от краёв); при ошибке остаётся оригинал */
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
  var PXM = 200 / 25.4, CW = Math.round(210 * PXM), CH = Math.round(297 * PXM);
  function roundRect(g, x, y, w, h, r) {
    g.beginPath();
    g.moveTo(x + r, y);
    g.arcTo(x + w, y, x + w, y + h, r);
    g.arcTo(x + w, y + h, x, y + h, r);
    g.arcTo(x, y + h, x, y, r);
    g.arcTo(x, y, x + w, y, r);
    g.closePath();
  }
  function loadImg(url) {    return new Promise(function (res, rej) {
      var im = new Image();
      im.onload = function () { res(im); };
      im.onerror = rej;
      im.src = url;
    });
  }
  /* лист А4 на canvas (200 dpi): круги-карточки + символы точно как на экране */
  async function sheetJpeg(deck, pool, per, pos, s, rect) {
    var card = (per === 2 ? 135 : per === 6 ? 85 : per === 8 ? 62 : 95) * PXM, gap = 6 * PXM;
    var cols = per === 2 ? 1 : per === 8 ? 3 : 2, rows = Math.ceil(per / cols), i, j;
    var c = document.createElement("canvas");
    c.width = CW; c.height = CH;
    var g = c.getContext("2d");
    g.fillStyle = "#fff"; g.fillRect(0, 0, CW, CH);
    var x0 = (CW - (cols * card + (cols - 1) * gap)) / 2, y0 = (CH - (rows * card + (rows - 1) * gap)) / 2;
    for (i = s * per; i < Math.min(deck.length, (s + 1) * per); i++) {
      var q = i - s * per, ids = deck[i];
      var cx = x0 + (q % cols) * (card + gap) + card / 2, cy = y0 + ((q / cols) | 0) * (card + gap) + card / 2;
      g.strokeStyle = COLORS[i % COLORS.length]; g.lineWidth = card * 0.014;
      if (rect) { roundRect(g, cx - card / 2, cy - card / 2, card, card, card * 0.1); g.stroke(); }
      else { g.beginPath(); g.arc(cx, cy, card / 2 - g.lineWidth, 0, 7); g.stroke(); }
      g.strokeStyle = "#9aa2a9"; g.lineWidth = card * 0.006; g.setLineDash([card * 0.014, card * 0.014]);
      if (rect) { roundRect(g, cx - card / 2 + card * 0.02, cy - card / 2 + card * 0.02, card - card * 0.04, card - card * 0.04, card * 0.08); g.stroke(); }
      else { g.beginPath(); g.arc(cx, cy, card / 2 - card * 0.022, 0, 7); g.stroke(); }
      g.setLineDash([]);
        var pp = pos[i];
      for (j = 0; j < ids.length; j++) {
        var e = pp[j], ent = pool[ids[j]], sz = card * e.s / 100;
        var src = await loadImg(ent.clean || ent.url);
        g.save();
        g.translate(cx + card * (e.x - 50) / 100, cy + card * (e.y - 50) / 100);
        g.rotate(e.rot * Math.PI / 180);
        var ar = src.width / src.height, dw = sz, dh = sz;
        if (ar > 1) dh = sz / ar; else if (ar < 1) dw = sz * ar;
        g.drawImage(src, -dw / 2, -dh / 2, dw, dh);
        g.restore();
      }
    }
    return c.toDataURL("image/jpeg", 0.9);
  }
  function makePdf(jpegs) {
    var n = jpegs.length, i, k, objs = new Array(2 + 3 * n + 1), kids = [];
    for (i = 0; i < n; i++) kids.push((3 + i) + " 0 R");
    objs[1] = ["<< /Type /Catalog /Pages 2 0 R >>\n"];
    objs[2] = ["<< /Type /Pages /Kids [" + kids.join(" ") + "] /Count " + n + " >>\n"];
    for (i = 0; i < n; i++) {
      objs[3 + i] = ["<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595.28 841.89] /Resources << /XObject << /Im0 " +
        (3 + 2 * n + i) + " 0 R >> >> /Contents " + (3 + n + i) + " 0 R >>\n"];
      var cont = "q 595.28 0 0 841.89 0 0 cm /Im0 Do Q";
      objs[3 + n + i] = ["<< /Length " + cont.length + " >>\nstream\n" + cont + "\nendstream\n"];
      var b64 = jpegs[i].slice(jpegs[i].indexOf(",") + 1), str = atob(b64);
      var u = new Uint8Array(str.length);
      for (k = 0; k < str.length; k++) u[k] = str.charCodeAt(k);
      objs[3 + 2 * n + i] = ["<< /Type /XObject /Subtype /Image /Width " + CW + " /Height " + CH +
        " /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length " + u.length + " >>\nstream\n", u, "\nendstream\n"];
    }
    var parts = ["%PDF-1.4\n"], off = 9, offsets = new Array(objs.length);
    for (i = 1; i < objs.length; i++) {
      offsets[i] = off;
      var head = i + " 0 obj\n";
      parts.push(head); off += head.length;
      objs[i].forEach(function (p) { parts.push(p); off += (typeof p === "string" ? p.length : p.length); });
      parts.push("endobj\n"); off += 7;
    }
    var x = "xref\n0 " + objs.length + "\n0000000000 65535 f \n";
    for (i = 1; i < objs.length; i++) x += ("0000000000" + offsets[i]).slice(-10) + " 00000 n \n";
    x += "trailer\n<< /Size " + objs.length + " /Root 1 0 R >>\nstartxref\n" + off + "\n%%EOF";
    parts.push(x);
    return new Blob(parts, { type: "application/pdf" });
  }
  function mount(host) {
    if (!host || host.dataset.dmOn) return;
    host.dataset.dmOn = "1";
    host.innerHTML =
      '<div class="dm-controls">' +
      '<div class="dm-row">' +
      '<label class="dm-lbl">Режим <select id="dmK">' +
      '<option value="8">8 рисунков — 57 карточек</option>' +
      '<option value="6">6 рисунков — 31 карточка</option>' +
      '<option value="4">4 рисунка — 13 карточек</option>' +
      "</select></label>" +
      '<label class="dm-lbl">На листе <select id="dmPer">' +
      '<option value="2">2 карточки</option>' +
      '<option value="4">4 карточки</option>' +
      '<option value="6" selected>6 карточек</option>' +
      '<option value="8">8 карточек</option>' +
      "</select></label>" +
      '<label class="dm-lbl">Рамка <select id="dmShape">' +
      '<option value="c">круглая</option>' +
      '<option value="r" selected>прямоугольная</option>' +
      "</select></label>" +
      '<button type="button" class="dm-btn" id="dmFiles">+ файлы</button>' +
      '<button type="button" class="dm-btn" id="dmClear">Сброс файлов</button>' +
      '<input type="file" id="dmFileInput" multiple accept="image/*" hidden>' +
      '<button type="button" class="dm-btn" id="dmGen">Сгенерировать карточки</button>' +
      '<button type="button" class="dm-btn" id="dmShuffle">Перемешать</button>' +
      '<button type="button" class="dm-btn" id="dmPdf">Сохранить PDF</button>' +
      '<button type="button" class="dm-btn dm-btn--main" id="dmPrint">Печать / PDF</button>' +
      '<span class="dm-count" id="dmCount"></span>' +
      "</div>" +
      '<div class="dm-pool" id="dmPool"></div>' +
      '<p class="dm-msg" id="dmMsg"></p>' +
      "</div>" +
      '<div class="dm-sheets" id="dmSheets"></div>';
    var kSel = host.querySelector("#dmK"), perSel = host.querySelector("#dmPer"), shapeSel = host.querySelector("#dmShape");
    var fileInput = host.querySelector("#dmFileInput");
    var sheetsEl = host.querySelector("#dmSheets");
    var pool = (window.HWDobble && window.HWDobble.PIC_S || []).map(function (p) { return { url: p[0], clean: null }; }); var deck = [], lastPos = null;
    pool.forEach(function (p) { stripWhite(p.url, function (c) { if (c && c !== p.url) { p.clean = c; if (deck.length) render(); } }); });
    function addEntry(url) {
      var p = { url: url, clean: null };
      pool.push(p);
      stripWhite(url, function (c) { p.clean = c; if (deck.length) render(); });
    }
    function need() { return NEED[parseInt(kSel.value, 10)]; }
    function count() {
      var n = need(), have = pool.length;
      host.querySelector("#dmCount").textContent =
        "Загружено: " + have + " / " + n + (have < n ? ", не хватает: " + (n - have) : "");
    }
    function poolHTML() {
      host.querySelector("#dmPool").innerHTML = pool.map(function (p, i) {
        return '<span class="dm-thumb"><img src="' + p.url + '" alt="">' +
          '<button type="button" data-del="' + i + '" aria-label="Удалить">×</button></span>';
      }).join("");
    }
    function render() {
      if (!deck.length) { sheetsEl.innerHTML = ""; return; }
      var per = parseInt(perSel.value, 10);
      SHAPE = shapeSel.value;
      lastPos = deck.map(function (d) { return SHAPE === "r" ? placeRect(d.length) : place(d.length); });
      sheetsEl.innerHTML = sheetsHTML(deck, pool, per, lastPos);
    }
    kSel.addEventListener("change", count);
    perSel.addEventListener("change", render);
    shapeSel.addEventListener("change", render);
    host.querySelector("#dmFiles").addEventListener("click", function () { fileInput.click(); });
    host.querySelector("#dmClear").addEventListener("click", function () {
      for (var i = 0; i < pool.length; i++) if (pool[i].url.indexOf("blob:") === 0) URL.revokeObjectURL(pool[i].url);
      pool.length = 0; deck = []; lastPos = null; sheetsEl.innerHTML = "";
      poolHTML(); count();
      host.querySelector("#dmMsg").textContent = "Колода очищена — добавь свои файлы.";
    });
    fileInput.addEventListener("change", function () {
      var files = fileInput.files, i;
      for (i = 0; i < files.length; i++) addEntry(URL.createObjectURL(files[i]));
      fileInput.value = "";
      poolHTML(); count();
    });
    host.querySelector("#dmPool").addEventListener("click", function (e) {
      var b = e.target.closest ? e.target.closest("[data-del]") : null;
      if (!b) return;
      var idx = parseInt(b.getAttribute("data-del"), 10);
      if (pool[idx] && pool[idx].url.indexOf("blob:") === 0) URL.revokeObjectURL(pool[idx].url);
      pool.splice(idx, 1);
      poolHTML(); count();
    });
    host.querySelector("#dmGen").addEventListener("click", function () {
      var n = need(), msg = host.querySelector("#dmMsg");
      if (!window.HWDobble || !window.HWDobble.buildDeck) { msg.textContent = "Игра «Доббль» не загружена."; return; }
      if (pool.length < n) {
        msg.textContent = "Нужно картинок: " + n + ", загружено: " + pool.length + ". Добавь ещё " + (n - pool.length) + ".";
        return;
      }
      msg.textContent = "";
      deck = window.HWDobble.buildDeck(parseInt(kSel.value, 10));
      render();
    });
    host.querySelector("#dmShuffle").addEventListener("click", function () {
      if (deck.length) render();
    });
    host.querySelector("#dmPrint").addEventListener("click", function () {
      if (!deck.length) { host.querySelector("#dmMsg").textContent = "Сначала сгенерируй карточки."; return; }
      var cleanup = function () {
        document.body.classList.remove("dm-printing");
        window.removeEventListener("afterprint", cleanup);
      };
      window.addEventListener("afterprint", cleanup);
      document.body.classList.add("dm-printing");
      window.print();
      setTimeout(cleanup, 3000);
    });
    var pdfBtn = host.querySelector("#dmPdf");
    pdfBtn.addEventListener("click", async function () {
      var msg = host.querySelector("#dmMsg");
      if (!deck.length) { msg.textContent = "Сначала сгенерируй карточки."; return; }
      var per = parseInt(perSel.value, 10), sheets = Math.ceil(deck.length / per), jpegs = [];
      pdfBtn.disabled = true;
      var old = pdfBtn.textContent;
      pdfBtn.textContent = "Готовлю PDF…";
      try {
        if (!lastPos) lastPos = deck.map(function (d) { return SHAPE === "r" ? placeRect(d.length) : place(d.length); });
        for (var s = 0; s < sheets; s++) jpegs.push(await sheetJpeg(deck, pool, per, lastPos, s, SHAPE === "r"));
        var url = URL.createObjectURL(makePdf(jpegs));
        var a = document.createElement("a");
        a.href = url;
        a.download = "dobble-kartochki.pdf";
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(function () { URL.revokeObjectURL(url); }, 5000);
      } catch (e) {
        msg.textContent = "Не получилось сохранить PDF: " + e;
      }
      pdfBtn.disabled = false;
      pdfBtn.textContent = old;
    });
    poolHTML(); count();
  }
  function init() { mount(document.getElementById("dobbleMakerHost")); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
  return { mount: mount, place: place, placeRect: placeRect, cardHTML: cardHTML, sheetsHTML: sheetsHTML, makePdf: makePdf };
})();