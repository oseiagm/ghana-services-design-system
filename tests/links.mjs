// Checks that every internal link and #anchor in the built site leads somewhere. node tests/links.mjs
import { existsSync, globSync, readFileSync } from 'node:fs';
const dist = new URL('../apps/docs/dist/', import.meta.url);
const base = (process.env.BASE_PATH ?? '').replace(/\/$/, '');
const pages = globSync('**/*.html', { cwd: dist });
const read = (p) => readFileSync(new URL(p.replaceAll('\\', '/'), dist), 'utf8');
const strip = (h) => h.replace(/<figure class="demo"[\s\S]*?<\/figure>/g, '').replace(/<div class="art"[^>]*inert[\s\S]*?<div class="body"/g, '<div class="body"');
let bad = 0, seen = 0;
for (const p of pages) {
  const html = read(p);
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  for (const id of new Set(ids.filter((id, i) => ids.indexOf(id) !== i))) { bad++; console.log('FAIL repeated id', p, id); }
  if (/^preview[\\/]/.test(p)) continue; // Links inside demos lead nowhere on purpose.
  for (const [, href] of strip(html).matchAll(/<(?:a|link)\b[^>]*?\shref="([^"]*)"/g)) {
    if (/^(https?:|mailto:|tel:)/.test(href)) continue;
    seen++;
    const [path, hash] = href.replace(/&#38;|&amp;/g, '&').split('#');
    const here = `${base}/${p.replaceAll('\\', '/')}`.replace(/index\.html$/, '');
    const file = path && new URL(path.split('?')[0], `http://x${here}`).pathname;
    if (file && !file.startsWith(`${base}/`)) { bad++; console.log('FAIL outside base', p, href); continue; }
    const target = file ? file.slice(base.length + 1) + (file.endsWith('/') ? 'index.html' : '') : p;
    if (!existsSync(new URL(target.replaceAll('\\', '/'), dist))) { bad++; console.log('FAIL missing', p, href); continue; }
    if (hash && !new RegExp(`\\sid="${hash}"`).test(read(target))) { bad++; console.log('FAIL anchor', p, href); }
  }
}
console.log(`${seen} links checked, ${bad} broken`);
process.exitCode = bad ? 1 : 0;
