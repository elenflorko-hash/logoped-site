(function () {
  "use strict";
  var panel = document.getElementById("hwPanel3");
  if (!panel) return;

  var attnZone = document.getElementById("attnZone");
  var phonZone = document.getElementById("phonZone");
  if (!attnZone || !phonZone) return;

  var subtabs = panel.querySelectorAll(".hw-subtab");
  var timerBox = document.getElementById("attnTimer");
  var timeEl = document.getElementById("attnTime");
  var stage = document.getElementById("attnStage");
  var startBtn = document.getElementById("attnStart");
  var playBox = document.getElementById("attnPlay");
  var revealBox = document.getElementById("attnReveal");
  var endBox = document.getElementById("attnEnd");
  var replayBtn = document.getElementById("attnReplay");
  var nextBtn = document.getElementById("attnNext");
  var againBtn = document.getElementById("attnAgain");
  var emojiEl = document.getElementById("attnEmoji");
  var imgEl = document.getElementById("attnImg");
  var IMG = window.ATTN_IMG || {};
  var titleEl = document.getElementById("attnTitle");
  var countEl = document.getElementById("attnCount");
  var stopBtn = document.getElementById("attnStop");
  var hud = document.getElementById("attnHud");
  var heardEl = document.getElementById("attnHeard");
  var dial = document.getElementById("attnDial");
  var timeBar = document.getElementById("attnTimeBar");
  var minsWrap = document.getElementById("attnMins");

  var MIN_KEY = "florko_attn_minutes_v1";
  var DURATION = 180;
  var audio = new Audio();
  audio.preload = "auto";
  audio.addEventListener("ended", function () { playBox.classList.add("is-paused"); });

  var order = [], idx = 0, count = 0, left = DURATION;
  var timerId = null, running = false, revealed = false, revealTimer = null;

  function shuffle(a) {
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function fmt(s) {
    var m = Math.floor(s / 60), r = s % 60;
    return m + ":" + (r < 10 ? "0" : "") + r;
  }

  function visible() {
    return !panel.hidden && !attnZone.hidden;
  }

  function playCurrent() {
    if (!order.length) return;
    if (idx >= order.length) idx = 0;
    audio.src = "assets/sounds/attn/" + order[idx].f;
    if (imgEl) {
      imgEl.hidden = true;
      imgEl.removeAttribute("src");
    }
    playBox.classList.remove("is-paused");
    safePlay();
  }

  function safePlay() {
    var p = audio.play();
    if (p && p.catch) p.catch(function () {});
  }

  function lowLimit() { return Math.min(60, Math.round(DURATION * 0.25)); }

  function setMinutes(m) {
    m = Math.min(Math.max(1, m | 0), 5);
    DURATION = m * 60;
    if (!running) { left = DURATION; }
    if (minsWrap) {
      Array.prototype.forEach.call(minsWrap.querySelectorAll(".attn-min"), function (b) {
        b.classList.toggle("is-active", (b.getAttribute("data-min") | 0) === m);
      });
    }
    try { localStorage.setItem(MIN_KEY, String(m)); } catch (e) {}
    renderTime();
  }

  function renderTime() {
    timeEl.textContent = fmt(Math.max(0, left));
    timerBox.classList.toggle("is-low", left <= lowLimit());
    var t = DURATION > 0 ? Math.max(0, Math.min(1, left / DURATION)) : 0;
    var ts = t.toFixed(3);
    timerBox.style.setProperty("--t", ts);
    if (timeBar) {
      timeBar.style.setProperty("--t", ts);
      timeBar.classList.toggle("is-low", left <= lowLimit());
    }
  }

  function tick() {
    if (!running) return;
    if (!visible()) {
      if (!audio.paused) audio.pause();
      return;
    }
    left--;
    renderTime();
    if (left <= 0) endGame();
  }

  function resetToPlay() {
    startBtn.hidden = true;
    endBox.hidden = true;
    revealBox.hidden = true;
    playBox.hidden = false;
    if (hud) hud.hidden = false;
    if (minsWrap) minsWrap.hidden = true;
  }

  function startGame() {
    var S = window.ATTN_SOUNDS || [];
    if (!S.length) return;
    order = shuffle(S.slice());
    idx = 0; count = 0; left = DURATION; running = true; revealed = false;
    if (timeBar) timeBar.hidden = false;
    timerBox.classList.add("is-running");
    if (heardEl) heardEl.textContent = "0";
    if (revealTimer) { clearTimeout(revealTimer); revealTimer = null; }
    resetToPlay();
    renderTime();
    playCurrent();
    if (timerId) clearInterval(timerId);
    timerId = setInterval(tick, 1000);
  }

  function burst() {
    var colors = ["#e9b949", "#7fb069", "#e07a5f", "#81a4c2"];
    for (var i = 0; i < 24; i++) {
      var d = document.createElement("span");
      d.className = "attn-conf";
      d.style.left = (50 + (Math.random() * 60 - 30)) + "%";
      d.style.background = colors[i % colors.length];
      d.style.animationDelay = (Math.random() * 0.4) + "s";
      d.style.setProperty("--dx", (Math.random() * 160 - 80) + "px");
      stage.appendChild(d);
      (function (el) { setTimeout(function () { el.remove(); }, 1600); })(d);
    }
  }

  function endGame() {
    running = false;
    if (timerId) { clearInterval(timerId); timerId = null; }
    if (revealTimer) { clearTimeout(revealTimer); revealTimer = null; }
    audio.pause();
    playBox.hidden = true;
    revealBox.hidden = true;
    if (hud) hud.hidden = true;
    if (timeBar) timeBar.hidden = true;
    timerBox.classList.remove("is-running");
    if (minsWrap) minsWrap.hidden = false;
    countEl.textContent = String(count);
    endBox.hidden = false;
    burst();
  }

  function onNext() {
    if (!running || revealed) return;
    revealed = true;
    count++;
    var it = order[idx];
    var img = imgEl && IMG[it.f];
    if (imgEl) imgEl.hidden = !img;
    if (img) {
      imgEl.src = img;
      emojiEl.hidden = true;
      var nx = order[(idx + 1) % order.length];
      if (nx && IMG[nx.f]) (new Image()).src = IMG[nx.f];
    } else {
      emojiEl.textContent = it.e || "";
      emojiEl.hidden = false;
    }
    titleEl.textContent = it.t;
    if (heardEl) heardEl.textContent = String(count);
    audio.pause();
    playBox.hidden = true;
    revealBox.hidden = false;
    revealTimer = setTimeout(function () {
      revealTimer = null;
      revealed = false;
      if (!running) return;
      idx++;
      playCurrent();
      revealBox.hidden = true;
      playBox.hidden = false;
    }, 1500);
  }

  function onReplay() {
    if (!running || revealed) return;
    if (audio.src) {
      playBox.classList.remove("is-paused");
      audio.currentTime = 0;
      safePlay();
    }
  }

  function onStop() {
    if (!audio.paused) audio.pause();
    playBox.classList.add("is-paused");
  }

  subtabs.forEach(function (btn) {
    btn.addEventListener("click", function () {
      if (btn.classList.contains("is-locked")) return;
      var zone = btn.getAttribute("data-zone");
      subtabs.forEach(function (b) {
        var on = b === btn;
        b.classList.toggle("is-active", on);
        b.setAttribute("aria-selected", on ? "true" : "false");
      });
      attnZone.hidden = zone !== "attn";
      phonZone.hidden = zone !== "phon";
      if (attnZone.hidden) {
        if (running && !audio.paused) audio.pause();
      } else if (running && audio.paused && !revealed) {
        playBox.classList.remove("is-paused");
        safePlay();
      }
    });
  });

  startBtn.addEventListener("click", startGame);
  againBtn.addEventListener("click", startGame);
  replayBtn.addEventListener("click", onReplay);
  nextBtn.addEventListener("click", onNext);
  if (stopBtn) stopBtn.addEventListener("click", onStop);
  if (dial) dial.addEventListener("click", onReplay);

  if (minsWrap) {
    minsWrap.addEventListener("click", function (e) {
      var b = e.target && e.target.closest ? e.target.closest(".attn-min") : null;
      if (!b) return;
      setMinutes(b.getAttribute("data-min") | 0);
    });
  }
  var savedMin = 3;
  try { savedMin = parseInt(localStorage.getItem(MIN_KEY), 10) || 3; } catch (e) {}
  setMinutes(savedMin);

  if (window.ATTN_SOUNDS) {
    var pre = document.createElement("link");
    pre.rel = "preload";
    pre.as = "audio";
    pre.href = "assets/sounds/attn/" + window.ATTN_SOUNDS[0].f;
    document.head.appendChild(pre);
  }
})();
