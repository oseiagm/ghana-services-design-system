// The facts behind the Ghana Revenue Authority example. They come from gra.gov.gh and the notices, charter and forms it publishes, read on 1 January 2027, in plainer words.
// Where pages of gra.gov.gh disagree, the newest notice wins: Act 1151 for VAT, Act 1178 for income tax, and the ITAS questions for filing online. Never fill a gap with a guess.
import { url } from './url';
import type { Agency } from './agency';
import mark from '../assets/gra/mark.png';
import offices from './gra-offices.json';
export { offices };
/** An address inside the example, such as at('file/'). */
export const at = (path = '') => url(`/examples/gra/${path}`);
/** A page or file on the real website. */
export const gra = (path = '') => `https://gra.gov.gh/${path}`;
const upload = (path: string) => gra(`wp-content/uploads/${path}`);
export const tel = (n: string) => `tel:${n.replaceAll(' ', '')}`;

export const contact = {
  phone: '0800 900 110', whatsapp: ['055 299 0000', '020 063 1664'], desk: ['020 926 7047', '020 926 7048', '020 926 7049', '020 926 7059'],
  email: 'info@gra.gov.gh', care: 'customer.experience@gra.gov.gh', hours: 'Monday to Friday, 8am to 5pm',
  address: "Head Office, off Starlets '91 Street, Accra", post: 'P.O. Box 2202, Accra', digitalAddress: 'GA-144-3422',
};
export const portal = 'https://etax.gra.gov.gh/';
export const social = [
  { label: 'Facebook', href: 'https://www.facebook.com/GhanaRevenue/' }, { label: 'X', href: 'https://twitter.com/GhanaRevenue' },
  { label: 'Instagram', href: 'https://www.instagram.com/ghanarevenue/' }, { label: 'YouTube', href: 'https://www.youtube.com/channel/UCNZPyVb03xt4a3O6D2oHA2g' },
];

export { bandRows, bands, cedis, taxOn } from './gra-tax';

/** What is due, and when. */
export const deadlines = [
  { day: '15', when: 'Every month', title: 'PAYE and withholding tax', text: 'Employers send the tax they took from pay in the month before.', path: 'taxes/paye/' },
  { day: 'Last', when: 'Working day of every month', title: 'VAT', text: 'File and pay for the month before.', path: 'taxes/vat/' },
  { day: '15', when: 'January, April, July and October', title: 'Vehicle income tax and tax stamp', text: 'For drivers of commercial vehicles, and for small traders.', path: 'taxes/vehicle/' },
  { day: '30', when: 'April', title: 'Your yearly return', text: 'Everyone with income from any source, for the year before.', path: 'file/' },
];

const file = (label: string, path: string, note: string) => ({ label, href: upload(path), note: `${note}, ${path.split('.').pop()!.toUpperCase()}` });
export const forms = [
  { title: 'Your own income', files: [file('Personal income tax return', '2020/09/DT_0103_personal_income_tax_return_form_v103-ver-1.1..-1.pdf', 'DT 103'), file('Estimate of your income tax', '2020/09/DT_0104_personal_income_tax_self_assessment_estimate_form_v1_2.pdf', 'DT 104'), file('Tax relief application', '2020/09/Tax-Relief-Application-Form.pdf', 'Renew it every year'), file('Gift tax return', '2020/09/DT_0112_gift_tax_return_form_v1.pdf', 'DT 112'), file('Capital gains tax return', '2020/09/DT_0111_capital_gains_tax_return_form_v1.pdf', 'DT 111')] },
  { title: 'Employers', files: [file('Monthly PAYE return', '2020/09/DT_0107_monthly_paye_deductions_Return_form_v1_2.pdf', 'DT 107'), file('Monthly list of employees', '2020/09/DT_0107a_employer_monthly_tax_deductions_schedule_v1_2.xlsx', 'DT 107A'), file('Yearly PAYE return', '2020/09/DT_0108_annual_paye_deductions_return_form_v1_2.docx', 'DT 108'), file('Year-end checklist', '2025/11/Taxpayer-Checklist.pdf', 'November 2025')] },
  { title: 'Businesses', files: [file('Withholding tax return', '2020/09/DT_0110_withholding_tax_return_form_v1_2_2015.xlsx', 'DT 110'), file('Register for a type of tax', '2020/09/tax-type-registration-2.docx', 'For use at an office'), file('Pay-in slip', '2020/09/DT_pay_in_slip_v2-2.docx', 'For use at a bank')] },
  { title: 'The law', files: [file('Value Added Tax Act, 2025', '2026/01/VALUE-ADDED-TAX-ACT-2025-ACT-1151.pdf', 'Act 1151'), file('Changes to the Income Tax Act', '2026/09/Amendments-To-The-Income-Tax-2015-Act-896_Updated-1.pdf', 'Act 1178, notice'), file('Income Tax Act, 2015', '2020/09/INCOME-TAX-ACT-2015-ACT-896.pdf', 'Act 896'), file('Revenue Administration Act, 2016', '2023/01/Revenue-Administration-Act-2016-.pdf', 'Act 915'), file('Service charter', '2022/09/GRA-SERVICE-CHARTER-Quarto-FINAL-18.03.22.pdf', 'March 2022')] },
];

