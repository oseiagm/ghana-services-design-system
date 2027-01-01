// Facts for the Ministry of the Interior example. They come from mint.gov.gh, the fees law (L.I. 2512) and the Ghana Immigration Service, read on 1 January 2027.
import arms from '../assets/site/coat-of-arms.png';
import registers from '../assets/interior/registers.json';
import type { Agency, Link } from './agency';
import { url } from './url';
export const at = (path = '') => url(`/examples/interior/${path}`);

export const portal = 'https://e-services.mint.gov.gh/';
export const source = 'https://mint.gov.gh/';
export const contact = { phone: '+233 302 684 421', email: 'info@mint.gov.gh', address: 'Starlets 91 Road, Ministries, Accra', post: 'P. O. Box M42, Accra', digital: 'GA-111-5377' };
export const lines: { id: string; title: string; text: string; phones: string[] }[] = [
  { id: 'desk', title: 'Front desk', text: 'General questions, and help to find the right person.', phones: ['+233 302 684 421', '+233 302 662 688', '+233 302 684 407'] },
  { id: 'migration', title: 'Migration Directorate', text: 'Citizenship, right of abode and immigration.', phones: ['+233 303 956 713'] },
  { id: 'licensing', title: 'Private security licensing', text: 'Licences for security companies.', phones: ['+233 303 956 558'] },
  { id: 'public-affairs', title: 'Public Affairs and Communications Unit', text: 'News, events and questions from the media.', phones: ['+233 303 956 596', '+233 299 015 934', '+233 299 015 352'] },
];
export const tel = (phone: string) => `tel:${phone.replace(/[^+\d]/g, '')}`;

export const emergency: { name: string; number: string; other?: string; text: string }[] = [
  { name: 'Any emergency', number: '112', text: 'Floods, disasters, or when you are not sure who to call.' },
  { name: 'Police', number: '191', other: '18555', text: 'Crime, a threat to life, or anything suspicious.' },
  { name: 'Fire', number: '192', text: 'Fires, and people who are trapped.' },
  { name: 'Ambulance', number: '193', text: 'Someone who is badly hurt or very ill.' },
];

interface Entry { label: string; path: string; text: string }
export type Group = 'citizenship' | 'living' | 'licence' | 'arms';
export const groups: { id: Group; title: string; text: string }[] = [
  { id: 'citizenship', title: 'Citizenship', text: 'Become a citizen, keep two citizenships, or give one up.' },
  { id: 'living', title: 'Live and work in Ghana', text: 'Permits for people from other countries, and for the companies that employ them.' },
  { id: 'licence', title: 'Business licences', text: 'Work that you cannot do without a licence from the Minister.' },
  { id: 'arms', title: 'Controlled goods and transport', text: 'Firearms, explosives, and taking a body out of Ghana.' },
];
export type Fee = [string, string];
export interface Service {
  slug: string; label: string; group: Group; text: string;
  /** Who can apply. */
  who: string[]; whoText?: string;
  need: { title?: string; list: string[] }[];
  steps: { title: string; text: string }[];
  /** fees: amounts. cost: the short answer. */
  fees?: Fee[]; cost: string; time: string;
  how: 'online' | 'office' | 'immigration';
  line?: string; note?: string; words?: string;
  more?: { label: string; href: string };
}
const usd = (n: string) => `US$ ${n}, paid in cedis`;
const migration = '+233 303 956 713';
const immigration = '+233 302 224 445';
const buy = (form: string) => ({ title: 'Buy the form', text: `Get ${form} from the Ministry in Accra. Keep the receipt.` });
const hand = { title: 'Hand in your application', text: 'Bring the form and all your papers to the Ministry. Keep a copy of everything.' };
const wait = (time: string) => ({ title: 'Wait for the decision', text: `${time} The Ministry will contact you if something is missing.` });
const online = { title: 'Apply online', text: 'Go to the e-Services portal. Pay the form fee, fill in the form and add your papers.' };

