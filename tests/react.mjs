// Checks that the React components behave like the ones on every other page, and the things only React pages do.
// node tests/react.mjs <url> [parts|cases|example]. Without a part, everything runs.
import { browser as engine, engine as engineName } from './browser.mjs';
import { AxeBuilder } from '@axe-core/playwright';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
const base = process.argv[2];
const runs = (part) => !process.argv[3] || process.argv[3] === part;
const check = (name, ok, more) => console.log('react', name, ok ? 'ok' : `FAIL ${JSON.stringify(more ?? '')}`);
const b = await engine.launch();
const problems = [];
const open = async (options = {}) => {
  const c = await b.newContext({ reducedMotion: 'reduce', viewport: { width: 1280, height: 900 }, ...options });
  if (engineName === 'chromium') await c.grantPermissions(['clipboard-read', 'clipboard-write']);
  else await c.addInitScript(() => { let last = ''; navigator.clipboard.writeText = async (t) => { last = t; }; navigator.clipboard.readText = async () => last; });
  await c.route('https://www.google.com/**', (r) => r.fulfill({ contentType: 'text/html', body: 'weather' }));
  const m = await c.newPage(); m.setDefaultTimeout(8000);
  // React reports HTML that does not match, missing keys and other mistakes in the console.
  m.on('pageerror', (e) => problems.push(`${m.url()} ${e.message}`));
  m.on('console', (e) => { if (e.type() === 'error') problems.push(`${m.url()} ${e.text().slice(0, 300)}`); });
  return m;
};
const axe = async (m, at) => (await new AxeBuilder({ page: m }).include(at).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze()).violations.map((v) => v.id);
const focused = (m) => m.evaluate(() => document.activeElement.id || document.activeElement.className || document.activeElement.tagName);