export const leaders = [
  { name: 'Mr. Anthony Kwasi Sarpong', role: 'Commissioner-General', photo: 'sarpong' }, { name: 'Dr. Martin Kolbil Yamborigya', role: 'Commissioner, Domestic Tax Revenue Division', photo: 'yamborigya' },
  { name: 'Mr. Aaron Kanor', role: 'Acting Commissioner, Customs Division', photo: 'kanor' }, { name: 'Hon. Dr. Alex Adomako-Mensah', role: 'Commissioner, Support Services Division', photo: 'adomako-mensah' },
];
export const board = [
  { name: 'Hon. Kweku George Ricketts-Hagan', role: 'Chair', photo: 'ricketts-hagan' }, { name: 'Dr. Patrick Nomo', role: 'Chief Director, Ministry of Finance', photo: 'nomo' },
  { name: 'Hon. Elizabeth Ofosu-Adjare', role: 'MP for Techiman North', photo: 'ofosu-adjare' }, { name: 'Hon. Francis-Xavier Sosu', role: 'MP for Madina', photo: 'sosu' },
  { name: 'Madam Faustina Nelson', role: 'Member', photo: 'nelson' }, { name: 'Mr. George Ayiretey', role: 'Retired customs officer', photo: 'ayiretey' },
];

/** Notices carry a date only when the page on gra.gov.gh gives one. The others say when they took effect. */
export const stories = [
  { slug: 'income-tax-bands', title: 'You pay no income tax on the first GH₵ 588 a month', when: 'In force from 1 September 2026', text: 'New rates apply to salaries and other income. More small businesses can also pay a simple 3% of sales.', from: 'news/portfolio/amendments-income-tax-act-2026-act-1178/',
    body: ['Parliament passed the Income Tax (Amendment) Act, 2026 (Act 1178). It changed the income tax rates from 1 September 2026.', 'The first GH₵ 588 you earn in a month is free of tax. So is the first GH₵ 7,056 in a year. Above that, rates go up in steps from 5% to 35%.', 'The Act also raised the limit for the simple tax for small businesses. If you sell between GH₵ 20,000 and GH₵ 750,000 in a year, you can pay 3% of your sales.'], next: { label: 'Work out your tax', path: 'taxes/paye/' } },
  { slug: 'itas', title: 'GRA starts its new online tax system', when: 'April 2026', text: 'ITAS replaces the old Taxpayers Portal. It began at the Kaneshie Taxpayer Service Centre.', from: 'news/portfolio/gra-launches-itas-to-usher-in-a-fully-digital-tax-era/', photo: 'launch',
    body: ['The Integrated Tax Administration System, or ITAS, brings registering, filing and paying together in one place. It replaces the old Taxpayers Portal.', 'A pilot began at the Kaneshie Taxpayer Service Centre, with other offices to follow. GRA aimed to reach the whole country by September 2026.', 'If you had an account on the old portal, your records move to the new one. You still need to activate your account and choose a password.'], next: { label: 'Activate your account', path: 'file/account/' } },
  { slug: 'vat-changes', title: 'VAT is simpler, and the COVID-19 levy has ended', when: 'In force from 1 January 2026', text: 'VAT and the two levies now add up to 20% of the price. Shops register once they sell more than GH₵ 750,000 a year.', from: 'news/portfolio/notice-to-all-vat-registered-taxpayers/',
    body: ['The Value Added Tax Act, 2025 (Act 1151) took effect on 1 January 2026.', 'The 1% COVID-19 Health Recovery Levy has ended. VAT stays at 15%, and the NHIL and GETFund levies stay at 2.5% each. All three are worked out on the same price, so they add up to 20%.', 'Businesses that sell goods now register for VAT when they sell more than GH₵ 750,000 in a year. The limit was GH₵ 200,000. The flat rate scheme has ended.'], next: { label: 'How VAT works', path: 'taxes/vat/' } },
  { slug: 'customs-investigation', title: 'GRA investigates claims against customs officers in Ashanti', when: '27 November 2025', text: 'Traders said that officers stopped containers on the way to Kumasi and asked for more money.', from: 'news/portfolio/gra-commences-investigations-into-allegations-of-extortion-by-ashanti-region-task-force-of-the-customs-division/',
    body: ['The Traders Advocacy Group Ghana said that some officers of the Customs Division task force stopped containers on the way to Kumasi and asked for extra payments.', 'GRA said that it takes the claims seriously. It started an internal investigation, and will tell the public the result.', 'It asked everyone to report this kind of behaviour.'], next: { label: 'Report an officer', path: 'help/pay-safely/' } },
  { slug: 'e-levy', title: 'There is no more tax on mobile money transfers', when: 'Ended in April 2025', text: 'The Electronic Transfer Levy, known as the E-Levy, was repealed.', from: 'news/portfolio/electronic-transfer-levy-repealed-in-april-2025/',
    body: ['The Electronic Transfer Levy, known as the E-Levy, was repealed in April 2025.', 'You no longer pay this tax when you send money from your phone.'], next: { label: 'Ways to pay your tax', path: 'file/pay/' } },
];

