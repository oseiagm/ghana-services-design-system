// The facts behind the Ministry of Lands and Natural Resources example. They come from mlnr.gov.gh, and from the websites of its agencies (lc.gov.gh, mincom.gov.gh, fc.gov.gh, ggsa.gov.gh, mdf.gov.gh), read on 1 January 2027, in plainer words.
// Most services belong to the agencies, not to the Ministry. Fees, steps and waiting times come only from the agency's own pages, with their year. Never fill a gap with a guess.
import { url } from './url';
import type { Agency } from './agency';
import mark from '../assets/lands/mark.png';
/** An address inside the example, such as at('who/'). */
export const at = (path = '') => url(`/examples/lands/${path}`);
/** A page or file on the real website. */
export const mlnr = (path = '') => `https://mlnr.gov.gh/${path}`;
export const tel = (n: string) => `tel:${n.replaceAll(' ', '')}`;

export const contact = {
  phone: '0302 666 049', email: 'mlnr.info@mlnr.gov.gh', hours: 'Monday to Friday, 8am to 5pm', post: 'P.O. Box M212, Accra',
  // The address is from the Ministry's client service charter of April 2022.
  address: 'Ministerial Enclave, off Starlets ’91 Street, Accra', digitalAddress: 'GA-110-0371',
};
/** The bodies that issue permits and keep records. Each has its own website. */
export const sites = {
  lands: 'https://www.lc.gov.gh/', landsOnline: 'https://onlineservices.lc.gov.gh/', minerals: 'https://www.mincom.gov.gh/', forestry: 'https://fc.gov.gh/', stool: 'https://oasl.gov.gh/',
  fund: 'https://mdf.gov.gh/', geology: 'https://ggsa.gov.gh/', aluminium: 'https://www.giadec.com/', iron: 'https://giisdec.com/', livelihood: 'https://naelp.gov.gh/', investment: 'https://mlnrgfip.com/',
};
export const naimos = {
  phone: '0302 787 825', emails: ['info@naimos.gov.gh', 'enquiries@naimos.gov.gh'], address: 'No. 6 First Rangoon Street, Cantonments, Accra', digitalAddress: 'GL-062-0864',
};
export const landsCommission = {
  phone: '0302 429 760', email: 'info@lc.gov.gh', complaints: 'complaints@lc.gov.gh', whatsapp: '050 132 2687', address: 'Second Circular Road, Cantonments, Accra', hours: 'Monday to Friday, 8am to 5pm',
};
export const mineralsCommission = {
  phones: ['030 277 1318', '030 277 2783'], address: '#12 Switchback Road, Residential Area, Cantonments, Accra', post: 'P.O. Box M248, Accra', digitalAddress: 'GL-060-113',
};
export const forestryCommission = {
  phone: '0302 401 210', email: 'info.hq@fcghana.org', fsd: 'info.fsd@fcghana.org', wildlife: 'info.wd@fcghana.org', timber: 'info.tidd@fcghana.org', post: 'P.O. Box MB 434, Accra',
};

export interface Entry { label: string; path: string; text: string; more?: string }

/** The bodies behind the Ministry, and what each one does for you. */
export const bodies = [
  { id: 'lands', name: 'Lands Commission', path: 'who/lands-commission/', host: 'lc.gov.gh', site: sites.lands, text: 'Registers land, keeps the land records and collects ground rent on state land.', tasks: ['Land titles and deeds', 'Land searches', 'Survey plans', 'Ground rent'] },
  { id: 'minerals', name: 'Minerals Commission', path: 'who/minerals-commission/', host: 'mincom.gov.gh', site: sites.minerals, text: 'Handles applications for mining licences and checks that mines follow the law.', tasks: ['Mining licences', 'Small-scale mining', 'Mine inspections'] },
  { id: 'forestry', name: 'Forestry Commission', path: 'who/forestry-commission/', host: 'fc.gov.gh', site: sites.forestry, text: 'Looks after forest reserves and wildlife, and issues permits to harvest timber.', tasks: ['Timber permits', 'Forest products', 'Hunting permits', 'Tree seedlings'] },
];

