// Content for the National Communications Authority example, in /examples/nca/.
// Read on 1 January 2027 from nca.gov.gh, complaints.nca.org.gh and the documents published there. Rewritten in plain English.
// Fees: Fees and Charges (Miscellaneous Provisions) (Amendment) Regulations, 2025 (L.I. 2512), the extract on nca.gov.gh. Checked by eye against the scan.
// SIM registration: L.I. 2533 of 2026. Station lists: FM and TV lists for the second quarter of 2026. Network tests: third quarter of 2026.
import type { Agency, Link } from './agency';
import mark from '../assets/nca/mark.png';
import markOnDark from '../assets/nca/mark-on-dark.png';
import { url } from './url';

export const at = (path = '') => url(`/examples/nca/${path}`);
export const doc = (path: string) => `https://nca.gov.gh/wp-content/uploads/${path}`;
export const tel = (n: string) => `tel:${n.replace(/\s/g, '')}`;
export const say = (d: string, o: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'long', year: 'numeric' }) => new Date(d).toLocaleDateString('en-GB', { ...o, timeZone: 'UTC' });
export const count = (n: number) => n.toLocaleString('en-GB');
export const cedis = (n: number) => `GH₵ ${n.toLocaleString('en-GB', { minimumFractionDigits: 2 })}`;
export const beside = (list: Link[], here: string) => list.map((l) => ({ label: l.label, href: at(l.path), current: here === at(l.path) }));

export const free = '0800 303 030';
export const portal = 'https://complaints.nca.org.gh/';
export const contact = {
  place: 'NCA Tower, No. 6 Airport City, Accra', post: 'P. O. Box CT 1568, Cantonments, Accra', digital: 'GL-126-7029',
  phone: '+233 302 776 621', other: ['+233 302 771 701', '050 145 1522', '050 145 1523'], hotline: '030 701 1419', email: 'info@nca.org.gh', complaints: 'complaints@nca.org.gh',
};
/** The three mobile networks, and where each takes complaints. */
export const networks = [
  { name: 'MTN', email: 'customercare.gh@mtn.com' },
  { name: 'Telecel', email: 'redline@telecel.com.gh' },
  { name: 'AT', email: 'cxqualityassurance@ppl.net.gh' },
];

export const offices: { town: string; region: string; address: string; digital: string; post: string; phones: string[]; email: string }[] = [
  { town: 'Accra', region: 'Greater Accra', address: 'No. 1, 1st Rangoon Close, Switchback Road, Cantonments', digital: 'GL-060-2379', post: 'P. O. Box CT 1568, Cantonments, Accra', phones: ['055 336 9862', '055 343 2215'], email: 'info@nca.org.gh' },
  { town: 'Bolgatanga', region: 'Upper East', address: 'Zorbisi Zaare Residential Area', digital: 'UB-0034-8536', post: 'Private Mail Bag, Bolgatanga', phones: ['038 202 1141'], email: 'complaints.bolgatanga@nca.org.gh' },
  { town: 'Cape Coast', region: 'Central', address: 'V409, Ameen, Sangari Street', digital: 'CC-098-2756', post: 'P. O. Box CC 962, Cape Coast', phones: ['031 229 5097'], email: 'complaints@nca.org.gh' },
  { town: 'Ho', region: 'Volta', address: 'Plot 75, Stadium Road, Kabore Junction', digital: 'VH-0006-0554', post: 'P. O. Box HP 1576, Ho', phones: ['036 202 6339'], email: 'complaints.ho@nca.org.gh' },
  { town: 'Koforidua', region: 'Eastern', address: 'Plot 31, Sector 5, Block C, Galloway Road', digital: 'EN-001-4621', post: 'Private Mail Bag, Koforidua', phones: ['034 202 8380', '034 202 8382'], email: 'complaints.koforidua@nca.org.gh' },
  { town: 'Kumasi', region: 'Ashanti', address: 'Fuller Road, Danyame', digital: 'AK-063-2250', post: 'P. O. Box KS 10768, Kumasi', phones: ['032 202 0014', '032 202 0018'], email: 'complaints.kumasi@nca.org.gh' },
  { town: 'Sunyani', region: 'Bono', address: 'House 83, North Nkwabeng', digital: 'BS-0032-6614', post: 'P. O. Box SY 125, Sunyani', phones: ['035 202 7564'], email: 'complaints.sunyani@nca.org.gh' },
  { town: 'Takoradi', region: 'Western', address: 'Bakado, 3 km from the Prisons', digital: 'WS-014-8190', post: 'P. O. Box SL 409, Sekondi', phones: ['031 202 8069', '031 202 8063'], email: 'complaints.takoradi@nca.org.gh' },
  { town: 'Tamale', region: 'Northern', address: 'Plots 3 and 4, Watherson Residential Area', digital: 'NT-0027-8191', post: 'P. O. Box TL 1590, Tamale', phones: ['037 202 8105', '037 202 0104'], email: 'complaints.tamale@nca.org.gh' },
  { town: 'Wa', region: 'Upper West', address: 'XW 212 Algeria Street, Kpaguri', digital: 'XW-0212-7606', post: 'P. O. Box 266, Wa', phones: ['037 209 4731'], email: 'complaints@nca.org.gh' },
];

