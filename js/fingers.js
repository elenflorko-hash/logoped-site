/* Пальчиковая гимнастика: 4 упражнения (сетка 2×2), фазы-иконки, ритм с повторами и новогодний финал (Web Audio). */
window.FINGERS_HW = (function () {
  /* Каждое упражнение — 5 повторов цепочки; «Колечки» — 1 проход вперёд-обратно. */
  const GOAL = 4;
  const BEAT_MS = 900;
  const PHOTO_POSES = { fist: 1, edge: 1, open: 1, rabbit: 1, goat: 1, ring1: 1, ring2: 1, ring3: 1, ring4: 1, blinUp: 1, blinDown: 1 };
  const GRID = document.getElementById("fingerGrid");
  const COUNTER = document.getElementById("fingerCounter");

  const EX = [
    {
      name: "Кулак — ребро — ладонь", tag: "межполушарное переключение",
      desc: "Меняем положение кистей на столе по очереди: сжатый кулак → ладонь ребром → раскрытая ладонь.",
      phases: [["Кулак", "fist", "✊"], ["Ребро", "edge", "🤚"], ["Ладонь", "open", "🖐️"]],
      reps: 5
    },
    {
      name: "Колечки", tag: "координация пальцев",
      desc: "По очереди соединяем большой палец с указательным, средним, безымянным и мизинцем — вперёд и обратно, 1 раз.",
      phases: [["Указ.", "ring1", "👌"], ["Средн.", "ring2", "👌"], ["Безым.", "ring3", "👌"], ["Мизин.", "ring4", "👌"]],
      reps: 1, seq: [0, 1, 2, 3, 2, 1, 0]
    },
    {
      name: "Зайчик и Коза", tag: "переключение поз",
      desc: 'Показываем «Зайчика» (указательный и средний вверх), затем меняем на «Козу» (указательный и мизинец) — сначала по одной руке, потом двумя сразу.',
      phases: [["Зайчик", "rabbit", "✌️"], ["Коза", "goat", "🤘"]],
      reps: 5
    },
    {
      name: "Блинчики на сковородке", tag: "динамический праксис",
      desc: "Одна рука лежит на столе ладонью вверх, другая — ладонью вниз. Одновременно переворачиваем обе руки под счёт — 5 раз.",
      phases: [["Вверх", "blinUp", "🤲"], ["Вниз", "blinDown", "🙌"]],
      reps: 5
    }
  ];

  function repsOf(i) { return EX[i].reps || 1; }
  function seqOf(i) {
    const e = EX[i];
    if (e.seq) return e.seq;
    const s = [];
    for (let j = 0; j < e.phases.length; j++) s.push(j);
    return s;
  }

  let code = "";
  let done = [];
  let timer = null;
  let exitTimer = null;
  let exitCard = null;
  let runningIdx = -1;

  function storageKey() { return "florko_hw_fingers_v2_" + code; }

  function loadDone() {
    done = [];
    if (!code) return;
    try {
      const raw = JSON.parse(localStorage.getItem(storageKey()) || "[]");
      if (Array.isArray(raw)) done = raw.filter(function (n) { return n >= 0 && n < EX.length; });
    } catch (e) {}
  }

  function saveDone() {
    if (!code) return;
    try { localStorage.setItem(storageKey(), JSON.stringify(done)); } catch (e) {}
  }

  function isDone(i) { return done.indexOf(i) !== -1; }

  function updateCounter() {
    if (COUNTER) COUNTER.textContent = "Выполнено упражнений: " + done.length + " из " + GOAL;
  }

  function autoMarkBlockDone() {
    const btn = document.getElementById("hwDone2");
    if (!btn) return;
    if (done.length >= GOAL && btn.getAttribute("aria-pressed") !== "true") btn.click();
  }

  let actx = null;
  function clickBeat(strong) {
    if (!actx) return;
    try {
      const t = actx.currentTime;
      const o = actx.createOscillator();
      const g = actx.createGain();
      o.type = "sine";
      o.frequency.value = strong ? 880 : 620;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(strong ? 0.28 : 0.18, t + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.22);
      o.connect(g); g.connect(actx.destination);
      o.start(t); o.stop(t + 0.25);
    } catch (e) {}
  }

  function note(freq, at, dur, vol, type) {
    if (!actx) return;
    try {
      const o = actx.createOscillator();
      const g = actx.createGain();
      o.type = type || "triangle";
      o.frequency.value = freq;
      g.gain.setValueAtTime(0.0001, at);
      g.gain.exponentialRampToValueAtTime(vol, at + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, at + dur);
      o.connect(g); g.connect(actx.destination);
      o.start(at); o.stop(at + dur + 0.05);
    } catch (e) {}
  }

  function repChime() {
    if (!actx) return;
    const t = actx.currentTime;
    note(659.25, t, 0.3, 0.22);
    note(987.77, t + 0.12, 0.35, 0.22);
  }

  function fanfare() {
    if (!actx) return;
    const t = actx.currentTime;
    const seqN = [523.25, 659.25, 783.99, 1046.5];
    for (let j = 0; j < seqN.length; j++) note(seqN[j], t + j * 0.13, 0.35, 0.25, "square");
    note(1318.5, t + 0.52, 0.5, 0.2);
  }

  const VICTORY_NOTES = [
    [329.63, 1], [329.63, 1], [349.23, 1], [392.0, 1],
    [392.0, 1], [349.23, 1], [329.63, 1], [261.63, 1],
    [261.63, 1], [293.66, 1], [329.63, 1], [329.63, 1.5],
    [293.66, 0.5], [293.66, 2]
  ];
  function victoryMusic() {
    if (!actx) return;
    const t0 = actx.currentTime + 0.1;
    const beat = 0.42;
    let at = t0;
    for (let rep = 0; rep < 2; rep++) {
      for (let j = 0; j < VICTORY_NOTES.length; j++) {
        note(VICTORY_NOTES[j][0], at, VICTORY_NOTES[j][1] * beat * 0.95, 0.24, "triangle");
        note(VICTORY_NOTES[j][0] * 2, at, VICTORY_NOTES[j][1] * beat * 0.95, 0.07, "sine");
        at += VICTORY_NOTES[j][1] * beat;
      }
    }
    const chord = [261.63, 329.63, 392.0, 523.25, 659.25];
    for (let j = 0; j < chord.length; j++) note(chord[j], at, 1.6, 0.16, "triangle");
  }

  function cardEl(i) { return GRID ? GRID.querySelector('.fcard[data-idx="' + i + '"]') : null; }

  function clearActive(card) {
    const ph = card.querySelectorAll(".fphase.is-active");
    for (let j = 0; j < ph.length; j++) ph[j].classList.remove("is-active");
  }

  function iconOf(ph, cardIdx) {
    var ic = window.FINGER_ICONS || {};
    var src = ic.poseImgs && ic.poseImgs[ph[1]];
    if (src && PHOTO_POSES[ph[1]]) {
      return '<span class="fphase__glyph" aria-hidden="true">' + ph[2] + "</span>" +
        '<img class="fphase__photo" src="' + src + '" alt="' + ph[0] + '" loading="lazy" onerror="this.remove()">';
    }
    var tone = (ic.tones && ic.tones[cardIdx]) || "#d8d2f8";
    var ringIdx = ph[1].indexOf("ring") === 0 ? parseInt(ph[1].slice(4), 10) - 1 : -1;
    var out = '<svg viewBox="0 0 76 76" role="img" aria-label="' + ph[0] + '">' +
      '<circle cx="38" cy="38" r="36" fill="#ffffff"/>' +
      '<circle cx="38" cy="38" r="26" fill="' + tone + '"/>' +
      (ringIdx >= 0 && ic.ring ? ic.ring(ringIdx) : "") + "</svg>";
    if (ringIdx < 0) out += '<span class="fphase__glyph" aria-hidden="true">' + ph[2] + "</span>";
    if (src) out += '<img src="' + src + '" alt="" loading="lazy" onerror="this.remove()">';
    return out;
  }

  function snapRects() {
    const els = GRID ? GRID.querySelectorAll(".fcard") : [];
    const arr = [];
    for (let j = 0; j < els.length; j++) arr.push({ el: els[j], r: els[j].getBoundingClientRect() });
    return arr;
  }

  function clearFlips() {
    const els = GRID ? GRID.querySelectorAll(".fcard.is-flip") : [];
    for (let j = 0; j < els.length; j++) {
      els[j].classList.remove("is-flip");
      els[j].style.transform = "";
    }
  }

  function flipOthers(before) {
    const after = snapRects();
    for (let j = 0; j < after.length; j++) {
      const el = after[j].el;
      if (el.classList.contains("is-running") || el.classList.contains("is-returning")) continue;
      const dx = before[j].r.left - after[j].r.left;
      const dy = before[j].r.top - after[j].r.top;
      if (!dx && !dy) continue;
      el.classList.add("is-flip");
      el.style.transform = "translate(" + dx + "px, " + dy + "px)";
      void el.offsetWidth;
      el.style.transform = "translate(0px, 0px)";
    }
  }

  function finishExit() {
    if (exitTimer) { clearTimeout(exitTimer); exitTimer = null; }
    if (exitCard) {
      exitCard.classList.remove("is-returning");
      exitCard.style.transform = "";
      exitCard.style.transformOrigin = "";
      exitCard = null;
    }
    clearFlips();
    document.body.classList.remove("finger-running", "finger-exiting");
  }

  function stopRhythm() {
    if (timer) { clearInterval(timer); timer = null; }
    if (exitCard) finishExit();
    if (runningIdx >= 0) {
      const card = cardEl(runningIdx);
      if (card) {
        clearActive(card);
        const bt = card.querySelector(".fcard__beats");
        if (bt) bt.hidden = true;
        const before = snapRects();
        card.classList.remove("is-running");
        card.classList.add("is-returning");
        exitCard = card;
        const after = snapRects();
        flipOthers(before);
        let a = null, b = null;
        for (let j = 0; j < before.length; j++) if (before[j].el === card) a = before[j].r;
        for (let j = 0; j < after.length; j++) if (after[j].el === card) b = after[j].r;
        if (!a || !b) { a = card.getBoundingClientRect(); b = a; }
        const dx = (a.left + a.width / 2) - (b.left + b.width / 2);
        const dy = (a.top + a.height / 2) - (b.top + b.height / 2);
        const sx = a.width / b.width;
        const sy = a.height / b.height;
        card.style.transformOrigin = "center center";
        card.style.transform = "translate(" + dx + "px, " + dy + "px) scale(" + sx + ", " + sy + ")";
        void card.offsetWidth;
        card.style.transform = "translate(0px, 0px) scale(1, 1)";
        document.body.classList.add("finger-exiting");
        exitTimer = setTimeout(finishExit, 390);
      } else {
        document.body.classList.remove("finger-running");
      }
    }
    runningIdx = -1;
  }

  function setDone(i, on) {
    const pos = done.indexOf(i);
    if (on && pos === -1) done.push(i);
    if (!on && pos !== -1) done.splice(pos, 1);
    const card = cardEl(i);
    if (card) {
      card.classList.toggle("is-done", on);
      const db = card.querySelector(".fcard__done");
      if (db) {
        db.setAttribute("aria-pressed", on ? "true" : "false");
        db.textContent = on ? "\u2713 \u0413\u043e\u0442\u043e\u0432\u043e" : "\u2713 \u0421\u0434\u0435\u043b\u0430\u043d\u043e";
      }
    }
    saveDone();
    updateCounter();
    autoMarkBlockDone();
    if (on && done.length >= GOAL) {
      stopRhythm();
    }
  }

  function startRhythm(i) {
    stopRhythm();
    const card = cardEl(i);
    if (!card) return;
    card.classList.remove("is-exiting", "is-returning");
    card.style.transform = "";
    card.style.transformOrigin = "";
    document.body.classList.remove("finger-exiting");
    if (!actx) {
      try { actx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) {}
    }
    if (actx && actx.state === "suspended") actx.resume();
    runningIdx = i;
    const beforeStart = snapRects();
    document.body.classList.add("finger-running");
    card.classList.add("is-running");
    flipOthers(beforeStart);
    const phases = card.querySelectorAll(".fphase");
    const bt = card.querySelector(".fcard__beats");
    if (bt) bt.hidden = false;
    const reps = repsOf(i);
    const seq = seqOf(i);
    const total = seq.length * reps;
    let pipsHtml = "";
    for (let j = 0; j < reps; j++) pipsHtml += '<span class="frep">\u2605</span>';
    if (bt) bt.innerHTML = '<span class="frep-label"></span><span class="freps">' + pipsHtml + "</span>";
    const repLabel = bt ? bt.querySelector(".frep-label") : null;
    const pips = bt ? bt.querySelectorAll(".frep") : [];
    function updLabel(rep) {
      if (!repLabel) return;
      repLabel.textContent = reps > 1 ? "\u266A \u041f\u043E\u0432\u0442\u043E\u0440 " + (rep + 1) + " \u0438\u0437 " + reps : "\u266A \u0412\u043F\u0435\u0440\u0451\u0434 \u2192 \u043D\u0430\u0437\u0430\u0434";
    }
    let beat = 0;
    updLabel(0);
    function step() {
      const p = seq[beat % seq.length];
      clearActive(card);
      phases[p].classList.add("is-active");
      clickBeat(beat % seq.length === 0);
      beat++;
      if (beat >= total) {
        for (let j = 0; j < pips.length; j++) pips[j].classList.add("is-full");
        stopRhythm();
        setDone(i, true);
        celebrate(card);
        fanfare();
      } else {
        if (beat % seq.length === 0) {
          pips[Math.floor(beat / seq.length) - 1].classList.add("is-full");
          repChime();
        }
        updLabel(Math.floor(beat / seq.length));
      }
    }
    step();
    timer = setInterval(step, BEAT_MS);
  }

  function celebrate(card) {
    if (!card) return;
    const colors = ["#ffd94d", "#ff5d5d", "#5db4ff", "#8be08b", "#ff9ad5", "#ffffff"];
    for (let i = 0; i < 18; i++) {
      const s = document.createElement("span");
      s.className = "spark";
      const ang = Math.random() * Math.PI * 2;
      const dist = 40 + Math.random() * 110;
      s.style.left = (15 + Math.random() * 70) + "%";
      s.style.top = (15 + Math.random() * 70) + "%";
      s.style.setProperty("--sx", (Math.cos(ang) * dist).toFixed(0) + "px");
      s.style.setProperty("--sy", (Math.sin(ang) * dist).toFixed(0) + "px");
      s.style.background = colors[i % colors.length];
      card.appendChild(s);
      setTimeout((function (el) { return function () { el.remove(); }; })(s), 1150);
    }
    var pop = function () {
      card.classList.add("is-pop");
      setTimeout(function () {
        card.classList.remove("is-pop");
      }, 700);
    };
    if (card.classList.contains("is-returning")) setTimeout(pop, 400); else pop();
  }

  function pupilFirstName() {
    const db = window.PUPILS_HW;
    if (!db || !code) return "";
    const key = String(code).trim().toUpperCase();
    for (const saved in db) {
      if (String(saved).trim().toUpperCase() === key) {
        const n = (db[saved] && db[saved].name) || "";
        return String(n).trim();
      }
    }
    return "";
  }

  function finaleGreeting() {
    const name = pupilFirstName();
    if (name) {
      return { title: name + ", победа!", sub: "Все 4 упражнения выполнены! Отличная работа!" };
    }
    return { title: "Ура! Победа!", sub: "Все 4 упражнения выполнены! Отличная работа!" };
  }

  function finale() {
    stopRhythm();
    if (!actx) { try { actx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) {} }
    if (actx && actx.state === "suspended") actx.resume();
    const ov = document.createElement("div");
    ov.className = "fy-finale";
    const FLAKE = '<svg class="fy-flake" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2v20M3.5 7l17 10M20.5 7l-17 10M12 5.5 9.5 3M12 5.5 14.5 3M12 18.5 9.5 21M12 18.5 14.5 21M5.2 7.6 2.8 7.1M5.2 7.6 4.6 5.1M18.8 16.4l2.4.5M18.8 16.4l.6 2.5M18.8 7.6l2.4-.5M18.8 7.6l.6-2.5M5.2 16.4l-2.4.5M5.2 16.4l-.6 2.5"/></svg>';
    const gr = finaleGreeting();
    ov.innerHTML = '<canvas></canvas>' +
      '<div class="fy-card"><div class="fy-title">' + FLAKE + gr.title + '</div>' +
      '<div class="fy-sub">' + gr.sub + '</div>' +
      '<button type="button" class="fy-close">Продолжить →</button></div>';
    document.body.appendChild(ov);
    victoryMusic();
    const cv = ov.querySelector("canvas");
    const ctx = cv.getContext("2d");
    function size() {
      cv.width = window.innerWidth; cv.height = window.innerHeight;
      makeTwinkles();
    }
    size();
    window.addEventListener("resize", size);
    const COLORS = ["#ffd23f", "#e9b949", "#d9a441", "#fff3d6", "#e2574a", "#c0392b", "#f0e6c8", "#b7c4a8"];
    const GOLD = ["#ffd23f", "#e9b949", "#fff3d6"];
    const balls = [], sparks = [], ribbons = [], confetti = [], rockets = [], rings = [], flakes = [];
    let twinkles = [];
    function rnd(a, b) { return a + Math.random() * (b - a); }
    function pick() { return COLORS[(Math.random() * COLORS.length) | 0]; }
    function makeTwinkles() {
      twinkles = [];
      const n = Math.round(cv.width * cv.height / 9000);
      for (let i = 0; i < n; i++) twinkles.push({ x: rnd(0, cv.width), y: rnd(0, cv.height * 0.8), r: rnd(0.6, 1.8), ph: rnd(0, 6.28), sp: rnd(0.8, 2.2) });
    }
    function explode(x, y) {
      const col = pick();
      for (let j = 0; j < 30; j++) {
        const ang = (j / 30) * Math.PI * 2 + rnd(-0.08, 0.08), sp = rnd(1.8, 5.2);
        balls.push({ x: x, y: y, vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp, r: rnd(3.2, 6.5), col: Math.random() < 0.35 ? GOLD[(Math.random() * 3) | 0] : col, life: 1 });
      }
      for (let j = 0; j < 18; j++) {
        const ang = Math.random() * Math.PI * 2, sp = rnd(0.8, 3.4);
        sparks.push({ x: x, y: y, vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp, life: 1 });
      }
      rings.push({ x: x, y: y, r: 4, vr: rnd(3.2, 4.6), life: 1, col: pick() });
      for (let j = 0; j < 14; j++) {
        confetti.push({ x: x, y: y, vx: rnd(-3.8, 3.8), vy: rnd(-3.8, 1), rot: rnd(0, 3.14), vr: rnd(-0.25, 0.25), col: pick(), life: 1 });
      }
      for (let j = 0; j < 4; j++) {
        flakes.push({ x: x + rnd(-40, 40), y: y + rnd(-30, 30), vx: rnd(-0.8, 0.8), vy: rnd(0.5, 1.3), r: rnd(3, 6), rot: rnd(0, 3.14), vr: rnd(-0.06, 0.06), sway: rnd(0, 6.28), life: 1 });
      }
    }
    const t0 = performance.now();
    let lastRocket = 0, raf = 0;
    function frame(now) {
      const el = now - t0;
      ctx.clearRect(0, 0, cv.width, cv.height);
      for (let j = 0; j < twinkles.length; j++) {
        const t = twinkles[j];
        ctx.globalAlpha = 0.2 + 0.4 * (0.5 + 0.5 * Math.sin(now / 1000 * t.sp + t.ph));
        ctx.fillStyle = "#fff6dd";
        ctx.beginPath(); ctx.arc(t.x, t.y, t.r, 0, 6.29); ctx.fill();
      }
      ctx.globalAlpha = 1;
      if (el < 14000) {
        if (now - lastRocket > 430) {
          lastRocket = now;
          const edge = Math.random();
          const rx = edge < 0.3 ? rnd(0, cv.width * 0.15) : (edge < 0.6 ? rnd(cv.width * 0.85, cv.width) : rnd(cv.width * 0.15, cv.width * 0.85));
          rockets.push({ x: rx, y: cv.height + 8, vy: rnd(-10.5, -8), tx: rx + rnd(-100, 100), ty: rnd(cv.height * 0.12, cv.height * 0.45) });
        }
        if (Math.random() < 0.4) ribbons.push({ x: rnd(10, cv.width - 10), y: -30, vy: rnd(1.2, 2.8), amp: rnd(5, 16), ph: rnd(0, 6.28), len: rnd(26, 62), col: pick() });
        if (Math.random() < 0.05) explode(rnd(cv.width * 0.15, cv.width * 0.85), rnd(cv.height * 0.18, cv.height * 0.5));
      }
      for (let j = rockets.length - 1; j >= 0; j--) {
        const r = rockets[j];
        const py = r.y;
        r.x += (r.tx - r.x) * 0.01; r.y += r.vy;
        ctx.strokeStyle = "rgba(255,236,180,0.45)"; ctx.lineWidth = 2; ctx.lineCap = "round";
        ctx.beginPath(); ctx.moveTo(r.x, py + 14); ctx.lineTo(r.x, r.y); ctx.stroke();
        ctx.fillStyle = "#fff3d6";
        ctx.beginPath(); ctx.arc(r.x, r.y, 2.4, 0, 6.29); ctx.fill();
        if (r.y <= r.ty) { explode(r.x, r.y); rockets.splice(j, 1); }
      }
      for (let j = rings.length - 1; j >= 0; j--) {
        const rg = rings[j];
        rg.r += rg.vr; rg.vr *= 0.965; rg.life -= 0.028;
        if (rg.life <= 0) { rings.splice(j, 1); continue; }
        ctx.globalAlpha = Math.max(rg.life, 0) * 0.85;
        ctx.strokeStyle = rg.col; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.arc(rg.x, rg.y, rg.r, 0, 6.29); ctx.stroke();
        ctx.globalAlpha = 1;
      }
      for (let j = balls.length - 1; j >= 0; j--) {
        const b = balls[j];
        b.x += b.vx; b.y += b.vy; b.vy += 0.045; b.vx *= 0.985; b.life -= 0.014;
        if (b.life <= 0) { balls.splice(j, 1); continue; }
        ctx.globalAlpha = Math.max(b.life, 0);
        ctx.fillStyle = b.col;
        ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, 6.29); ctx.fill();
        ctx.fillStyle = "rgba(255,255,255,0.85)";
        ctx.beginPath(); ctx.arc(b.x - b.r * 0.35, b.y - b.r * 0.35, b.r * 0.28, 0, 6.29); ctx.fill();
        ctx.globalAlpha = 1;
      }
      for (let j = sparks.length - 1; j >= 0; j--) {
        const s = sparks[j];
        s.x += s.vx; s.y += s.vy; s.vy += 0.03; s.life -= 0.02;
        if (s.life <= 0) { sparks.splice(j, 1); continue; }
        ctx.globalAlpha = Math.max(s.life, 0);
        ctx.fillStyle = "#ffe9a8";
        ctx.fillRect(s.x, s.y, 2, 2);
        ctx.globalAlpha = 1;
      }
      for (let j = confetti.length - 1; j >= 0; j--) {
        const c = confetti[j];
        c.x += c.vx; c.y += c.vy; c.vy += 0.05; c.rot += c.vr; c.life -= 0.011;
        if (c.life <= 0) { confetti.splice(j, 1); continue; }
        ctx.globalAlpha = Math.max(c.life, 0);
        ctx.save(); ctx.translate(c.x, c.y); ctx.rotate(c.rot);
        ctx.fillStyle = c.col; ctx.fillRect(-4, -2, 8, 4);
        ctx.restore(); ctx.globalAlpha = 1;
      }
      for (let j = flakes.length - 1; j >= 0; j--) {
        const f = flakes[j];
        f.sway += 0.05; f.x += f.vx + Math.sin(f.sway) * 0.5; f.y += f.vy; f.rot += f.vr; f.life -= 0.009;
        if (f.life <= 0 || f.y > cv.height + 20) { flakes.splice(j, 1); continue; }
        ctx.globalAlpha = Math.max(f.life, 0) * 0.95;
        ctx.strokeStyle = "#fff6e3"; ctx.lineWidth = 1.2; ctx.lineCap = "round";
        ctx.save(); ctx.translate(f.x, f.y); ctx.rotate(f.rot);
        for (let k = 0; k < 3; k++) {
          ctx.rotate(Math.PI / 3);
          ctx.beginPath(); ctx.moveTo(-f.r, 0); ctx.lineTo(f.r, 0); ctx.stroke();
        }
        ctx.restore(); ctx.globalAlpha = 1;
      }
      for (let j = ribbons.length - 1; j >= 0; j--) {
        const r = ribbons[j];
        r.y += r.vy; r.ph += 0.08;
        if (r.y - r.len > cv.height) { ribbons.splice(j, 1); continue; }
        ctx.strokeStyle = r.col; ctx.lineWidth = 2.4; ctx.lineCap = "round";
        ctx.beginPath();
        for (let k = 0; k <= 8; k++) {
          const yy = r.y - r.len * (k / 8);
          const xx = r.x + Math.sin(r.ph + k * 0.7) * r.amp;
          if (k === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy);
        }
        ctx.stroke();
      }
      raf = requestAnimationFrame(frame);
    }
    raf = requestAnimationFrame(frame);
    ov.querySelector(".fy-close").addEventListener("click", function () {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", size);
      ov.remove();
    });
  }

  function render() {
    if (!GRID) return;
    let html = "";
    for (let i = 0; i < EX.length; i++) {
      const e = EX[i];
      let ph = "";
      for (let j = 0; j < e.phases.length; j++) {
        if (j > 0) ph += '<span class="fcard__arrow">&rarr;</span>';
        ph += '<div class="fphase"><span class="fphase__icon" aria-hidden="true">' + iconOf(e.phases[j], i) + '</span><span class="fphase__label">' + e.phases[j][0] + "</span></div>";
      }
      const d = isDone(i);
      html += '<div class="fcard' + (d ? " is-done" : "") + '" data-idx="' + i + '">' +
        '<div class="fcard__title">' + (i + 1) + ". \u00AB" + e.name + "\u00BB</div>" +
        '<div class="fcard__tag">' + e.tag + "</div>" +
        '<p class="fcard__desc">' + e.desc + "</p>" +
        '<div class="fcard__phases">' + ph + "</div>" +
        '<div class="fcard__actions">' +
        '<button type="button" class="fcard__rhythm">\u25B6 \u0417\u0430\u0434\u0430\u0442\u044C \u0440\u0438\u0442\u043C' + (repsOf(i) > 1 ? ' (' + repsOf(i) + ' \u043F\u043E\u0432\u0442\u043E\u0440\u043E\u0432)' : ' (\u0432\u043F\u0435\u0440\u0451\u0434-\u043E\u0431\u0440\u0430\u0442\u043D\u043E)') + '</button>' +
        '<button type="button" class="fcard__done" aria-pressed="' + (d ? "true" : "false") + '">' + (d ? "\u2713 \u0413\u043e\u0442\u043e\u0432\u043e" : "\u2713 \u0421\u0434\u0435\u043b\u0430\u043d\u043e") + "</button>" +
        "</div>" +
        '<div class="fcard__beats" hidden></div>' +
        "</div>";
    }
    GRID.innerHTML = html;
    const rbs = GRID.querySelectorAll(".fcard__rhythm");
    for (let j = 0; j < rbs.length; j++) {
      rbs[j].addEventListener("click", function () {
        const idx = parseInt(this.closest(".fcard").getAttribute("data-idx"), 10);
        startRhythm(idx);
      });
    }
    const dbs = GRID.querySelectorAll(".fcard__done");
    for (let j = 0; j < dbs.length; j++) {
      dbs[j].addEventListener("click", function () {
        const card = this.closest(".fcard");
        stopRhythm();
        setDone(parseInt(card.getAttribute("data-idx"), 10), !card.classList.contains("is-done"));
      });
    }
    updateCounter();
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && runningIdx >= 0) stopRhythm();
  });
  document.addEventListener("click", function (e) {
    if (runningIdx < 0) return;
    if (e.target && e.target.closest && e.target.closest(".fcard.is-running")) return;
    stopRhythm();
  });

  render();

  return {
    onOpen: function (c) {
      code = c || "";
      loadDone();
      render();
      autoMarkBlockDone();
    },
    onClose: function () {
      stopRhythm();
      code = "";
    }
  };
})();