/** Who to ask, for each thing people come to do. */
export const tasks = [
  { task: 'Register land, or find out who owns a plot', by: 'Lands Commission', path: 'who/lands-commission/', text: 'Apply for registration or a search at the Commission’s Client Service Access Unit.' },
  { task: 'Pay ground rent on state land', by: 'Lands Commission', path: 'who/lands-commission/', text: 'You pay every year when it is due, with or without a demand notice.' },
  { task: 'Have a survey plan approved', by: 'Lands Commission', path: 'who/lands-commission/', text: 'The Survey and Mapping Division approves plans from licensed surveyors.' },
  { task: 'Apply for a mining licence', by: 'Minerals Commission', path: 'who/minerals-commission/', text: 'The Commission checks your application. The Minister decides it.' },
  { task: 'Apply for a small-scale mining licence', by: 'Minerals Commission', path: 'who/minerals-commission/', text: 'Only Ghanaians can hold one.' },
  { task: 'Harvest timber, or get a permit for forest products', by: 'Forestry Commission', path: 'who/forestry-commission/', text: 'Timber rights go through public bidding. Small permits are quicker.' },
  { task: 'Get a hunting permit', by: 'Forestry Commission', path: 'who/forestry-commission/', text: 'The Commission says it issues a hunting licence within 48 hours.' },
  { task: 'Report illegal mining', by: 'NAIMOS', path: 'report/illegal-mining/', text: 'The secretariat that leads the work against galamsey.' },
  { task: 'Join a responsible mining cooperative', by: 'The Ministry (rCOMSDEP)', path: 'programmes/responsible-mining/', text: 'The cooperatives are part of the rCOMSDEP programme.' },
  { task: 'Find out about stool land money', by: 'Office of the Administrator of Stool Lands', path: 'who/other-agencies/', text: 'It collects rents and royalties from stool lands, and shares them.' },
  { task: 'Ask about geological maps, rock samples or earthquakes', by: 'Ghana Geological Survey Authority', path: 'who/other-agencies/', text: 'It makes the national geological maps and watches for earthquakes.' },
  { task: 'Ask for money for a project in a mining community', by: 'Minerals Development Fund', path: 'who/other-agencies/', text: 'The Fund pays for projects that help mining communities.' },
  { task: 'Petition the Minister about land or mining compensation', by: 'The Ministry', path: 'about/complaints/', text: 'The Ministry aims to answer within 30 working days.' },
  { task: 'Read a policy or an Act', by: 'The Ministry', path: 'documents/', text: 'Land, mining and timber policies and laws, as files.' },
];

export const leaders = [
  { name: 'Hon. Emmanuel Armah-Kofi Buah', role: 'Minister for Lands and Natural Resources', photo: 'buah', text: 'Member of Parliament for Ellembelle. The President appointed him in January 2025.' },
  { name: 'Hon. Alhaji Yusif Sulemana', role: 'Deputy Minister', photo: 'sulemana', text: 'Member of Parliament for Bole/Bamboi.' },
];
export const staff = [
  { name: 'Mr. Innocent Marcus Haligah', role: 'Chief Director', text: 'Runs the daily work of the Ministry and coordinates its agencies.' },
  { name: 'Prof. Jerry S. Y. Kuma', role: 'Chief Advisor to the Minister', text: 'A professor of environmental hydrogeology and geophysics.' },
];
/** The people who lead the agencies, as named in the Ministry’s news in 2026. */
export const heads = [
  { name: 'Dr. Hugh C. A. Brown', role: 'Chief Executive, Forestry Commission' },
  { name: 'Prof. Anthony Owusu-Ansah', role: 'Executive Secretary, Lands Commission' },
  { name: 'Dr. Gad Asorwoe Akwensivie', role: 'Administrator, Office of the Administrator of Stool Lands' },
];

