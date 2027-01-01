import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Set SITE_URL and BASE_PATH when deploying, for example BASE_PATH=/ghana-services-design-system
export default defineConfig({
  // Cloudflare sets WORKERS_CI when it builds the live website.
  site: process.env.SITE_URL ?? (process.env.WORKERS_CI ? 'https://gsds.oseiagm.com' : 'http://localhost:4321'),
  base: process.env.BASE_PATH ?? '/',
  trailingSlash: 'always',
  integrations: [sitemap({ filter: (page) => !/\/(examples|preview)\/.+/.test(page) })],
  // More effort takes many times longer for photos of the same size, and Cloudflare stops a build after 20 minutes.
  image: { service: { entrypoint: 'astro/assets/services/sharp', config: { avif: { effort: 1 }, webp: { effort: 2 } } } },
  markdown: { shikiConfig: { themes: { light: 'github-light-high-contrast', dark: 'github-dark-high-contrast' }, defaultColor: false } },
  // Scripts stay in their own files, so public/_headers can stop any script that is not ours.
  // The React components say which files need a browser. That is for Next.js, so nothing is lost here.
  vite: { build: { assetsInlineLimit: 0,  rolldownOptions: { onLog: (level, log, show) => { if (log.code !== 'MODULE_LEVEL_DIRECTIVE') show(level, log); } } } },
  devToolbar: { enabled: false },
});
