// Facts for the Data Protection Commission example. They come from dpc.gov.gh, its documents and the Data Protection Act, 2012 (Act 843), read on 1 January 2027.
import mark from '../assets/data-protection/mark.png';
import markOnDark from '../assets/data-protection/mark-on-dark.png';
import type { Agency, Link } from './agency';
import { url } from './url';
export const at = (path = '') => url(`/examples/data-protection/${path}`);

export const source = 'https://dpc.gov.gh/';
export const portal = 'https://app.dpc.gov.gh/';
const file = (path: string) => `${source}documents/${path}`;
export const contact = { phone: '025 630 1533', email: 'info@dpc.gov.gh', address: 'Information Services Department, Third Floor, Adabraka, Accra', post: 'P.O. Box CT 7195, Cantonments, Accra', digital: 'GA-076-8230' };
export const lines = [
  { title: 'Questions and complaints', phone: contact.phone, email: contact.email },
  { title: 'Registration', phone: '025 630 1533', email: 'support@dpc.gov.gh' },
  { title: 'Compliance and data breaches', phone: '025 630 2031', email: 'incidents@dataprotection.org.gh' },
  { title: 'Fees you still owe', phone: '025 623 2233' },
  { title: 'Training', phone: '025 622 6922', email: 'training@dataprotection.org.gh' },
];
export const tel = (phone: string) => `tel:+233${phone.replace(/\D/g, '').slice(1)}`;
export const say = (day: string) => new Date(day).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

interface Entry { label: string; path: string; text: string }

