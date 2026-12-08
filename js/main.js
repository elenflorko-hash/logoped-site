const burger = document.getElementById("burger");
const nav = document.getElementById("nav");
const header = document.getElementById("header");

burger.addEventListener("click", () => {
  const open = nav.classList.toggle("is-open");
  burger.classList.toggle("is-open", open);
  burger.setAttribute("aria-expanded", String(open));
});

nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("is-open");
    burger.classList.remove("is-open");
    burger.setAttribute("aria-expanded", "false");
  });
});

window.addEventListener("scroll", () => {
  header.classList.toggle("is-scrolled", window.scrollY > 8);
}, { passive: true });

/* Навигация «Разделы»: выпадающий лист + подсветка текущей секции при скролле */
(function () {
  const navmenu = document.getElementById("navmenu");
  const btn = document.getElementById("navMenuBtn");
  const list = document.getElementById("navMenuList");
  if (!navmenu || !btn || !list) return;
  const label = btn.querySelector(".navmenu__label");
  const links = Array.prototype.slice.call(list.querySelectorAll("a[href^='#']"));
  const SECTIONS = [
    ["about", "Обо мне"],
    ["docs", "Документы"],
    ["services", "Услуги"],
    ["process", "Диагностика"],
    ["prices", "Цены"],
    ["schedule", "Расписание"],
    ["faq", "Вопросы"],
    ["reviews", "Отзывы"],
    ["contacts", "Контакты"],
  ];
  const DESKTOP = window.matchMedia("(min-width: 761px)");

  function setOpen(open) {
    navmenu.classList.toggle("is-open", open);
    btn.setAttribute("aria-expanded", String(open));
  }

  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    setOpen(!navmenu.classList.contains("is-open"));
  });
  document.addEventListener("click", (e) => {
    if (!navmenu.contains(e.target)) setOpen(false);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setOpen(false);
  });
  list.addEventListener("click", () => setOpen(false));

  let hoverTimer = null;
  navmenu.addEventListener("mouseenter", () => {
    if (!DESKTOP.matches) return;
    clearTimeout(hoverTimer);
    hoverTimer = setTimeout(() => setOpen(true), 150);
  });
  navmenu.addEventListener("mouseleave", () => {
    if (!DESKTOP.matches) return;
    clearTimeout(hoverTimer);
    hoverTimer = setTimeout(() => setOpen(false), 250);
  });

  function updateSpy() {
    let active = null;
    const docEl = document.documentElement;
    const atBottom = window.innerHeight + window.scrollY >= docEl.scrollHeight - 4;
    for (let i = 0; i < SECTIONS.length; i++) {
      const el = document.getElementById(SECTIONS[i][0]);
      if (!el) continue;
      if (atBottom || el.getBoundingClientRect().top <= 140) active = SECTIONS[i];
    }
    label.textContent = active ? active[1] : "Разделы";
    links.forEach((a) => {
      const id = a.getAttribute("href").slice(1);
      a.classList.toggle("is-active", !!active && id === active[0]);
    });
  }
  window.addEventListener("scroll", updateSpy, { passive: true });
  updateSpy();
})();

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

const lightbox = document.getElementById("lightbox");
const lightboxImg = lightbox.querySelector("img");

document.querySelectorAll(".doc-card img, .review__photo").forEach((img) => {
  img.addEventListener("click", () => {
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
  });
});

const closeLightbox = () => {
  lightbox.hidden = true;
  lightboxImg.src = "";
  document.body.style.overflow = "";
};

lightbox.addEventListener("click", closeLightbox);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !lightbox.hidden) closeLightbox();
});

/* Лента документов: стрелки прокручивают ряд, на мобильных — свайп */
(function () {
  var list = document.getElementById('docsList');
  if (!list) return;
  var prev = document.querySelector('.docs__btn--prev');
  var next = document.querySelector('.docs__btn--next');
  function step() { return Math.max(280, list.clientWidth * 0.8); }
  function update() {
    var max = list.scrollWidth - list.clientWidth - 2;
    prev.disabled = list.scrollLeft <= 2;
    next.disabled = list.scrollLeft >= max;
  }
  prev.addEventListener('click', function () { list.scrollBy({ left: -step(), behavior: 'smooth' }); });
  next.addEventListener('click', function () { list.scrollBy({ left: step(), behavior: 'smooth' }); });
  list.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  window.addEventListener('load', update);
  update();
})();

/* Кнопка «Наверх»: появляется после прокрутки, как в VK */
(function () {
  var btn = document.getElementById('toTop');
  if (!btn) return;
  window.addEventListener('scroll', function () {
    btn.classList.toggle('is-visible', window.scrollY > 500);
  }, { passive: true });
  btn.addEventListener('click', function () {
    var smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: smooth ? 'smooth' : 'auto' });
  });
})();

/* Падающий снег */
(function () {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var layer = document.createElement('div');
  layer.className = 'snow';
  layer.setAttribute('aria-hidden', 'true');
  document.body.appendChild(layer);
  var count = window.innerWidth < 600 ? 18 : 32;
  for (var i = 0; i < count; i++) {
    var flake = document.createElement('span');
    flake.className = 'snow__flake';
    flake.textContent = '❄';
    flake.style.left = (Math.random() * 100) + 'vw';
    flake.style.fontSize = (8 + Math.random() * 10) + 'px';
    flake.style.opacity = (0.3 + Math.random() * 0.4).toFixed(2);
    flake.style.animationDuration = (9 + Math.random() * 14) + 's';
    flake.style.animationDelay = (-Math.random() * 22) + 's';
    layer.appendChild(flake);
  }
})();

