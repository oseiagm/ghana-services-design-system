// Every built page that needs its own picture for shared links, with the title and place it shows.
import { readFileSync, readdirSync } from 'node:fs';
export const slugOf = (path) => path.replace(/^\/|\/$/g, '').replaceAll('/', '-');
const plain = (t) => t.replace(/&#39;/g, "'").replace(/&#34;|&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
export const currentPages = (dist = 'apps/docs/dist') => readdirSync(dist, { recursive: true }).map((f) => `/${f.replaceAll('\\', '/')}`)
  .filter((f) => f.endsWith('/index.html') && f !== '/index.html' && !f.startsWith('/preview/') && !/^\/examples\/./.test(f.slice(0, -10))).sort()
  .map((f) => { const html = readFileSync(dist + f, 'utf8'); return { path: f.slice(0, -10), title: plain(html.match(/property="og:title" content="([^"]*)"/)?.[1] ?? ''), place: html.match(/class="caption"[^>]*href="[^"]*#([\w-]+)"/)?.[1] }; }).filter((p) => p.title);
