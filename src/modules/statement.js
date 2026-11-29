import { gsap } from 'gsap';
import { splitWords } from './split.js';

const TEXT = '#EDEFEA';
const LIME = '#D4FF3A';

/** Words light up one by one as the statement scrolls through; keywords turn lime. */
export function initStatement(reduced) {
  const el = document.querySelector('[data-statement]');
  if (!el) return;
  const words = splitWords(el);
  el.classList.add('is-split');

  if (reduced) {
    words.forEach((w) => { w.style.color = w.closest('strong') ? LIME : TEXT; });
    return;
  }

  gsap.to(words, {
    color: (i, w) => (w.closest('strong') ? LIME : TEXT),
    ease: 'none',
    stagger: 0.1,
    scrollTrigger: { trigger: el, start: 'top 80%', end: 'bottom 45%', scrub: 0.6 },
  });
}
