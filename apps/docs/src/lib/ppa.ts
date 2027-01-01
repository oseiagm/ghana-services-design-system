// The facts behind the Public Procurement Authority example. They come from ppa.gov.gh, read on 1 January 2027, and from the law it administers: the Public Procurement Act, 2003 (Act 663) as amended by Act 914 (2016) and Act 1139 (2025), and L.I. 2516 (2025).
// Money limits come only from L.I. 2516 and from statements by the Chief Executive. Where a figure could not be confirmed it is left out, and the reader is sent to PPA.
import { url } from './url';
import type { Agency } from './agency';
import mark from '../assets/ppa/mark.png';
/** An address inside the example, such as at('rules/'). */
export const at = (path = '') => url(`/examples/ppa/${path}`);
/** A page on the real website. */
export const ppa = (path = '') => `https://www.ppa.gov.gh/${path}`;
const upload = (path: string) => `https://ekbc.lon1.cdn.digitaloceanspaces.com/ekbc/ppa-gov-gh/legacy/wp-content/uploads/${path}`;
export const tel = (n: string) => `tel:${n.replaceAll(' ', '')}`;
export const cedis = (n: number) => `GH₵ ${n.toLocaleString('en-GB')}`;

export const contact = {
  phone: '+233 30 273 8140', more: ['+233 55 256 5494', '+233 50 584 6550'], training: ['+233 302 296 4607', '+233 55 185 8858'],
  email: 'info@ppa.gov.gh', trainingEmail: 'training@ppa.gov.gh', hours: 'Monday to Friday, 8am to 5pm',
  address: 'Kanda, Accra',
};
/** The real services. Nothing here is copied: every link leaves this example. */
export const services = {
  ghaneps: 'https://www.ghaneps.gov.gh/epps/home.do',
  ghanepsTenders: 'https://www.ghaneps.gov.gh/epps/quickSearchAction.do?searchSelect=6&selectedItem=quickSearchAction.do%3FsearchSelect%3D6',
  ghanepsAwards: 'https://www.ghaneps.gov.gh/epps/viewAllAwardedContracts.do?selectedItem=viewAllAwardedContracts.do',
  plans: 'https://www.ghaneps.gov.gh/epps/app/searchPlan.do',
  supplier: 'https://suppliers.ppa.gov.gh', signup: 'https://suppliers.ppa.gov.gh/user/supplier/signup',
};
export const offices = [
  { name: 'Head office, Accra', lines: ['Kanda, Accra'], phones: [contact.phone, ...contact.more], email: contact.email },
  { name: 'Kumasi Zonal Office', lines: ['PPA Kumasi Zonal Office', 'Nyarko Plaza', 'Ahodwo Roundabout'], phones: ['020 721 7866'] },
  { name: 'Takoradi Zonal Office', lines: ['PPA Takoradi Zonal Office', 'Box AX 5, Takoradi', 'Digital address: WS-292-2203'], phones: ['031 200 0303', '050 662 7399'] },
];

/** The money limits of L.I. 2516. The Regulations are not online at an official address, so these come from news reports and trade.gov. Check them against a printed copy. */
export const limits = { goods: 800000, goodsBefore: 100000, worksReview: 54000000, ictGoods: 40000000, ictWorks: 54000000, ictTechnical: 20000000 };
export const lawNow = [
  { year: '2003', name: 'Public Procurement Act (Act 663)', text: 'Created the Authority and set the rules for buying with public money.' },
  { year: '2016', name: 'Public Procurement (Amendment) Act (Act 914)', text: 'Changed the tender committees, the approval limits and the rules on suspending suppliers.' },
  { year: '2025', name: 'Public Procurement (Amendment) Act (Act 1139)', text: 'Bodies that buy with central government money need a commitment authorisation first.' },
  { year: '2026', name: 'Regulations L.I. 2516', text: 'New money limits. They replaced the limits in the Acts from 4 February 2026.' },
];

