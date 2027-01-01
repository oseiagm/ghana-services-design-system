import { browser as engine, engine as engineName } from './browser.mjs';
import { AxeBuilder } from '@axe-core/playwright';
// node tests/smoke.mjs <url> [forms|focus|header|menu|parts]. Without a part, everything runs.
const base = process.argv[2];
const part = process.argv[3];
const check0 = (name, ok) => console.log(name, ok ? 'ok' : 'FAIL');
const runs = (name) => !part || part === name;
const b = await engine.launch();
if (runs('forms')) {
const p = await (await b.newContext({ colorScheme: 'light' })).newPage(); await p.goto(base);
await p.fill('#address', '12'); await p.click('text=Check address'); check0('home field explains an error', await p.getAttribute('#address', 'aria-invalid') === 'true' && (await p.textContent('.result')).length > 10);
await p.fill('#address', 'ga 1234567'); await p.click('text=Check address'); check0('home field accepts loose typing', await p.textContent('.result') === 'Saved as GA-123-4567' && await p.getAttribute('#address', 'aria-invalid') === null);
await p.click('[data-theme-toggle]'); await p.waitForTimeout(700); console.log('mode', await p.getAttribute('html', 'data-theme')); await p.reload(); console.log('after reload', await p.getAttribute('html', 'data-theme'));
}