/** News, newest first. The text comes from the Ministry’s news pages. */
export const stories = [
  { slug: 'forest-protection', date: '2026-12-22', title: 'Forests need everyone to protect them, says the Forestry Commission', when: '22 December 2026', text: 'The Commission says that arrests alone will not stop illegal mining in forest reserves.', from: 'forest-protection-cannot-be-won-through-enforcement-alone-forestry-commission-c-e/',
    body: ['The Chief Executive of the Forestry Commission said that communities, traditional authorities, civil society and the media must help to protect Ghana’s forests. Enforcement by officers alone is not enough.', 'The Commission has kept control of nine forest reserves that were once marked as red zones for illegal mining. In the year, its operations in forest reserves ended in 722 arrests. Officers seized 5 excavators and stopped 23 more from being used. Only 28 of the people arrested had been successfully prosecuted, and he called the slow pace of prosecution a major problem.', 'Under the Tree for Life initiative, 29.3 million seedlings had been given out and planted by the end of November. The target was 30 million. The programme has also set up more than 19,570 hectares of forest plantations and 37,284 green jobs.'], next: { label: 'Report illegal logging', path: 'report/illegal-logging/' } },
  { slug: 'zongo-leaders', date: '2026-12-21', title: 'The Minister asks Zongo leaders to help stop illegal mining', when: '21 December 2026', text: 'He spoke at Sabon Zongo and asked chiefs, religious leaders and youth groups to speak up.', from: 'hon-buah-urges-zongo-leaders-to-lead-fight-against-galamsey/',
    body: ['The Minister asked Zongo chiefs, religious leaders, youth groups and opinion leaders to take an active part in the fight against illegal mining. He spoke at the Zongo Against Galamsey meeting at Sabon Zongo on 21 December 2026.', 'An assessment of the forest reserves showed that about 8,900 hectares had been destroyed. The Government has cleared illegal miners from forest reserves, and he said that lasting public support is needed to keep them out.', 'He also described changes to the licensing of mines. Under the proposals, a mining application would first be looked at by a district mining committee, so that the community can comment. The Ministry is also working on land reclamation through the Blue Water Guards and Tree for Life, and on responsible cooperative mining as a way for young people to earn a living.'], next: { label: 'Report illegal mining', path: 'report/illegal-mining/' } },
  { slug: 'tamale-office', date: '2026-12-11', title: 'The Minerals Commission opens an office in Tamale', when: '11 December 2026', text: 'People in the north can now get licensing services, inspections and advice nearer to home.', from: 'minerals-commission-opens-tamale-regional-office-as-government-moves-to-decentralise-mining-regulation/', photo: 'office',
    body: ['The Minerals Commission opened its Tamale Regional Office on 11 December 2026. The Minister said that it is a permanent base for licensing services, inspections, monitoring and technical support for miners and investors.', 'He said that the Government wants mining services closer to people. It also plans to change the Minerals Commission Act, 1993 (Act 450), so that regional and district offices can give services without making clients travel to Accra.', 'He asked district authorities and traditional leaders to take a full part in stopping illegal mining.'], next: { label: 'Mining licences', path: 'who/minerals-commission/' } },
  { slug: 'naimos-badges', date: '2026-12-07', title: 'NAIMOS officers will wear badges and body cameras', when: '7 December 2026', text: 'The aim is to tell real officers from other people who claim to be NAIMOS.', from: 'buah-announces-new-measures-to-improve-naimos-officers-identification/',
    body: ['The Minister said that officers of the National Anti-Illegal Mining Operations Secretariat (NAIMOS) will wear identification badges and body cameras. The badges and cameras will show them apart from other security staff on field operations.', 'Small-scale miners had told the Minister that people claiming to be NAIMOS officers had attacked mining sites. NAIMOS’s Director of Operations said that officers would wear the badges and cameras in the coming weeks. The Minister expects this to make field work more open and accountable.', 'He also said that the Ghana Navy will be sent to protect the country’s water bodies from illegal mining.'], next: { label: 'Report illegal mining', path: 'report/illegal-mining/' } },
  { slug: 'mining-conference', date: '2026-12-07', title: 'A 2027 conference will teach small-scale miners how to get a licence', when: '7 December 2026', text: 'The Minister also described a new mining law that would start applications in the district.', from: 'govt-to-hold-mining-conference-in-2027-to-support-small-scale-miners/',
    body: ['The Minister plans to hold a mining conference in 2027 with the Minerals Commission. Small-scale miners will hear about licence applications, renewals and other rules.', 'He said that a new mining law before Parliament would make the district the starting point for mining applications. He also plans a rule that would let small-scale miners keep working while their renewal is processed, if they applied before the old licence ran out.', 'He asked for regular meetings with small-scale miners.'], next: { label: 'Apply for a mining licence', path: 'who/minerals-commission/' } },
  { slug: 'stool-land-revenue', date: '2026-11-24', title: 'Stool land revenue reaches GH₵ 405.3 million', when: 'To 30 October 2026', text: 'That is more than twice the GH₵ 189.5 million collected in the whole of 2025.', from: 'stool-land-revenue-hits-gh%c2%a2405m-in-2026/',
    body: ['The Office of the Administrator of Stool Lands collected GH₵ 405.3 million by 30 October 2026. In all of 2025 it collected GH₵ 189.5 million. The Administrator gave four reasons: revised ground rents, new offices and collection points, digital systems and closer checks on regional and district offices.', 'After the Office keeps 10% for its costs, the money is shared. The stool that owns the land gets 25%, the traditional authority 20% and the district assembly 55%.', 'The Office opened 10 new Customary Land Secretariats in 2026, so there are now 131. For 2027 it aims to collect GH₵ 630 million and open 50 more secretariats.'], next: { label: 'About land', path: 'learn/land/' } },
  { slug: 'carbon-credits', date: '2026-11-23', title: 'Ghana earns 6.5 million tonnes of forest carbon credits', when: '23 November 2026', text: 'It is the first country in Africa to receive verified credits under this scheme.', from: 'ghana-secures-6-5-million-tonnes-carbon-credits-first-in-africa-under-global-forest-scheme/',
    body: ['The Minister announced that Ghana is the first country in Africa, and the third in the world, to receive verified forest carbon credits under the Architecture for REDD+ Transactions. Ghana was issued about 6.5 million tonnes of verified emission reductions. The approval came on 10 November 2026.', 'The Chief Executive of the Forestry Commission said that Ghana earned the credits through measured results in cutting deforestation and forest damage from 2017 to 2021. Buyers have promised to take 4 million tonnes, worth about US$ 43 million. Ghana has not yet received the money.', 'Under the plan for sharing the benefits, 46% goes to communities, farmers and traditional authorities, and 39% goes to government bodies such as the Forestry Commission and district assemblies.'], next: { label: 'About forests', path: 'learn/forests/' } },
  { slug: 'ground-rent', date: '2026-10-27', title: 'The Lands Commission warns people who owe ground rent', when: '27 October 2026', text: 'Legal steps have begun, and the Commission says it will use them fully in 2027.', from: 'lands-commission-moves-against-ground-rent-defaulters-as-ghana-steps-up-land-reforms/',
    body: ['The Lands Commission has started legal steps against people who lease state and vested land and have not paid their ground rent. The Executive Secretary said that everyone must pay each year when the rent is due, whether or not they have a demand notice. He said that the Commission expects to use these steps fully in 2027.', 'By August 2026 the Commission had collected GH₵ 40.7 million of its GH₵ 45 million target for the year. People whose leases have run out should start to renew them.', 'The Commission’s Enterprise Land Information System has cut the time for an official land search from about one month to an average of 7 working days, in areas where the digital service works.'], next: { label: 'Lands Commission', path: 'who/lands-commission/' } },
  { slug: 'land-policy', date: '2026-10-07', title: 'Ghana starts to review its 1999 land policy', when: '7 October 2026', text: 'A new policy should be ready for the Cabinet by the end of 2027.', from: 'ghana-begins-review-of-1999-land-policy-to-shape-modern-land-governance/',
    body: ['The Ministry, the Lands Commission and the Office of the Administrator of Stool Lands have begun to review the National Land Policy of 1999. The Deputy Minister opened a two-day workshop for the work.', 'He said that the Land Act, 2020 (Act 1036), which came out of the old policy, joined about 13 separate land laws into one. Problems remain, such as slow land services, land and boundary disputes, building on public land, land sold more than once and unsafe ownership.', 'He expects the new policy to be ready for the Cabinet to approve by the end of 2027.'], next: { label: 'About land', path: 'learn/land/' } },
  { slug: 'tree-for-life-2026', date: '2026-06-05', title: 'Tree for Life 2026 starts with a target of 30 million seedlings', when: '5 June 2026', text: 'More than 31 million trees were planted in 2025.', from: 'ghana-targets-30-million-trees-in-2026-after-surpassing-31-million-in-2025/', photo: 'launch',
    body: ['The Government launched the 2026 Tree for Life planting on World Environment Day, 5 June 2026, at West Africa Senior High School in Accra. The target is 30 million seedlings.', 'More than 31 million trees were planted in 2025, by government bodies, schools, traditional authorities, civil society, partners and private firms. The Minister said that success is not the number of seedlings planted, but the number of trees that live and grow.', 'The Chief Executive of the Forestry Commission said that about 20% of Ghana’s people depend, directly or not, on forest resources.'], next: { label: 'Tree for Life', path: 'programmes/tree-for-life/' } },
  { slug: 'blue-water-guards', date: '2026-05-28', title: '452 more Blue Water Guards finish their training', when: '28 May 2026', text: 'The guards patrol rivers and streams. There are now 2,071 in the field.', from: 'blue-water-guards-improve-water-quality-as-452-new-recruits-graduate-at-ezinlibo/', photo: 'guards',
    body: ['The fourth group of Blue Water Guards finished training at the Naval Base at Ezinlibo in the Western Region. It brings the total number of trained and deployed guards to 2,071.', 'The Minister said that almost every district where guards have been sent has seen better water. The guards patrol rivers, watch for illegal mining, find and report mining sites and help to teach communities.', 'The Government started the Blue Water Guards in March 2025.'], next: { label: 'Blue Water Guards', path: 'programmes/blue-water-guards/' } },
];

