// ── NAVBAR scroll hatás ──
window.addEventListener('scroll', function () {
  var navbar = document.getElementById('navbar');
  if (!navbar) return;
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// ── HERO háttér animáció ──
window.addEventListener('load', function () {
  var heroBg = document.getElementById('heroBg');
  if (heroBg) heroBg.classList.add('loaded');
});

// ── MOBILE MENU ──
function toggleMenu() {
  var menu = document.getElementById('mobileMenu');
  var burger = document.getElementById('burger');
  if (!menu) return;
  menu.classList.toggle('open');
  if (burger) burger.classList.toggle('open');
}

function closeMenu() {
  var menu = document.getElementById('mobileMenu');
  var burger = document.getElementById('burger');
  if (menu) menu.classList.remove('open');
  if (burger) burger.classList.remove('open');
}

window.addEventListener('resize', function () {
  if (window.innerWidth > 768) closeMenu();
});

// ── SMOOTH SCROLL ──
document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      var targetId = link.getAttribute('href');
      if (targetId === '#') return;
      var target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        closeMenu();
        var navH = document.getElementById('navbar')
          ? document.getElementById('navbar').offsetHeight
          : 0;
        var top = target.getBoundingClientRect().top + window.scrollY - navH;
        window.scrollTo({ top: top, behavior: 'smooth' });
      }
    });
  });
});

// ── ÉTLAP FÜLEK ──
function switchTab(e, panelId) {
  // gombokról vegyük le az active-t
  document.querySelectorAll('.tab-btn').forEach(function (btn) {
    btn.classList.remove('active');
  });
  e.target.classList.add('active');

  // panelekről vegyük le az active-t
  document.querySelectorAll('.menu-panel').forEach(function (panel) {
    panel.classList.remove('active');
  });
  var target = document.getElementById('panel-' + panelId);
  if (target) target.classList.add('active');
}

// ── GALÉRIA / LIGHTBOX ──
var lightboxImages = [];
var lightboxIndex = 0;

function openLightbox(el) {
  var img = el.querySelector('img');
  if (!img) return;

  // összes galéria kép összegyűjtése
  lightboxImages = Array.from(
    document.querySelectorAll('.gallery-item img')
  ).map(function (i) {
    return { src: i.src, alt: i.alt };
  });

  lightboxIndex = lightboxImages.findIndex(function (item) {
    return item.src === img.src;
  });
  if (lightboxIndex === -1) lightboxIndex = 0;

  showLightboxSlide();
  document.getElementById('lightbox').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function showLightboxSlide() {
  var lbImg = document.getElementById('lightboxImg');
  var lbCounter = document.getElementById('lightboxCounter');
  if (!lbImg) return;
  var current = lightboxImages[lightboxIndex];
  lbImg.src = current.src;
  lbImg.alt = current.alt;
  if (lbCounter) {
    lbCounter.textContent = (lightboxIndex + 1) + ' / ' + lightboxImages.length;
  }
}

function navigateLightbox(direction) {
  lightboxIndex =
    (lightboxIndex + direction + lightboxImages.length) % lightboxImages.length;
  showLightboxSlide();
}

function closeLightbox() {
  document.getElementById('lightbox').classList.remove('open');
  document.body.style.overflow = '';
}

// billentyűzet navigáció a lightboxban
document.addEventListener('keydown', function (e) {
  var lb = document.getElementById('lightbox');
  if (!lb || !lb.classList.contains('open')) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowLeft') navigateLightbox(-1);
  if (e.key === 'ArrowRight') navigateLightbox(1);
});

// ── FOGLALÁSI ŰR LAP ──
function handleForm(e) {
  e.preventDefault();
  var form = e.target;
  var nameField = form.querySelector('input[type="text"]');
  if (nameField && !nameField.value.trim()) {
    nameField.focus();
    nameField.style.borderColor = 'red';
    return;
  }
  if (nameField) nameField.style.borderColor = '';

  var success = document.getElementById('formSuccess');
  form.style.display = 'none';
  if (success) success.style.display = 'block';
}

// ── SCROLL REVEAL ──
(function () {
  var revealEls = document.querySelectorAll('.reveal');
  if (!revealEls.length) return;

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealEls.forEach(function (el) {
    observer.observe(el);
  });
})();
