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

