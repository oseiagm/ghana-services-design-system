// The content of the GIFEC example. Facts come from gifec.gov.gh, moc.gov.gh (its ministry) and the Electronic Communications Act, 2008 (Act 775), read on 1 January 2027, and are put in plainer words.
// Where GIFEC has not confirmed something, leave it out or say who to ask. Never fill a gap with a guess.
import { into, type Agency } from './agency';
import list from './gifec-centres.json';
import mark from '../assets/gifec/mark.png';
import markOnDark from '../assets/gifec/mark-on-dark.png';

// The head office address is from GIFEC's earlier contact page. The website of today says only "Accra, Ghana".
export const contact = {
  phone: '+233 30 397 5574', email: 'info@gifec.gov.gh',
  address: '4th Floor, Ministry of Communications Office Complex, Abdul Diouf Road, Ridge, Accra', post: 'P.O. Box CT 5625, Accra', digital: 'GA-079-0539',
};
export const coders = { site: 'https://onemillioncoders.gov.gh/', email: 'support@onemillioncoders.gov.gh', phone: '030 398 3914' };
export const nca = 'https://complaints.nca.org.gh/';
export const moc = (path: string) => `https://moc.gov.gh/${path}`;
const social = [
  { label: 'Facebook', href: 'https://www.facebook.com/share/1Aphq7xfJX/' }, { label: 'X', href: 'https://x.com/gifecghana' },
  { label: 'Instagram', href: 'https://www.instagram.com/gifec_ghana' }, { label: 'LinkedIn', href: 'https://www.linkedin.com/company/ghana-investment-fund-for-electronic-communications/' },
];
export const say = (date: string) => new Date(date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

/** The 170 centres in the ministry's bidding document of 16 June 2026, annex 1. It gives names and regions only. */
export const regions = Object.entries(list).map(([name, centres]) => ({ name, centres, id: name.toLowerCase().replaceAll(' ', '-') }));
export const total = regions.reduce((n, r) => n + r.centres.length, 0);

/** Places that GIFEC or the Minister went to in 2026, from news on gifec.gov.gh and moc.gov.gh. A visit does not say that a site works. */
export interface Place { name: string; area?: string; region: string; date: string; what: string }
export const places: Place[] = [
  ...['Kpabuso', 'Sheri'].map((name) => ({ name, region: 'Savannah', date: '2026-11-28', what: 'Site inspected' })),
  { name: 'Adaklu-Blidokope', area: 'Adaklu', region: 'Volta', date: '2026-10-16', what: 'Older site' },
  { name: 'Akoefe Gadza', area: 'Ho Central', region: 'Volta', date: '2026-10-15', what: 'New site' },
  { name: 'Akoete', area: 'Agortime Ziope', region: 'Volta', date: '2026-10-15', what: 'Older site' },
  ...['Abenua', 'Dawia', 'Nyameama No. 1', 'Nyameama No. 2'].map((name) => ({ name, area: 'Sekyere Afram Plains', region: 'Ashanti', date: '2026-10-13', what: 'Site inspected' })),
  ...['Dumpong', 'Nsakye', 'Obosono'].map((name) => ({ name, region: 'Eastern', date: '2026-09-05', what: 'Site inspected' })),
  ...['Aidoosuazo', 'Aluku', 'Atuabo', 'Dump'].map((name) => ({ name, area: 'Ellembelle', region: 'Western', date: '2026-02-09', what: 'Network checked' })),
];

export interface Entry { label: string; path: string; text: string }
export const network: Entry[] = [
  { label: 'No network?', path: 'network/', text: 'What to do if your community has no phone signal.' },
  { label: 'How sites get built', path: 'network/rural-telephony/', text: 'The Rural Telephony Project, and what has been built so far.' },
  { label: 'Places visited', path: 'network/places/', text: 'Communities where sites and signal were checked in 2026.' },
];
export const centres: Entry[] = [
  { label: 'Find a centre', path: 'centres/', text: `${total} community ICT centres, in all 16 regions.` },
  { label: 'What a centre offers', path: 'centres/services/', text: 'Computers, internet, training and government services.' },
];
export const learn: Entry[] = [
  { label: 'Who can learn', path: 'learn/', text: 'Free training for girls, small businesses, blind people and everyone else.' },
  { label: 'One Million Coders', path: 'learn/one-million-coders/', text: 'Free digital and coding courses for Ghanaians.' },
  { label: 'Girls in ICT', path: 'learn/girls-in-ict/', text: 'Training for schoolgirls and teachers, in different regions each year.' },
  { label: 'African Girls Can Code', path: 'learn/african-girls-can-code/', text: 'Coding for girls aged 14 and above.' },
  { label: 'Blind and partially sighted people', path: 'learn/blind-and-partially-sighted/', text: 'Computer basics with a screen reader.' },
  { label: 'Small businesses and trades', path: 'learn/small-businesses/', text: 'Digital skills for people who run a shop, salon or workshop.' },
];
export const support: Entry[] = [
  { label: 'Ask for help', path: 'help/', text: 'How a community, school or group can ask GIFEC for support.' },
  { label: 'Schools', path: 'schools/', text: 'Computer labs, training for teachers and coding for children.' },
];
export const about: Entry[] = [
  { label: 'What GIFEC does', path: 'about/', text: 'Our work, our aims and who we report to.' },
  { label: 'The fund', path: 'about/fund/', text: 'Who pays in, and how the money is spent.' },
  { label: 'Projects', path: 'about/projects/', text: 'What is running now, what is planned and what is finished.' },
  { label: 'History', path: 'about/history/', text: 'From a telephone fund in 2004 to GIFEC today.' },
  { label: 'Leadership', path: 'about/leadership/', text: 'The Administrator, the Deputy Administrator and the directors.' },
  { label: 'Board', path: 'about/board/', text: 'The ten trustees who manage the fund.' },
  { label: 'The law', path: 'about/law/', text: 'What Act 775 says, and the plan to change it.' },
  { label: 'Reports', path: 'about/reports/', text: 'What is published, and how to ask for the rest.' },
  { label: 'Right to information', path: 'about/right-to-information/', text: 'How to ask for information that GIFEC holds.' },
];
const help: Entry[] = [
  { label: 'Tenders', path: 'tenders/', text: 'Work that GIFEC and its ministry pay companies to do.' },
  { label: 'Contact', path: 'contact/', text: 'Call, email or visit.' },
  { label: 'Make a complaint', path: 'complaint/', text: 'It is free, and you do not have to give your name.' },
];
export const site: Entry[] = [
  { label: 'Privacy', path: 'privacy/', text: 'What this website collects, and why.' }, { label: 'Cookies', path: 'cookies/', text: 'Choose which cookies you allow.' },
  { label: 'Accessibility', path: 'accessibility/', text: 'How easy this website is to use, and how to report a problem.' }, { label: 'Site map', path: 'site-map/', text: 'Every page on this website.' },
];
export const sections = { network: ['Phone signal', network], centres: ['ICT centres', centres], learn: ['Learn', learn], support: ['Ask for help', support], about: ['About GIFEC', about], contact: ['Contact', help] } as const;

export interface Person { name: string; role: string; about?: string[] }
/** Names are spelled as in each person's own biography, or in GIFEC's news if there is none. */
export const people: Person[] = [
  { name: 'Dr. Sofo Tanko Rashid-Computer', role: 'Administrator', about: ['Leads GIFEC as its chief executive. Came to GIFEC in February 2025.', 'Before that, was Northern Regional Director of the Youth Employment Agency and a regional manager at the National Health Insurance Authority. Has also taught at Tamale College of Education, Tamale Technical University and Bimbilla Senior High School.', 'Holds master\'s degrees in criminal justice and in public administration.'] },
  { name: 'Mrs. Nana Akyaa Amoah-Amissah', role: 'Deputy Administrator', about: ['Helps to lead national work such as One Million Coders. Came to GIFEC in December 2025.', 'Spent 15 years at Google, WhatsApp and Meta. In 2020, became the first Black woman to be a director at WhatsApp. Chairs the Ghana committee of UNESCO\'s Information for All Programme.', 'Studied economics at Tufts University and business at the University of Oxford.'] },
  { name: 'Mr. Yahaya Zakaria Osman', role: 'Director, Operations', about: ['Leads the building and running of phone sites and digital projects.', 'A network engineer with more than 20 years of experience, at Ghana Telecom, MTN Ghana and GIFEC.'] },
  { name: 'Ms. Rebecca Torshie Asare', role: 'Director, Administration and Human Resources', about: ['Leads staff matters and administration, with more than 22 years of experience.', 'Was part of the team that set up the Fund\'s first office.'] },
  { name: 'Mrs. Francisca Mawufemor Adjei', role: 'Director, Corporate Affairs' },
  { name: 'Mr. Mohammed Kamal-Deen', role: 'Director, Finance' },
  { name: 'Dr. Abdulai Bonchel Duut', role: 'Deputy Director, and Head of Sustainability, Diversity and Accessibility', about: ['Leads work on access for women, disabled people and others who are often left out.', 'Before GIFEC, was Acting Executive Secretary of the National Council on Persons with Disability. Holds a PhD in migration studies from the University of Ghana.'] },
  { name: 'Mr. David Adagblenya', role: 'Deputy Director, Human Resources', about: ['A lawyer, called to the Bar in 2016. Before GIFEC, was Director of Human Resources at the Youth Employment Agency.'] },
];
/** As announced by GIFEC on 1 August 2025. */
export const board: [string, string][] = [
  ['Hon. Samuel Nartey George, MP', 'Chairperson. Minister for Communication, Digital Technology and Innovations'], ['Dr. Sofo Tanko Rashid-Computer', 'Administrator, GIFEC'],
  ['Ms. Etta Mosore', 'National Communications Authority'], ['Hon. Sulemana Adama, MP', 'Parliamentary Select Committee on Communications'],
  ['Mr. Alfred Nii-Nortey Nortey', 'Ministry of Communication, Digital Technology and Innovations'], ['Ms. Ethel Coffie', 'Technology entrepreneur'],
  ['Ing. Mrs. Louisa Ama Sosu', 'MTN Ghana'], ['Mr. Emmanuel Kwabena Owusu', 'AT Ghana'], ['Hon. Ernest Henry Norgbey, MP', ''], ['Ms. Augusta Andrews', ''],
];

export interface Story { slug: string; title: string; date: string; kind: 'Network' | 'Learning' | 'Schools' | 'GIFEC'; text: string; body: string[]; list?: string[]; picture?: string; caption?: string; next: { label: string; path: string } }
export const stories: Story[] = [
  { slug: 'girls-in-ict-savannah', title: 'Savannah Region celebrates its Girls in ICT', date: '2026-11-30', kind: 'Learning', text: 'The best 100 girls earned laptops and certificates at a ceremony in Damongo.',
    body: ['The 2026 Girls in ICT programme in the Savannah Region ended with a ceremony in Damongo on 30 November 2026.', 'The Minister for Communication, Digital Technology and Innovations, Hon. Samuel Nartey George, was there with the Savannah Regional Minister, members of the GIFEC Board and members of Parliament.'],
    list: ['The first 100 girls were recognised with laptops and certificates.', 'The top three were to receive more prizes, including money and a computer lab for their schools.', 'Girl Child Coordinators were recognised with money and plaques.'], next: { label: 'How Girls in ICT works', path: 'learn/girls-in-ict/' } },
  { slug: 'savannah-sites', title: 'Administrator checks phone sites at Sheri and Kpabuso', date: '2026-11-28', kind: 'Network', text: 'Two sites in the Savannah Region were inspected.',
    body: ['The Administrator of GIFEC, Dr. Sofo Tanko Rashid-Computer, inspected two Rural Telephony Project sites on 28 November 2026. They are at Sheri and Kpabuso, in the Savannah Region.', 'He checked how the work was going, and spoke to people about what a signal would change for them.'], next: { label: 'See all places visited', path: 'network/places/' } },
  { slug: 'bimbilla-school', title: 'Bimbilla Senior High School gets working computers and Wi-Fi', date: '2026-11-27', kind: 'Schools', text: 'GIFEC repaired the school\'s computers and put in Wi-Fi.',
    body: ['Leaders and students of Bimbilla Senior High School visited GIFEC on 26 November 2026. They thanked GIFEC for repairing the computers in the school\'s ICT centre and for putting in Wi-Fi.', 'The school also spoke of what it still lacks: dormitories, a working bus and furniture. It has more than 2,500 students and fewer than 600 desks.'], next: { label: 'Support for schools', path: 'schools/' } },
  { slug: 'visual-impairment-training', title: '300 blind and partially sighted people learn computer skills', date: '2026-11-13', kind: 'Learning', text: 'Training with screen readers ran in four regions.',
    body: ['GIFEC and the International Telecommunication Union (ITU) trained 300 people with visual impairments from 2 to 13 November 2026, with support from ST Foundation.', 'The training was in the Central, Eastern, Bono and Upper West regions. It ended with a ceremony at the Akropong School for the Blind.', 'People learned to use a computer with a screen reader, to use accessible phone apps and to find their way around the internet.'], next: { label: 'Training for blind people', path: 'learn/blind-and-partially-sighted/' } },
  { slug: 'girls-in-ict-oti', title: 'Oti Region gets ready for Girls in ICT', date: '2026-10-29', kind: 'Learning', text: 'Regional leaders and GIFEC met to plan the training.',
    body: ['GIFEC met leaders of the Oti Region on 29 October 2026 to plan the Girls in ICT training there.', 'The Director of Operations, Mr. Yahaya Zakaria Osman, led the GIFEC team. They spoke about how the training would run and who would do what.', 'The closing ceremony was planned for 7 December 2026 in Dambai.'], next: { label: 'How Girls in ICT works', path: 'learn/girls-in-ict/' } },
  { slug: 'volta-tour', title: 'Minister visits learners and phone sites in Volta', date: '2026-10-16', kind: 'Learning', text: 'He asked learners in Ho to finish all three levels of One Million Coders.', picture: 'ho', caption: 'The Ho Community Information Centre, 15 October 2026',
    body: ['The Minister and the Administrator of GIFEC toured the Volta Region on 15 and 16 October 2026.', 'At the Ho Community Information Centre, the Minister asked learners to finish all three levels of One Million Coders: beginner, intermediate and advanced. He said employers increasingly look for advanced skills.', 'The team also went to the Silverstone Youth ICT Lab at Agortime Ziope, a new phone site at Akoefe Gadza and an older one at Akoete.', 'At the University of Health and Allied Sciences, the Minister handed over 200 laptops for the programme.'], next: { label: 'Join One Million Coders', path: 'learn/one-million-coders/' } },
  { slug: 'sekyere-afram-plains', title: 'Three more communities to get a signal in Sekyere Afram Plains', date: '2026-10-14', kind: 'Network', text: 'The Minister also announced a check of every rural phone site.', picture: 'field', caption: 'The visit to Sekyere Afram Plains, 13 October 2026',
    body: ['The Minister has told GIFEC to speed up work to bring a signal to three more communities in the Sekyere Afram Plains District of the Ashanti Region.', 'He spoke after he inspected four sites on 13 October 2026: Nyameama No. 1, Nyameama No. 2, Dawia and Abenua.', 'He also announced a check of all Rural Telephony Project sites. It will show which sites are finished, and if sites that were reported as working really give a signal.', 'The government is also working with MTN Ghana on 800 new sites. Members of Parliament sent in the communities with the worst network problems.'], next: { label: 'What to do if you have no network', path: 'network/' } },
  { slug: 'nkwantakese-centre', title: '30 laptops promised to the Nkwantakese centre', date: '2026-10-13', kind: 'Learning', text: 'The chief asked for more people to hear about the centre and use it.', picture: 'nkwantakese', caption: 'The Chief of Nkwantakese welcomes the Minister',
    body: ['The Minister promised 30 laptops to the Nkwantakese Community Information Centre, in the Afigya Kwabre North District of the Ashanti Region.', 'He made the promise when he visited the chief, Nana Boakye Yaw Ababio II. The chief asked for more people in the area to be told about the centre, so that it is fully used.', 'The government also wants to bring high-speed internet to the town.'], next: { label: 'Find a centre', path: 'centres/' } },
  { slug: '500-girls-to-code', title: 'GIFEC plans to teach 500 girls to code in 2027', date: '2026-10-02', kind: 'Learning', text: 'A first group of 150 girls finished in three regions.',
    body: ['GIFEC plans to train 500 girls in 2027 under the African Girls Can Code Initiative. The Administrator said so in Kumasi on 2 October 2026.', 'A first group of 150 girls finished in 2026, in the Ashanti, Bono East and Northern regions. The International Telecommunication Union (ITU) and Qualcomm trained 22 GIFEC teachers for it in June.', 'The Administrator asked the girls to use social media to learn and to show their work.'], next: { label: 'African Girls Can Code', path: 'learn/african-girls-can-code/' } },
  { slug: 'eastern-region-check', title: 'Phone sites and ICT centres checked in Eastern Region', date: '2026-09-05', kind: 'Network', text: 'The team looked for what holds back better coverage.',
    body: ['GIFEC joined the Minister, the Eastern Regional Minister and the National Communications Authority to check digital projects in the Eastern Region.', 'They went to phone sites at Dumpong, Obosono and Nsakye, the Koforidua Regional Innovation Centre, and the community ICT centres at Odumase and Somanya.', 'They found problems that several organisations need to solve together before rural coverage can improve.', 'By then, about 140,000 people across Ghana had signed up for One Million Coders.'], next: { label: 'See all places visited', path: 'network/places/' } },
  { slug: 'draft-bill', title: 'Phone companies discuss a new law for the fund', date: '2026-06-28', kind: 'GIFEC', text: 'The plan would turn GIFEC into the Digital Economy and Innovation Development Fund.',
    body: ['GIFEC and its ministry met mobile networks, internet providers and tower companies about a draft bill. It would turn GIFEC into the Digital Economy and Innovation Development Fund.', 'The companies suggested changes. The draft then goes to Cabinet, and after that to Parliament.', 'It is not law. GIFEC keeps its name and its duties until Parliament passes a bill.'], next: { label: 'The law today', path: 'about/law/' } },
  { slug: '12000-courses', title: 'More than 12,000 courses finished in under three weeks', date: '2026-05-29', kind: 'Learning', text: 'The second phase of One Million Coders began on 11 May.',
    body: ['Learners finished 12,623 courses in the first weeks of the second phase of One Million Coders. It began on 11 May 2026.', 'They include students, teachers, market women, parents, public servants and people with disabilities. Some learn at a centre, some in a live online class and some alone at their own speed.'], next: { label: 'Join One Million Coders', path: 'learn/one-million-coders/' } },
  { slug: 'mobile-gender-gap', title: 'Helping more women to get online', date: '2026-03-25', kind: 'GIFEC', text: 'GIFEC and GSMA, the mobile industry body, trained people who can change this.',
    body: ['GIFEC and GSMA, which speaks for mobile networks around the world, held a training day in Accra on 24 March 2026. It was about why fewer women than men use the mobile internet.', 'The people there wrote a plan of action for Ghana.'], list: ['Phones and data cost too much.', 'Women worry about safety online.', 'Many have had no chance to learn digital skills.', 'Too little online is useful to them.'], next: { label: 'Training for small businesses', path: 'learn/small-businesses/' } },
  { slug: 'ellembelle', title: 'Team looks for gaps in the signal in Ellembelle', date: '2026-02-09', kind: 'Network', text: 'What they found will help to plan new sites.',
    body: ['A GIFEC team went to Aluku, Dump, Aidoosuazo and Atuabo, in the Ellembelle area of the Western Region. They tested the signal and looked at what each place needs.', 'The District Chief Executive went with them. GIFEC will use what they found to plan new sites.'], next: { label: 'What to do if you have no network', path: 'network/' } },
  { slug: '224-sites', title: '224 rural phone sites finished in a year', date: '2026-01-22', kind: 'Network', text: 'They serve more than 500 communities, the Minister said.',
    body: ['GIFEC finished 224 rural phone sites in the past 12 months. They bring calls and data to more than 500 new communities.', 'The Minister gave the figures when the Vice President, Her Excellency Jane Naana Opoku-Agyemang, visited the ministry on 22 January 2026.'], next: { label: 'How sites get built', path: 'network/rural-telephony/' } },
  { slug: 'oti-women-in-business', title: 'Women in Oti learn to run their businesses online', date: '2025-12-04', kind: 'Learning', text: 'Hairdressers, seamstresses and caterers trained for two weeks.',
    body: ['GIFEC and the International Telecommunication Union (ITU) trained women who run small businesses in Jasikan, Nkwanta South and Kete Krachi. There were 40 women in each district, and two men in Kete Krachi.', 'They learned to use computers and phones for work, to stay safe online, to sell on social media and to use digital money. Everyone got a certificate.'], next: { label: 'Training for small businesses', path: 'learn/small-businesses/' } },
  { slug: 'new-board', title: 'GIFEC has a new Board', date: '2025-08-01', kind: 'GIFEC', text: 'Ten trustees were sworn in, with the Minister in the chair.',
    body: ['The ten members of GIFEC\'s Board of Trustees have been sworn in. Justice Ayitey Armah Tetteh of the High Court led the ceremony. The Minister, Hon. Samuel Nartey George, is in the chair.', 'The Board will look at rural coverage, digital skills and new ways to include everyone.'], next: { label: 'Meet the Board', path: 'about/board/' } },
];

const inside = (items: readonly Entry[]) => items.map(({ label, path }) => ({ label, path }));
export const agency: Agency = {
  key: 'gifec', name: 'Ghana Investment Fund for Electronic Communications', short: 'GIFEC', source: 'gifec.gov.gh', mark, markOnDark, tone: 'white', search: true, cookie: 'gs-gifec-cookies', problem: 'contact/',
  menu: [
    { label: 'Phone signal', path: 'network/', links: inside(network) },
    { label: 'ICT centres', path: 'centres/', links: inside(centres) },
    { label: 'Learn', path: 'learn/', links: inside(learn) },
    { label: 'Schools', path: 'schools/' },
    { label: 'Ask for help', path: 'help/' },
    { label: 'About', path: 'about/', links: inside(about) },
  ],
  quick: [{ label: 'News', path: 'news/' }, { label: 'Tenders', path: 'tenders/' }, { label: 'Contact', path: 'contact/' }],
  columns: [
    { title: 'For you', links: [{ label: 'No network?', path: 'network/' }, { label: 'Find a centre', path: 'centres/' }, { label: 'One Million Coders', path: 'learn/one-million-coders/' }, { label: 'Ask for help', path: 'help/' }] },
    { title: 'For schools', links: [{ label: 'Support for schools', path: 'schools/' }, { label: 'Girls in ICT', path: 'learn/girls-in-ict/' }] },
    { title: 'About', links: [{ label: 'The fund', path: 'about/fund/' }, { label: 'Leadership', path: 'about/leadership/' }, { label: 'Right to information', path: 'about/right-to-information/' }, { label: 'Make a complaint', path: 'complaint/' }] },
  ],
  contact: { address: contact.address, digitalAddress: contact.digital, phone: contact.phone, email: contact.email },
  social, legal: inside(site),
};
export const at = into(agency);

/** Everything the search looks through. */
const more: Record<string, string> = {
  'network/': 'coverage signal mast tower village community call internet mtn telecel at', 'network/rural-telephony/': 'rtp mast tower coverage solar satellite vsat rural star huawei 2016 sites', 'network/places/': places.map((p) => `${p.name} ${p.area ?? ''} ${p.region}`).join(' '),
  'centres/': `cic computer internet cafe library information centre ${regions.map((r) => `${r.name} ${r.centres.join(' ')}`).join(' ')}`, 'centres/services/': 'cic printing wifi solar disabled wheelchair',
  'learn/one-million-coders/': 'omcp coding cybersecurity data ai ghana card register course free', 'learn/girls-in-ict/': 'giict school stem teachers laptop', 'learn/african-girls-can-code/': 'agcci coding teenagers', 'learn/blind-and-partially-sighted/': 'disability disabled visual impairment screen reader pwd akropong', 'learn/small-businesses/': 'dtc isewe artisan hairdresser seamstress dressmaker mechanic women entrepreneur market',
  'help/': 'apply request donation laptops computers letter group hospital', 'schools/': 'lab cyberlab computers teachers coding for kids c4k school connectivity project', 'about/fund/': 'money levy contribution one percent universal access audit', 'about/projects/': 'programmes status satellite hub rural star dtc isewe', 'about/leadership/': people.map((p) => `${p.name} ${p.role}`).join(' '),
  'about/board/': board.flat().join(' '), 'about/law/': 'act 775 bill section 32 legislative instrument', 'about/reports/': 'annual report accounts impact assessment', 'about/right-to-information/': 'rti foi act 989', 'tenders/': 'procurement bids contract supplier', 'contact/': 'phone email address office jobs vacancies', 'about/history/': 'giftel ict4ad',
};
export const index = [
  ...Object.values(sections).flatMap(([kind, items]) => items.map((i) => ({ ...i, kind: kind as string, more: more[i.path] ?? '' }))),
  { label: 'News', path: 'news/', text: 'What is new at GIFEC.', kind: 'News', more: '' },
  ...stories.map((s) => ({ label: s.title, path: `news/${s.slug}/`, text: s.text, kind: 'News', more: s.body.join(' ') })),
  ...site.map((i) => ({ ...i, kind: 'This website', more: '' })),
];
