// The React components must write the same HTML as the Astro ones. Compares every demo in the built website. Run pnpm build first.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, globSync, readFileSync } from 'node:fs';
const at = (p) => new URL(`../../${p}`, import.meta.url);
const read = (p) => readFileSync(at(p), 'utf8');

// Differences we accept, and why.
const allowed = {
  // Tells enhance() what to say. React says it itself.
  attributes: new Set(['data-gs-cookies-said']),
  // React asks the browser to load pictures early.
  tags: /<link rel="preload" as="image"[^>]*>/g,
  // Astro makes several sizes of a picture. React leaves that to the project.
  'media/main': (html) => html.replace(/<img [^>]*>/g, '<img>'),
};
const list = (html) => (html.match(/<!--.*?-->|<\/?[a-z][\w-]*(?:"[^"]*"|[^">])*>|[^<]+/gis) ?? []).flatMap((part) => {
  if (part.startsWith('<!--')) return [];
  if (!part.startsWith('<')) return [part];
  const [, close, name, rest] = part.match(/^<(\/?)([\w-]+)([\s\S]*?)\/?>$/);
  const attributes = [...rest.matchAll(/([^\s=]+)(?:="([^"]*)")?/g)].map(([, key, value = '']) => [key.toLowerCase(), value === 'true' && !key.startsWith('aria') ? '' : value.replace(/;$/, '').replace(/:\s+/g, ':')])
    .filter(([key]) => !key.startsWith('data-astro') && !allowed.attributes.has(key)).map(([key, value]) => (value ? `${key}="${value}"` : key)).sort();
  return [`<${close}${[name.toLowerCase(), ...attributes].join(' ')}>`];
});
const letters = { '&#39;': "'", '&#x27;': "'", '&quot;': '"', '&#34;': '"', '&#38;': '&', '&amp;': '&' };
/** One tag or run of text on each line, with attributes in order and no spaces that people cannot see. */
const tidy = (html) => list(html.replace(allowed.tags, '')).join('\u0000').replace(/([^>])\u0000(?=[^<])/g, '$1').split('\u0000').map((x) => x.replace(/&[#\w]+;/g, (e) => letters[e] ?? e).replace(/\s+/g, ' ').trim()).filter((x) => x && !['</path>', '</input>'].includes(x)).join('\n');

const inside = (html, open) => {
  const from = html.indexOf('>', html.search(open)) + 1;
  let depth = 1;
  for (const m of html.slice(from).matchAll(/<(\/?)div\b[^>]*>/g)) { depth += m[1] ? -1 : 1; if (!depth) return html.slice(from, from + m.index); }
  throw new Error('The demo does not end');
};
const names = globSync('**/*.astro', { cwd: at('apps/docs/src/demos/') }).map((f) => f.replaceAll('\\', '/').replace('.astro', '')).sort();

test('every demo has a React version', () => {
  assert.ok(names.length >= 100);
  assert.deepEqual(names.filter((n) => !existsSync(at(`apps/docs/src/demos/${n}.tsx`))), []);
});
test('every Astro component has a React version', () => {
  const exported = (code) => [...code.matchAll(/export \{ (?:default as )?(\w+)/g)].map((m) => m[1]).sort();
  assert.deepEqual(exported(read('packages/react/src/index.ts')), exported(read('packages/astro/src/index.js')));
});
for (const name of names) test(`same HTML: ${name}`, () => {
  const same = allowed[name] ?? ((html) => html);
  const page = (kind) => read(`apps/docs/dist/preview/${kind}${name}/index.html`);
  const astro = tidy(same(inside(page(''), /<div class="alone/)));
  assert.ok(astro.length > 10);
  assert.equal(tidy(same(inside(page('react/'), /<div data-react-demo/))), astro);
});