const file = (label: string, href: string, note: string) => ({ label, href, note });
export const documents = [
  { title: 'The law', files: [file('Public Procurement Act, 2003', upload('2019/01/Public-Procurement-Act-2003-Act-663.pdf'), 'Act 663, PDF'), file('Public Procurement Act as amended in 2016', upload('2019/01/Public-Procurement-Amendment-Act-2016-ACT663_RePrinted.pdf'), 'Act 663 with Act 914, PDF'), file('PPA Regulations', upload('2023/05/PPA_Regulations_2022.pdf'), '2022, PDF')] },
  { title: 'Policies and manuals', files: [file('Policy on minor and low value procurement', upload('2019/06/Policy-on-LV-and-MP.pdf'), 'Goods, works and technical services, PDF'), file('PPA documentation and records management', upload('2019/01/PPA-Documentation-Records-Management.pdf'), 'Manual, PDF')] },
];
export const pages = {
  tenderDocs: ppa('documents/standard-tender-revised'), oldTenderDocs: ppa('documents/standard-tender-old'), policies: ppa('documents/policies'), manuals: ppa('documents/manuals'),
};

export const leaders = { ceo: { name: 'Frank Mante', role: 'Chief Executive Officer' }, chair: { name: 'Basil Ahiable', role: 'Chair of the Board' } };
export const formerChairs = [['Mr. Basil Ahiable', '2025 to now'], ['Professor Christopher Ameyaw-Akumfi', '2021 to 2024'], ['Professor Douglas Boateng', '2017 to 2021'], ['Commodore Steve G. Obimpeh (Rtd)', '2010 to 2016'], ['Mr. Kwasi Abbey Sam', '2006 to 2009']];
export const formerCeos = [['Mr. Adjenim Boateng Adjei', '2004 to 2009, and 2017 to 2020'], ['Mr. Samuel Sallas-Mensah', '2010 to 2016']];

/** Newest first. The date is the day the news was reported. */
export const stories = [
  { slug: 'goods-limit', title: 'Heads of public bodies can approve goods up to GH₵ 800,000', when: '9 November 2026', text: 'The Chief Executive told the Public Procurement Forum that the old limit of GH₵ 100,000 has gone up.',
    source: { label: 'Read the report on Citi Newsroom', href: 'https://www.citinewsroom.com/2026/11/procurement-threshold-for-goods-increased-to-gh%C2%A2800000-ppa/' },
    body: ['At the 12th Public Procurement Forum in Accra, the Chief Executive, Frank Mante, said the limit for goods in Categories A, B and C has gone up from GH₵ 100,000 to GH₵ 800,000.', 'Below this limit, the head of a public body can approve a purchase of goods without sending it to a review committee. A vehicle that costs less than GH₵ 800,000 is one example.', 'The higher limit does not remove the other rules. Bodies that buy with central government money still need a commitment authorisation from the Ministry of Finance.'], next: { label: 'See all the money limits', path: 'rules/thresholds/' } },
  { slug: 'single-source', title: 'The Board chair asks for clearer words on single-source buying', when: '20 April 2026', text: 'Some words in the Act, such as "agency", are not clear. A bill has gone to Parliament.',
    source: { label: 'Read the report on MyJoyOnline', href: 'https://www.myjoyonline.com/ppa-clarifies-single-source-procurement-rules-to-curb-interpretation-gaps/' },
    body: ['Basil Ahiable, the chair of the PPA Board, said that some words in the Act are not clear, and that this has left gaps when people apply the rules on single-source buying.', 'The Board and the Minister of Finance have sent a bill to Parliament to make the words clear. One example is the word "agency" in section 41B.', 'A bill is not law until Parliament passes it and the President signs it. Single-source buying still needs the approval of PPA.'], next: { label: 'How public bodies buy', path: 'rules/methods/' } },
  { slug: 'new-limits', title: 'PPA tells public bodies to use the new money limits at once', when: '23 February 2026', text: 'The limits in L.I. 2516 apply now. Bodies must use them when they make their procurement plans.',
    source: { label: 'Read the report on Rainbow Radio', href: 'https://rainbowradioonline.com/2026/02/23/ppa-directs-immediate-enforcement-of-new-public-procurement-thresholds-under-l-i-2516/' },
    body: ['The PPA Board told every public body that the limits in L.I. 2516 apply straight away. The Regulations change the Second, Third and Fifth Schedules of Act 663.', 'The Board asked bodies to use the new limits when they make their procurement plans.', 'The Board thanked the Ministry of Finance, the Attorney-General’s Department and Parliament.'], next: { label: 'See the money limits', path: 'rules/thresholds/' } },
  { slug: 'commitment', title: 'Public bodies need permission before they commit central money', when: '2 April 2025', text: 'Act 1139 adds section 24A to the Procurement Act.',
    source: { label: 'Read the Act in Parliament’s library', href: 'https://repository.parliament.gh/server/api/core/bitstreams/d86232b4-8995-4442-903f-4c70f87606f6/content' },
    body: ['The Public Procurement (Amendment) Act, 2025 (Act 1139) became law on 2 April 2025. It adds section 24A to Act 663.', 'A public body that buys with central government money cannot go ahead without a commitment authorisation from the Minister of Finance. The bodies that approve procurement cannot approve it without one.', 'The Act also makes it an offence to approve a commitment that nobody authorised.'], next: { label: 'The law in force', path: 'rules/law/' } },
];

