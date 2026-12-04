// Home page hall: a unit opens its exhibit, a centred view of that project,
// instead of navigating, and the legend filters units by signal. Without this
// script every unit is a plain link to its case study and the legend does
// nothing, which is a correct page.
(function () {
  if (window.__hallBound) return;
  window.__hallBound = true;

  var CLOSE_MS = 260; // Must equal the .26s close transition on .exhibit.is-closing in global.css.

  function openExhibit(dialog, face) {
    // The exhibit grows out of the unit that was pressed: its transform
    // origin is that unit's centre, relative to the viewport centre.
    var box = face.getBoundingClientRect();
    dialog.style.setProperty('--from-x', Math.round(box.left + box.width / 2 - window.innerWidth / 2) + 'px');
    dialog.style.setProperty('--from-y', Math.round(box.top + box.height / 2 - window.innerHeight / 2) + 'px');
    dialog.classList.remove('is-closing');
    dialog.showModal();
  }

  function closeExhibit(dialog) {
    if (!dialog || !dialog.open || dialog.classList.contains('is-closing')) return;
    var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || document.documentElement.classList.contains('response-still')) {
      dialog.close();
      return;
    }
    // Play the leave animation, then close. A timer and not animationend, so
    // a browser that skips the animation still closes the dialog.
    dialog.classList.add('is-closing');
    window.setTimeout(function () {
      dialog.classList.remove('is-closing');
      if (dialog.open) dialog.close();
    }, CLOSE_MS);
  }

  // Escape closes a modal dialog natively; route it through the same leave
  // animation as the buttons.
  document.addEventListener('cancel', function (event) {
    var dialog = event.target;
    if (!dialog || !dialog.classList || !dialog.classList.contains('exhibit')) return;
    event.preventDefault();
    closeExhibit(dialog);
  }, true);

  // Capture phase: Astro's client router also listens for link clicks on the
  // document, and it must see this click as already handled or it navigates
  // to the case study underneath the open exhibit.
  document.addEventListener('click', function (event) {
    var target = event.target;
    if (!target || !target.closest) return;

    var face = target.closest('[data-exhibit]');
    if (face) {
      var dialog = document.getElementById(face.getAttribute('data-exhibit'));
      // Modified clicks keep their usual meaning (new tab, new window).
      if (!dialog || typeof dialog.showModal !== 'function' || event.metaKey || event.ctrlKey || event.shiftKey) return;
      event.preventDefault();
      openExhibit(dialog, face);
      return;
    }

    if (target.closest('[data-close-exhibit]')) {
      closeExhibit(target.closest('dialog'));
      return;
    }

    // A click on the backdrop lands on the dialog element itself.
    if (target.tagName === 'DIALOG' && target.classList.contains('exhibit')) {
      closeExhibit(target);
      return;
    }

    var filter = target.closest('[data-filter]');
    if (filter) {
      var signal = filter.getAttribute('data-filter');
      var wasOn = filter.getAttribute('aria-pressed') === 'true';
      var buttons = document.querySelectorAll('[data-filter]');
      for (var i = 0; i < buttons.length; i++) buttons[i].setAttribute('aria-pressed', 'false');
      var hall = document.querySelector('[data-hall]');
      if (!hall) return;
      if (wasOn) {
        hall.removeAttribute('data-showing');
      } else {
        filter.setAttribute('aria-pressed', 'true');
        hall.setAttribute('data-showing', signal);
      }
    }
  }, true);
})();
