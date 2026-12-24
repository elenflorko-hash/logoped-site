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

    if (window.__agSetMode) {
      // переключатель режимов АГ живёт во встроенном скрипте homework.html; здесь только перекомпоновка Соника
      document.getElementById("agModeGame") && document.getElementById("agModeGame").addEventListener("click", function () { setTimeout(layout, 0); });
    } else {
    const modeGameBtn = document.getElementById("agModeGame");
    const modeListBtn = document.getElementById("agModeList");
    const modeVideoBtn = document.getElementById("agModeVideo");
    const agListView = document.getElementById("agList");
    const agVideoView = document.getElementById("agVideo");
    if (modeGameBtn && modeListBtn && agListView) {
      const agPanel = document.getElementById("hwPanel5");
      const agTitle = agPanel && agPanel.querySelector(".hw-block__head h3");
      const agNote = agPanel && agPanel.querySelector(".hw-note");
      function setAgMode(mode) {
        pile.hidden = mode !== "game";
        agListView.hidden = mode !== "list";
        if (agVideoView) agVideoView.hidden = mode !== "video";
        modeGameBtn.classList.toggle("is-on", mode === "game");
        modeListBtn.classList.toggle("is-on", mode === "list");
        if (modeVideoBtn) modeVideoBtn.classList.toggle("is-on", mode === "video");
        if (agTitle) agTitle.textContent = mode === "game" ? "Артикуляционная гимнастика — игра «Догони Соника» (перед зеркалом)" : mode === "list" ? "Артикуляционная гимнастика — список упражнений" : "Артикуляционная гимнастика — видео АГ с Настей";
        if (agNote) agNote.innerHTML = mode === "video"
          ? "<strong>Памятка для мамы:</strong> смотри видео и повторяй упражнение перед зеркалом вместе с Настей."
          : mode === "list"
          ? "<strong>Памятка для мамы:</strong> все упражнения — перед зеркалом, темп медленный. Таймер и отметка «Выполнено» — на каждой карточке."
          : "<strong>Памятка для мамы:</strong> все упражнения — перед зеркалом, темп медленный. Нажми «Запуск»: Соник спрячется под карточками, а ты догоняй его, выполняя карточку за карточкой.";
      }
      modeGameBtn.addEventListener("click", function () { setAgMode("game"); layout(); });
      modeListBtn.addEventListener("click", function () { setAgMode("list"); });
      if (modeVideoBtn) modeVideoBtn.addEventListener("click", function () { setAgMode("video"); });
    }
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
      /* 2026-12-15: авто-отметка всего блока убрана — игра засчитывает только своё задание */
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
        x = g.lx + (826 - g.lx) * e;
        y = g.ly + (-10 - g.ly) * e;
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
      if (!g.ringFg) g.ringFg = g.el.querySelector(".pg-ring__fg");
      if (g.ringFg) g.ringFg.setAttribute("stroke-dashoffset", (327 * (1 - Math.min(1, g.progress / GOAL))).toFixed(1));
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
      if (g.cfg.sound === "buzz" && g.done >= TARGET) {
        var host = g.el.closest ? g.el.closest(".l8-task") : null;
        var sec = document.getElementById("lesson4Z");
        if (host && sec && sec.contains(host) && lesson4ZCtl && lesson4ZCtl.setAuto) {
          lesson4ZCtl.setAuto(host.getAttribute("data-l8"), "ok");
        }
      }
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
  function makeLessonCtl(root, prefixOf) {
    var countEl = root.querySelector(".l8__count");
    var state = {};
    var manual = {};
    var code = "";
    var lesson = "";

    function prefixOfKey() { return typeof prefixOf === "function" ? prefixOf(lesson) : prefixOf; }
    function key() { return tKey(prefixOfKey() + code); }

    function load() {
      state = {};
      manual = {};
      if (code) { try { state = JSON.parse(localStorage.getItem(key()) || "{}"); } catch (e) {} }
      if (!state || typeof state !== "object" || Array.isArray(state)) state = {};
      render();
    }

    function save() {
      if (!code) return;
      try { localStorage.setItem(key(), JSON.stringify(state)); } catch (e) {}
    }

    function render() {
      var rows = Array.prototype.slice.call(root.querySelectorAll(".l8-task"));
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
      if (countEl) countEl.textContent = "Удалось: " + ok + " из " + rows.length;
    }

    root.addEventListener("click", function (e) {
      var btn = e.target && e.target.closest ? e.target.closest(".l8-mark__btn") : null;
      if (!btn || !root.contains(btn)) return;
      var row = btn.closest(".l8-task");
      if (!row) return;
      var n = row.getAttribute("data-l8");
      var v = btn.getAttribute("data-val");
      manual[n] = true;
      if (state[n] === v) delete state[n]; else state[n] = v;
      save();
      render();
    });

    return {
      onOpen: function (c) { code = c || ""; load(); },
      onClose: function () { code = ""; state = {}; manual = {}; render(); },
      setLesson: function (n) { lesson = n || ""; load(); },
      setAuto: function (n, v) {
        if (manual[n]) return;
        if (v === "ok" || v === "try") state[n] = v; else delete state[n];
        save();
        render();
      }
    };
  }
  window.ZVUKI_AUTHORS = {
    "*": [{ cls: "l8-tab--zhur", name: "Журавлёва-Норкина", mono: "ЖН" }]
  };
  window.florkoMakeStepNav = makeStepNav;
  /* ---------- Пошаговая подсветка: курсор, авто-зелёный, ←/→ красный ---------- */
  function makeStepNav(root, ctlGetter) {
    if (!root) return { rebuild: function () {} };
    var parts = [], st = [], wasRed = [], cur = 0, groups = [], positioned = false;
    function visible() { return root.isConnected && root.offsetParent !== null; }
    function wrapWords(col, stack) {
      var b = col.querySelector("b");
      var nodes = Array.prototype.slice.call(col.childNodes);
      col.innerHTML = "";
      if (b) col.appendChild(b);
      nodes.forEach(function (n) {
        if (n.nodeName === "BR") { if (!stack) col.appendChild(document.createElement("br")); return; }
        if (n.nodeType === 3) {
          var wds = n.textContent.split("·").map(function (w) { return w.trim(); }).filter(Boolean);
          wds.forEach(function (w, i) {
            var s = document.createElement("span");
            s.className = "p"; s.textContent = w;
            col.appendChild(s);
            if (!stack && i < wds.length - 1) col.appendChild(document.createTextNode(" · "));
          });
        } else { if (n.nodeName === "U") n.classList.add("p"); col.appendChild(n); }
      });
    }
    function txtLen(n) { return (n.textContent || "").replace(/[\s\u00a0]+/g, "").length; }
    function orderParts(t) {
      var conts = t.querySelectorAll(".l8-grid, .l8-cols--3, .l8-cols--4");
      var res = [];
      Array.prototype.forEach.call(conts, function (cont) {
        var isCols4 = /cols--4/.test(cont.className);
        var cells = Array.prototype.slice.call(cont.children);
        cells.forEach(function (c) {
          if (!txtLen(c)) { c.style.pointerEvents = "none"; return; }
          var prior = c.querySelectorAll(".p");
          if (prior.length) return;
          if (c.textContent.indexOf("·") >= 0 && !c.querySelector(".p")) wrapWords(c, true);
          else if (c.innerHTML.indexOf("<br") >= 0) lineParts(c);
          else c.classList.add("p");
        });
        var cols = [], out = [];
        cells.forEach(function (c) {
          var l = Math.round(c.getBoundingClientRect().left), found = -1;
          cols.forEach(function (cc, q) { if (Math.abs(cc.l - l) < 40) found = q; });
          if (found < 0) { cols.push({ l: l, items: [] }); found = cols.length - 1; }
          cols[found].items.push(c);
        });
        cols.sort(function (a, b) { return a.l - b.l; });
        cols.forEach(function (col) {
          col.items.sort(function (a, b) { return a.getBoundingClientRect().top - b.getBoundingClientRect().top; });
          col.items.forEach(function (c) {
            var own = Array.prototype.slice.call(c.querySelectorAll(".p"));
            if (own.length) {
              own.sort(function (a, b) { return a.getBoundingClientRect().top - b.getBoundingClientRect().top; });
              own.forEach(function (p) { out.push(p); });
            } else if (c.classList.contains("p")) out.push(c);
          });
        });
        Array.prototype.forEach.call(out, function (p) { res.push(p); });
      });
      return res;
    }
    function lineParts(el) {
      var html = el.innerHTML.split(/<br\s*\/?>/i);
      el.innerHTML = "";
      html.forEach(function (h) {
        if (!h.replace(/&nbsp;/gi, "").trim()) {
          var g = document.createElement("span");
          g.style.display = "block"; g.innerHTML = "&nbsp;";
          el.appendChild(g);
          return;
        }
        var s = document.createElement("span");
        s.className = "p"; s.style.display = "block"; s.innerHTML = h;
        el.appendChild(s);
      });
    }
    function colOrder(els) {
      var cols = [], out = [];
      els.forEach(function (c) {
        var l = Math.round(c.getBoundingClientRect().left), found = -1;
        cols.forEach(function (cc, q) { if (Math.abs(cc.l - l) < 40) found = q; });
        if (found < 0) { cols.push({ l: l, items: [] }); found = cols.length - 1; }
        cols[found].items.push(c);
      });
      cols.sort(function (a, b) { return a.l - b.l; });
      cols.forEach(function (col) {
        col.items.sort(function (a, b) { return a.getBoundingClientRect().top - b.getBoundingClientRect().top; });
        col.items.forEach(function (c) { out.push(c); });
      });
      return out;
    }
    function orderFallback(t) {
      var sp = t.querySelector(".l8-speech");
      if (!sp) return [];
      if (sp.querySelector("figure[data-c], .l8-chip[data-c], .zpop[data-c]")) return [];
      var res = [];
      Array.prototype.slice.call(sp.children).forEach(function (ch) {
        var i;
        if (ch.classList.contains("l8-pics")) {
          Array.prototype.slice.call(ch.querySelectorAll("figure")).forEach(function (fg) {
            if (fg.hasAttribute("data-c")) return;
            fg.classList.add("p");
            res.push(fg);
          });
        } else if (ch.classList.contains("l8-poem")) {
          if (!ch.classList.contains("tig-hint")) {
            var eps = Array.prototype.slice.call(ch.querySelectorAll(".p"));
            if (!eps.length) { lineParts(ch); eps = Array.prototype.slice.call(ch.querySelectorAll(".p")); }
            for (i = 0; i < eps.length; i++) res.push(eps[i]);
          }
        } else if (ch.classList.contains("l8-wordline")) {
          var wps = Array.prototype.slice.call(ch.querySelectorAll(".p"));
          if (!wps.length) { wrapWords(ch); wps = Array.prototype.slice.call(ch.querySelectorAll(".p")); }
          for (i = 0; i < wps.length; i++) res.push(wps[i]);
        } else if (ch.classList.contains("l8-cols")) {
          colOrder(Array.prototype.slice.call(ch.children)).forEach(function (cell) {
            if (!txtLen(cell)) return;
            var sps;
            sps = Array.prototype.slice.call(cell.querySelectorAll(".p"));
            if (sps.length) { for (var q0 = 0; q0 < sps.length; q0++) res.push(sps[q0]); return; }
            if (cell.innerHTML.indexOf("<br") >= 0) {
              lineParts(cell);
            } else if (cell.textContent.indexOf("·") >= 0) {
              wrapWords(cell);
            } else {
              cell.classList.add("p");
              res.push(cell);
              return;
            }
            sps = Array.prototype.slice.call(cell.querySelectorAll(".p"));
            for (var j = 0; j < sps.length; j++) res.push(sps[j]);
          });
        } else if (ch.tagName === "P" && ch.textContent.trim()) {
          if (ch.innerHTML.indexOf("<br") >= 0) {
            lineParts(ch);
            var pps = Array.prototype.slice.call(ch.querySelectorAll(".p"));
            for (var k0 = 0; k0 < pps.length; k0++) res.push(pps[k0]);
          } else {
            ch.classList.add("p");
            res.push(ch);
          }
        }
      });
      return res;
    }
    function paint() {
      parts.forEach(function (p, i) {
        p.classList.toggle("is-ok", st[i] === 1);
        p.classList.toggle("is-bad", st[i] === 2);
        p.classList.toggle("cur", i === cur);
      });
      groups.forEach(function (g) {
        var done = 0, bad = 0;
        g.idx.forEach(function (gi) { if (st[gi] === 1) done++; else if (st[gi] === 2) { done++; bad++; } });
        if (g.cnt) g.cnt.textContent = done + " из " + g.idx.length + (bad ? " · " + bad : "");
        var v = done === g.idx.length ? (bad ? "try" : "ok") : null;
        if (!g.inited) { g.inited = true; if (v === null) return; }
        if (g.auto !== v) {
          g.auto = v;
          var cc1 = ctlGetter();
          if (cc1 && cc1.setAuto) cc1.setAuto(g.n, v);
        }
      });
    }
    function leave(i) { if (st[i] === 0) { st[i] = 1; wasRed[i] = false; } }
    function focus(i) { leave(cur); cur = Math.max(0, Math.min(parts.length - 1, i)); paint(); }
    function markCur(d) {
      st[cur] = (st[cur] + (d > 0 ? 1 : 2)) % 3;
      paint();
    }
    function rebuild() {
      parts = []; st = []; wasRed = []; groups = []; cur = 0;
      positioned = root.isConnected && root.offsetParent !== null;
      var oldh = root.querySelector(".l8-lesshint"); if (oldh) oldh.parentNode.removeChild(oldh);
      Array.prototype.slice.call(root.querySelectorAll(".l8-task")).forEach(function (t) {
        var oldc = t.querySelector(".l8-stepcnt"); if (oldc) oldc.parentNode.removeChild(oldc);
        var oldr = t.querySelector(".l8-stepreset"); if (oldr) oldr.parentNode.removeChild(oldr);
        var g = orderParts(t);
        if (!g.length) g = orderFallback(t);
        var chk = Array.prototype.slice.call(t.querySelectorAll("figure[data-c], .l8-chip[data-c], .zpop[data-c]"));
        if (!g.length && !chk.length) return;
        if (g.length) {
          var start = parts.length;
          g.forEach(function (p) { parts.push(p); });
          var idx = [];
          for (var i = start; i < parts.length; i++) idx.push(i);
          var head = t.querySelector(".l8-task__head");
          var cnt = null, rb = null;
          if (head) {
            cnt = document.createElement("span"); cnt.className = "l8-stepcnt";
            rb = document.createElement("button"); rb.type = "button"; rb.className = "l8-stepreset"; rb.textContent = "Заново";
            head.appendChild(cnt); head.appendChild(rb);
            rb.addEventListener("click", function () {
              idx.forEach(function (gi) { st[gi] = 0; wasRed[gi] = false; });
              if (idx.indexOf(cur) !== -1) cur = idx[0];
              paint();
            });
          }
          groups.push({ idx: idx, cnt: cnt, n: t.getAttribute("data-l8"), auto: null, inited: false });
        }
        if (chk.length) {
          var chead = t.querySelector(".l8-task__head");
          var ccnt = null, crb = null, chkAuto = null, chkInited = false;
          var cn = t.getAttribute("data-l8");
          function updChk() {
            var ok = 0, bad = 0;
            chk.forEach(function (f) { if (f.classList.contains("is-ok")) ok++; else if (f.classList.contains("is-bad")) bad++; });
            if (ccnt) ccnt.textContent = (ok + bad) + " из " + chk.length + (bad ? " · " + bad : "");
            var v = ok + bad === chk.length ? (bad ? "try" : "ok") : null;
            if (!chkInited) { chkInited = true; if (v === null) return; }
            if (chkAuto !== v) {
              chkAuto = v;
              var cc2 = ctlGetter();
              if (cc2 && cc2.setAuto) cc2.setAuto(cn, v);
            }
          }
          if (chead) {
            ccnt = document.createElement("span"); ccnt.className = "l8-stepcnt";
            crb = document.createElement("button"); crb.type = "button"; crb.className = "l8-stepreset"; crb.textContent = "Заново";
            chead.appendChild(ccnt); chead.appendChild(crb);
            crb.addEventListener("click", function () {
              chk.forEach(function (f) { f.classList.remove("is-ok", "is-bad"); });
              updChk();
            });
          }
          chk.forEach(function (f) {
            f.classList.add("is-check");
            function judge() {
              var good = f.getAttribute("data-c") === "1";
              f.classList.toggle("is-ok", good);
              f.classList.toggle("is-bad", !good);
              updChk();
            }
            f.addEventListener("click", judge);
          });
          updChk();
        }
      });
      st = parts.map(function () { return 0; });
      wasRed = parts.map(function () { return false; });
      paint();
    }
    root.addEventListener("click", function (e) {
      var p = e.target && e.target.closest ? e.target.closest(".p") : null;
      if (!p || !root.contains(p)) return;
      if (!positioned) rebuild();
      var i = parts.indexOf(p);
      if (i < 0) return;
      if (i === cur) { if (st[i] === 0) { st[i] = 1; wasRed[i] = false; } paint(); }
      else focus(i);
    });
    document.addEventListener("keydown", function (e) {
      if (!parts.length || !visible()) return;
      if (!positioned) { rebuild(); if (!parts.length) return; }
      var k = e.key;
      if (k === "ArrowDown") { e.preventDefault(); focus(cur + 1); }
      else if (k === "ArrowUp") { e.preventDefault(); focus(cur - 1); }
      else if (k === "ArrowLeft" || k === "ArrowRight") { e.preventDefault(); markCur(k === "ArrowRight" ? 1 : -1); }
    });
    return { rebuild: rebuild };
  }
  var stepNav = makeStepNav(document.getElementById("lesson9C"), function () { return lesson9CCtl; });
  var lesson9CCtl = (function () {
    var root = document.getElementById("lesson9C");
    if (!root) return null;
    var ctl = makeLessonCtl(root, function (n) {
      return n && n !== "9" ? "florko_hw_lessonC" + n + "_" : "florko_hw_lesson9_";
    });
    var sel = document.getElementById("zLessonC");
    var list = root.querySelector(".l8-tasks");
    var ORIG = list ? list.innerHTML : "";
    function authors(n) {
      var box = document.getElementById("l8Authors");
      if (!box) return;
      var a = window.ZVUKI_AUTHORS && (window.ZVUKI_AUTHORS[n] || window.ZVUKI_AUTHORS["*"]);
      if (!a) { box.innerHTML = ""; return; }
      box.innerHTML = a.map(function (au, i) {
        return '<button type="button" class="l8-tab ' + au.cls + '" style="top:' + (i * 60) + 'px" data-ztab="c" aria-controls="zBlockC"><span>' + au.name + '</span></button>';
      }).join("");
      Array.prototype.forEach.call(box.querySelectorAll("[data-ztab]"), function (b) {
        b.addEventListener("click", function () {
          var p = document.querySelector('.z-rail .zst[data-ztab="' + b.getAttribute("data-ztab") + '"]');
          if (p) p.click();
        });
      });
    }
    function show(n) {
      if (!list) return;
      if (sel) sel.value = n;
      if (n === "9") list.innerHTML = ORIG;
      else {
        var d = window.ZVUKI_C && window.ZVUKI_C[n];
        list.innerHTML = d ? d : '<p class="l8-pending">Материал занятия ' + n + ' готовится по пособию для звука [С]. Пока доступно Занятие 9.</p>';
      }
      authors(n);
      ctl.setLesson(n);
      stepNav.rebuild();
      try { sessionStorage.setItem("florko_zlesson_c", n); } catch (e) {}
    }
    if (sel) {
      for (var n = 1; n <= 16; n++) {
        var o = document.createElement("option");
        o.value = String(n);
        o.textContent = String(n);
        sel.appendChild(o);
      }
      var saved = "";
      try { saved = sessionStorage.getItem("florko_zlesson_c") || ""; } catch (e) {}
      if (/^([1-9]|1[0-6])$/.test(saved) && saved !== "9") { sel.value = saved; show(saved); }
      sel.addEventListener("change", function () { show(sel.value); });
    }
    authors(sel ? sel.value : "9");
    stepNav.rebuild();
    ctl.show = show;
    window.__reRenderLessonC = function () {
      var s = "1";
      try { s = sessionStorage.getItem("florko_zlesson_c") || "1"; } catch (e) {}
      if (!/^([1-9]|1[0-6])$/.test(s)) s = "1";
      show(s);
    };
    return ctl;
  })();
  var lesson4ZCtl = (function () {
    var root = document.getElementById("lesson4Z");
    if (!root) return null;
    var ctl = makeLessonCtl(root, function (n) { return n && n !== "4" ? "florko_hw_lessonZ" + n + "_" : "florko_hw_lesson4z_"; });
    var nav = makeStepNav(root, function () { return lesson4ZCtl; });
    var sel = document.getElementById("zLessonZ");
    var list = root.querySelector(".l8-tasks");
    var ORIG = list ? list.innerHTML : "";
    function show(n) {
      if (!list) return;
      if (sel) sel.value = n;
      var GAME = document.getElementById("pgMosq");
      var HOME = document.getElementById("mosqHome");
      if (GAME && HOME && list.contains(GAME)) HOME.appendChild(GAME);
      if (n === "4") list.innerHTML = ORIG;
      else {
        var d = window.ZVUKI_Z && window.ZVUKI_Z[n];
        list.innerHTML = d ? d : '<p class="l8-pending">Материал занятия ' + n + ' готовится по пособию для звука [З]. Пока доступно Занятие 4.</p>';
      }
      if (GAME) {
        var slot = list.querySelector(".mosq-slot");
        if (slot) slot.appendChild(GAME);
        else if (HOME && GAME.parentElement !== HOME) HOME.appendChild(GAME);
      }
      ctl.setLesson(n);
      nav.rebuild();
      try { sessionStorage.setItem("florko_zlesson_z", n); } catch (e) {}
    }
    if (sel) {
      for (var n = 1; n <= 16; n++) {
        var o = document.createElement("option");
        o.value = String(n);
        o.textContent = String(n);
        sel.appendChild(o);
      }
      var saved = "";
      try { saved = sessionStorage.getItem("florko_zlesson_z") || ""; } catch (e) {}
      var isBoltunNow = false;
      try { isBoltunNow = (localStorage.getItem("florko_pupil_code") || "").toUpperCase().replace(/\s+/g, "") === "БОЛТУН"; } catch (e) {}
      if (isBoltunNow) {
        if (/^([1-9]|1[0-6])$/.test(saved) && saved !== "4") { sel.value = saved; show(saved); }
      } else if (sel) {
        var sp5 = document.createElement("span");
        sp5.className = "l8__title-staticnum";
        sp5.textContent = "5";
        sel.insertAdjacentElement("afterend", sp5);
        sel.style.display = "none";
        show("5");
      }
      sel.addEventListener("change", function () { show(sel.value); });
    }
    nav.rebuild();
    ctl.show = show;
    window.__reRenderLessonZ = function () {
      var s = "4";
      try { s = sessionStorage.getItem("florko_zlesson_z") || "4"; } catch (e) {}
      if (!/^([1-9]|1[0-6])$/.test(s)) s = "4";
      show(s);
    };
    return ctl;
  })();
  var lessonRCtl = (function () {
    var root = document.getElementById("lesson1R");
    if (!root) return null;
    var ctl = makeLessonCtl(root, function (n) { return "florko_hw_lessonR" + n + "_"; });
    var nav = makeStepNav(root, function () { return lessonRCtl; });
    var sel = document.getElementById("zLessonR");
    var list = root.querySelector(".l8-tasks");
    function show(n) {
      if (!list) return;
      if (sel) sel.value = n;
      var d = window.ZVUKI_R && window.ZVUKI_R[n];
      list.innerHTML = d ? d : '<p class="l8-pending">Материал занятия ' + n + ' готовится по пособию для звука [Р].</p>';
      ctl.setLesson(n);
      nav.rebuild();
      try { sessionStorage.setItem("florko_zlesson_r", n); } catch (e) {}
    }
    if (sel) {
      for (var n = 1; n <= 16; n++) {
        var o = document.createElement("option");
        o.value = String(n);
        o.textContent = String(n);
        sel.appendChild(o);
      }
      var saved = "";
      try { saved = sessionStorage.getItem("florko_zlesson_r") || ""; } catch (e) {}
      if (!/^([1-9]|1[0-6])$/.test(saved)) saved = "1";
      sel.value = saved;
      show(saved);
      sel.addEventListener("change", function () { show(sel.value); });
    }
    ctl.show = show;
    window.__reRenderLessonR = function () {
      var s = "1";
      try { s = sessionStorage.getItem("florko_zlesson_r") || "1"; } catch (e) {}
      if (!/^([1-9]|1[0-6])$/.test(s)) s = "1";
      show(s);
    };
    return ctl;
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
      function applyZ(k) {
        for (var q = 0; q < zTabBtns.length; q++) {
          var on = zTabBtns[q].getAttribute("data-ztab") === k;
          zTabBtns[q].classList.toggle("is-active", on);
          zTabBtns[q].setAttribute("aria-selected", on ? "true" : "false");
        }
        var act = document.querySelector('[data-ztab="' + k + '"]');
        var target = act ? act.getAttribute("aria-controls") : "";
        var blocks = document.querySelectorAll(".z-block");
        for (var b = 0; b < blocks.length; b++) blocks[b].hidden = blocks[b].id !== target;
        var ot = document.getElementById("zOtherTitle");
        if (ot) ot.textContent = act && act.getAttribute("data-sound") ? act.getAttribute("data-sound") : "";
      }
      Array.prototype.forEach.call(zTabBtns, function (t) {
        t.addEventListener("click", function () {
          try { sessionStorage.setItem(Z_KEY, t.getAttribute("data-ztab")); } catch (e) {}
        });
      });
      var savedK = "";
      try { savedK = sessionStorage.getItem(Z_KEY) || ""; } catch (e) {}
      if (savedK && document.querySelector('[data-ztab="' + savedK + '"]')) applyZ(savedK);
    }
  })();
  function memBest(code) {
    var v = NaN;
    try { v = parseInt(localStorage.getItem(tKey("florko_hw_mem_" + (code || starCode) || "")) || "", 10); } catch (e) {}
    return isNaN(v) ? null : v;
  }

  /* ---------------- Фильтры дневника ученика (АМИР) ---------------- */
  function pupilView() {
    return !document.body.classList.contains("hw-is-boltun") && !document.body.classList.contains("hw-is-teacher");
  }
  var AG_LIST_MAX = 6;
  var AG_VIDEO_OK = ["lopatochka", "yazychok", "parus", "gorka", "chashka"];
  function applyPupilView() {
    var pm = pupilView();
    document.body.classList.toggle("lex-pupil", pm);
    Array.prototype.forEach.call(document.querySelectorAll("#agList .ag-list__item"), function (it) {
      var h = it.querySelector("h5");
      var m = h ? h.textContent.match(/^\s*(\d+)/) : null;
      var keep = !pm || (m && Number(m[1]) <= AG_LIST_MAX);
      it.style.display = keep ? "" : "none";
    });
    Array.prototype.forEach.call(document.querySelectorAll("#agVideo figure"), function (f) {
      if (!pm) { f.style.display = ""; return; }
      var v = f.querySelector("video");
      var src = v ? (v.getAttribute("src") || "") : "";
      var keep = false;
      for (var i = 0; i < AG_VIDEO_OK.length; i++) if (src.indexOf(AG_VIDEO_OK[i]) > -1) { keep = true; break; }
      f.style.display = keep ? "" : "none";
    });
    var selC = document.getElementById("zLessonC");
    if (selC) {
      var zwrap = selC.closest ? selC.closest(".zsel") : null;
      var anchor = zwrap || selC;
      var st9 = document.getElementById("zLessonCStatic");
      if (pm) {
        if (!st9) anchor.insertAdjacentHTML("afterend", '<span class="zlesson-static" id="zLessonCStatic">9</span>');
      } else if (st9) st9.remove();
      if (zwrap) zwrap.style.display = pm ? "none" : ""; else selC.style.display = pm ? "none" : "";
      if (pm && lesson9CCtl && lesson9CCtl.show) lesson9CCtl.show("9");
    }
    if (window.SSS_PUPIL_MODE) window.SSS_PUPIL_MODE(pm);
  }

  /* ---------------- API для js/homework.js ---------------- */
  var API = {
    memSummary: function (code) { return memBest(code); },
    onOpen: function (code) {
      starCode = code || "";
      applyPupilView();
      loadAttempts();
      if (pgCtl) pgCtl.onOpen(code);
      if (lesson9CCtl) lesson9CCtl.onOpen(code);
      if (lesson4ZCtl) lesson4ZCtl.onOpen(code);
      if (lessonRCtl) lessonRCtl.onOpen(code);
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
      if (lessonRCtl) lessonRCtl.onClose();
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
      var ok = a.ok + b.ok, tr = a.try + b.try;
      for (var n = 1; n <= 16; n++) {
        if (n === 9) continue;
        var c = counts("florko_hw_lessonC" + n + "_");
        ok += c.ok; tr += c.try;
      }
      for (var m = 1; m <= 16; m++) {
        if (m === 4) continue;
        var zc = counts("florko_hw_lessonZ" + m + "_");
        ok += zc.ok; tr += zc.try;
      }
      return { ok: ok, try: tr };
    }
  };
  window.ZVUKI_C = window.ZVUKI_C || {};
  (function () {
    var L1 = [];
    L1.push('<li class="l8-task" data-l8="1"><div class="l8-task__body"><div class="l8-task__head"><span class="l8-task__num">1</span><p class="l8-task__name">Повтори, прочитай слоги и цепочки слогов, отхлопывая по слогам.</p></div><div class="l8-speech"><div class="l8-grid"><div><b>са</b></div><div>са &mdash; со</div><div>са &mdash; су &mdash; сы</div><div><b>со</b></div><div>су &mdash; сы</div><div>со &mdash; сы &mdash; са</div><div><b>су</b></div><div>со &mdash; сы</div><div>су &mdash; са &mdash; со</div><div><b>сы</b></div><div>сы &mdash; су</div><div>сы &mdash; со &mdash; су</div></div></div></div><div class="l8-mark"><span class="l8-mark__state"></span><button type="button" class="l8-mark__btn l8-mark__btn--ok" data-val="ok">Удалось!</button><button type="button" class="l8-mark__btn l8-mark__btn--try" data-val="try">Тренируемся</button></div></li>');
    L1.push('<li class="l8-task" data-l8="2"><div class="l8-task__body"><div class="l8-task__head"><span class="l8-task__num">2</span><p class="l8-task__name">Повтори и прохлопай по слогам.</p></div><div class="l8-speech"><div class="l8-cols l8-cols--4"><div><b>са</b><br>сад &middot; санки &middot; сало<br>сабля &middot; салки<br>сахар &middot; сайра<br>сапог &middot; салют &middot; самолёт &middot; салфетка &middot; сандалии &middot; самокат &middot; сарафан</div><div><b>со</b><br>сок &middot; сом &middot; соль<br>сода &middot; сокол<br>соболь &middot; ссора<br>совет &middot; собака &middot; совок &middot; солома &middot; соловей &middot; солдат &middot; спорщик</div><div><b>су</b><br>суп &middot; сук &middot; суд<br>сумка &middot; сумма<br>сутки &middot; сурак<br>судак &middot; суббота &middot; сундук &middot; судья &middot; суматоха &middot; сугроб &middot; сухарь</div><div><b>сы</b><br>сын &middot; сыпь &middot; сытный<br>сыпать &middot; сыр<br>сырник &middot; сыворотка<br>сынок &middot; суметь &middot; сопеть &middot; соединить &middot; соблюдать &middot; согреть &middot; сыграть</div></div></div></div><div class="l8-mark"><span class="l8-mark__state"></span><button type="button" class="l8-mark__btn l8-mark__btn--ok" data-val="ok">Удалось!</button><button type="button" class="l8-mark__btn l8-mark__btn--try" data-val="try">Тренируемся</button></div></li>');
    L1.push('<li class="l8-task" data-l8="3"><div class="l8-task__body"><div class="l8-task__head"><span class="l8-task__num">3</span><p class="l8-task__name">Измени слово: один &mdash; много.</p></div><div class="l8-speech"><div class="l8-cols l8-cols--3"><div>судья &mdash; <b>судьи</b></div><div>сапог &mdash; <b>сапоги</b></div><div>сырник &mdash; <b>сырники</b></div><div>сабля &mdash; ...</div><div>самолёт &mdash; ...</div><div>сарай &mdash; ...</div><div>сокол &mdash; ...</div><div>собака &mdash; ...</div><div>сорока &mdash; ...</div><div>сок &mdash; ...</div><div>сова &mdash; ...</div><div>сувенир &mdash; ...</div><div>сумка &mdash; ...</div><div>сундук &mdash; ...</div><div>сырок &mdash; ...</div></div></div></div><div class="l8-mark"><span class="l8-mark__state"></span><button type="button" class="l8-mark__btn l8-mark__btn--ok" data-val="ok">Удалось!</button><button type="button" class="l8-mark__btn l8-mark__btn--try" data-val="try">Тренируемся</button></div></li>');
    L1.push('<li class="l8-task" data-l8="4"><div class="l8-task__body"><div class="l8-task__head"><span class="l8-task__num">4</span><p class="l8-task__name">&laquo;Назови ласково&raquo;. Измени слово по образцу.</p></div><div class="l8-speech"><div class="l8-cols"><div>сом &mdash; <b>сомик</b></div><div>сыр &mdash; <b>сырок</b></div><div>салат &mdash; ...</div><div>сын &mdash; ...</div><div>солдат &mdash; ...</div><div>сахар &mdash; ...</div><div>самокат &mdash; ...</div><div>сапог &mdash; ...</div><div>сугроб &mdash; ...</div><div>соломка &mdash; ...</div></div></div></div><div class="l8-mark"><span class="l8-mark__state"></span><button type="button" class="l8-mark__btn l8-mark__btn--ok" data-val="ok">Удалось!</button><button type="button" class="l8-mark__btn l8-mark__btn--try" data-val="try">Тренируемся</button></div></li>');
    L1.push('<li class="l8-task" data-l8="5"><div class="l8-task__body"><div class="l8-task__head"><span class="l8-task__num">5</span><p class="l8-task__name">Посчитай слова от 1 до 5.</p></div><div class="l8-speech"><p><b>Пример:</b> одна сабля, две сабли, три сабли, четыре сабли, пять сабель.</p><div class="l8-cols"><div>сабля &mdash; ...<br>сумка &mdash; ...<br>соболь &mdash; ...</div><div>самолёт &mdash; ...<br>сова &mdash; ...<br>сундук &mdash; ...</div></div></div></div><div class="l8-mark"><span class="l8-mark__state"></span><button type="button" class="l8-mark__btn l8-mark__btn--ok" data-val="ok">Удалось!</button><button type="button" class="l8-mark__btn l8-mark__btn--try" data-val="try">Тренируемся</button></div></li>');
    L1.push('<li class="l8-task" data-l8="6"><div class="l8-task__body"><div class="l8-task__head"><span class="l8-task__num">6</span><p class="l8-task__name">Прочитай, повтори предложения.</p></div><div class="l8-speech"><div class="l8-cols"><div>Соня пьёт сок.<br>Соня видела сокола.<br>Соня сыплет соль.<br>Соня сытая.<br>У Сони маленькая сумка.<br>У тёти Сони сын Саня.<br>Соня варит сардельки.<br>Соня не спит на полу.<br>Соня купила сахар и сыр.</div><div>Саня поймал сома.<br>У сына новые сандалии.<br>Мама советует купить санки.<br>Сане надо соединить линии.<br>У Сони новый самокат.<br>Собака лает на соловья.<br>Садовник отрубил сухой сук.<br>Сор собирают совком.<br>Судак и сом &mdash; это рыбы.</div></div></div></div><div class="l8-mark"><span class="l8-mark__state"></span><button type="button" class="l8-mark__btn l8-mark__btn--ok" data-val="ok">Удалось!</button><button type="button" class="l8-mark__btn l8-mark__btn--try" data-val="try">Тренируемся</button></div></li>');
    L1.push('<li class="l8-task" data-l8="7"><div class="l8-task__body"><div class="l8-task__head"><span class="l8-task__num">7</span><p class="l8-task__name">Замени первый звук в слове на звук [с]. Какое новое слово получилось? Напиши его.</p></div><div class="l8-speech"><div class="l8-cols l8-cols--3"><div>дам &mdash; <b>сам</b></div><div>мода &mdash; ...</div><div>палки &mdash; ...</div><div>бок &mdash; ...</div><div>бор &mdash; ...</div><div>Тоня &mdash; ...</div><div>дом &mdash; ...</div><div>ноль &mdash; ...</div><div>мытый &mdash; ...</div><div>кон &mdash; ...</div><div>мало &mdash; ...</div><div>торт &mdash; ...</div><div>лук &mdash; ...</div><div>ранки &mdash; ...</div><div>халат &mdash; ...</div><div>морковка &mdash; ...</div></div></div></div><div class="l8-mark"><span class="l8-mark__state"></span><button type="button" class="l8-mark__btn l8-mark__btn--ok" data-val="ok">Удалось!</button><button type="button" class="l8-mark__btn l8-mark__btn--try" data-val="try">Тренируемся</button></div></li>');
    L1.push('<li class="l8-task" data-l8="8"><div class="l8-task__body"><div class="l8-task__head"><span class="l8-task__num">8</span><p class="l8-task__name">Измени предложения по образцу.</p></div><div class="l8-speech"><p><b>Я пью сок.</b> Он пьёт сок. Она пьёт сок. Мы пьём сок. Вы пьёте сок. Они пьют сок.</p><p><b>Я еду на санках.</b> &mdash; Он... Она... Мы... Вы... Они...</p><p>Я надену сапоги. &mdash; ...</p><p>Я сыплю соль. &mdash; ...</p><p>Я кладу салфетку на сундук. &mdash; ...</p><p>Я соберу сор на совок. &mdash; ...</p><p>Я надену свитер. &mdash; ...</p></div></div><div class="l8-mark"><span class="l8-mark__state"></span><button type="button" class="l8-mark__btn l8-mark__btn--ok" data-val="ok">Удалось!</button><button type="button" class="l8-mark__btn l8-mark__btn--try" data-val="try">Тренируемся</button></div></li>');
    L1.push('<li class="l8-task" data-l8="9"><div class="l8-task__body"><div class="l8-task__head"><span class="l8-task__num">9</span><p class="l8-task__name">Выучи стихотворение.</p></div><div class="l8-speech"><p><b>Сам</b></p><p class="l8-poem">Варит сам самовар,<br>Катит сам самокат,<br>Ходит сам самоход,<br>Сам летает самолёт.</p></div></div><div class="l8-mark"><span class="l8-mark__state"></span><button type="button" class="l8-mark__btn l8-mark__btn--ok" data-val="ok">Удалось!</button><button type="button" class="l8-mark__btn l8-mark__btn--try" data-val="try">Тренируемся</button></div></li>');
    L1.push('<li class="l8-task" data-l8="10"><div class="l8-task__body"><div class="l8-task__head"><span class="l8-task__num">10</span><p class="l8-task__name">Доскажи слово в рифму.</p></div><div class="l8-speech"><p class="l8-poem">Лезет Ванечка на дуб &mdash;<br>Есть не хочет рыбный ...</p><p class="l8-poem">После бани Витя мытый,<br>После завтрака он ...</p><p class="l8-poem">Катя в лес одна пойдёт<br>И цветочек там ...</p><p class="l8-poem">Шли солдаты на базар &mdash;<br>Что купили? &mdash; ...!</p><p class="l8-poem">Кто не спит, тот выйдет вон.<br>Кто уснул, увидит ...</p><p class="l8-poem">Если в сыре много дыр,<br>Значит, вкусным будет ...</p><p class="l8-poem">Зоркие глаза, круглая голова,<br>Ночью не спит и летает ...</p><p class="l8-wordline"><b>Слова:</b> суп &middot; сытый &middot; самовар &middot; сон &middot; сыр &middot; сова</p></div></div><div class="l8-mark"><span class="l8-mark__state"></span><button type="button" class="l8-mark__btn l8-mark__btn--ok" data-val="ok">Удалось!</button><button type="button" class="l8-mark__btn l8-mark__btn--try" data-val="try">Тренируемся</button></div></li>');
    L1.push('<li class="l8-task" data-l8="11"><div class="l8-task__body"><div class="l8-task__head"><span class="l8-task__num">11</span><p class="l8-task__name">Что изображено на картинках? Найди и назови зверей, рыбу, птиц. Какая картинка здесь лишняя? Почему?</p></div><div class="l8-speech" style="display:block"><div class="l8-pics l1-pics"><figure><img src="assets/homework/l1/l1-sudak.png" alt="судак" loading="lazy"><figcaption>судак</figcaption></figure><figure><img src="assets/homework/l1/l1-sokol.png" alt="сокол" loading="lazy"><figcaption>сокол</figcaption></figure><figure><img src="assets/homework/l1/l1-sobol.png" alt="соболь" loading="lazy"><figcaption>соболь</figcaption></figure><figure><img src="assets/homework/l1/l1-sobaka.png" alt="собака" loading="lazy"><figcaption>собака</figcaption></figure><figure><img src="assets/homework/l1/l1-sova.png" alt="сова" loading="lazy"><figcaption>сова</figcaption></figure><figure><img src="assets/homework/l1/l1-sanki.png" alt="санки" loading="lazy"><figcaption>санки</figcaption></figure><figure><img src="assets/homework/l1/l1-soroka.png" alt="сорока" loading="lazy"><figcaption>сорока</figcaption></figure><figure><img src="assets/homework/l1/l1-solovey.png" alt="соловей" loading="lazy"><figcaption>соловей</figcaption></figure><figure><img src="assets/homework/l1/l1-surok.png" alt="сурок" loading="lazy"><figcaption>сурок</figcaption></figure></div><p class="l8-wordline"><b>Слова для ответа:</b> рыба &middot; птицы &middot; звери &middot; лишние &mdash; санки (это не живое существо).</p></div></div><div class="l8-mark"><span class="l8-mark__state"></span><button type="button" class="l8-mark__btn l8-mark__btn--ok" data-val="ok">Удалось!</button><button type="button" class="l8-mark__btn l8-mark__btn--try" data-val="try">Тренируемся</button></div></li>');
    window.ZVUKI_C["1"] = L1.join("");
  })();
  (function () {
    var VALDESC = null;
    try { VALDESC = Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, "value"); } catch (e) {}
    function availFor(kind, v) {
      if (kind === "C") return v === "9" || !!(window.ZVUKI_C && window.ZVUKI_C[v]);
      if (kind === "R") return !!(window.ZVUKI_R && window.ZVUKI_R[v]);
      if (kind === "Z") return v === "4" || !!(window.ZVUKI_Z && window.ZVUKI_Z[v]);
      return true;
    }
    function enhance(sel, kind) {
      if (!sel || sel.__zsel) return;
      if (sel.id === "zLessonZ") {
        try { if ((localStorage.getItem("florko_pupil_code") || "").toUpperCase().replace(/\s+/g, "") !== "БОЛТУН") return; } catch (e) {}
      }
      sel.__zsel = true;
      var wrap = document.createElement("span");
      wrap.className = "zsel";
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "zsel__btn";
      btn.setAttribute("aria-haspopup", "listbox");
      btn.setAttribute("aria-expanded", "false");
      var list = document.createElement("span");
      list.className = "zsel__opts"; list.id = "zOpts" + kind;
      list.setAttribute("role", "listbox");
      list.hidden = true;
      if (sel.parentNode) sel.parentNode.insertBefore(wrap, sel);
      wrap.appendChild(btn);
      wrap.appendChild(list);
      wrap.appendChild(sel);
      sel.classList.add("zsel__native");
       function paint() {
        var v = sel.value, html = "";
        for (var i = 0; i < sel.options.length; i++) {
          var o = sel.options[i];
          var ready = availFor(kind, o.value);
          html += '<button type="button" class="zsel__opt' + (o.value === v ? " is-on" : "") + (ready ? "" : " is-soon") + '" data-v="' + o.value + '" role="option" aria-selected="' + (o.value === v ? "true" : "false") + '">'
            + '<span class="zsel__optname">Занятие ' + o.textContent + "</span>"
            + '<span class="zsel__optstate">' + (ready ? "готово" : "скоро") + "</span>"
            + "</button>";
        }
        list.innerHTML = html;
        btn.textContent = "";
        var b = document.createElement("b");
        b.textContent = v;
        var c = document.createElement("i");
        c.className = "zsel__caret";
        btn.appendChild(b);
        btn.appendChild(c);
      }
      function close() {
        list.hidden = true;
        wrap.classList.remove("is-open");
        btn.setAttribute("aria-expanded", "false");
        try { sessionStorage.removeItem("florko_zselopen_" + kind); } catch (e) {}
      }
      var titleEl = (sel.closest && sel.closest(".l8__title")) || btn;
      if (titleEl.classList) titleEl.classList.add("zsel__trigger");
      function place() {}
      function toggle() {
        if (list.hidden) {
          paint();
          list.hidden = false;
          place();
          wrap.classList.add("is-open");
          btn.setAttribute("aria-expanded", "true");
          try { sessionStorage.setItem("florko_zselopen_" + kind, "1"); } catch (e) {}
        } else close();
      }
      btn.addEventListener("click", function (e) {
        e.stopPropagation();
        toggle();
      });
      titleEl.addEventListener("click", function (e) {
        if (list.contains(e.target)) return;
        if (e.target.closest && e.target.closest(".zsel__btn")) return;
        toggle();
      });
      window.addEventListener("resize", function () { if (!list.hidden) place(); });
      window.addEventListener("scroll", function () { if (!list.hidden) place(); }, { passive: true });
      list.addEventListener("click", function (e) {
        var o = e.target && e.target.closest ? e.target.closest(".zsel__opt") : null;
        if (!o) return;
        var v = o.getAttribute("data-v");
        close();
        if (sel.value === v) { paint(); return; }
        sel.value = v;
        if (sel.dispatchEvent) sel.dispatchEvent(new Event("change", { bubbles: true }));
      });
      function outside(e) {
        if (!list.hidden && !titleEl.contains(e.target)) close();
      }
      document.addEventListener("pointerdown", outside, true);
      document.addEventListener("click", outside, true);
      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && !list.hidden) close();
      });
      if (VALDESC && VALDESC.get && VALDESC.set) {
        Object.defineProperty(sel, "value", {
          get: function () { return VALDESC.get.call(this); },
          set: function (x) { VALDESC.set.call(this, x); paint(); }
        });
      }
       paint();
    }
    (function () {
    var rail = document.querySelector("#hwPanel6 .z-rail");
    var p6 = document.getElementById("hwPanel6");
    if (!rail || !p6) return;
    function railSync() {
      if (p6.hidden) { rail.style.visibility = "hidden"; return; }
      var pr = p6.getBoundingClientRect();
      if (pr.width === 0) { rail.style.visibility = "hidden"; return; }
      rail.style.visibility = "";
      rail.style.position = "fixed";
      rail.style.zIndex = "6";
      rail.style.left = Math.round(pr.right - 196) + "px";
      var topPos = Math.max(Math.round(pr.top), 96);
      if (topPos > innerHeight - 500) topPos = Math.max(96, innerHeight - 500);
      rail.style.top = topPos + "px";
    }
    window.addEventListener("scroll", railSync, { passive: true });
    window.addEventListener("resize", railSync);
    if (window.MutationObserver) { new MutationObserver(railSync).observe(p6, { attributes: true, attributeFilter: ["hidden"], subtree: true }); }
    railSync();
  })();
  (function () {
    var rail = document.querySelector("#hwPanel4 .z-rail");
    var p4 = document.getElementById("hwPanel4");
    if (!rail || !p4) return;
    function railSync4() {
      if (p4.hidden) { rail.style.visibility = "hidden"; return; }
      var pr = p4.getBoundingClientRect();
      if (pr.width === 0) { rail.style.visibility = "hidden"; return; }
      rail.style.visibility = "";
      rail.style.position = "fixed";
      rail.style.zIndex = "6";
      rail.style.left = Math.round(pr.right - 196) + "px";
      var topPos = Math.max(Math.round(pr.top), 96);
      if (topPos > innerHeight - 500) topPos = Math.max(96, innerHeight - 500);
      rail.style.top = topPos + "px";
    }
    window.addEventListener("scroll", railSync4, { passive: true });
    window.addEventListener("resize", railSync4);
    if (window.MutationObserver) { new MutationObserver(railSync4).observe(p4, { attributes: true, attributeFilter: ["hidden"], subtree: true }); }
    railSync4();
  })();
  enhance(document.getElementById("zLessonC"), "C");
    enhance(document.getElementById("zLessonR"), "R");
    enhance(document.getElementById("zLessonZ"), "Z");
    function zsync(k) {
      var blk = document.getElementById("zBlock" + k);
      var lst = document.getElementById("zOpts" + k);
      var pnl = document.getElementById("hwPanel6");
      if (blk && lst) { if (blk.hidden || (pnl && pnl.hidden)) lst.hidden = true; }
    }
    ["C", "R", "Z"].forEach(function (k) {
      var blk = document.getElementById("zBlock" + k);
      if (blk && window.MutationObserver) { new MutationObserver(function () { zsync(k); }).observe(blk, { attributes: true, attributeFilter: ["hidden"] }); }
      zsync(k);
    });
    var p6el = document.getElementById("hwPanel6");
    if (p6el && window.MutationObserver) { new MutationObserver(function () { zsync("C"); zsync("R"); }).observe(p6el, { attributes: true, attributeFilter: ["hidden"] }); }
    zsync("C"); zsync("R");
  })();
  if (lesson9CCtl && lesson9CCtl.show) {
    try {
      var savedL = sessionStorage.getItem("florko_zlesson_c") || "";
      if (!savedL) savedL = "1";
      if (window.ZVUKI_C[savedL]) lesson9CCtl.show(savedL);
    } catch (e) {}
  }
  (function () {
    var grid = document.getElementById("agVideo");
    if (!grid || grid.__agvPoster) return;
    grid.__agvPoster = true;
    Array.prototype.forEach.call(grid.querySelectorAll("figure"), function (fig) {
      var v = fig.querySelector("video");
      if (!v) return;
      var cap = fig.querySelector("figcaption");
      var title = cap ? cap.textContent : "";
      var frame = document.createElement("span");
      frame.className = "agv-frame";
      if (v.parentNode) v.parentNode.insertBefore(frame, v);
      frame.appendChild(v);
      v.preload = "none";
      function showPoster() {
        if (frame.querySelector(".agv-poster")) return;
        var ps = document.createElement("button");
        ps.type = "button";
        ps.className = "agv-poster";
        ps.setAttribute("aria-label", "Смотреть видео: " + title);
        ps.innerHTML = '<span class="agv-poster__name">' + title + '</span>' +
          '<span class="agv-poster__play"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.5 18.5 12 8 18.5z"/></svg></span>' +
          '<span class="agv-poster__tag">Видео с Настей</span>';
        ps.addEventListener("click", function () {
          ps.remove();
          try { v.play(); } catch (e) {}
        });
        frame.appendChild(ps);
      }
      v.__agPoster = showPoster;
      v.addEventListener("ended", showPoster);
      showPoster();
    });
  })();
  document.addEventListener("play", function (e) {
    var t = e.target;
    if (!t || t.tagName !== "VIDEO") return;
    Array.prototype.forEach.call(document.querySelectorAll("video"), function (o) {
      if (o === t) return;
      if (!o.paused) o.pause();
      if (o.__agPoster) o.__agPoster();
    });
  }, true);
  /* ---------------- «Поймай звук»: цепочка текстом + большие круглые кнопки-ответы со звуком ---------------- */
  (function phonBtns() {
    var zone = document.getElementById("phonZone");
    if (!zone) return;
    var MASC = {
      nasos: "assets/homework/mascots/nasos.png?v=1",
      komar: "assets/homework/mascots/komar.png?v=1"
    };
    var ac = null;
    function ctx() {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      return ac;
    }
    function ding() {
      try {
        var a = ctx();
        var o = a.createOscillator(), g = a.createGain(), t = a.currentTime;
        o.type = "triangle";
        o.frequency.setValueAtTime(1250, t);
        o.frequency.exponentialRampToValueAtTime(1650, t + 0.1);
        g.gain.setValueAtTime(0.35, t);
        g.gain.exponentialRampToValueAtTime(0.01, t + 0.5);
        o.connect(g); g.connect(a.destination);
        o.start(t); o.stop(t + 0.52);
      } catch (e) {}
    }
    function pump() { /* короткий «пф-ф» — толчок воздуха, как у насоса */
      try {
        var a = ctx(), t = a.currentTime, dur = 0.4;
        var buf = a.createBuffer(1, a.sampleRate * dur, a.sampleRate);
        var d = buf.getChannelData(0);
        for (var i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
        var src = a.createBufferSource(); src.buffer = buf;
        var f = a.createBiquadFilter(); f.type = "bandpass";
        f.frequency.setValueAtTime(1800, t);
        f.frequency.exponentialRampToValueAtTime(500, t + dur);
        f.Q.value = 0.8;
        var g = a.createGain();
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(0.4, t + 0.03);
        g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
        src.connect(f); f.connect(g); g.connect(a.destination);
        src.start(t); src.stop(t + dur);
      } catch (e) {}
    }
    function answerRow(p) {
      var mascots = [];
      var z = false, s = false;
      Array.prototype.forEach.call(p.querySelectorAll("b.pg-hit"), function (b) {
        if (!/^\[[А-ЯЁ]\]$/.test(b.textContent.trim())) return;
        if (b.classList.contains("pg-hit--z")) z = true; else s = true;
      });
      if (!s && !z) return null;
      var row = document.createElement("div");
      row.className = "pg-answer";
      function addBtn(cls, snd, inner) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "pg-ans " + cls;
        b.innerHTML = inner;
        b.addEventListener("click", function () { (snd === "nasos" ? pump : ding)(); });
        row.appendChild(b);
      }
      if (s) addBtn("pg-ans--icon", "nasos", '<img src="' + MASC.nasos + '" alt="">');
      if (z) addBtn("pg-ans--icon", "komar", '<img src="' + MASC.komar + '" alt="">');
      addBtn("pg-ans--yel", "yel", "<b>Другой звук!</b>");
      return row;
    }
    function decorateChain(p) {
      if (p.__pgDone) return;
      p.__pgDone = true;
      var kids = Array.prototype.slice.call(p.childNodes);
      var frag = document.createDocumentFragment();
      kids.forEach(function (node) {
        if (node.nodeType === 3) {
          node.nodeValue.split("\u2013").forEach(function (bit, i) {
            var t = bit.trim();
            if (!t) return;
            if (i > 0) frag.appendChild(document.createTextNode(" \u2013 "));
            var s = document.createElement("span");
            s.className = "pg-ltr";
            s.textContent = t;
            frag.appendChild(s);
          });
        } else if (node.nodeType === 1) {
          frag.appendChild(document.createTextNode(" \u2013 "));
          var b = node;
          if (b.classList.contains("pg-hit")) {
            b.classList.add("pg-hlt");
            if (b.classList.contains("pg-hit--z")) b.classList.add("pg-hlt--z");
          } else {
            var s2 = document.createElement("span");
            s2.className = "pg-ltr";
            s2.appendChild(b);
            b = s2;
          }
          frag.appendChild(b);
        }
      });
      p.innerHTML = "";
      p.appendChild(frag);
      var ans = answerRow(p);
      if (ans) p.insertAdjacentElement("afterend", ans);
    }
    Array.prototype.forEach.call(zone.querySelectorAll(".pg-chain"), decorateChain);
  })();
  return API;
})();
