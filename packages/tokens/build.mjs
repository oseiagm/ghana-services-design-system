// Turns src/tokens.json into CSS variables and a flat JSON file. No dependencies on purpose.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const at = (p) => new URL(p, import.meta.url);
const { palette, roles, size, type, motion } = JSON.parse(readFileSync(at('src/tokens.json'), 'utf8'));

const lines = (obj, pre = '') => Object.entries(obj).map(([k, v]) => `  --gs-${pre}${k}: ${v};`).join('\n');
const theme = (mode) => Object.fromEntries(Object.entries(roles).map(([name, role]) => {
  if (!palette[role[mode]]) throw new Error(`Role "${name}" uses unknown palette colour "${role[mode]}"`);
  return [name, palette[role[mode]]];
}));
const light = theme('light');
const dark = theme('dark');
const indent = (s) => s.replace(/^/gm, '  ');

const css = `/* Generated from tokens.json. Do not edit. */
:root {
${lines({ ...size, ...type, ...motion })}
}
:root, [data-theme="light"] {
  color-scheme: light;
${lines(light, 'color-')}
}
@media (prefers-color-scheme: dark) {
  :root:not([data-theme]) {
    color-scheme: dark;
${indent(lines(dark, 'color-'))}
  }
}
[data-theme="dark"] {
  color-scheme: dark;
${lines(dark, 'color-')}
}
@media (prefers-reduced-motion: reduce) {
  :root {
    --gs-duration-fast: 0.01ms;
    --gs-duration-base: 0.01ms;
    --gs-duration-slow: 0.01ms;
  }
}
`;
mkdirSync(at('dist/'), { recursive: true });
writeFileSync(at('dist/tokens.css'), css);
writeFileSync(at('dist/tokens.json'), JSON.stringify({ palette, roles, light, dark, size, type, motion }, null, 2));
console.log(`tokens: ${Object.keys(roles).length} roles, ${Object.keys(palette).length} palette colours`);
