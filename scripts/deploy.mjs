// Builds the website, checks its links and puts it on Cloudflare.
//   pnpm deploy:site            publish
//   pnpm deploy:site --dry-run  do everything except upload
import { execSync } from 'node:child_process';

// The public address, used in the sitemap and link previews. Change it when you add your own domain.
const SITE_URL = process.env.SITE_URL ?? 'https://ghana-services-design-system.cloudflareos-01eeeb.workers.dev';

const run = (command) => execSync(command, { stdio: 'inherit', env: { ...process.env, SITE_URL, BASE_PATH: '/' } });
try {
  run('pnpm build');
  run('node tests/links.mjs');
  run('pnpm test:unit');
  run(`pnpm exec cf deploy apps/docs/dist${process.argv.includes('--dry-run') ? ' --dry-run' : ''}`);
} catch (error) {
  console.error('\nStopped. The step above failed.');
  process.exitCode = error.status || 1;
}
