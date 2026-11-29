import { gsap } from 'gsap';

const HOVER_SEL = 'a, button, [data-cursor]';

/** Lime blend-mode dot that trails the pointer and grows over interactive elements. */
export function initCursor(reduced) {
  if (reduced || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;

  const dot = document.createElement('div');
  dot.className = 'cursor';
  dot.setAttribute('aria-hidden', 'true');
  document.body.appendChild(dot);

  const xTo = gsap.quickTo(dot, 'x', { duration: 0.35, ease: 'power3.out' });
  const yTo = gsap.quickTo(dot, 'y', { duration: 0.35, ease: 'power3.out' });

  window.addEventListener('pointermove', (e) => {
    dot.classList.add('is-visible');
    xTo(e.clientX);
    yTo(e.clientY);
  }, { passive: true });

  document.addEventListener('pointerover', (e) => {
    if (e.target.closest(HOVER_SEL)) dot.classList.add('is-hover');
  });
  document.addEventListener('pointerout', (e) => {
    if (e.target.closest(HOVER_SEL) && !e.relatedTarget?.closest?.(HOVER_SEL)) dot.classList.remove('is-hover');
  });
  document.documentElement.addEventListener('pointerleave', () => dot.classList.remove('is-visible'));
}