export const services: Service[] = [
  {
    slug: 'dual-citizenship', label: 'Dual citizenship', group: 'citizenship', how: 'online', line: migration, words: 'two passports nationality diaspora certificate card',
    text: 'Keep your Ghanaian citizenship when you become a citizen of another country.',
    who: ['You are a citizen of Ghana.', 'You have become a citizen of another country.'],
    need: [{ list: ['A recent passport photo with a white background', 'Your naturalisation certificate from the other country', 'The details page of your Ghanaian passport and your foreign passport', 'Your birth certificate', "Your Ghanaian parent's ID, if you were born outside Ghana and have no Ghanaian papers"] }, { title: 'To replace a lost card or certificate', list: ['A recent passport photo with a white background', 'The details page of both passports', 'Your birth certificate', 'A police report', "Your Ghanaian parent's national ID"] }],
    steps: [online, wait('It takes up to 10 working days.'), { title: 'Pay the processing fee', text: 'You pay this part after your application has been processed.' }],
    fees: [['Application form', 'GH₵ 500.00'], ['Processing', usd('100')], ['Replacement', usd('200')]], cost: `GH₵ 500.00 for the form, and ${usd('100')}, for processing`, time: 'Up to 10 working days',
    note: 'A person with two citizenships cannot be a Member of Parliament or Speaker, and cannot hold some other public offices.',
  },
  {
    slug: 'naturalisation', label: 'Naturalisation', group: 'citizenship', how: 'office', line: migration, words: 'become a citizen foreigner form 5',
    text: 'Become a citizen of Ghana after living here lawfully for some years.',
    who: ['You have lived in Ghana for the whole 12 months before you apply.', 'In the 7 years before those 12 months, you lived in Ghana for at least 5 years in total.', 'You are of good character, and two Ghanaians say so in writing. They must be notaries, lawyers or senior public officers.', 'You have never been sentenced to prison.', 'You can speak a Ghanaian language.', 'You have a valid residence permit on the day you apply.'],
    need: [{ list: ['Form 5, the application form', 'Form 14, filled in by your sponsor', 'A copy of your residence permit, or your indefinite residence permit', 'The details page of your passport', 'The indenture of your land or house', 'Four passport photos with a white background'] }],
    steps: [buy('Form 5 and Form 14'), { title: 'Ask two people to vouch for you', text: 'Each one writes to say that you are of good character.' }, hand, wait('It takes about 6 months after a complete application.')],
    fees: [['Citizens of ECOWAS countries', 'GH₵ 15,000.00'], ['Other Africans, and the diaspora', 'GH₵ 25,000.00'], ['Everyone else', usd('25,000')]], cost: 'From GH₵ 15,000.00. It depends on where you are from.', time: 'About 6 months',
  },
  {
    slug: 'registration', label: 'Registration as a citizen', group: 'citizenship', how: 'online', line: migration, words: 'become a citizen form 3',
    text: 'For people who have lived in Ghana for at least 5 years and have close ties here.',
    who: ['You are of good character.', 'You live in Ghana, and have done for at least 5 years.', 'You can speak a Ghanaian language.'],
    need: [{ list: ['Form 3, the application form', 'A copy of your residence permit, or your indefinite residence permit', 'The details page of your passport'] }, { title: 'If you are married to a Ghanaian, also', list: ["The details page of your husband or wife's passport", 'A letter of consent from your husband or wife', 'Your marriage certificate', 'Their naturalisation certificate, if they became Ghanaian that way'] }],
    steps: [online, wait('It takes about 6 months after a complete application.')],
    fees: [['Citizens of ECOWAS countries', 'GH₵ 5,000.00'], ['Other Africans, and the diaspora', 'GH₵ 10,000.00'], ['Everyone else', usd('10,000')]], cost: 'From GH₵ 5,000.00. It depends on where you are from.', time: 'About 6 months',
  },
  {
    slug: 'register-a-spouse', label: 'Register your husband or wife', group: 'citizenship', how: 'office', line: migration, words: 'marriage spouse foreign form 3',
    text: 'Citizenship for someone from another country who is married to a Ghanaian.',
    who: ['You are married to a citizen of Ghana.', 'You live in Ghana, and have done for at least 5 years.', 'You are of good character.', 'You can speak a Ghanaian language.'],
    need: [{ list: ['Form 3, the application form', 'Your marriage certificate', 'A letter of consent from your Ghanaian husband or wife', 'The details page of their passport, and yours', 'A copy of your residence permit, or your indefinite residence permit', 'Their naturalisation certificate, if they became Ghanaian that way'] }],
    steps: [buy('Form 3'), hand, wait('It takes about 6 months after a complete application.')],
    cost: 'Ask the Migration Directorate before you apply', time: 'About 6 months',
  },
  {
    slug: 'register-a-child', label: 'Register a child', group: 'citizenship', how: 'office', line: migration, words: 'minor under 18 form 4',
    text: 'Citizenship for a child under 18 whose parent became Ghanaian.',
    who: ['The child is under 18.', 'A parent is a citizen of Ghana by registration or naturalisation.'],
    need: [{ list: ['Form 4, the application form', 'An application letter', "The child's birth certificate", "A copy of the Ghanaian parent's registration or naturalisation certificate"] }],
    steps: [buy('Form 4'), hand, wait('It takes about 1 month after a complete application.')],
    fees: [['Citizens of ECOWAS countries', 'GH₵ 5,000.00'], ['Other Africans, and the diaspora', 'GH₵ 10,000.00'], ['Everyone else', usd('5,000')]], cost: 'From GH₵ 5,000.00. It depends on where the child is from.', time: 'About 1 month',
  },
  {
    slug: 'give-up-citizenship', label: 'Give up Ghanaian citizenship', group: 'citizenship', how: 'office', line: migration, words: 'renunciation renounce form 13',
    text: 'For people whose new country does not allow two citizenships.',
    who: ['You are a citizen of Ghana.', 'Another country is ready to make you a citizen.'],
    need: [{ list: ['Form 13, and the receipt for it', 'An application letter to the Minister', 'Your CV', 'Two passport photos', 'The details page of your Ghanaian passport', 'A letter from the other country that promises you its citizenship'] }],
    steps: [{ title: 'Buy Form 13', text: 'Get it from the Ministry in Accra, or from a Ghana mission abroad. Keep the receipt.' }, hand, { title: 'Give back your passport', text: 'You hand in your Ghanaian passport before you get the certificate.' }, { title: 'Get your certificate', text: 'It takes about 2 weeks after a complete application.' }],
    fees: [['Renunciation', usd('300')]], cost: usd('300'), time: 'About 2 weeks',
    note: 'If you may want to live in Ghana again, read about right of abode first.', more: { label: 'Right of abode', href: 'services/right-of-abode/' },
  },
  {
    slug: 'right-of-abode', label: 'Right of abode', group: 'living', how: 'immigration', line: immigration, words: 'diaspora return live permanently african descent',
    text: 'Live and work in Ghana for good, without a visa or a permit.',
    who: ['You were Ghanaian, and lost your citizenship when you became a citizen of another country.', 'Or you are a person of African descent in the diaspora.'], whoText: 'One of these must be true.',
    need: [{ title: 'If you were Ghanaian', list: ['The application form, and two passport photos', 'An application letter', 'A letter from two Ghanaians who are notaries, lawyers or senior public officers, with copies of their national ID', 'The details page of your passport, and your residence permit page', 'Papers for any land or house you own', 'Your renunciation certificate', 'A short history of your life', 'Your birth certificate', 'A recent police clearance from Ghana', 'Your non-citizen ID card'] }, { title: 'If you are of African descent', list: ['The application form', 'An application letter from your sponsor or company', 'A letter from two Ghanaians who are notaries, lawyers or senior public officers, with copies of their national ID', "Proof of what you add to Ghana's economy, such as shares, bank statements or jobs for Ghanaians", 'A recent police report from Ghana', 'Your non-citizen ID card', 'Company papers, and tax clearance for the past 6 years', 'A medical report from the Ghana Immigration Service clinic'] }],
    steps: [{ title: 'Apply to the Ghana Immigration Service', text: 'Hand in the form and your papers at its headquarters in Accra.' }, { title: 'It checks your application', text: 'It sends a report to the Ministry.' }, { title: 'The Minister decides', text: 'The President must also approve. This takes up to 6 months after the report.' }],
    cost: 'Ask the Ghana Immigration Service', time: 'Up to 6 months after the checks', more: { label: 'Right of abode at the Ghana Immigration Service', href: 'https://gis.gov.gh/service/right-of-abode/' },
  },
  {
    slug: 'indefinite-residence', label: 'Indefinite residence', group: 'living', how: 'immigration', line: immigration, words: 'permanent residence permit spouse',
    text: 'Stay in Ghana with no end date, and work without a permit.',
    who: ['You are from another country and have lived in Ghana for more than 5 years.', 'Or you are married to a Ghanaian.'], whoText: 'One of these must be true.',
    need: [{ title: 'Everyone', list: ['The application form, and two passport photos', 'An application letter', 'A letter from two Ghanaians who are notaries, lawyers or senior public officers, with copies of their national ID', 'The details page of your passport, and your residence permit page', 'Papers for any land or house you own', 'A recent police report from Ghana', 'Your non-citizen ID card'] }, { title: 'If you work or run a business, also', list: ['Company papers, accounts for the past 3 years, and tax clearance for the past 6 years', 'A medical report from the Ghana Immigration Service clinic'] }, { title: 'If you are married to a Ghanaian, also', list: ['A letter of support from your husband or wife, and a birth certificate', 'Your marriage certificate', "The details page of your husband or wife's passport", 'Your own tax clearance, or proof that your husband or wife supports you'] }],
    steps: [{ title: 'Apply to the Ghana Immigration Service', text: 'Bring two copies of every paper to its headquarters in Accra.' }, { title: 'It checks your application', text: 'It sends a report to the Ministry.' }, { title: 'The Minister decides', text: 'It takes about 4 weeks after a complete application.' }],
    cost: 'Ask the Ghana Immigration Service', time: 'About 4 weeks', more: { label: 'Indefinite residence at the Ghana Immigration Service', href: 'https://gis.gov.gh/service/indefinite-residence-status-generally/' },
  },
  {
    slug: 'work-permit', label: 'Work permit', group: 'living', how: 'immigration', line: immigration, words: 'job employ foreigner residence',
    text: 'For a person from another country who has a job with an organisation in Ghana.',
    who: ['You came into Ghana lawfully.', 'An organisation in Ghana has offered you a job.'],
    need: [{ title: 'About you', list: ['The details page of your passport', 'Your CV, and your education and professional certificates', 'A police report from your home country', 'A medical report from the Ghana Immigration Service clinic in Accra', 'Your marriage certificate, if you are married', 'A letter of support from your husband or wife, if they are Ghanaian', 'Your non-citizen ID card', 'Your last residence permit, if you had one'] }, { title: 'From your employer', list: ['An application letter', 'Your offer letter or contract', 'Company registration papers', 'GIPC registration certificate', 'Tax clearance certificate', "Last year's audited accounts", 'A letter of support, if you will work for the government'] }],
    steps: [{ title: 'Gather the papers', text: 'You and your employer each have a list.' }, { title: 'Apply', text: 'Your employer writes to the Comptroller-General of Immigration.' }, { title: 'Wait for the decision', text: 'It takes about 2 weeks. If your file needs to be looked into, it can take 3 months.' }],
    cost: 'Ask the Ghana Immigration Service', time: 'About 2 weeks', more: { label: 'Work and residence permits at the Ghana Immigration Service', href: 'https://gis.gov.gh/service/work-and-residence-permit-companies/' },
  },
  {
    slug: 'immigrant-quota', label: 'Immigrant quota', group: 'living', how: 'online', line: migration, words: 'company employ foreign workers staff number AG 1',
    text: 'Permission for an organisation to employ a set number of people from other countries.',
    who: ['You run a company, or a religious or voluntary organisation, in Ghana.', 'You need to employ people from other countries.'],
    need: [{ title: 'A new quota', list: ['An application letter', 'The AG 1 form', 'Your certificates of incorporation', 'Tax clearance certificate', 'A bank statement'] }, { title: 'To renew', list: ['15 copies of the vetting form', "Each worker's appointment letter and contract", "Each worker's CV"] }],
    steps: [online, { title: 'The Ghana Immigration Service looks into it', text: 'It checks the organisation and reports to the Ministry.' }, { title: 'Wait for the decision', text: 'A new quota takes about 3 months. To renew takes about 6 weeks.' }],
    fees: [['Application form', 'GH₵ 500.00'], ['Processing, religious and voluntary organisations', usd('100')], ['Processing, companies', usd('500')]], cost: 'GH₵ 500.00 for the form, and a processing fee', time: 'About 3 months. Renewal takes about 6 weeks.',
  },
  {
    slug: 'private-security', label: 'Private security company', group: 'licence', how: 'office', line: '+233 303 956 558', words: 'guards security company licence personality note',
    text: 'You need this licence before you run a security company.',
    who: ['You want to run a security company in Ghana.', 'The company is registered.'],
    need: [{ title: 'A new licence', list: ['The application form and the Personality Note Forms', 'CVs of all directors and shareholders', "The company's regulations or code", 'Certificate of incorporation', 'Proof that you have vetted your staff', 'VAT clearance certificate'] }, { title: 'To renew', list: ['An application letter to the Minister', 'A copy of the licence you have now'] }],
    steps: [{ title: 'Buy the forms', text: 'Get the application form and the Personality Note Forms from the Ministry in Accra.' }, hand, wait('It takes about 6 months after you hand in the Personality Note Forms.'), { title: 'Renew in good time', text: 'Apply 2 months before your licence ends. All licences end on 31 December.' }],
    cost: 'It depends on how many staff you have. Call to ask.', time: 'About 6 months',
    more: { label: 'Check if a company has a licence', href: 'services/check-a-licence/' },
  },
  {
    slug: 'auctioneer', label: 'Auctioneer', group: 'licence', how: 'office', line: '+233 302 684 421', words: 'auction sale mart licence',
    text: 'You need this licence to sell things at auction.',
    who: ['You have worked for 1 year as an apprentice to a licensed auctioneer.', 'You have passed the written exam.'],
    need: [{ title: 'A new licence', list: ['An application letter to the Chairman of the Auctioneers Registration Board', 'Proof of your apprenticeship', 'Company registration papers', 'A signed bond', 'VAT certificate, if you have one'] }, { title: 'To renew', list: ['Tax clearance certificate', 'VAT certificate', "The company's renewal certificate", 'A bond'] }],
    steps: [{ title: 'Take the exam', text: 'The Ghana Auctioneers Association and the Ghana Institution of Surveyors run it together.' }, { title: 'Apply', text: 'Hand in your letter and papers at the Ministry.' }, { title: 'Wait for the decision', text: 'It takes 3 to 6 weeks after a complete application.' }],
    fees: [['New licence', 'GH₵ 7,000.00'], ['Renewal, each year', 'GH₵ 5,000.00']], cost: 'GH₵ 7,000.00 for a new licence', time: '3 to 6 weeks', more: { label: 'Check if an auctioneer has a licence', href: 'services/check-a-licence/#auctioneers' },
  },
  {
    slug: 'key-cutting', label: 'Key cutting', group: 'licence', how: 'office', line: '+233 302 684 421', words: 'locksmith locks keys permit',
    text: 'You need this licence to make locks, repair locks or cut keys.',
    who: ['You want to make or repair locks, or cut keys, as a business.'],
    need: [{ list: ['An application letter to the Minister', 'The Personality Note Form', 'Two recent passport photos', 'Business registration papers'] }],
    steps: [buy('the Personality Note Form'), hand, wait('It takes about 2 months after a complete application.')],
    fees: [['Application form', 'GH₵ 100.00'], ['Licence', 'GH₵ 250.00'], ['Renewal', 'GH₵ 150.00']], cost: 'GH₵ 350.00 for the form and licence', time: 'About 2 months',
    note: 'The law is the Locksmiths (Licensing) Act, 1994 (Act 488).',
  },
  {
    slug: 'explosives', label: 'Explosives', group: 'arms', how: 'office', line: '+233 302 684 421', words: 'import export mining quarry ammonium nitrate',
    text: 'Bring explosives into Ghana or send them out, for example for a mine or a quarry.',
    who: ['You have authority to deal in explosives.'],
    need: [{ list: ['An application letter to the Minister', 'Proof that you have authority to deal in the product', 'The invoice for the product'] }],
    steps: [{ title: 'Write to the Minister', text: 'Say what the product is, how much of it, and what it is for.' }, hand, wait('It takes about 2 months after a complete application.')],
    fees: [['Permit to export', 'GH₵ 5,000.00'], ['Permit to take delivery', 'GH₵ 5,000.00'], ['Permit to import', 'A share of the value on the invoice. Ask for the rate.']], cost: 'GH₵ 5,000.00 to export. To import, a share of the invoice.', time: 'About 2 months',
  },
  {
    slug: 'firearms', label: 'Firearms and ammunition', group: 'arms', how: 'office', line: '+233 302 684 421', words: 'gun pistol weapon import licence',
    text: 'You need permission before you bring a gun or ammunition into Ghana, or send it out.',
    who: ['You want to import one firearm for yourself.', 'Or you deal in arms and ammunition.'], whoText: 'Two kinds of people apply.',
    need: [{ list: ['A letter to the Minister that says what you want to bring in or send out, and why'] }],
    steps: [{ title: 'Call the Ministry first', text: 'Ask for the list of papers for your case. Do this before you buy or ship anything.' }, { title: 'Write to the Minister', text: 'Hand in your letter and papers at the Ministry.' }, { title: 'Wait for the decision', text: 'One firearm takes 21 to 45 working days. Arms and ammunition for trade take about 6 months.' }],
    fees: [['Permit to import and own a pistol', 'GH₵ 5,000.00']], cost: 'GH₵ 5,000.00 for a pistol. For others, call to ask.', time: '21 to 45 working days for one firearm',
    note: 'Never travel with a firearm before you have the permit.',
  },
  {
    slug: 'take-a-body-abroad', label: 'Take a body out of Ghana', group: 'arms', how: 'online', line: '+233 302 684 421', words: 'death funeral remains repatriate exportation dead body',
    text: 'When someone dies in Ghana and will be buried in another country.',
    who: ['You are a relative of the person who died.', 'Or you act for the family.'], whoText: 'Either of these people can apply.',
    need: [],
    steps: [{ title: 'Call the Ministry', text: 'Ask which papers you need for the country you are going to.' }, online, { title: 'Get the clearance', text: 'The Ministry starts when your online application is complete. Ask how long it will take before you book a flight.' }],
    fees: [['To an ECOWAS country', 'GH₵ 350.00'], ['To any other country', 'GH₵ 500.00 or GH₵ 1,000.00. Ask which applies.']], cost: 'From GH₵ 350.00', time: 'Ask when you call',
  },
];
export const serviceLinks: Entry[] = services.map((s) => ({ label: s.label, path: `services/${s.slug}/`, text: s.text }));
export const tools: Entry[] = [
  { label: 'Fees', path: 'services/fees/', text: 'What you pay for citizenship, permits and licences.' },
  { label: 'Check a licence', path: 'services/check-a-licence/', text: 'Look up a security company or an auctioneer by name.' },
];
export const safety: Entry[] = [
  { label: 'Emergency numbers', path: 'safety/', text: 'Who to call for police, fire, ambulance and disasters.' },
  { label: 'Curfews', path: 'safety/curfews/', text: 'Where there is a curfew, and what you cannot do.' },
  { label: 'Floods', path: 'safety/floods/', text: 'What to do when water rises around you.' },
];
export const about: Entry[] = [
  { label: 'What we do', path: 'about/', text: "The Ministry's job, goals and values." },
  { label: 'Leadership', path: 'about/leadership/', text: 'The Minister, the Deputy Minister and the Chief Director.' },
  { label: 'Directorates', path: 'about/directorates/', text: 'The eight teams that do the work of the Ministry.' },
  { label: 'Agencies', path: 'about/agencies/', text: 'Police, prisons, fire, immigration and seven more, with phone numbers.' },
  { label: 'Boards and councils', path: 'about/boards/', text: 'Who has a seat on the bodies that guide the agencies.' },
  { label: 'Past ministers', path: 'about/past-ministers/', text: 'Everyone who has led the Ministry since 1957.' },
];
export const site: Entry[] = [
  { label: 'Privacy', path: 'privacy/', text: 'What this website collects, and why.' },
  { label: 'Cookies', path: 'cookies/', text: 'Choose which cookies we can use.' },
  { label: 'Accessibility', path: 'accessibility/', text: 'How to use this website, and how to report a problem.' },
  { label: 'Terms of use', path: 'terms/', text: 'How you can use the words on this website.' },
  { label: 'Site map', path: 'site-map/', text: 'Every page on this website.' },
];

