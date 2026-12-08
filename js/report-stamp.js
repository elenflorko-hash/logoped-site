(function () {
  var KEY = 'florko_stamps_v1';
  var speechMode = localStorage.getItem('florko_no_metrika') === '1' || location.search.includes('preview=1');

  function stamps() { try { return JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) { return {}; } }
  function saveStamps(o) { localStorage.setItem(KEY, JSON.stringify(o)); }
  function today() { var d = new Date(); return ('0' + d.getDate()).slice(-2) + '.' + ('0' + (d.getMonth() + 1)).slice(-2) + '.' + d.getFullYear(); }
  function getStamp(p) { return stamps()[p] || null; }
  function setStamp(p) {
    var o = stamps(); o[p] = today(); saveStamps(o);
    if (window.SITE_ANALYTICS && SITE_ANALYTICS.track) SITE_ANALYTICS.track('stamp_set', { pupil: p, date: today() });
  }
  function clearStamp(p) {
    var o = stamps(); delete o[p]; saveStamps(o);
    if (window.SITE_ANALYTICS && SITE_ANALYTICS.track) SITE_ANALYTICS.track('stamp_cleared', { pupil: p });
  }

  function makeBanner(p) {
    var b = document.createElement('div');
    b.className = 'florko-stamp';
    b.setAttribute('data-florko-stamp', p);
    b.innerHTML = '<span class="florko-stamp__text">ОТПРАВЛЕНО ЛОГОПЕДУ</span><span class="florko-stamp__date">' + getStamp(p) + '</span>';
    if (speechMode) {
      var rm = document.createElement('button');
      rm.type = 'button'; rm.className = 'florko-stamp__btn'; rm.textContent = 'Снять штамп';
      rm.onclick = function () { clearStamp(p); location.reload(); };
      b.appendChild(rm);
    } else {
      var ln = document.createElement('a');
      ln.href = '#'; ln.className = 'florko-stamp__btn florko-stamp__link'; ln.textContent = 'Разблокировать';
      ln.onclick = function (e) {
        e.preventDefault();
        if (prompt('Код разблокировки:') === '2026') { clearStamp(p); location.reload(); }
        else alert('Неверный код');
      };
      b.appendChild(ln);
    }
    return b;
  }

  function diary() {
    return document.querySelector('.hw-diary') || document.querySelector('.semen-diary') || document.querySelector('main') || document.body;
  }

  function hostCard() {
    var btn = document.querySelector('.hw-diary__open:not(.hw-diary__open--report)') || document.querySelector('[data-sopen]');
    var card = btn && btn.closest ? btn.closest('.hw-diary__entry, .hw-diary-card, .diary-card, .hw-diary__card, .semen-drow, .semen-card') : null;
    return card || document.querySelector('.hw-diary-card') || document.querySelector('.diary-card') || diary();
  }

  function render(p) {
    if (!getStamp(p) || document.querySelector('[data-florko-stamp]')) return;
    var host = hostCard();
    host.classList.add('florko-stamp-host');
    host.appendChild(makeBanner(p));
  }

  function lockEntrance() {
    var sel = '[data-sopen], .hw-diary__open:not(.hw-diary__open--report), #enter-homework, .homework-enter';
    Array.prototype.forEach.call(document.querySelectorAll(sel), function (b) {
      if (b.classList.contains('florko-entrance-locked')) return;
      b.classList.add('florko-entrance-locked');
      b.disabled = true;
      b.textContent = 'Задания отправлены';
    });
  }

  function progress(pupil) {
    var best = 0;
    for (var i = 0; i < localStorage.length; i++) {
      var k = localStorage.key(i);
      if (!k || k.indexOf('florko_hw_progress_v2_' + pupil + '_') !== 0) continue;
      try {
        var a = JSON.parse(localStorage.getItem(k));
        if (Array.isArray(a) && a.length) best = Math.max(best, a.filter(Boolean).length / a.length * 100);
      } catch (e) {}
    }
    return best;
  }

  window.FLORKO_STAMP = { key: KEY, isSpeechMode: function () { return speechMode; }, get: getStamp, set: setStamp, clear: clearStamp, render: render, lockEntrance: lockEntrance };

  window.FLORKO_STAMP_ADMIN = function (pupilCode) {
    var o = stamps();
    return { pupil: pupilCode, stamp: o[pupilCode] || null, all: o, remove: function () { clearStamp(pupilCode); } };
  };

  function init() {
    var pupil = '';
    try { pupil = new URLSearchParams(location.search).get('pupil') || ''; } catch (e) {}
    if (!pupil) return;
    function apply() {
      if (getStamp(pupil)) { render(pupil); if (!speechMode) lockEntrance(); }
    }
    apply();
    document.addEventListener('click', function (e) {
      var t = e.target;
      var btn = t && t.closest ? t.closest('[data-sreport], .hw-diary__open--report') : null;
      if (!btn || getStamp(pupil)) return;
      if (!speechMode && progress(pupil) < 100 && !confirm('Выполнено не всё задание. Отправить отчёт сейчас и закрыть доступ к заданиям?')) return;
      setStamp(pupil);
      apply();
    }, true);
    var mo = new MutationObserver(function () { apply(); });
    mo.observe(document.body, { childList: true, subtree: true });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
