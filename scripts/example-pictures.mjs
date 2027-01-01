// Takes the pictures on the Example services page: the top of each example's home page, in light and dark.
// The size has the shape of the cards, so nothing is cut off later.
// Run after changing how an example looks: pnpm build, serve the built site, then
// node scripts/example-pictures.mjs http://localhost:4321/ [dvla health]. Without names, it takes them all.
import { mkdirSync, readdirSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { chromium } from 'playwright';
const sharp = createRequire(new URL('../apps/docs/package.json', import.meta.url))('sharp');
const [base = 'http://localhost:4321/', ...only] = process.argv.slice(2), folder = 'apps/docs/src/assets/examples'; mkdirSync(folder, { recursive: true });
const keys = [...new Set([...readFileSync('apps/docs/src/lib/site.ts', 'utf8').matchAll(/path: '\/examples\/([\w-]+)\/'/g)].map((m) => m[1]))].filter((k) => !only.length || only.includes(k));
const jobs = keys.flatMap((key) => ['light', 'dark'].map((mode) => ({ key, mode })));
const browser = await chromium.launch(); let missed = 0;
async function take({ key, mode }) {
  const context = await browser.newContext({ viewport: { width: 1440, height: 810 }, colorScheme: mode, reducedMotion: 'reduce' });
  try {
    const page = await context.newPage(), got = await page.goto(`${base}examples/${key}/`, { timeout: 60000 });
    if (got?.status() !== 200) return false;
    await page.addStyleTag({ content: '.gs-cookie-banner, astro-dev-toolbar { display: none !important; }' });
    await page.evaluate(() => Promise.all([document.fonts.ready, ...[...document.images].filter((i) => i.getClientRects().length && i.getBoundingClientRect().top < innerHeight).map((i) => i.decode().catch(() => {}))]));
    await sharp(await page.screenshot()).webp({ quality: 84 }).toFile(`${folder}/${key}-${mode}.webp`);
    return true;
  } catch { return false; } finally { await context.close(); }
}
// A page can reload while it is being worked on, so each one gets three tries.
await Promise.all([0, 1, 2, 3].map(async () => { for (let job; (job = jobs.shift());) if (!(await take(job) || await take(job) || await take(job))) { console.log(`missed ${Object.values(job).join(' ')}`); missed++; } }));
await browser.close(); console.log(`${readdirSync(folder).length} pictures in ${folder}`); process.exitCode = missed ? 1 : 0;
