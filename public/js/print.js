// Print button on the résumé page. A delegated listener, not an inline onclick:
// the site's CSP allows same-origin scripts and no inline JavaScript. Delegation
// plus the bound flag keep one listener when ClientRouter re-runs this script on
// a repeat visit.
(function () {
  if (window.__printBound) return;
  window.__printBound = true;

  document.addEventListener('click', function (event) {
    if (event.target instanceof Element && event.target.closest('[data-print]')) {
      window.print();
    }
  });
})();
