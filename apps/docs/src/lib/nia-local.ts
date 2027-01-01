// NIA in Twi, Ewe and Hausa: the facts, the menus and the checks. The words are in nia-tw.ts, nia-ee.ts and nia-ha.ts.
import { alsoIn, into, type Agency } from './agency';
import { agency as english, contact, ghana, offices, portal, tel } from './nia';
import { fill, langs, local, phrase, sameWords, type Local, type Words } from './translated';
import { words } from './words';
import { tw } from './nia-tw';
import { ee } from './nia-ee';
import { ha } from './nia-ha';
export const texts: Record<Local, typeof tw> = { tw, ee, ha };
export const pages = Object.keys(tw.pages);
const all = ['', ...pages];
for (const l of ['ee', 'ha'] as const) sameWords(tw, texts[l], `nia-${l}`);
const call = (p: string) => `[${p}](${tel(p)})`;
/** What a service costs at a district office, from the one list of fees. */
const fee = (name: string) => { const row = ghana.find((r) => r[0] === name); if (!row) throw new Error(`There is no fee called ${name}`); return row[1]; };
export const facts: Record<string, string> = {
  portal, first: fee('First card, 25 or older'), replace: fee('Replace a lost, stolen or damaged card'), changeCard: fee('Change details, with a new card'),
  phone: call(contact.phone), phone1: call(contact.phones[0]), phone2: call(contact.phones[1]), phone3: call(contact.phones[2]), phone4: call(contact.phones[3]), email: `[${contact.email}](mailto:${contact.email})`,
};
export const tables = (l: Local) => ({ ghana: { rows: ghana.map((r) => r.slice(1).map((v) => (v === 'Free' ? texts[l].free : v))), number: true } });
export const card = (l: Local) => ({ phone: contact.phone, hours: phrase(texts[l].hours, contact.hours), email: contact.email, address: `${contact.address}. ${contact.post}`, digitalAddress: contact.digitalAddress });
export const pageIn = (l: Local, path: string): Words => { const w = (texts[l].pages as Record<string, Words>)[path], own = path === 'accessibility/' ? { title: words[l].access.title, lede: words[l].access.lede } : path === 'thanks/' ? { title: words[l].thanks.title, lede: words[l].thanks.text } : {}; return { ...w, ...own }; };
export const homeIn = (l: Local) => { const h = texts[l].home; return { ...h, cases: h.cases.map((c) => ({ ...c, price: fill(c.price, facts) })) }; };
/** The words of the office finder. Opening hours that nobody has translated stop the build. */
export const centresIn = (l: Local) => { const c = texts[l].centres; offices.forEach((o) => o.hours && phrase(texts[l].hours, o.hours)); return { ...c, hours: texts[l].hours as Record<string, string> }; };
export const agencyIn = (l: Local): Agency => {
  const m = texts[l].menu, get = [{ label: m.first, path: 'first-card/' }, { label: m.replace, path: 'change/replace/' }, { label: m.details, path: 'change/details/' }], help = [{ label: m.fees, path: 'fees/' }, { label: m.offices, path: 'centres/' }];
  return {
    ...english, key: `nia/${l}`, lang: l, also: alsoIn('nia', l, langs(local), all), search: false, problem: 'contact/',
    menu: [...get, ...help], quick: [{ label: m.contact, path: 'contact/' }],
    columns: [{ title: m.card, links: get }, { title: m.help, links: [...help, { label: m.contact, path: 'contact/' }] }, { title: m.english, links: [{ label: m.children, path: '../first-card/children/' }, { label: m.abroad, path: '../abroad/' }, { label: m.foreign, path: '../non-citizens/' }, { label: m.complaint, path: '../help/complaints/' }] }],
    legal: [{ label: m.privacy, path: 'privacy/' }, { label: m.cookies, path: 'cookies/' }, { label: m.access, path: 'accessibility/' }],
  };
};
export const atIn = (l: Local) => into({ key: `nia/${l}` });
export const also = alsoIn('nia', 'en', langs(local), all);
