// Health in Twi, Ewe and Hausa: the facts, the menus and the checks. The words are in health-tw.ts, health-ee.ts and health-ha.ts.
import { alsoIn, into, type Agency } from './agency';
import { agency as english, ambulance, contact, fund, ghs, levels, nhis, tel, training, vaccines } from './health';
import { langs, local, phrase, sameWords, type Local, type Words } from './translated';
import { words } from './words';
import { tw } from './health-tw';
import { ee } from './health-ee';
import { ha } from './health-ha';
export const texts: Record<Local, typeof tw> = { tw, ee, ha };
export const pages = Object.keys(tw.pages);
/** Every page that has a translation, with the home page. */
const all = ['', ...pages];
for (const l of ['ee', 'ha'] as const) sameWords(tw, texts[l], `health-${l}`);
if (tw.home.ladder.where.length !== levels.length) throw new Error('The translated Health pages need one place for each level of care');
const call = (p: string) => `[${p}](${tel(p)})`, mail = (m: string) => `[${m}](mailto:${m})`;
export const facts = (l: Local): Record<string, string> => ({
  finder: ghs.finder, ghs: call(ghs.phone), amb1: call(ambulance.phones[0]), amb2: call(ambulance.phones[1]), hours: phrase(texts[l].hours, contact.hours),
  nhis: call(nhis.phone), nhisLine: call(nhis.line), nhisShort: call(nhis.short), providers: nhis.providers,
  post: contact.post, map: contact.map, clients: mail(contact.clients), client1: call(contact.clientPhones[0]), client2: call(contact.clientPhones[1]), email: mail(contact.email),
});
export const tables = (l: Local) => ({
  // The names of vaccines stay in English, as on the child's card. Only the last line has a sentence in it.
  vaccines: { rows: vaccines.map(([, what]) => [what.includes('then every') ? texts[l].then : what]) },
  others: { rows: [['Ghana Health Service', ghs.phone], ['NHIS', nhis.phone], ['Ghana Medical Trust Fund', fund.phone], ['Admission portal', training.phones[0]], ['National Ambulance Service', ambulance.phones[0]]] },
});
export const card = (l: Local) => ({ phone: contact.phone, hours: phrase(texts[l].hours, contact.hours), email: contact.email, address: contact.address, digitalAddress: contact.digital });
export const pageIn = (l: Local, path: string): Words => { const w = (texts[l].pages as Record<string, Words>)[path], own = path === 'accessibility/' ? { title: words[l].access.title, lede: words[l].access.lede } : path === 'thanks/' ? { title: words[l].thanks.title, lede: words[l].thanks.text } : {}; return { ...w, ...own }; };
export const agencyIn = (l: Local): Agency => {
  const m = texts[l].menu, care = [{ label: m.where, path: 'care/' }, { label: m.ambulance, path: 'care/emergency/' }, { label: m.insurance, path: 'care/insurance/' }, { label: m.vaccines, path: 'care/vaccines/' }];
  return {
    ...english, key: `health/${l}`, lang: l, also: alsoIn('health', l, langs(local), all), search: false, problem: 'contact/',
    menu: [{ label: m.care, path: 'care/', links: care }, { label: m.contact, path: 'contact/' }], quick: [{ label: m.call, path: 'care/emergency/' }],
    columns: [{ title: m.care, links: care }, { title: m.english, links: [{ label: m.free, path: '../programmes/free-primary-health-care/' }, { label: m.fund, path: '../programmes/mahamacares/' }, { label: m.alerts, path: '../care/alerts/' }, { label: m.complaint, path: '../complaint/' }] }],
    legal: [{ label: m.privacy, path: 'privacy/' }, { label: m.cookies, path: 'cookies/' }, { label: m.access, path: 'accessibility/' }],
  };
};
export const atIn = (l: Local) => into({ key: `health/${l}` });
/** For the English pages, so that they offer the other languages. */
export const also = alsoIn('health', 'en', langs(local), all);
