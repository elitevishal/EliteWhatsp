/* ==========================================================
   Elite WhatsApp — page behaviour
   ----------------------------------------------------------
   >>> APK LINK YAHAN SET KARO <<<

   GitHub Release mein APK upload karne ke baad:
     Repo -> Releases -> Draft a new release
     Tag: v2.4.1  |  File: EliteWhatsApp.apk  |  Publish

   Phir neeche apkUrl aur releasePage mein
   GITHUB_USER / REPO check kar lo.
   ========================================================== */

var CONFIG = {
  apkUrl: 'https://github.com/elitevishal/EliteWhatsp/releases/latest/download/EliteWhatsApp.apk',
  releasePage: 'https://github.com/elitevishal/EliteWhatsp/releases/latest',
  fileName: 'EliteWhatsApp.apk'
};

(function () {
  'use strict';

  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- download buttons ---------- */
  var btns = [document.getElementById('dl-btn'), document.getElementById('dl-btn2')];
  var note = document.getElementById('dl-note');

  function wire(btn) {
    if (!btn) return;
    btn.setAttribute('href', CONFIG.apkUrl);
    btn.setAttribute('download', CONFIG.fileName);
    btn.addEventListener('click', function () {
      var label = btn.querySelector('.dl-txt');
      if (label) {
        var old = label.textContent;
        label.textContent = 'Starting download…';
        setTimeout(function () { label.textContent = old; }, 2600);
      }
      if (note) {
        note.innerHTML = 'If the download does not start, <a href="' + CONFIG.releasePage +
          '" target="_blank" rel="noopener">open the release page</a>.';
      }
    });
  }
  btns.forEach(wire);

  /* ---------- reveal on scroll (with safety fallback) ---------- */
  var items = document.querySelectorAll('.reveal');
  function revealAll() { items.forEach(function (el) { el.classList.add('in'); }); }

  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealAll();
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    items.forEach(function (el) { io.observe(el); });

    // Safety: agar 3.5s tak kuch bhi reveal na ho to sab dikha do
    setTimeout(function () {
      var shown = document.querySelectorAll('.reveal.in').length;
      if (shown === 0) revealAll();
    }, 3500);

    // Safety: page unload/hide par bhi sab visible
    window.addEventListener('pagehide', revealAll);
  }

  /* ---------- smooth scroll for in-page links ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var id = a.getAttribute('href');
      if (!id || id === '#') return;
      var el = document.querySelector(id);
      if (!el) return;
      e.preventDefault();
      el.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
      if (history.replaceState) history.replaceState(null, '', id);
    });
  });

  /* ---------- FAQ: one open at a time ---------- */
  var faqs = document.querySelectorAll('details.faq');
  faqs.forEach(function (d) {
    d.addEventListener('toggle', function () {
      if (!d.open) return;
      faqs.forEach(function (o) { if (o !== d) o.open = false; });
    });
  });

  /* ---------- header shadow on scroll ---------- */
  var hdr = document.querySelector('.hdr');
  if (hdr) {
    var onScroll = function () {
      hdr.style.boxShadow = window.scrollY > 8
        ? '0 6px 24px -16px rgba(11,20,26,.4)'
        : 'none';
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ---------- subtle parallax on hero logo ---------- */
  var logo = document.querySelector('.hero-logo');
  if (logo && !reduceMotion) {
    var ticking = false;
    window.addEventListener('scroll', function () {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () {
        var y = Math.min(window.scrollY, 400);
        logo.style.transform = 'translateY(' + (y * 0.06) + 'px)';
        ticking = false;
      });
    }, { passive: true });
  }
})();
