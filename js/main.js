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

/* Модальное окно «Как связаться» вместо почтового клиента */
(function () {
  var modal = document.getElementById('contactModal');
  if (!modal) return;
  var slot = document.getElementById('contactModalSlot');
  var wa = document.getElementById('contactWhatsApp');
  var tg = document.getElementById('contactTelegram');
  var mail = document.getElementById('contactMail');
  var copyBtn = document.getElementById('contactCopy');
  var hint = document.getElementById('contactCopyHint');
  var PHONE = '79267214261';
  var EMAIL = 'florko.e@yandex.ru';

  function openContactModal(mailto, subject) {
    mail.setAttribute('href', mailto);
    slot.textContent = subject || 'Напишите мне любым удобным способом';
    wa.href = 'https://wa.me/' + PHONE + '?text=' + encodeURIComponent(subject || 'Здравствуйте! Хотела бы записаться на занятие');
    tg.href = 'https://t.me/+' + PHONE;
    hint.textContent = '';
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeContactModal() {
    modal.hidden = true;
    document.body.style.overflow = '';
  }

  document.addEventListener('click', function (e) {
    if (!modal.hidden && (e.target === modal || e.target.closest('.contact-modal__close'))) {
      closeContactModal();
      return;
    }
    var link = e.target.closest('a[href^="mailto:"]');
    if (link) {
      e.preventDefault();
      var href = link.getAttribute('href');
      var qIndex = href.indexOf('?');
      var addr = qIndex === -1 ? href : href.slice(0, qIndex);
      var subject = qIndex === -1 ? '' : decodeURIComponent(href.slice(qIndex + 1).replace(/^subject=/, ''));
      openContactModal(addr, subject);
      return;
    }
    var cta = e.target.closest('[data-contact]');
    if (cta) {
      e.preventDefault();
      openContactModal('mailto:' + EMAIL, '');
    }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !modal.hidden) closeContactModal();
  });

  copyBtn.addEventListener('click', function () {
    function done() { hint.textContent = 'Адрес скопирован: ' + EMAIL; }
    function fallback() {
      var ta = document.createElement('textarea');
      ta.value = EMAIL;
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); done(); } catch (err) { hint.textContent = EMAIL; }
      document.body.removeChild(ta);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(EMAIL).then(done, fallback);
    } else {
      fallback();
    }
  });
})();

