// GES in Twi, Ewe and Hausa: the facts, the menus and the checks. The words are in ges-tw.ts, ges-ee.ts and ges-ha.ts.
import { alsoIn, into, type Agency } from './agency';
import { agency as english, contact } from './ges';
import { facts } from './ges-pages';
import { langs, local, sameWords, type Local, type Words } from './translated';
import { words } from './words';
import { tw } from './ges-tw';
import { ee } from './ges-ee';
import { ha } from './ges-ha';
export const texts: Record<Local, typeof tw> = { tw, ee, ha };
export const pages = Object.keys(tw.pages);
/** Every page that has a translation, with the home page. */
const translated = ['', ...pages];
for (const l of ['ee', 'ha'] as const) sameWords(tw, texts[l], `ges-${l}`);
export { facts };
export const card = () => ({ phone: contact.phones[0], email: contact.email, address: contact.post });
export const pageIn = (l: Local, path: string): Words => { const w = (texts[l].pages as Record<string, Words>)[path], own = path === 'accessibility/' ? { title: words[l].access.title, lede: words[l].access.lede } : path === 'thanks/' ? { title: words[l].thanks.title, lede: words[l].thanks.text } : {}; return { ...w, ...own }; };
export const agencyIn = (l: Local): Agency => {
  const m = texts[l].menu, main = [{ label: m.place, path: 'schools/placement/' }, { label: m.parents, path: 'parents/' }, { label: m.report, path: 'report/' }];
  return {
    ...english, key: `ges/${l}`, lang: l, also: alsoIn('ges', l, langs(local), translated), search: false, problem: 'contact/',
    menu: main, quick: [{ label: m.contact, path: 'contact/' }],
    columns: [{ title: m.ges, links: main }, { title: m.english, links: [{ label: m.dates, path: '../schools/dates/' }, { label: m.free, path: '../parents/free-shs/' }, { label: m.teachers, path: '../teachers/' }, { label: m.offices, path: '../offices/' }] }],
    legal: [{ label: m.privacy, path: 'privacy/' }, { label: m.cookies, path: 'cookies/' }, { label: m.access, path: 'accessibility/' }],
  };
};
export const atIn = (l: Local) => into({ key: `ges/${l}` });
/** For the English pages, so that they offer the other languages. */
export const also = alsoIn('ges', 'en', langs(local), translated);
