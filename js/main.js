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

document.querySelectorAll(".doc-card img").forEach((img) => {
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

/* Зимние снежинки: с 1 декабря по 10 января, дальше сами выключаются */
(function () {
  var now = new Date();
  var m = now.getMonth(), d = now.getDate();
  var season = (m === 11 && d >= 1) || (m === 0 && d <= 10);
  if (!season) return;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var snow = document.createElement('div');
  snow.className = 'snow';
  snow.setAttribute('aria-hidden', 'true');
  var count = window.innerWidth < 600 ? 16 : 34;
  var html = '';
  for (var i = 0; i < count; i++) {
    var size = (8 + Math.random() * 8).toFixed(1);
    var left = (Math.random() * 100).toFixed(2);
    var dur = (16 + Math.random() * 14).toFixed(1);
    var delay = (-Math.random() * dur).toFixed(1);
    var sway = (Math.random() * 120 - 60).toFixed(0);
    var op = (0.2 + Math.random() * 0.3).toFixed(2);
    html += '<span class="snow__flake" style="left:' + left + '%;font-size:' + size + 'px;opacity:' + op +
      ';animation-duration:' + dur + 's;animation-delay:' + delay + 's;--sway:' + sway + 'px">\u2744\uFE0E</span>';
  }
  snow.innerHTML = html;
  document.body.appendChild(snow);
})();

