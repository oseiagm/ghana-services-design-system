// The facts behind the Judicial Service of Ghana example. They come from judicial.gov.gh and the fee schedules, practice directions and notices it publishes, read on 1 January 2027, in plainer words.
// The Legal Aid Commission details are from lac.gov.gh. The Acting Chief Justice is from the Judicial Service notice of 24 December 2026 (judicial.gov.gh still lists the earlier bench). Court fees come only from the schedule of 2014 (C.I. 86). Never fill a gap with a guess.
import { url } from './url';
import type { Agency } from './agency';
import arms from '../assets/site/coat-of-arms.png';

/** An address inside the example, such as at('case/fees/'). */
export const at = (path = '') => url(`/examples/judiciary/${path}`);
/** A page or file on the real website. */
export const judiciary = (path = '') => `https://judicial.gov.gh/${path}`;
const news = (slug: string) => judiciary(`index.php/publications/news-publications/js-latest-news/item/${slug}`);
export const tel = (n: string) => `tel:${n.replaceAll(' ', '')}`;

export const contact = {
  phones: ['030 266 3951', '030 266 3954', '030 266 6671'], complexPhones: ['030 274 8100', '030 274 8101', '030 274 8102'], complaints: '030 274 8103',
  post: 'P.O. Box GP 119, Accra', address: 'Law Court Complex, Accra',
};
export const ejustice = { home: 'https://ejustice.jsg.gov.gh/', phones: ['030 274 81 20', '050 016 00 22', '050 010 08 33', '050 010 96 64'], email: 'helpdesk@jsg.gov.gh', judgments: 'https://ejudgment.judicial.gov.gh/' };
export const registries = [
  { court: 'Supreme Court', email: 'scregistry@jsg.gov.gh' }, { court: 'Court of Appeal, civil cases', email: 'civilappealregistry@jsg.gov.gh' }, { court: 'Court of Appeal, criminal cases', email: 'criminalappealregistry@jsg.gov.gh' },
];
/** The Legal Aid Commission, from lac.gov.gh. */
export const aid = {
  site: 'https://www.lac.gov.gh/', phone: '030 297 5749', email: 'info@lac.gov.gh', post: 'P.O. Box 18432, Accra', hours: 'Monday to Friday, 8am to 4pm',
  address: 'Former Prosecution Division Building, Starlets 91 Road, Accra',
  offices: [['Accra', '030 297 5922'], ['Koforidua', '034 202 4286'], ['Cape Coast', '033 213 4579'], ['Kumasi', '032 202 0583'], ['Ho', '036 202 7601'], ['Sunyani', '035 202 3370'], ['Tamale', '037 202 3108'], ['Bolgatanga', '038 202 3229']],
};
export const social: { label: string; href: string }[] = [];

export const files = {
  rules: judiciary('jsfiles/SupremeCourtRules.pdf'), courtEmails: judiciary('jsfiles/courtemails.pdf'), virtualForm: judiciary('images/phocadownload/VirtualHearingBookingForm.pdf'),
  conduct: judiciary('images/code_of_conduct/CodeofConduct1.pdf'), ethics: judiciary('jsfiles/Codeofethics.pdf'), rti: judiciary('images/rti_file/jsgrti_2026.pdf'), plan: judiciary('jsfiles/anti_corruption_action_plan.pdf'),
};
const pd = (file: string) => judiciary(`images/practice_directions/${file}.pdf`);
export const directions = [
  { label: 'Court-connected ADR in the High Court and Circuit Court (C.I. 133)', href: pd('PD_ON_COURT_CONNECTED_ADR_UNDER_HIGH_COURT_CIVIL_PROCEDURE_AMENDMENT_RULES_2020_C_I_133'), note: '2024' },
  { label: 'Commercial pre-trial settlement (C.I. 133)', href: pd('PD_on_COMMMERCIAL_PRE-TRIAL_SETTLEMENT_UNDER_HIGH_COURT_CIVIL_PROCEDURE_AMENDMENT_RULES_2020_C_I_133_FINALE'), note: '' },
  { label: 'Guide to using the Supreme Court registry', href: pd('Guide_to_using_Supreme_Court_Registry'), note: '2024' },
  { label: 'Suit numbers', href: pd('AG_ON_SUIT_NUMBER_GENERATION'), note: 'Administrative guidelines' },
  { label: 'Putting judgments and rulings online', href: pd('AG_FOR_ONLINE_PUBLICATION_OF_JUDGEMENT_AND_RULINGS'), note: 'Administrative guidelines' },
  { label: 'Adjournments and part-heard trials', href: pd('PD_ON_ADJOURNMENTS_AND_ADOPTION_OF_PROCEEDINGS_IN_PART_HEARD_TRIALS_IN_COURTS_FINALE'), note: '' },
  { label: 'Award of costs', href: pd('PD_ON_AWARD_OF_COST'), note: '' },
  { label: 'Plea bargaining', href: pd('PD_on_plea_bargaining'), note: '' },
  { label: 'Speeding up jury trials', href: pd('PD_TO_AID_EXPEDITIOUS_DISPOSAL_OF_JURY_TRIALS_1'), note: '' },
  { label: 'Stopping the burial of a person who has died', href: pd('PD_TO_RESTRAIN_BURIAL_OF_A_DECEASED_PERSON_UPDATED_2'), note: '' },
  { label: 'Prerogative writs that involve chiefs', href: pd('PD_IN_RESPECT_OF_PREROGATIVE_WRITS_INVOLVING_CHIEFS'), note: '' },
  { label: 'Behaviour in the courtroom', href: pd('ADMINISTRATIVE_GUIDELINES_ON_COURTROOM_PROCEEDINGS'), note: 'Administrative guidelines' },
];
export const reports = [
  { label: 'Annual report 2022 to 2023', href: judiciary('jsfiles/annualrep20222023.pdf') }, { label: 'Annual report 2017 to 2018', href: judiciary('jsfiles/annualrep20172018.pdf') }, { label: 'Annual report 2015 to 2016', href: judiciary('jsfiles/annualrep20152016.pdf') },
  { label: 'Brief caseload statistics', href: judiciary('jsfiles/BRIEF_CASELOAD_STATISTICS.pdf') }, { label: 'Caseload report 2022 to 2023', href: judiciary('jsfiles/REPORT_CASELOAD_STATS_2022_2023.pdf') },
];

