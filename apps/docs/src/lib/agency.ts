import type { ImageMetadata } from 'astro';
import { url } from './url';
import { words, type Lang } from './words';
export interface Link { label: string; path: string }
/** Everything the shared page shell needs to know about one agency. Paths are inside that agency's website. */
export interface Agency {
  /** The folder in /examples/. */
  key: string;
  name: string; short: string; parent?: string;
  /** Where the content comes from, such as nita.gov.gh. */
  source: string;
  mark: ImageMetadata;
  /** The mark for the footer and dark mode, when parts of the first one are too dark to see there. */
  markOnDark?: ImageMetadata;
  tone: 'green' | 'white' | 'gold';
  menu: (Link & { links?: Link[] })[];
  quick: Link[];
  columns: { title: string; links: Link[] }[];
  contact: { address?: string; digitalAddress?: string; phone?: string; email?: string; hours?: string };
  social: { label: string; href: string }[];
  legal: Link[];
  search?: boolean;
  /** The name of the cookie that keeps the answer about extra cookies. Leave it out if the site asks for none. */
  cookie?: string;
  /** The language of the pages, when it is not English. */
  lang?: Lang;
  /** The same website in other languages, and the pages that it has. */
  also?: { lang: Lang; name: string; key: string; pages: string[] }[];
  /** Where "Report a problem with this page" goes. Without it, pages do not ask if they were useful. */
  problem?: string;
}
/** A path that starts with ../ leads out of the folder, such as from the French pages to an English one. */
export const into = (agency: Pick<Agency, 'key'>) => (path = '') => url(path.startsWith('../') ? `/examples/${agency.key.split('/')[0]}/${path.slice(3)}` : `/examples/${agency.key}/${path}`);
/** The `also` setting for one language of a website. English has no folder, and the others have one each, such as /fr/. */
export const alsoIn = (key: string, now: Lang, languages: Lang[], pages: string[]): NonNullable<Agency['also']> =>
  (['en', ...languages] as Lang[]).filter((lang) => lang !== now).map((lang) => ({ lang, name: words[lang].name, key: lang === 'en' ? key : `${key}/${lang}`, pages }));
/** Text with links, for translated pages. Write [the words](path), with a path inside the website, a full address, tel: or mailto:. */
export const rich = (text: string, at: (path: string) => string) => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;')
  .replace(/\[([^\]]+)\]\(([^)]*)\)/g, (_, label, to) => `<a href="${/^(https?|tel|mailto):/.test(to) ? to.replaceAll(' ', '') : at(to)}">${label}</a>`);
/** Stops the build when a translation has a part missing, or one too many. */
export const sameShape = (a: unknown, b: unknown, where: string): void => {
  if (typeof a !== typeof b || Array.isArray(a) !== Array.isArray(b)) throw new Error(`${where} does not match`);
  if (a && b && typeof a === 'object') { const x = Object.keys(a), y = Object.keys(b); if (x.length !== y.length || x.some((k) => !(k in b))) throw new Error(`${where} has different parts: ${x.filter((k) => !(k in b)).concat(y.filter((k) => !(k in a)))}`); x.forEach((k) => sameShape(a[k as never], b[k as never], `${where}.${k}`)); }
};
