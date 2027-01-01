// The content of the Ministry of Finance example. Facts come from mofep.gov.gh and the documents it publishes,
// read on 1 January 2027, and are put in plainer words. Never fill a gap with a guess.
// The 2027 amounts are from the budget speech of 12 November 2026, which match the tables at the back of the Budget Statement.
// The text of the Statement gives slightly different amounts in places, such as GH₵ 98.4 billion for capital spending.
import { url } from './url';
import type { Agency } from './agency';
import arms from '../assets/site/coat-of-arms.png';
/** An address inside the example, such as at('budget/'). */
export const at = (path = '') => url(`/examples/finance/${path}`);
/** A file the ministry publishes. */
export const file = (path: string) => `https://mofep.gov.gh/sites/default/files/${path}`;

export const contact = {
  phone: '+233 302 747 197', free: '0800 900 104', email: 'info@mofep.gov.gh', hours: 'Monday to Friday, 8am to 5pm', address: 'Tumu Avenue, Kanda, Accra, Ghana',
  post: 'P. O. Box M40, Accra', digital: 'GV-002-6511', map: 'https://ghanapostgps.com/map/?search=GV-002-6511', clients: 'csu@mofep.gov.gh', rti: 'rti@mofep.gov.gh', ideas: 'bdru@mofep.gov.gh', director: 'Chiefdirector@mofep.gov.gh',
};
export interface Entry { label: string; path: string; text: string }

export const budget: Entry[] = [
  { label: 'The 2027 budget', path: 'budget/', text: 'What government plans to do with your money this year, in plain words.' },
  { label: 'Where the money goes', path: 'budget/spending/', text: 'Schools, hospitals, roads, farms, pay and debt.' },
  { label: 'Where the money comes from', path: 'budget/income/', text: 'Taxes, oil and borrowing, and what changes for taxpayers.' },
  { label: 'The New Economy', path: 'budget/new-economy/', text: 'The US$ 10 billion plan for jobs, from 2027 to 2030.' },
  { label: 'How the budget is made', path: 'budget/how-it-is-made/', text: 'The steps through the year, and how to send your ideas.' },
  { label: '2026 mid-year review', path: 'budget/mid-year-review/', text: 'How the 2026 budget was doing by the end of June.' },
  { label: 'Money for your assembly', path: 'budget/assemblies/', text: 'What was sent to the assemblies in each region.' },
  { label: 'Budget documents', path: 'budget/documents/', text: 'Statements, speeches, Acts and budgets for citizens.' },
];
export const economy: Entry[] = [
  { label: 'The economy in numbers', path: 'economy/', text: 'Growth, prices, interest rates and reserves.' },
  { label: 'Public debt', path: 'economy/debt/', text: 'How much Ghana owes, and how that has changed.' },
  { label: 'Bond repayments', path: 'economy/bonds/', text: 'What is due to people who hold DDEP bonds and Eurobonds.' },
];
export const about: Entry[] = [
  { label: 'What the ministry does', path: 'about/', text: 'Our job, our vision and our values.' },
  { label: 'Ministers and directors', path: 'about/people/', text: 'The people who lead the ministry.' },
  { label: 'Divisions and agencies', path: 'about/divisions/', text: 'Who does what, and the agencies under the ministry.' },
  { label: 'Work with us', path: 'about/work-with-us/', text: 'Tenders, project proposals and public private partnerships.' },
  { label: 'Right to information', path: 'about/right-to-information/', text: 'How to ask for information the ministry holds.' },
];
export const site: Entry[] = [
  { label: 'Privacy', path: 'privacy/', text: 'What this website collects, and why.' },
  { label: 'Cookies', path: 'cookies/', text: 'The cookies we use, and how to change your choice.' },
  { label: 'Accessibility', path: 'accessibility/', text: 'How easy this website is to use, and how to report a problem.' },
  { label: 'Site map', path: 'site-map/', text: 'Every page on this website.' },
];

