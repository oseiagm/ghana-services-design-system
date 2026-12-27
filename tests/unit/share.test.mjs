import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import test from 'node:test';
import { currentPages, slugOf } from '../../scripts/share-list.mjs';
test('every page has an up-to-date picture for shared links', () => {
  const drawn = JSON.parse(readFileSync('apps/docs/src/lib/share.json', 'utf8')); const pages = currentPages(); assert.ok(pages.length > 50);
  for (const p of pages) { const slug = slugOf(p.path); assert.deepEqual(drawn[slug], JSON.parse(JSON.stringify({ title: p.title, place: p.place })), `${p.path} changed. Run: pnpm build && pnpm share && pnpm build`); assert.ok(existsSync(`apps/docs/dist/share/${slug}.jpg`), slug); assert.ok(readFileSync(`apps/docs/dist${p.path}index.html`, 'utf8').includes(`/share/${slug}.jpg`), slug); }
});
