// Puts the ready-to-use files on the website, so people can download them.
import { copyFileSync, mkdirSync } from 'node:fs';
const at = (p) => new URL(p, import.meta.url);
mkdirSync(at('../apps/docs/public/download/'), { recursive: true });
for (const f of ['gs.min.css', 'gs.min.js', 'okoh.woff2']) copyFileSync(at(`../packages/core/dist/${f}`), at(`../apps/docs/public/download/${f}`));
