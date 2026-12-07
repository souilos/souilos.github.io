// souilos.github.io: the only behavior on the site. No third parties, no tracking.
// 1. Active-section nav   2. Copy-to-clipboard   3. YouTube facades (the iframe loads only on click)
// Light/dark follows the OS setting, in CSS only.
(function () {
  'use strict';
  var root = document.documentElement;
  var fr = root.lang === 'fr';
  var t = fr ? { copied: 'Copié' } : { copied: 'Copied' };

  // 1. Active-section nav: mark the section currently in view.
  var links = Array.prototype.slice.call(document.querySelectorAll('.toc a[href^="#"]'));
  var byId = {};
  links.forEach(function (a) { byId[a.getAttribute('href').slice(1)] = a; });
  var sections = Object.keys(byId).map(function (id) { return document.getElementById(id); }).filter(Boolean);
  if ('IntersectionObserver' in window && sections.length) {
    var visible = {};
    var setActive = function (id) {
      links.forEach(function (a) { a.removeAttribute('aria-current'); });
      var a = byId[id];
      if (!a) return;
      a.setAttribute('aria-current', 'true');
    };
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { visible[e.target.id] = e.isIntersecting ? e.intersectionRatio : 0; });
      var best = null;
      sections.forEach(function (s) { if (visible[s.id] > 0 && best === null) best = s.id; });
      if (best) setActive(best);
    }, { rootMargin: '-20% 0px -55% 0px', threshold: [0, 0.01] });
    sections.forEach(function (s) { io.observe(s); });
  }

  // 2. Copy buttons
  document.querySelectorAll('[data-copy]').forEach(function (btn) {
    if (!navigator.clipboard) return;
    btn.hidden = false;
    var label = btn.textContent;
    var status = document.getElementById(btn.getAttribute('aria-describedby') || '');
    btn.addEventListener('click', function () {
      navigator.clipboard.writeText(btn.getAttribute('data-copy')).then(function () {
        btn.textContent = t.copied;
        if (status) status.textContent = t.copied;
        setTimeout(function () { btn.textContent = label; if (status) status.textContent = ''; }, 1800);
      });
    });
  });

  // 3. YouTube facades
  document.querySelectorAll('a[data-yt]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
      var id = link.getAttribute('data-yt');
      if (!/^[\w-]{11}$/.test(id)) return;
      e.preventDefault();
      var frame = document.createElement('iframe');
      frame.src = 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0';
      frame.title = link.getAttribute('data-title') || 'YouTube video';
      frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
      frame.referrerPolicy = 'strict-origin-when-cross-origin';
      var box = document.createElement('div');
      box.className = 'facade';
      box.appendChild(frame);
      link.replaceWith(box);
      frame.focus();
    });
  });
})();
