(function () {
  var root = document.documentElement;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // live clock, Jakarta time
  var clock = document.getElementById('clock');
  if (clock) {
    var fmt;
    try { fmt = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Jakarta', hour: '2-digit', minute: '2-digit', hour12: false }); } catch (e) {}
    var tick = function () {
      if (!fmt) return;
      clock.textContent = fmt.format(new Date()) + ' WIB';
    };
    tick();
    setInterval(tick, 15000);
  }

  // marquee: duplicate once so the -50% loop is seamless
  var track = document.querySelector('.track');
  if (track && !reduce) {
    Array.prototype.slice.call(track.children).forEach(function (li) {
      var c = li.cloneNode(true);
      c.setAttribute('aria-hidden', 'true');
      track.appendChild(c);
    });
  }

  // pause motion
  var motion = document.getElementById('motion');
  if (motion) {
    motion.addEventListener('click', function () {
      var paused = root.hasAttribute('data-paused');
      if (paused) root.removeAttribute('data-paused'); else root.setAttribute('data-paused', '');
      motion.setAttribute('aria-pressed', paused ? 'false' : 'true');
      motion.textContent = paused ? 'Pause motion' : 'Resume motion';
    });
  }

  // reveal on scroll
  var els = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.05 });
    els.forEach(function (el) { io.observe(el); });
  } else {
    els.forEach(function (el) { el.classList.add('in'); });
  }

  // project filter
  var chips = document.querySelectorAll('.chip');
  var rows = document.querySelectorAll('.row');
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
      rows.forEach(function (r) {
        var match = f === 'all' || (' ' + r.getAttribute('data-cats') + ' ').indexOf(' ' + f + ' ') > -1;
        r.classList.toggle('hide', !match);
        if (match) { shown++; r.classList.add('in'); }
      });
      empty.hidden = shown > 0;
    });
  });

  // open a project row when linked by hash
  function openHash() {
    var id = location.hash.slice(1);
    var el = id && document.getElementById(id);
    if (el && el.tagName === 'DETAILS') el.open = true;
  }
  window.addEventListener('hashchange', openHash);
  openHash();

  // lightbox
  var dlg = document.getElementById('lightbox');
  var big = dlg.querySelector('img');
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-zoom]');
    if (!b) return;
    big.src = b.getAttribute('data-zoom');
    big.alt = b.getAttribute('data-alt') || '';
    if (dlg.showModal) dlg.showModal(); else window.open(big.src, '_blank');
  });
  dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
})();
