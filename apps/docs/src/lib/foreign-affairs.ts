// The content of the Ministry of Foreign Affairs example, in plainer words. mfa.gov.gh was closed for maintenance on 1 January 2027,
// so the facts come from the Ministry's other official websites and notices. Nothing comes from an archived copy. Never fill a gap with a guess.
// - Passports, fees, centres and visa-free countries: passport.mfa.gov.gh, read 1 January 2027. The fees took effect on 13 November 2025, the country list is from 8 September 2026.
// - eVisa: evisa.immigration.gov.gh, read 1 January 2027. Other visas, death abroad, citizenship and police reports: thehague.mfa.gov.gh, read 1 January 2027.
// - Documents, and the Consular Bureau's phone and email: the Ministry's notice of 19 August 2025 (isd.gov.gh and gbcghanaonline.com). The phone number is also in its notice of 26 November 2026.
// - Work abroad: that notice of 26 November 2026, as 3news.com reported it on 27 November 2026.
// - Address and hours: ghana.gov.gh, read 1 January 2027. Missions, in foreign-affairs-missions.json: each mission's own contact page, read 1 January 2027.
// - News: the source and date are with each story. Ministers: ghanamissionun.org and the Ministry's press releases of November 2026.
import { alsoIn, into, type Agency, type Link } from './agency';
import mark from '../assets/site/coat-of-arms.png';
import missionList from './foreign-affairs-missions.json';
export interface Entry extends Link { text: string }

export const passportPortal = 'https://passport.mfa.gov.gh/', visaPortal = 'https://evisa.immigration.gov.gh/', missionVisas = 'https://visa.immigration.gov.gh/';
export const contact = { address: 'No. 5 Agostinho Neto Road, Airport Residential Area, Accra', digitalAddress: 'GA-057-0036', post: 'P.O. Box M53, Accra', hours: 'Monday to Friday, 8am to 5pm', phone: '+233 20 455 2750', email: 'consular@mfa.gov.gh' };
export const passportHelp = { phone: '+233 30 275 4200', email: 'enquiry.passport@mfa.gov.gh', hours: 'Monday to Friday, 8am to 5pm', address: '13 Gamel Abdul Nasser Avenue, Ridge, Accra', digitalAddress: 'GA-143-0235' };
export const visaHelp = { phone: '+233 30 824 9682', email: 'support.evisa@immigration.gov.gh', hours: 'Day and night, every day' };
export const media = { phone: '+233 24 091 3284', email: 'ipab@mfa.gov.gh' };
/** In US dollars, hours and days. The pages in every language read these. */
export const evisa = { cost: 260, hours: 96, within: 90, stay: 60 };
export const certificate = { cost: 'GH₵ 200.00', days: [2, 3] };
/** The other languages, each in a folder such as /fr/, and the pages that they have. The words are in foreign-affairs-words. */
export const translated = ['fr', 'ar', 'pt', 'es'] as const;
export const translatedPages = ['', 'visit/', 'visit/evisa/', 'visit/other-visas/', 'missions/', 'abroad/', 'documents/travel-certificate/', 'contact/', 'cookies/', 'privacy/', 'accessibility/', 'thanks/'];
export const tel = (number: string) => `tel:${number.replaceAll(' ', '')}`;

export interface Mission { region: string; country: string; city: string; kind: string; address?: string; phones?: { number: string; use?: string }[]; emails?: string[]; hours?: string; site?: string }
export const missions = missionList as Mission[];
export const regions = [...new Set(missions.map((m) => m.region))];
export const countries = [...new Set(missions.map((m) => m.country))].sort((a, b) => a.localeCompare(b));

