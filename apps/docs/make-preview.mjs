// Draws the picture people see when they share a link. Run from the top folder: node apps/docs/make-preview.mjs
import { readFileSync } from 'node:fs';
import { chromium } from 'playwright';
const data = (file, type) => `data:${type};base64,${readFileSync(file).toString('base64')}`;
const flag = readFileSync('apps/docs/src/components/Flag.astro', 'utf8').match(/<svg[\s\S]*?<\/svg>/)[0];
const html = `<style>
  @font-face { font-family: Okoh; src: url(${data('packages/font/dist/okoh.woff2', 'font/woff2')}); font-weight: 100 900; }
  * { margin: 0; box-sizing: border-box; } body { inline-size: 1200px; block-size: 630px; overflow: hidden; background: #006b3f; color: #fff; font-family: Okoh; }
  .photo { position: absolute; inset: 0 0 0 600px; background: #006b3f; opacity: 0.55; mask-image: linear-gradient(to right, transparent, #000 40%); }
  .photo div { block-size: 100%; background: url(${data('apps/docs/src/assets/photos/independence-arch.jpg', 'image/jpeg')}) 33% 0 / auto 740px; filter: grayscale(1) contrast(1.15); mix-blend-mode: luminosity; }
  main { position: absolute; inset: 76px; display: flex; flex-direction: column; justify-content: space-between; } svg { inline-size: 144px; border: 3px solid #fff; }
  h1 { font-size: 86px; font-weight: 700; letter-spacing: -0.04em; line-height: 1.04; } span { display: block; font-weight: 400; }
</style><div class="photo"><div></div></div><main>${flag}<h1>Ghana Services<span>Design System</span></h1></main>`;
const browser = await chromium.launch(); const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.setContent(html); await page.evaluate(() => document.fonts.ready); await page.waitForTimeout(200);
await page.screenshot({ path: 'apps/docs/public/share.jpg', type: 'jpeg', quality: 90 }); await browser.close();
