import { marqueePrimary, marqueeSecondary, skillGroups } from '../data/skills.js';

const ROWS = { primary: marqueePrimary, secondary: marqueeSecondary };

/** Infinite CSS marquees: the item list is rendered twice and the track slides by -50%. */
export function initMarquees() {
  document.querySelectorAll('[data-marquee]').forEach((el) => {
    const items = ROWS[el.dataset.marquee] || [];
    const group = items
      .map((s) => `<span class="marquee__item">${s}</span><span class="marquee__sep">✦</span>`)
      .join('');
    el.innerHTML = `<div class="marquee__track"><div class="marquee__group">${group}</div><div class="marquee__group">${group}</div></div>`;
  });

  const groups = document.querySelector('[data-skill-groups]');
  if (groups) {
    groups.innerHTML = skillGroups
      .map(
        (g) => `
        <div class="skill-group">
          <h3 class="skill-group__title mono">${g.title}</h3>
          <ul>${g.items.map((i) => `<li>${i}</li>`).join('')}</ul>
        </div>`
      )
      .join('');
    groups.setAttribute('data-reveal', 'stagger');
  }
}