export const values: [string, string][] = [
  ['Responsive', 'We act on what people need, when they need it.'], ['Reliable', 'We do what we say we will do.'], ['Resourceful', 'We make the most of what we are given.'], ['Impartial', 'We serve every citizen equally.'],
  ['Innovative', 'We look for better ways to protect life and property.'], ['Client-focused', 'People are at the centre of every service.'], ['Gender sensitive', 'We notice that people have different needs.'], ['Disciplined', 'We keep the standards expected of the security services.'],
];
export const goals = ['Make people safer', 'Stop the spread of small arms and light weapons', 'Plan ahead, so that disasters do less harm', 'Run prisons well', 'Manage migration better', 'Make it easier to prove who you are when you use public services', 'Reach more people, and work more efficiently', 'Give people services they are happy with'];
export const people = [{ name: 'Muntaka Mohammed-Mubarak (MP)', role: 'Minister for the Interior' }, { name: 'Ebenezer Okletey Terlabi', role: 'Deputy Minister for the Interior' }, { name: 'Doreen P. Annan', role: 'Acting Chief Director' }];
export const directorates: { title: string; text: string; more?: [string, string][] }[] = [
  { title: 'General Administration', text: 'Looks after staff matters, offices and support services.' },
  { title: 'Human Resource Management and Development', text: 'Plans careers, training and performance across the Ministry and its agencies.' },
  { title: 'Policy Planning, Budgeting, Monitoring and Evaluation', text: 'Writes policy, plans the budget, and checks if projects work.' },
  { title: 'Research, Statistics and Information Management', text: 'Does research, looks after data and computers, and tells the public what the Ministry is doing.' },
  { title: 'Migration', text: 'Leads on migration. It also protects the rights of migrants and refugees.', more: [['Policy and international cooperation', 'Writes migration policy, and works with ECOWAS, the African Union, IOM and UNHCR.'], ['Operations and borders', 'Works on entry, exit, visas and permits, and acts against people smuggling.'], ['Protection and refugees', 'Helps refugees and victims of trafficking, and teaches people how to migrate safely.']] },
  { title: 'Finance', text: 'Manages money, payments and accounts.' },
  { title: 'Procurement and Supply Chain Management', text: 'Makes sure that the Ministry buys fairly, openly and at a good price.' },
  { title: 'Internal Audit', text: 'Checks risks and controls, and advises managers.' },
];
export interface Body { id: string; name: string; short: string; group: 'safe' | 'border' | 'rules'; text: string; head: string; phones: string[]; email: string; site?: string; call?: string }
export const bodies: Body[] = [
  { id: 'police', name: 'Ghana Police Service', short: 'GPS', group: 'safe', text: 'Keeps law and order across the country.', head: 'Inspector-General of Police', phones: ['+233 302 773 906', '+233 302 787 373', '+233 302 777 428'], email: 'hq.pro@police.gov.gh', site: 'https://police.gov.gh', call: '191' },
  { id: 'fire', name: 'Ghana National Fire Service', short: 'GNFS', group: 'safe', text: 'Prevents and fights fires, and rescues people.', head: 'Chief Fire Officer', phones: ['+233 299 340 383'], email: 'info@gnfs.gov.gh', site: 'https://www.gnfs.gov.gh/', call: '192' },
  { id: 'nadmo', name: 'National Disaster Management Organisation', short: 'NADMO', group: 'safe', text: 'Manages disasters and similar emergencies.', head: 'Director-General', phones: ['+233 302 964 882', '+233 302 964 884'], email: 'info@nadmo.gov.gh', site: 'https://nadmo.gov.gh', call: '112' },
  { id: 'prisons', name: 'Ghana Prisons Service', short: 'PS', group: 'safe', text: 'Keeps people who are sent to prison in safe custody.', head: 'Director-General of Prisons', phones: ['+233 302 777 830', '+233 302 777 052', '+233 302 760 093'], email: 'info@ghanaprisons.gov.gh', site: 'https://ghanaprisons.gov.gh' },
  { id: 'immigration', name: 'Ghana Immigration Service', short: 'GIS', group: 'border', text: 'Looks after borders, visas and permits.', head: 'Comptroller-General', phones: ['+233 302 224 445', '+233 302 213 401', '+233 302 258 250'], email: 'info@immigration.gov.gh', site: 'https://gis.gov.gh' },
  { id: 'identification', name: 'National Identification Authority', short: 'NIA', group: 'border', text: 'Issues the Ghana Card.', head: 'Executive Secretary', phones: ['+233 302 999 306', '+233 302 999 307', '+233 549 889 525'], email: 'info@nia.gov.gh', site: 'https://nia.gov.gh' },
  { id: 'refugees', name: 'Ghana Refugee Board', short: 'GRB', group: 'border', text: 'Decides who gets refugee status in Ghana.', head: 'Executive Secretary', phones: ['+233 303 708 502', '+233 303 708 503', '+233 302 784 372'], email: 'info@grb.gov.gh', site: 'https://www.grb.gov.gh' },
  { id: 'narcotics', name: 'Narcotics Control Commission', short: 'NACOC', group: 'rules', text: 'Controls narcotic drugs.', head: 'Director-General', phones: ['+233 302 761 028', '+233 302 761 065'], email: 'odg@ncc.gov.gh', site: 'https://ncc.gov.gh/' },
  { id: 'small-arms', name: 'National Commission on Small Arms and Light Weapons', short: 'NACSA', group: 'rules', text: 'Advises on who can own small arms, and works to stop illegal ones.', head: 'Executive Secretary', phones: ['+233 302 669 071', '+233 302 687 409', '+233 302 687 410'], email: 'info@smallarmscommission.gov.gh' },
  { id: 'gaming', name: 'Gaming Commission of Ghana', short: 'GCG', group: 'rules', text: 'Regulates games of chance, such as betting and casinos.', head: 'Commissioner', phones: ['+233 274 698 935', '+233 540 132 100'], email: 'info@gamingcommission.gov.gh', site: 'https://www.gamingcommission.gov.gh' },
  { id: 'peace', name: 'National Peace Council', short: 'NPC', group: 'rules', text: 'An independent body that works for peace across Ghana.', head: 'Executive Secretary', phones: ['+233 302 919 308', '+233 299 015 959'], email: 'info@peacecouncil.gov.gh', site: 'https://www.peacecouncil.gov.gh' },
];
export const register = registers as unknown as { checked: string; security: [string, string][]; auctioneers: [string, string][] };

