// Checks every built page with axe, in light and dark, and that nothing scrolls sideways at 320px.
// Legacy mode skips the extra page axe opens to join results from iframes. No page here has an iframe, and the check below fails if one appears.
// The demos on their own are parts of a page, so they are checked against WCAG but not for having a main heading.
// node tests/smoke-pages.mjs <url> [light|dark|narrow|alone] [1/2]
import { browser as engine } from './browser.mjs';
import { AxeBuilder } from '@axe-core/playwright';
import { globSync } from 'node:fs';
const base = process.argv[2];
const only = process.argv[3];
const [share, shares] = (process.argv[4] ?? '1/1').split('/').map(Number);
const dist = new URL('../apps/docs/dist/', import.meta.url);
const paths = globSync('**/index.html', { cwd: dist }).map((p) => p.replaceAll('\\', '/').replace('index.html', '')).sort().filter((p) => p.startsWith('preview/') === (only === 'alone')).concat(only === 'alone' ? [] : 'no-such-page/').filter((_, i) => i % shares === share - 1);
const b = await engine.launch();
let failed = 0;
if (only === 'alone') {
  const queue = [...paths];
  await Promise.all(Array.from({ length: 2 }, async () => {
    const p = await (await b.newContext({ reducedMotion: 'reduce' })).newPage(); let errors = []; p.on('pageerror', (e) => errors.push(e.message));
    for (let path; (path = queue.shift()) !== undefined;) {
      errors = []; await p.setViewportSize({ width: 1280, height: 900 }); await p.goto(base + path); const problems = [];
      for (const colorScheme of ['light', 'dark']) {
        await p.emulateMedia({ colorScheme, reducedMotion: 'reduce' }); await p.waitForTimeout(50);
        const { violations } = await new AxeBuilder({ page: p }).setLegacyMode(true).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
        problems.push(...violations.map((v) => `${colorScheme} ${v.id}: ${v.nodes[0].html.slice(0, 160)}`));
      }
      await p.setViewportSize({ width: 320, height: 900 });
      if (await p.evaluate(() => document.documentElement.scrollWidth > innerWidth)) problems.push('too wide at 320px');
      if (!(await p.locator('.alone').innerHTML()).trim()) problems.push('empty');
      if (problems.length + errors.length) { failed++; console.log('FAIL', path, [...errors, ...problems].join('\n  ')); }
    }
  }));
  console.log('alone', paths.length, 'pages checked');
} else for (const mode of ['light', 'dark', 'narrow'].filter((m) => !only || m === only)) {
  const queue = [...paths];
  await Promise.all(Array.from({ length: 2 }, async () => {
    for (let path; (path = queue.shift()) !== undefined;) {
      const ctx = await b.newContext({ colorScheme: mode === 'dark' ? 'dark' : 'light', reducedMotion: 'reduce', viewport: { width: mode === 'narrow' ? 320 : 1280, height: 900 } });
      const p = await ctx.newPage();
      const errors = [];
      p.on('pageerror', (e) => errors.push(e.message));
      const res = await p.goto(base + path);
      const problems = [...errors];
      if (res.status() !== (path === 'no-such-page/' ? 404 : 200)) problems.push(`status ${res.status()}`);
      if (mode === 'narrow') {
        const over = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
        if (over > 0) problems.push(`${over}px too wide`);
        // iPhones zoom in when someone presses a field with text smaller than 16px.
        const small = await p.evaluate(() => [...document.querySelectorAll('input:not([type=checkbox], [type=radio], [type=file], [type=hidden]), select, textarea')].filter((e) => !e.closest('[inert]') && parseFloat(getComputedStyle(e).fontSize) < 16).map((e) => e.id || e.name));
        if (small.length) problems.push(`field text under 16px: ${small.join(', ')}`);
      } else {
        if (await p.locator('iframe').count()) problems.push('has an iframe: turn off legacy mode');
        const { violations } = await new AxeBuilder({ page: p }).options({ resultTypes: ['violations'] }).setLegacyMode(true).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice']).analyze();
        problems.push(...violations.map((v) => `${v.id}: ${v.nodes.slice(0, 2).map((n) => n.html.slice(0, 160)).join(' | ')}`));
      }
      if (problems.length) { failed++; console.log('FAIL', mode, path || 'home', problems.join('\n  ')); }
      await ctx.close();
    }
  }));
  console.log(mode, paths.length, 'pages checked');
}
await b.close();
process.exitCode = failed ? 1 : 0;
