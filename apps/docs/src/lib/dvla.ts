// The content of the DVLA example. Facts come from dvla.gov.gh, read on 1 January 2027, and are put in plainer words.
// The lists of schools, eye centres and testing stations are in dvla-places.json. Never fill a gap with a guess.
import { into, type Agency, type Link } from './agency';
import mark from '../assets/dvla/mark.png';
export interface Entry extends Link { text: string }
export const online = 'https://online.dvla.gov.gh/';
export const contact = { address: 'Jawaharlal Nehru Road, Cantonments, Accra', digitalAddress: 'GA-037-0248', phone: '030 274 6760', free: '0800 160 160', email: 'info@dvla.gov.gh', hours: 'Monday to Friday, 8am to 5pm', complaints: 'complaints@dvla.gov.gh', whatsapp: ['020 322 6006', '055 745 6292'] };

export interface Service {
  slug: string; group: 'drivers' | 'vehicles'; title: string; text: string;
  /** Who can use it, when there is a rule. */
  who?: string[];
  bring: string[]; steps: string[];
  /** What it costs, from the fee list. */
  fee?: string; note?: string; result?: string;
  /** Starts on the online portal. */
  online?: boolean;
}
const card = 'Your valid Ghana Card', regular = 'This is the regular price. Premium services cost more.';
export const services: Service[] = [
  { slug: 'learners-licence', group: 'drivers', title: 'Get a learner\'s licence', text: 'You need one before you learn to drive on the road.', online: true,
    who: ['You are 18 or older, for licence A or B.', 'You are 21 or older, for licence E.', 'You can read English, or understand Dagbani, Ewe, Ga, Hausa, Nzema or Twi.', 'You can use a computer mouse or a touchscreen to answer questions.'],
    bring: [card, 'The invoice from your online application'],
    steps: ['Apply online, and get your invoice.', 'Take your Ghana Card and invoice to a DVLA office. You have to go yourself.', 'Pay the fee.', 'Have a physical examination.', 'Have an eye test at an approved eye centre.', 'Have your photo and fingerprints taken.'], result: 'You get proof of your learner\'s permit, an L-plate, the syllabus and the Highway Code.' },
  { slug: 'drivers-licence', group: 'drivers', title: 'Get a driver\'s licence', text: 'Your full licence, after your training and two tests.', online: true,
    who: ['You have trained with a certified driving school.'], bring: ['Proof of your training', 'Your learner\'s permit'],
    steps: ['Show proof that you trained with a certified driving school.', 'Book and take the theory test. You can ask for an oral test.', 'Book and take the driving test, in real traffic.', 'Get your temporary licence and your P-plate.', 'Collect your licence on the date you are given.'], fee: 'GH₵ 642.25 for a new licence B, stages 1 and 2' },
  { slug: 'renew-licence', group: 'drivers', title: 'Renew your driver\'s licence', text: 'Start online, then have an eye test.', online: true,
    bring: ['Your current licence', 'The invoice from your online form'], steps: ['Fill in the form online, and get your invoice.', 'Take your licence to any DVLA office. You have to go yourself.', 'Pay the fee.', 'Have an eye test, and get the result.'], result: 'You get a renewal sticker on your licence.', note: 'Your invoice shows the fee. You may pay more if you renew late.' },
  { slug: 'international-permit', group: 'drivers', title: 'Get an international driving permit', text: 'For driving in another country. It lasts 1 year.', online: true,
    bring: ['Your driver\'s licence, temporary or actual', 'Two recent passport photos'], steps: ['Fill in the form online, and get your invoice.', 'Pay the fee, and keep the receipt.', 'Show your licence at a DVLA office. You have to go yourself.', 'Take a road signs and markings test, if you are asked to.'], result: 'You get a permit that is valid for 1 year from the day it is issued.' },
  { slug: 'foreign-licence', group: 'drivers', title: 'Change a foreign licence to a Ghanaian one', text: 'For people who already drive with a licence from another country.',
    bring: ['Your valid foreign licence, and a copy', 'A letter or driving record from the office that issued it, or from its embassy or high commission'],
    steps: ['Pay the fee, and keep the receipt.', 'Take a road signs and markings test, if you are asked to.', 'Get a temporary licence, or your actual licence if you use the instant service.', 'Collect your licence on the date you are given.'], fee: 'GH₵ 636.25',
    note: 'If you are not Ghanaian, also bring your Non-Citizen ID card, a permit to stay in Ghana for at least a year, and a letter from your sponsor or employer. Papers in another language need an English translation from the Ghana Institute of Languages, the consulate of your country, a state university or Alliance Française d\'Accra.' },
  { slug: 'upgrade-licence', group: 'drivers', title: 'Upgrade your driver\'s licence', text: 'Move to a class that lets you drive larger vehicles.', online: true,
    who: ['You have had a valid Ghanaian licence for at least 2 years.'], bring: ['Your driver\'s licence', 'Your online form and invoice'],
    steps: ['Fill in the form online, and pay.', 'Show your receipt and documents at a DVLA office.', 'Take the theory test on the date you are given.', 'If you pass, take the driving test in traffic on the date you are given.', 'Get a temporary licence, and collect the actual one on the date you are given.'], fee: 'GH₵ 610.25' },
  { slug: 'damaged-licence', group: 'drivers', title: 'Replace an old or damaged licence', text: 'When your licence is worn out or hard to read.', online: true,
    bring: [card, 'The old or damaged licence', 'Your eye test result'], steps: ['Fill in the form online, and get your invoice.', 'Pay, and take your receipt and documents to a DVLA office. You have to go yourself.', 'Have an eye test, and any other test DVLA asks for.', 'Get a temporary licence, and collect the new one on the date you are given.'], fee: 'GH₵ 241.25, or more if your licence has run out' },
  { slug: 'lost-licence', group: 'drivers', title: 'Replace a lost licence', text: 'Report it to the police first.', online: true,
    bring: [card, 'A police extract', 'Your eye test result'], steps: ['Report the loss to the police, and get a police extract.', 'Fill in the form online, and get your invoice.', 'Pay the fee.', 'Show your Ghana Card and police extract at a DVLA office. You have to go yourself.', 'Have an eye test, and any other test DVLA asks for.', 'Get a temporary licence, and collect the new one on the date you are given.'], fee: 'GH₵ 394.25' },
  { slug: 'change-details', group: 'drivers', title: 'Change the details on your licence', text: 'Such as your name.', online: true,
    bring: ['The Gazette that shows the change', 'Your online form and invoice', 'Your payment receipt'], steps: ['Fill in the form online, and pay.', 'Take your documents to a DVLA office to be checked.', 'Get a temporary licence, and collect the new one on the date you are given.'] },
  { slug: 'proficiency-test', group: 'drivers', title: 'Test a driver\'s skills', text: 'For employers and others who want DVLA to test a driver.', online: true,
    bring: ['A formal request', 'A copy of the driver\'s licence', 'Your payment receipt'], steps: ['Fill in the form online, and pay.', 'Send your request with a copy of the licence.', 'DVLA checks the licence and sets a date.', 'The driver takes a road signs and markings test, and a driving test in traffic.'], result: 'DVLA sends you a report.' },

  { slug: 'roadworthy-certificate', group: 'vehicles', title: 'Get a roadworthy certificate', text: 'Proof that your vehicle is safe to drive.',
    bring: ['The vehicle', 'The vehicle registration certificate (VRC)', 'The vehicle\'s documents'], steps: ['Take the vehicle and VRC to a private vehicle testing station.', 'The station checks the vehicle.', 'Pay the road use fee.'], result: 'If the vehicle passes, you get a roadworthy sticker.', fee: 'From GH₵ 58.00 for a small motorcycle to GH₵ 171.00 for a private bus or coach', note: 'You can renew from one month before it runs out. You may pay more if you renew late, unless you can show that the vehicle was off the road.' },
  { slug: 'register', group: 'vehicles', title: 'Register a vehicle', text: 'For a vehicle that has just come into the country or been bought new.',
    bring: ['The vehicle', 'The original customs documents', 'An inspection report from a private vehicle testing station', 'Two recent passport photos', card],
    steps: ['Take the vehicle and its customs documents to a testing station, and get an inspection report.', 'Take the vehicle and all documents to a DVLA registration centre.', 'Staff check the documents and that you own the vehicle.', 'Get an invoice, and pay. The fee depends on the engine size or weight.', 'Have your photo and fingerprints taken.'],
    result: 'You get a certificate of title, a registration smart card, number plates, a VRC and a roadworthy sticker.',
    note: 'If someone does this for you, they need a letter from you that gives them permission, their own Ghana Card and two passport photos of themselves.' },
  { slug: 'change-of-owner', group: 'vehicles', title: 'Change the owner of a vehicle', text: 'When a vehicle is sold or given away. Both people must be there.',
    bring: ['A signed letter from the present owner, asking for the transfer', 'The vehicle and its documents', 'Two recent colour passport photos of the seller and of the buyer', 'Valid national ID for both'], steps: ['Show the transfer letter at a DVLA office.', 'Staff inspect the vehicle and check who owns it.', 'If the transfer is approved, get an invoice and pay.', 'The new owner has their photo and fingerprints taken.'], result: 'The new owner gets a certificate of title, a VRC and a roadworthy sticker.' },
  { slug: 'personal-number', group: 'vehicles', title: 'Get a personal number plate', text: 'A number you choose, of up to 6 characters.',
    bring: ['Everything you need to register a vehicle', 'A letter with the number you want, the chassis number and the present registration number', 'The vehicle registration certificate (VRC)', card], steps: ['Write a letter that says which number you want.', 'Take it to a DVLA office with your documents and the vehicle.', 'Get an invoice, and pay.'], result: 'You get your new number plates.' },
  { slug: 'change-of-use', group: 'vehicles', title: 'Change between private and commercial use', text: 'You need new number plates when you change how you use a vehicle.',
    bring: ['A letter asking for the change', 'The vehicle', 'The owner\'s valid Ghana Card'], steps: ['Show your letter at a DVLA office.', 'Staff check who owns the vehicle, then inspect and drive it.', 'Get an invoice, and pay.', 'Hand in your present number plates.'], result: 'You get new number plates, changed documents, a VRC and a roadworthy sticker.' },
  { slug: 'conversion', group: 'vehicles', title: 'Change the build of a vehicle', text: 'Such as moving the steering from right to left.',
    bring: ['A letter with the owner\'s name and address, the chassis number and the registration number', 'The vehicle', card, 'A request from Customs, if the steering is on the right'], steps: ['Show your letter at a DVLA office.', 'Staff check who owns the vehicle.', 'They inspect and drive it, to see if the change is suitable.'] },
  { slug: 'change-records', group: 'vehicles', title: 'Correct a vehicle\'s records', text: 'When something on the vehicle\'s documents has changed or is wrong.',
    bring: ['A letter asking for the change', 'The vehicle and its documents', 'The roadworthy certificate or sticker'], steps: ['Take your letter to a DVLA office.', 'Staff inspect the vehicle and check who owns it.', 'Get an invoice, and pay.'], result: 'You get changed documents, a VRC and a roadworthy sticker.', fee: 'GH₵ 228.25', note: regular },
  { slug: 'international-vehicle-permit', group: 'vehicles', title: 'Get an international vehicle permit', text: 'For taking a vehicle to another country.',
    bring: ['The vehicle', 'The vehicle\'s registration document', 'A valid roadworthy certificate', card, 'Your old permit, if you have one'], steps: ['Take the vehicle and documents to a DVLA office.', 'Staff check the vehicle and its documents.', 'If it is approved, get an invoice and pay.', 'Fill in the form.'], result: 'You get the permit.' },
  { slug: 'lay-off', group: 'vehicles', title: 'Take a vehicle off the road', text: 'Tell DVLA that you will not use a vehicle for some time.',
    bring: ['A letter asking for the lay-off', 'A valid VRC', 'A valid roadworthy certificate, if you have one'], steps: ['Take your letter and documents to a DVLA office.', 'Fill in the lay-off form.', 'Get an invoice, and pay.'], result: 'You get a lay-off certificate. Your VRC and roadworthy sticker are cancelled.' },
  { slug: 'back-on-the-road', group: 'vehicles', title: 'Put a vehicle back on the road', text: 'End a lay-off before you drive the vehicle again.',
    bring: ['The vehicle and its documents', 'The lay-off certificate'], steps: ['Show the lay-off certificate at a DVLA office.', 'Staff inspect the vehicle and check who owns it.', 'Get an invoice, and pay.', 'Get a new VRC.', 'Take the vehicle and the new VRC to a testing station.', 'Pay for the roadworthy certificate.'], result: 'If the vehicle passes, you get a roadworthy sticker.' },
  { slug: 'auctioned-vehicle', group: 'vehicles', title: 'Register a vehicle bought at auction', text: 'For vehicles sold off by an organisation.',
    bring: ['A letter from the organisation that says it sold the vehicle', 'A copy of its list of auctioned vehicles', 'Your payment receipt', 'A transfer letter from the organisation'], steps: ['Take the vehicle and your documents to a DVLA office.', 'Staff inspect the vehicle and check the register.', 'If it is approved, pay and fill in the forms.'], result: 'You get a new registration number and copies of your documents.', note: 'DVLA may ask for a court declaration or more information.' },
  { slug: 'trade-plates', group: 'vehicles', title: 'Get trade plates (DV plates)', text: 'For motor traders, dealers and fleet owners.',
    bring: ['An application letter', 'Your business registration certificate, renewed if it is due', 'A current tax clearance certificate', 'The address and contact details of the business', 'The owner\'s passport photo and ID'], steps: ['Take your letter and documents to a DVLA office.', 'Staff check them.', 'Get an invoice, and pay.'], result: 'You get your trade plates.', note: 'You cannot keep trade plates on the same vehicle for good.' },
  { slug: 'vehicle-search', group: 'vehicles', title: 'Ask for copies of vehicle records', text: 'Certified copies of the documents DVLA holds.',
    bring: ['A police extract', 'The vehicle owner\'s valid Ghana Card', 'A letter that gives you permission, if a company owns the vehicle'], steps: ['Take your documents to a DVLA office.', 'Staff check your request.', 'Get an invoice, and pay.'], result: 'You get certified true copies.' },
  { slug: 'accident-report', group: 'vehicles', title: 'Get an accident report', text: 'DVLA tests the vehicles and drivers, and reports to the police.',
    bring: ['The vehicle', 'The police request form', 'Both drivers'], steps: ['Show the police request at a DVLA office.', 'Get an invoice, and pay.', 'Fill in the forms.', 'Both drivers are tested, and may have an eye test.', 'Staff examine and test the vehicle.'], result: 'DVLA sends the report to the police officer on the case.', fee: 'GH₵ 542.25', note: regular },
];
export const of = (group: Service['group']) => services.filter((s) => s.group === group);
export const groups = {
  drivers: { title: 'Drivers', lede: 'Get, renew, change or replace your driver\'s licence.' },
  vehicles: { title: 'Vehicles', lede: 'Register a vehicle, keep it roadworthy, or change its records.' },
};