/* Галерея на первом экране: стрелки листают фотографии справа налево */
(function () {
  var photos = Array.prototype.slice.call(document.querySelectorAll('#heroSlides .hero__slide'));
  if (photos.length < 2) return;
  var current = 0;
  function show(index) {
    photos[current].classList.remove('is-active');
    current = (index + photos.length) % photos.length;
    photos[current].classList.add('is-active');
  }
  document.querySelector('.hero__nav--next').addEventListener('click', function () { show(current + 1); });
  document.querySelector('.hero__nav--prev').addEventListener('click', function () { show(current - 1); });
})();

/* Форма отзыва: отправка на почту через Web3Forms; без ключа — тестовый режим */
(function () {
  var form = document.getElementById('reviewForm');
  if (!form) return;
  var status = document.getElementById('reviewFormStatus');

  function showThanks(testMode) {
    var thanks = document.createElement('p');
    thanks.className = 'review-form__thanks';
    thanks.textContent = 'Спасибо! Ваш отзыв получен. Я свяжусь с вами после проверки.';
    form.replaceChildren(thanks);
    if (testMode) {
      var note = document.createElement('p');
      note.className = 'review-form__status';
      note.textContent = 'Тестовый режим: ключ отправки ещё не подключён, письмо не ушло.';
      form.appendChild(note);
    }
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    status.textContent = '';
    if (!form.checkValidity()) { form.reportValidity(); return; }
    var key = form.querySelector('[name="access_key"]').value;
    if (key === 'YOUR_ACCESS_KEY') { showThanks(true); return; }
    var btn = form.querySelector('button[type="submit"]');
    btn.disabled = true;
    fetch(form.action, {
      method: 'POST',
      body: new FormData(form),
      headers: { Accept: 'application/json' }
    })
      .then(function (r) { return r.json(); })
      .then(function (data) {
        if (data.success) { showThanks(false); if (window.ym) ym(114767307, 'reachGoal', 'review_sent'); }
        else { btn.disabled = false; status.textContent = 'Не получилось отправить. Напишите мне напрямую: florko.e@yandex.ru'; }
      })
      .catch(function () {
        btn.disabled = false;
        status.textContent = 'Не получилось отправить. Напишите мне напрямую: florko.e@yandex.ru';
      });
  });
})();

/* Кнопка «Поделиться сайтом»: на телефоне — системный шаринг, на компьютере — копирование ссылки */
(function () {
  var SHARE_TEXT = 'Рекомендую логопеда-дефектолога в Дубне (ул. Станционная, 32) — Флорко Елена Николаевна: https://florko-logoped.ru';
  var buttons = document.querySelectorAll('.share-btn');
  if (!buttons.length) return;

  function isMobile() {
    return /Android|iPhone|iPad|iPod/i.test(navigator.userAgent) ||
      (('share' in navigator) && window.matchMedia && window.matchMedia('(pointer: coarse)').matches);
  }

  function flash(btn) {
    if (btn.dataset.busy) return;
    var label = btn.querySelector('.share-btn__label');
    btn.dataset.busy = '1';
    btn.classList.add('is-copied');
    if (label) label.textContent = 'Ссылка скопирована!';
    setTimeout(function () {
      if (label) label.textContent = btn.dataset.origLabel || 'Поделиться сайтом';
      btn.classList.remove('is-copied');
      delete btn.dataset.busy;
    }, 3000);
  }

  function copyText() {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(SHARE_TEXT);
    }
    return new Promise(function (resolve, reject) {
      var ta = document.createElement('textarea');
      ta.value = SHARE_TEXT;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.left = '-9999px';
      document.body.appendChild(ta);
      ta.select();
      var ok = false;
      try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
      document.body.removeChild(ta);
      ok ? resolve() : reject(new Error('copy failed'));
    });
  }

  Array.prototype.forEach.call(buttons, function (btn) {
    var label = btn.querySelector('.share-btn__label');
    if (label) btn.dataset.origLabel = label.textContent;
    btn.addEventListener('click', function () {
      if (isMobile() && navigator.share) {
        navigator.share({ title: 'Флорко Елена Николаевна — логопед-дефектолог в Дубне', text: SHARE_TEXT }).catch(function () {});
      } else {
        copyText().then(function () { flash(btn); }).catch(function () { flash(btn); });
      }
    });
  });
})();

/* Отзывы: по одному в кадре, край следующего выглядывает; стрелки листают по отзывам */
(function () {
  var list = document.getElementById('reviewList');
  if (!list) return;
  var prev = document.querySelector('.reviews__btn--prev');
  var next = document.querySelector('.reviews__btn--next');
  var cards = [];
  Array.prototype.forEach.call(list.children, function (el) {
    if (el.classList && el.classList.contains('review')) cards.push(el);
  });
  if (!cards.length) return;
  function pos(card) { return card.offsetLeft - list.offsetLeft; }
  function current() {
    var idx = 0, best = Infinity;
    for (var i = 0; i < cards.length; i++) {
      var d = Math.abs(pos(cards[i]) - list.scrollLeft);
      if (d < best) { best = d; idx = i; }
    }
    return idx;
  }
  function go(i) {
    if (i < 0 || i > cards.length - 1) return;
    list.scrollTo({ left: pos(cards[i]), behavior: 'smooth' });
  }
  function update() {
    var i = current();
    prev.disabled = i <= 0;
    next.disabled = i >= cards.length - 1;
  }
  prev.addEventListener('click', function () { go(current() - 1); });
  next.addEventListener('click', function () { go(current() + 1); });
  list.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  window.addEventListener('load', update);
  update();
})();