export interface Right {
  slug: string; label: string; text: string;
  /** Finishes "You can tell any organisation to…" on the home page, with what the law makes it do. */
  tell?: string; limit?: string;
  lede: string;
  steps: { title: string; text: string }[];
  /** What to put in the letter. */
  letter?: string[];
  know: { title: string; list: string[] }[];
  section: string; words: string;
}
const write = 'Send a letter or an email. Keep a copy, and write down the date.';
const next = { title: 'If it does not work, tell us', text: 'You can complain to the Commission for free. We can order the organisation to follow the law.' };
export const rights: Right[] = [
  {
    slug: 'ask', label: 'Ask what an organisation holds about you', tell: 'Show you what it holds', limit: 'It has 40 days to answer', text: 'It must tell you within 40 days.', section: 'Sections 32 and 35', words: 'subject access request see copy record file information hold bank hospital employer school telco',
    lede: 'You can ask any bank, shop, school, hospital, employer or office what it knows about you.',
    steps: [{ title: 'Write to the organisation', text: write }, { title: 'Prove who you are', text: 'The organisation must check that the data is yours. Ask what proof it needs before you send a copy of your ID.' }, { title: 'Wait for the answer', text: 'It must answer quickly, and within 40 days of getting your request.' }, next],
    letter: ['Your name, and how the organisation knows you, such as an account or staff number', 'The data you want to see. You can ask for all of it, or only one part', 'The words "I am asking under section 35 of the Data Protection Act, 2012 (Act 843)"', 'How the organisation can reach you'],
    know: [
      { title: 'What it must tell you', list: ['What data it has about you', 'Why it uses the data', 'Who it shares the data with', 'Where it got the data, if it knows', 'How a decision was made, if a computer made it alone'] },
      { title: 'What may slow it down', list: ['It may ask you to pay a reasonable cost.', 'It can hide the names of other people in your records.', 'If you have asked before, it can wait a reasonable time before it answers again.', 'You cannot use this right to see exam marks or exam scripts.'] },
    ],
  },
  {
    slug: 'correct', label: 'Correct or delete your data', tell: 'Correct or delete what is wrong', limit: 'It must do it, or show you proof', text: 'It must do it, or show you why the data is right.', section: 'Sections 33 and 44', words: 'rectify amend change name wrong mistake erase remove old out of date destroy',
    lede: 'You can ask an organisation to fix your data if it is wrong, and to delete data it should not have.',
    steps: [{ title: 'Write to the organisation', text: `Say what is wrong and what it should be. ${write}` }, { title: 'Add proof, if you have it', text: 'A copy of the right record makes it easier to agree.' }, { title: 'Get an answer', text: 'The organisation must make the change, or show you good evidence that the data is right. It must tell you what it did.' }, next],
    know: [
      { title: 'When you can ask', list: ['The data is wrong, out of date or not complete.', 'It gives a false idea of you.', 'It is more than the organisation needs, or has nothing to do with its work.', 'The organisation got it in an unlawful way.', 'The organisation no longer has the right to keep it.'] },
      { title: 'After a change', list: ['The organisation must tell everyone it shared the data with.', 'If you cannot agree, you can ask it to put a note on your record. The note says that you asked for a change and it was not made.'] },
    ],
  },
  {
    slug: 'stop', label: 'Stop an organisation using your data', tell: 'Stop using your data', limit: 'It must answer within 21 days', text: 'It must answer within 21 days.', section: 'Sections 20 and 39', words: 'object prevent withdraw consent permission harm distress photo sharing',
    lede: 'You can take back your permission. You can also tell an organisation to stop when its use of your data harms or upsets you.',
    steps: [{ title: 'Write to the organisation', text: `Say what it must stop doing, and how it harms or upsets you. ${write}` }, { title: 'Get an answer in writing', text: 'Within 21 days, the organisation must say that it has stopped or will stop. If it will not, it must give its reasons.' }, next],
    know: [
      { title: 'Your permission', list: ['You can give permission, and you can take it back at any time.', 'Read before you sign. Once you share something, you cannot take it back from everyone who has seen it.'] },
      { title: 'When it can go on without your permission', list: ['It needs the data for a contract with you.', 'Another law lets it or makes it use the data.', 'It protects your own interests.', 'A public office needs the data to do its duty.', 'The organisation, or someone it gives the data to, has a good reason that the law accepts.'] },
    ],
  },
  {
    slug: 'marketing', label: 'Stop adverts sent to you', tell: 'Stop sending you adverts', limit: 'It needs your written permission', text: 'Nobody can send you adverts without your written permission.', section: 'Section 40', words: 'spam sms text calls promotion marketing direct messages email unsubscribe',
    lede: 'An organisation needs your permission in writing before it uses your data to advert to you. You can take the permission back.',
    steps: [{ title: 'Tell the organisation to stop', text: `Say that it must not use your data for marketing. ${write}` }, { title: 'Keep the messages', text: 'If they still come, save the texts or emails. Write down the dates of any calls.' }, next],
    know: [{ title: 'What counts', list: ['Any advert sent to you as a person, by text, call, email, post or in an app', 'Using your data for marketing, and also giving it to someone else for marketing'] }],
  },
  {
    slug: 'automatic-decisions', label: 'Ask for a person to decide', tell: 'Let a person decide, not only a computer', limit: 'It must answer within 21 days', text: 'For when a computer makes a big decision about you alone.', section: 'Section 41', words: 'automated ai algorithm computer loan refused credit score decision',
    lede: 'A computer alone should not make a decision that greatly affects you, if you say no to it.',
    steps: [{ title: 'Write to the organisation', text: `You can do this at any time, before or after a decision. ${write}` }, { title: 'If a decision was already made', text: 'The organisation must tell you that a computer made it. You then have 21 days to ask for it to be looked at again.' }, { title: 'Get an answer', text: 'The organisation has 21 days to tell you in writing what it will do.' }, next],
    know: [{ title: 'When this does not apply', list: ['The decision is about making a contract with you, or is part of one you already have.', 'Another law allows or asks for the decision.'] }],
  },
  {
    slug: 'children', label: "Children's data", text: 'Ask a parent or guardian first.', section: 'Section 37', words: 'child kids school pupil photo parent guardian consent teacher creche church',
    lede: "The law gives extra protection to data about a child who is in a parent's care.",
    steps: [{ title: 'Ask who wants the data, and why', text: 'A school, club, app or church must say what it needs and what it is for.' }, { title: 'Decide', text: 'A parent or guardian should agree before anyone uses the data. You can say no.' }, { title: 'Check what is held', text: 'You can ask to see it, correct it or have it deleted.' }, next],
    know: [
      { title: 'If you work with children', list: ['Get permission from a parent or guardian before you use data about a child.', 'Use it only when it is needed.', 'Keep it safe, and share it with care.', 'A school must not give out data about a pupil, unless a law says so.'] },
    ],
  },
];
export const right = (slug: string) => rights.find((r) => r.slug === slug)!;

