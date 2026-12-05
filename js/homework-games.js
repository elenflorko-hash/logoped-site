/* Интерактивные тренажёры кабинета: «Звёздная дорожка» (SVG), «Поймай звук», таймеры гимнастики. */
window.HW_GAMES = (function () {
  const timerBlocks = Array.prototype.slice.call(document.querySelectorAll(".ex-timer"));
  var phzStop = function () {};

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

  /* ---------------- Игра «Поймай звук» (аудио-тренажёр) ---------------- */
  (function () {
    var zone = document.getElementById("phonZone");
    if (!zone) return;
    var card = document.getElementById("phzCard");
    var iconEl = document.getElementById("phzIcon");
    var letterEl = document.getElementById("phzLetter");
    var captionEl = document.getElementById("phzCaption");
    var startBtn = document.getElementById("phzStart");
    var playEl = document.getElementById("phzPlay");
    var endEl = document.getElementById("phzEnd");
    var endScoreEl = document.getElementById("phzEndScore");
    var againBtn = document.getElementById("phzAgain");
    var repeatBtn = document.getElementById("phzRepeat");
    var catchBtn = document.getElementById("phzCatch");
    var catchLetter = document.getElementById("phzCatchLetter");
    var trashBtn = document.getElementById("phzTrash");
    var roundEl = document.getElementById("phzRound");
    var correctEl = document.getElementById("phzCorrect");
    var feedbackEl = document.getElementById("phzFeedback");
    var waveEl = zone.querySelector(".phz-wave");
    var soundTabs = Array.prototype.slice.call(zone.querySelectorAll(".hw-sound-tab"));
    var levelBtns = Array.prototype.slice.call(zone.querySelectorAll(".phz-level"));
    var hintEl = document.getElementById("phzLevelHint");
    var totalEl = document.getElementById("phzTotal");
    var endTotalEl = document.getElementById("phzEndTotal");
    var SOUNDS = {
      s: { ch: "с", name: "С", caption: "Песенка насоса: с-с-с",
        icon: '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="19" y="15" width="10" height="18" rx="3"/><path d="M24 15V7M18 7h12"/><path d="M19 29h10l2 7H17z"/><path d="M29 21c6 1 9 4 9 9v4"/><path d="M38 34v4M35 38h6"/></svg>' },
      z: { ch: "з", name: "З", caption: "Песенка комарика: з-з-з",
        icon: '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="20" cy="28" rx="8" ry="5" transform="rotate(-15 20 28)"/><circle cx="30" cy="22" r="3.5"/><path d="M33 20l9-8"/><path d="M17 23c3-5 9-7 14-6"/><path d="M15 32c-3 3-6 5-9 5M22 33c-1 4-3 6-6 7"/><path d="M41 8a7 7 0 0 1 1 6M44 6a11 11 0 0 1 2 9"/></svg>' },
      sh: { ch: "ш", name: "Ш", caption: "Песенка змейки: ш-ш-ш",
        icon: '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M8 39c10 0 10-11 20-11 4 0 6-2 8-6"/><circle cx="39" cy="17" r="4"/><circle cx="40.5" cy="16" r="0.9" fill="currentColor" stroke="none"/><path d="M43 17l4-1.5M43 17l4 1.5"/></svg>' }
    };
    var AUDIO_BASE = "assets/homework/audio_phonetics/";
    var CONS = [
      { key: "s", text: "с", fam: "s", grp: "sim" },
      { key: "z", text: "з", fam: "z", grp: "sim" },
      { key: "sh", text: "ш", fam: "sh", grp: "sim" },
      { key: "sch", text: "щ", fam: "x", grp: "sim" },
      { key: "zh", text: "ж", fam: "x", grp: "sim" },
      { key: "ts", text: "ц", fam: "x", grp: "sim" },
      { key: "ch", text: "ч", fam: "x", grp: "sim" },
      { key: "k", text: "к", fam: "x", grp: "far" },
      { key: "p", text: "п", fam: "x", grp: "far" },
      { key: "t", text: "т", fam: "x", grp: "far" },
      { key: "b", text: "б", fam: "x", grp: "far" },
      { key: "d", text: "д", fam: "x", grp: "far" },
      { key: "m", text: "м", fam: "x", grp: "far" },
      { key: "n", text: "н", fam: "x", grp: "far" },
      { key: "v", text: "в", fam: "x", grp: "far" },
      { key: "r", text: "р", fam: "x", grp: "far" },
      { key: "l", text: "л", fam: "x", grp: "far" }
    ];
    var SYLS = [
      { key: "sa", text: "са", fam: "s" }, { key: "so", text: "со", fam: "s" },
      { key: "su", text: "су", fam: "s" }, { key: "sy", text: "сы", fam: "s" },
      { key: "as", text: "ас", fam: "s" }, { key: "os", text: "ос", fam: "s" },
      { key: "sha", text: "ша", fam: "sh" }, { key: "sho", text: "шо", fam: "sh" },
      { key: "shu", text: "шу", fam: "sh" }, { key: "shy", text: "шы", fam: "sh" },
      { key: "ash", text: "аш", fam: "sh" }, { key: "osh", text: "ош", fam: "sh" },
      { key: "shi", text: "ши", fam: "sh" },
      { key: "za", text: "за", fam: "z" }, { key: "zo", text: "зо", fam: "z" },
      { key: "zu", text: "зу", fam: "z" }, { key: "zy", text: "зы", fam: "z" },
      { key: "az", text: "аз", fam: "z" }, { key: "oz", text: "оз", fam: "z" },
      { key: "cu", text: "цу", fam: "x" }, { key: "shchi", text: "щи", fam: "x" },
      { key: "zha", text: "жа", fam: "x" }
    ];
    var WRDS = [
      { key: "miska", text: "миска", fam: "s" }, { key: "krisa", text: "крыса", fam: "s" },
      { key: "kaska", text: "каска", fam: "s" }, { key: "maska", text: "маска", fam: "s" },
      { key: "usy", text: "усы", fam: "s" }, { key: "basnya", text: "басня", fam: "s" },
      { key: "kosa", text: "коса", fam: "s" }, { key: "rosa", text: "роса", fam: "s" },
      { key: "sup", text: "суп", fam: "s" }, { key: "saika", text: "сайка", fam: "s" },
      { key: "mishka", text: "мишка", fam: "sh" }, { key: "krysha", text: "крыша", fam: "sh" },
      { key: "kashka", text: "кашка", fam: "sh" }, { key: "mashka", text: "Машка", fam: "sh" },
      { key: "ushi", text: "уши", fam: "sh" }, { key: "bashnya", text: "башня", fam: "sh" },
      { key: "koza", text: "коза", fam: "z" }, { key: "roza", text: "роза", fam: "z" },
      { key: "zub", text: "зуб", fam: "z" }, { key: "zaika", text: "зайка", fam: "z" }
    ];
    var LEVELS = [
      { name: "Все звуки", total: 10, kind: "far" },
      { name: "Похожие звуки", total: 10, kind: "sim" },
      { name: "В слогах", total: 10, kind: "syl" },
      { name: "Слова-близнецы", total: 10, kind: "wrd" }
    ];
    var level = 1;
    var target = "s";
    var round = 0;
    var correct = 0;
    var current = null;
    var locked = false;
    var playing = false;
    var prevKey = "";
    var curAudio = null;
    var audioCache = {};
    function synth() { return window.speechSynthesis || null; }
    function levelDef() { return LEVELS[level - 1]; }
    function totalRounds() { return levelDef().total; }

    function audioFor(key) {
      var a = audioCache[key];
      if (!a) {
        a = new Audio(AUDIO_BASE + key + ".mp3");
        a.preload = "auto";
        audioCache[key] = a;
      }
      return a;
    }
    function stopAudio() {
      if (curAudio) {
        try { curAudio.pause(); curAudio.currentTime = 0; } catch (e) {}
        curAudio = null;
      }
      var s = synth();
      if (s) s.cancel();
      setSpeaking(false);
    }
    function playItem(item) {
      stopAudio();
      var a = null;
      try { a = audioFor(item.key); } catch (e) { a = null; }
      if (!a) { speak(item.text); return; }
      curAudio = a;
      setSpeaking(true);
      a.onended = function () { if (curAudio === a) { curAudio = null; setSpeaking(false); } };
      a.onerror = function () { if (curAudio === a) { curAudio = null; setSpeaking(false); speak(item.text); } };
      try { a.currentTime = 0; } catch (e) {}
      var p = a.play();
      if (p && p.catch) p.catch(function () { if (curAudio === a) { curAudio = null; setSpeaking(false); speak(item.text); } });
    }
    function itemKind(item) {
      if (CONS.indexOf(item) >= 0) return "c";
      return SYLS.indexOf(item) >= 0 ? "y" : "w";
    }
    function poolFor() {
      var def = levelDef();
      if (def.kind === "far") {
        return CONS.filter(function (i) { return i.grp === "far" || i.fam === target; });
      }
      if (def.kind === "sim") {
        return CONS.filter(function (i) { return i.grp === "sim"; });
      }
      if (def.kind === "syl") return SYLS.slice();
      return WRDS.slice();
    }

    function setSpeaking(on) { if (waveEl) waveEl.classList.toggle("is-speaking", on); }

    function speak(ch) {
      var s = synth();
      if (!s) { setFeedback("Голос недоступен в этом браузере — открой страницу в Chrome или Edge.", true); return; }
      s.cancel();
      setSpeaking(false);
      var u = new SpeechSynthesisUtterance(ch);
      u.lang = "ru-RU";
      u.rate = 1.15;
      var voices = s.getVoices() || [];
      for (var i = 0; i < voices.length; i++) {
        if ((voices[i].lang || "").toLowerCase().indexOf("ru") === 0) { u.voice = voices[i]; break; }
      }
      u.onstart = function () { setSpeaking(true); };
      u.onend = function () { setSpeaking(false); };
      u.onerror = function () { setSpeaking(false); };
      s.speak(u);
    }
    function buzzWrong() {
      if (!sctx) return;
      try {
        var t = sctx.currentTime;
        var o = sctx.createOscillator();
        var g = sctx.createGain();
        o.type = "sine";
        o.frequency.setValueAtTime(392, t);
        o.frequency.exponentialRampToValueAtTime(247, t + 0.35);
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(0.16, t + 0.03);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.45);
        o.connect(g);
        g.connect(sctx.destination);
        o.start(t);
        o.stop(t + 0.5);
      } catch (e) {}
    }

    function setFeedback(text, isErr) {
      if (!feedbackEl) return;
      feedbackEl.textContent = text;
      feedbackEl.classList.toggle("is-ok", !!text && !isErr);
      feedbackEl.classList.toggle("is-err", !!text && isErr);
    }

    function updateHud() {
      if (roundEl) roundEl.textContent = String(Math.min(round, totalRounds()));
      if (correctEl) correctEl.textContent = String(correct);
      if (totalEl) totalEl.textContent = String(totalRounds());
    }

    function levelHint() {
      var info = SOUNDS[target];
      if (level === 1) return "Уровень 1 · «Все звуки»: наш [" + info.name + "] звучит среди далёких звуков — жми «Поймал!»";
      if (level === 2) return "Уровень 2 · «Похожие звуки»: рядом свистящие и шипящие — будь внимателен!";
      if (level === 3) return "Уровень 3 · «В слогах»: лови слоги со звуком [" + info.name + "] среди слогов-ловушек";
      return "Уровень 4 · «Слова-близнецы»: различай на слух слова-двойняшки — будь внимателен!";
    }
    function updateCard() {
      var info = SOUNDS[target];
      if (iconEl) iconEl.innerHTML = info.icon;
      if (letterEl) letterEl.textContent = "[" + info.name + "]";
      if (captionEl) captionEl.textContent = info.caption;
      if (catchLetter) catchLetter.textContent = "[" + info.name + "]";
      if (hintEl) hintEl.textContent = levelHint();
      if (endTotalEl) endTotalEl.textContent = String(totalRounds());
    }
    function resetToStart() {
      playing = false;
      locked = false;
      current = null;
      round = 0;
      correct = 0;
      prevKey = "";
      stopAudio();
      if (playEl) playEl.hidden = true;
      if (endEl) endEl.hidden = true;
      if (startBtn) startBtn.hidden = false;
      setFeedback("", false);
      updateHud();
    }

    function newRound() {
      ensureAudio();
      playing = true;
      round = 0;
      correct = 0;
      prevKey = "";
      setFeedback("", false);
      if (startBtn) startBtn.hidden = true;
      if (endEl) endEl.hidden = true;
      if (playEl) playEl.hidden = false;
      updateHud();
      nextItem();
    }

    function nextItem() {
      if (!playing) return;
      round += 1;
      updateHud();
      var isTarget = Math.random() < 0.45;
      var pool = poolFor();
      var cand = pool.filter(function (i) { return (i.fam === target) === isTarget && i.key !== prevKey; });
      if (!cand.length) cand = pool.filter(function (i) { return (i.fam === target) === isTarget; });
      if (!cand.length) cand = pool;
      var item = cand[Math.floor(Math.random() * cand.length)];
      prevKey = item.key;
      current = { item: item, kind: itemKind(item), isTarget: item.fam === target };
      locked = false;
      setFeedback("", false);
      playItem(item);
    }
    function rightMsg(kind, item, name) {
      if (kind === "c") return "Верно! Это [" + name + "]!";
      if (kind === "y") return "Верно! В слоге «" + item.text + "» слышится [" + name + "]!";
      return "Верно! В слове «" + item.text + "» слышится [" + name + "]!";
    }
    function missedMsg(kind, item, name) {
      if (kind === "c") return "Это был наш звук [" + name + "] — его нужно было ловить!";
      if (kind === "y") return "В слоге «" + item.text + "» прятался наш [" + name + "] — его нужно было ловить!";
      return "В слове «" + item.text + "» прятался наш [" + name + "] — его нужно было ловить!";
    }
    function wrongMsg(kind, item) {
      if (kind === "c") return "Это был звук [" + item.text.toUpperCase() + "] — не наш!";
      if (kind === "y") return "В слоге «" + item.text + "» нашего звука нет — в корзинку!";
      return "В слове «" + item.text + "» нашего звука нет — в корзинку!";
    }
    function answer(wasCatch) {
      if (!playing || locked || !current) return;
      locked = true;
      stopAudio();
      ensureAudio();
      var item = current.item;
      var kind = current.kind;
      var name = SOUNDS[target].name;
      var wasRight = (wasCatch === current.isTarget);
      if (wasRight) {
        correct += 1;
        chime();
        if (card) { card.classList.remove("is-hit"); void card.offsetWidth; card.classList.add("is-hit"); }
        setFeedback(rightMsg(kind, item, name), false);
      } else if (current.isTarget) {
        buzzWrong();
        setFeedback(missedMsg(kind, item, name), true);
      } else {
        buzzWrong();
        setFeedback(wrongMsg(kind, item), true);
      }
      updateHud();
      setTimeout(function () {
        if (!playing) return;
        if (round >= totalRounds()) finishRound(); else nextItem();
      }, 1600);
    }

    function finishRound() {
      playing = false;
      stopAudio();
      if (playEl) playEl.hidden = true;
      if (endScoreEl) endScoreEl.textContent = String(correct);
      if (endTotalEl) endTotalEl.textContent = String(totalRounds());
      if (endEl) endEl.hidden = false;
      if (correct >= Math.round(totalRounds() * 0.7)) chime();
    }
    soundTabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        soundTabs.forEach(function (t) {
          t.classList.toggle("is-active", t === tab);
          t.setAttribute("aria-selected", t === tab ? "true" : "false");
        });
        target = tab.getAttribute("data-sound") || "s";
        updateCard();
        resetToStart();
      });
    });

    levelBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        level = parseInt(btn.getAttribute("data-level"), 10) || 1;
        levelBtns.forEach(function (b) {
          b.classList.toggle("is-active", b === btn);
          b.setAttribute("aria-pressed", b === btn ? "true" : "false");
        });
        updateCard();
        resetToStart();
      });
    });

    if (startBtn) startBtn.addEventListener("click", newRound);
    if (againBtn) againBtn.addEventListener("click", newRound);
    if (repeatBtn) repeatBtn.addEventListener("click", function () {
      ensureAudio();
      if (playing && current) playItem(current.item);
    });
    if (catchBtn) catchBtn.addEventListener("click", function () { answer(true); });
    if (trashBtn) trashBtn.addEventListener("click", function () { answer(false); });

    Array.prototype.slice.call(document.querySelectorAll(".hw-subtab")).forEach(function (btn) {
      btn.addEventListener("click", function () {
        setTimeout(function () { if (zone.hidden) resetToStart(); }, 0);
      });
    });

    phzStop = resetToStart;
    updateCard();
  })();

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
            sp.textContent = "\u2605";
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

    function layout() {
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
      const h = active.offsetHeight;
      const y = h - 14;
      for (let i = 1; i < queue.length; i++) {
        const c = queue[i];
        c.classList.remove("is-hidden", "is-active");
        c.classList.add("is-inactive");
        c.style.transform = "translateY(" + (y + (i - 1) * step) + "px) rotate(var(--rot))";
        c.style.zIndex = String(22 - i);
      }
      sonicEl.classList.remove("is-hidden", "is-active");
      sonicEl.classList.add("is-inactive");
      const sy = y + (queue.length - 1) * step + 12;
      sonicEl.style.transform = "translateY(" + sy + "px) rotate(-3.2deg)";
      sonicEl.style.zIndex = "1";
      pile.style.minHeight = (sy + Math.round(sonicEl.offsetHeight * 0.4)) + "px";
      if (remainEl) { remainEl.hidden = false; remainEl.textContent = "До Соника осталось карточек: " + queue.length; }
      fit();
    }

    let fitting = false;
    function fit() {
      if (fitting || !queue.length) return;
      fitting = true;
      const top = pile.getBoundingClientRect().top;
      const avail = window.innerHeight - top - 14;
      if (pile.offsetHeight > avail) {
        pile.classList.add("is-tight");
        layout();
      }
      fitting = false;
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
          if (done5Btn && done5Btn.getAttribute("aria-pressed") !== "true") done5Btn.click();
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
      modeGameBtn.addEventListener("click", function () { setAgMode(false); });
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
    var games = [];
    var pgLast = 0;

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

    function pgKey(g) { return g.cfg.prefix + g.code; }

    function pgLoad(g) {
      var v = 0;
      try { v = parseInt(localStorage.getItem(pgKey(g)) || "0", 10); } catch (e) {}
      g.done = isNaN(v) ? 0 : v;
      pgUi(g);
    }

    function pgCheckBlock() {
      if (!doneBtn) return;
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
        var gain = sctx.createGain();
        gain.gain.value = 0.0001;
        gain.connect(sctx.destination);
        if (g.cfg.sound === "hiss") {
          var len = Math.floor(sctx.sampleRate * 2);
          var buf = sctx.createBuffer(1, len, sctx.sampleRate);
          var d = buf.getChannelData(0);
          for (var i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
          var src = sctx.createBufferSource();
          src.buffer = buf;
          src.loop = true;
          var hp = sctx.createBiquadFilter();
          hp.type = "highpass";
          hp.frequency.value = 5200;
          hp.Q.value = 0.7;
          src.connect(hp);
          hp.connect(gain);
          src.start();
        } else {
          var osc = sctx.createOscillator();
          osc.type = "sawtooth";
          osc.frequency.value = 470;
          var lfo = sctx.createOscillator();
          lfo.frequency.value = 85;
          var lfoG = sctx.createGain();
          lfoG.gain.value = 26;
          lfo.connect(lfoG);
          lfoG.connect(osc.frequency);
          var lp = sctx.createBiquadFilter();
          lp.type = "lowpass";
          lp.frequency.value = 2600;
          osc.connect(lp);
          lp.connect(gain);
          osc.start();
          lfo.start();
        }
        g.gain = gain;
      } catch (e) {}
    }

    function pgStartSound(g) {
      pgEnsureNodes(g);
      if (!g.gain || !sctx) return;
      if (sctx.state === "suspended") sctx.resume();
      g.gain.gain.setTargetAtTime(g.cfg.sound === "hiss" ? 0.045 : 0.02, sctx.currentTime, 0.05);
    }

    function pgStopSound(g) {
      if (g.gain && sctx) g.gain.gain.setTargetAtTime(0.0001, sctx.currentTime, 0.05);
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
      ensureAudio();
      chime();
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

    function key() { return storagePrefix + code; }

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
  /* ---------------- API для js/homework.js ---------------- */
  return {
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
    }
  };
})();
