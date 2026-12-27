import { defineConfig } from 'cf/config';

// Serves the built website, apps/docs/dist, as plain files. There is no server code.
export default defineConfig({
  worker: {
    name: 'ghana-services-design-system',
    compatibilityDate: '2026-12-01',
    assets: { htmlHandling: 'force-trailing-slash', notFoundHandling: '404-page' },
    // The public address. Deploying creates its DNS record and certificate.
    domains: ['gsds.oseiagm.com'],
    workersDev: false,
    previewUrls: false,
  },
});