/** day: the date of the holiday. off: the day people stay at home, when it is another day. */
export const holidays: { name: string; day?: string; off?: string; text?: string }[] = [
  { name: "New Year's Day", day: '2027-01-01' }, { name: 'Constitution Day', day: '2027-01-07', off: '2027-01-08' }, { name: 'Independence Day', day: '2027-03-06', off: '2027-03-08' },
  { name: 'Eid-ul-Fitr' }, { name: 'Shaqq Day', text: 'The day after Eid-ul-Fitr' },
  { name: 'Good Friday', day: '2027-03-26' }, { name: 'Easter Monday', day: '2027-03-29' }, { name: 'Labour Day', day: '2027-05-01', off: '2027-05-03' }, { name: 'Eid-ul-Adha' },
  { name: 'Republic Day', day: '2027-07-01', off: '2027-07-02' }, { name: "Founder's Day", day: '2027-09-21', off: '2027-09-24' }, { name: "Farmers' Day", day: '2027-12-03' },
  { name: 'Christmas Day', day: '2027-12-25', off: '2027-12-24' }, { name: 'Boxing Day', day: '2027-12-26', off: '2027-12-27' },
];
export const say = (day: string, how: Intl.DateTimeFormatOptions = { weekday: 'long', day: 'numeric', month: 'long' }) => new Date(day).toLocaleDateString('en-GB', { ...how, timeZone: 'UTC' }).replace(',', '');

