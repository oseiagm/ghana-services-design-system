// Makes the browser icons from the coat of arms.
// Run it by hand after changing the coat of arms: pnpm icons. It needs Chromium, like the browser tests.
import { readFileSync, writeFileSync } from 'node:fs';
import { chromium } from 'playwright';
const at = (p) => new URL(`../${p}`, import.meta.url);
const pub = 'apps/docs/public/';
const browser = await chromium.launch();

// Icons: the coat of arms, trimmed to its edges and centred in a square.
const page = await browser.newPage({ viewport: { width: 720, height: 600 } });
const arms = readFileSync(at(`${pub}coat-of-arms.svg`), 'utf8');
await page.setContent(`<body style="margin:0">${arms}`);
const box = await page.evaluate(() => { const b = document.querySelector('svg').getBBox(); return { x: b.x, y: b.y, width: b.width, height: b.height }; });
const side = Math.ceil(Math.max(box.width, box.height)) + 4;
const view = [box.x - (side - box.width) / 2, box.y - (side - box.height) / 2, side, side].map((n) => Math.round(n)).join(' ');
const icon = arms.replace(/<svg([^>]*?) width="720" height="600"/, `<svg$1 viewBox="${view}"`);
if (!icon.includes(`viewBox="${view}"`)) throw new Error('Could not trim the coat of arms');
writeFileSync(at(`${pub}favicon.svg`), icon);
const src = `data:image/svg+xml;base64,${Buffer.from(icon).toString('base64')}`;
for (const [file, size, inner, background] of [['favicon-32.png', 32, 32, 'transparent'], ['apple-touch-icon.png', 180, 156, '#fff']]) {
  await page.setViewportSize({ width: size, height: size });
  await page.setContent(`<body style="margin:0;height:100vh;display:grid;place-items:center;background:${background}"><img width="${inner}" height="${inner}" src="${src}">`);
  await page.waitForFunction(() => document.images[0].complete);
  await page.screenshot({ path: at(`${pub}${file}`).pathname.replace(/^\/([A-Z]:)/i, '$1'), omitBackground: true });
}
await browser.close();