type Section = 'passports' | 'documents' | 'abroad';
export interface Guide {
  slug: string; section: Section; title: string; text: string;
  /** Short facts at the top, such as the cost. */
  facts?: { label: string; value: string }[];
  /** Starts on another official website. */
  go?: { label: string; href: string };
  intro?: string[];
  bring?: string[]; bringTitle?: string;
  steps?: { title: string; text: string }[];
  more?: { title: string; text?: string[]; list?: string[] }[];
  note?: { title: string; text: string; kind?: 'warning' };
  next?: string[];
}
const apply = { label: 'Apply online', href: passportPortal };
const time = { label: 'How long it takes', value: '15 working days for the regular service' }, cost = { label: 'What it costs', value: 'From GH₵ 350.00 in Ghana' }, go = { label: 'Who must go', value: 'The person the passport is for, adults and children' };
const visit = { title: 'Go to your appointment', text: 'Bring the original documents, not only copies. Come 15 minutes early. Staff take your photo and fingerprints.' };
const deliver = { title: 'Get your passport', text: 'In Ghana, it is delivered to your address free of charge, or you can collect it at a post office. Abroad, you collect it, or the mission posts it to you.' };
const pay = { title: 'Pay and choose a date', text: 'You pay through Ghana.gov with mobile money, a card or a bank transfer. Then you choose a centre, a day and a time.' };
const form = 'Your online form, printed and signed', receipt = 'Your payment receipt', card = 'Your Ghana Card', birth = 'Your birth certificate';
export const guides: Guide[] = [
  { slug: 'first-passport', section: 'passports', title: 'Get your first passport', text: 'Apply online, then go to a passport centre once.', go: apply, facts: [cost, time, go],
    bring: [form, birth, card, 'Proof of your profession, if you put one on the form', receipt, 'A prepaid envelope with your address, at some missions abroad'],
    steps: [{ title: 'Create an account', text: 'You need a phone number and an email address that you can open now.' }, { title: 'Fill in the form', text: 'It has five sections. You can save it and finish later.' }, pay, { title: 'Ask your witness to sign', text: 'Print the form. Your witness signs and stamps it.' }, visit, deliver],
    more: [
      { title: 'Two guarantors', text: ['You need two relatives who are 18 or older. They can live in Ghana or abroad. They agree to repay the government if it has to bring you home.'] },
      { title: 'One witness', text: ['Your witness must have known you for at least 2 years, and cannot be one of your guarantors. Choose a professional, such as:'], list: ['a doctor, lawyer or head of a school', 'a senior member of the clergy', 'a senior public servant', 'a senior officer in the police, immigration, customs or fire service', 'a military officer, from captain up'] },
      { title: 'Your photo', text: ['You add a photo to the form, and staff take another one at your appointment.'], list: ['Use a photo from the last 6 months.', 'The background is white.', 'Take off your glasses.', 'Do not wear white to your appointment.'] },
      { title: 'If you have no birth certificate', text: ['People who are 60 or older can bring a statutory declaration instead.'] },
      { title: 'If you have two nationalities', text: ['Also bring your Dual Citizenship Certificate.'] }],
    note: { title: 'You do not need a middleman', text: 'Apply yourself, and pay only through Ghana.gov. A false statement on a passport form can lead to a fine, up to 2 years in prison, or both.', kind: 'warning' }, next: ['passports/fees/', 'passports/centres/'] },
  { slug: 'renew-passport', section: 'passports', title: 'Renew your passport', text: 'For a passport that has run out, or will soon.', go: apply, facts: [cost, time, go],
    bring: [form, 'Your current passport', card, receipt],
    steps: [{ title: 'Sign in or create an account', text: 'Choose renewal when you start the form.' }, { title: 'Fill in the form', text: 'Use the same details as in your current passport. If your name has changed, follow the steps for a change of name.' }, pay, visit, deliver],
    more: [{ title: 'Chip passports', text: ['Ghana has issued passports with a chip since 28 April 2025. You get one when you renew.'] }], next: ['passports/fees/', 'passports/change-of-name/'] },
  { slug: 'lost-passport', section: 'passports', title: 'Replace a lost or stolen passport', text: 'Tell the police first, then apply for a new one.', go: apply, facts: [cost, time, go],
    bring: [form, 'A police report', card, birth, 'A sworn affidavit', 'A copy of the page with your photo, if you have one', receipt],
    steps: [{ title: 'Report it to the police', text: 'Ask for a written report. You need it for your application.' }, { title: 'Swear an affidavit', text: 'It says how you lost the passport.' }, { title: 'Apply online', text: 'Choose lost or stolen when you start the form.' }, pay, visit, deliver],
    note: { title: 'Are you abroad, and need to get home?', text: 'A Ghanaian mission can give you a travel certificate for one journey to Ghana.' }, next: ['documents/travel-certificate/', 'missions/'] },
  { slug: 'damaged-passport', section: 'passports', title: 'Replace a damaged passport', text: 'When pages are torn, wet or hard to read.', go: apply, facts: [cost, time, go],
    bring: [form, 'The damaged passport', card, 'A sworn affidavit', receipt],
    steps: [{ title: 'Swear an affidavit', text: 'It says how the passport was damaged.' }, { title: 'Apply online', text: 'Choose damaged when you start the form.' }, pay, visit, deliver], next: ['passports/fees/', 'passports/centres/'] },
  { slug: 'change-of-name', section: 'passports', title: 'Change the name in your passport', text: 'After a marriage, or a legal change of name.', go: apply, facts: [cost, time, go],
    bring: [form, 'Your current passport', card, receipt], bringTitle: 'What everyone brings',
    more: [{ title: 'If you married', list: ['Your marriage certificate'] }, { title: 'If you changed your name another way', list: ['A deed poll with a red seal', 'The Gazette that shows your new name', 'A sworn affidavit', 'A police clearance, if your whole name has changed'] }],
    steps: [{ title: 'Get the papers that prove the change', text: 'See the lists below.' }, { title: 'Apply online', text: 'Choose change of name when you start the form.' }, pay, visit, deliver], next: ['passports/fees/', 'abroad/police-clearance/'] },
  { slug: 'children', section: 'passports', title: 'Get a passport for a child', text: 'For anyone under 18. A parent or guardian applies.', go: apply, facts: [cost, time, { label: 'Who must go', value: 'The child, with the parents or legal guardian' }],
    bring: [form, 'The child\'s birth certificate', 'A copy of each parent\'s Ghana Card or passport', 'A signed consent form, if one parent cannot come', receipt],
    steps: [{ title: 'Create an account', text: 'Use the parent\'s or guardian\'s phone number and email.' }, { title: 'Choose "minor" on the form', text: 'Then give the details of the child and the guardian.' }, pay, { title: 'Go together', text: 'The child has to be there, even a baby.' }, deliver],
    note: { title: 'When only one parent can come', text: 'The other parent signs a consent form. You can download it from the passport portal. You do not need it when both parents come.' }, next: ['passports/fees/', 'passports/centres/'] },

  { slug: 'legalise', section: 'documents', title: 'Legalise a document', text: 'So that an authority in another country accepts a Ghanaian document.', facts: [{ label: 'What it costs', value: 'GH₵ 200.00 for each service, in cash' }, { label: 'How long it takes', value: '5 working days' }, { label: 'Where', value: 'The Ministry in Accra' }],
    intro: ['The Ministry also calls this attestation.'],
    bring: ['The original document, already verified by the Judicial Service of Ghana', 'A valid ID', 'Cash for the fee'],
    steps: [{ title: 'Go to the Judicial Service first', text: 'It has to verify your original document before the Ministry can.' }, { title: 'Pay at the Ministry', text: 'Pay the officer from the Controller and Accountant-General\'s Department, at the payment point. Get an official receipt.' }, { title: 'Hand in your papers', text: 'Give the receipt, the document and your ID to the Consular and Humanitarian Affairs Bureau.' }, { title: 'Collect your document', text: 'It is ready after 5 working days.' }],
    note: { title: 'Forged documents are a crime', text: 'The Ministry reports forged papers to the police. Do not give your papers or money to anyone who offers to do this for you.', kind: 'warning' }, next: ['documents/travel-certificate/', 'contact/'] },
  { slug: 'travel-certificate', section: 'documents', title: 'Get a travel certificate', text: 'For one urgent journey, when you cannot use a passport.', facts: [{ label: 'What it costs', value: `${certificate.cost} in Accra. Abroad, each mission sets its fee` }, { label: 'How long it takes', value: `${certificate.days.join(' to ')} working days in Accra` }, { label: 'Good for', value: 'One journey. It is not a passport' }],
    bringTitle: 'If you are in Ghana', bring: ['The photo page of your passport, even if the passport has run out', 'Two recent passport photos', 'Your flight booking', 'A signed letter that says why you are travelling'],
    steps: [{ title: 'Ask your airline', text: 'Not every airline accepts a travel certificate.' }, { title: 'Pay at the Ministry', text: 'Pay in cash to the officer from the Controller and Accountant-General\'s Department, and get a receipt.' }, { title: 'Hand in your papers', text: 'Give them to the Consular and Humanitarian Affairs Bureau, with the receipt.' }],
    more: [{ title: 'If you are abroad', text: ['A Ghanaian mission can give you a travel certificate to go home to Ghana. Call the mission first. It tells you the fee and may ask you to come for an interview. Bring:'], list: ['proof that you are Ghanaian', 'recent passport photos', 'proof of your journey'] }], next: ['missions/', 'passports/lost-passport/'] },
  { slug: 'laissez-passer', section: 'documents', title: 'Get a laissez-passer', text: 'For a journey in a vehicle, such as a trip with children.', facts: [{ label: 'What it costs', value: 'GH₵ 200.00, in cash' }, { label: 'How long it takes', value: '2 to 3 working days' }, { label: 'Where', value: 'The Ministry in Accra' }],
    bring: ['A letter that asks for the laissez-passer', 'A letter of consent from the parents', 'The registration number of the vehicle', 'A Ghana Card, or the photo page of a passport', 'The photo page of the driver\'s passport'],
    steps: [{ title: 'Pay at the Ministry', text: 'Pay the officer from the Controller and Accountant-General\'s Department, and get a receipt.' }, { title: 'Hand in your papers', text: 'Give them to the Consular and Humanitarian Affairs Bureau, with the receipt.' }], next: ['documents/travel-certificate/', 'contact/'] },

  { slug: 'work', section: 'abroad', title: 'Before you take a job abroad', text: 'Check the offer, the agency and the contract before you leave Ghana.',
    intro: ['Ghanaian workers have been hurt and exploited in jobs that nobody checked. Say no to an offer if the employer, pay, hours or housing are not clear.'],
    steps: [{ title: 'Check the agency', text: 'It needs a licence from the Ministry of Labour, Jobs and Employment.' }, { title: 'Get a written contract', text: 'Read it, understand it and agree to it before you leave.' }, { title: 'Leave copies at home', text: 'Give someone you trust a copy of your contract, passport and travel papers.' }, { title: 'Keep your own papers', text: 'Hold on to your ID, emergency numbers and a phone that works, at all times.' }, { title: 'Ask before you accept', text: 'The authorities in Ghana can tell you about the country and the work.' }],
    more: [{ title: 'Iraq and Syria', text: ['On 26 November 2026 the Ministry warned people not to take unchecked domestic or informal work in Iraq or Syria. Workers there have reported violence and abuse.', 'Ghana has no embassy in either country. If you are there and need help, call the embassy in Kuwait on +965 6616 2728 or +965 5150 2793, or the Ministry in Accra on +233 20 455 2750.'] }], next: ['missions/', 'abroad/'] },
  { slug: 'death', section: 'abroad', title: 'When someone dies abroad', text: 'How a mission helps the family to bring the person home.',
    intro: ['We are sorry for your loss. Call the nearest Ghanaian mission as soon as you can. It gets the papers that are needed from the government of Ghana.'],
    steps: [{ title: 'Call the mission', text: 'If you are in Ghana, call the Ministry in Accra.' }, { title: 'Choose a licensed funeral home', text: 'It arranges the transport and its own papers.' }, { title: 'Give the mission the papers', text: 'It tells you what else your country asks for.' }],
    bring: ['The death certificate', 'Papers from the funeral home and the medical authority', 'Proof that the person was Ghanaian', 'ID for the next of kin, or for the person who makes the arrangements', 'The transport papers that the airline asks for'], bringTitle: 'Papers you need', next: ['missions/', 'contact/'] },
  { slug: 'police-clearance', section: 'abroad', title: 'Get a police clearance from abroad', text: 'You can apply online, or send someone in Accra.', go: { label: 'Apply to the Ghana Police', href: 'https://eservices.police.gov.gh/' }, facts: [{ label: 'How long it takes', value: 'Usually within 10 working days' }, { label: 'Who can apply', value: 'Ghanaians, and foreigners who stayed in Ghana for 3 months or more' }],
    intro: ['The Ghana Police Service issues the certificate, and sets the fee on its e-Services website.'],
    more: [{ title: 'If someone applies for you', text: ['Choose a relative or friend in Ghana. They go to the CID Headquarters in Accra and fill in CID Form 196. Give them:'], list: ['your personal details', 'your passport details', 'two passport photos', 'a few facts about themselves'] }, { title: 'Your fingerprints', text: ['The police can issue the certificate without your fingerprints when you are not in Ghana.'] }], next: ['missions/', 'documents/legalise/'] },
  { slug: 'citizenship', section: 'abroad', title: 'Get back or give up your citizenship', text: 'You apply through the mission where you live.',
    more: [{ title: 'Get your Ghanaian citizenship back', text: ['You can apply if you lost it when you became a citizen of another country. Give the mission:'], list: ['two filled-in copies of the form', 'two passport photos that are the same', 'a renunciation or naturalisation certificate, or an affidavit from a Ghanaian relative'] },
      { title: 'Give up your Ghanaian citizenship', text: ['Some countries ask for this before you can become a citizen. The Minister for the Interior decides. Start early, and ask the mission for the form and the fee. Give the mission:'], list: ['the form, called a Declaration of Renunciation', 'a letter to the Minister for the Interior', 'your CV, with your parents\' names and address', 'two passport photos', 'your current Ghanaian passport'] }],
    note: { title: 'It is final only with the certificate', text: 'You are still a Ghanaian citizen until the renunciation certificate is issued.' }, next: ['missions/', 'abroad/'] },
];
export const pathOf = (g: Guide) => `${g.section}/${g.slug}/`;
export const of = (section: Section) => guides.filter((g) => g.section === section);
const entry = (g: Guide): Entry => ({ label: g.title, path: pathOf(g), text: g.text });
const pick = (...slugs: string[]) => slugs.map((slug) => entry(guides.find((g) => g.slug === slug)!));

