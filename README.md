# monishsaii.github.io

Personal portfolio of Monish Sai S. It's a dark design with large type, built with Vite, vanilla JS, GSAP (ScrollTrigger) and Lenis.

## Run

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # output in dist/
npm run preview
```

## Where things live

| What | Where |
|---|---|
| Project content (cards and detail pages) | `src/data/projects.js` |
| Skills (marquee and grouped list) | `src/data/skills.js` |
| Shared header, menu and footer | `partials/*.html`, inserted at build time by the small plugin in `vite.config.js` |
| Motion modules | `src/modules/` |
| Design tokens (colours, type, spacing) | `src/styles/tokens.css` |

To add a project, add an entry to `projects.js`. Then copy one of the `projects/*.html` shells and give it the new `data-project` slug, and add the slug to `projectPages` in `vite.config.js`.

## Deploy

GitHub Pages builds and deploys the site through `.github/workflows/deploy.yml` on every push to `main`. In the repo settings, set Pages → Source to **GitHub Actions**. Name the repo `monishsaii.github.io` so the site is served at the root URL.