export const organisations: Entry[] = [
  { label: 'What you must do', path: 'organisations/', text: 'The main duties, from your first day.' },
  { label: 'Register or renew', path: 'organisations/register/', text: 'Before you use personal data, and every two years.' },
  { label: 'Fees', path: 'organisations/fees/', text: 'What registration and other services cost.' },
  { label: 'Report a data breach', path: 'organisations/breach/', text: 'When data is lost, stolen or seen by the wrong person.' },
  { label: 'The eight principles', path: 'organisations/principles/', text: 'How to collect, use, keep and share data.' },
  { label: 'Supervisors and training', path: 'organisations/supervisors/', text: 'Choose and train a data protection officer.' },
  { label: 'Check the risks first', path: 'organisations/impact-assessment/', text: 'For new systems and new uses of data.' },
];
export const law: Entry[] = [
  { label: 'The law in plain words', path: 'law/', text: 'What the Data Protection Act, 2012 (Act 843) says.' },
  { label: 'Penalties', path: 'law/penalties/', text: 'Fines and prison terms.' },
  { label: 'Documents and forms', path: 'law/documents/', text: 'The Act, guides, forms and the draft bill.' },
];
export const about: Entry[] = [
  { label: 'What we do', path: 'about/', text: 'Our work and our values.' },
  { label: 'Leadership', path: 'about/leadership/', text: 'The Executive Director, the Board and our departments.' },
  { label: 'Right to information', path: 'about/right-to-information/', text: 'Ask for information that the Commission holds.' },
];
export const site: Entry[] = [
  { label: 'Privacy', path: 'privacy/', text: 'What this website collects, and why.' },
  { label: 'Cookies', path: 'cookies/', text: 'The cookies we use, and how to change your choice.' },
  { label: 'Accessibility', path: 'accessibility/', text: 'How easy this website is to use, and how to tell us about a problem.' },
  { label: 'Site map', path: 'site-map/', text: 'Every page on this website.' },
];

export const fees: { title: string; rows: [string, string][] }[] = [
  { title: 'Registration', rows: [['Small: turnover of GH₵ 90,000 a year or less', '156.00'], ['Medium: turnover above GH₵ 90,000 and below GH₵ 5 million a year', '1,170.00'], ['Large: turnover of GH₵ 5 million a year or more, or at least 250 staff or members', '2,340.00'], ['Part of a group that has a large company in it', '2,340.00'], ['Banks, insurers, credit bureaus, petroleum, mining and main telecom companies', '2,340.00'], ['Specialised industries', '5,000.00'], ['New copy of a certificate', '38.00']] },
  { title: 'Checks and support', rows: [['Check on another organisation', '325.00'], ['Help to follow the law, each day', '900.00'], ['Impact assessment, each day', '1,170.00'], ['Data protection audit, each day', '1,500.00']] },
  { title: 'Training and accreditation', rows: [['Data protection supervisor: training and certificate', '4,498.00'], ['Data protection supervisor: accreditation and certificate', '1,000.00'], ['Data protection officer: training certificate', '5,847.00'], ['Accreditation of a training institution', '13,000.00']] },
];

export interface Doc { title: string; href: string; size: string; pages?: number; type?: string; kind: 'The law' | 'Guides' | 'Forms' }
export const docs = {
  act: { kind: 'The law', title: 'Data Protection Act, 2012 (Act 843)', href: file('9/Data-Protection-Act-2012-Act-843.pdf'), size: '372 KB', pages: 43 },
  fees: { kind: 'The law', title: 'Fees and charges', href: file('15/DPC-NEW-FEES.pdf'), size: '281 KB', pages: 2 },
  compliance: { kind: 'Guides', title: 'How to show that you follow the Act', href: file('1/GUIDELINES-TO-DEMONSTRATE-DATA-PROTECTION-COMPLIANCE-1.pdf'), size: '385 KB', pages: 8 },
  manual: { kind: 'Guides', title: 'How to use the registration website', href: file('5/1b-Data-Controller-Mauals.pdf'), size: '6.7 MB', pages: 47 },
  impact: { kind: 'Guides', title: 'Data protection impact assessment', href: file('8/DPC-DPIA.pdf'), size: '278 KB', pages: 6 },
  supervisor: { kind: 'Guides', title: 'Training for data protection supervisors', href: file('11/CDPS-Guidelines-2.pdf'), size: '516 KB', pages: 4 },
  awareness: { kind: 'Guides', title: 'Awareness training for your staff', href: file('10/DPC-BESPOKE-AWARENESS-TRAINING-OUTLINE.pdf'), size: '513 KB', pages: 2 },
  words: { kind: 'Guides', title: 'Definitions and glossary', href: file('14/DEFINITIONS-AND-GLOSSARY-Updated.pdf'), size: '147 KB', pages: 3 },
  complaint: { kind: 'Forms', title: 'Complaint form', href: file('3/DPC-COMPLIANT-FORMS.pdf'), size: '66 KB', pages: 2 },
  breach: { kind: 'Forms', title: 'Data breach report form', href: file('4/INCIDENT-BREACH-REPORT-FORM-DPC-SAMPLE.pdf'), size: '129 KB', pages: 4 },
  rti: { kind: 'Forms', title: 'Right to information manual and request form', href: file('6/DPC_RIGHT_TO_INFORMATION_MANUAL_PAGE-UPDATED.docx'), size: '267 KB', type: 'Word' },
} satisfies Record<string, Doc>;

