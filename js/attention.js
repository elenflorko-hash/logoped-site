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
  var titleEl = document.getElementById("attnTitle");
  var countEl = document.getElementById("attnCount");
  var IMG = window.ATTN_IMG || {};

  var DURATION = 300;
  var audio = new Audio();
  audio.preload = "auto";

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
    if (imgEl) imgEl.removeAttribute("src");
    var nxt = IMG[order[(idx + 1) % order.length].f];
    if (nxt) { var pre = new Image(); pre.src = nxt; }
    safePlay();
  }

  function safePlay() {
    var p = audio.play();
    if (p && p.catch) p.catch(function () {});
  }

  function renderTime() {
    timeEl.textContent = fmt(Math.max(0, left));
    if (left <= 60) timerBox.classList.add("is-low");
    else timerBox.classList.remove("is-low");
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
    timerBox.hidden = false;
  }

  function startGame() {
    var S = window.ATTN_SOUNDS || [];
    if (!S.length) return;
    order = shuffle(S.slice());
    idx = 0; count = 0; left = DURATION; running = true; revealed = false;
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
    timerBox.hidden = true;
    countEl.textContent = String(count);
    endBox.hidden = false;
    burst();
  }

  function onNext() {
    if (!running || revealed) return;
    revealed = true;
    count++;
    var it = order[idx];
    var src = IMG[it.f];
    if (imgEl && src) {
      imgEl.src = src;
      imgEl.alt = it.t;
      imgEl.hidden = false;
      emojiEl.hidden = true;
    } else {
      emojiEl.innerHTML = window.ICON ? window.ICON.get("volume", { color: "#5c634d" }) : "";
      emojiEl.hidden = false;
      if (imgEl) imgEl.hidden = true;
    }
    titleEl.textContent = it.t;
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
    if (audio.src) { audio.currentTime = 0; safePlay(); }
  }

  subtabs.forEach(function (btn) {
    btn.addEventListener("click", function () {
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
        safePlay();
      }
    });
  });

  startBtn.addEventListener("click", startGame);
  againBtn.addEventListener("click", startGame);
  replayBtn.addEventListener("click", onReplay);
  nextBtn.addEventListener("click", onNext);

  if (window.ATTN_SOUNDS) {
    var pre = document.createElement("link");
    pre.rel = "preload";
    pre.as = "audio";
    pre.href = "assets/sounds/attn/" + window.ATTN_SOUNDS[0].f;
    document.head.appendChild(pre);
  }
})();