/** From DVLA's fee list, read on 1 January 2027. A dash means that the list does not show a price. */
export const fees = {
  licences: [['New licence B, stages 1 and 2', 'GH₵ 642.25'], ['Change a foreign licence', 'GH₵ 636.25'], ['Upgrade a licence', 'GH₵ 610.25'], ['Replace a lost licence', 'GH₵ 394.25'], ['Replace a licence', 'GH₵ 241.25'], ['Replace a licence that ran out up to 6 months ago', 'GH₵ 318.25'], ['Replace a licence that ran out 7 to 12 months ago', 'GH₵ 393.25']],
  roadworthy: [['Motorcycle, up to 200cc', 'GH₵ 58.00'], ['Motorcycle above 200cc, or tricycle', 'GH₵ 71.00'], ['Private vehicle, up to 2000cc', 'GH₵ 140.00'], ['Commercial vehicle, up to 2000cc', 'GH₵ 83.00'], ['Private vehicle, above 2000cc', 'GH₵ 160.00'], ['Commercial vehicle, above 2000cc', 'GH₵ 90.00'], ['Private bus or coach', 'GH₵ 171.00']],
  vehicles: [['Change records', 'GH₵ 181.25', 'GH₵ 271.25', 'GH₵ 371.25', 'GH₵ 271.25'], ['Change records and print a new card', 'GH₵ 228.25', 'GH₵ 433.25', 'GH₵ 533.25', 'GH₵ 508.25'], ['Accident inspection report', 'GH₵ 507.25', 'GH₵ 507.25', 'GH₵ 607.25', 'GH₵ 582.25'], ['Search for a vehicle\'s details', 'GH₵ 492.25', 'GH₵ 492.25', 'GH₵ 592.25', 'GH₵ 567.25'], ['Certificate of ownership, to export a vehicle', 'GH₵ 647.25', 'GH₵ 647.25', 'GH₵ 747.25', 'GH₵ 722.25']],
};
export const offices: { name: string; kind: string }[] = Object.entries({
  'Regional office': ['Tema', 'Kumasi', 'Cape Coast', 'Takoradi', 'Tamale', 'Bolgatanga', 'Wa', 'Ho', 'Sunyani', 'Koforidua', 'Techiman', 'Sefwi Wiawso', 'Goaso'],
  'District office': ['Weija', 'Obuasi', 'Offinso', 'Bekwai', 'Agona', 'Mampong', 'Effiduase', 'Kumawu', 'Denu', 'Hohoe', 'Akatsi', 'Nkawkaw', 'Akim Oda', 'Tarkwa', 'Axim', 'Winneba', 'Wenchi'],
  'Small office': ['Mankessim', 'Assin Fosu', 'Konongo', 'Navrongo', 'Yendi', 'Walewale', 'Nkwanta', 'Donkorkrom', 'Damango', 'Asante Agogo'],
  'Ultra centre': ['Kasoa', 'Ottamens', 'Kwashieman'],
  'New in 2026': ['Twifo-Praso', 'Jomoro'],
}).flatMap(([kind, names]) => names.map((name) => ({ name, kind })));

