import { defineConfig } from 'astro/config';

// Set SITE_URL and BASE_PATH when deploying, for example BASE_PATH=/ghana-services-design-system
export default defineConfig({
  site: process.env.SITE_URL ?? 'http://localhost:4321',
  base: process.env.BASE_PATH ?? '/',
  trailingSlash: 'always',
  devToolbar: { enabled: false },
});
