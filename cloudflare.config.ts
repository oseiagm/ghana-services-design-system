import { defineConfig } from 'cf/config';

// Serves the built website, apps/docs/dist, as plain files. There is no server code.
export default defineConfig({
  worker: {
    name: 'ghana-services-design-system',
    compatibilityDate: '2026-12-01',
    assets: { htmlHandling: 'force-trailing-slash', notFoundHandling: '404-page' },
    workersDev: true,
  },
});
