/* ==========================================================
   Elite WhatsApp — page behaviour
   ----------------------------------------------------------
   >>> APK LINK YAHAN SET KARO <<<
   apkUrl: '/download'  -> functions/download.js se proxy hota hai
   (GitHub redirect nahi, seedha download)

   GitHub Release mein APK upload karne ke baad:
     Repo -> Releases -> Draft a new release
     Tag: v2.4.1  |  File: EliteWhatsApp.apk  |  Publish
   ========================================================== */

var CONFIG = {
  /* ---------------------------------------------------------
     1) R2 URL — SABSE FAST (recommended)
        Cloudflare R2 mein APK upload karo, public URL yahan daalo.
        Koi redirect nahi, full CDN speed.
        Example: 'https://pub-abc123.r2.dev/EliteWhatsApp.apk'
     --------------------------------------------------------- */
  /* R2 public URL — SABSE BEST (no redirect + full speed)
     Example: 'https://dl.eliteofficial.in/EliteWhatsApp.apk'
              'https://pub-abc123.r2.dev/EliteWhatsApp.apk' */
  r2Url: '',

  /* 2) Proxy (functions/download.js)
        Redirect nahi, par Workers se 120 MB stream karna SLOW hai.
        Default: OFF
     --------------------------------------------------------- */
  useProxy: true,
  apkUrl: '/download',

  /* 3) GitHub Release — fast (5-10 MB/s), ek instant redirect
     --------------------------------------------------------- */
  apkFallback: 'https://github.com/elitevishal/EliteWhatsp/releases/latest/download/EliteWhatsApp.apk',

  releasePage: 'https://github.com/elitevishal/EliteWhatsp/releases/latest',
  fileName: 'EliteWhatsApp.apk'
};

/* Best URL choose karo: R2 > proxy > GitHub */
var _resolvedApk = null;
function resolveApk() {
  if (_resolvedApk) return Promise.resolve(_resolvedApk);

  // 1) R2 set hai? sabse best
  if (CONFIG.r2Url) { _resolvedApk = CONFIG.r2Url; return Promise.resolve(_resolvedApk); }

  // 2) Proxy off hai? GitHub direct
  if (!CONFIG.useProxy) { _resolvedApk = CONFIG.apkFallback; return Promise.resolve(_resolvedApk); }

  // 3) Proxy check
  if (typeof fetch !== 'function') { _resolvedApk = CONFIG.apkFallback; return Promise.resolve(_resolvedApk); }
  return fetch(CONFIG.apkUrl, { method: 'HEAD', cache: 'no-store' })
    .then(function (r) {
      var ct = (r.headers.get('content-type') || '').toLowerCase();
      var isApk = ct.indexOf('android') > -1 || ct.indexOf('octet-stream') > -1 || ct.indexOf('zip') > -1;
      _resolvedApk = (r.ok && isApk) ? CONFIG.apkUrl : CONFIG.apkFallback;
      return _resolvedApk;
    })
    .catch(function () {
      _resolvedApk = CONFIG.apkFallback;
      return _resolvedApk;
    });
}


(function () {
  'use strict';

  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ================= DOWNLOAD BUTTONS ================= */
  var btns = [
    document.getElementById('dl-btn'),
    document.getElementById('dl-btn2'),
    document.getElementById('dl-btn3')
  ].filter(Boolean);
  var note = document.getElementById('dl-note');

  resolveApk().then(function (url) {
    btns.forEach(function (btn) { btn.setAttribute('href', url); });
  });

  btns.forEach(function (btn) {
    btn.setAttribute('href', CONFIG.apkFallback);   /* safe default */
    btn.setAttribute('download', CONFIG.fileName);

    btn.addEventListener('click', function (e) {
      /* ripple */
      if (!reduceMotion) {
        var r = document.createElement('span');
        r.className = 'ripple';
        var rect = btn.getBoundingClientRect();
        var size = Math.max(rect.width, rect.height);
        r.style.width = r.style.height = size + 'px';
        r.style.left = (e.clientX - rect.left - size / 2) + 'px';
        r.style.top = (e.clientY - rect.top - size / 2) + 'px';
        btn.appendChild(r);
        setTimeout(function () { r.remove(); }, 620);
      }

      var label = btn.querySelector('.dl-txt');
      if (label) {
        var old = label.textContent;
        label.textContent = 'Starting…';
        setTimeout(function () { label.textContent = old; }, 2600);
      }
      if (note) {
        note.innerHTML = 'If the download does not start, <a href="' + CONFIG.releasePage +
          '" target="_blank" rel="noopener">open the release page</a>.';
      }
    });
  });

  /* ================= REVEAL ON SCROLL ================= */
  var items = document.querySelectorAll('.reveal, .reveal-l, .reveal-s');
  function revealAll() {
    items.forEach(function (el) { el.classList.add('in'); });
  }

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

    setTimeout(function () {
      if (document.querySelectorAll('.reveal.in, .reveal-l.in, .reveal-s.in').length === 0) revealAll();
    }, 3500);
    window.addEventListener('pagehide', revealAll);
  }

  /* ================= STATS POP ================= */
  var statsWrap = document.querySelector('.stat4');
  if (statsWrap && 'IntersectionObserver' in window && !reduceMotion) {
    var so = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        /* har cell ko halka pop — numbers corrupt nahi hote */
        statsWrap.querySelectorAll('b').forEach(function (b, i) {
          setTimeout(function () { b.classList.add('pop'); }, i * 90);
        });
        so.disconnect();
      });
    }, { threshold: 0.4 });
    so.observe(statsWrap);
  }

  /* ================= SCROLL PROGRESS ================= */
  var bar = document.getElementById('progress');
  var sticky = document.getElementById('stickybar');
  var totop = document.getElementById('totop');
  var hdr = document.querySelector('.hdr');
  var ticking = false;

  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      var y = window.scrollY || document.documentElement.scrollTop;
      var max = document.documentElement.scrollHeight - window.innerHeight;

      if (bar) bar.style.width = (max > 0 ? (y / max) * 100 : 0) + '%';

      if (hdr) hdr.style.boxShadow = y > 8 ? '0 6px 24px -16px rgba(11,20,26,.4)' : 'none';

      if (sticky) {
        /* hero se neeche jaane par sticky bar dikhao */
        var hero = document.querySelector('.acts');
        var pass = hero ? (y > hero.getBoundingClientRect().top + y + hero.offsetHeight - 80) : y > 600;
        sticky.classList.toggle('show', pass);
      }
      if (totop) totop.classList.toggle('show', y > 900);

      ticking = false;
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (totop) {
    totop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    });
  }

  /* ================= SMOOTH SCROLL ================= */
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

  /* ================= FAQ accordion ================= */
  var faqs = document.querySelectorAll('details.faq');
  faqs.forEach(function (d) {
    d.addEventListener('toggle', function () {
      if (!d.open) return;
      faqs.forEach(function (o) { if (o !== d) o.open = false; });
    });
  });

  /* ================= preview cards: horizontal wheel ================= */
  var prev = document.querySelector('.prev');
  if (prev && !reduceMotion) {
    prev.addEventListener('wheel', function (e) {
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        prev.scrollLeft += e.deltaY;
        e.preventDefault();
      }
    }, { passive: false });
  }
})();