if (runs('parts')) {
  const m = await open();
  const go = async (path) => { await m.goto(`${base}preview/react/${path}/`); await m.waitForFunction(() => Object.keys(document.querySelector('[data-react-demo]') ?? {}).some((k) => k.startsWith('__reactContainer'))); await m.waitForTimeout(100); };
  await go('tabs/main');
  const chosen = () => m.locator('[role=tab][aria-selected=true]').textContent();
  await m.locator('[role=tab]').first().focus(); await m.keyboard.press('ArrowRight');
  const bank = await chosen() === 'Bank' && await m.locator('.gs-tabs__panel:visible').count() === 1 && await focused(m) === 'bank-tab';
  await m.keyboard.press('End'); await m.keyboard.press('ArrowRight'); const wrapped = await chosen(); await m.click('text=Bank');
  check('tabs', bank && wrapped === 'Mobile money' && await chosen() === 'Bank' && !(await axe(m, '.gs-tabs')).length, { bank, wrapped });
  await go('dialog/main');
  const opener = m.locator('[commandfor="cancel-dialog"]').first(); await opener.click();
  const opened = await m.locator('#cancel-dialog').evaluate((d) => d.open && d.contains(document.activeElement)); await m.keyboard.press('Escape');
  const back = await opener.evaluate((e) => e === document.activeElement); await opener.click(); await m.click('text=Keep application');
  check('dialog', opened && back && !(await m.locator('#cancel-dialog').evaluate((d) => d.open)) && await opener.evaluate((e) => e === document.activeElement), { opened, back });
  await go('textarea/count'); const start = await m.locator('.gs-count').textContent(); await m.fill('#reason', 'x'.repeat(203)); await m.waitForTimeout(1200);
  check('count', start === 'You have 200 characters left' && await m.locator('.gs-count').textContent() === 'You have 3 characters too many' && await m.getAttribute('.gs-count', 'data-over') === '' && await m.textContent('[role=status]') === 'You have 3 characters too many' && (await m.inputValue('#reason')).length === 203);
  await go('error-summary/main'); await m.click('.gs-error-summary a >> nth=1'); check('error link', await focused(m) === 'mobile');
  await go('password-input/new'); const show = m.getByRole('button', { name: 'Show password' }); await m.fill('#new-password', 'short');
  const early = await m.getAttribute('#new-password-rule', 'data-met'); await m.fill('#new-password', 'three random words'); await show.click();
  const seen = await m.getAttribute('#new-password', 'type'); const heard = await m.textContent('[role=status]'); await m.getByRole('button', { name: 'Hide password' }).click();
  check('password', early === null && await m.getAttribute('#new-password-rule', 'data-met') === '' && seen === 'text' && heard === 'Your password is showing' && await m.getAttribute('#new-password', 'type') === 'password' && await m.inputValue('#new-password') === 'three random words', { early, seen, heard });
  await go('autocomplete/main'); await m.locator('#region').pressSequentially('east');
  const options = m.locator('#region-list [role=option]'); const found = await options.allTextContents(); const listAxe = await axe(m, '.gs-autocomplete');
  await m.keyboard.press('ArrowDown'); const pointed = await m.evaluate(() => document.getElementById(document.activeElement.getAttribute('aria-activedescendant'))?.textContent); await m.keyboard.press('Enter');
  const sent = () => m.inputValue('#region-select');
  check('autocomplete keys', found.join() === 'Eastern,Bono East,North East,Upper East' && pointed === 'Eastern' && await sent() === 'Eastern' && await m.inputValue('#region') === 'Eastern' && !listAxe.length && await m.locator('#region-list').isHidden(), { found, pointed, listAxe });
  await m.fill('#region', 'east'); const four = await options.count() === 4 && await sent() === ''; await options.filter({ hasText: 'Upper East' }).click();
  check('autocomplete mouse', four && await m.inputValue('#region') === 'Upper East' && await sent() === 'Upper East' && await focused(m) === 'region');
  await m.fill('#region', 'nowhere'); await m.waitForTimeout(900); const none = await m.textContent('[role=status]'); await m.keyboard.press('Tab'); const empty = await sent();
  await m.fill('#region', 'volta'); await m.keyboard.press('Tab'); check('autocomplete leaving', empty === '' && none.startsWith('Nothing matches') && await sent() === 'Volta' && await m.inputValue('#region') === 'Volta', { empty, none });
  await go('share/main'); await m.click('text=Copy link'); await m.getByRole('button', { name: 'Link copied' }).waitFor(); check('copy link', await m.evaluate(() => navigator.clipboard.readText()) === 'https://example.com/market-permit/');
  await go('account-menu/main'); await m.click('.gs-account summary'); const out = m.getByRole('button', { name: 'Sign out' }); const menuOpen = await out.isVisible(); const menuAxe = await axe(m, '.gs-account'); await out.focus(); await m.keyboard.press('Escape');
  const escaped = !(await out.isVisible()) && await focused(m) === 'SUMMARY'; await m.click('.gs-account summary'); await m.mouse.click(600, 700);
  check('account menu', menuOpen && !menuAxe.length && escaped && !(await out.isVisible()), { menuOpen, menuAxe, escaped });
  await go('filters/main'); await m.focus('#topic-2'); await m.keyboard.press('Space'); check('filter by keyboard', await m.isChecked('#topic-2') && await m.isChecked('#topic'));
  await go('header/main'); const tops = m.locator('.gs-header__nav summary'); await tops.nth(0).click(); await tops.nth(1).click();
  const one = await m.evaluate(() => [...document.querySelectorAll('.gs-header__nav details')].map((d) => d.open).join()); await m.keyboard.press('Escape'); const shut = await m.locator('.gs-header__nav details[open]').count();
  await m.setViewportSize({ width: 360, height: 800 }); const btn = m.locator('.gs-header__menu'); const nav = m.locator('.gs-header__nav'); const says = [(await btn.innerText()).trim(), await nav.isVisible()];
  await btn.click(); says.push((await btn.innerText()).trim(), await nav.isVisible(), await btn.getAttribute('aria-expanded')); await m.keyboard.press('Escape'); says.push(await nav.isVisible(), await focused(m)); await btn.click(); await m.click('text=News'); says.push(await nav.isVisible());
  check('header', one === 'false,true' && shut === 0 && says.join() === 'Menu,false,Close,true,true,false,gs-header__menu,false', { one, shut, says }); await m.setViewportSize({ width: 1280, height: 900 });
  await go('cookie-banner/main'); await m.click('text=Accept extra cookies'); check('cookies preview saves nothing', !(await m.locator('.gs-cookie-banner').isVisible()) && await m.textContent('[role=status]') === 'You accepted extra cookies.' && !(await m.context().cookies()).some((k) => k.name === 'gs-cookies'));
  await go('exit-this-page/main'); await m.click('[data-gs-exit]'); await m.waitForURL('https://www.google.com/**'); await m.goBack().catch(() => {}); check('exit skips the back button', !m.url().includes('exit-this-page'));
  const plain = await open({ javaScriptEnabled: false }); await plain.goto(base + 'preview/react/tabs/main/'); const three = await plain.locator('.gs-tabs__panel:visible').count(); await plain.goto(base + 'preview/react/autocomplete/main/'); const list = await plain.locator('select#region').isVisible(); await plain.goto(base + 'preview/react/header/main/');
  check('works without JS', three === 3 && list && await plain.locator('.gs-header__nav').isVisible());
}