/** The five courts, from the top. */
export const ladder = [
  { name: 'Supreme Court', text: 'Questions about the Constitution, and the last appeal.', path: 'courts/' },
  { name: 'Court of Appeal', text: 'Appeals from the High Court and some other bodies.', path: 'courts/' },
  { name: 'High Court', text: 'Serious and large cases, in divisions such as land, divorce and probate.', path: 'courts/' },
  { name: 'Circuit Court', text: 'Many civil cases, most crimes and child custody.', path: 'courts/' },
  { name: 'District Court', text: 'The most courts, in most districts, including family and juvenile courts.', path: 'courts/' },
];

/** Justices of the Supreme Court, in the order that judicial.gov.gh lists them. */
export const actingChief = 'Gabriel Pwamang';
export const justices = [
  'Avril Lovelace Johnson', 'Issifu Omoro Tanko Amadu', 'Prof. Henrietta Joy Abena Nyarko Mensa-Bonsu', 'Emmanuel Yonny Kulendi', 'Samuel Kwame Adibu-Asiedu', 'George Kingsley Koomson', 'Ernest Yao Gaewu', 'Henry A. Kwofie', 'Yaw Darko Asare', 'Richard Adjei-Frimpong',
  'Senyo Dzamefe', 'Sir Dennis Dominic Adjei', 'Gbiel Simon Suurbaareh', 'Janapare Adzua Bartels-Kodwo', 'Hafisata Amaleboba', 'Kweku Tawiah Ackaah-Boafo', 'Sophia Rosetta Bernasko-Essah', 'Edward Amoako Asante', 'Anthony Forson Jnr',
];

