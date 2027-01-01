// The Ministry of Foreign Affairs in other languages. The words are in foreign-affairs-words, and every fact comes from foreign-affairs.ts.
import { alsoIn, into, rich, sameShape, type Agency, type Link } from './agency';
import { agency as english, certificate, contact, countries, evisa, media, missions, passportHelp, translated, translatedPages, visaHelp } from './foreign-affairs';
import { ar } from './foreign-affairs-words/ar';
import { es } from './foreign-affairs-words/es';
import { fr, type Text } from './foreign-affairs-words/fr';
import { pt } from './foreign-affairs-words/pt';
import { rightToLeft } from './words';

export type Translated = (typeof translated)[number];
const texts: Record<Translated, Text> = { fr, ar, pt, es };
/** For getStaticPaths: the same pages in every language. */
export const everyLanguage = () => translated.map((lang) => ({ params: { lang } }));

const clean = (text: string) => text.replaceAll('~', '\u00a0');
/** Fails the build if a name has no translation, so that no English word slips in. */
const from = (names: Record<string, string>, lang: string) => (name: string) => { const found = names[name]; if (!found) throw new Error(`No ${lang} for "${name}"`); return clean(found); };
const put = (text: string, values: Record<string, string | number>) => clean(text.replace(/\{(\w+)\}/g, (_, key) => { if (!(key in values)) throw new Error(`No fact called "${key}"`); return String(values[key]); }));

/** Opening times are written in one English style, such as "Consular: Monday to Friday, 9am to 12.30pm". Anything else fails the build. */
const clockTime = '\\d{1,2}(?:\\.\\d\\d)?[ap]m';
const style = new RegExp(`^(Consular: |Applications: )?([A-Z][a-z]+day(?: to [A-Z][a-z]+day|(?:, [A-Z][a-z]+day)* and [A-Z][a-z]+day)?), (${clockTime} to ${clockTime}(?: and ${clockTime} to ${clockTime})?)(?:, except ([A-Z][a-z]+day))?$`);
const opening = (t: Text['hours'], lang: string) => {
  const day = from(t.day, lang);
  const clock = (time: string) => { const [, h, m = '00', half] = time.match(/^(\d+)(?:\.(\d\d))?([ap]m)$/)!; return t.clock((Number(h) % 12) + (half === 'pm' ? 12 : 0), m); };
  const upper = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);
  const part = (text: string) => {
    const until = text.match(new RegExp(`^Visa applications until (${clockTime})$`)); if (until) return put(t.until, { a: clock(until[1]) });
    const found = text.match(style); if (!found) throw new Error(`Opening times in a new style: "${text}"`);
    const [, before, days, times, except] = found, [a, b] = days.split(' to ');
    const names = b ? [] : days.split(/, | and /).map(day);
    const when = b ? put(t.days, { a: day(a), b: day(b) }) : names.length > 1 ? names.slice(0, -1).join(t.list) + t.and + names.at(-1) : names[0];
    const said = [when, times.split(' and ').map((x) => { const [start, end] = x.split(' to '); return put(t.times, { a: clock(start), b: clock(end) }); }).join(t.and), ...(except ? [put(t.except, { a: day(except) })] : [])].join(t.comma);
    return before ? clean(before === 'Consular: ' ? t.consular : t.applications) + said : upper(said);
  };
  return (text: string) => (text === 'Day and night, every day' ? clean(t.always) : text.split(/(?<=[a-z]{2})\. /).map(part).join('. '));
};

const make = (lang: Translated) => {
  const t = texts[lang]; sameShape(t, fr, `foreign-affairs-words/${lang}`);
  // Latin letters and money inside Arabic need a wall around them, or the numbers change places. These two characters do what <bdi> does.
  const own = (text: string) => (rightToLeft.includes(lang) ? `\u2066${text}\u2069` : text);
  const region = from(t.region, lang), kind = from(t.kind, lang), use = from(t.use, lang), country = from(t.country, lang), city = from(t.city, lang), hours = opening(t.hours, lang);
  for (const m of missions) { region(m.region); kind(m.kind); country(m.country); city(m.city); if (m.hours) hours(m.hours); m.phones?.forEach((p) => p.use && use(p.use)); }
  const facts = {
    countries: countries.length, cost: evisa.cost, hours: evisa.hours, within: evisa.within, stay: evisa.stay, certificate: own(certificate.cost), from: certificate.days[0], to: certificate.days[1],
    phone: contact.phone, email: contact.email, mediaEmail: media.email, visaHours: hours(visaHelp.hours), passportHours: hours(passportHelp.hours),
  };
  const say = (text: string, more: Record<string, string | number> = {}) => put(text, { ...facts, ...more });
  const s = Object.fromEntries(Object.entries(t.site).map(([key, text]) => [key, clean(text)])) as Text['site'];
  const visitPages: Link[] = [{ label: s.need, path: 'visit/' }, { label: s.evisa, path: 'visit/evisa/' }, { label: s.other, path: 'visit/other-visas/' }];
  const agency: Agency = {
    ...english, key: `foreign-affairs/${lang}`, lang, also: alsoIn('foreign-affairs', lang, [...translated], translatedPages),
    name: s.name, short: s.name, parent: s.parent, search: false,
    menu: [{ label: s.visit, path: 'visit/', links: visitPages.slice(1) }, { label: s.embassies, path: 'missions/' }, { label: s.abroad, path: 'abroad/' }],
    quick: [{ label: s.contact, path: 'contact/' }],
    columns: [
      { title: s.visit, links: visitPages },
      { title: s.outside, links: [{ label: s.find, path: 'missions/' }, { label: s.abroad, path: 'abroad/' }, { label: s.certificate, path: 'documents/travel-certificate/' }] },
      { title: s.inEnglish, links: [{ label: s.passports, path: '../passports/' }, { label: s.legalise, path: '../documents/legalise/' }, { label: s.news, path: '../news/' }, { label: s.about, path: '../about/' }] },
    ],
    contact: { ...english.contact, address: english.contact.address && own(english.contact.address), hours: hours(contact.hours) },
    legal: [{ label: s.privacy, path: 'privacy/' }, { label: s.cookies, path: 'cookies/' }, { label: s.access, path: 'accessibility/' }],
  };
  const at = into(agency);
  return {
    lang, t, s, agency, at, region, kind, use, country, city, hours, visitPages, own, say,
    /** The same, for text that can hold links. */
    html: (text: string) => rich(say(text), at),
    /** For ContactDetails. */
    details: Object.fromEntries(Object.entries(t.details).map(([key, text]) => [key, clean(text)])) as Text['details'],
  };
};
export const inLanguage = Object.fromEntries(translated.map((lang) => [lang, make(lang)])) as Record<Translated, ReturnType<typeof make>>;