export const fees: [string, string, string][] = [
  ['Regular, 15 working days', 'GH₵ 350.00', 'GH₵ 644.00'], ['Expedited, 7 to 10 working days', 'GH₵ 700.00', 'GH₵ 800.00'], ['Premium, 24 to 48 hours', 'Not offered', 'GH₵ 2,000.00'],
];
export const centres: { region: string; name: string; where: string; gps?: string }[] = [
  { region: 'Ahafo', name: 'Goaso', where: 'Old Ahafo Regional Coordinating Council', gps: 'HA-0056-7386' }, { region: 'Ashanti', name: 'Kumasi', where: 'Guggisberg Road, opposite PWD, Adum' },
  { region: 'Bono', name: 'Sunyani', where: 'Area 4, behind Jubilee Park', gps: 'BS-0044-3036' }, { region: 'Bono East', name: 'Techiman', where: 'Next to the Business Resource Centre, Vatican City Road', gps: 'TT-0001-3876' },
  { region: 'Central', name: 'Cape Coast', where: '0295 Aboom Wells Road', gps: 'CC-006-1433' }, { region: 'Eastern', name: 'Koforidua', where: 'Old PWD Office, SSNIT Office area' },
  { region: 'Greater Accra', name: 'Accra', where: 'Former Ministry of Foreign Affairs building, 2 Urban Close', gps: 'GA-143-9639' }, { region: 'Greater Accra', name: 'Passport Head Office', where: '13 Gamel Abdul Nasser Avenue, Ridge. The premium service is here', gps: 'GA-143-0235' }, { region: 'Greater Accra', name: 'Tema', where: 'Former IRS Office, Community 4' },
  { region: 'North East', name: 'Nalerigu', where: 'With the L.A. Primary "A" School, beside the GCB Bank', gps: 'ME-0840-8850' }, { region: 'Northern', name: 'Tamale', where: 'Police Park (Old Library), State Street', gps: 'NT-0008-5680' },
  { region: 'Oti', name: 'Dambai', where: 'Krachi East District Assembly guest house' }, { region: 'Savannah', name: 'Damongo', where: 'With the Business Resource Centre, opposite the Education Directorate' },
  { region: 'Upper East', name: 'Bolgatanga', where: 'With GCB Bank, Commercial Street', gps: 'UB-003-2648' }, { region: 'Upper West', name: 'Wa', where: 'Regional Education Office, Block C', gps: 'XW-0007-9430' },
  { region: 'Volta', name: 'Ho', where: 'With the Ghana Immigration Service, next to the Volta Regional Coordinating Council', gps: 'VH-0003-0143' }, { region: 'Western', name: 'Takoradi', where: 'Immigration Lane, Western Regional Coordinating Council, Sekondi', gps: 'WS-001-0579' },
  { region: 'Western North', name: 'Sefwi Wiawso', where: 'With the NHIS regional office, Old Adiembra', gps: 'WG-0070-1873' },
];
/** Places where an ordinary Ghanaian passport needs no visa, and for how many days. */
export const visaFree: { title: string; places: [string, number][] }[] = [
  { title: 'West Africa', places: ['Benin', 'Burkina Faso', 'Cape Verde', 'Côte d\'Ivoire', 'Gambia', 'Guinea', 'Guinea-Bissau', 'Liberia', 'Mali', 'Niger', 'Nigeria', 'Senegal', 'Sierra Leone', 'Togo'].map((c) => [c, 90]) },
  { title: 'Rest of Africa', places: [['Eswatini', 90], ['Kenya', 90], ['Lesotho', 90], ['Malawi', 90], ['Mauritius', 90], ['Morocco', 90], ['Mozambique', 90], ['Rwanda', 90], ['São Tomé and Príncipe', 90], ['Seychelles', 90], ['South Africa', 90], ['Tanzania', 90], ['Uganda', 90], ['Zambia', 30], ['Zimbabwe', 90]] },
  { title: 'Caribbean and South America', places: [['Antigua and Barbuda', 90], ['Bahamas', 90], ['Barbados', 90], ['Dominica', 90], ['Grenada', 30], ['Guyana', 90], ['Jamaica', 90], ['St Kitts and Nevis', 90], ['St Vincent and the Grenadines', 90], ['Trinidad and Tobago', 90]] },
  { title: 'Asia', places: [['Maldives', 30], ['Singapore', 90]] },
];
/** Only for service and diplomatic passports, or only for diplomatic ones. */
export const officialOnly = { service: ['Algeria', 'Angola', 'Brazil', 'China', 'Colombia', 'Cuba', 'Equatorial Guinea', 'Germany', 'Hungary', 'India', 'Iran (30 days)', 'Malta', 'Namibia', 'Serbia', 'Sudan', 'Suriname', 'United Arab Emirates', 'Venezuela'], diplomatic: ['Hong Kong', 'Qatar', 'Türkiye'] };

