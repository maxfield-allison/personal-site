// Site motion: entrance reveals, a pointer glow on cards, and an occasional
// flicker on a "live" status light. All of it is decoration over a page that
// is complete without it:
//   - no script, or reduced motion: nothing is hidden and nothing moves;
//   - "Pause all motion" in the footer stops it (the .response-still class).
// Static file because the site's CSP allows only same-origin scripts.
(function () {
  if (window.__motionBound) return;
  window.__motionBound = true;

  var reduced = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
  var root = document.documentElement;
  var observer = null;
  var flickerTimer = 0;

  function still() {
    return reduced.matches || root.classList.contains('response-still');
  }

  // Reveal: an element marked data-reveal settles in the first time it enters
  // the viewport. Its direct children can stagger through the --i variable.
  function watchReveals() {
    if (observer) observer.disconnect();
    var targets = document.querySelectorAll('[data-reveal]');
    if (!('IntersectionObserver' in window)) {
      for (var i = 0; i < targets.length; i++) targets[i].classList.add('is-seen');
      return;
    }
    observer = new IntersectionObserver(function (entries) {
      for (var j = 0; j < entries.length; j++) {
        if (!entries[j].isIntersecting) continue;
        entries[j].target.classList.add('is-seen');
        observer.unobserve(entries[j].target);
      }
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    for (var k = 0; k < targets.length; k++) {
      var staggered = targets[k].querySelectorAll('[data-reveal-item]');
      for (var n = 0; n < staggered.length; n++) staggered[n].style.setProperty('--i', String(n));
      observer.observe(targets[k]);
    }
  }

  // Flicker: every few seconds one visible live light blinks once, the way an
  // activity LED does. Short, small and never on a schedule a reader can
  // predict.
  function flicker() {
    window.clearTimeout(flickerTimer);
    flickerTimer = window.setTimeout(function () {
      if (!still() && !document.hidden) {
        var lights = document.querySelectorAll('.light-live');
        var visible = [];
        for (var i = 0; i < lights.length; i++) {
          var box = lights[i].getBoundingClientRect();
          if (box.width && box.bottom > 0 && box.top < window.innerHeight) visible.push(lights[i]);
        }
        if (visible.length) {
          var light = visible[Math.floor(Math.random() * visible.length)];
          light.classList.add('is-blinking');
          window.setTimeout(function () { light.classList.remove('is-blinking'); }, 700);
        }
      }
      flicker();
    }, 2600 + Math.random() * 4200);
  }

  // Glow: a soft highlight follows the pointer across any [data-glow] card.
  document.addEventListener('pointermove', function (event) {
    if (event.pointerType === 'touch' || still()) return;
    var card = event.target && event.target.closest ? event.target.closest('[data-glow]') : null;
    if (!card) return;
    var box = card.getBoundingClientRect();
    card.style.setProperty('--glow-x', (event.clientX - box.left) + 'px');
    card.style.setProperty('--glow-y', (event.clientY - box.top) + 'px');
  }, { passive: true });

  function start() {
    watchReveals();
    flicker();
  }

  document.addEventListener('astro:page-load', start);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true });
  else start();
})();