/** Amounts are in billions of cedis, unless they say something else. */
export const cedis = (billions: number) => billions >= 1 ? `GH₵ ${billions} billion` : `GH₵ ${Math.round(billions * 1000)} million`;
export const total = { spend: 389.2, income: 323.4, gap: 65.8 };
export const kinds = [
  { label: 'Pay and pensions', value: 104.1, text: 'Wages and salaries are GH₵ 92.6 billion. Pensions, gratuities and social security are GH₵ 11.5 billion.' },
  { label: 'Building and equipment', value: 100.4, text: 'Roads, hospitals, power and machinery. GH₵ 12 billion of it is paid for with money from abroad.' },
  { label: 'Funds set by law', value: 76.5, text: 'Money that goes to funds with one purpose, such as health insurance, GETFund and the District Assemblies Common Fund.' },
  { label: 'Interest on debt', value: 61, text: 'GH₵ 51.5 billion is paid in Ghana and GH₵ 9.5 billion abroad.' },
  { label: 'Energy bills and other costs', value: 17.2, text: 'Mostly shortfalls in paying for electricity, and the cost of building gold reserves through GoldBod.' },
  { label: 'Old unpaid bills', value: 13.9, text: 'GH₵ 4.3 billion of it is for independent power producers.' },
  { label: 'Running costs', value: 13.7, text: 'The goods and services that ministries and agencies use.' },
  { label: 'Social benefits', value: 2.3, text: 'Direct help for people who need it.' },
];
/** What GH₵ 100 of the budget pays for. It adds up to 100. */
export const hundred = [
  { label: 'Pay and pensions', value: 26.7 }, { label: 'Building and equipment', value: 25.8 }, { label: 'Funds set by law', value: 19.7 }, { label: 'Interest on debt', value: 15.7 }, { label: 'Everything else', value: 12.1 },
];
export interface Sector { id: string; title: string; value: number; short: string; text: string; items: [string, number][]; also?: string }
export const sectors: Sector[] = [
  { id: 'education', title: 'Education', value: 48, short: 'Schools, teachers and students', text: 'For the Ministry of Education.', items: [['GETFund, for school buildings', 11.2], ['Better secondary schools and an end to double track', 1.37], ['No Fees Stress, for first-year students', 0.537], ['Free sanitary pads', 0.292], ['Teacher trainee allowances', 0.227], ['BECE exam fees', 0.169], ['Capitation Grant', 0.166], ['Special schools', 0.05]], also: 'The Scholarship Secretariat gets another GH₵ 250 million.' },
  { id: 'health', title: 'Health', value: 40.3, short: 'Hospitals, health insurance and vaccines', text: 'For the Ministry of Health.', items: [['National Health Insurance Scheme', 10.2], ['Start work on 11 new hospitals and centres', 6.8], ['Ghana Medical Trust Fund (MahamaCares)', 2.6], ['Finish the Eastern and Western Regional Hospitals', 1], ['Finish 35 Agenda 111 district hospitals', 1], ['Nursing trainee allowances', 0.434], ['Ambulances', 0.2], ['Vaccines for mothers and children', 0.1], ['Psychiatric hospitals', 0.07], ['Finish La General Hospital', 0.06]] },
  { id: 'roads', title: 'Roads and transport', value: 40, short: 'The Big Push, road repairs and buses', text: 'GH₵ 28 billion for the Big Push, GH₵ 11.3 billion for the Ministry of Roads and Highways and GH₵ 724 million for the Ministry of Transport.', items: [['Big Push roads and bridges', 28], ['Other road building', 7.8], ['Road Maintenance Trust Fund', 3.5], ['More high-occupancy buses', 0.4], ['Railways', 0.174], ['Preparing for a national airline', 0.069]] },
  { id: 'local', title: 'Local government', value: 17.6, short: 'Assemblies, markets and waste', text: 'For local government, chieftaincy and religious affairs.', items: [['District Assemblies Common Fund', 10.8], ['Greater Accra Regional Market (New Agbogbloshie)', 0.685], ['Finish Kejetia Market Phase 2', 0.685], ['Rural housing', 0.5], ['Recycling and compost plants', 0.4], ['Ten landfill sites', 0.2], ['Finish Takoradi Market', 0.2], ['Allowances for assembly members', 0.15]] },
  { id: 'energy', title: 'Energy', value: 16.1, short: 'Power supply and rural electricity', text: 'GH₵ 13 billion to cover shortfalls in paying for electricity, and GH₵ 3.1 billion for the Ministry of Energy and Green Transition.', items: [['Energy sector payment shortfalls', 13], ['Electricity for more communities in six regions', 3]], also: 'Another GH₵ 50 million helps homes that use very little electricity.' },
  { id: 'security', title: 'Security', value: 25.6, short: 'Police, fire service and armed forces', text: 'GH₵ 15.5 billion for the Ministry of the Interior and GH₵ 10.1 billion for the Ministry of Defence.', items: [['Northern border security and new barracks', 1], ['Two patrol ships for the Ghana Navy', 0.405], ['Police housing and the Police Hospital in Accra', 0.4], ['National Identification Authority', 0.171], ['Fire engines and equipment', 0.15], ['Emergency Disaster Management Fund', 0.1], ['Finish Nsawam Remand Prison', 0.1]] },
  { id: 'youth', title: 'Young people and sport', value: 4.3, short: 'Skills, National Service and stadiums', text: 'GH₵ 3.5 billion for youth development and GH₵ 782 million for sports and recreation.', items: [['Youth jobs and skills programmes', 2], ['National Service allowances', 1], ['Ten regional stadiums', 0.6], ['National Youth Authority', 0.2], ['National Entrepreneurship and Innovation Programme', 0.17]] },
  { id: 'farming', title: 'Farming and fishing', value: 3.3, short: 'Machines, fertiliser, silos and fish farms', text: 'GH₵ 2.9 billion for the Ministry of Food and Agriculture and GH₵ 400 million for the Ministry of Fisheries and Aquaculture.', items: [['Machines for Farmer Service Centres', 0.8], ['Fertiliser and certified seeds', 0.515], ['Silos', 0.5], ['Poultry Farm-to-Table', 0.245], ['National Food Buffer Stock Company', 0.2], ['Irrigation', 0.105], ['Fish markets', 0.1], ['Women and youth in fish farming', 0.1], ['Fishing inputs and outboard motors', 0.1]], also: 'The New Economy plan puts more money into farming, on top of this.' },
  { id: 'protection', title: 'Help for families', value: 3.4, short: 'LEAP and school meals', text: 'For the Ministry of Gender, Children and Social Protection.', items: [['School Feeding Programme', 2.1], ['Livelihood Empowerment Against Poverty (LEAP)', 1.1], ['Social Protection Fund', 0.04], ['Domestic Violence Fund', 0.01], ['Child and Human Trafficking Fund', 0.01]] },
  { id: 'homes', title: 'Homes, water and the coast', value: 2.5, short: 'Water supply, housing and sea defences', text: 'For the Ministry of Works, Housing and Water Resources.', items: [['Water for Tamale, Yendi and Damongo', 0.82], ['Housing Fund', 0.5], ['Sea defence projects', 0.5], ['Blekusu Coastal Protection Project', 0.25], ['District Housing Programme', 0.103], ['Other water projects', 0.075]], also: 'Sea defence at Keta gets another GH₵ 685 million, through the environment and science ministry.' },
];
export const income = [
  { label: 'Taxes, not from oil', value: 256.1, text: 'Such as income tax, VAT and import duty.' }, { label: 'Fees and other income', value: 33.5, text: 'Money that is not tax and not from oil, such as fees and charges.' }, { label: 'Oil and gas', value: 15.5, text: 'Ghana\'s share of what the oil fields earn.' },
  { label: 'Other income', value: 15.1, text: 'Transfers from SSNIT for health insurance, and energy sector levies.' }, { label: 'Grants', value: 3.2, text: 'Money from development partners, all for projects.' },
];
export const pillars = [
  { title: 'Steady prices and affordable loans', money: '', text: 'Keep inflation in single digits and debt under control, so that banks can lend to businesses for less.', goals: ['Economic growth of about 8% by 2030', 'Unemployment below 8% by 2030'] },
  { title: 'Commercial farming', money: 'US$ 3 billion', text: 'Grow more rice, sugar, poultry, maize, soya, fish, oil palm and vegetables, and process cocoa in Ghana.', goals: ['Pwalugu Multi-purpose Dam finished by December 2030', 'Commercial rice imports stop by 2030', 'All cocoa processed in Ghana by 2030'] },
  { title: 'Energy', money: 'US$ 2.2 billion', text: 'Build state-owned gas and solar power plants, improve the grid and get ready for nuclear power.', goals: ['First 600 megawatts at Kafodzidzi-Abrobeano by December 2028', '2 million prepaid meters', 'No more emergency power plants by 2030'] },
  { title: 'Minerals', money: 'US$ 1.5 billion', text: 'Refine gold, bauxite, manganese and lithium in Ghana. Build a railway from Takoradi to Nyinahin.', goals: ['All small-scale gold refined in Ghana by December 2028', 'All bauxite and manganese processed in Ghana by the end of 2030'] },
  { title: 'Tourism, culture and creative arts', money: 'US$ 1 billion', text: 'Care for forts and castles, run the Black Star Experience all year and bring more conferences to Ghana.', goals: ['A new convention centre at La Trade Fair', 'A new National Theatre in Kumasi'] },
  { title: 'Textiles and garments', money: 'US$ 1 billion', text: 'Update textile mills, build more garment factories and help designers and dressmakers to sell abroad.', goals: ['Uniforms and hospital textiles for public institutions bought only from Ghanaian makers'] },
  { title: 'Medicines', money: 'US$ 1 billion', text: 'Build medicine-making hubs in the Eastern and Central Regions.', goals: ['60% to 80% of essential medicines made in Ghana by 2030', 'About 20,000 jobs'] },
  { title: 'Technology', money: 'US$ 300 million', text: 'Set up a National Artificial Intelligence Centre, and upgrade rural 2G networks to 4G.', goals: ['The money is spent in 2027 and 2028'] },
];
export const debt = [
  { label: '2021', share: 78.7, stock: 363.4, home: 193.6, abroad: 169.8 }, { label: '2022', share: 73.1, stock: 449, home: 206.2, abroad: 242.9 }, { label: '2023', share: 68.9, stock: 611.8, home: 257.3, abroad: 354.5 },
  { label: '2024', share: 61.6, stock: 728.6, home: 309.8, abroad: 418.8 }, { label: '2025', share: 44.7, stock: 641.1, home: 333.8, abroad: 307.4 }, { label: 'Oct 2026', share: 47.5, stock: 759.3, home: 427.9, abroad: 331.4 },
];
/** October to December 2026. */
export const regions: [string, number][] = [
  ['Greater Accra', 241662181.23], ['Ashanti', 215575033.31], ['Eastern', 139892205.99], ['Central', 98140881.53], ['Volta', 80154414.35], ['Northern', 69107210.33], ['Western', 67248797.52], ['Upper East', 59918956.4],
  ['Bono', 48000952.66], ['Bono East', 45980571.87], ['Upper West', 38143706.73], ['Oti', 34456531.75], ['Western North', 33226617.44], ['Savannah', 29142134.85], ['North East', 24832035.46], ['Ahafo', 22148019.45],
];