export interface Story { slug: string; date: string; kind: string; title: string; text: string; body: string[]; list?: string[]; after?: string[]; photo?: 'restitution' | 'human-rights'; alt?: string }
export const news: Story[] = [
  // The Ministry's year-end review, as citinewsroom.com and myjoyonline.com reported it on 31 December 2026.
  { slug: 'year-in-review-2026', date: '2026-12-31', kind: 'Ministry', title: 'What the Ministry did in 2026', text: 'Evacuations, lower passport fees, Ghana\'s first eVisa and a United Nations resolution.', body: ['The Ministry has published its review of 2026. It lists 55 results, from help for people in danger abroad to new agreements with other countries.'],
    list: ['6,936 people were brought out of danger, from countries such as Libya, Cambodia, Iraq, Nigeria, Côte d\'Ivoire, Iran and Burkina Faso. Of these, 1,964 came home from South Africa.', '26 Ghanaians were freed from prisons in South Africa, and eight seafarers from detention in Iran.', 'Passport fees went down by 30 per cent. Delivery became free, and every region now has a passport centre.', 'Ghana started its first eVisa.', 'Parliament approved 11 more agreements that let Ghanaians travel without a visa.', 'Ghana signed more than 120 agreements with about 30 countries.'],
    after: ['At the United Nations, 123 countries voted for resolution A/RES/80/250. It calls the transatlantic enslavement of Africans the gravest crime against humanity.', 'People who lost a passport in the 2026 floods could replace it free of charge.', 'President John Dramani Mahama is due to become Chairperson of the African Union on 30 January 2027.'] },
  // Notice of 26 November 2026, reported by 3news.com on 27 November 2026.
  { slug: 'work-in-iraq-and-syria', date: '2026-11-26', kind: 'Travel advice', title: 'Do not take unchecked work in Iraq or Syria', text: 'The Ministry has had many reports of violence and abuse against Ghanaian workers.', body: ['The Ministry warns people not to travel to Iraq or Syria for domestic or informal work that nobody has checked. It has had many reports of violence, bad treatment and abuse of Ghanaian workers there.', 'This is a warning, not a ban. If someone offers you work in either country, first:'], list: ['check that the offer is real, and that the agency has a licence from the Ministry of Labour, Jobs and Employment', 'get a written contract, and understand it before you leave', 'leave copies of your contract, passport and travel papers with someone you trust', 'keep your ID, emergency numbers and a working phone with you', 'ask the authorities for advice before you accept'], after: ['Ghana has no embassy in Baghdad or Damascus. If you are there and need help, call the embassy in Kuwait on +965 6616 2728 or +965 5150 2793. You or your family can also call the Ministry in Accra on +233 20 455 2750.'] },
  // Press release, 11 November 2026, africa-newsroom.com.
  { slug: 'thailand', date: '2026-11-11', kind: 'Diplomacy', title: 'Ghana and Thailand look at trade, jobs and farming', text: 'The Minister received Thailand\'s Ambassador-Designate to Ghana.', body: ['The Minister for Foreign Affairs, Hon. Samuel Okudzeto Ablakwa, has received the Open Letters of Thailand\'s Ambassador-Designate to Ghana, H.E. Thirapath Mongkolnavin, who is based in Abuja.', 'The Minister asked Thailand to think about opening a permanent mission in Ghana. Ghana is also ready to discuss an agreement that would let trained Ghanaians work in Thailand.', 'The Ambassador-Designate named farming as an area with a lot of promise, above all rice. Thailand could share its methods and its knowledge. Thai companies in Ghana already employ many Ghanaians.'] },
  // Press release, 2 November 2026, africa-newsroom.com.
  { slug: 'canada', date: '2026-11-02', kind: 'Diplomacy', title: 'Canada and Ghana agree on five areas of work', text: 'Skills for young people, peacekeeping training and a bank for women.', body: ['The Minister for Foreign Affairs, Hon. Samuel Okudzeto Ablakwa, ended a working visit to Canada with talks with Hon. Randeep Sarai, Canada\'s Secretary of State for International Development. The two countries will:'], list: ['help young people to get skills and jobs, in areas such as digital skills, energy and technical training', 'work more closely at the Kofi Annan International Peacekeeping Training Centre', 'set up Ghana\'s Women\'s Development Bank, with technical support from Canada', 'protect and restore the environment, as Ghana promotes legal and sustainable mining', 'hold a wider dialogue between Africa and Canada in 2027'] },
  // Press release, 2 November 2026, africa-newsroom.com.
  { slug: 'danish-parliament', date: '2026-10-27', kind: 'Diplomacy', title: 'Members of the Danish Parliament visit the Ministry', text: 'They spoke about trade, jobs and the care of Christiansborg Castle.', body: ['The Foreign Policy Committee of the Danish Parliament visited the Deputy Minister for Foreign Affairs, Hon. James Gyakye Quayson, on 27 October 2026. Karsten Hønge, who chairs the committee, led the group.', 'The Deputy Minister spoke of the long history between the two countries, and welcomed Denmark\'s interest in preserving Christiansborg Castle.', 'Ghana wants to make more of its own goods and to create jobs, he said. Turning cocoa beans into chocolate in Ghana is one example. Denmark knows a lot about farming, technology, and wind and solar power.'] },
  // ghanamissionun.org, October 2026.
  { slug: 'human-rights-council', date: '2026-10-13', kind: 'United Nations', title: 'Ghana is elected again to the Human Rights Council', text: 'Ghana won 173 of 181 votes, for 2027 to 2029.', body: ['On 13 October 2026, the General Assembly of the United Nations elected Ghana to the Human Rights Council for three more years. Ghana won 173 of 181 valid votes. The new term began on 1 January 2027.', 'The Council has 47 members. It watches over human rights, and works to prevent mass atrocities.', 'Ghana now has to turn its promises into action, and help to protect the dignity of all people.'], photo: 'human-rights', alt: 'Four people stand beside a banner for Ghana\'s place on the Human Rights Council.' },
  // toronto.mfa.gov.gh, 28 September 2026.
  { slug: 'cuba', date: '2026-09-28', kind: 'Diplomacy', title: 'The Minister meets Cuba\'s Foreign Minister', text: 'They spoke about health, and the sanctions on Cuba.', body: ['The Minister for Foreign Affairs, Hon. Samuel Okudzeto Ablakwa, met Cuba\'s Foreign Minister, Bruno Rodríguez Parrilla, during the 81st United Nations General Assembly in New York.', 'The Minister repeated President Mahama\'s call to lift the sanctions on Cuba without conditions.', 'The two also spoke about their long work together on health. Relief items from Ghana have arrived safely in Cuba.'] },
  // pretoria.mfa.gov.gh, 24 September 2026.
  { slug: 'return-of-cultural-heritage', date: '2026-09-24', kind: 'United Nations', title: 'President Mahama asks for Africa\'s treasures to be returned', text: 'Ghana, France and Germany hosted a meeting in New York.', body: ['Ghana, France and Germany hosted a meeting on the return of cultural property, beside the United Nations General Assembly in New York.', 'President John Dramani Mahama asked countries to move from words to action. He called for permanent ways to return objects, for investment in culture in Africa, and for human remains to be returned without conditions.', '"The story of Africa\'s cultural heritage cannot end with its removal. It must continue with its return," the President said.'], photo: 'restitution', alt: 'President John Dramani Mahama speaks at a glass stand, in front of the flags of Ghana and Germany.' },
  // berlin.mfa.gov.gh, 3 February 2026.
  { slug: 'latvia', date: '2026-02-03', kind: 'Diplomacy', title: 'The Minister visits Latvia', text: 'The welfare of Ghanaians abroad was part of the talks.', body: ['The Minister for Foreign Affairs, Hon. Samuel Okudzeto Ablakwa, made a working visit to Latvia from 1 to 3 February 2026. It was about closer ties between the two countries, and the welfare and dignity of Ghanaians abroad.', 'Ghana\'s Ambassador to Germany, H.E. Prof. Ohene Adjei, also represents Ghana in Latvia, and took part in the visit.'] },
];

