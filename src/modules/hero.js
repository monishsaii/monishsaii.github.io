import { gsap } from 'gsap';
import { splitChars, splitWords } from './split.js';

/** Scale the name so it spans the container exactly (one line ≥ 768px, two lines below). */
function fitName(h1, fit) {
  const lines = [...fit.querySelectorAll('.hero__line')];
  fit.style.fontSize = '100px';
  const avail = h1.clientWidth;
  const mobile = window.innerWidth < 768;
  const width = mobile
    ? Math.max(...lines.map((l) => l.getBoundingClientRect().width))
    : fit.getBoundingClientRect().width;
  if (width > 0) fit.style.fontSize = `${(100 * avail) / width}px`;
}

export function initHero(reduced) {
  const hero = document.querySelector('[data-hero]');
  if (!hero) return;
  const h1 = hero.querySelector('[data-hero-name]');
  const fit = hero.querySelector('[data-fit]');
  const sig = hero.querySelector('[data-signature]');
  const glow = hero.querySelector('[data-hero-glow]');

  const chars = [...fit.querySelectorAll('.hero__line')].flatMap((line) => splitChars(line));

  const refit = () => fitName(h1, fit);
  // Fit after the display font has loaded; otherwise the fallback font's widths are used.
  (document.fonts?.ready ?? Promise.resolve()).then(refit);
  refit();
  let raf;
  window.addEventListener('resize', () => {
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(refit);
  });

  // Signature: draw each stroke in sequence.
  const paths = [...sig.querySelectorAll('path')];
  paths.forEach((p) => {
    const len = p.getTotalLength();
    p.style.strokeDasharray = `${len}`;
    p.style.strokeDashoffset = reduced ? '0' : `${len}`;
  });

  if (reduced) return;

  const intro = hero.querySelector('[data-hero-intro]');
  const introWords = splitWords(intro);

  const tl = gsap.timeline({ defaults: { ease: 'expo.out' }, delay: 0.15 });
  tl.from(chars, { yPercent: 105, duration: 1.4, stagger: 0.04 })
    .from('.hero__meta > *', { y: 20, autoAlpha: 0, duration: 1, stagger: 0.08 }, 0.3)
    .from(introWords, { yPercent: 115, duration: 1.1, stagger: 0.025 }, 0.5)
    .from('[data-hero-card]', { y: 30, autoAlpha: 0, duration: 1.1 }, 0.8)
    .to(paths[0], { strokeDashoffset: 0, duration: 2.4, ease: 'power2.inOut' }, 0.9)
    .to(paths[1], { strokeDashoffset: 0, duration: 0.3, ease: 'power2.out' }, 3.2)
    .from('.hero__scroll', { autoAlpha: 0, duration: 1 }, 1.6);

  // Scroll: name drifts up and the signature lifts away.
  gsap.to(fit, {
    yPercent: -18,
    ease: 'none',
    scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true },
  });
  gsap.to(sig, {
    yPercent: -60,
    rotate: -10,
    ease: 'none',
    scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true },
  });

  // Soft lime glow following the pointer inside the hero.
  if (glow && matchMedia('(hover: hover) and (pointer: fine)').matches) {
    const xTo = gsap.quickTo(glow, 'x', { duration: 1.2, ease: 'power3.out' });
    const yTo = gsap.quickTo(glow, 'y', { duration: 1.2, ease: 'power3.out' });
    hero.addEventListener('pointermove', (e) => {
      const r = hero.getBoundingClientRect();
      xTo(e.clientX - r.left);
      yTo(e.clientY - r.top);
    });
  }
}
