// The Cyber Security Authority in Twi, Ewe and Hausa. The words are in csa-tw.ts, csa-ee.ts and csa-ha.ts. Everything else comes from csa.ts.
import { into, rich, sameShape, type Agency } from './agency';
import { agency as english, also, contact, languages, report, scams, tel, type Local } from './csa';
import { ee } from './csa-ee';
import { ha } from './csa-ha';
import { tw, type CsaText } from './csa-tw';
import { words } from './words';

export const text: Record<Local, CsaText> = { tw, ee, ha };
for (const lang of languages) sameShape(tw, text[lang], `csa-${lang}`);
for (const s of scams) if (!(s.slug in tw.scams.list)) throw new Error(`csa-tw has no words for ${s.slug}`);
export const paths = () => languages.map((lang) => ({ params: { lang } }));

/** The scams that have a page in these languages. The others lead to the English page. */
export const pages = Object.keys(tw.pages) as (keyof CsaText['pages'])[];
/** Every scam, in the order of the English list. */
export const scamLinks = (lang: Local) => scams.map((s) => {
  const t = text[lang], [label, about] = t.scams.list[s.slug as keyof CsaText['scams']['list']] as [string, string], here = pages.includes(s.slug as never);
  return { slug: s.slug, label: here ? label : `${label} ${t.english}`, text: about, path: `${here ? '' : '../'}scams/${s.slug}/` };
});
const settings = (lang: Local): Agency => {
  const t = text[lang], n = t.nav, e = t.inEnglish;
  const legal = [{ label: n.privacy, path: 'privacy/' }, { label: n.cookies, path: 'cookies/' }, { label: n.accessibility, path: 'accessibility/' }];
  return {
    ...english, key: `csa/${lang}`, lang, also: also(lang), parent: t.country, search: false,
    menu: [{ label: n.report, path: 'report/' }, { label: n.scams, path: 'scams/', links: scamLinks(lang).filter((s) => pages.includes(s.slug as never)) }, { label: n.children, path: 'advice/children/' }],
    quick: [{ label: n.contact, path: 'contact/' }],
    columns: [
      { title: t.columns.help, links: [{ label: n.report, path: 'report/' }, { label: n.scams, path: 'scams/' }, { label: n.children, path: 'advice/children/' }, { label: n.contact, path: 'contact/' }] },
      { title: t.columns.english, links: [{ label: e.alerts, path: '../alerts/' }, { label: e.licences, path: '../licences/' }, { label: e.news, path: '../news/' }, { label: e.about, path: '../about/' }] },
    ],
    legal,
  };
};
export const agencies = Object.fromEntries(languages.map((lang) => [lang, settings(lang)])) as Record<Local, Agency>;

/** Everything one translated page needs. */
export const inLanguage = (lang: Local) => {
  const at = into(agencies[lang]);
  const facts: Record<string, string> = { n: report.short, number: `[${report.short}](${tel(report.short)})`, whatsapp: `[${report.whatsapp}](${report.chat})`, email: `[${contact.email}](mailto:${contact.email})` };
  const fill = (line: string) => line.replace(/\{(\w+)\}/g, (_, name) => { const fact = facts[name]; if (!fact) throw new Error(`No fact called ${name}`); return fact; });
  return { at, t: text[lang], words: words[lang], fill, html: (line: string) => rich(fill(line), at) };
};