/** Plain files that the Ministry publishes. */
const file = (label: string, path: string, note: string) => ({ label, href: mlnr(`wp-content/uploads/${path}`), note: `${note}, PDF` });
export const documents = [
  { title: 'Policies', files: [file('Minerals and Mining Policy', '2025/07/Mineral-and-Mining-Policy-Ghana.pdf', '2014 policy'), file('National Land Policy', '2025/07/national-land-policy-1999-ext-en.pdf', '1999, under review')] },
  { title: 'Laws', files: [file('Timber Resource Management Act, 1998', '2025/07/timber-resource.pdf', 'Act 547'), file('Ghana Integrated Aluminium Development Corporation Act, 2018', '2025/07/GIADEC-ACT.pdf', 'Act 976'), file('Public Procurement (Amendment) Act, 2016', '2025/07/Public-Procurement-Amendment-Act-2016-ACT663_RePrinted.pdf', 'Act 663'), file('Public Financial Management Regulations, 2019', '2025/07/PFM-Regulations-2019.pdf', 'Regulations')] },
  { title: 'Your rights', files: [file('Client service charter', '2026/01/client_service_charter.pdf', 'April 2022'), file('Right to Information manual', '2026/01/2026-RTI-OPERATIONAL-MANUAL.pdf', '2026')] }
];