export interface Story { slug: string; title: string; date: string; kind: 'Notice' | 'News'; text: string; body: string[] }
export const stories: Story[] = [
  { slug: 'january-holidays', title: 'Friday 8 January 2027 is a public holiday', date: '2026-12-29', kind: 'Notice', text: 'Constitution Day falls on a Thursday this year, so the day off moves to Friday.', body: [
    "Friday 1 January 2027 is New Year's Day, and Thursday 7 January 2027 is Constitution Day. Both are statutory public holidays.",
    'Because 7 January falls on a Thursday, the President has declared Friday 8 January 2027 a public holiday. It should be observed across the country.',
    'The President did this by Executive Instrument, under section 2 of the Public Holidays and Commemorative Days Act (Act 601), as amended.',
    'Signed by Muntaka Mohammed-Mubarak (MP), Minister for the Interior, on 29 December 2026.'] },
  { slug: 'ahmadiyya-convention', title: "Minister calls the Ahmadiyya Mission a true partner in Ghana's development", date: '2026-12-25', kind: 'News', text: "The Minister spoke to more than 40,000 people at the Mission's 94th national convention.", body: [
    "The Minister for the Interior, Muntaka Mohammed-Mubarak, has praised the Ahmadiyya Muslim Mission for its work in education, health, agriculture and peacebuilding. He called it a true and consistent partner in Ghana's development.",
    "The Minister was Guest of Honour at the Mission's 94th National Annual Convention at Bagh-e-Ahmad, Pomadze, near Winneba Junction. More than 40,000 people were there. The Mission has been in Ghana for 105 years.",
    "The convention met on Christmas Day. The Minister said this was a powerful symbol of Ghana's religious tolerance, with Muslims praying for peace while Christians celebrated the birth of Jesus Christ.",
    'The Mission has set up more than 500 schools and colleges, and hospitals in Asokore, Kokofu, Techiman, Agona Swedru, Kaleo, Daboase and Mim.',
    'The Minister asked young people to stay away from drugs, violence, extremism, cybercrime and galamsey, and to choose education, skills and service.'] },
  { slug: 'bunkpurugu-curfew', title: 'Curfew in Bunkpurugu from 6 pm to 6 am', date: '2026-12-24', kind: 'Notice', text: 'The curfew covers Bunkpurugu and the area around it, in the North East Region.', body: [
    'The Minister for the Interior has imposed a curfew on Bunkpurugu Township and its environs in the North East Region. It runs from 6 pm to 6 am, and started at once.',
    'Nobody in the area may carry arms, ammunition or any offensive weapon. Anyone found with arms or ammunition will be arrested and prosecuted.',
    'Government asks chiefs, elders, opinion leaders, young people and everyone in the area to show restraint, and to use peaceful means to settle their differences.',
    'The Minister acted on the advice of the National Security Council, by Executive Instrument. The notice was signed on 24 December 2026.'] },
  { slug: 'staff-awards', title: 'Minister thanks staff at end-of-year awards', date: '2026-12-23', kind: 'News', text: 'The security services received 281 pickups, 40 armoured vehicles and other equipment.', body: [
    "The Minister for the Interior, Muntaka Mohammed-Mubarak, has thanked the Ministry's staff for their sacrifice, loyalty and dedication. He was speaking at the end-of-year awards at the Ministry in Accra.",
    'The awards follow a new Staff Awards and Recognition Policy. It sets out a fair and open way to reward staff for good work, when they retire, and after death.',
    "The Minister listed what had been done, including regular training for staff and the completion of the Ministry's new office building.",
    'Government has also given the Ministry and its agencies 281 pickups, 19 buses, 40 armoured vehicles, 152 motorbikes and 4 marine boats. They went to services including the Police, Prisons, Fire, Immigration and the Narcotics Control Commission.',
    'The Minister asked the public to avoid drunk and reckless driving, drug abuse and violence during the holidays.',
    'The Chief Director, Doreen Annan, said that 2027 would be better than 2026.'] },
];