export interface Doc { title: string; path: string; size: string; pages?: number; type?: string; note?: string }
export const documents: { id: string; title: string; text?: string; docs: Doc[] }[] = [
  { id: 'y2027', title: '2027 budget', docs: [
    { title: '2027 Budget Speech', path: 'budget-statements/2027-Budget-Speech.pdf', size: '1.6 MB', pages: 55 }, { title: '2027 Budget Statement and Economic Policy', path: 'budget-statements/2027-Budget-Statement-and-Economic-Policy_.pdf', size: '10.7 MB', pages: 317 },
    { title: 'The New Economy, 2027 to 2030', path: 'budget-statements/New-Economy-Document.pdf', size: '7.4 MB', pages: 182 }, { title: '2027 to 2030 Budget Preparation Guidelines', path: 'news/2027-2030-Budget-Preparation-Guidelines.pdf', size: '11.7 MB', pages: 74 }, { title: '2027 Fiscal Strategy Document', path: 'reports/economic/2027-Fiscal-Strategy-Document.pdf', size: '1.3 MB', pages: 51 } ] },
  { id: 'y2026', title: '2026 budget', text: 'The mid-year files are large. Use Wi-Fi if you can.', docs: [
    { title: '2026 Budget Speech', path: 'budget-statements/2026-Budget-Speech.pdf', size: '775 KB', pages: 50 }, { title: '2026 Budget Statement and Economic Policy', path: 'budget-statements/2026-Budget-Statement-and-Economic-Policy.pdf', size: '3.9 MB', pages: 304 },
    { title: 'Appropriation (No. 2) Act, 2025 (Act 1163)', path: 'budget-statements/Appropriation%20%28%20No.%202%29%20Act%2C%202025%20Act%201163_0.pdf', size: '1.2 MB', pages: 20 }, { title: '2026 Mid-Year Fiscal Policy Review Speech', path: 'budget-statements/2026-Mid-Year-Fiscal-Policy-Review-Speech.pdf', size: '38.3 MB', pages: 40 },
    { title: '2026 Mid-Year Fiscal Policy Review', path: 'budget-statements/2026-Mid-Year-Fiscal-Policy-Review.pdf.pdf', size: '39.1 MB', pages: 107 }, { title: '2026 Fiscal Risk Statement', path: 'reports/economic/2026-Fiscal-Risk-Statement.pdf', size: '3.5 MB', pages: 47 } ] },
  { id: 'y2025', title: '2025 budget', docs: [
    { title: '2025 Budget Speech', path: 'budget-statements/2025-Budget-Speech.pdf', size: '914 KB', pages: 71 }, { title: '2025 Budget Statement and Economic Policy', path: 'budget-statements/2025-Budget-Statement-and-Economic-Policy_v5.pdf', size: '4.2 MB', pages: 252 },
    { title: 'Appropriation Act, 2025 (Act 1126)', path: 'budget-statements/Appropriation%20Act%2C%202025%20%28Act%201126%29%20%2B%20Hyperion.pdf', size: '2.2 MB', pages: 20 }, { title: '2025 Mid-Year Fiscal Policy Review', path: 'budget-statements/2025-Mid-Year-Fiscal-Policy-Review.pdf', size: '2.4 MB', pages: 95 } ] },
  { id: 'citizens', title: 'Budgets for citizens', text: 'A short version of each year\'s budget in simple language. The newest one is for 2025. The 2023 one is also in six Ghanaian languages.', docs: [
    { title: '2025 Citizens\' Budget', path: 'basic-page/2025-Citizens-Budget.pdf', size: '2.6 MB', pages: 24 }, { title: '2024 Citizens\' Budget', path: 'basic-page/2024-Citizens-Budget.pdf', size: '2.4 MB', pages: 32 }, { title: '2023 Citizens\' Budget', path: 'basic-page/2023-Citizens-Budget.pdf', size: '2.1 MB', pages: 43 },
    { title: '2023 Citizens\' Budget in Asante Twi', path: 'basic-page/2023-Citizens-Budget_Asante_Twi.pdf', size: '1.9 MB', pages: 52 }, { title: '2023 Citizens\' Budget in Dagbani', path: 'basic-page/2023-Citizens-Budget_Dagbani.pdf', size: '1.7 MB', pages: 45 }, { title: '2023 Citizens\' Budget in Dangme', path: 'basic-page/2023-Citizens-Budget_Dangme.pdf', size: '1.5 MB', pages: 48 },
    { title: '2023 Citizens\' Budget in Ewe', path: 'basic-page/2023-Citizens-Budget_Ewe.pdf', size: '1.6 MB', pages: 51 }, { title: '2023 Citizens\' Budget in Gonja', path: 'basic-page/2023-Citizens-Budget_Gonja.pdf', size: '1.8 MB', pages: 50 }, { title: '2023 Citizens\' Budget in Nzema', path: 'basic-page/2023-Citizens-Budget_Nzema.pdf', size: '1.5 MB', pages: 48 } ] },
];
export const debtDocs: Doc[] = [
  { title: '2025 Annual Public Debt Report', path: 'reports/economic/2025-Annual-Public-Debt-Report.pdf', size: '2.3 MB', pages: 94 }, { title: '2025 to 2028 Medium-Term Debt Management Strategy, short version', path: 'basic-page/2025-2028-MTDS-Abridged.pdf', size: '452 KB', pages: 12 }, { title: '2025 Annual Borrowing and Recovery Plan', path: 'basic-page/2025-Annual-Borrowing-Plan.pdf', size: '2.2 MB', pages: 11 },
];
export const dataDocs: Doc[] = [
  { title: 'Fiscal data, January to July 2026', path: 'fiscal-data/2026-Fiscal-Data-Jan-Jul.xlsx', size: '2 MB', type: 'Excel' }, { title: 'Fiscal data, January to December 2025', path: 'fiscal-data/2025-Fiscal-Data-Jan-Dec_v2.xlsx', size: '408 KB', type: 'Excel' }, { title: 'Fiscal data, January to December 2024', path: 'fiscal-data/2024-Fiscal-Data-Jan-Dec.xlsx', size: '336 KB', type: 'Excel' },
];

