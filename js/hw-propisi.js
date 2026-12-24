/* Генератор прописей: текст на тетрадном листе (разлиновка как на propisi.site, авто-соединение PrimoFont) и PDF — блок «Работа с текстом». Шрифт PrimoFont (assets/fonts/primo.ttf) */
window.HWPropisi = (function () {
  "use strict";

  var PAGE_W = 1240, PAGE_H = 1754; /* A4, ~150dpi */
  var M_LEFT = 60, M_RIGHT = 60, M_TOP = 130, M_BOTTOM = 90;
  var RED_X = 118; /* 20 мм — красное поле, как на propisi.site */
  var PDF_W = 595.28, PDF_H = 841.89;
  var FONT_CSS = '"PrimoFont","Segoe Script","Comic Sans MS",cursive';
  var FONT_PRINT = '"Arial","Verdana","Segoe UI",sans-serif'; /* печатный (дошкольный), без засечек, есть на любом ПК */
  var PRINT_FONTS = { /* выбор печатного шрифта: 4 самых частых у учителей и логопедов */
    times: '"Times New Roman",Times,serif',
    arial: '"Arial","Verdana",sans-serif',
    verdana: 'Verdana,Geneva,sans-serif',
    comic: '"Comic Sans MS","Segoe Print",cursive'
  };
  /* propisi.site: полоса 4 мм + просвет 8 мм (период 12 мм); 150dpi: полоса 24px, период 71px */
  var RULES = {
    slant:  { band: 24, gap: 47, font: 58, slant: true },
    narrow: { band: 24, gap: 47, font: 58 },
    wide:   { step: 53, font: 56 },
    wideMid: { step: 59, mid: true, font: 56 },
    mazin:  { band: 29, gap: 41, font: 52, mazin: true },
    grid:   { cell: 30, grid: true, font: 44, textStep: 60 },
    bigGrid7:  { cell: 41, grid: true, font: 58, textStep: 82 },
    bigGrid10: { cell: 60, grid: true, font: 78, textStep: 120 },
    clean:  { band: 24, gap: 47, font: 58, none: true }
  };
  var PDF_SVG = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M4 21h16"/></svg>';
  var PRINT_SVG = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9V3h12v6"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><path d="M6 14h12v7H6z"/></svg>';

  /* --- Соединение букв (логика propisi.site + фикс разрыва перед заглавной) --- */
  var HEADTAIL = {
    0x0410:[100,8],0x0411:[100,100],0x0412:[100,100],0x0413:[100,100],0x0414:[100,8],
    0x0415:[100,4],0x0416:[100,4],0x0417:[100,100],0x0418:[100,1],0x0419:[100,1],
    0x041A:[100,1],0x041B:[100,1],0x041C:[100,1],0x041D:[100,1],0x041E:[100,100],
    0x041F:[100,1],0x0420:[100,100],0x0421:[100,4],0x0422:[100,1],0x0423:[100,100],
    0x0424:[100,100],0x0425:[100,4],0x0426:[100,6],0x0427:[100,1],0x0428:[100,1],
    0x0429:[100,6],0x042A:[100,100],0x042B:[100,1],0x042C:[100,100],0x042D:[100,100],
    0x042E:[100,100],0x042F:[100,1],0x0401:[100,4],
    0x0430:[2,1],0x0431:[2,100],0x0432:[6,2],0x0433:[7,1],0x0434:[2,3],0x0435:[5,4],
    0x0436:[4,4],0x0437:[4,3],0x0438:[1,1],0x0439:[1,1],0x043A:[1,1],0x043B:[3,1],
    0x043C:[3,1],0x043D:[1,1],0x043E:[2,5],0x043F:[1,1],0x0440:[1,1],0x0441:[2,4],
    0x0442:[1,1],0x0443:[1,3],0x0444:[2,100],0x0445:[4,4],0x0446:[1,6],0x0447:[8,1],
    0x0448:[1,1],0x0449:[1,6],0x044A:[8,7],0x044B:[1,1],0x044C:[1,7],0x044D:[4,100],
    0x044E:[1,5],0x044F:[3,1],0x0451:[5,4]
  };
  function inArr(a, x) { return a.indexOf(x) !== -1; }
  function getHeadAndTail(ch) {
    var code = ch.charCodeAt(0), m = HEADTAIL[code];
    if (m) return { h: m[0], t: m[1] };
    if (code >= 0xE000) return { h: 200, t: 200 };
    return { h: 0, t: 0 };
  }
  function insGRF(c0, c1, h) {
    if (c0 !== 0x0413 && c0 !== 0x0420 && c0 !== 0x0424) return "";
    if (c0 === 0x0413) {
      if (h === 0 || h === 100 || inArr([0x431, 0x432, 0x439, 0x451], c1)) return "\uE403";
      if (inArr([0x438, 0x439, 0x443, 0x448, 0x449, 0x446, 0x44F], c1)) return "\uE401";
    } else if (c0 === 0x0420) {
      if (c1 !== 0x43B && c1 !== 0x43C) return "\uE402";
    } else if (c0 === 0x0424) {
      if (c1 !== 0x43B && c1 !== 0x43C) return "\uE401";
    }
    return "";
  }
  function ins(c1, c2) {
    if (!c1 || !c2) return "";
    var i1 = getHeadAndTail(c1), i2 = getHeadAndTail(c2);
    var t = i1.t, h = i2.h;
    var n1 = c1.charCodeAt(0), n2 = c2.charCodeAt(0);
    if (t === 200 || h === 200) return "";
    if ((n1 === 0x41F || n1 === 0x422) && n2 === 0x432) return "\uE410";
    if ((n1 === 0x41F || n1 === 0x422) && n2 === 0x431) return "\uE411";
    if (inArr([0x438, 0x439, 0x43B, 0x43C, 0x448], n1) && inArr([0x438, 0x439, 0x446, 0x448, 0x449], n2)) return "\uE413";
    if (inArr([0x41D, 0x41F, 0x422], n1) && inArr([0x456, 0x457], n2)) return "\uE413";
    if (t === 0) {
      if (h === 1 || h === 2 || h === 3 || h === 100) return "\uE402";
      if (h === 4) return "\uE402\uE007";
      if (h === 5) return "\uE402\uE005";
      if (h === 6) return "\uE402\uE006";
      if (h === 7) return "\uE402\uE007";
      if (h === 8) return "\uE402\uE008";
      return "";
    }
    if (t === 100) {
      if (h === 0) return "\uE402";
      if (h === 1) return "\uE402\uE402";
      if (h === 2) return "\uE402\uE401";
      if (h === 3) return "\uE402";
      if (h === 4) return "\uE402\uE401\uE007";
      if (h === 5) return "\uE402\uE005";
      if (h === 6) return "\uE402\uE006";
      if (h === 7) return "\uE402\uE007";
      if (h === 8) return "\uE402\uE008";
      return "\uE403";
    }
    var P = 0xE000;
    if (h === 0) return String.fromCharCode(P + t * 16) + "\uE402";
    if (h === 100) return String.fromCharCode(P + t * 16 + 1); /* к заглавной: одиночный коннектор (фикс разрыва) */
    if (t === 1 && h === 3) return String.fromCharCode(P + 0x10);
    if (h >= 1 && h <= 8) return String.fromCharCode(P + t * 16 + h);
    return insGRF(n1, n2, h);
  }
  function processPrimoText(text) {
    if (!text) return "";
    var res = "", c1 = "", c2 = text[0];
    res += ins(" ", c2) + c2;
    for (var i = 1; i < text.length; i++) {
      c1 = c2; c2 = text[i];
      res += ins(c1, c2) + c2;
    }
    res += ins(c2, " ");
    return res;
  }

  /* --- Разбивка на строки и подбор кегля --- */
  function wordW(ctx, w, isPrint) { return ctx.measureText(isPrint ? w : processPrimoText(w)).width; }
  function wordLetters(s) { return String(s).replace(/[^а-яёА-ЯЁ]/g, "").length; }
  var VOWS = "аеёиоуыэюя";
  /* правила переноса русских слов: можно переносить перед согласной, за которой идёт
     гласная (ле-дян-ку, горр-ке), перед йотированной после гласной (по-ёт), после ь,
     между удвоенными (ван-на); нельзя отрывать букву от гласной (при-шла, а не приш-ла);
     куски не короче 2 букв */
  var PREFIXES = ["при", "пре", "про", "пере", "перед", "пред", "под", "над", "за", "на", "по", "вы", "об", "от", "до", "раз", "рас", "через", "у", "о", "а", "вз", "воз", "без"];
  function prefixCut(s) {
    for (var p = 0; p < PREFIXES.length; p++) {
      var P = PREFIXES[p];
      if (s.length > P.length + 1 && VOWS.indexOf(P[P.length - 1]) !== -1 && s.slice(0, P.length).toLowerCase() === P && VOWS.indexOf(s[P.length].toLowerCase()) === -1) return P.length;
    }
    return 0;
  }
  function canBreak(s, i) {
    if (i < 2 || wordLetters(s.slice(0, i)) < 2 || wordLetters(s.slice(i)) < 2) return false;
    var a = s[i - 1], b = s[i], prev = s[i - 2];
    if (!/[а-яё]/.test(b) || !/[а-яё]/.test(a)) return false;
    b = b.toLowerCase(); a = a.toLowerCase();
    if (VOWS.indexOf(b) !== -1) return "ееёюяи".indexOf(b) !== -1 && VOWS.indexOf(a) !== -1;
    if (VOWS.indexOf(a) !== -1) return true;
    if (a === "й") return !!prev && VOWS.indexOf(prev.toLowerCase()) !== -1;
    if (a === "ь") return true;
    if (a === b) return true;
    var next = s[i + 1];
    if (next && VOWS.indexOf(next.toLowerCase()) !== -1) {
      if (prefixCut(s) > 0) return false; /* есть приставка — рвём по её границе: при-шла, а не приш-ла */
      var back = i - 1;
      while (back >= 0 && /[а-яё]/.test(s[back]) && VOWS.indexOf(s[back].toLowerCase()) === -1 && s[back].toLowerCase() !== "ь") back--;
      return back >= 0 && (VOWS.indexOf(s[back].toLowerCase()) !== -1 || s[back].toLowerCase() === "ь");
    }
    return false;
  }
  function findSplit(ctx, word, isPrint, fits) {
    var end = word.length;
    while (end > 0 && !/[а-яёА-ЯЁ]/.test(word[end - 1])) end--;
    for (var i = end - 1; i >= 2; i--) {
      if (!canBreak(word.slice(0, end), i)) continue;
      if (fits(word.slice(0, i) + word.slice(end))) return i;
      if (fits(word.slice(0, i))) return i;
    }
    return 0;
  }
  function hyphenSplit(ctx, word, isPrint, maxW) {
    var frags = [], cur = word;
    while (true) {
      var i = findSplit(ctx, cur, isPrint, function (p) { return wordW(ctx, p + "-", isPrint) <= maxW; });
      if (!i) break;
      frags.push(cur.slice(0, i) + "-");
      cur = cur.slice(i);
      if (wordW(ctx, cur, isPrint) <= maxW) break;
    }
    frags.push(cur);
    return frags;
  }
  function wrapLines(ctx, text, fontCss, maxW, isPrint, indFirst, wrapOn) {
    ctx.font = fontCss;
    var words = String(text).replace(/\s+/g, " ").trim().split(" ");
    var toks = [];
    for (var w = 0; w < words.length; w++) {
      if (words[w].length <= 2 && w < words.length - 1) { toks.push([words[w], words[w + 1]]); w++; }
      else toks.push([words[w]]);
    }
    function uW(t) { return wordW(ctx, t.join(" "), isPrint); }
    var out = [], cur = "";
    for (var i = 0; i < toks.length; i++) {
      var unit = toks[i];
      var lim = cur ? maxW : maxW - (indFirst || 0);
      var cand = cur ? cur + " " + unit.join(" ") : unit.join(" ");
      if (wordW(ctx, cand, isPrint) <= lim) { cur = cand; continue; }
      if (!wrapOn) {
        if (cur) { out.push(cur); cur = unit.join(" "); }
        else cur = unit.join(" ");
        continue;
      }
      var head = unit.length > 1 ? unit[0] + " " : "";
      var lastW = unit[unit.length - 1];
      var base = (cur ? cur + " " : "") + head;
      var best2 = findSplit(ctx, lastW, isPrint, function (p) { return wordW(ctx, base + p + "-", isPrint) <= lim; });
      if (best2 >= 2) {
        out.push(base + lastW.slice(0, best2) + "-");
        var restW = lastW.slice(best2);
        if (wordW(ctx, restW, isPrint) > maxW) { var fr = hyphenSplit(ctx, restW, isPrint, maxW); for (var f = 0; f < fr.length - 1; f++) out.push(fr[f]); cur = fr[fr.length - 1]; }
        else cur = restW;
        continue;
      }
      if (cur) out.push(cur);
      var full = unit.join(" ");
      if (uW(unit) > maxW && unit.length > 1) {
        var fr2 = hyphenSplit(ctx, lastW, isPrint, maxW - wordW(ctx, head, isPrint));
        for (var g = 0; g < fr2.length - 1; g++) out.push(head + fr2[g]);
        cur = fr2[fr2.length - 1];
      } else if (wordW(ctx, lastW, isPrint) > maxW && unit.length === 1) {
        var fr3 = hyphenSplit(ctx, lastW, isPrint, maxW);
        for (var h = 0; h < fr3.length - 1; h++) out.push(fr3[h]);
        cur = fr3[fr3.length - 1];
      } else cur = full;
    }
    if (cur) out.push(cur);
    return out;
  }
  function fitText(ctx, text, rule, maxW, skip, fontFam, stylePre, indPx, wrapOn) {
    var isPrint = fontFam !== FONT_CSS;
    var pre = stylePre ? stylePre + " " : "";
    var css = pre + rule.font + "px " + (fontFam || FONT_CSS);
    var lines = [];
    var paras = String(text).split(/\r?\n/);
    while (paras.length && !paras[paras.length - 1].trim()) paras.pop();
    for (var p = 0; p < paras.length; p++) {
      var pl = wrapLines(ctx, paras[p], css, maxW, isPrint, indPx || 0, wrapOn);
      for (var q = 0; q < pl.length; q++) lines.push({ t: pl[q], ind: q === 0 ? (indPx || 0) : 0 });
      if (!pl.length) lines.push({ t: "", ind: 0 });
    }
    return { css: css, lines: lines };
  }
  function rowsPerPage(rule, skip) {
    var per = rule.step || rule.textStep || rule.cell || ((rule.band || 24) + (rule.gap || 47));
    return Math.max(1, Math.floor((PAGE_H - M_BOTTOM - M_TOP) / (per * (skip ? 2 : 1))));
  }

  /* --- Разлиновка: как на propisi.site --- */
  function drawRuling(ctx, rule) {
    var y, x;
    if (rule.none) return;
    if (rule.grid) {
      var cell = rule.cell || 30;
      ctx.strokeStyle = "rgba(80,150,242,0.8)"; ctx.lineWidth = 2.5;
      ctx.beginPath();
      for (x = 0; x <= PAGE_W; x += cell) { ctx.moveTo(x, 0); ctx.lineTo(x, PAGE_H); }
      for (y = 0; y <= PAGE_H; y += cell) { ctx.moveTo(0, y); ctx.lineTo(PAGE_W, y); }
      ctx.stroke();
      ctx.strokeStyle = "#FF8080"; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(RED_X, 0); ctx.lineTo(RED_X, PAGE_H); ctx.stroke();
      return;
    }
    if (rule.step) {
      var ys = M_TOP - rule.step * Math.ceil(M_TOP / rule.step);
      ctx.strokeStyle = "rgba(80,150,242,0.8)"; ctx.lineWidth = 2;
      ctx.beginPath();
      for (y = ys; y <= PAGE_H; y += rule.step) { ctx.moveTo(0, y); ctx.lineTo(PAGE_W, y); }
      ctx.stroke();
      if (rule.mid) {
        ctx.strokeStyle = "rgba(120,120,120,0.9)"; ctx.lineWidth = 1.6;
        ctx.setLineDash([6, 6]);
        ctx.beginPath();
        for (y = ys - rule.step / 2; y <= PAGE_H; y += rule.step) {
          ctx.moveTo(0, y); ctx.lineTo(PAGE_W, y);
        }
        ctx.stroke();
        ctx.setLineDash([]);
      }
      ctx.strokeStyle = "#FF8080"; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(RED_X, 0); ctx.lineTo(RED_X, PAGE_H); ctx.stroke();
      return;
    }
    /* полоса 4 мм + просвет 8 мм — на всю высоту листа */
    var per = rule.band + rule.gap;
    var yb = M_TOP - per * Math.ceil(M_TOP / per);
    ctx.strokeStyle = "rgba(80,150,242,0.8)"; ctx.lineWidth = 2;
    ctx.beginPath();
    for (y = yb; y < PAGE_H; y += per) {
      ctx.moveTo(0, y); ctx.lineTo(PAGE_W, y);
      ctx.moveTo(0, y + rule.band); ctx.lineTo(PAGE_W, y + rule.band);
    }
    ctx.stroke();
    if (rule.mazin) {
      /* частая косая: непрерывные наклонные по всей высоте листа */
      ctx.strokeStyle = "rgba(150,150,150,0.6)"; ctx.lineWidth = 1.4;
      ctx.beginPath();
      var dxm = rule.band * 0.466;
      var slp = dxm / rule.band;
      for (x = -dxm; x <= PAGE_W + PAGE_H * slp; x += 15) {
        ctx.moveTo(x, 0); ctx.lineTo(x - PAGE_H * slp, PAGE_H);
      }
      ctx.stroke();
    }
    if (rule.slant) {
      var top = 0, bot = PAGE_H, dx = (bot - top) * 0.466;
      ctx.strokeStyle = "rgba(170,170,170,0.7)"; ctx.lineWidth = 1.5;
      ctx.beginPath();
      for (x = -dx; x <= PAGE_W; x += 148) { ctx.moveTo(x + dx, top); ctx.lineTo(x, bot); }
      ctx.stroke();
    }
    ctx.strokeStyle = "#FF8080"; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(RED_X, 0); ctx.lineTo(RED_X, PAGE_H); ctx.stroke();
  }

  /* Одна цепочка точек по осевой букв: рисуем текст в офскрин, считаем
     дистанцию штриха до фона и расставляем бусины: сначала по оси толстых
     штрихов, затем по тонким штрихам, затем по окончаниям (чтобы буква была
     дописана до конца). */
  var DOTS_R = 1.6, DOTS_STEP = 4.8;
  function dottedSpine(ctx, text, x, y, css, dotColor, rOverride) {
    ctx.font = css; ctx.textBaseline = "alphabetic";
    var met = ctx.measureText(text);
    var asc = met.actualBoundingBoxAscent || 60, desc = met.actualBoundingBoxDescent || 16;
    var pad = 8, w = Math.ceil(met.width) + pad * 2, h = Math.ceil(asc + desc) + pad * 2;
    if (w < 4 || h < 4) return 0;
    var off = document.createElement("canvas");
    off.width = w; off.height = h;
    var octx = off.getContext("2d");
    octx.font = css; octx.textBaseline = "alphabetic";
    var ox = pad, oy = pad + asc;
    octx.fillStyle = "#000"; octx.fillText(text, ox, oy);
    var data = octx.getImageData(0, 0, w, h).data, n = w * h, i, px, py, q;
    var BIG = 9999, ink = new Uint8Array(n), dist = new Int16Array(n);
    for (i = 0; i < n; i++) { ink[i] = data[i * 4 + 3] > 120 ? 1 : 0; dist[i] = ink[i] ? BIG : 0; }
    for (py = 0; py < h; py++) for (px = 0; px < w; px++) {
      q = py * w + px; if (!ink[q]) continue;
      if (px > 0 && dist[q - 1] + 1 < dist[q]) dist[q] = dist[q - 1] + 1;
      if (py > 0 && dist[q - w] + 1 < dist[q]) dist[q] = dist[q - w] + 1;
    }
    for (py = h - 1; py >= 0; py--) for (px = w - 1; px >= 0; px--) {
      q = py * w + px; if (!ink[q]) continue;
      if (px + 1 < w && dist[q + 1] + 1 < dist[q]) dist[q] = dist[q + 1] + 1;
      if (py + 1 < h && dist[q + w] + 1 < dist[q]) dist[q] = dist[q + w] + 1;
    }
    function max4(px2, py2) {
      var q2 = py2 * w + px2, m = 0;
      if (px2 > 0 && dist[q2 - 1] > m) m = dist[q2 - 1];
      if (px2 + 1 < w && dist[q2 + 1] > m) m = dist[q2 + 1];
      if (py2 > 0 && dist[q2 - w] > m) m = dist[q2 - w];
      if (py2 + 1 < h && dist[q2 + w] > m) m = dist[q2 + w];
      return m;
    }
    function isCap(px2, py2) {
      var D = [[-1, 0, 1, 0], [1, 0, -1, 0], [0, -1, 0, 1], [0, 1, 0, -1]];
      for (var d = 0; d < 4; d++) {
        var ax = px2 + D[d][0], ay = py2 + D[d][1], bx = px2 + D[d][2], by = py2 + D[d][3];
        if (ax < 0 || ay < 0 || bx < 0 || by < 0 || ax >= w || ay >= h || bx >= w || by >= h) continue;
        if (!ink[ay * w + ax] && ink[by * w + bx] && dist[by * w + bx] >= 2) return true;
      }
      return false;
    }
    var dots = [];
    function put(px2, py2) {
      var cx = x + px2 - ox, cy = y + py2 - oy, far = true;
      for (var k = dots.length - 1; k >= 0 && k >= dots.length - 96; k--) {
        var dx = dots[k][0] - cx, dy = dots[k][1] - cy;
        if (dx * dx + dy * dy < DOTS_STEP * DOTS_STEP) { far = false; break; }
      }
      if (far) dots.push([cx, cy]);
    }
    for (var passNo = 1; passNo <= 3; passNo++) {
      for (py = 0; py < h; py++) for (px = 0; px < w; px++) {
        q = py * w + px; if (!ink[q]) continue;
        if (passNo === 1) { if (dist[q] < 2) continue; }
        else if (passNo === 2) { if (dist[q] < 1 || max4(px, py) >= 2) continue; }
        else { if (dist[q] < 1 || max4(px, py) < 2 || !isCap(px, py)) continue; }
        put(px, py);
      }
    }
    if (!dots.length) return 0;
    var R = rOverride || DOTS_R;
    ctx.fillStyle = dotColor || "#64748b"; ctx.beginPath();
    for (i = 0; i < dots.length; i++) { ctx.moveTo(dots[i][0] + R, dots[i][1]); ctx.arc(dots[i][0], dots[i][1], R, 0, Math.PI * 2); }
    ctx.fill();
    return dots.length;
  }

  /* Сегменты как в processPrimoText, но по буквам — для цветовой подсветки */
  function textSegs(text, print) {
    if (!text) return [];
    if (print) return text.split("");
    var arr = [], c1 = "", c2 = text[0];
    arr.push(ins(" ", c2) + c2);
    for (var i = 1; i < text.length; i++) { c1 = c2; c2 = text[i]; arr.push(ins(c1, c2) + c2); }
    arr.push(ins(c2, " "));
    return arr;
  }
  function drawNameDate(ctx) {
    var ny = 66, gapX = 588;
    ctx.textBaseline = "alphabetic";
    ctx.fillStyle = "#374151"; ctx.font = '27px "Segoe UI", Arial, sans-serif';
    ctx.strokeStyle = "#6b7280"; ctx.lineWidth = 1.6;
    ctx.fillText("Имя:", RED_X, ny);
    ctx.beginPath(); ctx.moveTo(RED_X + 64, ny + 9); ctx.lineTo(gapX - 24, ny + 9); ctx.stroke();
    ctx.fillText("Дата:", gapX, ny);
    ctx.beginPath(); ctx.moveTo(gapX + 70, ny + 9); ctx.lineTo(PAGE_W - M_RIGHT, ny + 9); ctx.stroke();
  }

  /* --- Рисование страницы --- */
  function drawPage(canvas, opt) {
    var ctx = canvas.getContext("2d");
    canvas.width = PAGE_W; canvas.height = PAGE_H;
    ctx.fillStyle = "#ffffff"; ctx.fillRect(0, 0, PAGE_W, PAGE_H);
    var rule = RULES[opt.rule] || RULES.slant;
    drawRuling(ctx, rule);
    if (opt.nameDate) drawNameDate(ctx);
    var cap = opt.cap || rowsPerPage(rule, opt.skip);
    var start = (opt.page || 0) * cap;
    ctx.font = opt.css; ctx.textBaseline = "alphabetic"; ctx.lineCap = "round";
    var sk = opt.skip ? 2 : 1;
    var hasHl = opt.hl && Object.keys(opt.hl).length;
    var printMode = opt.mode === "print";
    var base = opt.style === "gray" ? "#9aa2a9" : "#20242c";
    for (var i = 0; i < cap && start + i < opt.rows.length; i++) {
      var row = opt.rows[start + i];
      if (!row || !row.t) continue;
      var x = RED_X + 6 + (row.ind || 0);
      var y;
      if (rule.step) y = M_TOP + rule.step * (i * sk + 1);
      else if (rule.textStep) y = Math.ceil(M_TOP / rule.textStep) * rule.textStep + rule.textStep * i * sk;
      else y = M_TOP + ((rule.band || 24) + (rule.gap || 47)) * i * sk + (rule.band || 24);
      var src = row.t, lineTxt;
      if (printMode) lineTxt = String(src);
      else lineTxt = processPrimoText(src);
      if (hasHl) {
        var xx = x, arr = textSegs(src, printMode);
        for (var k = 0; k < arr.length; k++) {
          var seg = arr[k], ch = seg.charAt(seg.length - 1);
          var col = opt.hl[ch] || (opt.style === "dots" ? "#64748b" : base);
          var bold = !!opt.hl[ch]; /* цветные буквы — чуть жирнее */
          if (opt.style === "outline") {
            ctx.setLineDash([]); ctx.lineJoin = "round";
            ctx.strokeStyle = col; ctx.lineWidth = bold ? 4.2 : 3.2; ctx.strokeText(seg, xx, y);
            ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 1.4; ctx.strokeText(seg, xx, y);
            ctx.fillStyle = "#ffffff"; ctx.fillText(seg, xx, y);
          } else if (opt.style === "dots") {
            if (!dottedSpine(ctx, seg, xx, y, opt.css, col, bold ? 2.2 : 0)) {
              ctx.lineJoin = "round"; ctx.lineCap = "round";
              ctx.strokeStyle = col; ctx.lineWidth = bold ? 2.8 : 2.2; ctx.setLineDash([0.01, 4.2]);
              ctx.strokeText(seg, xx, y); ctx.setLineDash([]);
            }
          } else {
            ctx.setLineDash([]); ctx.fillStyle = col; ctx.fillText(seg, xx, y);
            if (bold) { ctx.lineJoin = "round"; ctx.strokeStyle = col; ctx.lineWidth = 1.1; ctx.strokeText(seg, xx, y); }
          }
          xx += ctx.measureText(seg).width;
        }
      } else if (opt.style === "outline") {
        /* толстая графитовая обводка + белая середина: полая трубочка с каймой ~0.9px */
        var outText = lineTxt;
        ctx.setLineDash([]); ctx.lineJoin = "round";
        ctx.strokeStyle = "#1e293b"; ctx.lineWidth = 3.2; ctx.strokeText(outText, x, y);
        ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 1.4; ctx.strokeText(outText, x, y);
        ctx.fillStyle = "#ffffff"; ctx.fillText(outText, x, y);
      } else if (opt.style === "dots") {
        var dotText = lineTxt;
        if (!dottedSpine(ctx, dotText, x, y, opt.css)) {
          ctx.lineJoin = "round"; ctx.lineCap = "round";
          ctx.strokeStyle = "#1e293b"; ctx.lineWidth = 2.2; ctx.setLineDash([0.01, 4.2]);
          ctx.strokeText(dotText, x, y);
        }
      } else {
        ctx.setLineDash([]);
        ctx.fillStyle = opt.style === "gray" ? "#9aa2a9" : "#20242c";
        ctx.fillText(lineTxt, x, y);
      }
    }
    ctx.setLineDash([]);
  }

  function jpegBytes(canvas) {
    var bin = atob(canvas.toDataURL("image/jpeg", 0.92).split(",")[1]);
    var arr = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
    return arr;
  }
  function pad10(n) { var s = String(n); while (s.length < 10) s = "0" + s; return s; }

  function buildPdf(jpegs) {
    var enc = new TextEncoder();
    var chunks = [], offsets = [], size = 0;
    var nP = jpegs.length, nObj = 2 + nP * 3;
    function pushStr(s) { var u8 = enc.encode(s); chunks.push(u8); size += u8.length; }
    function pushBin(u8) { chunks.push(u8); size += u8.length; }
    var kids = "";
    for (var q = 0; q < nP; q++) kids += (3 + q * 3) + " 0 R ";
    pushStr("%PDF-1.4\n");
    offsets[1] = size;
    pushStr("1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n");
    offsets[2] = size;
    pushStr("2 0 obj\n<< /Type /Pages /Kids [" + kids + "] /Count " + nP + " >>\nendobj\n");
    for (var k = 0; k < nP; k++) {
      var pid = 3 + k * 3;
      offsets[pid] = size;
      pushStr(pid + " 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 " + PDF_W + " " + PDF_H + "] /Resources << /XObject << /Im" + k + " " + (pid + 2) + " 0 R >> /ProcSet [/PDF /ImageC] >> /Contents " + (pid + 1) + " 0 R >>\nendobj\n");
      var content = "q\n" + PDF_W + " 0 0 " + PDF_H + " 0 0 cm\n/Im" + k + " Do\nQ\n";
      offsets[pid + 1] = size;
      pushStr((pid + 1) + " 0 obj\n<< /Length " + content.length + " >>\nstream\n" + content + "endstream\nendobj\n");
      offsets[pid + 2] = size;
      pushStr((pid + 2) + " 0 obj\n<< /Type /XObject /Subtype /Image /Width " + jpegs[k].w + " /Height " + jpegs[k].h + " /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length " + jpegs[k].data.length + " >>\nstream\n");
      pushBin(jpegs[k].data);
      pushStr("\nendstream\nendobj\n");
    }
    var xrefPos = size;
    var xref = "xref\n0 " + (nObj + 1) + "\n0000000000 65535 f \n";
    for (var i = 1; i <= nObj; i++) xref += pad10(offsets[i]) + " 00000 n \n";
    xref += "trailer\n<< /Size " + (nObj + 1) + " /Root 1 0 R >>\nstartxref\n" + xrefPos + "\n%%EOF\n";
    pushStr(xref);
    var out = new Uint8Array(size), pos = 0;
    for (var c = 0; c < chunks.length; c++) { out.set(chunks[c], pos); pos += chunks[c].length; }
    return out;
  }
  function downloadPdf(jpegs, name) {
    var blob = new Blob([buildPdf(jpegs)], { type: "application/pdf" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url; a.download = name || "propisi.pdf";
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
  }

  function mount(host) {
    if (!host || host.dataset.prOn) return;
    host.dataset.prOn = "1";
    host.innerHTML =
      '<div class="pr-presets">' +
      '<button type="button" class="pr-preset" data-preset="school5">Подготовка к школе (5–6 лет)</button>' +
      '<button type="button" class="pr-preset" data-preset="first">1 класс (узкая косая)</button>' +
      '<button type="button" class="pr-preset" data-preset="dys">Дисграфия б–д</button>' +
      '</div>' +
      '<div class="pr-gen">' +
      '<div class="pr-gen__side">' +
      '<div><p class="pr-gen__label">1. Разлиновка</p><select id="prRule">' +
      '<option value="slant">Узкая косая (1 класс)</option>' +
      '<option value="narrow" selected>Узкая линейка (2 класс)</option>' +
      '<option value="wide">Широкая линейка (Старшие)</option>' +
      '<option value="wideMid">Широкая с пунктиром посередине</option>' +
      '<option value="mazin">Частая косая (мазинская)</option>' +
      '<option value="grid">Клетка (5 мм)</option>' +
      '<option value="bigGrid7">Крупная клетка (7 мм — 1 класс)</option>' +
      '<option value="bigGrid10">Крупная клетка (10 мм — дошкольники)</option>' +
      '<option value="clean">Чистый лист</option>' +
      '</select></div>' +
      '<div><p class="pr-gen__label">2. Текст</p><textarea id="prText" rows="5">Во дворе лежит пушистый снег. К горке бегут дети. Они везут санки и ледянку. У дома сидит рыжий пёс. Он смотрит на ребят.</textarea>' +
      '<p class="pr-gen__hint">* Авто-соединение букв. Enter = новый абзац.</p>' +
      '<label class="pr-gen__check"><input type="checkbox" id="prWrap" checked> Перенос длинных слов (дефис)</label></div>' +
      '<div><p class="pr-gen__label">3. Тип шрифта</p>' +
      '<label class="pr-gen__radio"><input type="radio" name="prFontMode" value="cursive" checked> Прописной (Школьный)</label>' +
      '<label class="pr-gen__radio"><input type="radio" name="prFontMode" value="print"> Печатный (Дошкольный)</label>' +
      '<label class="pr-gen__check"><input type="checkbox" id="prCaps"> Сделать все буквы ЗАГЛАВНЫМИ</label>' +
      '<label class="pr-gen__check">Шрифт печатных букв: <select id="prPrintFont" class="pr-gen__fonts"><option value="times" selected>Times New Roman</option><option value="arial">Arial</option><option value="verdana">Verdana</option><option value="comic">Comic Sans MS</option></select></label>' +
      '<div class="pr-gen__check" style="gap:6px">Начертание: <span class="pr-stylesw">' +
      '<label class="pr-sw" title="Обычное"><input type="radio" name="prPrintStyle" value="n" checked><span>А</span></label>' +
      '<label class="pr-sw" title="Жирное"><input type="radio" name="prPrintStyle" value="b"><span class="pr-sw__b">Ж</span></label>' +
      '<label class="pr-sw" title="Курсив"><input type="radio" name="prPrintStyle" value="i"><span class="pr-sw__i">К</span></label>' +
      '<label class="pr-sw" title="Жирный курсив"><input type="radio" name="prPrintStyle" value="bi"><span class="pr-sw__bi">ЖК</span></label>' +
      '</span></div>' +
      '</div>' +
      '<div><p class="pr-gen__label">4. Стиль текста</p>' +
      '<label class="pr-gen__radio"><input type="radio" name="prStyle" value="dots"> Пунктирный (Точки)</label>' +
      '<label class="pr-gen__radio"><input type="radio" name="prStyle" value="outline"> Контурный (Полый)</label>' +
      '<label class="pr-gen__radio"><input type="radio" name="prStyle" value="gray"> Серый (Для обводки)</label>' +
      '<label class="pr-gen__radio"><input type="radio" name="prStyle" value="black" checked> Черный (Сплошной)</label>' +
      '</div>' +
      '<div><p class="pr-gen__label">5. Выделить буквы цветом</p><input id="prColors" class="pr-gen__colors" maxlength="33" placeholder="напр. а у и" autocomplete="off">' +
      '<p class="pr-gen__hint">Гласные — красным, согласные — синим, ь — зелёным, ъ — оранжевым.</p></div>' +
      '<div>' +
      '<label class="pr-gen__check"><input type="checkbox" id="prSkip"> Письмо через строчку (чистая строка под каждой)</label>' +
      '<label class="pr-gen__check"><input type="checkbox" id="prInd"> Красная строка (абзац с отступа, Enter = новый абзац)</label>' +
      '<label class="pr-gen__check"><input type="checkbox" id="prNameDate"> Строка «Имя / Дата» вверху листа</label>' +
      '</div>' +
      '<div><p class="pr-gen__label">6. Повторы и образец</p>' +
      '<label class="pr-gen__check">Чистых строк для письма: <input type="number" id="prRepeat" class="pr-gen__num" min="1" max="20" value="1"></label>' +
      '<label class="pr-gen__check"><input type="checkbox" id="prSample"> Сначала строки с образцом, потом чистые</label>' +
      '<label class="pr-gen__check">Строк с образцом: <select id="prSampleN" class="pr-gen__num"><option value="1">1</option><option value="2" selected>2</option><option value="3">3</option></select></label>' +
      '</div>' +
      '<div class="pr-gen__btns">' +
      '<button type="button" class="pr-gen__pdf" id="prPdf">' + PDF_SVG + 'Скачать PDF</button>' +
      '<button type="button" class="pr-gen__print" id="prPrint" title="Распечатать" aria-label="Распечатать">' + PRINT_SVG + '</button>' +
      '<button type="button" class="pr-pg" id="prPgPrev" hidden title="Предыдущая страница" aria-label="Предыдущая страница"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 6-6 6 6 6"/></svg></button>' +
      '<button type="button" class="pr-pg" id="prPgNext" hidden title="Следующая страница" aria-label="Следующая страница"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg></button>' +
      '</div>' +
      '<p class="pr-gen__state" id="prFontState">Загрузка шрифта...</p>' +
      '</div>' +
      '<div class="pr-gen__paper"><canvas id="prCanvas" aria-label="Предпросмотр тетрадного листа"></canvas></div>' +
      '</div>';
    var ruleSel = host.querySelector("#prRule");
    var textEl = host.querySelector("#prText");
    var canvas = host.querySelector("#prCanvas");
    var stateEl = host.querySelector("#prFontState");
    var skipEl = host.querySelector("#prSkip");
    var indEl = host.querySelector("#prInd");
    var wrapEl = host.querySelector("#prWrap");
    var nameEl = host.querySelector("#prNameDate");
    var colorsEl = host.querySelector("#prColors");
    var capsEl = host.querySelector("#prCaps");
    var repeatEl = host.querySelector("#prRepeat");
    var sampleEl = host.querySelector("#prSample");
    var sampleNEl = host.querySelector("#prSampleN");
    var printFontEl = host.querySelector("#prPrintFont");
    var printStyleEls = host.querySelectorAll('input[name="prPrintStyle"]');
    var pgPrev = host.querySelector("#prPgPrev");
    var pgNext = host.querySelector("#prPgNext");
    var stateObj = null, curPage = 0, MAX_PAGES = 20;
    var measure = document.createElement("canvas").getContext("2d");

    function parseHl(v) {
      var m = {}, s = String(v || "").toLowerCase(), VOW = "аеёиоуыэюя";
      for (var i = 0; i < s.length; i++) {
        var c = s[i];
        if (!/[а-яё]/.test(c) || m[c]) continue;
        var col = VOW.indexOf(c) !== -1 ? "#c62828" : (c === "ь" ? "#2e7d32" : c === "ъ" ? "#e65100" : "#1565c0"); /* гласные — красный, ь — зелёный, ъ — оранжевый, согласные — синий */
        m[c] = col; m[c.toUpperCase()] = col;
      }
      return m;
    }

    function refresh() {
      var rule = RULES[ruleSel.value] || RULES.slant;
      var styleEl = host.querySelector('input[name="prStyle"]:checked');
      var modeEl = host.querySelector('input[name="prFontMode"]:checked');
      var mode = modeEl ? modeEl.value : "cursive";
      var caps = mode === "print" && capsEl.checked;
      var srcText = caps ? textEl.value.toUpperCase() : textEl.value;
      var skip = skipEl.checked;
      var rep = Math.max(1, Math.min(20, parseInt(repeatEl.value, 10) || 1));
      repeatEl.value = rep;
      var sample = sampleEl.checked;
      var fam = mode === "print" ? (PRINT_FONTS[printFontEl.value] || FONT_PRINT) : FONT_CSS;
      var styleOn = host.querySelector('input[name="prPrintStyle"]:checked');
      var pre = mode === "print" && styleOn ? ({ n: "", b: "bold", i: "italic", bi: "bold italic" }[styleOn.value] || "") : "";
      var indPx = indEl.checked ? 118 : 0; /* красная строка ~2 см */
      var fit = fitText(measure, srcText, rule, PAGE_W - RED_X - 30 - M_RIGHT, skip, fam, pre, indPx, wrapEl.checked);
      var rows = [];
      var sampleN = Math.max(1, Math.min(3, parseInt(sampleNEl.value, 10) || 2));
      for (var li = 0; li < fit.lines.length; li++) {
        if (sample) {
          for (var s = 0; s < sampleN; s++) rows.push(fit.lines[li]);
          for (var r = 0; r < rep; r++) rows.push(null);
        } else {
          for (var r2 = 0; r2 < rep; r2++) rows.push(fit.lines[li]);
        }
      }
      var cap = rowsPerPage(rule, skip);
      var totalPages = Math.max(1, Math.ceil(rows.length / cap));
      if (totalPages > MAX_PAGES) {
        rows = rows.slice(0, MAX_PAGES * cap);
        totalPages = MAX_PAGES;
      }
      var page = Math.min(curPage, totalPages - 1);
      drawPage(canvas, { rule: ruleSel.value, css: fit.css, rows: rows, cap: cap, page: page, style: styleEl ? styleEl.value : "black", skip: skip, nameDate: nameEl.checked, hl: parseHl(colorsEl.value), mode: mode });
      stateObj = { rows: rows, cap: cap, totalPages: totalPages, css: fit.css, rule: ruleSel.value, style: styleEl ? styleEl.value : "black", skip: skip, nameDate: nameEl.checked, hl: parseHl(colorsEl.value), mode: mode };
      stateEl.textContent = "Шрифт PrimoFont загружен. Страниц А4: " + totalPages + (totalPages > 1 ? " (лист " + (page + 1) + ", кнопки ◀ ▶)" : "") + ".";
      pgPrev.hidden = pgNext.hidden = totalPages < 2;
    }

    function renderJpegs() {
      var jpegs = [];
      if (!stateObj) return jpegs;
      for (var p = 0; p < stateObj.totalPages; p++) {
        var off = document.createElement("canvas");
        drawPage(off, { rule: stateObj.rule, css: stateObj.css, rows: stateObj.rows, cap: stateObj.cap, page: p, style: stateObj.style, skip: stateObj.skip, nameDate: stateObj.nameDate, hl: stateObj.hl, mode: stateObj.mode });
        jpegs.push({ w: off.width, h: off.height, data: jpegBytes(off) });
      }
      return jpegs;
    }
    function pageOpts(p) {
      return { rule: stateObj.rule, css: stateObj.css, rows: stateObj.rows, cap: stateObj.cap, page: p, style: stateObj.style, skip: stateObj.skip, nameDate: stateObj.nameDate, hl: stateObj.hl, mode: stateObj.mode };
    }
    function setCur(o) {
      stateObj = { rows: o.rows, cap: o.cap, totalPages: Math.max(1, Math.ceil(o.rows.length / o.cap)), css: o.css, rule: o.rule, style: o.style, skip: o.skip, nameDate: o.nameDate, hl: o.hl, mode: o.mode };
    }

    ruleSel.addEventListener("change", function () { curPage = 0; refresh(); });
    textEl.addEventListener("input", function () { curPage = 0; refresh(); });
    skipEl.addEventListener("change", function () { curPage = 0; refresh(); });
    indEl.addEventListener("change", refresh);
    wrapEl.addEventListener("change", function () { curPage = 0; refresh(); });
    nameEl.addEventListener("change", refresh);
    colorsEl.addEventListener("input", refresh);
    capsEl.addEventListener("change", refresh);
    repeatEl.addEventListener("input", function () { curPage = 0; refresh(); });
    sampleEl.addEventListener("change", function () { curPage = 0; refresh(); });
    sampleNEl.addEventListener("change", refresh);
    printFontEl.addEventListener("change", refresh);
    for (var psi = 0; psi < printStyleEls.length; psi++) printStyleEls[psi].addEventListener("change", refresh);
    var fontModes = host.querySelectorAll('input[name="prFontMode"]');
    for (var fi = 0; fi < fontModes.length; fi++) fontModes[fi].addEventListener("change", refresh);
    var radios = host.querySelectorAll('input[name="prStyle"]');
    for (var i = 0; i < radios.length; i++) radios[i].addEventListener("change", refresh);
    pgPrev.addEventListener("click", function () { if (curPage > 0) { curPage--; refresh(); } });
    pgNext.addEventListener("click", function () { if (stateObj && curPage < stateObj.totalPages - 1) { curPage++; refresh(); } });
    var PRESETS = {
      school5: { rule: "bigGrid10", font: "print", caps: true, text: "А Б В Г Д Е Ж З\n0 1 2 3 4 5 6 7 8 9", rep: 3, sample: 1 },
      first: { rule: "slant", font: "cursive", caps: false, text: "А а Б б В в Г г Д д Е е Ж ж З з", rep: 2, sample: 1 },
      dys: { rule: "narrow", font: "cursive", caps: false, text: "б д б д б д\nбод дуб доб боб\nбуд дубы бобы", rep: 3, sample: 2 }
    };
    var presetBar = host.querySelector(".pr-presets");
    presetBar.addEventListener("click", function (e) {
      var b = e.target.closest("button[data-preset]");
      if (!b) return;
      var p = PRESETS[b.getAttribute("data-preset")];
      if (!p) return;
      ruleSel.value = p.rule;
      var fm = host.querySelector('input[name="prFontMode"][value="' + p.font + '"]');
      if (fm) fm.checked = true;
      capsEl.checked = p.caps;
      textEl.value = p.text;
      colorsEl.value = b.getAttribute("data-preset") === "dys" ? "б д" : "";
      repeatEl.value = p.rep;
      sampleEl.checked = true;
      sampleNEl.value = String(p.sample);
      curPage = 0;
      refresh();
    });
    host.querySelector("#prPdf").addEventListener("click", function () {
      downloadPdf(renderJpegs(), "propisi.pdf");
    });
    host.querySelector("#prPrint").addEventListener("click", function () {
      var box = null;
      if (stateObj && stateObj.totalPages > 1) {
        box = document.createElement("div");
        box.className = "pr-print-pages";
        for (var p = 0; p < stateObj.totalPages; p++) {
          var c = document.createElement("canvas");
          drawPage(c, pageOpts(p));
          box.appendChild(c);
        }
        document.body.appendChild(box);
      }
      var cleanup = function () {
        document.body.classList.remove("pr-printing");
        document.body.classList.remove("pr-printing-multi");
        if (box) box.remove();
        window.removeEventListener("afterprint", cleanup);
      };
      window.addEventListener("afterprint", cleanup);
      document.body.classList.add("pr-printing");
      if (box) document.body.classList.add("pr-printing-multi");
      window.print();
      setTimeout(cleanup, 3000);
    });

    function fontReady() {
      if (stateEl) stateEl.textContent = "Шрифт PrimoFont загружен.";
      refresh();
    }
    window.__prFontReload = refresh; /* вызов из bootstrap автономного файла после FontFace.add */
    if (document.fonts && document.fonts.load) {
      document.fonts.load('58px "PrimoFont"').then(fontReady, fontReady);
      document.fonts.load('66px "PrimoFont"').then(fontReady, fontReady);
    } else {
      fontReady();
    }
    refresh();
  }

  function init() { mount(document.getElementById("boltunTextHost")); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();

  return { mount: mount, buildPdf: buildPdf, _drawPage: drawPage, _drawRuling: drawRuling, _wrap: wrapLines, _p: processPrimoText, _RULES: RULES };
})();



