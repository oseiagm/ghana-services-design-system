import { chromium } from 'playwright';
import { AxeBuilder } from '@axe-core/playwright';
const base = process.argv[2];
const b = await chromium.launch();
for (const colorScheme of ['light', 'dark']) for (const path of ["", "credits/", "search/?q=button", 'components/', 'components/button/']) {
  const ctx = await b.newContext({ colorScheme, reducedMotion: 'reduce' }); const p = await ctx.newPage();
  await p.goto(base + path);
  const r = await new AxeBuilder({ page: p }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice']).analyze();
  console.log(colorScheme, path || 'home', r.violations.length, JSON.stringify(r.violations.map((v) => [v.id, v.nodes.slice(0, 2).map((n) => n.html.slice(0, 140))])));
  await ctx.close();
}
const p = await (await b.newContext({ colorScheme: 'light' })).newPage(); await p.goto(base);
await p.fill('#phone', '+233 (0)24-000 0000'); await p.click('text=Check number'); console.log(await p.textContent('.result'));
await p.fill('#phone', '12'); await p.click('text=Check number'); console.log(await p.textContent('.result'), await p.getAttribute('#phone', 'aria-invalid'));
await p.click('[data-theme-toggle]'); await p.waitForTimeout(700); console.log('mode', await p.getAttribute('html', 'data-theme')); await p.reload(); console.log('after reload', await p.getAttribute('html', 'data-theme'));

// axe cannot see focus states, so tab through each page and measure the focused text itself.
const lum = (c) => { const [r, g, bl] = c.map((v) => (v /= 255) <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4); return 0.2126 * r + 0.7152 * g + 0.0722 * bl; };
const contrast = (a, z) => { const [hi, lo] = [lum(a), lum(z)].sort((x, y) => y - x); return (hi + 0.05) / (lo + 0.05); };
for (const colorScheme of ['light', 'dark']) for (const [path, width] of [['', 1280], ['', 360], ['components/button/', 1280]]) {
  const q = await (await b.newContext({ colorScheme, viewport: { width, height: 900 }, reducedMotion: 'reduce' })).newPage();
  await q.goto(base + path);
  const bad = []; let count = 0;
  for (let i = 0; i < 80; i++) {
    await q.keyboard.press('Tab');
    const f = await q.evaluate(() => {
      const el = document.activeElement; if (!el || el === document.body) return null;
      let n = el; const rgb = (v) => v.match(/[\d.]+/g).map(Number);
      while (n && (rgb(getComputedStyle(n).backgroundColor)[3] ?? 1) === 0) n = n.parentElement;
      return { text: el.textContent.trim().slice(0, 30), fg: rgb(getComputedStyle(el).color).slice(0, 3), bg: n ? rgb(getComputedStyle(n).backgroundColor).slice(0, 3) : [255, 255, 255] };
    });
    if (!f) break; count++;
    if (f.text && contrast(f.fg, f.bg) < 4.5) bad.push(`${f.text} ${contrast(f.fg, f.bg).toFixed(1)}`);
  }
  console.log('focus', colorScheme, path || 'home', width, `${count} stops`, bad.length ? 'FAIL ' + bad.join('; ') : 'ok');
}
await b.close();
