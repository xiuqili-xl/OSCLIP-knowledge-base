// Measure before enabling stickiness so the header never covers section links.
const masthead = document.querySelector('.wrapper-masthead');
if (masthead && 'ResizeObserver' in window) {
  const root = document.documentElement;
  const updateHeight = () => {
    root.style.setProperty('--masthead-height', masthead.getBoundingClientRect().height + 'px');
  };
  updateHeight();
  root.classList.add('masthead-measured');
  new ResizeObserver(updateHeight).observe(masthead, { box: 'border-box' });
}

document.querySelectorAll('nav .nav-dropdown').forEach(function (dropdown) {
  const summary = dropdown.querySelector('summary');
  let mouseOver = false;
  let touchInside = false;

  document.addEventListener('pointerdown', function (event) {
    const touch = event.pointerType === 'touch' || event.pointerType === 'pen';
    touchInside = touch && dropdown.contains(event.target);
    if (touch && !touchInside) {
      dropdown.open = false;
    }
  });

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
    // A tap can blur the summary before the browser activates the link.
    if (!touchInside && !mouseOver && !dropdown.contains(event.relatedTarget)) {
      dropdown.open = false;
    }
  });

  document.addEventListener('keydown', function (event) {
    touchInside = false;
    if (event.key === 'Escape' && dropdown.open && (mouseOver || dropdown.contains(document.activeElement))) {
      if (dropdown.contains(document.activeElement)) {
        summary.focus();
      }
      dropdown.open = false;
    }
  });
});
