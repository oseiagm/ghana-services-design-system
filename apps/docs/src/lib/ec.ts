// The facts behind the Electoral Commission of Ghana example. They come from ec.gov.gh and the notices, forms and results it publishes, read on 1 January 2027, in plainer words.
// Where pages of ec.gov.gh disagree, the newest notice wins. If that cannot be told, the page says "ask the district office". The website shows no leaders, because no official page confirms who leads the Commission today.
import { url } from './url';
import type { Agency } from './agency';
import mark from '../assets/ec/mark.png';
/** An address inside the example, such as at('vote/'). */
export const at = (path = '') => url(`/examples/ec/${path}`);
/** A page or file on the real website. */
export const ec = (path = '') => `https://ec.gov.gh/${path}`;
const upload = (path: string) => ec(`wp-content/uploads/${path}`);

export const contact = {
  phone: '+233 30 396 8750', phoneHref: 'tel:+233303968750', hotline: '+233-302-220000', hotlineHref: 'tel:+233302220000', email: 'info@ec.gov.gh', post: 'P. O. Box M214, Accra',
};
export const social = [
  { label: 'Facebook', href: 'https://www.facebook.com/ECGOVGH/' }, { label: 'X', href: 'https://twitter.com/ECGhanaOfficial' },
  { label: 'Instagram', href: 'https://www.instagram.com/electoralcommission_ghana/' }, { label: 'YouTube', href: 'https://www.youtube.com/channel/UCGuOqSKFKYoXKLDe7m5BsoA' },
];

/** The presidential result of 7 December 2024, as the Commission published it on 10 January 2025. Candidates are in the order of the Commission's table. */
export const results = {
  published: '10 January 2025', note: 'Results from 275 of 276 constituencies. Ablekuma North was outstanding on that date.', source: upload('2025/01/2024-Presidential-Election-Results-scaled.jpg'),
  rows: [
    ['1', 'John Dramani Mahama', 'NDC', '6,591,790', '56.42%', 'Elected'], ['2', 'Mahamudu Bawumia', 'NPP', '4,877,611', '41.75%', ''], ['3', 'Nana Kwame Bediako', 'Independent', '88,944', '0.76%', ''],
    ['4', 'Alan John Kwadwo Kyerematen', 'Independent', '32,457', '0.28%', ''], ['5', 'Nana Akosua Frimpomaa', 'CPP', '23,991', '0.20%', ''], ['6', 'Hassan Abdulai Ayariga', 'APC', '17,938', '0.15%', ''],
    ['7', 'Daniel Augustus Lartey Jnr.', 'GCPP', '17,299', '0.15%', ''], ['8', 'Christian Kwabena Andrews', 'GUM', '17,030', '0.15%', ''], ['9', 'Kofi Akpaloo', 'LPG', '5,327', '0.05%', ''],
    ['10', 'Mohammed Frimpong', 'NDP', '4,499', '0.04%', ''], ['11', 'Kofi Koranteng', 'Independent', '3,415', '0.03%', ''], ['12', 'George Twum-Barimah-Adu', 'Independent', '3,182', '0.02%', ''],
    ['13', 'Akua Donkor', 'GFP', '-', '0.00%', ''],
  ],
  totals: [['Total valid votes', '11,683,483'], ['Total rejected ballots', '247,937'], ['Total votes cast', '11,931,420']],
  voters: [['Total registered voters', '18,774,195'], ['Outstanding constituency (Ablekuma North)', '121,269'], ['Registered voters in 275 constituencies', '18,652,926'], ['Turnout in 275 constituencies', '63.97%']],
  /** Party initials of the candidates above, in alphabetical order. */
  parties: ['APC', 'CPP', 'GCPP', 'GFP', 'GUM', 'LPG', 'NDC', 'NDP', 'NPP'],
};
export const regions = [
  ['Ahafo', 'AHAFO-scaled.jpg'], ['Ashanti', 'ASHANTI-scaled.jpg'], ['Bono', 'BONO.jpg'], ['Bono East', 'BONOEAST.jpg'], ['Central', 'CENTRAL_Page_1.jpg'], ['Eastern', 'EASTERN.jpg'], ['Greater Accra', 'GREATER-ACCRA-scaled.jpg'], ['North East', 'NORTHEAST.jpg'],
  ['Northern', 'NORTHERN.jpg'], ['Oti', 'OTI.jpg'], ['Savannah', 'SAVANNAH-scaled.jpg'], ['Upper East', 'UPPER-EAST-scaled.jpg'], ['Upper West', 'UPPERWEST.jpg'], ['Volta', 'VOLTA.jpg'], ['Western', 'WESTERN.jpg'], ['Western North', 'WESTERN-NORTH.jpg'],
].map(([name, file]) => ({ name, href: upload(`2024/12/${file}`), page: ec(`${name.toLowerCase().replaceAll(' ', '-')}-region/`) }));

