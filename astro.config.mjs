// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

import { SITE } from './src/data/site.ts';

/**
 * Static output only — this deploys to GitHub Pages, which serves plain files.
 *
 * `site` must be the real production origin: Astro uses it to build absolute
 * URLs for the sitemap and for canonical and Open Graph tags. `base` stays at
 * the default '/' because this is a GitHub *user* site served from the domain
 * root, not a project site served from a subpath.
 *
 * No UI framework integration is installed. Every interactive element here —
 * the theme toggle, the mobile menu, the hero structure, copy-to-clipboard — is a
 * handful of lines of DOM code. Adding React would ship a runtime to render
 * text that never changes.
 */
export default defineConfig({
  site: SITE.url,
  output: 'static',
  trailingSlash: 'ignore',
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/resume'),
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
  build: {
    // Emit `/about/index.html` rather than `/about.html` so URLs resolve with or
    // without a trailing slash on GitHub Pages' static file server.
    format: 'directory',
    inlineStylesheets: 'auto',
  },
  devToolbar: {
    enabled: false,
  },
});