interface Entry extends Link { text: string; words?: string }
export const complaints: Entry[] = [
  { label: 'How to complain', path: 'complaints/', text: 'Who to tell first, what to send, and what happens next.', words: 'report problem provider mtn telecel at network internet dstv tv radio bad bill credit data callback status portal' },
  { label: 'If you still disagree', path: 'complaints/disputes/', text: 'A mediator, the Dispute Resolution Committee and the Tribunal.', words: 'drc appeal tribunal court mediator arbitration' },
  { label: 'What people complain about', path: 'complaints/figures/', text: 'The complaints we received, and how many were settled.', words: 'statistics report resolved' },
];
export const phone: Entry[] = [
  { label: 'Your rights as a customer', path: 'phone/rights/', text: 'What your provider owes you, and what to do before you sign.', words: 'consumer bill contract responsibilities' },
  { label: 'SIM registration', path: 'phone/sim-registration/', text: 'The new rules, the ID you need and what to do now.', words: 'ghana card register re-registration esim number child visitor tourist foreigner company transfer death l.i. 2533' },
  { label: 'Check the SIMs on your Ghana Card', path: 'phone/check-your-sims/', text: 'Dial a code to see every number registered to you.', words: '*402*1# unknown number fraud delink' },
  { label: 'Change network, keep your number', path: 'phone/keep-your-number/', text: 'It is free, and takes no more than 24 hours.', words: 'port porting portability switch mnp' },
  { label: 'Stop unwanted messages', path: 'phone/unwanted-messages/', text: 'Reply STOP, or join the Do Not Disturb list.', words: 'spam promotional sms text marketing dnd unsubscribe' },
  { label: 'Lost or stolen phone', path: 'phone/lost-or-stolen/', text: 'Protect your number and your money first.', words: 'theft imei ceir block replace sim' },
  { label: 'Check a phone before you buy', path: 'phone/approved-devices/', text: 'Look for approved devices and licensed dealers.', words: 'type approval counterfeit fake equipment router decoder' },
  { label: 'Use your phone in West Africa', path: 'phone/roaming/', text: 'Free incoming calls in four countries.', words: 'roaming ecowas togo benin gambia ivoire burkina travel abroad' },
];