export const sections = {
  who: { title: 'Who does what', path: 'who/', links: [
    { label: 'Lands Commission', path: 'who/lands-commission/', text: 'Land titles, searches, survey plans and ground rent.', more: 'land register title deed search survey plan ground rent lease state land valuation cadastre' },
    { label: 'Minerals Commission', path: 'who/minerals-commission/', text: 'Mining licences, small-scale mining and mine inspections.', more: 'mining licence mineral rights prospecting small scale galamsey permit gold' },
    { label: 'Forestry Commission', path: 'who/forestry-commission/', text: 'Forest reserves, timber permits and wildlife.', more: 'timber permit tree logging hunting wildlife forest reserve seedlings' },
    { label: 'Other agencies', path: 'who/other-agencies/', text: 'Stool lands, geology, the Minerals Development Fund and more.', more: 'stool land oasl geological survey earthquake mdf boundary giadec giisdec plantation' },
  ] },
  report: { title: 'Report a problem', path: 'report/', links: [
    { label: 'Illegal mining (galamsey)', path: 'report/illegal-mining/', text: 'Who to tell, and what to say.', more: 'galamsey naimos river forest water pollution' },
    { label: 'Illegal logging', path: 'report/illegal-logging/', text: 'Tell the Forestry Commission.', more: 'timber chainsaw trees cutting forest reserve' },
    { label: 'Land problems', path: 'report/land-problems/', text: 'Sold twice, taken over or disputed land.', more: 'dispute encroachment double sale racketeering land guard' },
  ] },
  learn: { title: 'Learn', path: 'learn/', links: [
    { label: 'Land', path: 'learn/land/', text: 'How land is owned, registered and managed.', more: 'stool state vested customary land act 1036' },
    { label: 'Forests', path: 'learn/forests/', text: 'Forest reserves, timber and carbon credits.', more: 'reserve timber carbon redd flegt' },
    { label: 'Minerals', path: 'learn/minerals/', text: 'Mining laws, licence types and who may mine.', more: 'mining act 703 gold bauxite iron geological' },
  ] },
  programmes: { title: 'Programmes', path: 'programmes/', links: [
    { label: 'Tree for Life', path: 'programmes/tree-for-life/', text: 'The national tree-planting drive.', more: 'trees seedlings reforestation planting' },
    { label: 'Blue Water Guards', path: 'programmes/blue-water-guards/', text: 'Guards who patrol rivers and streams.', more: 'rivers navy patrol water' },
    { label: 'Responsible mining', path: 'programmes/responsible-mining/', text: 'Cooperatives and the rCOMSDEP programme.', more: 'cooperative rcomsdep small scale alternative livelihood naelp' },
  ] },
  about: { title: 'About the Ministry', path: 'about/', links: [
    { label: 'What the Ministry does', path: 'about/', text: 'Its job, its three parts and its agencies.', more: 'mandate mission vision functions' },
    { label: 'Leadership', path: 'about/leadership/', text: 'The Minister, the Deputy Minister and the Chief Director.', more: [...leaders, ...staff, ...heads].map((p) => `${p.name} ${p.role}`).join(' ') },
    { label: 'Make a complaint', path: 'about/complaints/', text: 'Complain, or send a petition to the Minister.', more: 'petition grievance compensation charter' },
    { label: 'Right to information', path: 'about/right-to-information/', text: 'Ask the Ministry for information.', more: 'rti act 989 request' },
  ] },
};
export type Section = keyof typeof sections;
/** The menu beside a page. */
export const beside = (section: Section, here: string) => [{ title: sections[section].title, items: sections[section].links.map((l) => ({ label: l.label, href: at(l.path), current: here === at(l.path) })) }];
const other: Entry[] = [
  { label: 'Who does what', path: 'who/', text: 'Which body handles which task.', more: 'agency agencies issues permit licence' },
  { label: 'Documents', path: 'documents/', text: 'Policies, laws and reports.', more: 'policy act law report pdf charter' },
  { label: 'Find an office', path: 'offices/', text: 'Where to go in person.', more: 'address regional district' },
  { label: 'Contact', path: 'contact/', text: 'Call, write or visit.' },
  { label: 'News', path: 'news/', text: 'What is happening in land, forests and mining.' },
];
export const site: Entry[] = [
  { label: 'Privacy', path: 'privacy/', text: 'What this website keeps about you.' }, { label: 'Cookies', path: 'cookies/', text: 'The small files this website uses.' },
  { label: 'Accessibility', path: 'accessibility/', text: 'How to use this website your way.' }, { label: 'Site map', path: 'site-map/', text: 'Every page on this website.' },
];
export const index = [
  ...Object.values(sections).flatMap((s) => s.links.map((l) => ({ ...l, kind: s.title }))),
  ...other.map((l) => ({ ...l, kind: 'Help' })), ...stories.map((s) => ({ label: s.title, path: `news/${s.slug}/`, text: s.text, kind: 'News' })), ...site.map((l) => ({ ...l, kind: 'This website' })),
];

