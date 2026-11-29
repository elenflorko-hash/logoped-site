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

/* Клик по почте/ячейке расписания: копируем адрес и показываем уведомление */
(function () {
  var toast = document.getElementById('toast');
  if (!toast) return;
  var hideTimer = null;

  function showToast(text) {
    toast.textContent = text;
    toast.classList.add('is-visible');
    clearTimeout(hideTimer);
    hideTimer = setTimeout(function () { toast.classList.remove('is-visible'); }, 4000);
  }

  function copyEmail(addr, subject) {
    function done() {
      showToast(subject ? 'Адрес скопирован. В письме укажите: «' + subject + '»' : 'Адрес скопирован: ' + addr);
    }
    function fallback() {
      var ta = document.createElement('textarea');
      ta.value = addr;
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); done(); } catch (err) { showToast('Адрес: ' + addr); }
      document.body.removeChild(ta);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(addr).then(done, fallback);
    } else {
      fallback();
    }
  }

  document.addEventListener('click', function (e) {
    var link = e.target.closest('a[href^="mailto:"]');
    if (!link) return;
    e.preventDefault();
    var href = link.getAttribute('href');
    var qIndex = href.indexOf('?');
    var addr = qIndex === -1 ? href.slice(7) : href.slice(7, qIndex);
    var subject = qIndex === -1 ? '' : decodeURIComponent(href.slice(qIndex + 1).replace(/^subject=/, ''));
    copyEmail(addr, subject);
  });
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

/* Запись из расписания: кнопка «Свободно» открывает форму заявки */
(function () {
  var modal = document.getElementById('bookingModal');
  if (!modal) return;
  var slotText = document.getElementById('bookingSlot');
  var subject = document.getElementById('bookingSubject');
  var slotField = document.getElementById('bookingSlotField');
  var form = document.getElementById('bookingForm');
  var status = document.getElementById('bookingStatus');

  function open(slot) {
    slotText.textContent = slot;
    subject.value = 'Запись: ' + slot;
    slotField.value = slot;
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    form.querySelector('input[name="name"]').focus();
  }

  function close() {
    modal.hidden = true;
    document.body.style.overflow = '';
  }

  document.addEventListener('click', function (e) {
    var btn = e.target.closest('.free__btn');
    if (btn) { open(btn.getAttribute('data-slot')); return; }
    if (e.target === modal || e.target.closest('.booking__close')) close();
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !modal.hidden) close();
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    status.textContent = '';
    if (!form.checkValidity()) { form.reportValidity(); return; }
    var btn = form.querySelector('button[type="submit"]');
    btn.disabled = true;
    fetch(form.action, {
      method: 'POST',
      body: new FormData(form),
      headers: { Accept: 'application/json' }
    })
      .then(function (r) { return r.json(); })
      .then(function (data) {
        if (data.success) {
          if (window.ym) ym(114767307, 'reachGoal', 'booking_sent');
          var thanks = document.createElement('p');
          thanks.className = 'booking__thanks';
          thanks.textContent = 'Спасибо! Заявка отправлена. Я свяжусь с вами для подтверждения.';
          form.replaceChildren(thanks);
          setTimeout(close, 2500);
        } else {
          btn.disabled = false;
          status.textContent = 'Не получилось отправить. Напишите мне напрямую: florko.e@yandex.ru';
        }
      })
      .catch(function () {
        btn.disabled = false;
        status.textContent = 'Не получилось отправить. Напишите мне напрямую: florko.e@yandex.ru';
      });
  });
})();