export interface Entry { label: string; path: string; text: string; more?: string }
export const sell: Entry[] = [
  { label: 'How to sell to government', path: 'sell/', text: 'Five steps, from registering to being paid.', more: 'supplier contractor consultant bid business' },
  { label: 'Register as a supplier', path: 'sell/register/', text: 'Sign up on PPA’s supplier portal.', more: 'registration certificate portal signup' },
  { label: 'GHANEPS', path: 'sell/ghaneps/', text: 'The electronic system for tenders and contracts.', more: 'egp electronic procurement ghaneps.gov.gh ocds' },
  { label: 'Find tenders and contract awards', path: 'sell/tenders/', text: 'Open tenders, expressions of interest and awarded contracts.', more: 'opportunities notice bid award contracts prequalification eoi' },
];
export const rules: Entry[] = [
  { label: 'Who the rules apply to', path: 'rules/', text: 'Every body that spends public money.', more: 'scope ministries assemblies schools hospitals state enterprises act 663 section 14' },
  { label: 'How public bodies buy', path: 'rules/methods/', text: 'Tender, quotations, restricted and single-source.', more: 'methods competitive tendering single source restricted rfq quotation framework agreement' },
  { label: 'Money limits (thresholds)', path: 'rules/thresholds/', text: 'Who can approve a purchase, and up to how much.', more: 'threshold limit 800000 li 2516 approve committee ict international' },
  { label: 'The law in force', path: 'rules/law/', text: 'Act 663, Act 914, Act 1139 and L.I. 2516.', more: 'act regulations amendment legislation' },
  { label: 'Planning and price tools', path: 'rules/planning/', text: 'Procurement plans, the cost estimator and price lists.', more: 'plan estimator price list common user items' },
];
export const documentLinks: Entry[] = [
  { label: 'Laws, manuals and policies', path: 'documents/', text: 'The Acts, the Regulations and PPA policies to download.', more: 'download pdf act regulations policy manual' },
  { label: 'Standard tender documents', path: 'documents/standard-tender/', text: 'The forms public bodies use for goods, works and consultants.', more: 'bidding documents templates rfp rfq quotation framework' },
];
export const complain: Entry[] = [
  { label: 'Complain about a tender', path: 'complaints/', text: 'Three steps, and the days you have for each.', more: 'appeal grievance review unfair award administrative review' },
  { label: 'Barred suppliers', path: 'complaints/barred/', text: 'Why PPA suspends suppliers, and where the list is.', more: 'debarment suspension blacklist ineligible section 22a' },
];
export const learn: Entry[] = [
  { label: 'Training', path: 'training/', text: 'Workshops for procurement staff, and GHANEPS training.', more: 'course workshop calendar capacity building' },
  { label: 'Reports and publications', path: 'reports/', text: 'Annual reports, assessments and the e-bulletin.', more: 'annual report assessment bulletin maturity' },
];
export const about: Entry[] = [
  { label: 'What PPA does', path: 'about/', text: 'The regulator of public buying since 2003.', more: 'mandate vision mission values history functions' },
  { label: 'Leadership', path: 'about/leadership/', text: 'The Chief Executive and the Board chair.', more: `${leaders.ceo.name} ${leaders.chair.name} board chief executive` },
  { label: 'Offices', path: 'offices/', text: 'Accra, Kumasi and Takoradi.', more: 'zonal address kanda' },
];
export const site: Entry[] = [
  { label: 'Privacy', path: 'privacy/', text: 'What this website keeps about you.' }, { label: 'Cookies', path: 'cookies/', text: 'The small files this website uses.' },
  { label: 'Accessibility', path: 'accessibility/', text: 'How to use this website your way.' }, { label: 'Site map', path: 'site-map/', text: 'Every page on this website.' },
];
const other: Entry[] = [{ label: 'Contact', path: 'contact/', text: 'Phone, email and office hours.' }, { label: 'News', path: 'news/', text: 'What has changed.' }];
export const sections = {
  sell: { title: 'Sell to government', path: 'sell/', links: sell }, rules: { title: 'The rules', path: 'rules/', links: rules }, documents: { title: 'Documents', path: 'documents/', links: documentLinks },
  complain: { title: 'Complaints', path: 'complaints/', links: complain }, learn: { title: 'Training and reports', path: 'training/', links: learn }, about: { title: 'About PPA', path: 'about/', links: about },
};
export type Section = keyof typeof sections;
/** The menu beside a page. */
export const beside = (section: Section, here: string) => [{ title: sections[section].title, items: sections[section].links.map((l) => ({ label: l.label, href: at(l.path), current: here === at(l.path) })) }];
export const index = [
  ...Object.values(sections).flatMap((s) => s.links.map((l) => ({ ...l, kind: s.title }))), ...other.map((l) => ({ ...l, kind: 'Help' })),
  ...stories.map((s) => ({ label: s.title, path: `news/${s.slug}/`, text: s.text, kind: 'News' })), ...site.map((l) => ({ ...l, kind: 'This website' })),
];

