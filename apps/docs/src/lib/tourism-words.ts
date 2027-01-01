// What the Tourism pages say, in every language. English is the pattern: the build stops if a translation has a part missing.
// Fees, phone numbers, emails, opening hours and photos are only in tourism.ts, so they are the same in every language.
// {centre}, {phone} and so on are filled in from there. Links look like [the words](path), and a path that starts with ../ leads to an English page.
import type { Agency } from './agency';
import { alsoIn, into, rich, sameShape } from './agency';
import { agency as englishAgency, contact, festivals, kinds, months, names, open, picture, places, plan, regions, type Place } from './tourism';
import { words as shell } from './words';
import { de } from './tourism-de';
import { fr } from './tourism-fr';
import { zh } from './tourism-zh';

export interface Block { h?: string; p?: string[]; ul?: string[]; p2?: string[]; info?: [string, string]; danger?: [string, string]; go?: [string, string]; beds?: true }
export interface PlacePage { intro: string[]; parts?: { title: string; text: string[] }[]; todo?: string[]; season?: string; there: string; stay?: string; know?: string }
export interface FestivalPage { intro: string[]; parts: { title: string; text: string[] }[]; see?: string[]; know?: string }
export interface Words {
  regions: Record<string, string>; kinds: string[]; months: string[]; days: string[];
  home: { title: string; lede: string; find: string; first: string; all: string; year: string; every: string; name: string; nameLink: string; nameText: string };
  places: { label: string; all: string; lede: string; region: string; any: string; like: string; one: string; many: string; none: string; hint: string };
  place: { open: string; season: string; called: string; todo: string; before: string; call: string; or: string; know: string; fees: string; caption: string; change: string; there: string; stay: string; near: string; photo: string };
  fees: Record<string, string>;
  festivals: { label: string; lede: string; check: string; checkText: string; moves: string; movesText: string; when: string; where: string; see: string; go: string; dress: string; ask: string; near: string };
  plan: Record<'index' | 'before-you-travel' | 'money' | 'while-you-are-here' | 'where-to-stay', { title: string; lede: string; text: string; blocks: Block[] }>;
  beds: Record<string, string>;
  contact: { title: string; lede: string; centre: string; also: string; office: string; near: string; blocks: Block[] };
  privacy: { title: string; lede: string; blocks: Block[] };
  cookies: string; access: string; thanks: string;
  placesText: Record<string, { name: string; text: string; page?: PlacePage }>;
  festivalsText: Record<string, { name: string; where: string; when: string; text: string; page?: FestivalPage }>;
}
/** Words that only a translation needs. */
export interface Extra { agency: string; parent: string; english: string; inEnglish: string; licences: string; check: string; offices: string; news: string; about: string; pictures: string; alts: Record<string, string> }
export type Translation = Words & { extra: Extra };