export interface Entry { label: string; path: string; text: string; more?: string }
export const register: Entry[] = [
  { label: 'Get your tax number', path: 'register/', text: 'Your Ghana Card number is your tax number.', more: 'tin taxpayer identification ghana card pin' },
  { label: 'Register a business for tax', path: 'register/business/', text: 'Get a TIN for a company, and sign up for the taxes it pays.', more: 'company tin organisation partnership' },
];
export const filing: Entry[] = [
  { label: 'File and pay', path: 'file/', text: 'Who has to file, by when, and how.', more: 'return online submit' },
  { label: 'Set up your online account', path: 'file/account/', text: 'Activate your account on the new portal.', more: 'itas etax portal password login activate' },
  { label: 'Ways to pay', path: 'file/pay/', text: 'Mobile money, bank card, *222# or a bank.', more: 'momo ussd payment' },
  { label: 'Dates to remember', path: 'file/dates/', text: 'What is due each month, quarter and year.', more: 'deadline calendar due' },
  { label: 'If you are late', path: 'file/late/', text: 'Penalties, and what to do now.', more: 'fine penalty interest' },
  { label: 'Claim money back', path: 'file/refund/', text: 'Get a refund if you paid too much.', more: 'refund overpaid' },
  { label: 'Tax clearance certificate', path: 'file/clearance/', text: 'Proof that your tax is up to date.', more: 'tcc e-tcc tender visa' },
];
export const taxes: Entry[] = [
  { label: 'Tax on your salary', path: 'taxes/paye/', text: 'Your employer takes it from your pay.', more: 'paye pay as you earn income tax bands rates calculator bonus overtime ssnit' },
  { label: 'Ways to pay less tax', path: 'taxes/reliefs/', text: 'Reliefs for family, school fees, disability and age.', more: 'relief marriage child education disabled old' },
  { label: 'Working for yourself', path: 'taxes/self-employed/', text: 'Traders, artisans and other small businesses.', more: 'modified taxation presumptive mts tax stamp turnover hairdresser market' },
  { label: 'VAT', path: 'taxes/vat/', text: '20% on most goods and services, with two levies.', more: 'value added tax nhil getfund invoice' },
  { label: 'Company tax', path: 'taxes/company/', text: '25% for most companies.', more: 'corporate income tax cit' },
  { label: 'Rent', path: 'taxes/rent/', text: '8% for homes and 15% for other buildings.', more: 'landlord rent income tax' },
  { label: 'Commercial vehicles', path: 'taxes/vehicle/', text: 'Taxis, trotros and trucks pay every three months.', more: 'vit vehicle income tax sticker' },
  { label: 'Withholding tax', path: 'taxes/withholding/', text: 'Tax that one business takes from what it pays another.', more: 'wht contractor supplier dividend' },
  { label: 'Gifts and things you sell', path: 'taxes/gifts-and-sales/', text: 'Gifts, land, houses and shares.', more: 'gift tax capital gains property' },
];
export const customs: Entry[] = [
  { label: 'Arriving in Ghana', path: 'customs/arriving/', text: 'What you can bring, and what to declare.', more: 'airport passenger baggage duty free alcohol currency' },
  { label: 'A parcel from abroad', path: 'customs/parcel/', text: 'Pay the duty and collect it at the post office.', more: 'post office delivery' },
  { label: 'Import a vehicle', path: 'customs/vehicle/', text: 'Papers, duty and clearing agents.', more: 'car duty icums vin' },
  { label: 'Clear goods at the port', path: 'customs/goods/', text: 'Six papers, an agent and three colours.', more: 'import clearing agent bill of lading icums' },
  { label: 'Banned and restricted goods', path: 'customs/banned/', text: 'What you cannot bring, and what needs a permit.', more: 'prohibited permit weapons' },
];
export const help: Entry[] = [
  { label: 'Pay safely', path: 'help/pay-safely/', text: 'Check an officer, get a receipt and report a bribe.', more: 'scam fraud extortion fake officer bribe' },
  { label: 'Disagree with a decision', path: 'help/object/', text: 'Object within 30 days.', more: 'appeal objection assessment' },
  { label: 'Make a complaint', path: 'help/complaint/', text: 'Tell GRA when a service goes wrong.', more: 'complain feedback' },
  { label: 'Your rights', path: 'help/rights/', text: 'What you can expect, and what GRA expects from you.', more: 'charter obligations' },
];
export const about: Entry[] = [
  { label: 'What GRA does', path: 'about/', text: 'One authority for taxes and customs since 2009.', more: 'mandate mission vision values history' },
  { label: 'Leadership', path: 'about/leadership/', text: 'The Commissioner-General, commissioners and Board.', more: [...leaders, ...board].map((p) => `${p.name} ${p.role}`).join(' ') },
  { label: 'Fees and waiting times', path: 'about/service-standards/', text: 'How long each service takes, and what it costs.', more: 'charter free 48 hours' },
];
export const site: Entry[] = [
  { label: 'Privacy', path: 'privacy/', text: 'What this website keeps about you.' }, { label: 'Cookies', path: 'cookies/', text: 'The small files this website uses.' },
  { label: 'Accessibility', path: 'accessibility/', text: 'How to use this website your way.' }, { label: 'Site map', path: 'site-map/', text: 'Every page on this website.' },
];
const other: Entry[] = [{ label: 'Find an office', path: 'offices/', text: '59 service centres across Ghana.', more: offices.map((o) => `${o.name} ${o.where}`).join(' ') }, { label: 'Forms', path: 'forms/', text: 'Returns, applications and the law.', more: forms.flatMap((g) => g.files.map((f) => `${f.label} ${f.note}`)).join(' ') }, { label: 'Contact', path: 'contact/', text: 'Call free, send a WhatsApp message or write.' }, { label: 'News and notices', path: 'news/', text: 'What has changed.' }];
export const sections = { register: { title: 'Register', path: 'register/', links: register }, file: { title: 'File and pay', path: 'file/', links: filing }, taxes: { title: 'Taxes', path: 'taxes/', links: taxes }, customs: { title: 'Customs', path: 'customs/', links: customs }, help: { title: 'Help', path: 'help/pay-safely/', links: help }, about: { title: 'About GRA', path: 'about/', links: about } };
export type Section = keyof typeof sections;
/** The menu beside a page. */
export const beside = (section: Section, here: string) => [{ title: sections[section].title, items: sections[section].links.map((l) => ({ label: l.label, href: at(l.path), current: here === at(l.path) })) }];
export const index = [
  ...Object.values(sections).flatMap((s) => s.links.map((l) => ({ ...l, kind: s.title }))), { label: 'All taxes', path: 'taxes/', text: 'Find the taxes that apply to you.', kind: 'Taxes' }, { label: 'Customs', path: 'customs/', text: 'Travel, parcels, vehicles and goods.', kind: 'Customs' },
  ...other.map((l) => ({ ...l, kind: 'Help' })), ...stories.map((s) => ({ label: s.title, path: `news/${s.slug}/`, text: s.text, kind: 'News' })), ...site.map((l) => ({ ...l, kind: 'This website' })),
];