export interface Story { slug: string; title: string; date: string; text: string; body: string[]; photo?: 'campaign' | 'privacy-week' | 'vehicles'; from: string }
export const stories: Story[] = [
  { slug: 'new-vehicles', title: 'Two new vehicles for work in the regions', date: '2026-08-27', text: 'They will help the Commission to inspect and train organisations outside Accra.', photo: 'vehicles', from: `${source}news-notices/dpc-acquires-new-vehicles-regional-enforcement-operations/`, body: ['The Commission has two new vehicles for its work across the country. Mohammed Adams Sukparu, the Deputy Minister and a member of our Board, put them into service on 20 February 2026.', 'Some organisations find it hard to reach our office in Accra. The vehicles will help staff to go to them.', 'Staff will use them for inspections, enforcement, training and public education in all 16 regions.'] },
  { slug: 'training-providers', title: 'Rules for training institutions', date: '2026-08-19', text: 'What an institution needs before it can train data protection supervisors.', from: `${source}news-notices/training-provider-accreditation-terms-and-conditions/`, body: ['The Commission has published the terms for institutions that want to train Certified Data Protection Supervisors. The call for new institutions closed at the end of August 2026.', 'An institution must be registered with us and have a valid certificate. It needs at least five years of work in a related field, such as IT, law, audit or risk.', 'It must also have a trained supervisor, and at least two people who have passed our course for trainers. We visit the place before we decide.'] },
  { slug: 'data-protection-week-2026', title: 'Data Protection Week 2026 begins', date: '2026-01-26', text: 'The theme is "Your Data, Your Identity".', photo: 'privacy-week', from: `${source}news-notices/your-data-your-identity-data-protection-week-2026/`, body: ['The Commission and the Ghana Association of Privacy Professionals opened Data Protection Week on 26 January 2026. The theme is "Your Data, Your Identity: Building Trust in Ghana\'s Digital Future".', 'It starts a month of activities about personal data and why it matters.', 'Dr. Arnold Kavaarpuo, the Executive Director, asked people to take an interest in how their data is used.'] },
  { slug: 'privacy-is-personal', title: 'The Privacy is Personal campaign begins', date: '2025-09-17', text: 'It tells people their rights, and organisations their duties.', photo: 'campaign', from: `${source}news-notices/dpc-launches-public-awareness-campaign/`, body: ['The Commission started a campaign called "Privacy is Personal" on 15 September 2025. It tells people their rights, and tells organisations what the law asks of them.', 'The message will go out in local languages, with public education in all 16 regions.', 'About 552 people have also trained with the Commission to become data protection officers, under the One Million Coders programme. Of these, 354 passed the first time.'] },
];