export const leaders = [
  { name: 'Dr. Cassiel Ato Forson (MP)', role: 'Minister for Finance', photo: 'forson' }, { name: 'Hon. Thomas Nyarko Ampem', role: 'Deputy Minister for Finance', photo: 'ampem' }, { name: 'Dr. Patrick Nomo', role: 'Chief Director', photo: 'nomo' },
  { name: 'David Klotey Collison', role: 'Coordinating Director (Operations)', photo: 'collison' }, { name: 'Samuel D. Arkhurst', role: 'Coordinating Director (Technical)', photo: 'arkhurst' },
];
/** Divisions as the ministry lists them, with the director where it names one. */
export const divisions: [string, string?][] = [
  ['Budget Office', 'Benjamin Sowah Adjetey'], ['Compliance', 'Ebenezer Baffoe'], ['External Resource Mobilisation', 'Isaac Fraikue'], ['Finance'], ['Financial Sector', 'Louis Kwame Amo'], ['Human Capital and General Administration', 'Cynthia Ayebo Arthur'], ['Policy Coordination, Monitoring and Evaluation', 'Augustus Kwasi Adu'],
  ['Procurement', 'Frank Van Lare'], ['Public Debt Management Office', 'Yaa Asantewa Asante'], ['Public Financial Management Systems', 'Dr. Alex Amankwah-Poku'], ['Public Investment and Asset', 'Anthony S. Dzadzra'], ['Real Sector'], ['Research', 'Nelly Mireku'], ['Revenue Policy', 'Edward Abrokwah'], ['Unclaimed Funds', 'Felix K. Gyamfi'],
];
export const advisers: [string, string?][] = [['Internal Audit', 'Reginald Lamptey Nii-Odartey'], ['Legal', 'Evelyn Amerley Nuno-Amarteifio']];
export const agencies: { title: string; href?: string }[] = [
  { title: 'Ghana Revenue Authority (GRA)', href: 'https://gra.gov.gh/' }, { title: 'Controller and Accountant-General\'s Department', href: 'https://www.cagd.gov.gh/' }, { title: 'Public Procurement Authority (PPA)', href: 'https://www.ppa.gov.gh/' },
  { title: 'Financial Intelligence Centre', href: 'https://fic.gov.gh/' }, { title: 'Institute of Accountancy Training', href: 'https://iat.edu.gh/' }, { title: 'Ghana Infrastructure Investment Fund' },
];
export const partners = [
  { title: 'Bank of Ghana', href: 'https://www.bog.gov.gh/' }, { title: 'National Pensions Regulatory Authority', href: 'https://npra.gov.gh/' }, { title: 'Ghana Cocoa Board (COCOBOD)', href: 'https://cocobod.gh/' },
  { title: 'Securities and Exchange Commission', href: 'https://sec.gov.gh/' }, { title: 'National Lottery Authority', href: 'https://www.nla.com.gh/' },
];

