// Makes the browser icons and the preview image that shows when someone shares a link.
// Run it by hand after changing them: node scripts/images.mjs. It needs Chromium, like the browser tests.
import { readFileSync, writeFileSync } from 'node:fs';
import { chromium } from 'playwright';
const at = (p) => new URL(`../${p}`, import.meta.url);
const data = (p, type) => `data:${type};base64,${readFileSync(at(p)).toString('base64')}`;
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

// Preview image, 1200 by 630. The words are large because most people see it small, in a chat.
await page.setViewportSize({ width: 1200, height: 630 });
await page.setContent(`<style>
  @font-face { font-family: Okoh; src: url(${data('packages/font/dist/okoh.woff2', 'font/woff2')}); font-weight: 400 700; }
  body { margin: 0; width: 1200px; height: 630px; display: grid; grid-template-columns: 730px 1fr; background: #006b3f; color: #fff; font-family: Okoh; overflow: hidden; }
  .text { position: relative; display: flex; flex-direction: column; justify-content: center; padding-left: 72px; }
  h1 { margin: 0; font-size: 92px; line-height: 1; letter-spacing: -0.04em; font-weight: 700; } h1 span { display: block; font-weight: 400; }
  p { margin: 34px 0 0; max-width: 15.5em; font-size: 35px; line-height: 1.32; letter-spacing: -0.01em; text-wrap: balance; }
  .photo { background: url(${data('apps/docs/src/assets/photos/independence-arch.jpg', 'image/jpeg')}) 50% 30% / cover; }
  .band { position: absolute; inset: auto 0 0; height: 18px; background: #fcd116; }
</style><div class="text"><h1>Ghana Services <span>Design System</span></h1><p>Components, patterns and guidance for public services that work for everyone</p></div><div class="photo"></div><div class="band"></div>`);
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(400);
writeFileSync(at(`${pub}preview.jpg`), await page.screenshot({ type: 'jpeg', quality: 86 }));
await browser.close();