export const agency: Agency = {
  key: 'data-protection', name: 'Data Protection Commission', short: 'Data Protection Commission', parent: 'Republic of Ghana', source: 'dpc.gov.gh', mark, markOnDark, tone: 'white', search: true, cookie: 'gs-data-protection-cookies', problem: 'contact/',
  menu: [
    { label: 'Your rights', path: 'your-rights/', links: [{ label: 'All your rights', path: 'your-rights/' }, ...rights.map((r) => ({ label: r.label, path: `your-rights/${r.slug}/` }))] },
    { label: 'Complain', path: 'complain/' },
    { label: 'Organisations', path: 'organisations/', links: [...organisations, { label: 'Check an organisation', path: 'check/' }] },
    { label: 'The law', path: 'law/', links: law },
    { label: 'About', path: 'about/', links: about },
  ],
  quick: [{ label: 'News', path: 'news/' }, { label: 'Contact', path: 'contact/' }],
  columns: [
    { title: 'Your data', links: [{ label: 'Your rights', path: 'your-rights/' }, { label: 'See your data', path: 'your-rights/ask/' }, { label: 'Correct your data', path: 'your-rights/correct/' }, { label: 'Stop adverts', path: 'your-rights/marketing/' }, { label: 'Complain', path: 'complain/' }] },
    { title: 'Organisations', links: [{ label: 'Register or renew', path: 'organisations/register/' }, { label: 'Fees', path: 'organisations/fees/' }, { label: 'Report a breach', path: 'organisations/breach/' }, { label: 'Training', path: 'organisations/supervisors/' }, { label: 'Check the register', path: 'check/' }] },
    { title: 'Commission', links: [about[0]!, about[1]!, { label: 'The law', path: 'law/' }, about[2]!, { label: 'News', path: 'news/' }] },
  ],
  contact: { address: contact.address, digitalAddress: contact.digital, phone: contact.phone, email: contact.email },
  social: [{ label: 'Facebook', href: 'https://www.facebook.com/DPCGhana' }, { label: 'X', href: 'https://x.com/DPC_Ghana' }, { label: 'Instagram', href: 'https://www.instagram.com/dpc_gh/' }, { label: 'LinkedIn', href: 'https://www.linkedin.com/company/data-protection-commission/' }, { label: 'YouTube', href: 'https://www.youtube.com/@dataprotectioncommissiongh5064' }],
  legal: site as Link[],
};

const more: Record<string, string> = {
  'organisations/': 'duties controller processor business small ngo church school', 'organisations/register/': 'registration certificate privacy seal renewal expired lapsed portal licence', 'organisations/fees/': 'cost price pay small medium large turnover', 'organisations/breach/': '72 hours hacked lost laptop leak incident', 'organisations/principles/': 'consent collect keep share security accountability retention', 'organisations/supervisors/': 'dpo cdps officer course exam awareness', 'organisations/impact-assessment/': 'dpia risk new system ai facial recognition',
  'law/': 'act 843 exemptions definitions meaning personal data controller', 'law/penalties/': 'fine prison offence penalty units sell data', 'law/documents/': 'pdf form download bill consultation', 'about/': 'mission vision values mandate', 'about/leadership/': 'kavaarpuo akuetteh sukparu director board chair department', 'about/right-to-information/': 'rti act 989 request',
};
export const index: (Entry & { kind: string; more?: string })[] = [
  { label: 'Your rights over your data', path: 'your-rights/', text: 'What you can ask any organisation to do.', kind: 'Your rights', more: 'privacy personal information' },
  ...rights.map((r) => ({ label: r.label, path: `your-rights/${r.slug}/`, text: r.text, kind: 'Your rights', more: r.words })),
  { label: 'Complain', path: 'complain/', text: 'What to do when an organisation misuses your data. It is free.', kind: 'Your rights', more: 'complaint report anonymous compensation loan app threat leak help' },
  { label: 'Check an organisation', path: 'check/', text: 'See if it is registered with us.', kind: 'Your rights', more: 'register certificate privacy seal search due diligence verify' },
  ...organisations.map((o) => ({ ...o, kind: 'Organisations', more: more[o.path] })),
  ...law.map((o) => ({ ...o, kind: 'The law', more: more[o.path] })),
  ...about.map((o) => ({ ...o, kind: 'About', more: more[o.path] })),
  { label: 'News', path: 'news/', text: 'What the Commission has been doing.', kind: 'News' },
  ...stories.map((s) => ({ label: s.title, path: `news/${s.slug}/`, text: s.text, kind: 'News' })),
  { label: 'Contact', path: 'contact/', text: 'Phone numbers, email and address.', kind: 'Contact', more: 'telephone office visit location' },
  ...site.map((s) => ({ ...s, kind: 'About this website' })),
];