export interface Story { slug: string; title: string; kind: 'News' | 'Press release' | 'Bonds'; date: string; text: string; picture?: 'ceremony' | 'financial-health' | 'assemblies' | 'training'; closed?: string; body: (string | { title: string } | { list: string[] } | { link: string; path: string })[] }
export const stories: Story[] = [
  { slug: 'staff-awards-2026', title: 'Staff honoured at the 2026 awards', kind: 'News', date: '2026-12-26', picture: 'ceremony', text: 'Drivers, technicians, security staff and economists were among those thanked for their work.',
    body: ['The ministry has honoured its best staff and divisions at its 2026 Staff Awards Ceremony. There were seven categories, for professional and sub-professional staff.', { title: 'Who was recognised' }, { list: ['Security personnel, technicians, janitors and drivers', 'Rising stars in each division', 'The most hardworking staff', 'The most responsive secretariat and division', 'Winners of the innovation, special recognition and Minister\'s Special awards'] }, { title: 'What was said' }, 'The Deputy Minister, Thomas Nyarko Ampem, said the ministry\'s results since 2025 came from the commitment of its staff. "It is essential to always appreciate those unseen hands working hard to give us success."', 'The Chief Director, Dr. Patrick Nomo, said that every result is a team effort, and that excellence does not depend on rank. The Head of the Civil Service, Dr. Evans Aggrey Darko, also spoke.'] },
  { slug: 'second-bond-buyback', title: 'Second buyback of February 2027 bonds', kind: 'Bonds', date: '2026-12-23', text: 'Holders could sell their bonds back to government before they fall due. This offer has closed.', closed: 'The auction was open from 24 to 29 December 2026, for payment on 30 December. Bonds that were not sold back fall due on 16 February 2027.',
    body: ['Government offered to buy back more of the Domestic Debt Exchange Programme (DDEP) bonds that fall due on 16 February 2027. This was the second round.', { list: ['Bond: GHGGOG069915', 'Most that government would buy: GH₵ 15,981,745,395', 'Who could take part: anyone who holds the bond. It was voluntary.'] }, 'Holders took part through a primary dealer, such as a bank.', { link: 'See what is due to bondholders', path: 'economy/bonds/' }] },
  { slug: 'first-bond-buyback', title: 'GH₵ 12.89 billion paid in first bond buyback', kind: 'Press release', date: '2026-11-27', text: 'Bondholders who took part were paid in full and in cash, with the interest they were owed.',
    body: ['Government has finished the first round of its voluntary buyback of DDEP bonds due in February 2027. It paid everyone who took part in full and in cash, from the Cedi Sinking Fund.', { list: ['Bonds bought back: GH₵ 12.60 billion', 'Interest paid: GH₵ 289 million', 'Total paid: GH₵ 12.89 billion'] }, 'That is 44.1% of the February 2027 bonds that were still to be paid.', 'Government thanked the bondholders who took part. It said it will meet all its debts in full and on time.', { link: 'See what is due to bondholders', path: 'economy/bonds/' }] },
  { slug: 'financial-health', title: 'New strategy puts financial health first', kind: 'News', date: '2026-11-06', picture: 'financial-health', text: 'More than 8 in 10 adults have a financial account, but only 22% were found to be financially healthy.',
    body: ['Ghana\'s next National Financial Inclusion and Development Strategy, for 2027 to 2031, will focus on whether financial services make people\'s lives better.', 'Work on it began at the ministry, with Her Majesty Queen Máxima of the Netherlands, the United Nations Secretary-General\'s Special Advocate for Financial Health.', { title: 'Why it matters' }, 'More than 8 in 10 adults in Ghana have a financial account, says the World Bank\'s Global Findex 2025. But the 2021 FinScope Survey found that only 22% of adults were financially healthy.', '"We have become good at opening accounts. We must now become better at making accounts improve lives," said the Deputy Minister, Thomas Nyarko Ampem.', { title: 'What the strategy will do' }, { list: ['Make responsible, affordable financial services easier to get', 'Support new digital services', 'Protect consumers better', 'Help people to understand and manage money', 'Set up a Financial Inclusion Council'] }, 'It will pay special attention to women, young people, farmers, informal workers and small businesses. It is expected to start in the first half of 2027.'] },
  { slug: 'assembly-finances', title: 'Review of how all 261 assemblies manage money', kind: 'News', date: '2026-11-06', picture: 'assemblies', text: 'The ministry and the World Bank will look for the causes of weak money management, and how to fix them.',
    body: ['The ministry and the World Bank have started a review of how local assemblies manage public money. It covers all 261 metropolitan, municipal and district assemblies. Ten of them will also have a detailed assessment.', { title: 'What it looks at' }, { list: ['Budgeting', 'Raising revenue', 'Spending', 'Buying goods and services', 'Accountability'] }, 'The Chief Director, Dr. Patrick Nomo, asked the teams to go beyond checklists and find out why problems keep coming back. The value of the work, the Chief Director said, will be in acting on what it finds.', 'Switzerland\'s State Secretariat for Economic Affairs (SECO) also supports the work, with the Inter-Ministerial Coordinating Committee on Decentralisation.', { link: 'See what was sent to the assemblies in your region', path: 'budget/assemblies/' }] },
  { slug: 'revenue-training', title: 'Public bodies trained to forecast their income', kind: 'News', date: '2026-10-05', picture: 'training', text: 'Better forecasts of fees and charges help to make a more realistic budget.',
    body: ['The ministry has trained heads of ministries, departments and agencies to forecast the money they collect themselves, such as fees and charges, for 2027 to 2030.', 'They learned to use the Non-Tax Revenue Management Information System. After the training, each body had two working days to finish its forecast and send it in.', 'Edward Abrokwah, Director of Revenue Policy, asked them to be realistic and to use evidence, because these forecasts affect how well government can plan.', { link: 'See where the money comes from', path: 'budget/income/' }] },
  { slug: 'cocoa-notes', title: 'GH₵ 16.3 billion to pay for cocoa', kind: 'Press release', date: '2026-09-26', text: 'A company owned by COCOBOD is raising money in Ghana to buy cocoa from farmers.',
    body: ['Cocoa Capital PLC, which belongs to the Ghana Cocoa Board (COCOBOD), is raising up to GH₵ 16.3 billion through the Domestic Cocoa Notes Programme.', { list: ['GH₵ 14 billion is to buy cocoa in the 2026/27 season.', 'GH₵ 2.3 billion is to replace older COCOBOD debt.'] }, 'The aim is to buy cocoa on time and to put the cocoa sector on a stronger footing.'] },
  { slug: 'perseus-dividend', title: 'US$ 35 million dividend from Perseus Mining', kind: 'News', date: '2026-09-01', text: 'Government owns 10% of the company. The payment is seven times last year\'s.',
    body: ['The ministry has received a dividend of US$ 35 million, about GH₵ 391 million, from Perseus Mining Ghana Limited. It is for the 10% of the company that government owns.', 'Last year\'s dividend was US$ 5 million. The Board Chairman, Ehunabobrim Prah Agyensaim VI, said the rise came from the company\'s strong performance, careful management and work with government.', 'By 30 June 2026 the company had also paid:', { list: ['about GH₵ 1.7 billion in royalties', 'GH₵ 4.2 billion in corporate income tax and the Growth and Sustainability Levy', 'GH₵ 1.96 billion in PAYE and other taxes'] }] },
  { slug: 'bond-interest-august-2026', title: 'GH₵ 10.8 billion interest paid to bondholders', kind: 'Press release', date: '2026-08-19', text: 'It was the third payment made fully in cash under the Domestic Debt Exchange Programme.',
    body: ['Government has paid GH₵ 10,816,840,318.26 to people and institutions that hold bonds under the Domestic Debt Exchange Programme (DDEP).', 'It was the third interest payment made fully in cash. It was paid in full and on time. The total paid to bondholders since 2025 is now GH₵ 41.36 billion.', { link: 'See what is due next', path: 'economy/bonds/' }] },
];
export const day = (d: string) => new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