const file = (label: string, path: string, note: string) => ({ label, href: upload(path), note: `${note}, PDF` });
export const forms = [
  { title: 'Voting', files: [file('Form to vote by proxy', '2025/02/Final-Proxy-form.pdf', 'Form MDC.1, for the Medical and Dental Council election in 2025'), file('Form to guarantee who you are when you register', '2020/11/EC-GUARANTEE-FORM_2020.pdf', 'Used in 2020'), file('Voter registration form', '2020/11/VOTER-REGISTRATION-FORM-1.pdf', 'Used in 2020')] },
  { title: 'Standing in an election', files: [file('Nomination form, Council of State', '2025/01/Council-of-State-Nomination-Form.pdf', 'January 2025'), file('Nomination form, Medical and Dental Council', '2025/02/NOMINATION-FORM.pdf', 'February 2025'), file('Nomination form, District Assembly', '2023/11/02.10.23-DISTRICT-ASSEMBLY-ELECTION-EC-FORM-OF-NOMINATION-PAPER.pdf', 'October 2023'), file('Nomination form, Unit Committee', '2023/11/02.10.23-UNIT-COMMITTEE-ELECTION-EC-FORM-OF-NOMINATION-PAPER.pdf', 'October 2023')] },
  { title: 'Political parties', files: [file('Application to register a political party', '2024/06/EC-APPLICATION-FOR-REGISTRATION-2.pdf', 'June 2024')] },
];
export const lists = [
  { label: 'Polling stations for the 2024 election', href: upload('2024/10/Polling_stations.pdf'), note: 'October 2024, PDF' }, { label: 'Special voting stations for the 2024 election', href: upload('2024/10/special_voting_stations_11102024.pdf'), note: 'October 2024, PDF' },
  { label: 'District offices that registered voters in 2024', href: upload('2024/04/REGISTRATION-AT-DISTRICT-OFFICES.pdf'), note: 'April 2024, PDF' },
];

