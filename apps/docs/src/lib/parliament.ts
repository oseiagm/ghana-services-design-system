// The content of the Parliament of Ghana example. Facts come from parliament.gh, read on 1 January 2027, and are put in plainer words.
// The lists of members, bills, committees and papers are in src/assets/parliament. Never fill a gap with a guess.
import { into, type Agency, type Link } from './agency';
import mark from '../assets/parliament/logo.png';
import memberList from '../assets/parliament/members.json';
import billList from '../assets/parliament/bills.json';
import committeeList from '../assets/parliament/committees.json';
import profileList from '../assets/parliament/profiles.json';
import paperList from '../assets/parliament/papers.json';
export interface Entry extends Link { text: string }

export interface Member { id: number; name: string; seat: string; party: string }
export const members: Member[] = memberList;
export const parties = { NDC: 'National Democratic Congress', NPP: 'New Patriotic Party', Independent: 'Independent' } as Record<string, string>;
export const count = (party: string) => members.filter((m) => m.party === party).length;
const slugs = new Map(members.map((m) => [m.id, m.name.toLowerCase().normalize('NFD').replace(/[^a-z0-9]+/g, ' ').trim().replaceAll(' ', '-')]));
export const slug = (m: Member) => slugs.get(m.id)!;
export const profile = (m: Member) => at(`members/${slug(m)}/`);
/** From each Member's own page. Dates of birth, religion and home towns are left out: nobody needs them to reach an MP. */
export interface Details { email: string; ext: string; before: number[]; study: string[][]; work: string[][] }
export const details = (m: Member) => (profileList as unknown as Record<string, Details>)[m.id];

export interface Bill { title: string; by: string; laid: string; gazetted: string; file: string; kb: number; about: string }
export const bills: Bill[] = billList;
export const subjects = ['Money and tax', 'Justice and security', 'Education', 'Resources and transport', 'Health and society', 'Government'];

export interface Committee { slug: string; name: string; kind: string; does: string; seats: string[][] }
export const committees: Committee[] = committeeList;
/** The names of some committees start with "Committee on", and others end in "Committee". */
export const called = (c: Committee) => ['Appointments', 'Budget', 'Business', 'Finance', 'House', 'Public Accounts', 'Standing Orders', 'Ways and Means', 'Winnowing'].includes(c.name) ? `${c.name} Committee` : c.name === 'Selection' ? 'Committee of Selection' : `Committee on ${c.name}`;

export interface Paper { t: string; file: string; kb: number }
export const papers = paperList as Record<'OP' | 'VP' | 'HS' | 'BS', Paper[]>;

