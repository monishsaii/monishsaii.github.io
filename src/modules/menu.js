import { gsap } from 'gsap';
import { getLenis } from './smooth.js';

/** Full-screen lime menu: accessible toggle, Escape to close, focus kept inside while open. */
export function initMenu(reduced) {
  const btn = document.querySelector('[data-menu-btn]');
  const menu = document.querySelector('[data-menu]');
  const label = document.querySelector('[data-menu-label]');
  if (!btn || !menu) return;

  const links = [...menu.querySelectorAll('.menu__txt')];
  let open = false;

  const focusables = () => [btn, ...menu.querySelectorAll('a')];

  function setOpen(next) {
    if (next === open) return;
    open = next;
    btn.setAttribute('aria-expanded', String(open));
    label.textContent = open ? 'Close' : 'Menu';
    document.documentElement.classList.toggle('menu-open', open);
    const lenis = getLenis();

    if (open) {
      lenis?.stop();
      menu.hidden = false;
      if (!reduced) {
        gsap.fromTo(menu, { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', duration: 0.8, ease: 'expo.inOut' });
        gsap.fromTo(links, { yPercent: 110 }, { yPercent: 0, duration: 0.9, ease: 'expo.out', stagger: 0.06, delay: 0.35 });
      }
      menu.querySelector('a')?.focus({ preventScroll: true });
    } else {
      lenis?.start();
      const done = () => { menu.hidden = true; };
      if (reduced) done();
      else gsap.to(menu, { clipPath: 'inset(0 0 100% 0)', duration: 0.6, ease: 'expo.inOut', onComplete: done });
    }
  }

  btn.addEventListener('click', () => setOpen(!open));
  menu.addEventListener('click', (e) => { if (e.target.closest('a')) setOpen(false); });

  document.addEventListener('keydown', (e) => {
    if (!open) return;
    if (e.key === 'Escape') { setOpen(false); btn.focus(); return; }
    if (e.key === 'Tab') {
      const items = focusables();
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
}
