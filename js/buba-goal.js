/* Игра «Задуй гол» с Бубой: шарики-метеориты, мини-пушка, выдох (микрофон или удержание кнопки) */
window.BubaGoal = (function () {
  "use strict";
  var COLORS = [
    { ru: "жёлтый", f: "yellow" },
    { ru: "красный", f: "red" },
    { ru: "синий", f: "blue" },
    { ru: "зелёный", f: "green" },
    { ru: "коричневый", f: "brown" },
    { ru: "чёрный", f: "black" },
    { ru: "белый", f: "white" },
    { ru: "розовый", f: "pink" },
    { ru: "голубой", f: "cyan" },
    { ru: "фиолетовый", f: "purple" },
    { ru: "оранжевый", f: "orange" }
  ];
  var TOTAL = 11;
  var MIC_SVG = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>';
  var STAR_SVG = '<svg viewBox="0 0 24 24" width="22" height="22" fill="#fbbf24"><path d="M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.2 5.9 20.6l1.4-6.8L2.2 9.1l6.9-.8z"/></svg>';
  var DEFS_SVG = '<svg width="0" height="0" style="position:absolute"><defs><linearGradient id="bgMtail" x1="0" x2="1"><stop offset="0" stop-color="rgba(147,197,253,0)"/><stop offset=".55" stop-color="#93c5fd"/><stop offset="1" stop-color="#fb923c"/></linearGradient></defs></svg>';

  function meteorIMG(f, w) {
    w = w || 78;
    return '<img src="assets/img/meteors/m-' + f + '.png" width="' + w + '" alt="Метеорит" draggable="false">';
  }

  var CANNON_HTML = '<img class="bg-cannon__svg" src="assets/img/buba/cannon.png" alt="Мини-пушка" draggable="false">' +
    '<span class="bg-cannon__flash"></span>' +
    '<span class="bg-cannon__smoke"></span>' +
    '<div class="bg-cannon__hit"></div><span class="bg-cannon__lbl">пушка</span>';

  function mount(host) {
    if (!host || host.dataset.bgOn) return;
    host.dataset.bgOn = "1";
    var scored = 0, loadedFile = "", phase = "pick", power = 0, last = 0, holding = false;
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
    function sndLoad() { tone(340, 0, 0.1, "triangle", 0.25); tone(240, 0.07, 0.12, "triangle", 0.25); tone(160, 0.15, 0.18, "sine", 0.3); }
    function sndBoom() { tone(70, 0, 0.3, "sawtooth", 0.5); tone(140, 0, 0.12, "square", 0.3); }
    function sndGoal() { [523, 659, 784, 1047].forEach(function (f, i) { tone(f, i * 0.09, 0.32, "triangle", 0.28); }); tone(1319, 0.38, 0.4, "triangle", 0.3); }

    host.innerHTML = DEFS_SVG +
      '<div class="bg-wrap"><div class="bg-title">Задуй гол Бубе' +
      '<span class="bg-score" id="bgScore">Забито: 0 из ' + TOTAL + '!</span></div>' +
      '<div class="bg-hint" id="bgHint"></div>' +
      '<div class="bg-stage" id="bgStage"><div class="bg-sun"></div><div class="bg-glade"></div>' +
      '<div class="bg-shadow"></div>' +
      '<img class="bg-buba" id="bgBuba" src="assets/img/buba/buba-open.png" alt="Буба с открытым ртом">' +
      '<div class="bg-cannon" id="bgCannon">' + CANNON_HTML + "</div>" +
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
      buba = host.querySelector("#bgBuba"),
      hint = host.querySelector("#bgHint"), score = host.querySelector("#bgScore"),
      blow = host.querySelector("#bgBlow"), fill = host.querySelector("#bgFill"),
      done = host.querySelector("#bgDone"), stars = host.querySelector("#bgStars"),
      sens = host.querySelector("#bgSens"), mic = host.querySelector("#bgMic"),
      shout = host.querySelector("#bgShout"),
      smokeL = host.querySelector("#bgSmokeL"), smokeR = host.querySelector("#bgSmokeR");
    var balls = [], loaded = null;
    var PILE = [[0,40],[86,40],[172,40],[258,40],[344,40],[43,-8],[129,-8],[215,-8],[301,-8],[100,-54],[215,-54]];
    var ROT = [-14,9,-6,13,-10,7,-15,11,-8,16,-5];
    for (var i = 0; i < TOTAL; i++) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "bg-ball";
      b.dataset.i = i;
      b.style.left = PILE[i][0] + "px";
      b.style.top = PILE[i][1] + "px";
      b.style.setProperty("--rot", ROT[i] + "deg");
      b.innerHTML = meteorIMG(COLORS[i].f, 78);
      pile.appendChild(b);
      balls.push(b);
    }

    function refresh() {
      if (phase === "pick") hint.textContent = "Выбери любой метеорит и положи в пушку!";
      if (phase === "ready") hint.textContent = "Метеорит в пушке, огонь горит! Дуй сильнее — выстрелим Бубе в рот!";
    }

    function setBlow(on) {
      blow.classList.toggle("bg-blow--on", on);
      blow.querySelector(".bg-blow__txt").textContent = on ? "Дуть (удерживай)" : "Сначала положи метеорит";
    }

    function loadBall(b) {
      if (phase !== "pick") return;
      phase = "fly";
      b.classList.add("bg-ball--used");
      var f = COLORS[+b.dataset.i].f;
      loadedFile = f;
      var from = b.getBoundingClientRect(), st = stage.getBoundingClientRect(),
        to = hit.getBoundingClientRect();
      var fly = document.createElement("span");
      fly.className = "bg-ball--shot";
      fly.innerHTML = meteorIMG(f, 78);
      fly.style.left = (from.left - st.left) + "px";
      fly.style.top = (from.top - st.top) + "px";
      stage.appendChild(fly);
      requestAnimationFrame(function () {
        fly.style.transform = "translate(" + (to.left + to.width / 2 - 39 - from.left) + "px," + (to.top + to.height / 2 - 39 - from.top) + "px)";
      });
      fly.addEventListener("transitionend", function () {
        fly.remove();
        loaded = document.createElement("span");
        loaded.className = "bg-cannon__ball";
        loaded.innerHTML = meteorIMG(f, 78);
        cannon.appendChild(loaded);
        cannon.classList.add("bg-cannon--fire");
        sndLoad();
        phase = "ready";
        power = 0;
        setBlow(true);
        refresh();
      }, { once: true });
    }

    /* клик и перетаскивание любого метеорита на пушку */
    pile.addEventListener("pointerdown", function (e) {
      var b = e.target.closest(".bg-ball");
      if (!b || phase !== "pick" || b.classList.contains("bg-ball--used")) return;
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
        b.style.left = ev.clientX - 39 + "px";
        b.style.top = ev.clientY - 39 + "px";
      }
      function up(ev) {
        b.removeEventListener("pointermove", mv);
        b.removeEventListener("pointerup", up);
        if (moved) {
          b.classList.remove("bg-ball--fly");
          b.style.left = ox; b.style.top = oy;
          if (overCannon(ev)) loadBall(b);
        } else {
          loadBall(b);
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
      cannon.classList.remove("bg-cannon--shot");
      void cannon.offsetWidth;
      cannon.classList.add("bg-cannon--shot");
      sndBoom();
      setTimeout(sndGoal, 260);
      var st = stage.getBoundingClientRect(), hb = hit.getBoundingClientRect(), bb = buba.getBoundingClientRect();
      var fly = document.createElement("span");
      fly.className = "bg-ball--shot";
      fly.innerHTML = meteorIMG(loadedFile, 78);
      fly.style.left = (hb.left - st.left + hb.width / 2 - 39) + "px";
      fly.style.top = (hb.top - st.top + hb.height / 2 - 48) + "px";
      stage.appendChild(fly);
      requestAnimationFrame(function () {
        fly.style.transitionDuration = ".4s";
        fly.style.transform = "translate(" + (bb.left + bb.width * 0.42 - hb.left - hb.width / 2) + "px," + (bb.top + bb.height * 0.42 - hb.top + 14) + "px)";
      });
      fly.addEventListener("transitionend", function () {
        fly.remove();
        buba.src = "assets/img/buba/buba-closed.png";
      }, { once: true });
      burstStars(bb.left + bb.width * 0.45 - st.left, bb.top + bb.height * 0.45 - st.top);
      puffSmoke(smokeL, bb.left + bb.width * 0.10 - st.left, bb.top + bb.height * 0.26 - st.top);
      puffSmoke(smokeR, bb.left + bb.width * 0.90 - st.left, bb.top + bb.height * 0.26 - st.top);
      shout.classList.remove("bg-shout--on");
      void shout.offsetWidth;
      shout.classList.add("bg-shout--on");
      setTimeout(function () {
        buba.classList.add("bg-buba--cheer");
      }, 380);
      setTimeout(function () {
        buba.src = "assets/img/buba/buba-open.png";
        buba.classList.remove("bg-buba--cheer");
        cannon.classList.remove("bg-cannon--shot");
        scored++;
        score.textContent = "Забито: " + scored + " из " + TOTAL + "!";
        power = 0;
        fill.style.width = "0";
        if (scored >= TOTAL) {
          phase = "done";
          hint.textContent = "Ура! Все " + TOTAL + " голов забиты!";
          done.hidden = false;
          done.innerHTML = "Комната! Буба в восторге! <button type='button' class='bg-blow bg-blow--on' id='bgAgain'>Играть ещё</button>";
          done.querySelector("#bgAgain").addEventListener("click", function () {
            scored = 0; loadedFile = ""; phase = "pick"; power = 0;
            for (var rb = 0; rb < balls.length; rb++) balls[rb].classList.remove("bg-ball--used");
            score.textContent = "Забито: 0 из " + TOTAL + "!";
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
