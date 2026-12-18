/* Сохранение позиции прокрутки между обновлениями страницы.
   Работает в homework.html и admin.html: при F5 возвращаем туда же,
   где стояли, даже если контент дорисовывается картами/картинками. */
(function () {
  try {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  } catch (e) {}

  var KEY = "florko_scroll_" + (location.pathname.split("/").pop() || "page");

  function save() {
    try { sessionStorage.setItem(KEY, String(window.scrollY || window.pageYOffset || 0)); } catch (e) {}
  }

  var ticking = false;
  window.addEventListener("scroll", function () {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () { ticking = false; save(); });
  }, { passive: true });
  window.addEventListener("pagehide", save);

  var y = 0;
  try { y = parseInt(sessionStorage.getItem(KEY) || "0", 10) || 0; } catch (e) {}
  if (y > 0) {
    var de = document.documentElement;
    var prevBehavior = de.style.scrollBehavior;
    de.style.scrollBehavior = "auto";
    setTimeout(function () { de.style.scrollBehavior = prevBehavior || ""; }, 3500);
    var canceled = false;
    ["wheel", "touchstart", "keydown", "pointerdown"].forEach(function (ev) {
      window.addEventListener(ev, function () { canceled = true; }, { once: true, passive: true });
    });
    var deadline = Date.now() + 1500;
    (function stick() {
      if (canceled) return;
      window.scrollTo(0, y);
      if (Date.now() < deadline) requestAnimationFrame(stick);
      else save();
    })();
    window.addEventListener("load", function () {
      if (!canceled && Date.now() < deadline + 1500) window.scrollTo(0, y);
    });
  }
})();
