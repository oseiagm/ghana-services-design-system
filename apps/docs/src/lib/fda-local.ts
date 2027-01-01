// The FDA in Twi, Ewe and Hausa: the facts, the menus and the checks. The words are in fda-tw.ts, fda-ee.ts and fda-ha.ts.
import { alsoIn, into, type Agency } from './agency';
import { agency as english, contact } from './fda';
import { facts as all } from './fda-pages';
import { langs, local, phrase, sameWords, type Local, type Words } from './translated';
import { words } from './words';
import { tw } from './fda-tw';
import { ee } from './fda-ee';
import { ha } from './fda-ha';
export const texts: Record<Local, typeof tw> = { tw, ee, ha };
export const pages = Object.keys(tw.pages);
/** Every page that has a translation, with the home page. */
const translated = ['', ...pages];
for (const l of ['ee', 'ha'] as const) sameWords(tw, texts[l], `fda-${l}`);
const hours = (l: Local) => phrase(texts[l].hours, contact.hours);
export const facts = (l: Local): Record<string, string> => ({ ...all, hours: hours(l) });
export const card = (l: Local) => ({ phone: contact.phone, hours: hours(l), email: contact.email, address: contact.address, digitalAddress: contact.digitalAddress });
export const pageIn = (l: Local, path: string): Words => { const w = (texts[l].pages as Record<string, Words>)[path], own = path === 'accessibility/' ? { title: words[l].access.title, lede: words[l].access.lede } : path === 'thanks/' ? { title: words[l].thanks.title, lede: words[l].thanks.text } : {}; return { ...w, ...own }; };
export const agencyIn = (l: Local): Agency => {
  const m = texts[l].menu, own = [{ label: m.check, path: 'check/' }, { label: m.report, path: 'report/' }, { label: m.contact, path: 'contact/' }];
  return {
    ...english, key: `fda/${l}`, lang: l, also: alsoIn('fda', l, langs(local), translated), search: false, problem: 'contact/',
    menu: [{ label: m.check, path: 'check/' }, { label: m.report, path: 'report/' }], quick: [{ label: m.contact, path: 'contact/' }],
    columns: [{ title: 'FDA', links: own }, { title: m.english, links: [{ label: m.alerts, path: '../alerts/' }, { label: m.register, path: '../register/' }, { label: m.fees, path: '../fees/' }, { label: m.times, path: '../times/' }, { label: m.offices, path: '../offices/' }, { label: m.about, path: '../about/' }] }],
    legal: [{ label: texts[l].pages['privacy/'].title, path: 'privacy/' }, { label: texts[l].pages['cookies/'].title, path: 'cookies/' }, { label: words[l].access.title, path: 'accessibility/' }],
  };
};
export const atIn = (l: Local) => into({ key: `fda/${l}` });
/** For the English pages, so that they offer the other languages. */
export const also = alsoIn('fda', 'en', langs(local), translated);
