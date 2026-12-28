// Opens one page of each kind with the rules in public/_headers switched on, as on the real website, and fails if they block anything we need.
// node tests/security.mjs <url>. "node tests/security.mjs hash" shows the value that allows the theme script.
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
const read = (p) => readFileSync(new URL(`../apps/docs/${p}`, import.meta.url), 'utf8').replaceAll('\r\n', '\n');
const theme = read('dist/index.html').match(/<script>([\s\S]*?)<\/script>/)[1];
const hash = `'sha256-${createHash('sha256').update(theme).digest('base64')}'`;
if (process.argv[2] === 'hash') { console.log(hash); process.exit(); }
const { browser: engine } = await import('./browser.mjs');
const headers = Object.fromEntries(read('public/_headers').match(/^\/\*\n((?: {2}.+\n)+)/)[1].trim().split('\n').map((l) => { const [, key, value] = l.trim().match(/^([^:]+):\s*(.*)$/); return [key.toLowerCase(), value]; }));
const policy = headers['content-security-policy'] ?? '';
const check = (name, ok, more) => console.log('security', name, ok ? 'ok' : `FAIL ${JSON.stringify(more ?? '')}`);
check('theme script is allowed', policy.includes(hash), hash);
check('no other inline script is allowed', !/script-src[^;]*'unsafe-(inline|eval)'/.test(policy) && (policy.match(/'sha256-/g) ?? []).length === 1);
check('the only outside script counts visits', (policy.match(/https?:\/\/[^\s;]+/g) ?? []).every((x) => x.startsWith('https://static.cloudflareinsights.com/beacon.min.js')), policy);
// Not in the test: preview runs on http, and this would send it to https.
delete headers['strict-transport-security'];
const b = await engine.launch(); const c = await b.newContext(); c.setDefaultTimeout(10000);
await c.route('**/*', async (r) => { const got = await r.fetch(); await r.fulfill({ response: got, headers: { ...got.headers(), ...headers } }); });
const blocked = [];
await c.exposeFunction('noteBlocked', (x) => { blocked.push(x); });
await c.addInitScript(() => document.addEventListener('securitypolicyviolation', (e) => window.noteBlocked(`${location.pathname} ${e.violatedDirective} ${e.blockedURI} ${e.sample}`)));
const m = await c.newPage(); m.on('pageerror', (e) => blocked.push(`${m.url()} ${e.message}`));
for (const path of ['', 'components/', 'components/tabs/', 'components/media/', 'patterns/ghana-card/', 'get-started/react/', 'foundations/colour/', 'places/', 'examples/agency/', 'examples/permit/details/', 'preview/header/main/', 'preview/react/tabs/main/', 'preview/react/one-time-code/main/']) { await m.goto(process.argv[2] + path); await m.waitForTimeout(150); }
await m.goto(`${process.argv[2]}preview/react/tabs/main/`); await m.waitForSelector('[role=tab]');
await m.goto(`${process.argv[2]}search/?q=button`); await m.locator('main a[href*="/components/"]').first().waitFor(); check('search still works', true);
await m.goto(`${process.argv[2]}examples/permit-react/`); await m.waitForTimeout(300); await m.click('text=Start now'); await m.locator('#name').waitFor(); check('React example still works', true);
const evil = await m.evaluate(() => { const s = document.createElement('script'); s.textContent = 'window.hacked = true'; document.body.append(s); return !!window.hacked; });
await m.waitForTimeout(100); check('a script that is not ours is stopped', !evil && blocked.filter((x) => x.includes('script-src')).length === 1, blocked);
check('nothing we need is blocked', blocked.length === 1, blocked);
await b.close();