const folder = 'https://www.parliament.gh/epanel/docs/';
export const file = (path: string) => folder + path.split('/').map(encodeURIComponent).join('/');
export const size = (kb: number) => kb < 1000 ? `${kb} KB` : `${(kb / 1024).toFixed(1)} MB`;
export const day = (date: string) => new Date(date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

export const contact = { address: 'Parliament House, Accra', phone: '030 263 3030', email: 'info@parliament.gh', museum: 'museum@parliament.gh' };
export const live = { youtube: 'https://www.youtube.com/@parliamentofghana816', facebook: 'https://www.facebook.com/Parliament.of.Ghana/videos', whatsapp: 'https://whatsapp.com/channel/0029Vaiwto3B4hdQrkQV1D0E' };
export const booking = { museum: 'https://chea-ar.parliament.gh/museum/', group: 'https://www.parliament.gh/visit' };

export const leaders = {
  chair: [['Rt. Hon. Alban S. K. Bagbin', 'Speaker of Parliament'], ['Hon. Bernard Ahiafor', 'First Deputy Speaker', 'Akatsi South'], ['Hon. Andrew Asiamah Amoako', 'Second Deputy Speaker', 'Fomena']],
  majority: [['Hon. James Agalga', 'Majority Leader', 'Builsa North'], ['Hon. George Kweku Ricketts-Hagan', 'Deputy Majority Leader', 'Cape Coast South'], ['Hon. Rockson-Nelson Etse Kwami Dafeamekpor', 'Majority Chief Whip', 'South Dayi'], ['Hon. Comfort Doyoe Cudjoe', 'First Deputy Majority Whip', 'Ada'], ['Hon. Richard Acheampong', 'Second Deputy Majority Whip', 'Bia East']],
  minority: [['Hon. Osahen A. K. Afenyo-Markin', 'Minority Leader', 'Effutu'], ['Hon. Patricia Appiagyei', 'Deputy Minority Leader', 'Asokwa'], ['Hon. Frank Annoh-Dompreh', 'Minority Chief Whip', 'Nsawam/Adoagyiri'], ['Hon. Habib Iddrisu', 'First Deputy Minority Whip', 'Tolon'], ['Hon. Jerry Ahmed Shaib', 'Second Deputy Minority Whip', 'Weija-Gbawe']],
};

export const speakers = [
  ['Rt. Hon. Alban Kingsford Sumana Bagbin', '7 January 2021 to now'], ['Rt. Hon. Prof. Aaron Mike Oquaye', '7 January 2017 to 6 January 2021'], ['Rt. Hon. Edward Doe Adjaho', '7 January 2013 to 6 January 2017'],
  ['Rt. Hon. Justice Joyce Adeline Bamford-Addo', '7 January 2009 to 6 January 2013'], ['Rt. Hon. Ebenezer Begyina Sekyi Hughes', '7 January 2005 to 6 January 2009'], ['Rt. Hon. Peter Ala Adjetey', '7 January 2001 to 6 January 2005'], ['Rt. Hon. Justice Daniel Francis Annan', '7 January 1993 to 6 January 2001'],
];
export const earlierSpeakers = [
  ['Hon. Justice J. Hackenburg Griffiths-Randolph', '24 September 1979 to 31 December 1981'], ['Hon. Justice Nii Amaa Ollenu', 'October 1969 to 13 January 1972'], ['Hon. Kofi Asante Ofori Atta', '10 June 1965 to 24 February 1966'],
  ['Hon. Joseph Richard Asiedu', 'July 1960 to June 1965'], ['Hon. Justice Augustus Molade Akiwumi', 'February 1958 to June 1960'], ['Sir Emmanuel Charles Quist', 'March 1951 to December 1957'],
];

/** How a bill becomes law, from the Standing Orders of Parliament and article 106 of the Constitution. */
export const stages = [
  { title: 'Notice in the Gazette', short: 'The bill is published for everyone to read.', text: ['The bill is published in the Gazette at least 14 days before it comes to the House.', 'It comes with a memorandum that says what is wrong with the law now and how the bill would fix it. It also comes with an analysis of what it would cost.'] },
  { title: 'First Reading', short: 'The bill comes to the House.', text: ['A Minister, a Member or the chairperson of a committee presents the bill. The Clerk reads its long title aloud.', 'There is no debate yet. The bill goes on Parliament\u2019s website within 7 days.'] },
  { title: 'Committee', short: 'A committee studies it, and can ask the public.', text: ['The Speaker sends the bill to the committee that deals with its subject. The committee studies it in detail, and may hold public hearings and ask for written views.', 'A bill from the President cannot stay in committee for more than 3 months. The committee then reports to the House.'] },
  { title: 'Second Reading', short: 'Members debate the idea behind it.', text: ['Members debate the principles of the bill, using the committee\u2019s report. Then they decide if it should go on.'] },
  { title: 'Consideration Stage', short: 'Members go through it clause by clause.', text: ['At least 2 sitting days later, the House goes through the bill clause by clause. Members can propose changes, and the House agrees to them or not.', 'If there are many changes, the Speaker may send them to be sorted first. This is called winnowing.'] },
  { title: 'Third Reading', short: 'The House passes the bill.', text: ['At least 1 sitting day later, the House decides if the bill should pass. The Clerk reads the long title aloud, and the bill is passed.'] },
  { title: 'Assent', short: 'The President signs it into law.', text: ['The Clerk checks the final text and sends it to the President. The President has 7 days to agree or refuse, unless the bill goes to the Council of State.'] },
  { title: 'In force', short: 'It is published as an Act.', text: ['The new law starts to work after it is published in the Gazette. Parliament can also set a later date.'] },
];

export type Block = string | { title: string } | { quote: string; name: string; role: string };
export interface Story { slug: string; title: string; date: string; text: string; picture?: string; body: Block[] }
const speaker = { name: 'Rt. Hon. Alban S. K. Bagbin', role: 'Speaker of Parliament' };
export const stories: Story[] = [
  { slug: 'media-awards', title: 'Speaker asks the media to be watchdogs, not lapdogs', date: '2026-11-09', picture: 'media-awards', text: 'The Speaker spoke at the 30th Ghana Journalists Association Media Awards in Accra.', body: [
    'The Speaker of Parliament has asked journalists to hold people in power to account, and to fight false information and hate speech. The Speaker spoke at the 30th Ghana Journalists Association (GJA) Media Awards on Saturday 7 November 2026, at the La Palm Royal Beach Hotel in Accra.',
    'The Speaker praised journalists who have looked into illegal mining (galamsey), corruption, human rights abuses and child abuse in schools. But the power to inform must never become the power to misinform, the Speaker said.',
    { title: 'Parliament and the press' }, 'The Speaker told journalists that "the House is your house", and that its doors stay open to them. They were asked to explain what new laws say and what they change for ordinary people.',
    'Parliament is ready to work with the GJA and others on a Private Member\u2019s Bill to improve how journalists work.', 'President John Dramani Mahama and the Asantehene, Otumfuo Osei Tutu II, who is Patron of the Awards, were there.'] },
  { slug: 'audit-committee', title: 'New Audit Committee for the Parliamentary Service Board', date: '2026-10-28', text: 'Five members will look at how Parliament uses its money.', body: [
    'The Speaker has inaugurated a five-member Audit Committee for the Parliamentary Service Board. It checks how Parliament\u2019s money is used and how risks are managed.', 'The Speaker said that Parliament must meet the same standards that it expects of others, and thanked the committee that was set up in 2022.',
    { title: 'Who is on it' }, 'Conrad Dumbah, Acting Director-General of the Internal Audit Agency, chairs the committee. The other members are Dr Mark Arhin of the Internal Audit Agency, Joyce Opoku-Duodu of the Institute of Chartered Accountants, the Clerk to Parliament, Ebenezer Ahumah Djietror, and Daniel Chirawura, Chief Finance Officer of the Parliamentary Service.'] },
  { slug: 'afram-plains', title: 'Committee inspects farm projects in Afram Plains', date: '2026-10-02', picture: 'afram-plains', text: 'Members visited a Farmer Services Centre and two large farms in Kwahu Afram Plains South.', body: [
    'The Committee on Food, Agriculture and Cocoa Affairs has visited farm projects in the Kwahu Afram Plains South District, to see how the work is going.', 'Members saw the Farmer Services Centre at Tokoratwene, the 900-hectare Konadu Farm and the 250-hectare Ekye Farm. The centre will give small farmers machines and supplies. There are plans for 275 centres across the country.',
    'The chairperson, Hon. Dr Godfred Seidu Jasaw, asked the Ministry of Finance to release money on time, so that the work can end by 31 December 2026. The Ranking Member, Hon. Isaac Yaw Opoku, asked the contractor to keep up the pace.', 'Project managers said that the work at Konadu Farm was 99 percent complete.'] },
  { slug: 'food-buffer-stock', title: 'Committee visits the National Food Buffer Stock Company', date: '2026-09-30', picture: 'nafco', text: 'Members went to Kumasi to see how Ghana stores food, and what gets in the way.', body: [
    'The Committee on Food, Agriculture and Cocoa Affairs has visited the National Food Buffer Stock Company (NAFCO) in Kumasi.', 'The Deputy Chief Executive Officer, Osmond Amoah, told members that people have built on part of the company\u2019s land. NAFCO also needs more storage space and money.',
    { title: 'What NAFCO asked for' }, 'NAFCO asked Parliament to think about making national food stores security zones. It also asked for a fund that it can use all year to buy food from farmers.', 'The chairperson, Hon. Dr Godfred Seidu Jasaw, said that the committee was impressed with the progress at NAFCO.'] },
  { slug: 'speaker-ruling', title: 'Speaker rules on a motion about drug seizures', date: '2026-09-29', text: 'A Private Member\u2019s Motion for a parliamentary inquiry was not admitted.', body: [
    'The Speaker has ruled that a Private Member\u2019s Motion cannot be admitted in its present form. The motion came from the Minority leadership. It asked for a parliamentary inquiry into recent major seizures of narcotics.', 'The Speaker gave the ruling when the House was recalled on Tuesday 29 September 2026, under Standing Orders 5, 6, 103(f), 192 and 233.',
    'The Speaker said the ruling took account of investigations and court cases that were still going on, and of Parliament\u2019s duty of oversight. An inquiry could make Parliament decide matters that a court should decide, the Speaker said.'] },
  { slug: 'ghana-and-peru', title: 'Ghana and Peru plan a friendship association', date: '2026-08-26', picture: 'peru', text: 'The First Deputy Speaker met the Ambassador of Peru.', body: [
    'The First Deputy Speaker, Hon. Bernard Ahiafor, has met the Ambassador of Peru to talk about closer ties between the two countries.', 'They plan to set up a friendship association between the two parliaments. They also talked about sharing skills in mining, fish farming and cocoa.', 'Peru shared what it has learned about controlling illegal mining. The First Deputy Speaker said that Ghana wants to license small-scale miners.'] },
  { slug: 'emergency-meeting', title: 'Why Parliament was called back in August', date: '2026-08-24', text: 'The Speaker explained the five-day emergency meeting, which ended on 28 August 2026.', body: [
    'The President wrote to the Speaker on 11 August 2026 and asked for Parliament to be recalled. Members then met for five days, until 28 August 2026.', { title: 'What the House had to deal with' }, 'The House had a bill to change the law on banks and specialised deposit-taking institutions.',
    'It also had two nominees for Minister. They were Hon. Mahama Ayariga, for Local Government, Chieftaincy and Religious Affairs, and Hon. Zanetor Agyeman-Rawlings, for Environment, Science and Technology.', 'There were three nominees for the Supreme Court: Justice Sophia Rosetta Bernasko, Justice Edward Amoako Asante and Justice Anthony Forson Junior.'] },
  { slug: 'democracy-cup', title: 'Hearts and Kotoko to play for the Democracy Cup', date: '2026-08-12', picture: 'democracy-cup', text: 'The Speaker received the trophy before the third match, in Kumasi.', body: [
    'The Speaker has received the trophy for the 2026 Democracy Cup. Accra Hearts of Oak and Kumasi Asante Kotoko play for it on Friday 28 August 2026, at the Baba Yara Sports Stadium in Kumasi.', 'This is the third Democracy Cup. Kotoko won the first in 2024, and Hearts won in 2025.', { quote: 'A football match, like an election, has winners and losers, but the bond of our nation must never break at the final whistle.', ...speaker }] },
  { slug: 'digital-parliaments', title: 'Digital project for African parliaments starts in Accra', date: '2026-08-06', picture: 'digital-parliaments', text: 'Parliaments from across Africa will share what they know about technology and data.', body: [
    'The POPVOX-DPP Foundation and the House Democracy Partnership have launched the Digital Parliaments Project Africa. The launch was part of a training course at Ghana\u2019s Parliament.', 'The project helps parliaments to use research, data and technology when they make laws.', 'Parliaments from Ghana, Botswana, South Africa, The Gambia and Senegal took part, with the Pan-African Parliament and the United States House of Representatives.'] },
];

export const business: Entry[] = [
  { label: 'Before the House', path: 'business/', text: 'What Parliament was last asked to decide.' },
  { label: 'Bills', path: 'business/bills/', text: 'Read the bills that Parliament has been given since March 2025.' },
  { label: 'How a law is made', path: 'business/how-a-law-is-made/', text: 'The steps from a bill to an Act.' },
  { label: 'Acts', path: 'business/acts/', text: 'Laws that Parliament has passed, to read or download.' },
  { label: 'Order Papers, votes and Hansard', path: 'business/papers/', text: 'The agenda and the record of each sitting.' },
];
export const people: Entry[] = [
  { label: 'Find your MP', path: 'members/', text: 'All 276 Members of Parliament, by constituency and party.' },
  { label: 'Leaders of the House', path: 'members/leadership/', text: 'The Speaker, the Majority and the Minority leaders, and the whips.' },
  { label: 'The Speaker', path: 'members/speaker/', text: 'What the Speaker does, and everyone who has been Speaker.' },
];
export const part: Entry[] = [
  { label: 'Take part', path: 'take-part/', text: 'Ways to have your say in Parliament.' },
  { label: 'Send a petition', path: 'take-part/petition/', text: 'Ask Parliament to look into a problem.' },
  { label: 'Give your view on a bill', path: 'take-part/memoranda/', text: 'Write to the committee that is studying a bill.' },
];
export const visits: Entry[] = [
  { label: 'Visit Parliament', path: 'visit/', text: 'When you can come, what to bring and how to book.' },
  { label: 'Watch the House', path: 'visit/watch/', text: 'Watch from the public gallery, or online.' },
  { label: 'Rules for visitors', path: 'visit/rules/', text: 'What to wear, and what you cannot bring in.' },
];
export const about: Entry[] = [
  { label: 'What Parliament does', path: 'about/', text: 'Laws, public money, questions and more.' },
  { label: 'How a sitting works', path: 'about/sittings/', text: 'The mace, the quorum, questions and the rules of the House.' },
  { label: 'History', path: 'about/history/', text: 'From the first Legislative Council in 1850 to the Fourth Republic.' },
  { label: 'Parliamentary Service', path: 'about/parliamentary-service/', text: 'The Clerk and the staff who support the House.' },
];
export const site: Entry[] = [
  { label: 'Privacy', path: 'privacy/', text: 'What Parliament does with your personal data, and your rights.' },
  { label: 'Cookies', path: 'cookies/', text: 'The cookies on this website, and your choices.' },
  { label: 'Accessibility', path: 'accessibility/', text: 'How to use this website, and how to get help.' },
  { label: 'Disclaimer', path: 'disclaimer/', text: 'How you can use what is on this website.' },
  { label: 'Site map', path: 'site-map/', text: 'Every page on this website.' },
];
/** The menu beside a page. */
export const beside = (list: Entry[], here: string) => list.map((l) => ({ label: l.label, href: at(l.path), current: here === at(l.path) }));

export const agency: Agency = {
  key: 'parliament', name: 'Parliament of Ghana', short: 'Parliament', source: 'parliament.gh', mark, tone: 'white', search: true, cookie: 'gs-parliament-cookies', problem: 'contact/',
  menu: [
    { label: 'Business', path: 'business/', links: business.slice(1) }, { label: 'Members', path: 'members/', links: people.slice(1) }, { label: 'Committees', path: 'committees/' },
    { label: 'Take part', path: 'take-part/', links: part.slice(1) }, { label: 'Visit', path: 'visit/', links: visits.slice(1) }, { label: 'About', path: 'about/', links: about.slice(1) },
  ],
  quick: [{ label: 'News', path: 'news/' }, { label: 'Contact', path: 'contact/' }],
  columns: [{ title: 'Business', links: business.slice(1) }, { title: 'Members', links: [...people, { label: 'Committees', path: 'committees/' }] }, { title: 'You and Parliament', links: [...part.slice(1), ...visits.slice(0, 2)] }],
  contact: { address: contact.address, phone: contact.phone, email: contact.email },
  social: [{ label: 'Facebook', href: 'https://www.facebook.com/Parliament.of.Ghana' }, { label: 'YouTube', href: live.youtube }, { label: 'WhatsApp', href: live.whatsapp }],
  legal: site,
};
export const at = into(agency);

export const index: (Entry & { kind: string; more?: string })[] = [
  ...people.map((p) => ({ ...p, kind: 'Members', more: 'mp constituency seat majority minority' })), ...business.map((b) => ({ ...b, kind: 'Business', more: 'law agenda debate record sitting' })),
  { label: 'Committees', path: 'committees/', text: 'The smaller groups of Members who study bills and check on government.', kind: 'Committees' },
  ...part.map((p) => ({ ...p, kind: 'Take part', more: 'complain public memorandum' })), ...visits.map((v) => ({ ...v, kind: 'Visit', more: 'tour school museum gallery live' })), ...about.map((a) => ({ ...a, kind: 'About' })),
  { label: 'Contact', path: 'contact/', text: 'Call, email or write to Parliament.', kind: 'Contact', more: 'phone address' }, { label: 'News', path: 'news/', text: 'What Parliament and its committees are doing.', kind: 'News' },
  ...committees.map((c) => ({ label: called(c), path: `committees/${c.slug}/`, text: c.does, kind: 'Committees' })), ...stories.map((s) => ({ label: s.title, path: `news/${s.slug}/`, text: s.text, kind: 'News' })),
  ...members.map((m) => ({ label: m.name, path: `members/${slug(m)}/`, kind: 'Members', text: `MP for ${m.seat}. ${parties[m.party]}.` })),
  ...site.map((s) => ({ ...s, kind: 'About this website' })),
];
