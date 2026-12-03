import { defineConfig } from 'vite';
import { resolve, dirname } from 'node:path';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = dirname(fileURLToPath(import.meta.url));

// Tiny build-time include: <!-- @include topbar.html --> is replaced with partials/topbar.html.
// Keeps the shared header, menu and footer static HTML on every page without a framework.
function htmlPartials() {
  return {
    name: 'html-partials',
    transformIndexHtml: {
      order: 'pre',
      handler(html) {
        return html.replace(/<!--\s*@include\s+([\w./-]+)\s*-->/g, (_, file) =>
          readFileSync(resolve(root, 'partials', file), 'utf8')
        );
      },
    },
  };
}

const projectPages = ['appresearch', 'research-paper-intelligence', 'mystuff', 'postgres-assistant'];

export default defineConfig({
  base: '/',
  plugins: [htmlPartials()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(root, 'index.html'),
        ...Object.fromEntries(
          projectPages.map((slug) => [slug, resolve(root, `projects/${slug}.html`)])
        ),
      },
    },
  },
});
