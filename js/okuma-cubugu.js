(function () {
  'use strict';

  function updateBar() {
    var fill = document.getElementById('okuma-ilerleme-ic');
    if (!fill) return;
    var doc = document.documentElement;
    var maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
    var ratio = Math.max(0, Math.min(1, window.scrollY / maxScroll));
    fill.style.width = (ratio * 100).toFixed(1) + '%';
  }

  function init() {
    updateBar();
    window.addEventListener('scroll', updateBar, { passive: true });
    window.addEventListener('resize', updateBar, { passive: true });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

/* 12 Aralık 2026 lansmanına dek GitHub Pages üzerinde ← Rehberler bağlantısını GitHub giriş vitrinine yönlendir */
(function(){if(typeof location==="undefined"||!location.hostname.endsWith("github.io"))return;if(Date.now()>=Date.parse("2026-12-12T00:00:00+03:00"))return;var fn=function(){document.querySelectorAll('a[href*="miracbarisusta.com/rehberler"]').forEach(function(a){a.href="https://github.com/hypothermia15#rehberler";});};if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",fn);else fn();})();
