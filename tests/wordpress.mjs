// Checks the WordPress theme on a temporary site. Start one first: pnpm wordpress
import { AxeBuilder } from '@axe-core/playwright';
import { browser as engine } from './browser.mjs';
const base = process.argv[2]; const shots = process.argv[3];
const titles = { '': 'Say what your office does for people', 'services/': 'Services', 'services/get-a-permit/': 'Get a permit', 'documents/': 'Documents', 'contact/': 'Contact', 'all-parts/': 'All parts', 'news/': 'News', 'sample-news-story-1/': 'Sample news story 1', '?s=sample': 'Search results for: “sample”', 'nothing-here/': 'Page not found', 'documents/?gov=1': 'Documents' };
const pages = Object.keys(titles);
// The site answers before it has finished setting up, so wait for its real home page.
const ready = async () => { try { return (await (await fetch(base, { signal: AbortSignal.timeout(5000) })).text()).includes(titles['']); } catch { return false; } };
for (let n = 0; !(await ready()); n++) { if (n === 30) { console.log('FAIL the test site did not get ready'); process.exit(1); } await new Promise((r) => setTimeout(r, 1500)); }
const browser = await engine.launch(); let bad = 0;
const check = (name, ok, more = '') => { if (!ok) bad++; console.log(ok ? 'ok  ' : 'FAIL', name, ok ? '' : more); };
// Each page loads once, then is checked in light, dark and on a narrow phone.
const inspect = async (list) => {
  const context = await browser.newContext({ reducedMotion: 'reduce', viewport: { width: 1280, height: 800 } }); const page = await context.newPage();
  const errors = []; page.on('pageerror', (e) => errors.push(e.message));
  for (const path of list) {
    await page.goto(base + path, { timeout: 60000 }); await page.evaluate(() => document.fonts.ready);
    for (const [colorScheme, width] of [['light', 1280], ['dark', 1280], ['light', 320]]) {
      await page.setViewportSize({ width, height: 800 }); await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' }); await page.waitForTimeout(150);
      const { violations } = await new AxeBuilder({ page }).setLegacyMode().withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa', 'best-practice']).analyze();
      const wide = await page.evaluate(() => document.documentElement.scrollWidth > innerWidth); const h1 = (await page.locator('h1').allTextContents()).join(' + ').trim();
      check(`${colorScheme} ${width} /${path}`, !violations.length && !wide && !errors.length && h1 === titles[path], `wide: ${wide}; h1: ${h1}; ${errors} ${violations.map((v) => `${v.id}: ${v.nodes.slice(0, 2).map((n) => n.html.slice(0, 150)).join(' | ')}`).join('; ')}`);
      if (shots) await page.screenshot({ path: `${shots}/${colorScheme}-${width}-${path.replace(/\W+/g, '-') || 'home'}.png`, fullPage: true });
    }
  }
  await context.close();
};
const actions = async () => {
const c = await browser.newContext({ viewport: { width: 390, height: 800 } }); const p = await c.newPage();
await p.goto(base); check('no official banner off .gov.gh', await p.locator('.gs-official-banner').count() === 0);
await p.goto(`${base}documents/?gov=1`); check('official banner on .gov.gh', await p.locator('.gs-official-banner').count() === 1);
await p.goto(`${base}documents/`); check('file type and size', (await p.locator('.gs-download').textContent()).includes('PDF, 234 KB'));
await p.goto(`${base}services/get-a-permit/`); check('breadcrumbs', (await p.locator('.gs-breadcrumbs li').allTextContents()).join('/') === 'Home/Services/Get a permit');
await p.click('[data-mode-button]'); await p.reload(); check('dark mode is remembered', await p.evaluate(() => document.documentElement.dataset.theme === 'dark') && await p.locator('[data-mode-button]').textContent() === 'Switch to light mode');
await p.click('.gs-top .wp-block-navigation__responsive-container-open'); await p.waitForTimeout(500);
check('phone menu opens', await p.locator('.gs-top .is-menu-open').getByRole('link', { name: 'Contact' }).isVisible()); if (shots) await p.screenshot({ path: `${shots}/menu.png` });
await p.keyboard.press('Escape'); await p.waitForTimeout(300); check('phone menu closes', await p.locator('.gs-top .is-menu-open').count() === 0);
};
// The editor must accept every pattern and template as it is, with no "unexpected content" message.
const editor = async () => {
const e = await browser.newContext({ viewport: { width: 1400, height: 900 } }); const w = await e.newPage();
await w.goto(`${base}wp-login.php`); if (await w.locator('#user_login').count()) { await w.fill('#user_login', 'admin'); await w.fill('#user_pass', 'password'); await Promise.all([w.waitForURL('**/wp-admin/**', { timeout: 60000 }), w.click('#wp-submit')]); }
await w.goto(`${base}wp-admin/post-new.php?post_type=page`, { timeout: 60000 }); await w.waitForFunction(() => window.wp?.blocks?.getBlockTypes().length > 50, null, { timeout: 60000 });
const broken = await w.evaluate(async () => {
  const mine = (await wp.apiFetch({ path: '/wp/v2/block-patterns/patterns' })).filter((x) => x.name.startsWith('ghana-services/')).map((x) => [x.name, x.content]);
  const files = (await Promise.all(['templates', 'template-parts'].map((t) => wp.apiFetch({ path: `/wp/v2/${t}?context=edit` })))).flat().map((t) => [t.slug, t.content.raw]);
  const out = []; const walk = (name, list) => list.forEach((b) => { if (!b.isValid || b.name === 'core/missing') out.push(`${name}: ${b.name}`); walk(name, b.innerBlocks); });
  for (const [name, content] of [...mine, ...files]) walk(name, wp.blocks.parse(content));
  return { count: mine.length + files.length, out };
});
check(`editor accepts ${broken.count} patterns and templates`, broken.count >= 31 && !broken.out.length, broken.out.join(', '));
const s = await e.newPage(); await s.goto(`${base}wp-admin/themes.php?page=ghana-services-setup`, { timeout: 60000 });
const before = await s.locator('.gs-check--fix').allTextContents();
check('setup finds sample text and empty links', before.some((x) => x.includes('sample text')) && before.some((x) => x.includes('links that go nowhere')), before.join(' | '));
await s.getByRole('button', { name: 'Add the starter pages' }).click(); await s.waitForURL(/added=/, { timeout: 60000 });
const added = await s.locator('.notice-success').textContent(); await s.getByRole('button', { name: 'Add the starter pages' }).click(); await s.waitForURL(/added=0/, { timeout: 60000 });
check('starter pages are added once', /2 pages/.test(added), added);
if (shots) await s.screenshot({ path: `${shots}/setup.png`, fullPage: true });
const html = `<p><a class="gs-button" href="/contact/">Start now</a></p><div class="gs-tabs" data-gs-tabs="Ways to pay"><ul class="gs-tabs__list"><li><a href="#one">One</a></li><li><a href="#two">Two</a></li></ul><div class="gs-tabs__panel" id="one"><p>First</p></div><div class="gs-tabs__panel" id="two"><p>Second</p></div></div>`;
const link = await w.evaluate((content) => wp.apiFetch({ path: '/wp/v2/pages', method: 'POST', data: { title: 'Pasted', status: 'publish', content: `<!-- wp:html -->${content}<!-- /wp:html -->` } }).then((x) => x.link), html);
await s.goto(link, { timeout: 60000 }); await s.waitForSelector('.gs-tabs[data-ready]', { timeout: 10000 }).catch(() => {});
check('pasted HTML looks and works right', await s.evaluate(() => { const b = getComputedStyle(document.querySelector('a.gs-button')); return b.color === 'rgb(255, 255, 255)' && b.backgroundColor === 'rgb(0, 107, 63)' && b.textDecorationLine === 'none'; }) && await s.locator('.gs-tabs__panel:visible').count() === 1);
if (shots) {
  await w.screenshot({ path: `${shots}/starter.png` });
  await w.getByRole('dialog').getByRole('button', { name: 'Close' }).click({ timeout: 10000 }).catch(() => {});
  await w.evaluate(async () => { const all = await wp.apiFetch({ path: '/wp/v2/block-patterns/patterns' }); wp.data.dispatch('core/preferences').set('core/edit-post', 'welcomeGuide', false); wp.data.dispatch('core/block-editor').resetBlocks(wp.blocks.parse(all.find((x) => x.name === 'ghana-services/page-service').content)); });
  await w.keyboard.press('Escape'); await w.waitForTimeout(3000); await w.screenshot({ path: `${shots}/editor.png` });
}
};
// The ministry headers and footer, put in place the way the editor does it. Runs last, because it changes every page.
const ministry = async () => {
  const c = await browser.newContext({ viewport: { width: 1280, height: 900 }, reducedMotion: 'reduce' }); const w = await c.newPage();
  await w.goto(`${base}wp-login.php`); if (await w.locator('#user_login').count()) { await w.fill('#user_login', 'admin'); await w.fill('#user_pass', 'password'); await Promise.all([w.waitForURL('**/wp-admin/**', { timeout: 60000 }), w.click('#wp-submit')]); }
  await w.goto(`${base}wp-admin/post-new.php?post_type=page`, { timeout: 60000 }); await w.waitForFunction(() => window.wp?.apiFetch, null, { timeout: 60000 });
  // A plain square stands in for the crest.
  await w.evaluate(async () => { const k = Object.assign(document.createElement('canvas'), { width: 144, height: 144 }); const g = k.getContext('2d'); g.fillStyle = '#8a6d00'; g.arc(72, 72, 70, 0, 7); g.fill(); const body = new FormData(); body.append('file', await new Promise((r) => k.toBlob(r)), 'crest.png'); const m = await wp.apiFetch({ path: '/wp/v2/media', method: 'POST', body }); await wp.apiFetch({ path: '/wp/v2/settings', method: 'POST', data: { site_logo: m.id, title: 'Ministry of Examples' } }); });
  for (const tone of ['white', 'gold']) {
    await w.evaluate(async (tone) => { const all = await wp.apiFetch({ path: '/wp/v2/block-patterns/patterns' }); for (const [part, name] of [['header', `header-${tone}`], ['footer', 'footer-ministry']]) await wp.apiFetch({ path: `/wp/v2/template-parts/ghana-services//${part}`, method: 'POST', data: { content: all.find((x) => x.name === `ghana-services/${name}`).content } }); }, tone);
    const v = await (await browser.newContext({ reducedMotion: 'reduce' })).newPage(); await v.goto(base); await v.evaluate(() => document.fonts.ready);
    for (const [colorScheme, width] of [['light', 1280], ['dark', 1280], ['light', 320]]) {
      await v.setViewportSize({ width, height: 900 }); await v.emulateMedia({ colorScheme, reducedMotion: 'reduce' }); await v.waitForTimeout(150);
      const { violations } = await new AxeBuilder({ page: v }).setLegacyMode().withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa', 'best-practice']).analyze(); const wide = await v.evaluate(() => document.documentElement.scrollWidth > innerWidth);
      check(`ministry ${tone} ${colorScheme} ${width}`, !violations.length && !wide && await v.locator('.gs-top--band .wp-block-site-logo img').isVisible() && await v.locator('.gs-bottom--ministry').isVisible(), `wide: ${wide}; ${violations.map((x) => `${x.id}: ${x.nodes.slice(0, 2).map((n) => n.html.slice(0, 150)).join(' | ')}`).join('; ')}`);
      if (shots) await v.screenshot({ path: `${shots}/ministry-${tone}-${colorScheme}-${width}.png`, fullPage: true });
    }
  }
};
const only = process.env.PART; // PART=main or PART=ministry runs half of the checks. The ministry half goes second.
if (only !== 'ministry') await Promise.all([inspect(pages.slice(0, 6)), inspect(pages.slice(6)), actions(), editor()]);
if (only !== 'main') await ministry();
await browser.close(); process.exit(bad ? 1 : 0);