const inside = (links: Entry[]) => links.map(({ label, path }) => ({ label, path }));
export const agency: Agency = {
  key: 'lands', name: 'Ministry of Lands and Natural Resources', short: 'Lands Ministry', parent: 'Republic of Ghana', source: 'mlnr.gov.gh', mark, tone: 'white', search: true, cookie: 'gs-lands-cookies', problem: 'contact/',
  menu: [
    { label: 'Who does what', path: 'who/', links: inside(sections.who.links) }, { label: 'Report a problem', path: 'report/', links: inside(sections.report.links) },
    { label: 'Learn', path: 'learn/', links: inside(sections.learn.links) }, { label: 'Programmes', path: 'programmes/', links: inside(sections.programmes.links) },
    { label: 'Documents', path: 'documents/' }, { label: 'About', path: 'about/', links: inside(sections.about.links) },
  ],
  quick: [{ label: 'News', path: 'news/' }, { label: 'Find an office', path: 'offices/' }, { label: 'Contact', path: 'contact/' }],
  columns: [
    { title: 'Most used', links: [{ label: 'Who does what', path: 'who/' }, { label: 'Report illegal mining', path: 'report/illegal-mining/' }, { label: 'Report illegal logging', path: 'report/illegal-logging/' }, { label: 'Land problems', path: 'report/land-problems/' }, { label: 'Documents', path: 'documents/' }] },
    { title: 'The Ministry', links: [{ label: 'What the Ministry does', path: 'about/' }, { label: 'Leadership', path: 'about/leadership/' }, { label: 'News', path: 'news/' }, { label: 'Right to information', path: 'about/right-to-information/' }, { label: 'Contact', path: 'contact/' }] },
  ],
  contact: { address: contact.address, digitalAddress: contact.digitalAddress, phone: contact.phone, email: contact.email, hours: contact.hours },
  social: [], legal: inside(site),
};