export const index: (Entry & { kind: string; more?: string })[] = [
  ...safety.map((s) => ({ ...s, kind: 'Safety', more: 'call help danger 112 191 192 193 18555 nadmo' })),
  ...services.map((s) => ({ label: s.label, path: `services/${s.slug}/`, text: s.text, kind: 'Service', more: s.words })),
  ...tools.map((s) => ({ ...s, kind: 'Service', more: 'cost price money register company' })),
  { label: 'Public holidays', path: 'holidays/', text: 'Every holiday in 2027, and the day you get off.', kind: 'Calendar', more: 'day off eid christmas easter constitution independence' },
  ...about.map((s) => ({ ...s, kind: 'About', more: s.path === 'about/agencies/' ? bodies.map((b) => `${b.name} ${b.short}`).join(' ') : undefined })),
  ...stories.map((s) => ({ label: s.title, path: `news/${s.slug}/`, text: s.text, kind: s.kind })),
  { label: 'Contact the Ministry', path: 'contact/', text: 'Phone numbers, email and address.', kind: 'Help', more: 'telephone office visit complaint' },
  { label: 'Right to information', path: 'right-to-information/', text: 'Ask the Ministry for information it holds.', kind: 'Help', more: 'rti request act 989' },
  { label: 'Make a complaint', path: 'complaints/', text: 'Tell us about a service, or about how an officer behaved.', kind: 'Help', more: 'report bribe corruption anonymous' },
  ...site.map((s) => ({ ...s, kind: 'About this website' })),
];