/** Other words people may search for, by page. */
const words: Record<string, string> = {
  'budget/': 'budget statement economic policy deficit', 'budget/spending/': `expenditure allocation ministry school hospital shs police ${sectors.map((s) => `${s.title} ${s.items.map((i) => i[0]).join(' ')}`).join(' ')}`, 'budget/income/': 'tax revenue vat e-levy covid levy solar duty income gra', 'budget/new-economy/': `jobs 24-hour economy pillars ${pillars.map((p) => `${p.title} ${p.text}`).join(' ')}`,
  'budget/how-it-is-made/': 'calendar timetable parliament hearings process ideas public input', 'budget/assemblies/': 'dacf common fund district municipal transfers region mmda', 'budget/documents/': 'pdf download appropriation act citizens budget twi ewe dagbani statement speech', 'economy/': 'inflation gdp interest rate treasury bill cedi reserves credit rating data', 'economy/debt/': 'loan borrow owe gdp', 'economy/bonds/': 'ddep coupon eurobond bondholder domestic debt exchange',
  'about/people/': `minister deputy director ${leaders.map((l) => l.name).join(' ')}`, 'about/divisions/': `department directorate ${divisions.flat().join(' ')} ${agencies.map((a) => a.title).join(' ')}`, 'about/work-with-us/': 'procurement tender contract supplier ppp consultant investor bid', 'about/right-to-information/': 'rti act 989 request form', 'about/': 'mandate mission vision functions values',
};
/** Everything the search page can find. */
export const index: (Entry & { kind: string; more?: string })[] = [
  ...budget.map((e) => ({ ...e, kind: 'Budget' })), ...economy.map((e) => ({ ...e, kind: 'Debt and economy' })), ...about.map((e) => ({ ...e, kind: 'About' })),
  { label: 'Help and complaints', path: 'help/', kind: 'Help', text: 'Answers to common questions, how long things take, and how to complain.', more: 'faq tax exemption ngo recruitment job financial clearance biometric registration pension authority letter complain service charter' },
  { label: 'Contact the ministry', path: 'contact/', kind: 'Help', text: 'Phone, email, address and opening hours.', more: 'telephone office visit toll free' },
  ...stories.map((s) => ({ label: s.title, path: `news/${s.slug}/`, text: s.text, kind: s.kind as string })), ...site.map((e) => ({ ...e, kind: 'About this website' })),
].map((e) => ({ more: words[e.path], ...e }));