const clean = <T extends object>(o: T) => JSON.parse(JSON.stringify(o)) as T;
export const en: Words = {
  regions: Object.fromEntries([...regions, 'Bono East and Bono', 'Northern Ghana'].map((r) => [r, r])), kinds: [...kinds], months, days: names.map(([day]) => day),
  home: { title: 'Come and see Ghana', lede: 'Castles and craft towns, waterfalls and wildlife, and a festival in almost every month.', find: 'Find a place to visit', first: 'Where will you go first?', all: 'All {n} places', year: 'Ghana celebrates all year', every: 'See every festival', name: 'You already have a Ghanaian name', nameLink: 'Find the day you were born', nameText: 'Many people in Ghana are named after the day they were born on.' },
  places: { label: 'Places to visit', all: 'All places', lede: 'Ghana has 16 regions. Choose one, or choose what you like to see.', region: 'Region', any: 'All regions', like: 'What do you like?', one: '{n} place', many: '{n} places', none: 'No places match', hint: 'Try another region, or clear what you chose.' },
  place: { open: 'Open', season: 'Best time', called: 'Name in English', todo: 'What to do', before: 'Before you go', call: 'Call {phones} to check the hours and the price.', or: ' or ', know: 'Good to know', fees: 'Entrance fees', caption: 'What you pay at the gate', change: 'Prices can change. Call before you travel.', there: 'How to get there', stay: 'Food and places to stay', near: 'See these too', photo: 'Photo: {by}' },
  fees: Object.fromEntries(open.flatMap((p) => p.page.fees ? [...p.page.fees.columns, ...p.page.fees.rows.map((r) => r[0])] : []).map((w) => [w, w])),
  festivals: { label: 'Festivals', lede: 'There is a festival in almost every month. Visitors are welcome at most of them.', check: 'Check the date first', checkText: 'Many dates follow the moon or are set by the chiefs. Ask [the office in that region](../offices/) before you book.', moves: 'On the move', movesText: 'These follow another calendar, so they fall in a different month each year.', when: 'When', where: 'Where', see: 'What to look out for', go: 'If you go', dress: 'Dress modestly at the rites, and ask before you take pictures of people or shrines.', ask: '[Ask the regional office](../offices/) for this year\'s dates.', near: 'Places to see nearby' },
  plan: {
    index: { title: 'Plan your visit', lede: 'What to sort out before you fly, and what to expect when you land.', text: '', blocks: [
      { h: 'When to come', p: ['Ghana is warm all year. The dry season, from about November to March, is best for seeing animals in the north. Waterfalls are strongest from April to October, when it rains more.', 'December is the busiest month. The Authority backs more than 150 concerts, festivals and other events for December in GH.'] },
      { h: 'How to get here', p: ['Several airlines fly straight to Accra from Europe, North America, the Middle East and other parts of Africa. British Airways and Delta are two of them.'] },
      { h: 'Ask us', p: ['Call the contact centre on [{centre}](tel:{centre}), or [send a WhatsApp message]({wa}).'] },
    ] },
    'before-you-travel': { title: 'Before you travel', lede: 'Your passport, visa, insurance, and what to pack.', text: plan[0].text, blocks: [
      { h: 'Passport', p: ['Everyone needs a passport to enter Ghana.'] },
      { h: 'Visa', p: ['Most visitors need a visa. You do not need one if you are a citizen of an ECOWAS country.', 'Apply to the Ghana embassy or high commission that covers the country where you live. It can issue visas for one person or for a group.'], info: ['Ask the embassy about vaccines too', 'Health rules for travellers can change. Ask the embassy which certificates you need before you book.'] },
      { h: 'Insurance', p: ['Get travel insurance that covers medical care. Ask your insurer what to do if you fall ill in Ghana, and keep its phone number with you.'] },
      { h: 'What to pack', ul: ['Light cotton clothes that you can wash', 'Sunglasses', 'Comfortable walking shoes', 'A raincoat, if you plan to visit a forest', 'A plug adapter'] },
    ] },
    money: { title: 'Money', lede: 'Ghana uses the cedi. One cedi is 100 pesewas.', text: plan[1].text, blocks: [
      { h: 'Notes and coins', ul: ['Notes: 200, 100, 50, 20, 10, 5, 2 and 1 cedi', 'Coins: 2 cedis, 1 cedi, and 50, 20, 10, 5 and 1 pesewas'] },
      { h: 'Change your money', p: ['You can change foreign money at any bank or forex bureau. They also take traveller\'s cheques, but the rate may be a little lower than for cash.'] },
      { h: 'Cards', p: ['Visa and Mastercard are the most common. Large hotels, restaurants, supermarkets and most airlines take them. Carry cash for markets, trotros and small towns.'] },
      { h: 'Tips', p: ['Tips are welcome, but you do not have to give one. A tip is rarely part of the bill. If the service was good, you can tip your waiter, driver, porter or guide.'] },
      { h: 'The tourism levy', p: ['You may see 1% on your bill at a hotel, restaurant or tourist site. This is the tourism levy. It pays for training, new facilities and the promotion of Ghana.'] },
    ] },
    'while-you-are-here': { title: 'While you are here', lede: 'Phones, plugs, health, and going out.', text: plan[2].text, blocks: [
      { h: 'Phone and internet', p: ['You can buy a local SIM card with your passport. Many large hotels also have a business centre that can send mail and parcels for you.'] },
      { h: 'Electricity', p: ['The power is 220 to 240 volts. Most sockets take a plug with three pins, as in the United Kingdom. Some take two round pins, as in Europe.'] },
      { h: 'If you are ill', p: ['All cities and large towns have public and private hospitals and clinics. Call your travel insurer as soon as you can.'], danger: ['In an emergency, call 112', 'The call is free. It reaches the police, the fire service and the ambulance service.'] },
      { h: 'Going out', p: ['Most towns have live music, cinemas, pubs, street cafes and clubs. Accra and Kumasi also have theatres and cultural centres. Ask at your hotel what is on.'] },
      { h: 'Shopping', p: ['Buy kente in [Bonwire](places/bonwire/), and crafts at the Arts Centre in Accra. Large malls include the Junction Mall, West Hills Mall and Achimota Retail Mall in Greater Accra, Kumasi City Mall, and Takoradi Mall.'] },
      { h: 'Meeting people', p: ['People will greet you, and will be pleased if you greet them first. Ask before you take a picture of someone.'] },
    ] },
    'where-to-stay': { title: 'Where to stay', lede: 'From five-star hotels in Accra to a guest house on stilts.', text: plan[3].text, blocks: [
      { h: 'What the stars mean', p: ['The Authority inspects hotels and grades them from one star to five. Five stars is the highest. One star means that a hotel meets the lowest standard that is accepted around the world. Guest houses and budget hotels have grades of their own.'] },
      { h: 'Check the licence', p: ['A hotel without a licence may not have been checked for safety and hygiene. Search for the hotel online before you pay, or ask to see its licence.'], go: ['Check a licence', '../check-a-licence/'] },
      { h: 'Sleep somewhere different', beds: true },
      { h: 'If something goes wrong', p: ['Talk to the manager first. If that does not help, [tell the Authority](contact/), or email [{help}](mailto:{help}).'] },
    ] },
  },
  beds: { 'kakum-national-park': 'A treehouse in the forest', 'mole-national-park': 'A motel, or a safari lodge with tented chalets', nzulezu: 'A guest house on stilts', 'tafi-atome': 'A six-room guest house, or a family', 'mount-afadja': 'A six-room guest house, a family, or your own tent', bonwire: 'A family in the village' },
  contact: { title: 'Contact', lede: 'Call, write or visit, or tell us about a place you have been to.', centre: 'Contact centre', also: 'You can also call [{centre2}](tel:{centre2}), or [send a WhatsApp message]({wa}) to {whatsapp}.', office: 'Head office', near: 'To find an office near you, see [offices in the regions](../offices/).', blocks: [
    { h: 'Make a complaint', p: ['Was a hotel dirty, or did a tour company let you down? Tell us the name of the business, where it is, what happened and on which day. Email [{help}](mailto:{help}) or call.'] },
    { h: 'Rate a place you visited', p: ['You can rate a hotel, a restaurant or a tourist site online. It takes about five minutes. [Give your rating on the portal]({portal}).'] },
    { h: 'Meetings and conferences', p: ['A separate team helps people who want to hold an event in Ghana. [Contact the meetings team](../plan/meetings/).'] },
  ] },
  privacy: { title: 'Privacy', lede: 'What this website collects, and why.', blocks: [
    { h: 'What we collect', p: ['You do not need an account to use this website. We do not use advertising cookies. If you search, your words are used only to show results. If you look up your Ghanaian name, your date of birth stays on your phone or computer.', 'See [the cookies we use](cookies/).'] },
    { h: 'When you apply for a licence', p: ['You apply on the licence portal, which is a separate website. It asks for your details and your papers. This website never does.'] },
    { h: 'Your rights', p: ['The Data Protection Act, 2012 (Act 843) lets you ask what an organisation holds about you, and ask it to correct mistakes. Email [{email}](mailto:{email}).'] },
  ] },
  cookies: 'Cookies are small files that a website keeps on your phone or computer.',
  access: 'The licence portal and the application forms are not part of this website. They may not work as well with a screen reader or a keyboard. Call the contact centre on {centre} if you need help with them.',
  thanks: 'Go to the home page',
  placesText: Object.fromEntries(places.map((p) => [p.id, clean({ name: p.name, text: p.text, page: p.page && { intro: p.page.intro, parts: p.page.parts, todo: p.page.todo, season: p.page.season, there: p.page.there, stay: p.page.stay, know: p.page.know } })])),
  festivalsText: Object.fromEntries(festivals.map((f) => [f.id, clean({ name: f.name, where: f.where, when: f.when, text: f.text, page: f.page && { intro: f.page.intro, parts: f.page.parts, see: f.page.see, know: f.page.know } })])),
};