type Row = (string | number)[];
export interface Form { title: string; u: string; size: string }
export interface Licence {
  slug: string; label: string; title: string; text: string; group: 'broadcast' | 'service' | 'equipment' | 'radio'; words: string;
  about: string[]; kinds?: { label: string; value: string }[]; need?: { title: string; items: string[] }[]; notes?: string[];
  forms: Form[]; fees: { caption: string; columns: string[]; rows: Row[]; after?: string }[];
}
const n = (v: number) => v.toLocaleString('en-GB', { minimumFractionDigits: 2 });
const fees = (caption: string, columns: string[], rows: [string, ...(number | string)[]][], after?: string) => ({ caption, columns, rows: rows.map((r) => r.map((v) => (typeof v === 'number' ? n(v) : v))), after });
const first = ['Type', 'To apply', 'If you are approved', 'Each year'];
const company = { title: 'A company needs', items: ['a certificate of incorporation in Ghana', 'the company regulations, which show who owns the shares. At least 30% must be Ghanaian', 'a tax clearance certificate and a SSNIT certificate, unless the company is new'] };
/** Everyone who applies fills in one of these as well. */
export const customer: Form[] = [
  { title: 'Customer form for companies (AP01B)', u: '2021/12/NCA-FORM-AP01B.pdf', size: '223 KB' },
  { title: 'Customer form for one person (AP01C)', u: '2022/01/NCA-FORM-AP01C-1.pdf', size: '202 KB' },
  { title: 'Customer form for government and missions (AP01A)', u: '2021/12/NCA-FORM-AP01A.pdf', size: '212 KB' },
];
export const kinds = [
  { id: 'broadcast', title: 'Radio and TV' }, { id: 'service', title: 'Internet and phone services' },
  { id: 'equipment', title: 'Equipment and masts' }, { id: 'radio', title: 'Two-way and ship radio' },
] as const;
export const licences: Licence[] = [
  {
    slug: 'radio-station', label: 'FM radio station', title: 'Start an FM radio station', group: 'broadcast', text: 'Commercial, community and campus stations.', words: 'broadcast fm frequency community campus commercial',
    about: ['There are three kinds of station you can apply for. The kind decides who can own it, how far it can reach and what it costs.'],
    kinds: [{ label: 'Commercial', value: 'Privately owned, for profit. It can reach up to 45 km.' }, { label: 'Community', value: 'Not for profit, and run by the community it serves. It can reach 5 km, or up to 25 km if the land or the community needs it.' }, { label: 'Campus', value: 'Run by a tertiary institution. The reach is the same as for a community station.' }],
    need: [company, { title: 'A community station needs', items: ['a certificate of incorporation as a company limited by guarantee', 'the company regulations', 'the names, positions, phone numbers and signatures of at least 20 leading people in the community who support it'] }, { title: 'A campus station needs', items: ['the law that set up the institution, if it is public', 'incorporation papers and a certificate of accreditation, if it is private'] }],
    forms: [{ title: 'FM radio form (AP03A)', u: '2024/09/NCA-FORM-AP03A.pdf', size: '347 KB' }],
    fees: [fees('Radio fees in Ghana cedis', first, [['Accra, Kumasi, Takoradi, 45 km', 5775, 57750, 14438], ['Accra, Kumasi, Takoradi, 25 km', 5775, 28875, 14438], ['Other big cities and regional capitals, 45 km', 4331, 57750, 12994], ['Other big cities and regional capitals, 25 km', 4331, 28875, 12994], ['Large towns such as Tarkwa, 45 km', 2888, 40425, 11550], ['Large towns such as Tarkwa, 25 km', 2888, 23100, 11550], ['Smaller towns such as Bibiani, 45 km', 2888, 40425, 8663], ['Smaller towns such as Bibiani, 25 km', 2888, 23100, 8663], ['Everywhere else, 25 km', 1155, 17325, 5005], ['Community', 501, 1001, 'None listed'], ['Campus', 501, 1001, 'None listed']], 'You also pay for the frequency. That costs from GH₵ 1,155.00 to GH₵ 4,620.00, depending on the place and the reach.')],
  },
  {
    slug: 'tv-channel', label: 'TV channel or service', title: 'Start a TV channel or service', group: 'broadcast', text: 'Free or pay TV, on a mast, satellite, cable or the internet.', words: 'television broadcast satellite free to air pay iptv cable decoder',
    about: ['You can run one channel, or a service with many channels. Viewers can watch for free, or pay.', 'A free channel on digital terrestrial TV, which people watch with an ordinary aerial, can cover the whole country or one region.'],
    need: [company],
    forms: [{ title: 'TV form (AP03C)', u: '2024/09/NCA-FORM-AP03C.pdf', size: '366 KB' }],
    fees: [fees('TV fees in Ghana cedis', first, [['Free channel, whole country', 50050, 150150, 25025], ['Free channel in Greater Accra, Ashanti or Western', 15015, 30030, 7150], ['Free channel in another region', 10010, 22523, 4550], ['Free satellite channel', 10010, 125125, 37538], ['Free satellite service, many channels', 25025, 300300, 100100], ['Pay TV on digital terrestrial', 50050, 250250, 175175], ['Pay TV by satellite', 50050, 325325, 175175], ['Pay TV by cable', 5005, 50050, 50050], ['Pay TV over the internet', 5005, 250250, 175175], ['Radio on digital TV', 5005, 10010, 7508]])],
  },
  {
    slug: 'internet-provider', label: 'Internet provider', title: 'Sell internet service', group: 'service', text: 'Across Ghana, in rural areas or from a hotspot.', words: 'isp wifi hotspot broadband data reseller',
    about: ['An internet service authorisation lasts 5 years.', 'When you apply, we invite you to present your plan and answer questions. If you need a radio frequency, you apply and pay for it separately.'],
    kinds: [{ label: 'Nationwide', value: 'You can serve the whole country.' }, { label: 'Regional', value: 'You serve one region.' }, { label: 'Rural', value: 'You serve rural areas.' }, { label: 'Hotspot', value: 'You serve up to 3 districts.' }],
    forms: [{ title: 'Internet service form (AP05A)', u: '2024/05/APO5A-ISP-FORM.pdf', size: '265 KB' }],
    fees: [fees('Internet fees in Ghana cedis', first, [['Nationwide', 2503, 3500, '14,000.00 or 0.5% of net revenue, if that is more'], ['Regional', 1925, 'See the next table', '7,700.00 or 1% of net revenue, if that is more'], ['Rural', 500, 2503, 10010], ['Hotspot', 250, 500, 250], ['Reseller', 700, 3500, '0.5% of net revenue'], ['IP transit', 7000, 70000, '0.5% of net revenue']]),
      fees('Regional service: what you pay if you are approved, in Ghana cedis', ['Region', 'Fee'], [['Greater Accra', 7000], ['Ashanti', 4900], ['Central', 4200], ['Western, Western North', 3850], ['Eastern', 3850], ['Ahafo, Bono, Bono East', 3150], ['Volta, Oti', 2800], ['Savannah, Northern, North East', 2100], ['Upper East', 1750], ['Upper West', 1400]])],
  },
  {
    slug: 'value-added-services', label: 'Value added services', title: 'Offer services over the phone networks', group: 'service', text: 'Apps, content, messaging platforms and digital payments.', words: 'vas sms aggregator ussd content app fintech bulk messages gaming lottery insurance',
    about: ['You need this authorisation to offer a service, such as bulk messages, games or information, over the networks of other companies.'],
    kinds: [{ label: 'Class A', value: 'Content and applications' }, { label: 'Class B', value: 'Platforms, and connected machines' }, { label: 'Class C', value: 'Gateways, and companies that connect many services to the networks' }, { label: 'Class D', value: 'Digital financial services' }],
    need: [{ title: 'Send these with the form', items: ['a cover letter', 'a certificate of incorporation in Ghana and the company regulations. At least 30% of the shares must be Ghanaian', 'the experience of your main staff', 'a tax clearance certificate and a SSNIT certificate, unless the company is new', 'a certificate from the Data Protection Commission', 'a business plan', 'details of your equipment, with its type approval certificate', 'audited accounts for at least one year, or a forecast if the company is new', 'a signed promise to follow the law and our rules'] },
      { title: 'Some services need another approval first', items: ['digital financial services: Bank of Ghana', 'games: Gaming Commission', 'lotteries: National Lottery Authority', 'insurance: National Insurance Commission'] }],
    forms: [{ title: 'Value added services form (AP05)', u: '2020/09/AP05-APPLICATION-FOR-VALUE-ADDED-SERVICES-new.pdf', size: '184 KB' }, { title: 'Renewal form (AP05R)', u: '2020/09/AP05R-VAS.pdf', size: '207 KB' }, { title: 'Full list of requirements', u: '2026/10/REQUIREMENTS-FOR-REGISTRATION-OF-VALUE-ADDED-SERVICE-PROVIDERS.pdf', size: '360 KB' }],
    fees: [fees('Value added service fees in Ghana cedis', first, [['Class A', 1000, 14000, 7000], ['Class B', 2000, 18000, 9000], ['Class C', 3500, 25000, 12500], ['Class D', 'None listed', 50000, 50000]], 'The yearly fee is the amount here, or 0.5% of your yearly revenue if that is more.')],
  },
  {
    slug: 'short-codes', label: 'Short codes and toll-free numbers', title: 'Get a short code or toll-free number', group: 'service', text: 'Codes of 3 to 6 digits, and 0800, 0888 and 0900 numbers.', words: 'ussd 0800 0900 0888 premium shared cost special number shortcode sms',
    about: ['A short code works on every network, so your customers only have to remember one number. You need to be a registered business. One person cannot get a code directly, but can use one through a network or a licensed value added service provider.', 'You cannot pass your code to another company.'],
    kinds: [{ label: 'Short code', value: '3 to 6 digits, for texts, calls or menus. Calls to emergency codes are free.' }, { label: '0800', value: 'Toll free. You pay for the call, not the caller.' }, { label: '0888', value: 'You and the caller share the cost.' }, { label: '0900', value: 'Premium. The caller pays more than for a normal call.' }],
    forms: [{ title: 'Special numbers form (AP19)', u: '2020/09/AP19-APPLICATION-FOR-SPECIAL-NUMBERING-RESOURCE.pdf', size: '211 KB' }],
    fees: [fees('Yearly fees in Ghana cedis', ['Number', 'Each year'], [['3 digits', 2600], ['4 digits', 520], ['5 digits', 260], ['6 digits', 195], ['0900 premium', 130], ['0888 shared cost', 104], ['0800 toll free', 100]], 'It costs GH₵ 130.00 to apply for a short code.')],
  },
  {
    slug: 'sell-equipment', label: 'Sell or install equipment', title: 'Sell or install communications equipment', group: 'equipment', text: 'For phone shops, importers, installers and manufacturers.', words: 'dealer dealership phone shop import retail installer licence',
    about: ['You need a dealer licence to import, sell or install phones, decoders, routers, radios and network equipment in Ghana.', 'The equipment you sell must also be approved.'],
    kinds: [{ label: 'Class A', value: 'Installers' }, { label: 'Class B', value: 'Shops' }, { label: 'Class C', value: 'Phones and other terminals, access and network equipment' }, { label: 'Class D', value: 'Equipment that supports network infrastructure' }, { label: 'Class E', value: 'Making or assembling equipment' }],
    notes: ['We normally take applications on our equipment portal, portal.nca.org.gh. It was closed for maintenance on 1 January 2027. Call us to ask how to apply until it opens.'],
    forms: [],
    fees: [fees('Dealer fees in Ghana cedis', first, [['Class A', 'None', 300, 300], ['Class B', 500, 500, 400], ['Class C', 700, 7000, 4900], ['Class D', 700, 14000, 9800], ['Class E', 1500, 35000, 12250]])],
  },
  {
    slug: 'type-approval', label: 'Type approval for a device', title: 'Get a device approved', group: 'equipment', text: 'Before you bring a phone, router or radio to the Ghana market.', words: 'certificate conformity test lab standards import device',
    about: ['Type approval confirms that a device is safe, does not disturb other equipment and works on the networks in Ghana. A device must have it before anyone can import or sell it here.', 'We have four laboratories. They test how much radio energy a phone gives off, whether equipment disturbs other equipment, digital TV receivers, and radio signals.'],
    notes: ['You can normally apply on our equipment portal, portal.nca.org.gh. It was closed for maintenance on 1 January 2027, so use the form here.'],
    need: [{ title: 'The form asks for', items: ['the company and a contact person', 'the brand, model and maker of the device', 'the frequencies and power it uses, if it has a radio', 'the certificate of compliance, with who issued it and when'] }],
    forms: [{ title: 'Type approval form (AP16)', u: '2020/09/AP16-TYPE-APRROVAL.pdf', size: '165 KB' }, { title: 'Type approval guidelines, 2015', u: '2021/11/Type-Approval-Revised-Guidelines-2015-Final-Revised2.pdf', size: '1.8 MB' }],
    fees: [fees('Type approval fees in Ghana cedis', ['Equipment', 'Each year'], [['Phones and other terminals', 3253], ['Modules and low-power devices', 2753], ['Network equipment, class 1', 2753], ['Network equipment, class 2', 8008], ['Radio, broadcast and satellite equipment', 5623]])],
  },
  {
    slug: 'masts', label: 'Masts and towers', title: 'Build and rent out masts', group: 'equipment', text: 'For companies that share their masts with networks.', words: 'tower infrastructure mast co-location aviation height',
    about: ['This licence lets a company build and look after masts, and rent space on them to phone, radio and TV companies.', 'If a mast will be more than 46 metres tall, you need a statement from the Ghana Civil Aviation Authority that it is not a danger to aircraft. You also need the other permits for the site. You must let other operators share the mast on fair terms.'],
    forms: [{ title: 'Mast licence form (AP09)', u: '2020/09/AP09-APPLICATION-FOR-COMMUNICATIONS-TOWER-INFRASTRUCTURE-LICENCE.pdf', size: '187 KB' }, { title: 'Guidelines for masts and antennas', u: '2024/01/GUIDELINES-FOR-DEPLOYMENT-OF-COMMUNICATION-TOWERS-AND-ANTENNAS.pdf', size: '12.9 MB' }],
    fees: [fees('Mast licence fees in Ghana cedis', ['Number of masts', 'To apply', 'If you are approved'], [['500 or more', 325000, 1560000], ['200 to 499', 299000, 1105000], ['1 to 199', 221000, 891800]], 'Each year you pay 1.3% of net revenue.')],
  },
  {
    slug: 'two-way-radio', label: 'Two-way radios', title: 'Use two-way radios at work', group: 'radio', text: 'For security, mines, transport and other teams.', words: 'walkie talkie land mobile vhf uhf hf security mining private',
    about: ['If your team talks on handheld or vehicle radios, you need a licence for the radios and the frequency they use. This covers private security, mining, transport, utilities and emergency services.'],
    forms: [{ title: 'Two-way radio form (AP08A)', u: '2024/05/NCA-AP08A-Private-Land-Mobile-Radio-Spectrum-Licence-1.pdf', size: '217 KB' }],
    fees: [fees('Two-way radio fees in Ghana cedis', ['What you pay for', 'Fee'], [['To apply', 500], ['If you are approved', 251], ['Each radio, each year', 193], ['Frequency, HF', 1925], ['Frequency, VHF or UHF', 770]])],
  },
  {
    slug: 'ships', label: 'Ship and coast radio', title: 'Use a radio on a ship or the coast', group: 'radio', text: 'For boats, ships, ports and coast stations.', words: 'boat vessel maritime marine vhf port harbour fishing',
    about: ['Ships and coast stations use radio to talk to each other, to ports and to rescue services. You need a licence for the radio on your vessel or on shore.'],
    forms: [{ title: 'Boat or ship radio form (AP07C)', u: '2021/12/NCA-FORM-AP07C.pdf', size: '293 KB' }, { title: 'Port and coast station form (AP07D)', u: '2021/12/NCA-FORM-AP07D.pdf', size: '321 KB' }, { title: 'Radio navigation form (AP07E)', u: '2021/12/NCA-FORM-AP07E.pdf', size: '236 KB' }],
    fees: [fees('Ship and coast radio fees in Ghana cedis', ['What you pay for', 'Fee'], [['To apply', 501], ['If you are approved', 251], ['Each HF or VHF radio, each year', 251], ['Ship station, each year', 1302], ['Coast station, each year', 1302]])],
  },
  {
    slug: 'amateur-radio', label: 'Amateur radio', title: 'Become a radio amateur', group: 'radio', text: 'Learn, experiment and talk to the world by radio.', words: 'ham hobby exam examination student',
    about: ['Amateur radio, or ham radio, is for learning, experiments and emergencies. You cannot use it to make money. Anyone aged 14 or over can apply.', 'You first take the beginner exam, with multiple choice questions. It takes place every month at NCA offices across the country. Choose your month on the form, and we will tell you the date and time. The licence lasts 10 years.', 'If you already have an amateur qualification, say so when you apply.'],
    forms: [{ title: 'Amateur radio form (AP14)', u: '2024/05/NCA-FORM-AP14-Amateur-Radio.pdf', size: '233 KB' }],
    fees: [fees('Amateur radio fees in Ghana cedis', ['Who', 'Fee'], [['Students in Ghana', 240], ['Other people in Ghana', 438], ['People from other countries', 'The cedi value of US$ 63']])],
  },
];
export const licenceLinks: Entry[] = licences.map((l) => ({ label: l.label, path: `licences/${l.slug}/`, text: l.text, words: `${l.title} licence license authorisation apply form fee ${l.words}` }));
export const business: Entry[] = [
  { label: 'Fees', path: 'licences/fees/', text: 'What every licence costs, in one place.', words: 'price cost charge money pay l.i. 2512' },
  { label: 'Consultations', path: 'consultations/', text: 'New rules we asked people to comment on.', words: 'comment draft bill feedback' },
  { label: 'The law', path: 'law/', text: 'Acts, regulations and guidelines.', words: 'act 775 769 regulation l.i. 1991 pdf penalties' },
];
export const checks: Entry[] = [
  { label: 'How good is your network?', path: 'quality/', text: 'Test results for 48 towns, for each network.', words: 'quality of service qos call drop speed 4g 3g coverage test slow mos' },
  { label: 'Radio stations', path: 'stations/radio/', text: 'Every licensed FM station, by region.', words: 'fm frequency licensed authorised list owner' },
  { label: 'TV channels', path: 'stations/tv/', text: 'Every licensed channel, and its number on digital TV.', words: 'television licensed authorised list gtv tv3 lcn' },
  { label: 'Industry figures', path: 'figures/', text: 'Phone numbers, mobile internet, fibre and satellite.', words: 'statistics market share subscriptions starlink penetration data voice bulletin' },
];
export const about: Entry[] = [
  { label: 'What we do', path: 'about/', text: 'Who we are and how we are organised.', words: 'mandate divisions history values strategy charter' },
  { label: 'Leadership', path: 'about/leadership/', text: 'The Board and the managers.', words: 'director general board chair management fianko' },
  { label: 'Our offices', path: 'offices/', text: 'Ten offices across the country.', words: offices.map((o) => `${o.town} ${o.region}`).join(' ') },
  { label: 'Right to information', path: 'right-to-information/', text: 'Ask for information that we hold.', words: 'rti act 989 request' },
];
export const site: Link[] = [{ label: 'Privacy', path: 'privacy/' }, { label: 'Cookies', path: 'cookies/' }, { label: 'Accessibility', path: 'accessibility/' }, { label: 'Site map', path: 'site-map/' }];

