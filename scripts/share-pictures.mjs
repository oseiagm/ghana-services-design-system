// Draws the pictures people see when they share a link: one for the home page and one for every other page.
// Run after adding, renaming or reordering pages: pnpm build && pnpm share && pnpm build
import { mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { chromium } from 'playwright';
import { currentPages, slugOf } from './share-list.mjs';
const places = Object.fromEntries(JSON.parse(readFileSync('apps/docs/src/lib/places.json', 'utf8')).map((p) => [p.id, p]));
const flag = readFileSync('apps/docs/src/components/Flag.astro', 'utf8').match(/<svg[\s\S]*?<\/svg>/)[0];
const escape = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const files = { '/okoh.woff2': 'packages/font/dist/okoh.woff2', '/arch.jpg': 'apps/docs/src/assets/photos/independence-arch.jpg' };
const css = `
  @font-face { font-family: Okoh; src: url(/okoh.woff2); font-weight: 100 900; }
  * { margin: 0; box-sizing: border-box; } body { inline-size: 1200px; block-size: 630px; overflow: hidden; background: #006b3f; color: #fff; font-family: Okoh; }
  .photo { position: absolute; inset: 0 0 0 600px; background: #006b3f; opacity: 0.55; mask-image: linear-gradient(to right, transparent, #000 40%); }
  img { display: block; inline-size: 100%; block-size: 100%; object-fit: cover; filter: grayscale(1) contrast(1.15); mix-blend-mode: luminosity; } .arch img { inline-size: auto; block-size: 740px; max-inline-size: none; translate: -127px 0; } .arch { overflow: hidden; }
  main { position: absolute; inset: 76px; display: flex; flex-direction: column; justify-content: space-between; } svg { flex: none; inline-size: 144px; border: 3px solid #fff; }
  h1 { max-inline-size: 640px; font-size: 100px; font-weight: 700; letter-spacing: -0.04em; line-height: 1.04; text-wrap: balance; } span { font-weight: 400; } h1 span { display: block; }
  .home h1 { font-size: 86px; } .brand { display: flex; align-items: center; gap: 26px; font-size: 38px; font-weight: 700; letter-spacing: -0.03em; line-height: 1.12; } .brand svg { inline-size: 120px; } .brand span { display: block; }`;
const draw = ({ title, place }) => `<!doctype html><style>${css}</style><div class="photo ${place ? '' : 'arch'}"><img src="/${place ?? 'arch'}.jpg" style="object-position:${places[place]?.position ?? '50% 0'}"></div>${title
  ? `<main><div class="brand">${flag}<p>Ghana Services<span>Design System</span></p></div><h1>${escape(title)}</h1></main>`
  : `<main class="home">${flag}<h1>Ghana Services<span>Design System</span></h1></main>`}`;

const folder = 'apps/docs/public/share'; const pages = currentPages(); const jobs = [...pages, { path: '/', title: '' }];
mkdirSync(folder, { recursive: true });
const browser = await chromium.launch(); const context = await browser.newContext({ viewport: { width: 1200, height: 630 } });
await context.route('**/*', (route) => { const { pathname, searchParams } = new URL(route.request().url()); if (pathname === '/') return route.fulfill({ contentType: 'text/html; charset=utf-8', body: draw(jobs[searchParams.get('n')]) }); const id = pathname.slice(1, -4); return places[id] || files[pathname] ? route.fulfill({ path: files[pathname] ?? `apps/docs/src/assets/places/${id}.jpg` }) : route.abort(); });
let next = 0;
await Promise.all([1, 2, 3, 4].map(async () => {
  const page = await context.newPage();
  while (next < jobs.length) {
    const n = next++; const job = jobs[n]; await page.goto(`http://share.test/?n=${n}`); await page.evaluate(() => document.fonts.ready);
    // Long words get smaller until they fit beside the photograph.
    await page.evaluate(() => { const h = document.querySelector('h1'); for (let size = 100; size > 56 && (h.scrollWidth > h.clientWidth || h.offsetHeight > 330); size -= 4) h.style.fontSize = `${size}px`; });
    await page.screenshot({ path: job.title ? `${folder}/${slugOf(job.path)}.jpg` : 'apps/docs/public/share.jpg', type: 'jpeg', quality: 82 });
  }
}));
await browser.close();
const keep = new Set(pages.map((p) => `${slugOf(p.path)}.jpg`)); for (const f of readdirSync(folder)) if (!keep.has(f)) rmSync(`${folder}/${f}`);
writeFileSync('apps/docs/src/lib/share.json', JSON.stringify(Object.fromEntries(pages.map((p) => [slugOf(p.path), { title: p.title, place: p.place }])), null, 1) + '\n');
console.log(`${jobs.length} pictures drawn`);