if (runs('cases')) {
  const esbuild = createRequire(new URL('../packages/react/package.json', import.meta.url))('esbuild');
  const { outputFiles } = await esbuild.build({ entryPoints: [fileURLToPath(new URL('react-cases.jsx', import.meta.url))], bundle: true, write: false, format: 'esm', jsx: 'automatic', jsxDev: true, define: { 'process.env.NODE_ENV': '"development"' }, nodePaths: [fileURLToPath(new URL('../packages/react/node_modules', import.meta.url))], alias: { '@gsds/react': fileURLToPath(new URL('../packages/react/dist/index.js', import.meta.url)) } });
  const m = await open();
  await m.route('**/react-cases/', (r) => r.fulfill({ contentType: 'text/html', body: `<!doctype html><html lang="en"><title>Cases</title><link rel="stylesheet" href="/download/gs.min.css"><body><div id="root"></div><script type="module">${outputFiles[0].text.replaceAll('</script', '<\\/script')}</script></body></html>` }));
  await m.goto(new URL('react-cases/', base).href); await m.waitForSelector('#parts');
  const state = async () => JSON.parse(await m.textContent('#state'));
  check('summary takes focus', await focused(m) === 'gs-error-summary');
  await m.click('#again'); check('drawing again leaves focus alone', !['gs-error-summary', 'name'].includes(await focused(m))); // Safari does not focus a button when it is clicked.
  await m.click('#focus'); check('ref reaches the field', await focused(m) === 'name');
  await m.click('text=Reject extra cookies'); check('cookies are saved', (await m.context().cookies()).some((k) => k.name === 'case-cookies' && k.value === 'no'));
  await m.fill('#name', 'Kofi'); await m.fill('#why', 'x'.repeat(12)); await m.check('#docs'); await m.check('#who-2'); await m.fill('#date-month', '3'); await m.selectOption('#office', 'Wa'); await m.locator('label', { hasText: /^Q$/ }).click();
  await m.locator('#region').pressSequentially('east'); await m.click('#region-list >> text=North East');
  const s = await state();
  check('page holds the answers', s.name === 'Kofi' && s.region === 'North East' && s.docs.join() === 'a,b' && s.who === 'y' && s.date.month === '3' && s.office === 'Wa' && s.topics.join() === 'q' && await m.locator('#why-count').textContent() === 'You have 2 characters too many', s);
  await m.locator('#region').press('Backspace'); const typing = [await m.inputValue('#region'), (await state()).region]; check('typing clears the answer, not the box', typing.join() === 'North Eas,', typing);
  await m.click('#fill'); const f = [await m.inputValue('#region'), await m.inputValue('#region-select'), await m.isChecked('#docs'), await m.inputValue('#date-year'), await m.textContent('#why-count'), await m.inputValue('#office')];
  check('page can fill the parts', f.join() === 'Volta,Volta,true,1987,You have 3 characters left,Ho', f);
  await m.click('[role=tab] >> text=Two'); await m.locator('.gs-header__nav summary').click(); await m.evaluate(() => document.getElementById('again').click());
  check('drawing again keeps the tab', await m.locator('#two').isVisible() && await m.textContent('#two') === 'Two 2' && !(await m.locator('#one').isVisible()));
  await m.click('#opener'); await m.evaluate(() => document.getElementById('again').click()); const still = await m.locator('#ask').evaluate((d) => d.open && d.textContent.includes('Drawn 3')); await m.click('#ask >> text=Close'); const closed = !(await m.locator('#ask').evaluate((d) => d.open)); await m.click('#show');
  check('dialog stays open when drawn again, and opens from a ref', still && closed && await m.locator('#ask').evaluate((d) => d.open), { still, closed }); await m.keyboard.press('Escape');
  await m.locator('#busy button').click({ force: true }); check('a loading button does nothing', await m.textContent('#pressed') === '0' && await m.textContent('#sent') === '');
  await m.fill('#find', 'fees'); await m.keyboard.press('Enter'); check('search without leaving', await m.textContent('#sent') === 'find fees');
  await m.fill('#town', 'wa'); await m.keyboard.press('Tab'); await m.fill('#note', 'abc'); await m.fill('#secret', 'abcd'); await m.click('#form >> text=Show'); await m.click('#form >> text=Send'); await m.waitForFunction(() => document.getElementById('sent').textContent.includes('town')); await m.waitForTimeout(200);
  const sent = await m.textContent('#sent'); const after = [await m.inputValue('#town'), await m.inputValue('#town-select'), await m.textContent('#note-count'), await m.getAttribute('#secret', 'type'), await m.getAttribute('#secret-rule', 'data-met')];
  check('form action sends and resets', sent === '[["town","Wa"],["note","abc"],["secret","abcd"]]' && after.join() === 'Ho,Ho,You have 5 characters left,password,', { sent, after });
  await m.waitForTimeout(900); // The number of choices is read out a moment after typing. Let that finish first.
  const before = await m.locator('#parts').innerHTML(); await m.evaluate(() => window.enhanceAll()); check('enhance() leaves React alone', await m.locator('#parts').innerHTML() === before);
  await m.click('#remove'); for (let i = 0; i < 3; i++) await m.keyboard.press('Shift'); await m.mouse.wheel(0, 200); await m.click('#again'); await m.waitForTimeout(300);
  check('removed parts stop listening', m.url().includes('react-cases') && await m.locator('#parts').count() === 0);
}
if (runs('example')) {
  const m = await open({ viewport: { width: 360, height: 800 } }); const at = `${base}examples/permit-react/`;
  const whole = async () => (await new AxeBuilder({ page: m }).analyze()).violations.map((v) => v.id);
  await m.goto(at); await m.waitForTimeout(300); await m.getByRole('link', { name: 'Start now' }).focus(); await m.keyboard.press('Enter'); await m.locator('#name').waitFor();
  check('example new step', await focused(m) === 'H1' && await m.title() === 'Your details | Example' && m.url().endsWith('?step=details'), await focused(m));
  await m.click('text=Continue'); const wrong = await m.locator('.gs-error-summary li').count(); const errorAxe = await whole();
  check('example errors', wrong === 3 && await focused(m) === 'gs-error-summary' && (await m.title()).startsWith('Error: ') && !errorAxe.length, { wrong, errorAxe });
  await m.click('.gs-error-summary a >> nth=1'); const first = await focused(m); await m.click('#name'); await m.keyboard.type('Kofi Example'); await m.keyboard.press('Tab'); await m.keyboard.type('+233 24 111 1111'); await m.keyboard.press('Tab'); await m.keyboard.type('ga 1');
  await m.keyboard.press('Enter'); const again = await focused(m); const one = await m.locator('.gs-error-summary li').count(); const kept = await m.inputValue('#name');
  check('example keeps what people typed', first === 'phone' && again === 'gs-error-summary' && one === 2 && kept === 'Kofi Example', { first, again, one, kept });
  await m.fill('#address', 'ga 111 1111'); await m.selectOption('#market', 'Sample Market'); await m.focus('#address'); await m.keyboard.press('Enter'); await m.locator('.gs-summary-list').waitFor();
  const answers = await m.textContent('.gs-summary-list'); check('example answers', ['Kofi Example', '024 111 1111', 'GA-111-1111', 'Sample Market'].every((t) => answers.includes(t)) && !(await whole()).length, answers);
  await m.getByRole('link', { name: 'Change phone number' }).click(); const edited = await focused(m); await m.fill('#phone', '0202222222'); await m.click('text=Continue'); await m.locator('.gs-summary-list').waitFor();
  check('example change an answer', edited === 'phone' && (await m.textContent('.gs-summary-list')).includes('020 222 2222'), edited);
  await m.click('text=Continue to payment'); await m.click('button:has-text("Pay GH")'); const pay = await m.locator('.gs-error-summary li').count() === 1 && !(await whole()).length; await m.goBack(); await m.locator('text=Continue to payment').waitFor(); const back = await m.title(); await m.goForward();
  await m.locator('label', { hasText: 'Telecel Cash' }).click(); const urls = [m.url()]; await m.click('button:has-text("Pay GH")'); await m.locator('text=Your reference is').waitFor(); urls.push(m.url());
  check('example payment and Back', pay && back === 'Check your answers | Example' && (await m.textContent('main')).includes('020 222 2222') && !(await whole()).length, { pay, back });
  check('example keeps answers out of the address', !/Kofi|024|020|111/.test(urls.join().replaceAll(base, '')));
  await m.goto(`${at}?step=check`); await m.locator('.gs-summary-list').waitFor(); check('example survives a refresh', (await m.textContent('.gs-summary-list')).includes('Kofi Example') && await m.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
}
check('no errors in the console', !problems.length, problems.slice(0, 6));
await b.close();