/* The translations. They are first drafts, and a fluent speaker has to check each one before it is published. */
export type Tongue = 'en' | 'fr' | 'de' | 'zh';
export const tongues = ['fr', 'de', 'zh'] as const;
const deep = <T>(v: T, change: (s: string) => string): T => (typeof v === 'string' ? change(v) : Array.isArray(v) ? v.map((x) => deep(x, change)) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, deep(x, change)])) : v) as T;
// French puts a space that does not break before ? ! : ; and inside its quotation marks.
const french = (s: string) => s.replace(/ ([?!:;»%])/g, '\u00a0$1').replaceAll('« ', '«\u00a0');
const translated: Record<(typeof tongues)[number], Translation> = { fr: deep(fr, french), de, zh };
for (const lang of tongues) { const { extra, ...words } = translated[lang]; sameShape(en, words, `tourism-${lang}`); sameShape(fr.extra.alts, extra.alts, `tourism-${lang}.alts`); }
export const wordsIn = (lang: Tongue): Words => (lang === 'en' ? en : translated[lang]);

const data: Record<string, string> = { centre: contact.centre[0], centre2: contact.centre[1], whatsapp: contact.whatsapp, wa: `https://wa.me/233${contact.whatsapp.replaceAll(' ', '').slice(1)}`, help: contact.help, email: contact.email, phone: contact.phone, portal: 'https://gta.gov.gh/' };
export const fill = (text: string, more: Record<string, string | number> = {}) => text.replace(/\{(\w+)\}/g, (_, k) => { const v = more[k] ?? data[k]; if (v === undefined) throw new Error(`Nothing to put in {${k}}`); return String(v); });

