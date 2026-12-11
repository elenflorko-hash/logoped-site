/* Игра «Задуй гол» с Бубой: шарики-метеориты, мини-пушка, выдох (микрофон или удержание кнопки) */
window.BubaGoal = (function () {
  "use strict";
  var COLORS = [
    { ru: "красный", c: "#ef4444" },
    { ru: "синий", c: "#3b82f6" },
    { ru: "жёлтый", c: "#facc15" },
    { ru: "зелёный", c: "#22c55e" },
    { ru: "оранжевый", c: "#f97316" }
  ];
  var TOTAL = 10;
  var MIC_SVG = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>';
  var STAR_SVG = '<svg viewBox="0 0 24 24" width="22" height="22" fill="#fbbf24"><path d="M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.2 5.9 20.6l1.4-6.8L2.2 9.1l6.9-.8z"/></svg>';
  var DEFS_SVG = '<svg width="0" height="0" style="position:absolute"><defs><linearGradient id="bgMtail" x1="0" x2="1"><stop offset="0" stop-color="rgba(147,197,253,0)"/><stop offset=".55" stop-color="#93c5fd"/><stop offset="1" stop-color="#fb923c"/></linearGradient></defs></svg>';

  function meteorSVG(c, w) {
    w = w || 46;
    return '<svg viewBox="0 0 64 40" width="' + w + '" height="' + Math.round(w * 0.62) + '">' +
      '<path d="M4 20 Q24 8 42 15 L42 25 Q24 32 4 20 Z" fill="url(#bgMtail)"/>' +
      '<circle cx="47" cy="20" r="13" fill="' + c + '"/>' +
      '<circle cx="42" cy="15" r="3.4" fill="rgba(255,255,255,.5)"/></svg>';
  }

  var CANNON_SVG = '<svg class="bg-cannon__svg" viewBox="0 0 130 140" aria-label="Мини-пушка">' +
    '<defs>' +
    '<linearGradient id="bgBarrel" x1="0" x2="1"><stop offset="0" stop-color="#1e293b"/><stop offset=".42" stop-color="#64748b"/><stop offset=".58" stop-color="#cbd5e1"/><stop offset=".8" stop-color="#475569"/><stop offset="1" stop-color="#1e293b"/></linearGradient>' +
    '<linearGradient id="bgGold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fcd34d"/><stop offset="1" stop-color="#b45309"/></linearGradient>' +
    '<radialGradient id="bgWood" cx=".38" cy=".34"><stop offset="0" stop-color="#a9744a"/><stop offset=".62" stop-color="#6b4423"/><stop offset="1" stop-color="#4a2c12"/></radialGradient>' +
    '</defs>' +
    '<g class="bg-cannon__fire"><ellipse cx="65" cy="102" rx="21" ry="15" fill="#fbbf24"/><ellipse cx="65" cy="104" rx="12" ry="9" fill="#fb923c"/><ellipse cx="65" cy="106" rx="6" ry="5" fill="#fff7c8"/></g>' +
    '<circle class="bg-cannon__flash" cx="65" cy="12" r="16" fill="#ffe27a"/>' +
    '<rect x="50" y="12" width="30" height="84" rx="15" fill="url(#bgBarrel)"/>' +
    '<ellipse cx="65" cy="14" rx="11" ry="5" fill="#0f172a"/>' +
    '<rect x="45" y="54" width="40" height="11" rx="5" fill="url(#bgGold)"/>' +
    '<rect x="45" y="85" width="40" height="9" rx="4" fill="url(#bgGold)"/>' +
    '<rect x="36" y="98" width="58" height="15" rx="7" fill="#475569"/>' +
    '<circle cx="44" cy="123" r="15" fill="url(#bgWood)" stroke="#3f2a10" stroke-width="3"/>' +
    '<line x1="36" y1="115" x2="52" y2="131" stroke="#4a2c12" stroke-width="3"/>' +
    '<line x1="52" y1="115" x2="36" y2="131" stroke="#4a2c12" stroke-width="3"/>' +
    '<circle cx="44" cy="123" r="5" fill="#d9b98a"/>' +
    '<circle cx="86" cy="123" r="15" fill="url(#bgWood)" stroke="#3f2a10" stroke-width="3"/>' +
    '<line x1="78" y1="115" x2="94" y2="131" stroke="#4a2c12" stroke-width="3"/>' +
    '<line x1="94" y1="115" x2="78" y2="131" stroke="#4a2c12" stroke-width="3"/>' +
    '<circle cx="86" cy="123" r="5" fill="#d9b98a"/></svg>';

  function mount(host) {
    if (!host || host.dataset.bgOn) return;
    host.dataset.bgOn = "1";
    var idx = 0, scored = 0, phase = "pick", power = 0, last = 0, holding = false;
    var stream = null, analyser = null, dataArr = null, micOn = false, actx = null;

    function audio() {
      if (!actx) actx = new (window.AudioContext || window.webkitAudioContext)();
      if (actx.state === "suspended") actx.resume();
      return actx;
    }
    function tone(f, t0, dur, type, vol) {
      var ac = audio(), o = ac.createOscillator(), g = ac.createGain();
      o.type = type;
      o.frequency.setValueAtTime(f, ac.currentTime + t0);
      g.gain.setValueAtTime(0.0001, ac.currentTime + t0);
      g.gain.exponentialRampToValueAtTime(vol, ac.currentTime + t0 + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + t0 + dur);
      o.connect(g);
      g.connect(ac.destination);
      o.start(ac.currentTime + t0);
      o.stop(ac.currentTime + t0 + dur + 0.05);
    }
    function sndLoad() { tone(300, 0, 0.12, "triangle", 0.25); tone(220, 0.08, 0.15, "triangle", 0.25); }
    function sndBoom() { tone(70, 0, 0.3, "sawtooth", 0.5); tone(140, 0, 0.12, "square", 0.3); }
    function sndGoal() { [523, 659, 784, 1047].forEach(function (f, i) { tone(f, i * 0.09, 0.32, "triangle", 0.28); }); tone(1319, 0.38, 0.4, "triangle", 0.3); }

    host.innerHTML = DEFS_SVG +
      '<div class="bg-wrap"><div class="bg-title">Задуй гол Бубе' +
      '<span class="bg-score" id="bgScore">Забито: 0 из 10!</span></div>' +
      '<div class="bg-hint" id="bgHint"></div>' +
      '<div class="bg-stage" id="bgStage"><div class="bg-sun"></div><div class="bg-glade"></div>' +
      '<div class="bg-shadow"></div>' +
      '<img class="bg-buba" id="bgBuba" src="assets/img/buba.png" alt="Буба с открытым ртом">' +
      '<div class="bg-cannon" id="bgCannon">' + CANNON_SVG +
      '<div class="bg-cannon__hit"></div><span class="bg-cannon__lbl">пушка</span></div>' +
      '<div class="bg-stars" id="bgStars"></div>' +
      '<div class="bg-smoke" id="bgSmokeL"></div><div class="bg-smoke" id="bgSmokeR"></div>' +
      '<div class="bg-shout" id="bgShout">АМ! ГОЛ!</div>' +
      '<div class="bg-pile" id="bgPile"></div></div>' +
      '<div class="bg-controls"><button type="button" class="bg-blow" id="bgBlow"><span class="bg-blow__fill" id="bgFill"></span><span class="bg-blow__txt">Сначала положи метеорит</span></button>' +
      '<label class="bg-mic" id="bgMic">' + MIC_SVG + '<span>Дутьё в микрофон</span>' +
      '<input type="range" id="bgSens" min="0" max="100" value="55" aria-label="Чувствительность микрофона"></label></div>' +
      '<div class="bg-done" id="bgDone" hidden></div></div>';

    var stage = host.querySelector("#bgStage"), pile = host.querySelector("#bgPile"),
      cannon = host.querySelector("#bgCannon"), hit = cannon.querySelector(".bg-cannon__hit"),
      flash = cannon.querySelector(".bg-cannon__flash"),
      buba = host.querySelector("#bgBuba"),
      hint = host.querySelector("#bgHint"), score = host.querySelector("#bgScore"),
      blow = host.querySelector("#bgBlow"), fill = host.querySelector("#bgFill"),
      done = host.querySelector("#bgDone"), stars = host.querySelector("#bgStars"),
      sens = host.querySelector("#bgSens"), mic = host.querySelector("#bgMic"),
      shout = host.querySelector("#bgShout"),
      smokeL = host.querySelector("#bgSmokeL"), smokeR = host.querySelector("#bgSmokeR");
    var balls = [], loaded = null;
    var PILE = [[2,70],[50,92],[102,68],[146,94],[20,28],[66,46],[116,22],[158,42],[42,58],[128,56]];
    for (var i = 0; i < TOTAL; i++) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "bg-ball";
      b.dataset.i = i;
      b.style.left = PILE[i][0] + "px";
      b.style.top = PILE[i][1] + "px";
      b.innerHTML = meteorSVG(COLORS[i % COLORS.length].c);
      pile.appendChild(b);
      balls.push(b);
    }

    function cur() { return balls[idx]; }
    function curColor() { return COLORS[idx % COLORS.length]; }

    function refresh() {
      for (var j = 0; j < balls.length; j++) {
        balls[j].className = "bg-ball" + (j === idx ? " bg-ball--cur" : " bg-ball--dim");
      }
      if (phase === "pick") hint.textContent = "Скажите малышу: «Возьми " + curColor().ru + " метеорит и положи в пушку!»";
      if (phase === "ready") hint.textContent = "Метеорит в пушке, огонь горит! Дуй сильнее — выстрелим Бубе в рот!";
    }

    function setBlow(on) {
      blow.classList.toggle("bg-blow--on", on);
      blow.querySelector(".bg-blow__txt").textContent = on ? "Дуть (удерживай)" : "Сначала положи метеорит";
    }

    function loadBall() {
      if (phase !== "pick") return;
      var from = cur().getBoundingClientRect(), st = stage.getBoundingClientRect(),
        to = hit.getBoundingClientRect();
      var fly = document.createElement("span");
      fly.className = "bg-ball--shot";
      fly.innerHTML = meteorSVG(curColor().c);
      fly.style.left = (from.left - st.left) + "px";
      fly.style.top = (from.top - st.top) + "px";
      stage.appendChild(fly);
      requestAnimationFrame(function () {
        fly.style.transform = "translate(" + (to.left + to.width / 2 - 34 - from.left) + "px," + (to.top + 2 - from.top) + "px)";
      });
      fly.addEventListener("transitionend", function () {
        fly.remove();
        loaded = document.createElement("span");
        loaded.className = "bg-cannon__ball";
        loaded.innerHTML = meteorSVG(curColor().c, 40);
        cannon.appendChild(loaded);
        cannon.classList.add("bg-cannon--fire");
        sndLoad();
        phase = "ready";
        power = 0;
        setBlow(true);
        refresh();
      }, { once: true });
    }

    /* клик и перетаскивание метеорита на пушку */
    pile.addEventListener("pointerdown", function (e) {
      var b = e.target.closest(".bg-ball");
      if (!b || +b.dataset.i !== idx || phase !== "pick") return;
      var moved = false, x0 = e.clientX, y0 = e.clientY,
        ox = b.style.left, oy = b.style.top;
      b.setPointerCapture(e.pointerId);
      function overCannon(ev) {
        var cb = hit.getBoundingClientRect();
        return ev.clientX > cb.left - 25 && ev.clientX < cb.right + 25 && ev.clientY > cb.top - 30 && ev.clientY < cb.bottom + 15;
      }
      function mv(ev) {
        if (!moved && Math.abs(ev.clientX - x0) + Math.abs(ev.clientY - y0) < 10) return;
        moved = true;
        b.classList.add("bg-ball--fly");
        b.style.left = ev.clientX - 30 + "px";
        b.style.top = ev.clientY - 14 + "px";
      }
      function up(ev) {
        b.removeEventListener("pointermove", mv);
        b.removeEventListener("pointerup", up);
        if (moved) {
          b.classList.remove("bg-ball--fly");
          b.style.left = ox; b.style.top = oy;
          if (overCannon(ev)) loadBall();
        } else {
          loadBall();
        }
      }
      b.addEventListener("pointermove", mv);
      b.addEventListener("pointerup", up);
    });

    /* выстрел: пушка дёргается, вспышка, метеорит в рот, у Бубы дым из ушей */
    function fireShot() {
      phase = "scored";
      setBlow(false);
      if (loaded) { loaded.remove(); loaded = null; }
      cannon.classList.remove("bg-cannon--fire");
      cannon.classList.add("bg-cannon--shot");
      flash.style.transition = "none";
      flash.style.opacity = "1";
      requestAnimationFrame(function () {
        flash.style.transition = "opacity .3s";
        flash.style.opacity = "0";
      });
      sndBoom();
      setTimeout(sndGoal, 260);
      var st = stage.getBoundingClientRect(), hb = hit.getBoundingClientRect(), bb = buba.getBoundingClientRect();
      var fly = document.createElement("span");
      fly.className = "bg-ball--shot";
      fly.innerHTML = meteorSVG(curColor().c, 40);
      fly.style.left = (hb.left - st.left + hb.width / 2 - 20) + "px";
      fly.style.top = (hb.top - st.top + 2) + "px";
      stage.appendChild(fly);
      requestAnimationFrame(function () {
        fly.style.transitionDuration = ".4s";
        fly.style.transform = "translate(" + (bb.left + bb.width / 2 - hb.left - hb.width / 2) + "px," + (bb.top + bb.height * 0.5 - hb.top) + "px) scale(.5)";
      });
      burstStars(bb.left + bb.width / 2 - st.left, bb.top + bb.height * 0.5 - st.top);
      puffSmoke(smokeL, bb.left + bb.width * 0.10 - st.left, bb.top + bb.height * 0.26 - st.top);
      puffSmoke(smokeR, bb.left + bb.width * 0.90 - st.left, bb.top + bb.height * 0.26 - st.top);
      shout.classList.remove("bg-shout--on");
      void shout.offsetWidth;
      shout.classList.add("bg-shout--on");
      setTimeout(function () {
        buba.classList.add("bg-buba--cheer");
      }, 380);
      setTimeout(function () {
        fly.remove();
        buba.classList.remove("bg-buba--cheer");
        cannon.classList.remove("bg-cannon--shot");
        scored++;
        idx++;
        score.textContent = "Забито: " + scored + " из 10!";
        power = 0;
        fill.style.width = "0";
        if (idx >= TOTAL) {
          phase = "done";
          hint.textContent = "Ура! Все 10 голов забиты!";
          done.hidden = false;
          done.innerHTML = "Комната! Буба в восторге! <button type='button' class='bg-blow bg-blow--on' id='bgAgain'>Играть ещё</button>";
          done.querySelector("#bgAgain").addEventListener("click", function () {
            idx = 0; scored = 0; phase = "pick"; power = 0;
            score.textContent = "Забито: 0 из 10!";
            done.hidden = true;
            refresh();
          });
        } else {
          phase = "pick";
          refresh();
        }
      }, 950);
    }

    function puffSmoke(el, x, y) {
      el.style.left = x + "px";
      el.style.top = y + "px";
      for (var i = 0; i < 6; i++) {
        (function (k) {
          setTimeout(function () {
            var p = document.createElement("span");
            p.className = "bg-puff";
            p.style.setProperty("--sx", (Math.random() * 30 - 15) + "px");
            p.style.left = (Math.random() * 14 - 7) + "px";
            el.appendChild(p);
            p.addEventListener("animationend", function () { this.remove(); }, { once: true });
          }, k * 180);
        })(i);
      }
    }

    function burstStars(cx, cy) {
      stars.style.left = cx + "px";
      stars.style.top = cy + "px";
      for (var i = 0; i < 12; i++) {
        var s = document.createElement("span");
        s.className = "bg-star";
        s.innerHTML = STAR_SVG;
        var a = Math.random() * Math.PI * 2, d = 40 + Math.random() * 80;
        s.style.setProperty("--dx", Math.cos(a) * d + "px");
        s.style.setProperty("--dy", Math.sin(a) * d - 30 + "px");
        stars.appendChild(s);
        s.addEventListener("animationend", function () { this.remove(); }, { once: true });
      }
    }

    /* общий цикл силы выдоха: удержание кнопки + микрофон */
    function tick(ts) {
      requestAnimationFrame(tick);
      if (phase !== "ready") { last = 0; return; }
      var dt = last ? Math.min(50, ts - last) : 16;
      last = ts;
      if (holding) power += dt * 0.0009;
      if (micOn && analyser) {
        analyser.getByteTimeDomainData(dataArr);
        var sum = 0;
        for (var i = 0; i < dataArr.length; i++) { var v = (dataArr[i] - 128) / 128; sum += v * v; }
        var level = Math.sqrt(sum / dataArr.length);
        var thr = 0.26 - (sens.value / 100) * 0.24;
        if (level > thr) power += (level - thr) * dt * 0.02;
      }
      power = Math.min(1, power);
      fill.style.width = (power * 100) + "%";
      if (power >= 1) fireShot();
    }
    requestAnimationFrame(tick);

    blow.addEventListener("pointerdown", function () {
      if (phase !== "ready") return;
      audio();
      holding = true;
    });
    window.addEventListener("pointerup", function () { holding = false; });

    /* микрофон: клик по переключателю, чувствительность — слайдер */
    mic.addEventListener("click", function (e) {
      if (e.target.tagName === "INPUT") return;
      e.preventDefault();
      if (micOn) {
        micOn = false;
        if (stream) stream.getTracks().forEach(function (t) { t.stop(); });
        stream = null;
        analyser = null;
        mic.style.borderColor = "#dbe7f3";
        return;
      }
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) return;
      navigator.mediaDevices.getUserMedia({ audio: true }).then(function (s) {
        stream = s;
        var ac = audio();
        analyser = ac.createAnalyser();
        analyser.fftSize = 1024;
        dataArr = new Uint8Array(analyser.fftSize);
        ac.createMediaStreamSource(s).connect(analyser);
        micOn = true;
        mic.style.borderColor = "#0ea5e9";
      }).catch(function () {});
    });

    refresh();
  }

  return { mount: mount };
})();