export interface Story { slug: string; kind: 'News' | 'Notice'; date: string; title: string; text: string; body: string[]; link?: Link }
export const stories: Story[] = [
  { slug: 'thirty-years', kind: 'News', date: '2026-12-23', title: 'NCA is 30 years old', text: 'In 1996 Ghana had about 14,200 mobile lines. Today it has 43.1 million.', body: ['The National Communications Authority was set up in December 1996. On 18 December 2026 it marked 30 years with an awards night in Accra for the people who built it.', 'The President was represented by Hon. Seth Terkper, Presidential Adviser on the Economy. Past ministers, board chairs and directors general also came.', 'In 1996 there were about 14,200 mobile subscriptions in Ghana. In July 2026 there were 43.1 million.'], link: { label: 'See the industry figures', path: 'figures/' } },
  { slug: 'mast-companies', kind: 'News', date: '2026-12-17', title: 'Tighter rules are coming for companies that own masts', text: 'Owners will have to do more to keep masts working, and to plan repairs so that fewer people lose service.', body: ['NCA will put stricter duties in the licences of companies that own phone masts. They will have to look after their equipment better, keep a backup, and plan repairs so that fewer people lose service.', 'The Director General, Rev. Ing. Edmund Yirenkyi Fianko, said this on 15 December 2026 at a mast in Adenta, where a broken power cable had cut the service. They also visited the MTN data centre at Tetteh Quarshie, where the cut of 9 December began.', 'Road works often cut phone cables too. NCA asks contractors to tell it before they dig. If you see someone damage a cable, or steal batteries or cables from a mast, call 0800 303 030.'], link: { label: 'Licence for masts', path: 'licences/masts/' } },
  { slug: 'mtn-compensation', kind: 'Notice', date: '2026-12-11', title: 'MTN must compensate customers for the cut on 9 December', text: 'You do not have to claim. MTN must add credit or extend bundles by itself.', body: ['NCA has told MTN Ghana to compensate the customers who lost service on 9 December 2026. The cooling failed at an MTN building in Accra at 4:50 pm. Calls and data stopped for many people, mostly in Greater Accra, and the last of them got service back at 12:47 am.', 'You do not have to apply. MTN must work out who was affected and compensate them automatically. Bundles must last at least one day longer. MTN must pay back charges for services that people did not get, and give extra credit that lasts at least 30 days. MTN must send each customer a text to say what they received.', 'MTN must first send its plan to NCA. Once NCA approves it, MTN has 7 days to carry it out.', 'If you think you were left out, complain to MTN first. If that does not work, tell NCA.'], link: { label: 'How to complain', path: 'complaints/' } },
  { slug: 'itu-council', kind: 'News', date: '2026-11-16', title: 'Ghana keeps its seat on the world telecoms council', text: 'The International Telecommunication Union elected Ghana again, for 2027 to 2030.', body: ['Ghana was elected again to the Council of the International Telecommunication Union (ITU), the United Nations agency for communications. The term runs from 2027 to 2030.', 'NCA’s Director General, Rev. Ing. Edmund Yirenkyi Fianko, was also elected again to the ITU Radio Regulations Board.'], link: { label: 'Our leadership', path: 'about/leadership/' } },
  { slug: 'makola-market', kind: 'News', date: '2026-11-03', title: 'Traders at Makola learn to keep their phones safe', text: 'Staff spent two days in the market talking about codes, PINs and fake messages.', body: ['On 29 and 30 October 2026, NCA staff visited Makola Market in Accra to talk to traders about staying safe on their phones.', 'They showed people how to turn on two-step verification in WhatsApp, and asked them never to share a PIN or a one-time code with anyone, even someone who says they work for a network or a bank.'], link: { label: 'Check the SIMs on your Ghana Card', path: 'phone/check-your-sims/' } },
  { slug: 'website-testing', kind: 'News', date: '2026-10-26', title: 'People with disabilities test the NCA website', text: 'They showed the team what gets in their way.', body: ['NCA invited people with disabilities, and the Ghana Federation of Disability Organisations, to its head office in October 2026. They used the website on phones and laptops, and said what was difficult.', 'The aim is to meet the international standard for accessible websites, WCAG 2.2 at level AA.'], link: { label: 'Accessibility', path: 'accessibility/' } },
  { slug: '5g-spectrum', kind: 'News', date: '2026-09-11', title: 'MTN wins the first frequencies in the 5G sale', text: 'MTN took two lots in the 700 MHz band. Two more bands are still in progress.', body: ['NCA has finished the first part of the sale of frequencies for 5G, the next generation of mobile internet. MTN took two lots in the 700 MHz band for US$ 100.9 million.', 'On 11 September 2026 two other bands were still in progress. In the 2.3 GHz band, companies asked for 4 of the 5 lots. In the 3 GHz band, they asked for 4 lots and there are only 3.', 'In July 2026 NCA ended the right of one company, NGIC, to be the only one to offer 5G. Other companies can now build 5G networks too.'] },
  { slug: 'masts-and-health', kind: 'News', date: '2026-09-04', title: 'Are phone masts safe? NCA answers questions in Eastern Region', text: 'Measured levels are within the international limits.', body: ['People in Koforidua were worried about a new mast at the Koforidua-Kumasi lorry station. NCA staff went to the market, the lorry station and local radio stations to answer their questions. They also went to Adawso on market day.', 'They explained that the radio energy around masts in Ghana is within the limits accepted internationally. Masts must also follow rules on safety, buildings and the environment. They carry calls, data, emergency calls, radio and mobile money.', 'If you are worried about a mast near you, call NCA on 0800 303 030.'], link: { label: 'Our offices', path: 'offices/' } },
  { slug: 'dispute-committee', kind: 'News', date: '2026-08-18', title: 'A new committee will settle disputes', text: 'Fourteen members can now hear cases between customers and providers.', body: ['NCA has sworn in 14 members of the Dispute Resolution Committee. Mr George Sarpong is the chair.', 'The committee settles disputes between providers, and between a provider and a customer. A panel of three members hears each case.'], link: { label: 'How the committee works', path: 'complaints/disputes/' } },
  { slug: 'roaming-liberia-sierra-leone', kind: 'News', date: '2026-05-05', title: 'Cheaper roaming agreed with Liberia and Sierra Leone', text: 'The three countries signed agreements. We do not have a start date yet.', body: ['Ghana, Liberia and Sierra Leone have agreed to cut the cost of using a phone in each other’s countries. Their regulators signed agreements at a meeting that ended on 30 April 2026.', 'The service already works in Côte d’Ivoire, Togo, Benin and The Gambia.'], link: { label: 'Use your phone in West Africa', path: 'phone/roaming/' } },
  { slug: 'stricter-quality-rules', kind: 'Notice', date: '2026-02-15', title: 'Stricter rules for calls, texts and data', text: 'Fewer than 1 in 100 calls may drop, and networks must reach every town in a district.', body: ['New quality standards for mobile networks took effect on 15 February 2026. Some of the old ones dated from 2004.', 'Fewer than 1% of calls may drop. Before, it was 3%. More than 95% of calls must connect. At least 98% of texts must arrive, within 5 seconds. 3G data must run faster than 1 Mbps on average.', 'Networks must now cover every town in a district. Before, they only had to cover the district capital.', 'A network that misses the standards can be punished.'], link: { label: 'How good is your network?', path: 'quality/' } },
];