const inside = (links: Entry[]) => links.map(({ label, path }) => ({ label, path }));
export const agency: Agency = {
  key: 'gra', name: 'Ghana Revenue Authority', short: 'GRA', source: 'gra.gov.gh', mark, tone: 'white', search: true, cookie: 'gs-gra-cookies', problem: 'contact/',
  menu: [
    { label: 'Register', path: 'register/', links: inside(register) }, { label: 'File and pay', path: 'file/', links: inside(filing) },
    { label: 'Taxes', path: 'taxes/', links: inside(taxes) }, { label: 'Customs', path: 'customs/', links: inside(customs) }, { label: 'Help', path: 'help/', links: inside(help) },
  ],
  quick: [{ label: 'Find an office', path: 'offices/' }, { label: 'About', path: 'about/' }, { label: 'Contact', path: 'contact/' }],
  columns: [
    { title: 'Most used', links: [{ label: 'Get your tax number', path: 'register/' }, { label: 'File and pay', path: 'file/' }, { label: 'Dates to remember', path: 'file/dates/' }, { label: 'Tax clearance certificate', path: 'file/clearance/' }, { label: 'Forms', path: 'forms/' }] },
    { title: 'GRA', links: [{ label: 'What GRA does', path: 'about/' }, { label: 'Leadership', path: 'about/leadership/' }, { label: 'News and notices', path: 'news/' }, { label: 'Pay safely', path: 'help/pay-safely/' }, { label: 'Make a complaint', path: 'help/complaint/' }] },
  ],
  contact: { address: contact.address, digitalAddress: contact.digitalAddress, phone: contact.phone, email: contact.email, hours: contact.hours },
  social, legal: inside(site),
};