/* Opening hours, such as "9am to 4:30pm, every day". */
const dayWords: Record<string, Record<Exclude<Tongue, 'en'>, string>> = { 'every day': { fr: 'tous les jours', de: 'täglich', zh: '每天' }, 'Monday to Friday': { fr: 'du lundi au vendredi', de: 'Montag bis Freitag', zh: '周一至周五' }, 'Saturday and Sunday': { fr: 'samedi et dimanche', de: 'Samstag und Sonntag', zh: '周六和周日' } };
export const hoursIn = (lang: Tongue, text: string) => {
  if (lang === 'en') return text;
  const parts = text.split('. ').map((part) => {
    const m = /(\d+)(?::(\d+))?(am|pm) to (\d+)(?::(\d+))?(am|pm)/.exec(part), when = part.replace(m?.[0] ?? '', '').replace(/^, |, $/g, '');
    if (!m || (when && !dayWords[when])) throw new Error(`Opening hours "${text}" cannot be translated`);
    const time = (h: string, min = '', half: string) => { const n = (Number(h) % 12) + (half === 'pm' ? 12 : 0); return lang === 'fr' ? `${n}\u00a0h${min && `\u00a0${min}`}` : lang === 'de' ? `${n}${min && `:${min}`}` : `${n}:${min || '00'}`; };
    const a = time(m[1], m[2], m[3]), b = time(m[4], m[5], m[6]), days = when && dayWords[when][lang];
    const said = lang === 'fr' ? `${days} de ${a} à ${b}` : lang === 'de' ? `${days} ${a} bis ${b} Uhr` : `${days} ${a} 至 ${b}`;
    return said.trim().replace(/^./, (c) => c.toUpperCase());
  });
  return parts.join(lang === 'zh' ? '；' : '. ');
};