const plain = (list: Entry[]): Link[] => list.map(({ label, path }) => ({ label, path }));
export const index: { label: string; path: string; text: string; kind: string; more?: string }[] = [
  ...complaints.map((e) => ({ ...e, kind: 'Complaints', more: e.words })), ...phone.map((e) => ({ ...e, kind: 'Your phone and internet', more: e.words })),
  ...licenceLinks.map((e) => ({ ...e, kind: 'Licence', more: e.words })), ...business.map((e) => ({ ...e, kind: 'For business', more: e.words })),
  ...checks.map((e) => ({ ...e, kind: 'Check', more: e.words })), ...about.map((e) => ({ ...e, kind: 'About', more: e.words })),
  { label: 'Contact NCA', path: 'contact/', text: 'Phone numbers, email and address.', kind: 'Help', more: 'telephone call office visit toll free cable battery theft' },
  ...stories.map((s) => ({ label: s.title, path: `news/${s.slug}/`, text: s.text, kind: s.kind })),
  ...site.map((l) => ({ ...l, text: { 'privacy/': 'What this website collects, and why.', 'cookies/': 'The cookies we use, and your choice.', 'accessibility/': 'How this website works for everyone.', 'site-map/': 'Every page on this website.' }[l.path]!, kind: 'About this website' })),
];
export const maps = [
  { title: 'Complaints', path: 'complaints/', links: plain(complaints.slice(1)) },
  { title: 'Your phone and internet', path: 'phone/', links: plain(phone) },
  { title: 'Licences', path: 'licences/', links: plain(licenceLinks) },
  { title: 'For business', links: plain(business) },
  { title: 'Check', links: plain(checks) },
  { title: 'About', links: [...plain(about), { label: 'Contact', path: 'contact/' }] },
  { title: 'News', path: 'news/', links: stories.map((s) => ({ label: s.title, path: `news/${s.slug}/` })) },
  { title: 'This website', links: [...site.slice(0, 3), { label: 'Search', path: 'search/' }] },
];
export const agency: Agency = {
  key: 'nca', name: 'National Communications Authority', short: 'NCA', parent: 'Republic of Ghana', source: 'nca.gov.gh', mark, markOnDark, tone: 'white', search: true, cookie: 'gs-nca-cookies', problem: 'contact/',
  menu: [
    { label: 'Complaints', path: 'complaints/', links: plain(complaints) },
    { label: 'Phone and internet', path: 'phone/', links: plain(phone) },
    { label: 'Licences', path: 'licences/', links: [...kinds.map((k) => ({ label: k.title, path: `licences/#${k.id}` })), ...plain(business)] },
    { label: 'Networks and stations', path: 'quality/', links: plain(checks) },
    { label: 'About', path: 'about/', links: [...plain(about), { label: 'News', path: 'news/' }] },
  ],
  quick: [{ label: 'News', path: 'news/' }, { label: 'Contact', path: 'contact/' }],
  columns: [
    { title: 'Help', links: [...plain(complaints.slice(0, 2)), ...plain(phone).filter((_, i) => [1, 3, 5].includes(i)), { label: 'How good is your network?', path: 'quality/' }] },
    { title: 'Business', links: [{ label: 'All licences', path: 'licences/' }, ...plain(business), { label: 'Industry figures', path: 'figures/' }] },
    { title: 'About', links: [...plain(about), { label: 'News', path: 'news/' }] },
  ],
  contact: { address: `${contact.place}. ${contact.post}`, digitalAddress: contact.digital, phone: free, email: contact.complaints },
  social: [{ label: 'Facebook', href: 'https://www.facebook.com/ncaghana' }, { label: 'X', href: 'https://x.com/NCAGhana' }, { label: 'Instagram', href: 'https://www.instagram.com/ncaghana' }, { label: 'LinkedIn', href: 'https://www.linkedin.com/company/national-communications-authority' }],
  legal: site,
};
