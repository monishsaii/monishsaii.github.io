import { gsap } from 'gsap';
import { splitWords } from './split.js';

/**
 * [data-reveal="words"]: words rise out of a clipping mask when scrolled into view.
 * [data-reveal="fade"]:  element fades up.
 * Content stays fully visible when motion is reduced (nothing is hidden by CSS).
 */
export function initReveals(reduced, scope = document) {
  if (reduced) return;

  scope.querySelectorAll('[data-reveal="words"]').forEach((el) => {
    const words = splitWords(el);
    gsap.from(words, {
      yPercent: 115,
      duration: 1.1,
      ease: 'expo.out',
      stagger: 0.05,
      scrollTrigger: { trigger: el, start: 'top 88%', once: true },
    });
  });

  scope.querySelectorAll('[data-reveal="fade"]').forEach((el) => {
    gsap.from(el, {
      y: 40,
      autoAlpha: 0,
      duration: 1,
      ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 90%', once: true },
    });
  });

  scope.querySelectorAll('[data-reveal="stagger"]').forEach((el) => {
    gsap.from(el.children, {
      y: 60,
      autoAlpha: 0,
      duration: 1,
      ease: 'power3.out',
      stagger: 0.1,
      scrollTrigger: { trigger: el, start: 'top 85%', once: true },
    });
  });
}