/* The website in one language. */
export const placeIn = (lang: Tongue, p: Place) => { const t = wordsIn(lang), w = t.placesText[p.id]; return { id: p.id, photo: p.photo, region: p.region, kind: p.kind, page: w.page, name: w.name, text: w.text, where: t.regions[p.region], called: w.name === p.name ? undefined : p.name, kindName: t.kinds[kinds.indexOf(p.kind)] }; };
export const alt = (lang: Tongue, name: string) => { if (lang === 'en') return picture(name).alt; const a = translated[lang].extra.alts[name]; if (!a) throw new Error(`Picture "${name}" has no description in ${lang}`); return a; };
/** The pages that every language has. */
export const shared = ['', 'places/', 'festivals/', 'plan/', 'plan/before-you-travel/', 'plan/money/', 'plan/while-you-are-here/', 'plan/where-to-stay/', 'contact/', 'cookies/', 'privacy/', 'accessibility/', 'thanks/', ...open.map((p) => `places/${p.id}/`), ...festivals.filter((f) => f.page).map((f) => `festivals/${f.id}/`)];
const build = (lang: (typeof tongues)[number]): Agency => {
  const t = translated[lang], x = t.extra;
  const pages = (['before-you-travel', 'money', 'while-you-are-here', 'where-to-stay'] as const).map((k) => ({ label: t.plan[k].title, path: `plan/${k}/` }));
  const top = { places: { label: t.places.label, path: 'places/' }, festivals: { label: t.festivals.label, path: 'festivals/' }, contact: { label: t.contact.title, path: 'contact/' } };
  return {
    ...englishAgency, key: `tourism/${lang}`, lang, also: alsoIn('tourism', lang, [...tongues], shared), name: x.agency, short: x.agency, parent: x.parent, search: false,
    menu: [{ ...top.places, links: [{ label: t.places.all, path: 'places/' }, ...['kakum-national-park', 'mole-national-park', 'cape-coast-castle', 'wli-waterfalls', 'nzulezu'].map((id) => ({ label: t.placesText[id].name, path: `places/${id}/` }))] }, top.festivals, { label: t.plan.index.title, path: 'plan/', links: pages }],
    quick: [top.contact],
    columns: [{ title: t.places.label, links: [{ label: t.places.all, path: 'places/' }, top.festivals, ...['cape-coast-castle', 'kakum-national-park', 'mole-national-park'].map((id) => ({ label: t.placesText[id].name, path: `places/${id}/` }))] }, { title: t.plan.index.title, links: [...pages, top.contact] },
      { title: x.inEnglish, links: [{ label: x.licences, path: '../business/' }, { label: x.check, path: '../check-a-licence/' }, { label: x.offices, path: '../offices/' }, { label: x.news, path: '../news/' }, { label: x.about, path: '../about/' }, { label: x.pictures, path: '../pictures/' }] }],
    contact: { address: contact.address, phone: contact.phone, email: contact.email },
    legal: [{ label: t.privacy.title, path: 'privacy/' }, { label: cookieTitle[lang], path: 'cookies/' }, { label: accessTitle[lang], path: 'accessibility/' }],
  };
};
export const cookieTitle: Record<Tongue, string> = { en: 'Cookies', fr: 'Cookies', de: 'Cookies', zh: 'Cookie' };
const accessTitle: Record<Tongue, string> = { en: 'Accessibility', fr: 'Accessibilité', de: 'Barrierefreiheit', zh: '无障碍' };
const agencies = { en: { ...englishAgency, also: alsoIn('tourism', 'en', [...tongues], shared) }, fr: build('fr'), de: build('de'), zh: build('zh') } satisfies Record<Tongue, Agency>;
export const agencyIn = (lang: Tongue): Agency => agencies[lang];
export const atIn = (lang: Tongue) => into(agencies[lang]);
/** Text with its facts filled in and its links made. */
export const say = (lang: Tongue, text: string, more?: Record<string, string | number>) => rich(fill(text, more), atIn(lang));
/** For the pages in /[lang]/. */
export const langPaths = () => tongues.map((lang) => ({ params: { lang } }));
/** The labels on a contact card. The footer has the same words, with a colon after them. */
const bare = (w: string) => w.replace(/[\s\u00a0]*[:：]$/, '');
export const contactWords = Object.fromEntries((['en', ...tongues] as Tongue[]).map((l) => [l, l === 'en' ? undefined : { phone: bare(shell[l].footer!.phone), email: bare(shell[l].footer!.email), visit: l === 'fr' ? 'Adresse' : l === 'de' ? 'Adresse' : '地址', digitalAddress: shell[l].footer!.digitalAddress }])) as Record<Tongue, { phone: string; email: string; visit: string; digitalAddress: string } | undefined>;