/** Newest first. Each story says when it happened. */
export const stories = [
  { slug: 'call-to-the-bar', title: '1,568 new lawyers join the Bar', when: '9 October 2026', text: 'They were enrolled at a Call to the Bar ceremony in Accra.', from: news('594-chief-justice-welcomes-1-568-new-lawyers-to-the-bar'),
    body: ['The Call to the Bar took place on 9 October 2026 at the International Central Gospel Church Hall in Accra. It was part of a formal meeting of the General Legal Council.', 'The Chief Justice told the 1,568 new lawyers to protect the vulnerable, defend the rights of citizens and build trust in the justice system. He named five guides for a good legal career: integrity, diligence, respect for the courts, honesty with clients and personal discipline.', 'Students with the best results in subjects such as civil procedure, family law and alternative dispute resolution received awards.'], next: { label: 'Free legal help', path: 'help/legal-aid/' } },
  { slug: 'mental-health-day', title: 'The Judicial Service marks World Mental Health Day', when: '8 October 2026', text: 'With the Greater Accra Regional Health Directorate, it called for more awareness and less stigma.', from: news('593-judicial-service-marks-world-mental-health-day-with-call-for-greater-awareness'),
    body: ['The Judicial Service of Ghana worked with the Greater Accra Regional Health Directorate to mark World Mental Health Day 2026.', 'Together they asked for more awareness of mental health, less stigma and stronger support for the wellbeing of people at work.'], next: { label: 'About the Judiciary', path: 'about/' } },
  { slug: 'legal-year', title: 'The 69th legal year opens', when: '3 October 2026', text: 'Judges, magistrates, lawyers and staff took part in a church service in Accra.', from: news('592-judiciary-ushers-in-69th-legal-year'), photo: 'legal-year',
    body: ['The Judiciary opened the 69th legal year on Saturday 3 October 2026. A procession of judges, magistrates, members of the Bar and staff went to a church service at the Cathedral Church of the Most Holy Trinity in Accra.', 'The theme was "Strengthening the Foundations of Justice through Leadership, Innovation and Technology". A reception followed at the forecourt of the Supreme Court.', 'The preacher spoke about court-connected alternative dispute resolution, plea bargaining and specialised courts. He also spoke about electronic filing, virtual courts, electronic transcription and digital tracking, which can cut delays and make the courts more open.'], next: { label: 'When the courts sit', path: 'courts/sittings/' } },
  { slug: 'judges-conference', title: 'Magistrates and judges hold their 45th yearly conference', when: '30 September 2026', text: 'The Association of Magistrates and Judges of Ghana met in Accra and looked at the wellbeing of its members.', from: news('591-amjg-holds-45th-annual-conference-on-judicial-wellbeing'),
    body: ['The Association of Magistrates and Judges of Ghana held its 45th Annual Conference at the Labadi Beach Hotel in Accra.', 'The conference looked at the wellbeing of judges and magistrates.'], next: { label: 'Which court hears what', path: 'courts/' } },
  { slug: 'staff-durbar', title: 'Staff in Greater Accra meet management at a durbar', when: '14 September 2026', text: 'It took place in Tema, with awards for staff who have retired.', from: news('590-judicial-service-holds-staff-durbar-honours-retirees'),
    body: ['The Judicial Service held a staff durbar for employees in the Greater Accra Region on Monday 14 September 2026. It was at the forecourt of the High Court (Land Division) in Tema.', 'Staff and management spoke about justice delivery, staff welfare, career development and the future of the Service. The durbar ended with awards for staff who have retired.'], next: { label: 'Make a complaint', path: 'help/complaints/' } },
  { slug: 'new-justices', title: 'Three new Justices are sworn in to the Supreme Court', when: '10 September 2026', text: 'Justices Bernasko-Essah, Asante and Forson took their oaths at Jubilee House.', from: news('588-three-new-justices-sworn-in-to-serve-on-ghana-s-supreme-court-bench'),
    body: ['On Thursday 10 September 2026, President John Mahama swore in three new Justices of the Supreme Court at Jubilee House in Accra. They are Justice Sophia Rosetta Odokuwaa Bernasko-Essah, Justice Edward Amoako Asante and Justice Anthony Forson Jr.', 'They took the Oath of Allegiance, the Judicial Oath and the Oath of Secrecy, and received their warrants of appointment.', 'The new Justices promised to hear every case fairly and impartially, and to decide according to the law.'], next: { label: 'Leadership', path: 'about/leadership/' } },
  { slug: 'supreme-court-150', title: 'The Supreme Court is 150 years old', when: '31 March 2026', text: 'The Court was set up on 31 March 1876, when Ghana was the Gold Coast.', from: judiciary('index.php/publications/news-publications/press-release-jsg/444-ghana-s-supreme-court-turns-150'), photo: 'court',
    body: ['The Supreme Court of the Gold Coast was set up on 31 March 1876, under the Supreme Court Ordinance of 1876. The Supreme Court of Ghana marked 150 years on 31 March 2026.', 'The Judiciary set the official launch of the anniversary for 16 April 2026 at the Cedi Conference Centre, University of Ghana, Legon. The theme was "The Supreme Court of Ghana @150: Honouring the Past, Celebrating the Present and Defining the Future".', 'Today the courts also use an e-Justice system, which allows electronic filing, digital transcription, digital service of documents, virtual hearings and real-time case tracking.'], next: { label: 'File a case', path: 'case/file/' } },
];

