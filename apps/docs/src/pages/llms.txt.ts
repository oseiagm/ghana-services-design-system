import type { APIRoute } from 'astro';
import { componentGroups } from '../lib/components';
import { sections, site } from '../lib/site';
import { url } from '../lib/url';
export const GET: APIRoute = async ({ site: origin }) => {
  const full = (path: string) => new URL(url(path), origin).href;
  const lines = [`# ${site.name}`, '', `> ${site.description}`, '', 'This is an independent proposal. It is not run or endorsed by the Government of Ghana.', ''];
  for (const g of await componentGroups()) lines.push(`## Components: ${g.title}`, '', ...g.entries.map((e) => `- [${e.data.title}](${full(`/components/${e.id}.md`)}): ${e.data.summary}`), '');
  for (const s of Object.values(sections)) lines.push(`## ${s.title}`, '', ...s.items.map((i) => `- [${i.label}](${full(i.path)}): ${i.text}`), '');
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
