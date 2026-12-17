document.querySelectorAll('nav .nav-dropdown').forEach(function (dropdown) {
  const summary = dropdown.querySelector('summary');
  let mouseOver = false;

  dropdown.addEventListener('pointerenter', function (event) {
    if (event.pointerType === 'mouse') {
      mouseOver = true;
      dropdown.open = true;
    }
  });

  dropdown.addEventListener('pointerleave', function (event) {
    if (event.pointerType === 'mouse') {
      mouseOver = false;
      if (!dropdown.querySelector('a:focus-visible')) {
        dropdown.open = false;
      }
    }
  });

  summary.addEventListener('click', function (event) {
    // Mouse hover already opens the menu. Keep native touch and keyboard activation.
    if (mouseOver && dropdown.open && event.detail > 0 && event.pointerType !== 'touch' && event.pointerType !== 'pen') {
      event.preventDefault();
    }
  });

  dropdown.addEventListener('focusout', function (event) {
    if (!mouseOver && !dropdown.contains(event.relatedTarget)) {
      dropdown.open = false;
    }
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && dropdown.open && (mouseOver || dropdown.contains(document.activeElement))) {
      if (dropdown.contains(document.activeElement)) {
        summary.focus();
      }
      dropdown.open = false;
    }
  });
});