export const places = {
  'driving-schools': { key: 'schools', title: 'Find a driving school', one: 'driving school', many: 'driving schools', lede: 'You must train with an approved school before you take your driving test.' },
  'eye-centres': { key: 'eyes', title: 'Find an eye centre', one: 'eye centre', many: 'eye centres', lede: 'You need an eye test for a new licence, a renewal or a replacement.' },
  'testing-stations': { key: 'testing', title: 'Find a vehicle testing station', one: 'testing station', many: 'testing stations', lede: 'These private stations check that a vehicle is safe to drive.' },
} as const;
export const find: Entry[] = [
  { label: 'DVLA offices', path: 'offices/', text: 'Regional, district and small offices in all parts of Ghana.' },
  ...Object.entries(places).map(([slug, p]) => ({ label: p.many[0].toUpperCase() + p.many.slice(1), path: `find/${slug}/`, text: p.lede })),
];
export const about: Entry[] = [
  { label: 'What DVLA does', path: 'about/', text: 'Its job, its values and who leads it.' },
  { label: 'History', path: 'about/history/', text: 'From a division of a ministry to an authority of its own.' },
];
export const legal: Entry[] = [
  { label: 'Privacy', path: 'privacy/', text: 'What this website collects, and why.' }, { label: 'Cookies', path: 'cookies/', text: 'The cookies we use, and how to change your choice.' },
  { label: 'Accessibility', path: 'accessibility/', text: 'How easy this website is to use, and how to report a problem.' }, { label: 'Site map', path: 'site-map/', text: 'Every page on this website.' },
];
const link = (s: Service) => ({ label: s.title, path: `${s.group}/${s.slug}/`, text: s.text });
const pick = (...slugs: string[]) => slugs.map((slug) => link(services.find((s) => s.slug === slug)!));
const first = { label: 'Your first licence', path: 'drivers/first-licence/', text: 'The whole journey, from learner to full licence.' };
export const index: (Entry & { kind: string; more?: string })[] = [
  { ...first, kind: 'Drivers', more: 'learn to drive new driver beginner' },
  ...services.map((s) => ({ ...link(s), kind: groups[s.group].title, more: [...s.bring, s.fee ?? ''].join(' ') })),
  { label: 'Fees', path: 'fees/', text: 'What licences, roadworthy certificates and changes cost.', kind: 'Fees', more: 'price cost money pay' },
  ...find.map((f) => ({ ...f, kind: 'Find', more: 'near me location branch' })),
  { label: 'Help', path: 'help/', text: 'Answers to common questions.', kind: 'Help', more: 'faq questions new number plate' },
  { label: 'Contact', path: 'contact/', text: 'Call, email or visit DVLA, or make a complaint.', kind: 'Help', more: 'phone whatsapp complain' },
  ...about.map((a) => ({ ...a, kind: 'About' })), ...legal.map((l) => ({ ...l, kind: 'About this website' })),
];
export const agency: Agency = {
  key: 'dvla', name: 'Driver and Vehicle Licensing Authority', short: 'DVLA', parent: 'DVLA Ghana', source: 'dvla.gov.gh', mark, tone: 'gold', search: true, cookie: 'gs-dvla-cookies', problem: 'contact/',
  menu: [
    { label: 'Drivers', path: 'drivers/', links: [first, ...pick('learners-licence', 'renew-licence', 'lost-licence', 'international-permit')] },
    { label: 'Vehicles', path: 'vehicles/', links: pick('register', 'roadworthy-certificate', 'change-of-owner', 'personal-number', 'accident-report') },
    { label: 'Fees', path: 'fees/' }, { label: 'Find an office', path: 'offices/' }, { label: 'Help', path: 'help/' }, { label: 'About', path: 'about/' },
  ],
  quick: [{ label: 'Contact', path: 'contact/' }],
  columns: [{ title: 'Drivers', links: [first, ...pick('learners-licence', 'renew-licence', 'lost-licence')] }, { title: 'Vehicles', links: pick('register', 'roadworthy-certificate', 'change-of-owner') }, { title: 'Find', links: find }],
  contact: { address: contact.address, digitalAddress: contact.digitalAddress, phone: contact.phone, email: contact.email, hours: contact.hours },
  social: [{ label: 'Facebook', href: 'https://m.facebook.com/DVLAGhana/' }, { label: 'Instagram', href: 'https://www.instagram.com/dvlaghofficial' }, { label: 'X', href: 'https://x.com/dvlaghofficial' }, { label: 'YouTube', href: 'https://youtube.com/@dvlaofficialgh' }],
  legal,
};
export const at = into(agency);
