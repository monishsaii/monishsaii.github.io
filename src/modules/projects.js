import { projects } from '../data/projects.js';

const esc = (s) =>
  String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

const href = (slug) => `/projects/${slug}.html`;

/** Home page grid of project cards. */
export function renderProjectGrid() {
  const grid = document.querySelector('[data-projects]');
  if (!grid) return;
  grid.innerHTML = projects
    .map(
      (p) => `
      <a class="card${p.lead ? ' card--lead' : ''}" href="${href(p.slug)}">
        <span class="card__ghost display" aria-hidden="true">${p.index}</span>
        <div class="card__top mono">
          <span>${p.index} — ${esc(p.type)}</span>
          <span>${esc(p.date)}</span>
        </div>
        <div class="card__body">
          <h3 class="card__title display">${esc(p.title)}</h3>
          <p class="card__tagline">${esc(p.tagline)}</p>
        </div>
        <div class="card__reveal">
          <p class="card__metric"><span class="display">${esc(p.metric.value)}</span> ${esc(p.metric.label)}</p>
          <ul class="card__tags mono">${p.stack.slice(0, 5).map((s) => `<li>${esc(s)}</li>`).join('')}</ul>
        </div>
        <span class="card__arrow" aria-hidden="true">↗</span>
      </a>`
    )
    .join('');
  grid.setAttribute('data-reveal', 'stagger');
}

/** Detail page: fills <main data-project="slug"> from the data file. */
export function renderProjectPage() {
  const main = document.querySelector('[data-project]');
  if (!main) return;
  const i = projects.findIndex((p) => p.slug === main.dataset.project);
  if (i < 0) return;
  const p = projects[i];
  const next = projects[(i + 1) % projects.length];

  const links = p.links.length
    ? p.links
        .map((l) => `<a class="btn" href="${l.href}" target="_blank" rel="noopener" data-magnetic>${esc(l.label)} <span aria-hidden="true">↗</span></a>`)
        .join('')
    : `<span class="btn btn--muted">${esc(p.linkNote || 'Repo coming soon')}</span>`;

  main.innerHTML = `
    <section class="p-hero container">
      <a class="p-back mono" href="/#projects">← All projects</a>
      <p class="label">(${p.index}) ${esc(p.type)}</p>
      <h1 class="p-hero__title display" data-reveal="words">${esc(p.title)}</h1>
      <p class="p-hero__tagline" data-reveal="fade">${esc(p.tagline)}</p>
      <dl class="p-meta mono" data-reveal="fade">
        <div><dt>Date</dt><dd>${esc(p.date)}</dd></div>
        <div><dt>Stack</dt><dd>${p.stack.map(esc).join(' · ')}</dd></div>
        <div><dt>Links</dt><dd class="p-links">${links}</dd></div>
      </dl>
      ${p.status ? `<p class="p-status mono"><span class="pulse" aria-hidden="true"></span>${esc(p.status)}</p>` : ''}
    </section>

    <section class="p-section container">
      <h2 class="p-section__label mono">The problem</h2>
      <div class="p-section__body"><p class="p-lede" data-reveal="fade">${esc(p.problem)}</p></div>
    </section>

    <section class="p-section container">
      <h2 class="p-section__label mono">By the numbers</h2>
      <div class="p-section__body">
        <ul class="p-stats" data-reveal="stagger">
          ${p.stats.map((s) => `<li><span class="display">${esc(s.value)}</span><span>${esc(s.label)}</span></li>`).join('')}
        </ul>
      </div>
    </section>

    <section class="p-section container">
      <h2 class="p-section__label mono">How it works</h2>
      <div class="p-section__body">
        <h3 class="p-sub">${esc(p.flowTitle)}</h3>
        <ol class="flow" data-reveal="stagger">
          ${p.flow
            .map(
              (f, n) => `
            <li class="flow__node">
              <span class="flow__n mono">${String(n + 1).padStart(2, '0')}</span>
              <h4 class="flow__name">${esc(f.name)}</h4>
              <p>${esc(f.text)}</p>
              <span class="flow__stat mono">${esc(f.stat)}</span>
            </li>`
            )
            .join('')}
        </ol>
      </div>
    </section>

    <section class="p-section container">
      <h2 class="p-section__label mono">What I built</h2>
      <div class="p-section__body">
        <ul class="p-list" data-reveal="stagger">${p.built.map((b) => `<li>${esc(b)}</li>`).join('')}</ul>
      </div>
    </section>

    ${
      p.next?.length
        ? `<section class="p-section container">
      <h2 class="p-section__label mono">What I'd do next</h2>
      <div class="p-section__body">
        <ul class="p-list p-list--next">${p.next.map((b) => `<li>${esc(b)}</li>`).join('')}</ul>
      </div>
    </section>`
        : ''
    }

    <a class="p-next container" href="${href(next.slug)}">
      <span class="mono">Next project →</span>
      <span class="p-next__title display">${esc(next.title)}</span>
    </a>
  `;
}
