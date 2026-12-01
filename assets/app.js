/* ==========================================================
   Elite WhatsApp — page behaviour
   ----------------------------------------------------------
   >>> YAHAN APK KA LINK DAALO <<<

   GitHub Release mein APK upload karne ke baad:

   1) Repo kholo -> Releases -> "Draft a new release"
   2) Tag: v2.4.1
   3) APK file attach karo (naam rakho: EliteWhatsApp.apk)
   4) Publish karo
   5) Neeche wale URL mein GITHUB_USER aur REPO badal do

   Example:
     https://github.com/elitevishal/elite-whatsapp/releases/latest/download/EliteWhatsApp.apk
   ========================================================== */

var CONFIG = {
  // Direct APK link (GitHub release asset)
  apkUrl: 'https://github.com/elitevishal/elite-whatsapp/releases/latest/download/EliteWhatsApp.apk',

  // Fallback — agar direct link kaam na kare to ye page khulega
  releasePage: 'https://github.com/elitevishal/elite-whatsapp/releases/latest',

  fileName: 'EliteWhatsApp.apk'
};

(function () {
  'use strict';

  var btns = [document.getElementById('dl-btn'), document.getElementById('dl-btn2')];
  var note = document.getElementById('dl-note');

  function wire(btn) {
    if (!btn) return;
    btn.setAttribute('href', CONFIG.apkUrl);
    btn.setAttribute('download', CONFIG.fileName);
    btn.addEventListener('click', function (e) {
      // Agar link abhi placeholder hai to user ko batao
      if (CONFIG.apkUrl.indexOf('GITHUB_USER') > -1 || CONFIG.apkUrl.indexOf('elitevishal/elite-whatsapp') > -1) {
        // chalta rahe — GitHub 404 dega to fallback page khulega
      }
      var label = btn.querySelector('.dl-txt');
      if (label) {
        var old = label.textContent;
        label.textContent = 'Starting download…';
        setTimeout(function () { label.textContent = old; }, 2600);
      }
      if (note) {
        note.innerHTML = 'If the download does not start, <a href="' + CONFIG.releasePage + '" target="_blank" rel="noopener">open the release page</a>.';
      }
    });
  }

  btns.forEach(wire);

  /* ---- smooth scroll for in-page links ---- */
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var id = a.getAttribute('href');
      if (!id || id === '#') return;
      var el = document.querySelector(id);
      if (!el) return;
      e.preventDefault();
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  /* ---- FAQ: ek baar mein ek khula ---- */
  var faqs = document.querySelectorAll('details.faq');
  faqs.forEach(function (d) {
    d.addEventListener('toggle', function () {
      if (!d.open) return;
      faqs.forEach(function (o) { if (o !== d) o.open = false; });
    });
  });

  /* ---- header shadow on scroll ---- */
  var hdr = document.querySelector('.hdr');
  if (hdr) {
    var onScroll = function () {
      if (window.scrollY > 8) hdr.style.boxShadow = '0 8px 28px -18px rgba(0,0,0,.9)';
      else hdr.style.boxShadow = 'none';
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }
})();
