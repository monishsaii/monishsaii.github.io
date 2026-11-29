import { gsap } from 'gsap';
import { headlineNumbers } from '../data/projects.js';

/** Render the stats, then pin the section and scroll the track sideways on wide screens. */
export function initNumbers(reduced) {
  const section = document.querySelector('[data-numbers]');
  const track = section?.querySelector('[data-numbers-track]');
  if (!track) return;

  track.innerHTML = headlineNumbers
    .map(
      (n, i) => `
      <li class="stat">
        <span class="stat__idx mono">${String(i + 1).padStart(2, '0')}</span>
        <span class="stat__value display">${n.value}</span>
        <span class="stat__label">${n.label}</span>
      </li>`
    )
    .join('');

  if (reduced) return;

  const mm = gsap.matchMedia();
  mm.add('(min-width: 900px)', () => {
    const distance = () => track.scrollWidth - document.documentElement.clientWidth;
    gsap.to(track, {
      x: () => -distance(),
      ease: 'none',
      scrollTrigger: {
        trigger: section,
        start: 'top top',
        end: () => `+=${distance()}`,
        pin: true,
        scrub: 1,
        invalidateOnRefresh: true,
      },
    });
  });
  mm.add('(max-width: 899px)', () => {
    gsap.from(track.children, {
      y: 40,
      autoAlpha: 0,
      duration: 0.9,
      ease: 'power3.out',
      stagger: 0.08,
      scrollTrigger: { trigger: track, start: 'top 85%', once: true },
    });
  });
}