// axe cannot see focus states, so tab through each page and measure the focused text itself.
const lum = (c) => { const [r, g, bl] = c.map((v) => (v /= 255) <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4); return 0.2126 * r + 0.7152 * g + 0.0722 * bl; };
const contrast = (a, z) => { const [hi, lo] = [lum(a), lum(z)].sort((x, y) => y - x); return (hi + 0.05) / (lo + 0.05); };
if (runs('focus')) for (const colorScheme of ['light', 'dark']) for (const [path, width] of [['', 1280], ['', 360], ['components/button/', 1280]]) {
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
// The menu bar leaves when scrolling down and returns when scrolling up, with room around its search button.
// It stays for the keyboard, and tabbing back to the top row brings that into view.
// The cookie banner is there too, so the page does not jump.
// The mode button is there, in its place and with the right words, before any of the page's own scripts arrive. A press changes the page at once.
if (runs('header')) await Promise.all(['', 'examples/dvla/'].flatMap((path) => ['light', 'dark'].map(async (colorScheme) => {
  const m = await (await b.newContext({ viewport: { width: 1280, height: 800 }, colorScheme })).newPage();
  let open; const gate = new Promise((done) => { open = done; });
  await m.route('**/*', async (route) => { if (route.request().resourceType() === 'script') await gate; await route.continue().catch(() => {}); });
  // Not fonts.ready: Firefox and Safari hold that back until the scripts arrive, and this check holds the scripts.
  const look = () => m.evaluate(() => { const e = document.querySelector('[data-theme-toggle]'), r = e.getBoundingClientRect(); return { left: Math.round(r.left), wide: r.width > 0, says: e.innerText.replace(/\s+/g, ' ').trim(), asks: Math.round(document.querySelector('.gs-cookie-banner')?.offsetHeight ?? -1) }; });
  await m.goto(base + path, { waitUntil: 'commit' }); await m.waitForSelector('footer', { state: 'attached' }); await m.waitForFunction(() => getComputedStyle(document.body).margin === '0px'); await m.evaluate(() => Promise.all([...document.fonts].filter((f) => f.status === 'loading').map((f) => f.loaded))); await m.waitForTimeout(300);
  const early = await look(); open(); await m.waitForLoadState('load'); await m.waitForTimeout(300); const late = await look();
  const fast = await m.evaluate(() => { const was = getComputedStyle(document.body).backgroundColor; document.querySelector('[data-theme-toggle]').click(); return getComputedStyle(document.body).backgroundColor !== was; });
  const word = colorScheme === 'dark' ? 'Light mode' : 'Dark mode';
  check0(`mode button before scripts, ${path || 'home'} ${colorScheme}`, early.wide && early.says.includes(word) && early.says === late.says && Math.abs(early.left - late.left) <= 4 && early.asks === late.asks && early.asks !== 0 && fast || console.log(early, late, fast));
})));

if (runs('header')) for (const width of [1280, 360]) {
  const m = await (await b.newContext({ viewport: { width, height: 800 }, reducedMotion: 'reduce' })).newPage(); await m.goto(base);
  const bar = () => m.evaluate(() => { const s = document.querySelector('[data-site]'), h = s.getBoundingClientRect(), f = s.querySelector('.mini-find').getBoundingClientRect(), row = [...s.querySelectorAll('.wide, .narrow')].find((e) => e.offsetParent).getBoundingClientRect(); return { bar: Math.round(h.bottom), above: Math.round(f.top - Math.max(row.top, 0)), below: Math.round(h.bottom - f.bottom) }; });
  const wheel = async (y) => { await m.mouse.wheel(0, y); await m.waitForTimeout(400); };
  await m.mouse.move(width / 2, 400);
  await wheel(1500); const down = await bar(); await wheel(-4); const nudge = await bar(); await wheel(-60); const up = await bar(); await wheel(200); const again = await bar();
  await m.keyboard.press('Tab'); await m.evaluate(() => document.querySelector('[data-theme-toggle]').focus({ preventScroll: true })); await m.waitForTimeout(300);
  const shown = await m.evaluate(() => document.querySelector('[data-theme-toggle]').getBoundingClientRect().top >= 0);
  const ok = down.bar <= 0 && nudge.bar <= 0 && up.bar >= 62 && up.bar <= 68 && up.above >= 8 && up.below >= 8 && again.bar <= 0 && shown;
  console.log('sticky', width, ok ? 'ok' : 'FAIL', JSON.stringify({ down, nudge, up, again, shown }));
}
// The drop-down menu: its arrow points up while it is open, Escape closes it and returns focus, clicking away closes it, and it passes axe when open.
if (runs('header')) for (const colorScheme of ['light', 'dark']) {
  const ctx = await b.newContext({ colorScheme, viewport: { width: 1280, height: 900 }, reducedMotion: 'reduce' }); const m = await ctx.newPage(); await m.goto(base);
  const open = () => m.locator('.wide [data-gs-menu]').evaluate((e) => e.open);
  const arrow = () => m.locator('.wide [data-gs-menu] > summary').evaluate((e) => [...e.querySelectorAll('.gs-icon')].filter((i) => i.getBoundingClientRect().width).map((i) => getComputedStyle(i).rotate).join());
  const arrows = [await arrow()]; await m.click('.wide [data-gs-menu] summary'); const opened = await open();
  const v = (await new AxeBuilder({ page: m }).include('header').analyze()).violations.map((x) => x.id);
  arrows.push(await arrow()); const turns = arrows.join(' ') === 'none 180deg';
  await m.keyboard.press('Escape'); const escaped = !(await open()) && await m.evaluate(() => document.activeElement.tagName === 'SUMMARY');
  await m.click('.wide [data-gs-menu] summary'); const inside = await m.evaluate(() => document.querySelector('.panel').getBoundingClientRect().bottom <= innerHeight); await m.mouse.click(640, 850); const away = inside && !(await open());
  console.log('menu', colorScheme, opened && turns && escaped && away && !v.length ? 'ok' : `FAIL ${JSON.stringify({ opened, arrows, escaped, away, v })}`);
}
// The phone menu: opens over the page, reaches every link by scrolling, closes by Escape, outside press and tabbing out.
if (runs('menu')) for (const [width, height, from] of [[360, 740, 0], [360, 740, 900], [320, 568, 900], [740, 360, 0]]) {
  const m = await (await b.newContext({ viewport: { width, height }, hasTouch: true, reducedMotion: 'reduce', colorScheme: from ? 'dark' : 'light' })).newPage(); await m.goto(base + 'components/tag/');
  if (from) { await m.mouse.move(100, 300); await m.mouse.wheel(0, from); await m.waitForTimeout(400); await m.mouse.wheel(0, -60); await m.waitForTimeout(400); }
  const toggle = m.locator('.narrow > summary'), menu = m.locator('.narrow > nav'); const open = () => menu.isVisible();
  const spot = () => m.evaluate(() => Math.round(document.querySelector('main').getBoundingClientRect().top)); const before = await spot();
  const at = await toggle.boundingBox(); await m.touchscreen.tap(at.x + 40, at.y + at.height / 2); await m.waitForTimeout(150); const r = { opened: await open(), says: (await toggle.innerText()).trim(), still: height < 500 || before === await spot() };
  await menu.locator('.more > summary').tap();
  const last = menu.locator('a').last(); await last.scrollIntoViewIfNeeded(); await m.waitForTimeout(150);
  r.reach = await last.evaluate((el) => { const q = el.getBoundingClientRect(); return el.contains(document.elementFromPoint(q.x + 20, q.y + q.height / 2)); }) && await open();
  r.count = await menu.locator('a').count();
  r.big = await menu.evaluate((n) => [...n.querySelectorAll('a, summary')].every((e) => e.getBoundingClientRect().height >= 44));
  r.wide = await m.evaluate(() => document.documentElement.scrollWidth <= innerWidth);
  r.axe = (await new AxeBuilder({ page: m }).include('header').analyze()).violations.map((x) => x.id).join();
  await m.keyboard.press('Escape'); r.escape = !(await open()) && await toggle.evaluate((e) => e === document.activeElement);
  if (height > 500) { await toggle.tap(); await m.evaluate(() => document.querySelector('main').click()); r.outside = !(await open()); }
  await toggle.tap(); await last.scrollIntoViewIfNeeded(); await last.focus(); await m.keyboard.press('Tab'); r.tabout = !(await open());
  await toggle.tap(); await menu.locator('a.row').first().tap(); await m.waitForURL('**/get-started/'); r.shutAfter = !(await open());
  const ok = r.opened && r.says === 'Close menu' && r.still && r.reach && r.count > 40 && r.big && r.wide && !r.axe && r.escape && r.outside !== false && r.tabout && r.shutAfter;
  console.log('phone menu', `${width}x${height} from ${from}`, ok ? 'ok' : 'FAIL', JSON.stringify(r));
}
// The name, mode switch and search share one row without touching, and the switch says what it does.
if (runs('menu')) for (const width of [1280, 800, 360, 320]) {
  const m = await (await b.newContext({ viewport: { width, height: 800 }, reducedMotion: 'reduce', colorScheme: 'light' })).newPage(); await m.goto(base);
  const button = m.getByRole('button', { name: 'Switch to dark mode' }); const named = await button.count() === 1;
  const r = await m.evaluate(() => { const box = (x) => document.querySelector(x).getBoundingClientRect(); const [name, mode, find] = ['.brand', '[data-theme-toggle]', '.find'].map(box); return { apart: name.right < mode.left && mode.right < find.right - 40 && mode.right <= box('.disc').left, big: mode.width >= 44 && mode.height >= 44, wide: document.documentElement.scrollWidth <= innerWidth, honest: !/official/i.test(document.querySelector('[data-site]').firstElementChild.textContent) }; });
  await button.click(); await m.waitForTimeout(300); const after = await m.getByRole('button', { name: 'Switch to light mode' }).count() === 1;
  console.log('top row', width, named && after && Object.values(r).every(Boolean) ? 'ok' : `FAIL ${JSON.stringify({ named, after, ...r })}`);
}
// Components with optional JavaScript, with it and without it.
if (runs('parts')) {
  const check = (name, ok, more) => console.log('part', name, ok ? 'ok' : `FAIL ${JSON.stringify(more ?? '')}`);
  const c = await b.newContext({ reducedMotion: 'reduce', viewport: { width: 1280, height: 900 } }); const m = await c.newPage();
  // Only Chromium lets a test read the clipboard. In the others, note what the page successfully copies.
  if (engineName === 'chromium') await c.grantPermissions(['clipboard-read', 'clipboard-write']);
  else await c.addInitScript(() => { const write = navigator.clipboard.writeText.bind(navigator.clipboard); let last = ''; navigator.clipboard.writeText = async (t) => { await write(t); last = t; }; navigator.clipboard.readText = async () => last; });
  await m.goto(base + 'components/notice/'); const demo = m.locator('[data-demo]').first();
  const copied = []; for (const tab of ['HTML', 'Astro', 'React', 'WordPress']) { await demo.getByRole('tab', { name: tab }).click(); await demo.getByRole('button', { name: `Copy ${tab}` }).click(); await demo.getByRole('button', { name: 'Copied' }).waitFor(); copied.push(await m.evaluate(() => navigator.clipboard.readText())); }
  check('copy code', copied[0].startsWith('<div class="gs-notice"') && copied[1].startsWith('---') && copied[2].startsWith("import { Notice } from '@gsds/react'") && copied[3].startsWith('<!-- wp:group'));
  // "On this page" follows the content and stops above previous and next, on long and short pages.
  const stops = []; await m.setViewportSize({ width: 1366, height: 900 });
  for (const path of ['components/button/', 'components/back-link/', 'patterns/mobile-money/', 'foundations/typography/']) { await m.goto(base + path); stops.push(await m.evaluate(async () => { const box = (x) => document.querySelector(x).getBoundingClientRect(); let worst = -1e9; for (let y = 0; y < document.body.scrollHeight; y += 150) { scrollTo(0, y); await new Promise(requestAnimationFrame); worst = Math.max(worst, box('.toc').bottom - box('.steps').top); } return Math.round(worst); })); }
  check('on this page stops above next', stops.every((x) => x <= 0), stops);
  // Every code block outside a demo has a language, a Copy button and room around the code.
  const blocks = []; for (const path of ['components/cookie-banner/', 'components/person-card/', 'get-started/html/', 'patterns/digital-address/']) { await m.goto(base + path); const all = await m.evaluate(() => { const pre = [...document.querySelectorAll('.astro-code')].filter((x) => !x.closest('.demo')); return pre.length > 0 && pre.every((x) => x.parentElement.matches('.snippet') && parseFloat(getComputedStyle(x).paddingLeft) >= 16); }); await m.locator('.snippet > button').first().click(); await m.waitForTimeout(100); blocks.push(all && await m.locator('.snippet > button').first().textContent() === 'Copied' && await m.evaluate(async () => (await navigator.clipboard.readText()).replace(/\s+/g, '') === document.querySelector('.snippet pre').textContent.replace(/\s+/g, ''))); }
  check('code blocks can be copied', blocks.every(Boolean), blocks);
  // Links that stand alone are underlined on hover. Links in a sentence always are.
  const line = (at) => at.evaluate((e) => getComputedStyle(e).textDecorationLine);
  const lone = {}; for (const [path, at] of [['tile/main', '.gs-tile a'], ['card/main', '.gs-card h2 a'], ['breadcrumbs/main', '.gs-breadcrumbs a'], ['news-list/main', '.gs-news-list a']]) { await m.goto(`${base}preview/${path}/`); const a = m.locator(at).first(); const rest = await line(a); await a.hover(); lone[path] = `${rest} ${await line(a)}`; await m.mouse.move(0, 0); }
  await m.goto(base + 'preview/phase-banner/main/'); const inText = await line(m.locator('.gs-phase-banner a').first());
  check('underlines wait for hover, except in text', Object.values(lone).every((x) => x === 'none underline') && inText === 'underline', { ...lone, inText });
  // The scroll header has the menu, the mode switch and search, and the switch works there.
  await m.goto(base + 'components/button/'); await m.mouse.move(600, 500); await m.mouse.wheel(0, 1600); await m.waitForTimeout(400); await m.mouse.wheel(0, -200); await m.waitForTimeout(500);
  const was = await m.getAttribute('html', 'data-mode'); await m.click('.mini-actions [data-theme-toggle]'); await m.waitForTimeout(300); const now = await m.getAttribute('html', 'data-mode');
  const row = await m.evaluate(() => { const [mode, find] = ['.mini-actions [data-theme-toggle]', '.mini-find'].map((x) => document.querySelector(x).getBoundingClientRect()); return mode.right <= find.left && mode.top >= 0 && find.top >= 0; });
  check('mode switch in the scroll header', was !== now && row, { was, now, row }); await m.click('.mini-actions [data-theme-toggle]');
  // The ministry header: menus open and close, one at a time, and the phone button turns into Close.
  {
  await m.goto(base + 'preview/header/main/'); const tops = m.locator('.gs-header__nav summary'); await tops.nth(0).click(); await tops.nth(1).click();
  const one = await m.evaluate(() => [...document.querySelectorAll('.gs-header__nav details')].map((d) => d.open).join()); await m.keyboard.press('Escape'); const shut = await m.locator('.gs-header__nav details[open]').count();
  await m.setViewportSize({ width: 360, height: 800 }); const btn = m.locator('.gs-header__menu'); const says = [(await btn.innerText()).trim()]; const level = await m.evaluate(() => { const [x, y] = ['.gs-header__brand', '.gs-header__menu'].map((q) => document.querySelector(q).getBoundingClientRect()); return x.right <= y.left && y.top < x.bottom; });
  await btn.click(); says.push((await btn.innerText()).trim(), await m.locator('.gs-header__search').isVisible()); await btn.click(); says.push((await btn.innerText()).trim(), await m.locator('.gs-header__nav').isVisible());
  check('ministry header', one === 'false,true' && shut === 0 && level && says.join() === 'Menu,Close,true,Menu,false', { one, shut, level, says });
  await m.goto(base + 'components/button/'); const side = m.locator('.side summary'); const label = [(await side.innerText()).trim()]; await side.click(); label.push((await side.innerText()).replace(/\s+/g, ' ').trim()); check('side menu says close', label.join() === 'Components,Components Close', label); await m.setViewportSize({ width: 1366, height: 900 });
  }
  // Every picture on the components page shows the whole part.
  for (const width of [1280, 800, 360]) {
    const w = await (await b.newContext({ viewport: { width, height: 900 }, reducedMotion: 'reduce' })).newPage(); await w.goto(base + 'components/'); await w.waitForFunction(() => document.querySelector('.part').style.zoom); await w.waitForTimeout(300);
    const cut = await w.evaluate(() => [...document.querySelectorAll('.sheet')].filter((s) => { const o = s.getBoundingClientRect(); const seen = [...s.querySelectorAll('.part *')].filter((e) => e.checkVisibility({ visibilityProperty: true, opacityProperty: true, contentVisibilityAuto: true })).map((e) => e.getBoundingClientRect()).filter((q) => q.width > 4 && q.height > 4); return !seen.length || seen.some((q) => q.left < o.left - 2 || q.right > o.right + 2 || q.top < o.top - 2 || q.bottom > o.bottom + 2); }).map((s) => s.closest('.art').parentElement.querySelector('.body h3').textContent));
    check(`pictures show the whole part ${width}`, !cut.length, cut); await w.close();
  }
  // Every region gets its share of the page pictures, and each caption leads to its story.
  {
    const list = (await (await fetch(base + 'sitemap-0.xml')).text()).match(/<loc>[^<]+/g).map((l) => new URL(l.slice(5)).pathname.slice(1)); const used = {}; let lost = 0; const pics = new Set();
    const stories = await (await fetch(base + 'places/')).text();
    for (const path of list) { const id = (await (await fetch(base + path)).text()).match(/class="caption"[^>]*href="[^"]*#([\w-]+)"/)?.[1]; if (id) { pics.add(id); const region = stories.slice(0, stories.indexOf(`id="${id}"`)).match(/id="region-[\w-]+/g)?.at(-1); if (!region) lost++; used[region] = (used[region] ?? 0) + 1; } }
    const n = Object.values(used); check('regions share the pictures', n.length === 16 && pics.size === 32 && Math.max(...n) - Math.min(...n) <= 1 && lost === 0, { used, lost, pics: pics.size });
  }
  // The picture shown when someone shares a link is there and is the size we say.
  await m.goto(base); const share = await m.evaluate(async () => { const at = (p) => document.querySelector(`meta[property="og:${p}"]`).content; const i = new Image(); i.src = new URL(at('image')).pathname; await i.decode(); return [i.naturalWidth, i.naturalHeight].join() === [at('image:width'), at('image:height')].join(); });
  check('share picture', share);
  // Each demo opens alone in a new tab.
  await m.goto(base + 'components/tabs/'); const [tab] = await Promise.all([c.waitForEvent('page'), m.locator('.tools a').first().click()]); await tab.waitForSelector('.gs-tabs[data-ready]');
  check('demo opens alone', tab.url().endsWith('/preview/tabs/main/') && await tab.locator('header, footer').count() === 0 && await tab.locator('.gs-tabs').count() === 1); await tab.close();
  // The preview button offers the mode the page is not in.
  await m.goto(base + 'components/notice/'); const look = m.locator('[data-preview-theme]').first(); const ground = () => m.evaluate(() => getComputedStyle(document.querySelector('[data-stage]')).backgroundColor);
  const toMode = async (mode) => { await m.evaluate((x) => { document.documentElement.dataset.theme = x; document.documentElement.dataset.mode = x; }, mode); await m.waitForTimeout(400); };
  const views = []; for (const mode of ['light', 'dark']) { await toMode(mode); const says = await look.textContent(); const before = await ground(); await look.click(); await m.waitForTimeout(400); views.push(says, before, await ground()); }
  await toMode('light'); const reset = await look.getAttribute('aria-pressed') === 'false' && await ground() === views[1];
  check('preview offers the other mode', views[0] === 'Dark preview' && views[3] === 'Light preview' && views[1] === views[5] && views[2] === views[4] && views[1] !== views[2] && reset, views);
  // Previous and next: every page in the menu can be reached by pressing Next from the first one.
  await m.goto(base + 'components/'); const walk = await m.evaluate(async () => { const page = async (path) => new DOMParser().parseFromString(await (await fetch(path)).text(), 'text/html'); const first = [...document.querySelectorAll('main a')].map((a) => a.pathname).find((x) => /components\/autocomplete\/$/.test(x)); const all = [...(await page(first)).querySelectorAll('.side a')].map((a) => a.getAttribute('href')); const seen = []; for (let at = all[0]; at && seen.length < 100; at = (await page(at)).querySelector('.steps [rel=next]')?.getAttribute('href')) seen.push(at); return { all, seen }; });
  check('next reaches every component', walk.all.length > 50 && walk.all.join() === walk.seen.join());
  await m.goto(base + 'components/tabs/');
  const chosen = () => m.locator('.stage .gs-tabs [aria-selected="true"]').textContent();
  await m.locator('.stage .gs-tabs [role="tab"]').first().focus(); await m.keyboard.press('ArrowRight');
  check('tabs arrow', await chosen() === 'Bank' && await m.locator('.stage .gs-tabs__panel:visible').count() === 1);
  await m.keyboard.press('End'); await m.keyboard.press('ArrowRight'); check('tabs wrap', await chosen() === 'Mobile money');
  await m.goto(base + 'components/button/');
  const marked = () => m.evaluate(() => [...document.querySelectorAll('.toc [aria-current]')].map((a) => a.hash).join());
  const all = await m.evaluate(() => [...document.querySelectorAll('.toc a')].map((a) => a.hash)); const followed = [await marked() === all[0]];
  for (const hash of all) { await m.click(`.toc a[href="${hash}"]`); await m.waitForTimeout(250); followed.push(await marked() === hash); }
  await m.evaluate(() => scrollTo(0, 0)); await m.waitForTimeout(250); followed.push(await marked() === all[0]);
  check(`on this page ${followed.map(Number).join('')}`, followed.every(Boolean));
  await m.goto(base + 'components/dialog/');
  const opener = m.locator('[commandfor="cancel-dialog"]').first(); await opener.click();
  const opened = await m.locator('#cancel-dialog').evaluate((d) => d.open && d.contains(document.activeElement));
  await m.keyboard.press('Escape');
  check('dialog', opened && !(await m.locator('#cancel-dialog').evaluate((d) => d.open)) && await opener.evaluate((e) => e === document.activeElement));
  await m.goto(base + 'components/textarea/'); await m.fill('#reason', 'x'.repeat(203));
  check('count', await m.locator('#reason ~ .gs-count').textContent() === 'You have 3 characters too many' && (await m.inputValue('#reason')).length === 203);
  await m.goto(base + 'components/error-summary/'); await m.click('.gs-error-summary a >> nth=1'); check('error link', await m.evaluate(() => document.activeElement.id === 'mobile'));
  // Newer components.
  await m.goto(base + 'components/password-input/'); await m.fill('#password', 'three random words'); await m.locator('[data-gs-password] button').first().click();
  const seen = await m.getAttribute('#password', 'type'); await m.locator('[data-gs-password] button').first().click(); check('password', seen === 'text' && await m.getAttribute('#password', 'type') === 'password');
  await m.goto(base + 'components/autocomplete/'); await m.locator('#region').pressSequentially('east'); const found = await m.locator('#region-list [role=option]').allTextContents();
  const listAxe = (await new AxeBuilder({ page: m }).include('.stage').analyze()).violations.map((v) => v.id);
  await m.keyboard.press('ArrowDown'); const pointed = await m.evaluate(() => document.getElementById(document.activeElement.getAttribute('aria-activedescendant'))?.textContent);
  await m.keyboard.press('Enter'); const sent = () => m.locator('#region-select').inputValue();
  check(`autocomplete keys ${found} ${listAxe}`, found.join() === 'Eastern,Bono East,North East,Upper East' && pointed === 'Eastern' && await sent() === 'Eastern' && !listAxe.length && await m.locator('#region-list').isHidden());
  await m.fill('#region', 'east'); check('autocomplete filters', (await m.locator('#region-list [role=option]').count()) === 4 && await sent() === '');
  await m.locator('#region-list [role=option]', { hasText: 'Upper East' }).click(); check('autocomplete mouse', await m.inputValue('#region') === 'Upper East' && await sent() === 'Upper East');
  await m.fill('#region', 'nowhere'); await m.keyboard.press('Tab'); check('autocomplete no match sends nothing', await sent() === '');
  await m.goto(base + 'components/password-input/'); const rule = m.locator('#new-password-rule'); await m.fill('#new-password', 'short'); const early = await rule.getAttribute('data-met'); await m.fill('#new-password', 'three random words'); check('password length', early === null && await rule.getAttribute('data-met') === '');
  await m.goto(base + 'components/share/'); await m.click('[data-gs-share] button'); await m.waitForTimeout(200);
  check('copy link', await m.evaluate(() => navigator.clipboard.readText()) === 'https://statsghana.gov.gh/' && (await m.textContent('[data-gs-share] button')).includes('Link copied'));
  await m.goto(base + 'components/account-menu/'); await m.click('.gs-account summary'); const signOut = m.getByRole('button', { name: 'Sign out' }); const menuOpen = await signOut.isVisible();
  const menuAxe = (await new AxeBuilder({ page: m }).include('.stage').analyze()).violations.map((v) => v.id); await signOut.focus(); await m.keyboard.press('Escape');
  check(`account menu ${menuAxe}`, menuOpen && !menuAxe.length && !(await signOut.isVisible()) && await m.evaluate(() => document.activeElement.tagName === 'SUMMARY'));
  await m.goto(base + 'components/filters/'); await m.focus('#topic-2'); await m.keyboard.press('Space'); check('filter by keyboard', await m.isChecked('#topic-2') && await m.locator('.gs-chip:has(#topic-2) .gs-icon').isVisible());
  await m.goto(base + 'components/'); const every = await m.locator('li[data-words]:visible').count(); await m.fill('#find', 'modal'); const one = await m.locator('li[data-words]:visible h3').allTextContents(); await m.waitForTimeout(500);
  const said = await m.textContent('[data-count]'); await m.fill('#find', 'zzz'); const none = await m.locator('[data-group]:visible').count(); await m.fill('#find', '');
  check(`find a component ${every} ${one} ${said}`, every > 50 && one.join() === 'Dialog' && said === '1 component' && none === 0 && await m.locator('li[data-words]:visible').count() === every);
  await m.route('https://www.google.com/**', (r) => r.fulfill({ contentType: 'text/html', body: 'weather' })); await m.goto(base + 'components/exit-this-page/'); await m.click('[data-gs-exit]'); await m.waitForURL('https://www.google.com/**'); await m.goBack().catch(() => {});
  check('exit skips the back button', !m.url().includes('exit-this-page'));
  await m.goto(base + 'components/header/'); await m.locator('[data-preview-width]').first().click(); await m.waitForTimeout(700);
  const nav = m.locator('.gs-header__nav').first(); const folded = !(await nav.isVisible()); await m.locator('.gs-header__menu').first().click(); const shown = await nav.isVisible(); await m.keyboard.press('Escape');
  check('header menu', folded && shown && !(await nav.isVisible()));
  // A whole form on an example website: wrong answers first, then through to the end.
  await m.setViewportSize({ width: 360, height: 800 }); await m.goto(base + 'examples/nita/complaint/'); await m.click('main >> text=Start now'); await m.waitForFunction(() => document.querySelector('[data-form]')?.noValidate);
  await m.click('text=Continue'); const empty = await m.locator('.gs-error-summary li').count();
  await m.fill('#what', 'The portal did not accept my invoice number.'); await m.click('text=Continue'); await m.waitForURL('**/your-details/'); await m.waitForFunction(() => document.querySelector('[data-form]')?.noValidate);
  await m.locator('label', { hasText: 'Phone me' }).click(); await m.fill('#phone', '123'); await m.click('text=Continue');
  check('form errors', empty === 1 && await m.locator('.gs-error-summary li').count() === 1 && (await m.title()).startsWith('Error: ') && await m.evaluate(() => document.activeElement.className.includes('gs-error-summary')));
  const bad = (await new AxeBuilder({ page: m }).analyze()).violations.map((v) => v.id); check(`form errors axe ${bad}`, !bad.length);
  await m.fill('#phone', '+233 24 111 1111'); await m.fill('#name', 'Kofi Mensah'); await m.click('text=Continue');
  await m.waitForURL('**/check/'); await m.waitForFunction(() => document.querySelector('.gs-summary-list').textContent.includes('Kofi')); const shownAnswers = await m.locator('.gs-summary-list').textContent();
  check('form answers', ['Kofi Mensah', '024 111 1111', 'my invoice number'].every((t) => shownAnswers.includes(t)) && !m.url().includes('Kofi'));
  await m.click('main >> text=Finish'); await m.waitForURL('**/done/'); await m.waitForTimeout(200); check('form done', await m.evaluate(() => sessionStorage.length === 0));
  // Cookies: asks once, remembers, and can be changed.
  await m.goto(base + 'examples/nita/'); const cookies = m.locator('.gs-cookie-banner');
  const asked = await cookies.isVisible() && !(await c.cookies()).some((k) => k.name === 'gs-nita-cookies');
  await m.click('text=Reject extra cookies'); const told = !(await cookies.isVisible()) && await m.evaluate(() => document.activeElement.tagName === 'MAIN' && document.querySelector('.gs-cookie-banner + [role=status]').textContent === 'You rejected extra cookies.');
  await m.reload(); await m.waitForTimeout(400);
  check('cookies asked once', asked && told && !(await cookies.isVisible()) && (await c.cookies()).some((k) => k.name === 'gs-nita-cookies' && k.value === 'no'));
  await m.goto(base + 'examples/nita/cookies/'); await m.waitForFunction(() => document.querySelector('[data-cookie-form] input:checked')); await m.locator('[data-cookie-form] input[value=yes]').check(); await m.click('text=Save my choice');
  check('cookies changed', (await c.cookies()).some((k) => k.name === 'gs-nita-cookies' && k.value === 'yes') && await m.locator('[data-saved]').isVisible());
  await m.goto(base + 'components/cookie-banner/'); await m.click('.stage >> text=Accept extra cookies'); const gone = !(await m.locator('.stage .gs-cookie-banner').isVisible()); await m.click('text=Show the banner again'); check('cookies preview saves nothing', gone && await m.locator('.stage .gs-cookie-banner').isVisible() && !(await c.cookies()).some((k) => k.name === 'gs-cookies'));
  const slow = await (await b.newContext({ javaScriptEnabled: false })).newPage(); await slow.goto(base + 'examples/nita/complaint/what-happened/'); await slow.click('text=Continue'); await slow.waitForTimeout(300);
  check('form without JS stops when empty', slow.url().endsWith('/what-happened/'));
  await slow.fill('#what', 'Kofi 024'); await slow.click('text=Continue'); await slow.waitForURL(/\/your-details\//);
  check('form without JS keeps answers out of the address', !/Kofi|024/.test(slow.url()));
  const plain = await (await b.newContext({ javaScriptEnabled: false, viewport: { width: 360, height: 800 } })).newPage();
  await plain.goto(base + 'components/tabs/'); check('tabs without JS', await plain.locator('.stage .gs-tabs__panel:visible').count() === 3);
  await plain.goto(base + 'components/autocomplete/'); check('autocomplete without JS', await plain.locator('select#region').isVisible());
  await plain.goto(base + 'components/header/'); check('header without JS', await plain.locator('.gs-header__nav').first().isVisible());
}
await b.close();
