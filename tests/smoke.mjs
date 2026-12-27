import { chromium } from 'playwright';
import { AxeBuilder } from '@axe-core/playwright';
const base = process.argv[2];
const b = await chromium.launch();
for (const colorScheme of ['light', 'dark']) for (const path of ['', 'components/', 'components/button/']) {
  const ctx = await b.newContext({ colorScheme, reducedMotion: 'reduce' }); const p = await ctx.newPage();
  await p.goto(base + path);
  const r = await new AxeBuilder({ page: p }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice']).analyze();
  console.log(colorScheme, path || 'home', r.violations.length, JSON.stringify(r.violations.map((v) => [v.id, v.nodes.slice(0, 2).map((n) => n.html.slice(0, 140))])));
  await ctx.close();
}
const p = await (await b.newContext({ colorScheme: 'light' })).newPage(); await p.goto(base);
await p.fill('#phone', '+233 (0)24-000 0000'); await p.click('text=Check number'); console.log(await p.textContent('.result'));
await p.fill('#phone', '12'); await p.click('text=Check number'); console.log(await p.textContent('.result'), await p.getAttribute('#phone', 'aria-invalid'));
await p.click('[data-theme-toggle]'); await p.waitForTimeout(700); console.log('mode', await p.getAttribute('html', 'data-theme')); await p.reload(); console.log('after reload', await p.getAttribute('html', 'data-theme'), await p.locator('[data-theme-choice][value=dark]').isChecked());
await b.close();
