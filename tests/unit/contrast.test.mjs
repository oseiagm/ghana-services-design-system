import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const tokens = JSON.parse(readFileSync(new URL('../../packages/tokens/dist/tokens.json', import.meta.url)));

const luminance = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a, b) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

const backgrounds = ['page', 'surface', 'surface-strong'];
const statuses = ['danger', 'warning', 'success', 'info'];
const pairs = [
  ...backgrounds.flatMap((bg) => ['text', 'text-muted', 'action', 'action-hover', 'danger'].map((fg) => [fg, bg, 4.5])),
  ...backgrounds.map((bg) => ['border-control', bg, 3]),
  ...statuses.flatMap((s) => [[s, `${s}-subtle`, 4.5], ['text', `${s}-subtle`, 4.5]]),
  ['on-action', 'action', 4.5], ['on-action', 'action-hover', 4.5], ['action', 'action-subtle', 4.5],
  ['on-danger', 'danger', 4.5], ['on-danger', 'danger-hover', 4.5],
  ['on-gold', 'block-gold', 4.5], ['on-block', 'block-green', 4.5],
  ['on-block', 'block-red', 4.5], ['on-block', 'block-black', 4.5],
  ['block-gold', 'block-green', 3], // the bar under the current menu item
  ['focus', 'focus-band', 3],
];

for (const mode of ['light', 'dark']) {
  test(`${mode} theme meets WCAG 2.2 AA contrast`, () => {
    const failures = pairs
      .map(([fg, bg, min]) => ({ fg, bg, min, got: contrast(tokens[mode][fg], tokens[mode][bg]) }))
      .filter((p) => !(p.got >= p.min))
      .map((p) => `${p.fg} on ${p.bg}: ${p.got.toFixed(2)}, needs ${p.min}`);
    assert.deepEqual(failures, []);
  });

  test(`${mode} focus indicator is visible on every background`, () => {
    for (const bg of [...backgrounds, 'block-gold', 'block-green', 'block-red', 'block-black']) {
      const best = Math.max(contrast(tokens[mode].focus, tokens[mode][bg]), contrast(tokens[mode]['focus-band'], tokens[mode][bg]));
      assert.ok(best >= 3, `focus on ${bg}: ${best.toFixed(2)}`);
    }
  });
}
