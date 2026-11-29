import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

let lenis = null;

export function getLenis() {
  return lenis;
}

/** Lenis smooth scroll driving GSAP's ticker, plus same-page anchor handling. */
export function initSmooth(reduced) {
  if (!reduced) {
    lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1 });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);
  }

  // Links like "/#projects" or "#contact" that point at this page scroll smoothly.
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href*="#"]');
    if (!a) return;
    const url = new URL(a.href, location.href);
    if (url.pathname !== location.pathname || !url.hash) return;
    const toTop = url.hash === '#main';
    const target = toTop ? 0 : document.querySelector(url.hash);
    if (target === null) return;
    e.preventDefault();
    if (lenis) lenis.scrollTo(target, { offset: 0, duration: 1.4 });
    else if (toTop) window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
    else target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
    history.replaceState(null, '', url.hash === '#main' ? location.pathname : url.hash);
    if (url.hash === '#main') document.getElementById('main')?.focus({ preventScroll: true });
  });

  return lenis;
}