const some = (...slugs: string[]): Link[] => slugs.map((s) => serviceLinks.find((l) => l.path === `services/${s}/`)!);
export const agency: Agency = {
  key: 'interior', name: 'Ministry of the Interior', short: 'Ministry of the Interior', parent: 'Republic of Ghana', source: 'mint.gov.gh', mark: arms, tone: 'green', search: true, cookie: 'gs-interior-cookies', problem: 'contact/',
  menu: [
    { label: 'Services', path: 'services/', links: [...groups.map((g) => ({ label: g.title, path: `services/#${g.id}` })), ...tools] },
    { label: 'Stay safe', path: 'safety/', links: safety },
    { label: 'Holidays', path: 'holidays/' },
    { label: 'News', path: 'news/' },
    { label: 'About', path: 'about/', links: about },
  ],
  quick: [{ label: 'Emergency numbers', path: 'safety/' }, { label: 'Contact', path: 'contact/' }],
  columns: [
    { title: 'Services', links: [...some('dual-citizenship', 'naturalisation', 'work-permit', 'private-security'), ...tools] },
    { title: 'Stay safe', links: [...safety, { label: 'Public holidays', path: 'holidays/' }] },
    { title: 'Ministry', links: [...about.slice(0, 4), { label: 'Right to information', path: 'right-to-information/' }, { label: 'Make a complaint', path: 'complaints/' }] },
  ],
  contact: { address: `${contact.address}. ${contact.post}`, digitalAddress: contact.digital, phone: contact.phone, email: contact.email },
  social: [{ label: 'Facebook', href: 'https://www.facebook.com/mintergh/' }, { label: 'X', href: 'https://x.com/MinterGh' }],
  legal: site,
};
