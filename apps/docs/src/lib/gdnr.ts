// The content of the Ghana Domain Name Registry example, in plainer words. All of it was read on 1 January 2027. Never fill a gap with a guess.
// - The Registry, its board, news, meetings and draft Bill: gdnr.org.gh.
// - Endings, spelling rules, expiry, disputes, registrars and reserved names: nic.gh, and the three policies it publishes (February 2026).
// - Duties, board seats and penalties: the Electronic Transactions Act, 2008 (Act 772), sections 63 to 81.
// The policy on expiry holds two sets of days. These are from the part marked "Implemented", which gdnr.org.gh also uses. The other part is marked "Draft".
import { into, type Agency, type Link } from './agency';
import mark from '../assets/gdnr/mark.png';
import markOnDark from '../assets/gdnr/mark-on-dark.png';
export interface Entry extends Link { text: string }

export const lookup = 'https://nic.gh/whois.php', registry = 'https://nic.gh/', source = 'https://gdnr.org.gh/';
export const contact = { address: '3rd and 5th Floors, MOC Office Complex, Abdul Diouf Road, Ridge, Accra', near: 'Next to the Kofi Annan ICT Centre of Excellence', digitalAddress: 'GA-079-0539', phone: '+233 20 905 9694', second: '+233 20 833 4089', email: 'info@gdnr.org.gh', hours: 'Monday to Friday, 9am to 5pm' };
export const tel = (number: string) => `tel:${number.replaceAll(' ', '')}`;
export const say = (date: string) => new Date(date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

export interface Ending { id: string; name: string; who: string; sample: string; text: string; closed?: boolean }
export const endings: Ending[] = [
  { id: 'com', name: '.com.gh', who: 'Companies', sample: 'example.com.gh', text: 'For a business that sells or trades.' },
  { id: 'org', name: '.org.gh', who: 'Organisations', sample: 'example.org.gh', text: 'For an association, a charity or another organisation.' },
  { id: 'net', name: '.net.gh', who: 'Networks', sample: 'example.net.gh', text: 'For a company that runs a network, and for other companies too.' },
  { id: 'biz', name: '.biz.gh', who: 'Businesses', sample: 'example.biz.gh', text: 'Another choice for a business.' },
  { id: 'idi', name: '.idi.gh', who: 'You', sample: 'yourname.idi.gh', text: 'For one person. You show national identification, not company papers.' },
  { id: 'gh', name: '.gh', who: 'A short name', sample: 'example.gh', text: 'The shortest kind. The registry can sell some of these at a higher price, or by auction.' },
  { id: 'edu', name: '.edu.gh', who: 'Schools', sample: 'example.edu.gh', text: 'For schools, colleges and universities.', closed: true },
  { id: 'gov', name: '.gov.gh', who: 'Government', sample: 'example.gov.gh', text: 'For ministries, departments, agencies and assemblies. NITA registers these.', closed: true },
  { id: 'mil', name: '.mil.gh', who: 'The military', sample: 'example.mil.gh', text: 'For the military. The Ghana Armed Forces registers these.', closed: true },
];

/** Days after a name expires. */
export const stages = [
  { from: 0, to: 30, title: 'Renew as usual', text: 'Your website and email still work. There is no penalty.' },
  { from: 30, to: 60, title: 'Your website stops', text: 'Email stops too. You can still renew.' },
  { from: 60, to: 88, title: 'Pay to get it back', text: 'You pay your registrar a restoration fee.' },
  { from: 88, to: 102, title: 'Waiting to be deleted', text: 'Your registrar can only ask the registry to give it back. After that, anyone can register it.' },
];

export interface Registrar { name: string; for: string; text: string; phone: string; email: string; href: string }
export const registrars: Registrar[] = [
  { name: 'Ghana Dot Com', for: 'Most .gh names', text: 'For companies, organisations and people.', phone: '+233 549 281 817', email: 'support@ghana.com', href: 'https://www.ghana.com/' },
  { name: 'National Information Technology Agency', for: '.gov.gh', text: 'For government institutions only.', phone: '+233 302 953 395', email: 'info@nita.gov.gh', href: 'https://nita.gov.gh/' },
  { name: 'Ghana Armed Forces', for: '.mil.gh', text: 'For the military only.', phone: '+233 302 774 511', email: 'website.dpr@ghq.mil.gh', href: 'https://gafonline.mil.gh/' },
];
/** They asked to become registrars. They are not accredited. */
export const interested = ['Compvare', 'Generiss Ltd', 'GIDDYHOST', 'Godi Africa', 'Host Pro Ltd', 'Icecool Ltd', 'INWX GmbH', 'Kingscel Tech.', 'Lexsynergy', 'Marcaria International LLC', 'Nabtech', 'Ovation Hall', 'Simplify-IT', 'Topnets Group Ltd.', 'Webguru Ltd', 'Webmable', 'Xcobean Ltd'];

export const board = [
  { name: 'Estelle Akofio-Sowah', role: 'Chairperson' }, { name: 'Wisdom Kwasi Donkor', role: 'Acting Executive Director' },
  ...['Eric Ogum Akumiah', 'Christabel Aretha Addo-Mfoama', 'Dr. Paul Asante Danquah', 'Solomon Tetteh Mensah', 'Prof. Amos Tiereyangn Kabo-Bah', 'Gideon Enoch Abbeyquaye', 'Prof. Albert Ayikwei Addo-Quaye'].map((name) => ({ name, role: 'Member' })),
];

const report = (slug: string) => `${source}news-notices/${slug}/`;
export const meetings: { date: string; text: string[]; href: string; kind: string }[] = [
  { date: '2024-01-31', kind: 'Read the news story', href: report('first-lic-meeting-of-2024'), text: ['Members saw the Policy Input Portal, where people will be able to comment on rules for .gh. We also announced a call for registrars.', 'They agreed to invite the media and more private companies, and to set up a formal leadership.'] },
  { date: '2023-11-02', kind: 'Read the report', href: report('lic-meeting-report-2023-11'), text: ['Members talked about a review of the .gh rules, and how the community should be led.', 'They asked for a draft constitution, and for equal representation of women.'] },
  { date: '2023-09-27', kind: 'Read the report', href: report('lic-meeting-report-2023-09'), text: ['Members heard how Kenya moved its own ending, .ke, to a new manager.', 'They asked for a committee to review the rules, and for dates to check progress against.'] },
  { date: '2023-08-10', kind: 'Read the report', href: report('lic-meeting-report-2023-08'), text: ['Members met the Minister, and heard how Canada moved its ending, .ca, to a new manager.'] },
  { date: '2023-04-26', kind: 'Read the report', href: report('lic-meeting-report-2023-04'), text: ['Each organisation named one person to come to every meeting.', 'Ghana Dot Com said about 3,000 .gh names were active. NITA said about 500 .gov.gh names were.'] },
  { date: '2023-01-26', kind: 'Read the report', href: report('lic-meeting-report-2023-01'), text: ['We explained how .gh can move to us, and what the community has to agree to first.', 'We also shared our plan to accredit more registrars.'] },
];

export interface Story { slug: string; date: string; title: string; text: string; body: string[]; list?: string[]; after?: string[]; from: string }
export const stories: Story[] = [
  { slug: 'ipv6-test-bed', date: '2026-04-16', title: 'Ghana chosen to test the newer internet for West Africa', text: 'A test bed for IPv6 will serve the English-speaking countries of ECOWAS.', from: report('ghana-to-host-icann-ipv6-test-bed'),
    body: ['Ghana has been pre-selected to host a test bed for IPv6, the newer system of internet addresses. It will serve the English-speaking countries of ECOWAS. ICANN, the body that coordinates internet names worldwide, pays for it.', 'We lead the work with the National Communications Authority. NITA and the Kofi Annan Centre support it. The aim is for 20 to 50 per cent of the region to use IPv6.', 'A team from ICANN and the African Telecommunications Union came to our office and to the National Data Centre to see if Ghana is ready.'] },
  { slug: 'visit-from-liberia', date: '2026-02-18', title: 'Liberia comes to learn how Ghana runs .gh', text: 'A team from the Liberia Telecommunications Authority spent three days with us.', from: report('liberia-telecommunications-authority-visits-gdnr'),
    body: ['Commissioner Angela C. Bush and Senior Engineer Joe Jomah Kerkula of the Liberia Telecommunications Authority visited us for three days. We showed them the laws and rules behind .gh, and how a registry works.', 'They also saw an internet exchange and the National Data Centre, and met the National Communications Authority and the Ghana Statistical Service.'] },
  { slug: 'africa-dns-forum', date: '2025-12-12', title: 'Accra hosts the Africa DNS Forum', text: 'The Minister announced a plan to offer businesses a .gh name when they register.', from: report('africa-dns-forum-2025'),
    body: ['We hosted the Africa DNS Forum in Accra on 10 December 2025. People who run internet names across Africa talked about how to keep them working.', 'The Minister for Communication, Digital Technology and Innovations, Samuel Nartey George, said the government plans to work with the registrar of companies, so that businesses can get a .gh name at the time they register.', 'Professor Nii Narku Quaynor asked for more people with hands-on skills. Africa has 4.4 domain names for every 1,000 people, he said. The world average is 45.'] },
  { slug: 'training-on-misuse', date: '2025-12-12', title: 'Government staff learn to stop fake and harmful websites', text: 'A two-day course on the misuse of domain names.', from: report('dns-abuse-training-with-first-2025'),
    body: ['On 9 and 10 December 2025 we ran a course on the misuse of domain names, such as fake websites that steal passwords. FIRST, a worldwide group of security teams, and Double Osec taught it with us.', 'The first day was for heads of IT in government. The second was for chief executives.'] },
  { slug: 'parliament-visit', date: '2025-10-03', title: 'Members of Parliament visit the Registry', text: 'The committee will look at our draft Bill when it reaches Parliament.', from: report('parliament-ict-committee-visits-gdnr'),
    body: ['Parliament\'s Select Committee on Information and Communications has visited us. The committee oversees the Ministry and its agencies.', 'It will consider the Ghana Domain Name Registry Bill when the Bill reaches Parliament.'] },
  { slug: 'new-board', date: '2025-08-01', title: 'A new board takes office', text: 'Estelle Akofio-Sowah is the chairperson.', from: report('new-gdnr-governing-board-inaugurated-2025'),
    body: ['A new board was sworn in during 2025. It oversees how we run .gh. Estelle Akofio-Sowah is the chairperson, and it has nine members.'] },
  { slug: 'keep-traffic-in-ghana', date: '2025-04-11', title: 'A plan to make .gh websites faster', text: 'We talked to the Accra Internet Exchange about hosting our servers there.', from: report('accra-internet-exchange-courtesy-call'),
    body: ['Silas Peprah, who leads the Accra Internet Exchange, came to see us. We talked about putting .gh servers at the exchange, so that visits to .gh websites do not have to leave the country.', 'The exchange wants 80 per cent of Ghana\'s internet traffic to stay in Ghana. That makes websites faster, and can make data cheaper.'] },
];
/** Everything here has happened. No later event was announced on 1 January 2027. */
export const events = [
  { title: 'Africa DNS Forum', date: '2025-12-10', place: 'Accra', text: 'How to keep internet names in Africa working.' },
  { title: 'Training on the misuse of domain names', date: '2025-12-09', place: 'Accra International Conference Centre', text: 'Two days, for heads of IT and chief executives in government.' },
  { title: 'Training on cybersecurity', date: '2025-07-23', place: 'The Ministry, Accra', text: 'Two days, for staff of the Ministry and its agencies.' },
  { title: 'Ghana Internet Governance Forum', date: '2025-06-05', place: 'Accra International Conference Centre', text: 'A yearly forum on how the internet is run in Ghana.' },
  { title: 'Ghana DNS Forum', date: '2024-10-16', place: 'Kofi Annan ICT Conference Room, Accra', text: 'New technology, security and good practice for people who run domain names.' },
];

const get: Entry[] = [
  { label: 'How to get a .gh name', path: 'get/', text: 'Choose it, check it, and buy it from a registrar.' }, { label: 'Check a name', path: 'check/', text: 'See if a name follows the rules, then look it up.' },
  { label: 'Endings', path: 'endings/', text: 'Who can use .com.gh, .org.gh and the others.' }, { label: 'What a name can have in it', path: 'rules/', text: 'Letters, numbers, and the names that are kept back.' },
  { label: 'Registrars', path: 'registrars/', text: 'The organisations that register .gh names.' }, { label: 'Names for government', path: 'government/', text: 'How an institution gets a .gov.gh name.' },
];
const keep: Entry[] = [
  { label: 'When a name expires', path: 'expiry/', text: 'How long you have, and what stops working.' }, { label: 'Find out who owns a name', path: 'owner/', text: 'Search the public record.' }, { label: 'Disputes', path: 'disputes/', text: 'When someone uses your name or trade mark.' },
];
export const law: Entry[] = [
  { label: 'The law', path: 'law/', text: 'What the Electronic Transactions Act says about .gh.' }, { label: 'The draft Bill', path: 'law/bill/', text: 'What a new law could change. It is not law yet.' }, { label: 'Rules of the registry', path: 'law/rules/', text: 'The three policies for .gh names.' },
];
export const about: Entry[] = [
  { label: 'What we do', path: 'about/', text: 'Our job, and how we are set up.' }, { label: 'Who runs .gh today', path: 'about/who-runs-gh/', text: 'How .gh is moving to us.' }, { label: 'The board', path: 'about/board/', text: 'The nine people who oversee our work.' },
  { label: 'Internet community', path: 'about/community/', text: 'The organisations we meet, and every report.' }, { label: 'Events', path: 'about/events/', text: 'Forums and training.' }, { label: 'Right to information', path: 'about/right-to-information/', text: 'Ask for information that we hold.' },
];
const become: Entry = { label: 'Become a registrar', path: 'become-a-registrar/', text: 'How a business can ask to sell .gh names.' }, words: Entry = { label: 'Words we use', path: 'words/', text: 'Registry, registrar, WHOIS and others, explained.' };
export const site: Entry[] = [
  { label: 'Privacy', path: 'privacy/', text: 'What this website collects, and why.' }, { label: 'Cookies', path: 'cookies/', text: 'The cookies we use, and your choice.' }, { label: 'Accessibility', path: 'accessibility/', text: 'How we make this website work for everyone.' }, { label: 'Site map', path: 'site-map/', text: 'Every page on this website.' },
];
export const groups = { get, keep: [...keep], work: [become, words] };

export const agency: Agency = {
  key: 'gdnr', name: 'Ghana Domain Name Registry', short: 'Ghana Domain Name Registry', parent: 'Republic of Ghana', source: 'gdnr.org.gh', mark, markOnDark, tone: 'white', search: true, cookie: 'gs-gdnr-cookies', problem: 'contact/',
  menu: [
    { label: 'Get a name', path: 'get/', links: get.slice(1) }, { label: 'Keep a name', path: 'expiry/', links: keep.slice(1) },
    { label: 'Become a registrar', path: 'become-a-registrar/' }, { label: 'Law', path: 'law/', links: law.slice(1) }, { label: 'News', path: 'news/' }, { label: 'About', path: 'about/', links: about.slice(1) },
  ],
  quick: [words, { label: 'Contact', path: 'contact/' }],
  columns: [{ title: 'Get a name', links: [get[0]!, get[2]!, get[4]!, get[5]!] }, { title: 'Keep a name', links: [...keep] }, { title: 'The Registry', links: [about[1]!, about[2]!, about[3]!, become] }],
  contact: { address: contact.address, digitalAddress: contact.digitalAddress, phone: contact.phone, email: contact.email },
  social: [{ label: 'LinkedIn', href: 'https://www.linkedin.com/company/gdnr/' }], legal: site,
};
export const at = into(agency);

export const index: (Entry & { kind: string; more?: string })[] = [
  ...get.map((e) => ({ ...e, kind: 'Get a name', more: 'buy register domain website email price cost fee free available com org net biz idi edu gov mil nita ghana dot com' })),
  ...keep.map((e) => ({ ...e, kind: 'Keep a name', more: 'renew renewal expired suspended whois owner trade mark court udrp complaint redemption' })),
  { ...become, kind: 'Registrars', more: 'accreditation licence sell letter of intent apply' }, { ...words, kind: 'Help', more: 'dns dnssec registrant cctld icann iana glossary meaning' },
  ...law.map((e) => ({ ...e, kind: 'Law', more: 'act 772 electronic transactions consultation penalty policy' })),
  ...about.map((e) => ({ ...e, kind: 'About', more: 'rti act 989 director chairperson lic meeting report transfer ncs mission' })),
  { label: 'News', path: 'news/', text: 'What the Registry has been doing.', kind: 'News' }, ...stories.map((s) => ({ label: s.title, path: `news/${s.slug}/`, text: s.text, kind: 'News' })),
  { label: 'Contact', path: 'contact/', text: 'Phone, email, address and complaints.', kind: 'Help', more: 'telephone office visit complain' }, ...site.map((s) => ({ ...s, kind: 'About this website' })),
];