export interface Entry { label: string; path: string; text: string; more?: string }
export const courts: Entry[] = [
  { label: 'Which court hears what', path: 'courts/', text: 'The five courts, from the Supreme Court to the District Court.', more: 'jurisdiction supreme appeal high circuit district family juvenile commercial land tribunal' },
  { label: 'Find a court', path: 'offices/', text: 'Where the courts are, and how to reach a registry.', more: 'registry email law court complex accra region address' },
  { label: 'When the courts sit', path: 'courts/sittings/', text: 'Cause lists, afternoon courts, virtual courts and holidays.', more: 'cause list hearing virtual online vacation legal year term afternoon' },
];
export const cases: Entry[] = [
  { label: 'How a case works', path: 'case/', text: 'From the first paper to the judgment.', more: 'process steps registry suit number service hearing' },
  { label: 'File a case', path: 'case/file/', text: 'On paper at a registry, or on the e-Justice portal.', more: 'ejustice e-justice filing writ pay-in slip bank track status' },
  { label: 'Court fees', path: 'case/fees/', text: 'The schedule of 2014, and how to pay.', more: 'cost price pay bank c.i. 86 commercial supreme appeal' },
  { label: 'Settle without a trial', path: 'case/adr/', text: 'Court-connected mediation.', more: 'adr mediation arbitration settlement agreement alternative dispute resolution' },
  { label: 'Divorce, probate and family matters', path: 'case/family/', text: 'Which court, and which forms.', more: 'divorce matrimonial probate letters of administration will executor adoption custody protection order domestic violence' },
  { label: 'Judgments and practice directions', path: 'case/judgments/', text: 'Read past decisions, and the rules for how courts work.', more: 'ejudgment law report rules direction guidelines' },
];
export const help: Entry[] = [
  { label: 'Free legal help', path: 'help/legal-aid/', text: 'The Legal Aid Commission helps people who cannot pay a lawyer.', more: 'lawyer advice indigent poor free representation' },
  { label: 'Make a complaint', path: 'help/complaints/', text: 'Tell the Complaints Unit about court staff or a judge.', more: 'complain unit staff judge bribe corruption conduct lawyer' },
];
export const about: Entry[] = [
  { label: 'About the Judiciary', path: 'about/', text: 'What the Judiciary and the Judicial Service do.', more: 'mission vision values independence judicial service history 1876' },
  { label: 'Leadership', path: 'about/leadership/', text: 'The Acting Chief Justice, the Judicial Secretary and the Supreme Court bench.', more: `acting chief justice judicial secretary ${justices.join(' ')} ${actingChief}` },
];
export const site: Entry[] = [
  { label: 'Privacy', path: 'privacy/', text: 'What this website keeps about you.' }, { label: 'Cookies', path: 'cookies/', text: 'The small files this website uses.' },
  { label: 'Accessibility', path: 'accessibility/', text: 'How to use this website your way.' }, { label: 'Site map', path: 'site-map/', text: 'Every page on this website.' },
];
const other: Entry[] = [
  { label: 'Forms and documents', path: 'forms/', text: 'Court forms, rules and reports.', more: 'e-forms probate adoption protection order rti code of conduct' }, { label: 'Contact', path: 'contact/', text: 'Phone numbers for the Judicial Service, the Law Court Complex and the Complaints Unit.' },
  { label: 'News', path: 'news/', text: 'What is new in the Judiciary.' },
];
export const sections = {
  courts: { title: 'Courts', path: 'courts/', links: courts }, case: { title: 'Your case', path: 'case/', links: cases },
  help: { title: 'Help', path: 'help/legal-aid/', links: help }, about: { title: 'About', path: 'about/', links: about },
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
  key: 'judiciary', name: 'Judicial Service of Ghana', short: 'Judiciary', source: 'judicial.gov.gh', mark: arms, tone: 'white', search: true, cookie: 'gs-judiciary-cookies', problem: 'contact/',
  menu: [
    { label: 'Courts', path: 'courts/', links: inside(courts) }, { label: 'Your case', path: 'case/', links: inside(cases) }, { label: 'Help', path: 'help/legal-aid/', links: inside(help) }, { label: 'About', path: 'about/', links: inside(about) },
  ],
  quick: [{ label: 'Find a court', path: 'offices/' }, { label: 'News', path: 'news/' }, { label: 'Contact', path: 'contact/' }],
  columns: [
    { title: 'Most used', links: [{ label: 'Which court hears what', path: 'courts/' }, { label: 'File a case', path: 'case/file/' }, { label: 'Court fees', path: 'case/fees/' }, { label: 'Settle without a trial', path: 'case/adr/' }, { label: 'Forms and documents', path: 'forms/' }] },
    { title: 'Judiciary', links: [{ label: 'About the Judiciary', path: 'about/' }, { label: 'Leadership', path: 'about/leadership/' }, { label: 'Free legal help', path: 'help/legal-aid/' }, { label: 'Make a complaint', path: 'help/complaints/' }, { label: 'News', path: 'news/' }] },
  ],
  contact: { address: contact.address, phone: contact.phones[0] },
  social, legal: inside(site),
};