export const agency: Agency = {
  key: 'finance', name: 'Ministry of Finance', short: 'Ministry of Finance', parent: 'Republic of Ghana', source: 'mofep.gov.gh', mark: arms, tone: 'white', search: true, cookie: 'gs-finance-cookies', problem: 'contact/',
  menu: [{ label: 'Budget', path: 'budget/', links: budget.slice(1) }, { label: 'Debt and economy', path: 'economy/', links: economy.slice(1) }, { label: 'News', path: 'news/' }, { label: 'About', path: 'about/', links: about.slice(1) }, { label: 'Help', path: 'help/' }],
  quick: [{ label: 'Budget documents', path: 'budget/documents/' }, { label: 'Contact', path: 'contact/' }],
  columns: [{ title: 'Budget', links: budget.slice(0, 6) }, { title: 'Debt and economy', links: economy }, { title: 'About', links: [...about.slice(1), { label: 'Help and complaints', path: 'help/' }] }],
  contact: { address: contact.address, digitalAddress: contact.digital, phone: contact.phone, email: contact.email, hours: contact.hours },
  social: [{ label: 'Facebook', href: 'https://web.facebook.com/Ministry-of-Finance-Ghana-177007319050640/' }, { label: 'X', href: 'https://twitter.com/mof_ghana' }],
  legal: site,
};
