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
