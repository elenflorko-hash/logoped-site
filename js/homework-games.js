/* Интерактивные тренажёры кабинета: «Звёздная дорожка» (SVG), «Поймай звук», таймеры гимнастики. */
window.HW_GAMES = (function () {
  const clapBtn = document.getElementById("clapBtn");
  const clapCount = document.getElementById("clapCount");
  const tabs = Array.prototype.slice.call(document.querySelectorAll(".hw-sound-tab"));
  const chains = Array.prototype.slice.call(document.querySelectorAll(".hw-chain"));
  const timerBlocks = Array.prototype.slice.call(document.querySelectorAll(".ex-timer"));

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
      sctx = new (window.AudioContext || window.webkitAudioContext)();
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
      windGain.connect(sctx.destination);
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

  function attemptsKey() { return "florko_hw_star_done_" + starCode; }

  function loadAttempts() {
    let v = 0;
    try { v = parseInt(localStorage.getItem(attemptsKey()) || "0", 10); } catch (e) {}
    attempts = isNaN(v) ? 0 : v;
    updateCountUI();
  }

  function autoMarkBlockDone() {
    const btn = document.getElementById("hwDone1");
    if (!btn) return;
    if (attempts >= TARGET && btn.getAttribute("aria-pressed") !== "true") btn.click();
  }

  function updateCountUI() {
    const shown = Math.min(attempts, TARGET);
    if (starCount) starCount.textContent = String(shown);
    if (starCountDone) starCountDone.hidden = shown < TARGET;
    if (starResetBtn) starResetBtn.hidden = shown < TARGET;
    if (starBlowBtn) starBlowBtn.classList.remove("is-pressing");
    autoMarkBlockDone();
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
    starBlowBtn.addEventListener("pointerdown", function (e) {
      e.preventDefault();
      starBlowBtn.setPointerCapture(e.pointerId);
      setHold(true);
    });
    starBlowBtn.addEventListener("pointerup", function () { setHold(false); });
    starBlowBtn.addEventListener("pointercancel", function () { setHold(false); });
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

  /* ---------------- Игра «Поймай звук» ---------------- */
  let clapSoundCode = "";
  let claps = 0;

  function clapsKey() { return "florko_hw_claps_" + clapSoundCode; }

  function loadClaps() {
    let v = 0;
    try { v = parseInt(localStorage.getItem(clapsKey()) || "0", 10); } catch (e) {}
    claps = isNaN(v) ? 0 : v;
    if (clapCount) clapCount.textContent = String(claps);
  }

  if (clapBtn) {
    clapBtn.addEventListener("click", function () {
      claps += 1;
      if (clapCount) clapCount.textContent = String(claps);
      try { localStorage.setItem(clapsKey(), String(claps)); } catch (e) {}
      clapBtn.classList.remove("is-bump");
      void clapBtn.offsetWidth;
      clapBtn.classList.add("is-bump");
    });
  }

  tabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      tabs.forEach(function (t) {
        t.classList.toggle("is-active", t === tab);
        t.setAttribute("aria-selected", t === tab ? "true" : "false");
      });
      const sound = tab.getAttribute("data-sound");
      chains.forEach(function (ch) { ch.hidden = ch.getAttribute("data-sound") !== sound; });
    });
  });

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

  /* ---------------- API для js/homework.js ---------------- */
  return {
    onOpen: function (code) {
      starCode = code || "";
      clapSoundCode = code || "";
      loadAttempts();
      loadClaps();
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
    }
  };
})();