/** Notices carry the date that the Commission put on them. */
export const stories = [
  { slug: 'local-by-elections', title: 'District Assembly and Unit Committee by-elections are on hold', when: '3 December 2025', text: 'The Commission put them on hold until further notice. It will announce new dates.', from: 'district-assembly-and-unit-committee-by-elections-postponement/',
    body: ['On 3 December 2025 the Electoral Commission said that the District Assembly and Unit Committee by-elections were on hold until further notice.', 'The Commission said that it would announce new dates in due course. Earlier, on 6 October 2025, it had announced by-elections for empty electoral areas and units in November 2025.'], next: { label: 'Types of elections', path: 'about/elections/' } },
  { slug: 'tamale-central', title: 'By-election in the Tamale Central constituency', when: '19 August 2025', text: 'The vote was set for Tuesday 30 September 2025. Nominations were open from 8 to 10 September 2025.', from: 'tamale-central-constituency-parliamentary-by-election/',
    body: ['The seat of the Tamale Central constituency in Parliament became empty after the death of its Member of Parliament. The Commission called a by-election under Article 112 (5) of the Constitution.', 'The by-election was set for Tuesday 30 September 2025. Nominations were taken at the Tamale Metropolitan Office from 8 to 10 September 2025, between 9am and 12 noon and between 2pm and 5pm.', 'The nomination forms could be downloaded from ec.gov.gh from 19 August to 10 September 2025.'], next: { label: 'Find an office', path: 'offices/' } },
  { slug: 'akwatia', title: 'By-election in the Akwatia constituency', when: '30 July 2025', text: 'The vote was set for Tuesday 2 September 2025. Nominations were open from 11 to 13 August 2025.', from: 'akwatia-constituency-parliamentary-by-election/',
    body: ['The seat of the Akwatia constituency in Parliament became empty after the death of its Member of Parliament. The Constitution says that the Commission then holds a by-election.', 'The Commission set the by-election for Tuesday 2 September 2025. It took nominations at the Denkyembour District Office from 11 to 13 August 2025, between 9am and 12 noon and between 2pm and 5pm.', 'A candidate needed the signatures or marks of two registered voters, a proposer and a seconder, and the support of 18 other registered voters in the constituency.'], next: { label: 'How to vote', path: 'vote/' } },
  { slug: 'presidential-results', title: 'The Commission publishes the 2024 presidential result', when: '10 January 2025', text: 'Figures from 275 of 276 constituencies, with the number of votes, the turnout and the total of registered voters.', from: '2024-presidential-election-results/',
    body: ['On 10 January 2025 the Electoral Commission published the result of the presidential election of 7 December 2024. It updated the figures of 9 December 2024, which came from 267 of 276 constituencies.', 'The new table has the results of 275 constituencies. Ablekuma North was the one still to come. The Commission said that the outcome of the election remained unchanged.', 'The table gives the votes for each candidate, the valid and rejected votes, and the turnout.'], next: { label: 'See the full table', path: 'results/2024-presidential/' } },
];

export interface Entry { label: string; path: string; text: string; more?: string }
export const register: Entry[] = [
  { label: 'Register to vote', path: 'register/', text: 'Go to a registration centre with your Ghana Card or passport.', more: 'registration first time new voter biometric form 1a' },
  { label: 'Who can register', path: 'register/who/', text: 'Age, citizenship and where you live.', more: 'eligible eligibility 18 citizen prisoners' },
  { label: 'Check your details', path: 'register/check/', text: 'Look at the register, or send *711*51#.', more: 'verify name polling station exhibition short code' },
  { label: 'Fix your voter details', path: 'register/fix/', text: 'Change a name or a mistake, or add a name that is missing.', more: 'correct amend change name clerical photo exhibition' },
  { label: 'Replace a lost voter ID card', path: 'register/replace/', text: 'Tell the district office within 7 days.', more: 'lost stolen damaged id card gh 10' },
  { label: 'Move your vote', path: 'register/move/', text: 'Transfer your vote if you have moved to a new place.', more: 'transfer constituency moved residence' },
];
export const voting: Entry[] = [
  { label: 'How to vote', path: 'vote/', text: 'What happens at the polling station, step by step.', more: 'election day ballot thumbprint queue' },
  { label: 'Vote by proxy', path: 'vote/proxy/', text: 'Ask someone you trust to vote for you.', more: 'absent away illness overseas' },
  { label: 'Special voting', path: 'vote/special/', text: 'For security staff, media and Commission staff who work on election day.', more: 'security media early vote' },
  { label: 'Help for disabled voters', path: 'vote/help/', text: 'What the Commission says about voters who are ill, disabled or need help.', more: 'disability disabled wheelchair blind deaf priority vulnerable assist' },
  { label: 'Find your polling station', path: 'vote/station/', text: 'Where you register is where you vote.', more: 'where list polling stations' },
  { label: 'Rules at the polling station', path: 'vote/rules/', text: 'Cameras, clothes and what to do and not do.', more: 'camera phone clothing dos donts' },
];
export const resultsLinks: Entry[] = [
  { label: 'Election results', path: 'results/', text: 'Every result that the Commission has published here.', more: 'regions constituencies 2020 2024' },
  { label: '2024 presidential result', path: 'results/2024-presidential/', text: 'Votes, turnout and the number of registered voters.', more: 'president votes turnout rejected valid' },
];
export const partyLinks: Entry[] = [
  { label: 'Political parties', path: 'parties/', text: 'Who regulates parties, and the parties in the 2024 presidential election.', more: 'party list initials' },
  { label: 'Start a political party', path: 'parties/register/', text: 'What the application asks for.', more: 'register party rules constitution founding members' },
];
export const about: Entry[] = [
  { label: 'What the Commission does', path: 'about/', text: 'It runs every public election and referendum in Ghana.', more: 'mandate act 451 independence history departments' },
  { label: 'How elections work', path: 'about/elections/', text: 'The kinds of election, and how a winner is found.', more: 'presidential parliamentary district assembly unit committee referendum run-off' },
  { label: 'Leadership', path: 'about/leadership/', text: 'How the Commission is led, and how its members are chosen.', more: 'chairperson deputy commissioner appointed council of state' },
];
export const site: Entry[] = [
  { label: 'Privacy', path: 'privacy/', text: 'What this website keeps about you.' }, { label: 'Cookies', path: 'cookies/', text: 'The small files this website uses.' },
  { label: 'Accessibility', path: 'accessibility/', text: 'How to use this website your way.' }, { label: 'Site map', path: 'site-map/', text: 'Every page on this website.' },
];
const other: Entry[] = [{ label: 'Find an office', path: 'offices/', text: '16 regional offices and 266 district offices.', more: 'district regional address' }, { label: 'Forms and lists', path: 'forms/', text: 'Forms to download, and the lists of stations.', more: forms.flatMap((g) => g.files.map((f) => `${f.label} ${f.note}`)).join(' ') }, { label: 'Contact', path: 'contact/', text: 'Phone, email and post.' }, { label: 'News and notices', path: 'news/', text: 'What the Commission has announced.' }];
export const sections = { register: { title: 'Register', path: 'register/', links: register }, vote: { title: 'Vote', path: 'vote/', links: voting }, results: { title: 'Results', path: 'results/', links: resultsLinks }, parties: { title: 'Political parties', path: 'parties/', links: partyLinks }, about: { title: 'About the Commission', path: 'about/', links: about } };
export type Section = keyof typeof sections;
/** The menu beside a page. */
export const beside = (section: Section, here: string) => [{ title: sections[section].title, items: sections[section].links.map((l) => ({ label: l.label, href: at(l.path), current: here === at(l.path) })) }];
export const index = [
  ...Object.values(sections).flatMap((s) => s.links.map((l) => ({ ...l, kind: s.title }))), ...other.map((l) => ({ ...l, kind: 'Help' })), ...stories.map((s) => ({ label: s.title, path: `news/${s.slug}/`, text: s.text, kind: 'News' })), ...site.map((l) => ({ ...l, kind: 'This website' })),
];

