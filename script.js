(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // reveal on scroll
  var els = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
    els.forEach(function (el) { io.observe(el); });
  } else {
    els.forEach(function (el) { el.classList.add('in'); });
  }

  // project filter
  var chips = document.querySelectorAll('.chip');
  var projects = document.querySelectorAll('.project');
  var empty = document.getElementById('empty');
  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      var f = chip.getAttribute('data-f');
      chips.forEach(function (c) {
        var on = c === chip;
        c.classList.toggle('on', on);
        c.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      var shown = 0;
      projects.forEach(function (p) {
        var match = f === 'all' || (' ' + p.getAttribute('data-cats') + ' ').indexOf(' ' + f + ' ') > -1;
        p.classList.toggle('hide', !match);
        if (match) { shown++; p.classList.add('in'); }
      });
      empty.hidden = shown > 0;
    });
  });

  // lightbox
  var dlg = document.getElementById('lightbox');
  var big = dlg.querySelector('img');
  document.querySelectorAll('[data-zoom]').forEach(function (b) {
    b.addEventListener('click', function () {
      big.src = b.getAttribute('data-zoom');
      big.alt = b.getAttribute('data-alt') || '';
      if (dlg.showModal) dlg.showModal(); else window.open(big.src, '_blank');
    });
  });
  dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
})();
