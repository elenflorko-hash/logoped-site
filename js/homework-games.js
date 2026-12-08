/* Интерактивные тренажёры кабинета: «Звёздная дорожка» (SVG), «Поймай звук», таймеры гимнастики. */
window.HW_GAMES = (function () {
  const timerBlocks = Array.prototype.slice.call(document.querySelectorAll(".ex-timer"));
  var phzStop = function () {};

  /* ---------- Вкладки режима отдыха: приглушённая подсветка ---------- */
  /* Универсально для любого ученика: если в панели блока есть карточка «Отдыхаем!»
     (.hw-break), вкладка получает класс is-rest (мягкий стиль в CSS).
     Вкладка остаётся кликабельной: родитель может открыть её и увидеть карточку. */
  Array.prototype.slice.call(document.querySelectorAll("#hwNav .hw-tab")).forEach(function (tab) {
    var n = Number(tab.getAttribute("data-tab"));
    var panel = document.getElementById("hwPanel" + n);
    if (!panel || !panel.querySelector(".hw-break")) return;
    tab.classList.add("is-rest");
    tab.title = "Режим отдыха: блок сейчас не выполняется";
  });

  var TEST_MODE = false;
  try { TEST_MODE = new URLSearchParams(window.location.search).get("mode") === "teacher"; } catch (e) {}
  function tKey(k) { return TEST_MODE ? "florko_test_" + k : k; }

  /* ---------------- «Звёздная дорожка» (HTML + SVG) ---------------- */
  const GOAL = 7;
  const TARGET = 3;
  const START_X = 90, END_X = 800, TRACK_Y = 340;
  const RETURN_SPEED = GOAL / 1.6;

  const stage = document.querySelector(".star-stage");
  const starToken = document.getElementById("starToken");
  const starTrail = document.getElementById("starTrail");
  const starMsg = document.getElementById("starMsg");
  const starTime = document.getElementById("starTime");
  const starCount = document.getElementById("starCount");
  const starCountDone = document.getElementById("starCountDone");
  const starResetBtn = document.getElementById("starResetBtn");
  const starBlowBtn = document.getElementById("starBlowBtn");

  let starCode = "";
  let attempts = 0;
  let progress = 0;
  let hold = false;
  let celebrating = false;
  let returning = false;
  let blowingPrev = false;
  let lastTime = 0;

  /* ---------------- Звук: ветер при выдохе + перезвон при успехе ---------------- */
  let sctx = null;
  let windSrc = null;
  let windGain = null;

  function ensureAudio() {
    if (sctx) { if (sctx.state === "suspended") sctx.resume(); return; }
    try {
      sctx = window.HW_SND ? window.HW_SND.ctx() : new (window.AudioContext || window.webkitAudioContext)();
      if (!sctx) return;
      const len = Math.floor(sctx.sampleRate * 2);
      const buf = sctx.createBuffer(1, len, sctx.sampleRate);
      const data = buf.getChannelData(0);
      let brown = 0;
      for (let i = 0; i < len; i++) {
        const white = Math.random() * 2 - 1;
        brown = (brown + 0.02 * white) / 1.02;
        data[i] = brown * 3.5;
      }
      windSrc = sctx.createBufferSource();
      windSrc.buffer = buf;
      windSrc.loop = true;
      const bp = sctx.createBiquadFilter();
      bp.type = "bandpass";
      bp.frequency.value = 1000;
      bp.Q.value = 0.6;
      windGain = sctx.createGain();
      windGain.gain.value = 0.0001;
      windSrc.connect(bp);
      bp.connect(windGain);
      windGain.connect(window.HW_SND ? window.HW_SND.bus() : sctx.destination);
      windSrc.start();
    } catch (e) { sctx = null; }
  }

  function chime() {
    if (!sctx) return;
    try {
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach(function (f, i) {
        const t = sctx.currentTime + i * 0.11;
        const o = sctx.createOscillator();
        const g = sctx.createGain();
        o.type = "triangle";
        o.frequency.value = f;
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(0.22, t + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.6);
        o.connect(g);
        g.connect(sctx.destination);
        o.start(t);
        o.stop(t + 0.65);
      });
    } catch (e) {}
  }

  function fmt(sec) {
    return sec.toFixed(1).replace(".", ",");
  }

  function attemptsKey() { return tKey("florko_hw_star_done_" + starCode); }

  function loadAttempts() {
    let v = 0;
    try { v = parseInt(localStorage.getItem(attemptsKey()) || "0", 10); } catch (e) {}
    attempts = isNaN(v) ? 0 : v;
    updateCountUI();
  }

  function autoMarkBlockDone() {
    const btn = document.getElementById("hwDone1");
    if (!btn || btn.dataset.rest) return;
    if (attempts >= TARGET && btn.getAttribute("aria-pressed") !== "true") btn.click();
  }

  function updateCountUI() {
    const shown = Math.min(attempts, TARGET);
    if (starCount) starCount.textContent = String(shown);
    if (starCountDone) starCountDone.hidden = shown < TARGET;
    if (starResetBtn) starResetBtn.hidden = shown < TARGET;
    if (starBlowBtn) starBlowBtn.classList.remove("is-pressing");
  }

  function render() {
    const x = START_X + (progress / GOAL) * (END_X - START_X);
    if (starToken) starToken.setAttribute("transform", "translate(" + x + " " + TRACK_Y + ")");
    if (starTrail) starTrail.setAttribute("x2", String(x));
    if (starTime) starTime.textContent = fmt(progress) + " сек";
  }

  function setHold(on) {
    hold = on;
    if (on) ensureAudio();
    if (starBlowBtn) starBlowBtn.classList.toggle("is-pressing", on);
  }

  if (starBlowBtn) {
    starBlowBtn.addEventListener("contextmenu", function (e) { e.preventDefault(); });
    starBlowBtn.addEventListener("pointerdown", function (e) {
      e.preventDefault();
      starBlowBtn.setPointerCapture(e.pointerId);
      setHold(true);
    });
    starBlowBtn.addEventListener("pointerup", function () { setHold(false); });
    starBlowBtn.addEventListener("pointercancel", function () { setHold(false); });
    starBlowBtn.addEventListener("lostpointercapture", function () { setHold(false); });
  }

  if (starResetBtn) {
    starResetBtn.addEventListener("click", function () {
      attempts = 0;
      try { localStorage.setItem(attemptsKey(), "0"); } catch (e) {}
      updateCountUI();
    });
  }

  const SPARK_COLORS = ["#ffd94d", "#ff5d5d", "#5db4ff", "#8be08b", "#ff9ad5", "#ffffff"];

  function spawnSparks() {
    if (!stage) return;
    for (let i = 0; i < 26; i++) {
      const s = document.createElement("span");
      s.className = "spark";
      const ang = Math.random() * Math.PI * 2;
      const dist = 30 + Math.random() * 90;
      s.style.left = (88 + Math.random() * 7) + "%";
      s.style.top = (42 + Math.random() * 26) + "%";
      s.style.setProperty("--sx", (Math.cos(ang) * dist).toFixed(0) + "px");
      s.style.setProperty("--sy", (Math.sin(ang) * dist).toFixed(0) + "px");
      s.style.background = SPARK_COLORS[i % SPARK_COLORS.length];
      stage.appendChild(s);
      setTimeout(function () { s.remove(); }, 1150);
    }
  }

  function celebrate() {
    celebrating = true;
    progress = GOAL;
    attempts = Math.min(TARGET, attempts + 1);
    try { localStorage.setItem(attemptsKey(), String(attempts)); } catch (e) {}
    updateCountUI();
    autoMarkBlockDone();
    render();
    if (starMsg) starMsg.hidden = false;
    spawnSparks();
    ensureAudio();
    chime();
    setTimeout(function () {
      celebrating = false;
      returning = false;
      progress = 0;
      if (starMsg) starMsg.hidden = true;
      render();
    }, 2400);
  }

  function loop(ts) {
    const dt = lastTime ? Math.min(0.05, (ts - lastTime) / 1000) : 0;
    lastTime = ts;
    if (!celebrating) {
      const blowing = hold;
      if (blowing) {
        returning = false;
        progress = Math.min(GOAL, progress + dt);
        if (progress >= GOAL) celebrate();
      } else if (blowingPrev && progress > 0) {
        returning = true;
      }
      if (returning && progress > 0) {
        progress = Math.max(0, progress - dt * RETURN_SPEED);
        if (progress === 0) returning = false;
      }
      blowingPrev = blowing;
      render();
    }
    requestAnimationFrame(loop);
  }

  render();
  requestAnimationFrame(loop);

  /* ---------------- Таймеры упражнений (10 секунд) ---------------- */
  timerBlocks.forEach(function (block) {
    const btn = block.querySelector(".ex-timer-btn");
    const out = block.querySelector(".ex-timer-time");
    if (!btn || !out) return;
    let left = 0;
    let tick = null;
    function reset() {
      clearInterval(tick);
      tick = null;
      left = 0;
      btn.disabled = false;
      btn.textContent = "Старт 10 сек";
      out.textContent = "";
    }
    btn.addEventListener("click", function () {
      if (tick) { reset(); return; }
      left = 10;
      out.textContent = "10,0";
      btn.disabled = false;
      btn.textContent = "Стоп";
      const startedAt = Date.now();
      tick = setInterval(function () {
        const elapsed = (Date.now() - startedAt) / 1000;
        const rem = Math.max(0, 10 - elapsed);
        out.textContent = rem.toFixed(1).replace(".", ",");
        if (rem <= 0) {
          out.innerHTML = "Готово! " + (window.ICON ? window.ICON.get("checkCircle", { color: "#5c634d" }) : "");
          btn.disabled = false;
          btn.textContent = "Ещё раз";
          clearInterval(tick);
          tick = null;
        }
      }, 100);
    });
    block._resetTimer = reset;
  });

  /* ---------------- Игра «Догони Соника» (артикуляционная гимнастика) ---------------- */
  (function () {
    const pile = document.getElementById("agPile");
    if (!pile) return;
    const sonicEl = pile.querySelector("[data-ag='sonic']");
    const startBtn = document.getElementById("agStart");
    const msgEl = document.getElementById("agMsg");
    const remainEl = document.getElementById("agRemain");
    const done5Btn = document.getElementById("hwDone5");
    const cards = Array.prototype.slice.call(pile.querySelectorAll(".ag-card[data-ag]:not([data-ag='sonic'])"));
    const ROTS = ["2deg", "-1.8deg", "1.6deg", "-2.2deg", "1.4deg", "-1.6deg"];
    const DIAL_C = 169.646;
    let queue = [];

    function beep(freq) {
      try {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (!Ctx) return;
        const ctx = new Ctx();
        const o = ctx.createOscillator();
        const g = ctx.createGain();
        o.type = "sine";
        o.frequency.setValueAtTime(freq || 880, ctx.currentTime);
        g.gain.setValueAtTime(0.0001, ctx.currentTime);
        g.gain.exponentialRampToValueAtTime(0.18, ctx.currentTime + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.5);
        o.connect(g);
        g.connect(ctx.destination);
        o.start();
        o.stop(ctx.currentTime + 0.55);
        setTimeout(function () { ctx.close(); }, 900);
      } catch (e) {}
    }

    function chime() {
      beep(1046);
      setTimeout(function () { beep(1318); }, 140);
      setTimeout(function () { beep(1568); }, 280);
    }

    function updateStars(card) {
      const el = card.querySelector(".ag-stars");
      if (!el) return;
      const stars = el.querySelectorAll(".ag-star");
      for (let i = 0; i < stars.length; i++) {
        if (i < card._setsDone) stars[i].classList.add("is-on");
      }
      el.setAttribute("aria-label", "Подходы: " + card._setsDone + " из " + card._sets);
    }

    function ensureDial(card) {
      if (card._dial) return card._dial;
      const dial = document.createElement("div");
      dial.className = "ag-dial";
      dial.innerHTML = '<svg class="ag-dial__svg" viewBox="0 0 64 64" aria-hidden="true">' +
        '<circle class="ag-dial__track" cx="32" cy="32" r="27"></circle>' +
        '<circle class="ag-dial__arc" cx="32" cy="32" r="27" stroke-dasharray="' + DIAL_C + '"></circle>' +
        '</svg><span class="ag-dial__num"></span>';
      card.querySelector(".ag-controls").insertBefore(dial, card.querySelector(".ag-timer-btn"));
      card._dial = dial;
      return dial;
    }

    function stopTimer(card) {
      if (card._tick) { clearInterval(card._tick); card._tick = null; }
      const tbtn = card.querySelector(".ag-timer-btn");
      const tout = card.querySelector(".ag-timer-time");
      if (tbtn && card._secs) tbtn.textContent = "Старт " + card._secs + " сек";
      if (tout) { tout.textContent = ""; tout.classList.remove("is-finished"); }
      card.classList.remove("is-timeup");
      if (card._dial) {
        card._dial.classList.remove("is-finished", "is-pulse");
        card._dial.querySelector(".ag-dial__arc").style.strokeDashoffset = "0";
        card._dial.querySelector(".ag-dial__num").textContent = card._secs;
      }
    }

    cards.forEach(function (card, i) {
      card.style.setProperty("--rot", ROTS[i % ROTS.length]);
      const secs = parseInt(card.getAttribute("data-time"), 10);
      card._sets = parseInt(card.getAttribute("data-sets"), 10) || 1;
      card._setsDone = 0;
      if (card._sets > 1) {
        const st = card.querySelector(".ag-stars");
        if (st) {
          for (let s = 0; s < card._sets; s++) {
            const sp = document.createElement("span");
            sp.className = "ag-star";
            sp.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.8l2.35 5.05 5.5.8-3.98 3.9.94 5.5L12 16.35 7.19 19.05l.94-5.5-3.98-3.9 5.5-.8z"/></svg>';
            st.appendChild(sp);
          }
        }
      }
      const tbtn = card.querySelector(".ag-timer-btn");
      if (tbtn && secs) {
        card._secs = secs;
        tbtn.textContent = "Старт " + secs + " сек";
        tbtn.addEventListener("click", function () {
          const tout = card.querySelector(".ag-timer-time");
          if (card._tick) { stopTimer(card); return; }
          const dial = ensureDial(card);
          const arc = dial.querySelector(".ag-dial__arc");
          const num = dial.querySelector(".ag-dial__num");
          dial.classList.remove("is-finished");
          dial.classList.add("is-pulse");
          tout.textContent = "";
          tout.classList.remove("is-finished");
          num.textContent = secs;
          arc.style.strokeDashoffset = "0";
          const endAt = Date.now() + secs * 1000;
          tbtn.textContent = "Стоп";
          card._tick = setInterval(function () {
            const left = Math.max(0, (endAt - Date.now()) / 1000);
            arc.style.strokeDashoffset = (DIAL_C * (1 - left / secs)).toFixed(1);
            num.textContent = Math.ceil(left);
            if (left <= 0) {
              clearInterval(card._tick);
              card._tick = null;
              num.textContent = "0";
              dial.classList.remove("is-pulse");
              dial.classList.add("is-finished");
              if (card._sets > 1 && card._setsDone < card._sets) {
                card._setsDone++;
                updateStars(card);
                if (card._setsDone >= card._sets) {
                  tout.textContent = "Все подходы собраны! Нажми \u00AB\u0412\u044B\u043F\u043E\u043B\u043D\u0435\u043D\u043E\u00BB";
                  tbtn.textContent = "\u0415\u0449\u0451 \u0440\u0430\u0437";
                } else {
                  tout.textContent = "\u0417\u0432\u0435\u0437\u0434\u0430 \u0442\u0432\u043e\u044f! \u041f\u0435\u0440\u0435\u0440\u044b\u0432 5 \u0441\u0435\u043a \u2014 \u0438 \u043f\u043e\u0434\u0445\u043e\u0434 " + (card._setsDone + 1) + " \u0438\u0437 " + card._sets;
                  tbtn.textContent = "\u041f\u043e\u0434\u0445\u043e\u0434 " + (card._setsDone + 1) + " \u0438\u0437 " + card._sets;
                }
                chime();
                card.classList.add("is-timeup");
              } else {
                tbtn.textContent = "\u0415\u0449\u0451 \u0440\u0430\u0437";
                tout.textContent = "\u0412\u0440\u0435\u043C\u044F! \u041D\u0430\u0436\u043C\u0438 \u00AB\u0413\u043E\u0442\u043E\u0432\u043E\u00BB";
                tout.classList.add("is-finished");
                card.classList.add("is-timeup");
                beep();
              }
            }
          }, 100);
        });
      }
      const dbtn = card.querySelector(".ag-done-btn");
      if (dbtn) dbtn.addEventListener("click", function () { finishCard(card); });
    });

    function sizeUniform() {
      cards.forEach(function (c) { c.style.height = ""; });
      sonicEl.style.height = "";
      let base = 0, max = 0;
      for (let i = 0; i < queue.length; i++) {
        const hh = queue[i].offsetHeight;
        if (hh > max) max = hh;
        if (queue[i].getAttribute("data-ag") === "1") base = hh;
      }
      const sh = sonicEl.offsetHeight;
      if (sh > max) max = sh;
      const target = Math.max(base, max);
      queue.forEach(function (c) { c.style.height = target + "px"; });
      sonicEl.style.height = target + "px";
      return target;
    }

    function layout(depth) {
      cards.forEach(function (c) {
        if (queue.indexOf(c) === -1) {
          c.classList.remove("is-active", "is-inactive", "is-leaving");
          c.classList.add("is-hidden");
          c.style.transform = "";
        }
      });
      if (!queue.length) {
        pile.classList.remove("is-tight");
        sonicEl.classList.remove("is-inactive");
        sonicEl.classList.add("is-active");
        sonicEl.style.transform = "";
        sonicEl.style.zIndex = "30";
        sonicEl.style.height = "";
        pile.style.minHeight = "";
        if (remainEl) remainEl.hidden = true;
        return;
      }
      const active = queue[0];
      active.classList.remove("is-hidden", "is-inactive");
      active.classList.add("is-active");
      active.style.transform = "";
      active.style.zIndex = "30";
      const step = 9;
      const h = sizeUniform();
      const peek = 16;
      let bottom = h;
      for (let i = 1; i < queue.length; i++) {
        const c = queue[i];
        c.classList.remove("is-hidden", "is-active");
        c.classList.add("is-inactive");
        const ty = peek + (i - 1) * step;
        c.style.transform = "translateY(" + ty + "px) rotate(var(--rot))";
        c.style.zIndex = String(22 - i);
        const cb = ty + c.offsetHeight;
        if (cb > bottom) bottom = cb;
      }
      sonicEl.classList.remove("is-hidden", "is-active");
      sonicEl.classList.add("is-inactive");
      const sy = peek + (queue.length - 1) * step + 12;
      sonicEl.style.transform = "translateY(" + sy + "px) rotate(-3.2deg)";
      sonicEl.style.zIndex = "1";
      const sonicBottom = sy + sonicEl.offsetHeight;
      if (sonicBottom > bottom) bottom = sonicBottom;
      pile.style.minHeight = (bottom + 14) + "px";
      if (remainEl) { remainEl.hidden = false; remainEl.textContent = "До Соника осталось карточек: " + queue.length; }
      if (!depth) fit();
    }

    function fit() {
      if (pile.hidden) return;
      const was = pile.classList.contains("is-tight");
      const over = pile.getBoundingClientRect().bottom > window.innerHeight - 8;
      if (over === was) return;
      pile.classList.toggle("is-tight", over);
      if (queue.length) layout(1);
    }

    function finishCard(card) {
      stopTimer(card);
      card.classList.remove("is-active");
      card.classList.add("is-leaving");
      setTimeout(function () {
        card.classList.remove("is-leaving");
        queue.shift();
        if (!queue.length) {
          msgEl.textContent = "Поздравляю! Ты меня догнал!";
          startBtn.textContent = "Ещё раз";
          sonicEl.classList.add("is-won");
          if (done5Btn && !done5Btn.dataset.rest && done5Btn.getAttribute("aria-pressed") !== "true") done5Btn.click();
        }
        layout();
      }, 260);
    }

    startBtn.addEventListener("click", function () {
      cards.forEach(function (c) {
        c._setsDone = 0;
        const st = c.querySelector(".ag-stars");
        if (st) {
          const stars = st.querySelectorAll(".ag-star");
          for (let i = 0; i < stars.length; i++) stars[i].classList.remove("is-on");
        }
      });
      queue = cards.slice();
      msgEl.textContent = "Догоняй! Первая карточка — «Блинчик»";
      sonicEl.classList.remove("is-won");
      layout();
    });

    const modeGameBtn = document.getElementById("agModeGame");
    const modeListBtn = document.getElementById("agModeList");
    const agListView = document.getElementById("agList");
    if (modeGameBtn && modeListBtn && agListView) {
      function setAgMode(showList) {
        pile.hidden = showList;
        agListView.hidden = !showList;
        modeGameBtn.classList.toggle("is-on", !showList);
        modeListBtn.classList.toggle("is-on", showList);
      }
      modeGameBtn.addEventListener("click", function () { setAgMode(false); layout(); });
      modeListBtn.addEventListener("click", function () { setAgMode(true); });
    }

    window.addEventListener("resize", function () { if (queue.length) layout(); });
    layout();
  })();

  /* ---------------- Таймеры и отметки в списке АГ ---------------- */
  (function () {
    const agList = document.getElementById("agList");
    if (!agList) return;
    const LC = 169.646;
    let running = null;
    function listBeep() {
      try {
        const a = new AudioContext();
        const o = a.createOscillator();
        const g = a.createGain();
        o.connect(g); g.connect(a.destination);
        o.frequency.value = 880; g.gain.value = 0.2;
        o.start();
        setTimeout(function () { o.stop(); a.close(); }, 350);
      } catch (e) {}
    }
    function ensureListDial(item) {
      if (item._dial) return item._dial;
      const dial = document.createElement("div");
      dial.className = "ag-dial";
      dial.innerHTML = '<svg class="ag-dial__svg" viewBox="0 0 64 64" aria-hidden="true">' +
        '<circle class="ag-dial__track" cx="32" cy="32" r="27"></circle>' +
        '<circle class="ag-dial__arc" cx="32" cy="32" r="27" stroke-dasharray="' + LC + '"></circle>' +
        '</svg><span class="ag-dial__num"></span>';
      const ctrl = item.querySelector(".ag-list__controls");
      const span = ctrl.querySelector(".ag-list-time");
      if (span) ctrl.replaceChild(dial, span);
      else ctrl.insertBefore(dial, ctrl.querySelector(".ag-list-done"));
      item._dial = dial;
      return dial;
    }
    function stopList(rec) {
      if (!rec) return;
      clearInterval(rec.id);
      rec.item._tick = null;
      rec.btn.disabled = false;
      rec.btn.textContent = rec.label;
      if (rec.item._dial) {
        rec.item._dial.classList.remove("is-pulse", "is-finished");
        rec.item._dial.querySelector(".ag-dial__arc").style.strokeDashoffset = "0";
        rec.item._dial.querySelector(".ag-dial__num").textContent = rec.total;
      }
      if (running === rec) running = null;
    }
    agList.querySelectorAll(".ag-list__item").forEach(function (item) {
      const tbtn = item.querySelector(".ag-list-timer");
      const dbtn = item.querySelector(".ag-list-done");
      if (tbtn) {
        const total = parseInt(tbtn.dataset.time, 10) || 10;
        const label = tbtn.textContent;
        tbtn.addEventListener("click", function () {
          if (item._tick) { stopList(running); return; }
          stopList(running);
          const dial = ensureListDial(item);
          const arc = dial.querySelector(".ag-dial__arc");
          const num = dial.querySelector(".ag-dial__num");
          dial.classList.remove("is-finished");
          dial.classList.add("is-pulse");
          arc.style.strokeDashoffset = "0";
          num.textContent = total;
          tbtn.textContent = "Стоп";
          const rec = { item: item, btn: tbtn, label: label, total: total, id: 0 };
          running = rec;
          item._tick = true;
          const endAt = Date.now() + total * 1000;
          rec.id = setInterval(function () {
            const left = Math.max(0, (endAt - Date.now()) / 1000);
            arc.style.strokeDashoffset = (LC * (1 - left / total)).toFixed(1);
            num.textContent = Math.ceil(left);
            if (left <= 0) {
              stopList(rec);
              dial.classList.add("is-finished");
              num.textContent = "✓";
              tbtn.textContent = "Ещё раз";
              listBeep();
            }
          }, 100);
        });
      }
      if (dbtn) {
        dbtn.addEventListener("click", function () {
          const on = dbtn.classList.toggle("is-on");
          dbtn.textContent = on ? "Выполнено ✓" : "Выполнено";
          const lst = item.querySelector(".ag-list__stars");
          if (lst) {
            const lstars = lst.querySelectorAll(".ag-star");
            for (let z = 0; z < lstars.length; z++) lstars[z].classList.toggle("is-on", on);
          }
        });
      }
    });
  })();

  /* ---------------- Снег в игровой сцене ---------------- */
  function makeSnow() {
    if (!stage || stage.dataset.snow) return;
    stage.dataset.snow = "1";
    for (let i = 0; i < 20; i++) {
      const f = document.createElement("span");
      f.className = "snowflake";
      const size = 2 + Math.random() * 4;
      f.style.width = f.style.height = size.toFixed(1) + "px";
      f.style.left = (Math.random() * 100).toFixed(1) + "%";
      const dur = 7 + Math.random() * 9;
      f.style.animationDuration = dur.toFixed(1) + "s";
      f.style.animationDelay = (-Math.random() * dur).toFixed(1) + "s";
      f.style.setProperty("--drift", (Math.random() * 60 - 30).toFixed(0) + "px");
      stage.appendChild(f);
    }
  }
  makeSnow();

  /* ---------------- Фуллскрин тренажёра выдоха ---------------- */
  (function () {
    const fsBtn = document.getElementById("starFsBtn");
    const fsGame = document.getElementById("starGame");
    if (!fsBtn || !fsGame) return;
    const fsScene = fsGame.querySelector(".star-scene");
    function setFs(on) {
      if (on === fsGame.classList.contains("is-fs")) return;
      if (on) {
        fsGame.classList.add("is-fs");
        document.body.classList.add("hw-fs-lock");
        if (fsScene) fsScene.setAttribute("preserveAspectRatio", "xMidYMax meet");
        if (fsGame.requestFullscreen) fsGame.requestFullscreen().catch(function () {});
        fsBtn.setAttribute("aria-label", "Свернуть игру");
        fsBtn.title = "Свернуть";
      } else {
        fsGame.classList.remove("is-fs");
        document.body.classList.remove("hw-fs-lock");
        if (fsScene) fsScene.setAttribute("preserveAspectRatio", "xMidYMid meet");
        if (document.fullscreenElement && document.exitFullscreen) document.exitFullscreen().catch(function () {});
        fsBtn.setAttribute("aria-label", "Развернуть игру на весь экран");
        fsBtn.title = "На весь экран";
      }
    }
    fsBtn.addEventListener("click", function () { setFs(!fsGame.classList.contains("is-fs")); });
    document.addEventListener("fullscreenchange", function () { if (!document.fullscreenElement) setFs(false); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && fsGame.classList.contains("is-fs")) setFs(false); });
  })();

  /* ---------------- Санты периодически летят по небу ---------------- */
  (function () {
    const santa = document.getElementById("santaSleigh");
    if (!santa) return;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let flying = false;
    function fly() {
      if (flying) return;
      flying = true;
      santa.classList.add("is-flying");
      setTimeout(function () {
        santa.classList.remove("is-flying");
        flying = false;
        setTimeout(fly, 25000 + Math.random() * 35000);
      }, 16200);
    }
    setTimeout(fly, 6000 + Math.random() * 9000);
  })();

  /* ---------------- Игры долгого звука: «Насос» [С] и «Комарик» [З] ---------------- */
  var pgCtl = (function () {
    var GOAL = 6, TARGET = 3, RETURN_SPEED = 0.4;
    var doneBtn = document.getElementById("hwDone6");
    var pgActed = false;
    var games = [];
    var pgLast = 0;
    var pgSoundOn = true;
    try { pgSoundOn = localStorage.getItem("florko_hw_pg_sound") !== "0"; } catch (e) {}
    var pgMaster = null;
    var soundToggle = document.getElementById("pgSoundToggle");

    function makeGame(cfg) {
      var el = document.getElementById(cfg.root);
      if (!el) return null;
      var btn = el.querySelector(".pg-hold-btn");
      var bs = el.querySelectorAll(".pg-count b");
      var g = {
        cfg: cfg, el: el, btn: btn,
        countEl: bs[0], countDoneEl: bs[1], timeEl: el.querySelector(".pg-time"),
        msgEl: el.querySelector(".pg-msg"), stageEl: el.querySelector(".pg-stage"),
        progress: 0, hold: false, prevHold: false, returning: false,
        celebrating: false, flyT: 0, lx: 0, ly: 0, x: 0, y: 0, done: 0, code: "",
        gain: null, resetTimer: null
      };
      btn.addEventListener("contextmenu", function (e) { e.preventDefault(); });
      btn.addEventListener("pointerdown", function (e) {
        e.preventDefault();
        try { btn.setPointerCapture(e.pointerId); } catch (err) {}
        g.hold = true;
        btn.classList.add("is-pressing");
        pgStartSound(g);
      });
      ["pointerup", "pointercancel", "lostpointercapture"].forEach(function (ev) {
        btn.addEventListener(ev, function () {
          g.hold = false;
          btn.classList.remove("is-pressing");
          pgStopSound(g);
        });
      });
      games.push(g);
      if (cfg.sound === "hiss") pgNextBalloon(g);
      return g;
    }

    function pgKey(g) { return tKey(g.cfg.prefix + g.code); }

    function pgLoad(g) {
      var v = 0;
      try { v = parseInt(localStorage.getItem(pgKey(g)) || "0", 10); } catch (e) {}
      g.done = isNaN(v) ? 0 : v;
      pgUi(g);
    }

    function pgCheckBlock() {
      if (!doneBtn || doneBtn.dataset.rest || !pgActed) return;
      var ok = games.length === 2;
      games.forEach(function (g) { if (g.done < TARGET) ok = false; });
      if (ok && doneBtn.getAttribute("aria-pressed") !== "true") doneBtn.click();
    }

    function pgUi(g) {
      var shown = Math.min(g.done, TARGET);
      if (g.countEl) g.countEl.textContent = String(shown);
      if (g.countDoneEl) g.countDoneEl.hidden = shown < TARGET;
      pgCheckBlock();
    }

    function pgEnsureNodes(g) {
      if (g.gain) return;
      ensureAudio();
      if (!sctx) return;
      try {
        if (!pgMaster) {
          pgMaster = sctx.createGain();
          pgMaster.gain.value = pgSoundOn ? 1 : 0;
          pgMaster.connect(sctx.destination);
        }
        var gain = sctx.createGain();
        gain.gain.value = 0.0001;
        gain.connect(pgMaster);
        if (g.cfg.sound === "hiss") {
          var len = Math.floor(sctx.sampleRate * 2);
          var buf = sctx.createBuffer(1, len, sctx.sampleRate);
          var d = buf.getChannelData(0);
          var b = 0;
          for (var i = 0; i < len; i++) {
            b = (b + 0.02 * (Math.random() * 2 - 1)) / 1.02;
            d[i] = b * 3.2 + (Math.random() * 2 - 1) * 0.05;
          }
          var src = sctx.createBufferSource();
          src.buffer = buf;
          src.loop = true;
          var bp = sctx.createBiquadFilter();
          bp.type = "bandpass";
          bp.frequency.value = 900;
          bp.Q.value = 0.8;
          var air = sctx.createBiquadFilter();
          air.type = "lowpass";
          air.frequency.value = 1700;
          src.connect(bp);
          bp.connect(air);
          air.connect(gain);
          src.start();
        } else {
          /* Комарик з-з-з-з: тонкий sawtooth ~570 Гц с плавным дрейфом высоты
             полёта, пропущенный через полосовой фильтр — узнаваемое жужжание. */
          var mosc = sctx.createOscillator();
          mosc.type = "sawtooth";
          mosc.frequency.value = 570;
          var mfly = sctx.createOscillator();
          mfly.frequency.value = 0.4;
          var mflyG = sctx.createGain();
          mflyG.gain.value = 25;
          mfly.connect(mflyG);
          mflyG.connect(mosc.frequency);
          var mbp = sctx.createBiquadFilter();
          mbp.type = "bandpass";
          mbp.frequency.value = 1100;
          mbp.Q.value = 3.5;
          mosc.connect(mbp);
          mbp.connect(gain);
          mosc.start();
          mfly.start();
        }
        g.gain = gain;
      } catch (e) {}
    }

    function pgStartSound(g) {
      if (!pgSoundOn) return;
      pgEnsureNodes(g);
      if (!g.gain || !sctx) return;
      if (sctx.state === "suspended") sctx.resume();
      var top = g.cfg.sound === "hiss" ? 0.12 : 0.09;
      g.gain.gain.cancelScheduledValues(sctx.currentTime);
      g.gain.gain.setTargetAtTime(top, sctx.currentTime, 0.09);
    }

    function pgStopSound(g) {
      if (g.gain && sctx) {
        g.gain.gain.cancelScheduledValues(sctx.currentTime);
        g.gain.gain.setTargetAtTime(0.0001, sctx.currentTime, 0.09);
      }
    }
    var BALLOONS = [
      "assets/homework/pg/pg-balloon-1.png?v=3",
      "assets/homework/pg/pg-balloon-2.png?v=3",
      "assets/homework/pg/pg-balloon-3.png?v=3",
      "assets/homework/pg/pg-balloon-4.png?v=3"
    ];
    function pgNextBalloon(g) {
      var img = g.el.querySelector("#pgBalloonImg");
      if (!img) return;
      var i = Math.floor(Math.random() * BALLOONS.length);
      if (i === g.ball) i = (i + 2) % BALLOONS.length;
      g.ball = i;
      img.setAttribute("href", BALLOONS[i]);
    }

    function pgRenderPump(g) {
      var ball = g.el.querySelector("#pgPumpBall");
      if (!ball) return;
      var t = g.progress / GOAL;
      var r = 16 + 13 * t;
      var x = 142 + 688 * t, y = 100 - r, op = 1;
      if (g.flyT > 0) {
        if (g.fx == null) { g.fx = g.x; g.fy = g.y; }
        if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
          op = 0;
        } else {
          var e = g.flyT;
          x = g.fx + Math.sin(e * Math.PI * 1.4) * 26 * e;
          y = g.fy - 240 * e * e;
          op = Math.max(0, 1 - e * e);
        }
      } else {
        g.fx = null; g.fy = null;
      }
      g.x = x; g.y = y;
      ball.setAttribute("transform", "translate(" + x.toFixed(1) + " " + y.toFixed(1) + ") scale(" + r.toFixed(2) + ")");
      ball.setAttribute("opacity", op.toFixed(2));
      if (g.timeEl) g.timeEl.textContent = fmt(g.progress) + " сек";
    }

    function pgRenderMosq(g) {
      var tk = g.el.querySelector("#pgMosqToken");
      var tr = g.el.querySelector("#pgMosqTrail");
      if (!tk) return;
      var x, y;
      if (g.flyT > 0) {
        var e = g.flyT < 0.5 ? 2 * g.flyT * g.flyT : 1 - Math.pow(-2 * g.flyT + 2, 2) / 2;
        x = g.lx + (815 - g.lx) * e;
        y = g.ly + (45 - g.ly) * e;
      } else {
        var t = g.progress / GOAL;
        x = 150 + 600 * t;
        y = 70 + Math.sin(t * Math.PI * 3.5) * 10;
        g.lx = x; g.ly = y;
      }
      g.x = x; g.y = y;
      tk.setAttribute("transform", "translate(" + x.toFixed(1) + " " + y.toFixed(1) + ")");
      if (tr) {
        tr.setAttribute("x2", x.toFixed(1));
        tr.setAttribute("y2", y.toFixed(1));
      }
      if (g.timeEl) g.timeEl.textContent = fmt(g.progress) + " сек";
    }

    function pgRender(g) {
      if (g.cfg.sound === "hiss") pgRenderPump(g); else pgRenderMosq(g);
    }

    function pgSparks(g) {
      var stage = g.stageEl;
      if (!stage) return;
      var colors = ["#ffd94d", "#ff5d5d", "#5db4ff", "#8be08b", "#ff9ad5", "#ffffff"];
      for (var i = 0; i < 18; i++) {
        var s = document.createElement("span");
        s.className = "spark";
        var ang = Math.random() * Math.PI * 2;
        var dist = 24 + Math.random() * 70;
        s.style.left = (85 + Math.random() * 8) + "%";
        s.style.top = (50 + Math.random() * 16) + "%";
        s.style.setProperty("--sx", (Math.cos(ang) * dist).toFixed(0) + "px");
        s.style.setProperty("--sy", (Math.sin(ang) * dist).toFixed(0) + "px");
        s.style.background = colors[i % colors.length];
        stage.appendChild(s);
        setTimeout(function (n) { return function () { n.remove(); }; }(s), 1150);
      }
    }
    function pgFinish(g) {
      g.celebrating = true;
      pgActed = true;
      g.done = Math.min(TARGET, g.done + 1);
      try { localStorage.setItem(pgKey(g), String(g.done)); } catch (e) {}
      pgUi(g);
      g.flyT = 0.001;
      if (g.cfg.sound === "buzz") {
        var tk = g.el.querySelector("#pgMosqToken");
        var fl = g.el.querySelector(".pg-flower");
        if (tk) tk.classList.add("is-landed");
        if (fl) fl.classList.add("is-happy");
      }
      if (g.msgEl) g.msgEl.hidden = false;
      pgSparks(g);
      if (pgSoundOn) {
        ensureAudio();
        chime();
      }
      g.resetTimer = setTimeout(function () {
        g.resetTimer = null;
        g.celebrating = false;
        g.flyT = 0;
        g.progress = 0;
        if (g.msgEl) g.msgEl.hidden = true;
        if (g.cfg.sound === "buzz") {
          var tk2 = g.el.querySelector("#pgMosqToken");
          var fl2 = g.el.querySelector(".pg-flower");
          if (tk2) tk2.classList.remove("is-landed");
          if (fl2) fl2.classList.remove("is-happy");
        } else {
          pgNextBalloon(g);
        }
        pgRender(g);
      }, 2300);
    }

    function pgStep(g, dt) {
      if (g.flyT > 0) {
        g.flyT = Math.min(1, g.flyT + dt / 1.2);
        pgRender(g);
        return;
      }
      if (g.celebrating) return;
      if (g.hold) {
        g.returning = false;
        g.progress = Math.min(GOAL, g.progress + dt);
        if (g.progress >= GOAL) { pgRender(g); pgFinish(g); return; }
      } else if (g.prevHold && g.progress > 0) {
        g.returning = true;
      }
      if (g.returning && g.progress > 0) {
        g.progress = Math.max(0, g.progress - dt * RETURN_SPEED);
        if (g.progress === 0) g.returning = false;
      }
      g.prevHold = g.hold;
      pgRender(g);
    }

    function pgLoop(ts) {
      var dt = pgLast ? Math.min(0.05, (ts - pgLast) / 1000) : 0;
      pgLast = ts;
      for (var i = 0; i < games.length; i++) pgStep(games[i], dt);
      requestAnimationFrame(pgLoop);
    }

    makeGame({ root: "pgPump", prefix: "florko_hw_pgC_done_", sound: "hiss" });
    makeGame({ root: "pgMosq", prefix: "florko_hw_pgZ_done_", sound: "buzz" });
    if (!games.length) return null;
    requestAnimationFrame(pgLoop);

    function pgSetSound(on) {
      pgSoundOn = !!on;
      try { localStorage.setItem("florko_hw_pg_sound", pgSoundOn ? "1" : "0"); } catch (e) {}
      if (soundToggle) {
        soundToggle.setAttribute("aria-pressed", pgSoundOn ? "true" : "false");
        soundToggle.textContent = pgSoundOn ? "\uD83D\uDD0A Звук вкл" : "\uD83D\uDD07 Звук выкл";
      }
      if (pgMaster && sctx) {
        pgMaster.gain.cancelScheduledValues(sctx.currentTime);
        pgMaster.gain.setTargetAtTime(pgSoundOn ? 1 : 0, sctx.currentTime, 0.03);
      }
      if (!pgSoundOn) games.forEach(pgStopSound);
    }
    if (soundToggle) {
      soundToggle.setAttribute("aria-pressed", pgSoundOn ? "true" : "false");
      soundToggle.textContent = pgSoundOn ? "\uD83D\uDD0A Звук вкл" : "\uD83D\uDD07 Звук выкл";
      soundToggle.addEventListener("click", function () { pgSetSound(!pgSoundOn); });
    }

    return {
      onOpen: function (code) {
        games.forEach(function (g) { g.code = code || ""; pgLoad(g); pgRender(g); });
      },
      onClose: function () {
        games.forEach(function (g) {
          g.hold = false;
          g.returning = false;
          g.prevHold = false;
          g.celebrating = false;
          g.flyT = 0;
          g.progress = 0;
          if (g.resetTimer) { clearTimeout(g.resetTimer); g.resetTimer = null; }
          if (g.msgEl) g.msgEl.hidden = true;
          if (g.btn) g.btn.classList.remove("is-pressing");
          var tk = g.el.querySelector("#pgMosqToken");
          var fl = g.el.querySelector(".pg-flower");
          if (tk) tk.classList.remove("is-landed");
          if (fl) fl.classList.remove("is-happy");
          pgStopSound(g);
          pgRender(g);
        });
      }
    };
  })();
  /* ---------------- Чек-листы занятий (Урок 9 [С], Урок 4 [З]) ---------------- */
  function makeLessonCtl(root, storagePrefix) {
    var TASKS = root.querySelectorAll(".l8-task").length;
    var rows = Array.prototype.slice.call(root.querySelectorAll(".l8-task"));
    var countEl = root.querySelector(".l8__count");
    var state = {};
    var code = "";

    function key() { return tKey(storagePrefix + code); }

    function load() {
      state = {};
      if (code) { try { state = JSON.parse(localStorage.getItem(key()) || "{}"); } catch (e) {} }
      if (!state || typeof state !== "object" || Array.isArray(state)) state = {};
      render();
    }

    function save() {
      if (!code) return;
      try { localStorage.setItem(key(), JSON.stringify(state)); } catch (e) {}
    }

    function render() {
      var ok = 0;
      rows.forEach(function (row) {
        var v = state[row.getAttribute("data-l8")];
        if (v !== "ok" && v !== "try") v = null;
        row.classList.toggle("is-marked-ok", v === "ok");
        row.classList.toggle("is-marked-try", v === "try");
        Array.prototype.slice.call(row.querySelectorAll(".l8-mark__btn")).forEach(function (b) {
          b.classList.toggle("is-on", b.getAttribute("data-val") === v);
        });
        var st = row.querySelector(".l8-mark__state");
        if (st) {
          st.classList.remove("is-shown", "l8-mark__state--ok", "l8-mark__state--try");
          if (v === "ok") { st.textContent = "Удалось!"; st.classList.add("is-shown", "l8-mark__state--ok"); ok++; }
          else if (v === "try") { st.textContent = "Тренируемся"; st.classList.add("is-shown", "l8-mark__state--try"); }
        }
      });
      if (countEl) countEl.textContent = "Удалось: " + ok + " из " + TASKS;
    }

    rows.forEach(function (row) {
      Array.prototype.slice.call(row.querySelectorAll(".l8-mark__btn")).forEach(function (btn) {
        btn.addEventListener("click", function () {
          var n = row.getAttribute("data-l8");
          var v = btn.getAttribute("data-val");
          if (state[n] === v) delete state[n]; else state[n] = v;
          save();
          render();
        });
      });
    });

    return {
      onOpen: function (c) { code = c || ""; load(); },
      onClose: function () { code = ""; state = {}; render(); }
    };
  }
  var lesson9CCtl = (function () {
    var root = document.getElementById("lesson9C");
    return root ? makeLessonCtl(root, "florko_hw_lesson9_") : null;
  })();
  var lesson4ZCtl = (function () {
    var root = document.getElementById("lesson4Z");
    return root ? makeLessonCtl(root, "florko_hw_lesson4z_") : null;
  })();
  /* ---------------- «Слухоречевая память» — общий движок (Амир и Семён) ---------------- */
  window.HW_MEM = (function () {
    var ROUNDS = 10, SLOTS = 4, BASE = "assets/sounds/attn/";
    function sh(a) {
      for (var i = a.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1));
        var t = a[i]; a[i] = a[j]; a[j] = t;
      }
      return a;
    }
    function create(opts) {
      var host = opts.host;
      if (!host || host.__memCtl) return host.__memCtl;
      var prefix = opts.storePrefix || "florko_hw_mem_";
      var codeOf = opts.code || function () { return ""; };
      var onScore = opts.onScore || function () {};
      function attnImg(f) { return (window.ATTN_IMG || {})[f] || ""; }
      var audio = new Audio(); audio.preload = "auto";
      var stopGen = 0;
      var timers = [];
      function later(fn, ms) {
        var t = setTimeout(function () {
          var k = timers.indexOf(t);
          if (k >= 0) timers.splice(k, 1);
          fn();
        }, ms);
        timers.push(t);
        return t;
      }
      function clearTimers() {
        for (var t = 0; t < timers.length; t++) clearTimeout(timers[t]);
        timers.length = 0;
      }
      function haltSound() {
        try { audio.pause(); audio.currentTime = 0; } catch (e) {}
        if (window.speechSynthesis) { try { window.speechSynthesis.cancel(); } catch (e2) {} }
      }
      function hardStop() {
        stopGen++;
        clearTimers();
        haltSound();
      }
      var round = 0, score = 0, seq = [], tray = [], placed = [null, null, null, null], listened = false, busy = false;

      host.innerHTML =
        '<div class="mem-wrap">' +
        '<p class="mem-note"><strong>Инструкция для мамы:</strong> 4 карточки лежат рубашками вверх. Нажми «▶ Послушать» — колонка по очереди включит 4 звука, при этом загорается слот 1 → 2 → 3 → 4. После звуков карточки перевернутся, и ребёнок выложит их в том же порядке, затем нажмёт «Готово». Всего 10 раундов.</p>' +
        '<div class="mem-start-wrap"><button type="button" class="attn-start mem-start">▶ Начать</button></div>' +
        '<div class="mem-game" hidden>' +
        '<div class="mem-head"><span class="mem-round"></span><span class="mem-pips" aria-label="Попытки"></span></div>' +
        '<div class="mem-stage">' +
        '<div class="mem-slots"></div>' +
        '<div class="mem-ctrl">' +
        '<button type="button" class="attn-next mem-play">▶ Послушать</button>' +
        '<button type="button" class="attn-mini mem-replay" hidden>↻ Повторить</button>' +
        '</div>' +
        '<div class="mem-tray"></div>' +
        '<div class="mem-actions">' +
        '<button type="button" class="attn-next mem-done" hidden>Готово ✓</button>' +
        '<button type="button" class="attn-next mem-next" hidden>Следующий раунд →</button>' +
        '</div>' +
        '</div>' +
        '</div>' +
        '<div class="mem-end" hidden>' +
        '<p class="mem-end__title">Игра пройдена! 🎉</p>' +
        '<p class="mem-end__score">Слухоречевая память: <b class="mem-end-score">0</b> из ' + ROUNDS + '</p>' +
        '<button type="button" class="attn-next mem-again">Пройти ещё раз</button>' +
        '</div>' +
        '</div>';

      var startWrap = host.querySelector(".mem-start-wrap");
      var startBtn = host.querySelector(".mem-start");
      var gameEl = host.querySelector(".mem-game");
      var roundEl = host.querySelector(".mem-round");
      var pipsEl = host.querySelector(".mem-pips");
      var slotsEl = host.querySelector(".mem-slots");
      var trayEl = host.querySelector(".mem-tray");
      var playBtn = host.querySelector(".mem-play");
      var replayBtn = host.querySelector(".mem-replay");
      var doneBtn = host.querySelector(".mem-done");
      var nextBtn = host.querySelector(".mem-next");
      var endEl = host.querySelector(".mem-end");
      var endScoreEl = host.querySelector(".mem-end-score");
      var againBtn = host.querySelector(".mem-again");

      function best() {
        var v = NaN;
        try { v = parseInt(localStorage.getItem(tKey(prefix + codeOf())) || "", 10); } catch (e) {}
        return isNaN(v) ? -1 : v;
      }
      function saveBest() {
        try { if (score > best()) localStorage.setItem(tKey(prefix + codeOf()), String(score)); } catch (e) {}
      }
      function renderPips() {
        var h = "";
        for (var i = 0; i < ROUNDS; i++) h += '<span class="mem-pip"></span>';
        pipsEl.innerHTML = h;
      }
      function setPip(i, cls) {
        var p = pipsEl.children[i];
        if (p) p.className = "mem-pip " + cls;
      }
      var MEM_GLYPH = '<span class="mem-card__glyph"><svg viewBox="0 0 64 64" aria-hidden="true" fill="currentColor">' +
        '<circle cx="16" cy="46" r="6"/><circle cx="38" cy="42" r="6"/>' +
        '<rect x="20" y="14" width="3.5" height="32" rx="1.75"/><rect x="42" y="10" width="3.5" height="32" rx="1.75"/>' +
        '<rect x="20" y="9" width="26" height="6" rx="3" transform="rotate(-9 20 12)"/>' +
        '<path d="M50 20a14 14 0 0 1 0 20" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>' +
        '<path d="M56 14a21 21 0 0 1 0 32" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>' +
        "</svg></span>";
      function cardFront(it) {
        var src = attnImg(it.f);
        var media = src
          ? '<img src="' + src + '" alt="" draggable="false">'
          : '<span class="mem-card__emoji">' + (it.e || "🔊") + "</span>";
        return '<span class="mem-card__front">' + media +
          '<span class="mem-card__label">' + it.t + "</span></span>";
      }
      function cardHtml(it) {
        return '<button type="button" class="mem-card">' + cardFront(it) +
          '<span class="mem-card__back">' + MEM_GLYPH + "</span></button>";
      }
      function renderSlots() {
        var h = "";
        for (var i = 0; i < SLOTS; i++) {
          if (placed[i]) {
            h += '<span class="mem-slot is-filled" data-s="' + i + '"><span class="mem-slot__num">' + (i + 1) + "</span>" + cardHtml(placed[i]) + "</span>";
          } else {
            h += '<span class="mem-slot" data-s="' + i + '"><span class="mem-slot__num">' + (i + 1) + '</span><span class="mem-slot__ph">–</span></span>';
          }
        }
        slotsEl.innerHTML = h;
      }
      function renderTray() {
        var h = "";
        for (var i = 0; i < tray.length; i++) h += cardHtml(tray[i]);
        trayEl.innerHTML = h;
        if (!listened) {
          for (var q = 0; q < trayEl.children.length; q++) trayEl.children[q].classList.add("is-down");
        }
      }
      function filledCount() {
        var n = 0;
        for (var i = 0; i < SLOTS; i++) if (placed[i]) n++;
        return n;
      }
      function refreshButtons() {
        doneBtn.hidden = !(listened && filledCount() === SLOTS);
      }
      function playOne(it, cb) {
        var doneFlag = false, g = stopGen;
        function fin() {
          if (doneFlag) return;
          doneFlag = true;
          audio.removeEventListener("ended", fin);
          if (g !== stopGen) return;
          cb();
        }
        audio.addEventListener("ended", fin);
        audio.src = BASE + it.f;
        var p = audio.play();
        if (p && p.catch) p.catch(fin);
        later(fin, 6000);
      }
      function highlightSlot(i, on) {
        var el = slotsEl.querySelector('[data-s="' + i + '"]');
        if (el) el.classList.toggle("is-listen", on);
      }
      function playSeq() {
        if (busy) return;
        hardStop();
        busy = true;
        var g = stopGen;
        playBtn.disabled = true;
        replayBtn.disabled = true;
        var i = 0;
        function step() {
          if (g !== stopGen) return;
          for (var q = 0; q < SLOTS; q++) highlightSlot(q, false);
          if (i >= SLOTS) {
            busy = false;
            playBtn.disabled = false;
            replayBtn.disabled = false;
            listened = true;
            trayEl.hidden = false;
            replayBtn.hidden = false;
            var kids = trayEl.children;
            for (var f = 0; f < kids.length; f++) {
              (function (el, d) { later(function () { el.classList.remove("is-down"); }, d); })(kids[f], f * 140);
            }
            refreshButtons();
            return;
          }
          highlightSlot(i, true);
          var idx = i;
          playOne(seq[idx], function () {
            highlightSlot(idx, false);
            i++;
            step();
          });
        }
        step();
      }
      function findEmpty() {
        for (var i = 0; i < SLOTS; i++) if (!placed[i]) return i;
        return -1;
      }
      function handleCard(el) {
        if (!listened) return;
        var inSlot = el.closest ? el.closest(".mem-slot.is-filled") : null;
        if (inSlot) {
          var s = parseInt(inSlot.getAttribute("data-s"), 10);
          if (!placed[s]) return;
          tray.push(placed[s]);
          placed[s] = null;
          renderAll();
          return;
        }
        var e = findEmpty();
        if (e < 0) return;
        for (var i = 0; i < tray.length; i++) {
          if (trayEl.children[i] === el) {
            var it = tray.splice(i, 1)[0];
            placed[e] = it;
            renderAll();
            return;
          }
        }
      }
      function renderAll() {
        renderSlots();
        renderTray();
        refreshButtons();
      }
      function burst() {
        var st = slotsEl.parentNode;
        for (var i = 0; i < 26; i++) {
          var sp = document.createElement("span");
          sp.className = "mem-spark";
          var ang = Math.random() * Math.PI * 2, dist = 60 + Math.random() * 120;
          sp.style.setProperty("--dx", Math.cos(ang) * dist + "px");
          sp.style.setProperty("--dy", Math.sin(ang) * dist + "px");
          sp.style.background = ["#3f6d4e", "#c89d3c", "#e9b949", "#d97b4f", "#5b8bd0"][i % 5];
          sp.style.left = (18 + Math.random() * 64) + "%";
          sp.style.top = (18 + Math.random() * 50) + "%";
          sp.style.animationDelay = (Math.random() * 0.25) + "s";
          st.appendChild(sp);
          (function (x) { later(function () { if (x.parentNode) x.parentNode.removeChild(x); }, 1500); })(sp);
        }
      }
      function startRound() {
        hardStop();
        var stage = slotsEl.parentNode;
        if (stage) {
          var sparks = stage.querySelectorAll(".mem-spark");
          while (sparks.length) sparks[0].parentNode.removeChild(sparks[0]);
        }
        var pool = window.ATTN_SOUNDS || [];
        seq = sh(pool.slice()).slice(0, SLOTS);
        tray = sh(seq.slice());
        for (var z = 0; z < seq.length; z++) {
          var pre = attnImg(seq[z].f);
          if (pre) (new Image()).src = pre;
        }
        placed = [null, null, null, null];
        listened = false;
        busy = false;
        roundEl.textContent = "Раунд " + round + " из " + ROUNDS;
        setPip(round - 1, "is-cur");
        slotsEl.className = "mem-slots";
        renderAll();
        doneBtn.hidden = true;
        nextBtn.hidden = true;
        replayBtn.hidden = true;
        playBtn.disabled = false;
      }
      function startGame() {
        round = 0; score = 0;
        renderPips();
        startWrap.hidden = true;
        endEl.hidden = true;
        gameEl.hidden = false;
        round = 1;
        startRound();
      }
      function check() {
        hardStop();
        var ok = true;
        for (var i = 0; i < SLOTS; i++) if (placed[i] !== seq[i]) ok = false;
        doneBtn.hidden = true;
        var slots = slotsEl.querySelectorAll(".mem-slot");
        for (var q = 0; q < SLOTS; q++) {
          slots[q].classList.add(placed[q] === seq[q] ? "is-ok" : "is-wrong");
        }
        if (ok) {
          score++;
          setPip(round - 1, "is-ok");
          burst();
        } else {
          setPip(round - 1, "is-bad");
          later(function () {
            placed = seq.slice();
            tray = [];
            renderSlots();
            renderTray();
            var kids = slotsEl.querySelectorAll(".mem-slot");
            for (var w = 0; w < SLOTS; w++) kids[w].className = "mem-slot is-filled is-ok is-fix";
            var cards = slotsEl.querySelectorAll(".mem-card");
            for (var c = 0; c < cards.length; c++) cards[c].classList.add("is-arrive");
          }, 1000);
        }
        saveBest();
        onScore(score);
        nextBtn.hidden = false;
        nextBtn.textContent = round < ROUNDS ? "Следующий раунд \u2192" : "Показать итог \u2192";
      }
      function next() {
        if (round < ROUNDS) { round++; startRound(); }
        else {
          saveBest();
          onScore(score);
          endScoreEl.textContent = String(score);
          gameEl.hidden = true;
          endEl.hidden = false;
        }
      }
      function pause() {
        hardStop();
        for (var q = 0; q < SLOTS; q++) highlightSlot(q, false);
        busy = false;
        if (playBtn) playBtn.disabled = false;
        if (replayBtn) replayBtn.disabled = false;
      }

      startBtn.addEventListener("click", startGame);
      againBtn.addEventListener("click", startGame);
      playBtn.addEventListener("click", playSeq);
      replayBtn.addEventListener("click", playSeq);
      doneBtn.addEventListener("click", check);
      nextBtn.addEventListener("click", next);
      host.addEventListener("click", function (e) {
        var el = e.target && e.target.closest ? e.target.closest(".mem-card") : null;
        if (el) handleCard(el);
      });

      var ctl = { pause: pause, restart: startGame };
      host.__memCtl = ctl;
      return ctl;
    }
    return { create: create, ROUNDS: ROUNDS };
  })();

  var memCtl = null;
  function memEnsure() {
    if (memCtl) return memCtl;
    var mhost = document.getElementById("hwMemHost");
    if (!mhost) return null;
    memCtl = window.HW_MEM.create({
      host: mhost,
      storePrefix: "florko_hw_mem_",
      code: function () { return starCode; }
    });
    return memCtl;
  }
  (function memTabs() {
    var zone = document.getElementById("memZone");
    var panel3 = document.getElementById("hwPanel3");
    if (!zone || !panel3) return;
    var attnZone = document.getElementById("attnZone");
    var phonZone = document.getElementById("phonZone");
    var pageName = (location.pathname.split("/").pop() || "page");
    var SUB_KEY = "florko_hw_subtab_" + pageName;
    var Z_KEY = "florko_hw_ztab_" + pageName;
    function subBtns() { return panel3.querySelectorAll(".hw-subtab"); }
    function applySub(z) {
      var subs = subBtns();
      for (var q = 0; q < subs.length; q++) {
        var on = subs[q].getAttribute("data-zone") === z;
        subs[q].classList.toggle("is-active", on);
        subs[q].setAttribute("aria-selected", on ? "true" : "false");
      }
      if (attnZone) attnZone.hidden = z !== "attn";
      if (phonZone) phonZone.hidden = z !== "phon";
      zone.hidden = z !== "mem";
      if (z === "mem") memEnsure();
      else if (memCtl) memCtl.pause();
    }
    function saveSub(z) { try { sessionStorage.setItem(SUB_KEY, z); } catch (e) {} }
    panel3.addEventListener("click", function (e) {
      var b = e.target && e.target.closest ? e.target.closest(".hw-subtab") : null;
      if (!b) return;
      var z = b.getAttribute("data-zone");
      zone.hidden = z !== "mem";
      if (z === "mem") memEnsure();
      else if (memCtl) memCtl.pause();
      saveSub(z);
    });
    var savedZ = "";
    try { savedZ = sessionStorage.getItem(SUB_KEY) || ""; } catch (e) {}
    if (savedZ === "attn" || savedZ === "mem" || savedZ === "phon") {
      var savedBtn = panel3.querySelector('.hw-subtab[data-zone="' + savedZ + '"]');
      if (savedBtn && !savedBtn.classList.contains("is-locked")) applySub(savedZ);
    }
    document.addEventListener("visibilitychange", function () {
      if (document.hidden && memCtl) memCtl.pause();
    });
    var zTabBtns = document.querySelectorAll("[data-ztab]");
    if (zTabBtns.length) {
      var zBlockC = document.getElementById("zBlockC");
      var zBlockZ = document.getElementById("zBlockZ");
      function applyZ(k) {
        for (var q = 0; q < zTabBtns.length; q++) {
          var on = zTabBtns[q].getAttribute("data-ztab") === k;
          zTabBtns[q].classList.toggle("is-active", on);
          zTabBtns[q].setAttribute("aria-selected", on ? "true" : "false");
        }
        if (zBlockC) zBlockC.hidden = k !== "c";
        if (zBlockZ) zBlockZ.hidden = k !== "z";
      }
      Array.prototype.forEach.call(zTabBtns, function (t) {
        t.addEventListener("click", function () {
          try { sessionStorage.setItem(Z_KEY, t.getAttribute("data-ztab") === "z" ? "z" : "c"); } catch (e) {}
        });
      });
      var savedK = "";
      try { savedK = sessionStorage.getItem(Z_KEY) || ""; } catch (e) {}
      if (savedK === "c" || savedK === "z") applyZ(savedK);
    }
  })();
  function memBest(code) {
    var v = NaN;
    try { v = parseInt(localStorage.getItem(tKey("florko_hw_mem_" + (code || starCode) || "")) || "", 10); } catch (e) {}
    return isNaN(v) ? null : v;
  }

  /* ---------------- API для js/homework.js ---------------- */
  return {
    memSummary: function (code) { return memBest(code); },
    onOpen: function (code) {
      starCode = code || "";
      loadAttempts();
      if (pgCtl) pgCtl.onOpen(code);
      if (lesson9CCtl) lesson9CCtl.onOpen(code);
      if (lesson4ZCtl) lesson4ZCtl.onOpen(code);
      if (window.FINGERS_HW) window.FINGERS_HW.onOpen(code);
    },
    onClose: function () {
      hold = false;
      returning = false;
      blowingPrev = false;
      celebrating = false;
      progress = 0;
      if (starMsg) starMsg.hidden = true;
      if (starBlowBtn) starBlowBtn.classList.remove("is-pressing");
      render();
      timerBlocks.forEach(function (b) { if (b._resetTimer) b._resetTimer(); });
      phzStop();
      if (pgCtl) pgCtl.onClose();
      if (lesson9CCtl) lesson9CCtl.onClose();
      if (lesson4ZCtl) lesson4ZCtl.onClose();
    },
    zSummary: function (code) {
      var c = code || starCode;
      function counts(prefix) {
        var s = {};
        try { s = JSON.parse(localStorage.getItem(tKey(prefix + c)) || "{}"); } catch (e) { return { ok: 0, try: 0 }; }
        if (!s || typeof s !== "object" || Array.isArray(s)) return { ok: 0, try: 0 };
        var ok = 0, tr = 0;
        Object.keys(s).forEach(function (k) {
          if (s[k] === "ok") ok++;
          else if (s[k] === "try") tr++;
        });
        return { ok: ok, try: tr };
      }
      var a = counts("florko_hw_lesson9_");
      var b = counts("florko_hw_lesson4z_");
      return { ok: a.ok + b.ok, try: a.try + b.try };
    }
  };
})();