const inside = (links: Entry[]) => links.map(({ label, path }) => ({ label, path }));
export const agency: Agency = {
  key: 'ppa', name: 'Public Procurement Authority', short: 'PPA', source: 'ppa.gov.gh', mark, tone: 'white', search: true, cookie: 'gs-ppa-cookies', problem: 'contact/',
  menu: [
    { label: 'Sell to government', path: 'sell/', links: inside(sell) }, { label: 'The rules', path: 'rules/', links: inside(rules) },
    { label: 'Documents', path: 'documents/', links: inside(documentLinks) }, { label: 'Complaints', path: 'complaints/', links: inside(complain) }, { label: 'Training and reports', path: 'training/', links: inside(learn) },
  ],
  quick: [{ label: 'About', path: 'about/' }, { label: 'News', path: 'news/' }, { label: 'Contact', path: 'contact/' }],
  columns: [
    { title: 'Most used', links: [{ label: 'Find tenders and awards', path: 'sell/tenders/' }, { label: 'Register as a supplier', path: 'sell/register/' }, { label: 'Money limits', path: 'rules/thresholds/' }, { label: 'Standard tender documents', path: 'documents/standard-tender/' }, { label: 'Complain about a tender', path: 'complaints/' }] },
    { title: 'PPA', links: [{ label: 'What PPA does', path: 'about/' }, { label: 'Leadership', path: 'about/leadership/' }, { label: 'News', path: 'news/' }, { label: 'Offices', path: 'offices/' }, { label: 'Training', path: 'training/' }] },
  ],
  contact: { address: contact.address, phone: contact.phone, email: contact.email, hours: contact.hours },
  social: [], legal: inside(site),
};
