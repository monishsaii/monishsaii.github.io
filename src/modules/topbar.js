/** Hide the top bar while scrolling down, bring it back on any scroll up. */
export function initTopbar() {
  const bar = document.querySelector('[data-topbar]');
  if (!bar) return;
  let lastY = window.scrollY;
  let ticking = false;

  const update = () => {
    const y = window.scrollY;
    const delta = y - lastY;
    if (y < 120 || delta < -4) bar.classList.remove('is-hidden');
    else if (delta > 4) bar.classList.add('is-hidden');
    lastY = y;
    ticking = false;
  };

  window.addEventListener('scroll', () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  }, { passive: true });

  // Keyboard users tabbing into the bar should always see it.
  bar.addEventListener('focusin', () => bar.classList.remove('is-hidden'));
}
