// GRA in Twi, Ewe and Hausa: the facts, the menus and the checks. The words are in gra-tw.ts, gra-ee.ts and gra-ha.ts.
import { alsoIn, into, type Agency } from './agency';
import { agency as english, contact } from './gra';
import { facts as all } from './gra-pages';
import { langs, local, phrase, sameWords, type Local, type Words } from './translated';
import { words } from './words';
import { tw } from './gra-tw';
import { ee } from './gra-ee';
import { ha } from './gra-ha';
export const texts: Record<Local, typeof tw> = { tw, ee, ha };
export const pages = Object.keys(tw.pages);
/** Every page that has a translation, with the home page. */
const translated = ['', ...pages];
for (const l of ['ee', 'ha'] as const) sameWords(tw, texts[l], `gra-${l}`);
const hours = (l: Local) => phrase(texts[l].hours, contact.hours);
export const facts = (l: Local): Record<string, string> => ({ ...all, hours: hours(l) });
export const card = (l: Local) => ({ phone: contact.phone, hours: hours(l), email: contact.email, address: contact.address, digitalAddress: contact.digitalAddress });
export const pageIn = (l: Local, path: string): Words => { const w = (texts[l].pages as Record<string, Words>)[path], own = path === 'accessibility/' ? { title: words[l].access.title, lede: words[l].access.lede } : path === 'thanks/' ? { title: words[l].thanks.title, lede: words[l].thanks.text } : {}; return { ...w, ...own }; };
export const agencyIn = (l: Local): Agency => {
  const m = texts[l].menu, tax = [{ label: m.tin, path: 'register/' }, { label: m.file, path: 'file/' }, { label: m.safe, path: 'help/pay-safely/' }];
  return {
    ...english, key: `gra/${l}`, lang: l, also: alsoIn('gra', l, langs(local), translated), search: false, problem: 'contact/',
    menu: [{ label: m.tin, path: 'register/' }, { label: m.file, path: 'file/' }, { label: m.safe, path: 'help/pay-safely/' }], quick: [{ label: m.contact, path: 'contact/' }],
    columns: [{ title: m.tax, links: tax }, { title: m.english, links: [{ label: m.dates, path: '../file/dates/' }, { label: m.offices, path: '../offices/' }, { label: m.customs, path: '../customs/' }, { label: m.complaint, path: '../help/complaint/' }] }],
    legal: [{ label: m.privacy, path: 'privacy/' }, { label: m.cookies, path: 'cookies/' }, { label: m.access, path: 'accessibility/' }],
  };
};
export const atIn = (l: Local) => into({ key: `gra/${l}` });
/** For the English pages, so that they offer the other languages. */
export const also = alsoIn('gra', 'en', langs(local), translated);