export const sections: Record<Section, { title: string; text: string }> = {
  passports: { title: 'Passports', text: 'Get, renew or replace a Ghanaian passport.' }, documents: { title: 'Documents', text: 'Papers from the Ministry in Accra.' }, abroad: { title: 'Help abroad', text: 'For Ghanaians who live, work or travel outside Ghana.' },
};
const passportPages: Entry[] = [{ label: 'Passport fees', path: 'passports/fees/', text: 'What a passport costs, and how long it takes.' }, { label: 'Passport centres', path: 'passports/centres/', text: 'Where to go in Ghana, in all 16 regions.' }, { label: 'Travel without a visa', path: 'passports/visa-free/', text: 'The countries a Ghanaian passport lets you enter.' }];
export const menuOf = (s: Section): Entry[] => [...of(s).map(entry), ...(s === 'passports' ? passportPages : [])];
export const visitPages: Entry[] = [{ label: 'Do you need a visa?', path: 'visit/', text: 'Who can come without a visa, and who has to apply.' }, { label: 'Apply for an eVisa', path: 'visit/evisa/', text: 'For a holiday or a business trip of up to 60 days.' }, { label: 'Visas to study or work', path: 'visit/other-visas/', text: 'You apply through a Ghanaian mission.' }];
export const about: Entry[] = [{ label: 'What we do', path: 'about/', text: 'The Ministry, its bureaus and its missions.' }, { label: 'Ministers', path: 'about/ministers/', text: 'The Minister and the Deputy Minister.' }];
export const legal: Entry[] = [
  { label: 'Privacy', path: 'privacy/', text: 'What this website collects, and why.' }, { label: 'Cookies', path: 'cookies/', text: 'The cookies we use, and how to change your choice.' },
  { label: 'Accessibility', path: 'accessibility/', text: 'How easy this website is to use, and how to report a problem.' }, { label: 'Site map', path: 'site-map/', text: 'Every page on this website.' },
];
const finder: Entry = { label: 'Find an embassy', path: 'missions/', text: 'Ghanaian embassies, high commissions and consulates.' };
export const index: (Entry & { kind: string; more?: string })[] = [
  ...(Object.keys(sections) as Section[]).flatMap((s) => [{ label: sections[s].title, path: `${s}/`, text: sections[s].text, kind: sections[s].title }, ...of(s).map((g) => ({ ...entry(g), kind: sections[s].title, more: [...(g.bring ?? []), ...(g.more ?? []).map((m) => m.title)].join(' ') }))]),
  ...passportPages.map((p) => ({ ...p, kind: 'Passports', more: p.path.includes('fees') ? 'price cost money expedited premium' : p.path.includes('centres') ? centres.map((c) => `${c.name} ${c.region}`).join(' ') : visaFree.flatMap((g) => g.places.map((x) => x[0])).join(' ') })),
  ...visitPages.map((p) => ({ ...p, kind: 'Visit Ghana', more: 'tourist business visa ETA travel authorisation holiday' })),
  { ...finder, kind: 'Embassies', more: missions.map((m) => `${m.country} ${m.city}`).join(' ') + ' consulate high commission' },
  ...about.map((a) => ({ ...a, kind: 'About' })), { label: 'News', path: 'news/', text: 'News and travel advice from the Ministry.', kind: 'News' }, ...news.map((n) => ({ label: n.title, path: `news/${n.slug}/`, text: n.text, kind: 'News' })),
  { label: 'Contact', path: 'contact/', text: 'Call, email or visit the Ministry.', kind: 'Contact', more: 'phone address hours press media' }, ...legal.map((l) => ({ ...l, kind: 'About this website' })),
];
export const agency: Agency = {
  key: 'foreign-affairs', name: 'Ministry of Foreign Affairs', short: 'Ministry of Foreign Affairs', parent: 'Republic of Ghana', source: 'mfa.gov.gh', mark, tone: 'white', search: true, cookie: 'gs-foreign-affairs-cookies', problem: 'contact/',
  also: alsoIn('foreign-affairs', 'en', [...translated], translatedPages),
  menu: [
    { label: 'Passports', path: 'passports/', links: [...pick('first-passport', 'renew-passport', 'lost-passport', 'children'), ...passportPages] },
    { label: 'Documents', path: 'documents/', links: pick('legalise', 'travel-certificate', 'laissez-passer') },
    { label: 'Visit Ghana', path: 'visit/' }, { label: 'Help abroad', path: 'abroad/', links: pick('work', 'death', 'police-clearance', 'citizenship') },
    { label: 'Embassies', path: 'missions/' }, { label: 'News', path: 'news/' },
  ],
  quick: [{ label: 'About', path: 'about/' }, { label: 'Contact', path: 'contact/' }],
  columns: [{ title: 'In Ghana', links: [...pick('first-passport', 'renew-passport'), passportPages[1], ...pick('legalise')] }, { title: 'Outside Ghana', links: [finder, ...pick('travel-certificate', 'work', 'citizenship')] }, { title: 'Coming to Ghana', links: visitPages }],
  contact: { address: contact.address, digitalAddress: contact.digitalAddress, phone: contact.phone, email: contact.email, hours: contact.hours },
  social: [{ label: 'X', href: 'https://x.com/GhanaMFA' }], legal,
};
export const at = into(agency);