const inside = (links: Entry[]) => links.map(({ label, path }) => ({ label, path }));
export const agency: Agency = {
  key: 'ec', name: 'Electoral Commission of Ghana', short: 'Electoral Commission', parent: 'Republic of Ghana', source: 'ec.gov.gh', mark, tone: 'white', search: true, cookie: 'gs-ec-cookies', problem: 'contact/',
  menu: [
    { label: 'Register', path: 'register/', links: inside(register) }, { label: 'Vote', path: 'vote/', links: inside(voting) }, { label: 'Results', path: 'results/', links: inside(resultsLinks) },
    { label: 'Political parties', path: 'parties/', links: inside(partyLinks) }, { label: 'About', path: 'about/', links: inside(about) },
  ],
  quick: [{ label: 'Find an office', path: 'offices/' }, { label: 'News', path: 'news/' }, { label: 'Contact', path: 'contact/' }],
  columns: [
    { title: 'Most used', links: [{ label: 'Register to vote', path: 'register/' }, { label: 'Fix your voter details', path: 'register/fix/' }, { label: 'Replace a voter ID card', path: 'register/replace/' }, { label: 'How to vote', path: 'vote/' }, { label: 'Forms and lists', path: 'forms/' }] },
    { title: 'The Commission', links: [{ label: 'What the Commission does', path: 'about/' }, { label: 'Election results', path: 'results/' }, { label: 'Political parties', path: 'parties/' }, { label: 'News and notices', path: 'news/' }, { label: 'Find an office', path: 'offices/' }] },
  ],
  contact: { address: contact.post, phone: contact.phone, email: contact.email },
  social, legal: inside(site),
};
