// The content of the Postal and Courier Services Regulatory Commission example, in plainer words. All of it was read on 1 January 2027. Never fill a gap with a guess.
// - Complaints, consumer rights, papers for a licence, aims, the 2023 list and news up to 2023: pcsrc.gov.gh.
// - Offices, staff, and how to ask for information: the Commission's Right to Information Manual, 2026, on pcsrc.gov.gh.
// - Online registration and its fee: icolmsghana.com, which pcsrc.gov.gh links to. What the fee is made of, and the yearly fee: the Minister, in News Ghana, 4 September 2025.
// - How to register, and what a rider gets: Ghana News Agency, 9 February 2026. The launch: Graphic Online and MyJoyOnline, March 2026. Seized bikes: Citi Newsroom, 21 April 2026.
// - Duties, offences, deadlines and appeals: the Postal and Courier Services Regulatory Commission Act, 2003 (Act 649).
// - The board: TechAfrica News, 4 August 2025. The number of licensed couriers: Graphic Online, 2 September 2025.
// Not published, so not here: how much a courier must pay for a lost parcel, the first licence fee for a company, the penalty to get a bike back, and the addresses in Kumasi and Tamale.
// pcsrc.gov.gh still shows an older board and head of the Commission, and some sample posts that came with its design. Neither is used.
import { into, type Agency, type Link } from './agency';
import mark from '../assets/pcsrc/mark.png';
export interface Entry extends Link { text: string; more?: string }

export const contact = { address: '32 First Circular Road, Cantonments, Accra', near: 'El Wak Stadium', post: 'P.O. Box GP 245, Accra', phone: '+233 30 277 0468', hotline: '055 355 7500', hours: 'Monday to Friday, 8 am to 5 pm', whatsapp: '059 611 1611', ussd: '*928*007#', email: 'info@pcsrc.gov.gh', map: 'https://www.google.com/maps/search/?api=1&query=5.5856063,-0.1709573' };
export const register = 'https://icolmsghana.com/';
export const act = 'https://repository.parliament.gh/handle/123456789/1940';
export const files = {
  company: { title: 'Application form for a courier licence', href: 'https://pcsrc.gov.gh/wp-content/uploads/2023/11/LICENSING-APPLICATION-FORM-new.pdf', type: 'PDF', size: '310 KB', pages: 7 },
  bike: { title: 'Application form for a single bike', href: 'https://pcsrc.gov.gh/wp-content/uploads/2020/01/SINGLE-BIKE-APPLICATION-FORM.pdf', type: 'PDF', size: '258 KB', pages: 4 },
  rti: { title: 'Request for information form', href: 'https://pcsrc.gov.gh/wp-content/uploads/2024/08/Right-To-Information-Application-Form.pdf', type: 'PDF', size: '239 KB', pages: 6 },
  manual: { title: 'Right to Information Manual, 2026', href: 'https://pcsrc.gov.gh/wp-content/uploads/2024/08/RTI-INFORMATION-MANUAL-2026.pdf', type: 'PDF', size: '803 KB', pages: 22 },
};
export const tel = (number: string) => `tel:${number.replaceAll(' ', '')}`;
export const say = (date: string) => new Date(date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
/** An email with the questions already in it. The person fills it in and sends it from their own email. */
export const letter = (subject: string, lines: string[]) => `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.map((l) => `${l}: `).join('\r\n'))}`;
export const complaint = letter('Complaint about a courier', ['Name of the courier', 'Tracking or receipt number', 'What was in the parcel', 'Date you sent it, and the date it was due', 'What went wrong', 'What the courier said', 'What you want to happen', 'Your name and phone number']);

export const parcels: Entry[] = [
  { label: 'Parcel problems', path: 'parcels/', text: 'Late, lost, damaged or opened. Find out what to do.', more: 'package delivery item courier trouble' },
  { label: 'Late', path: 'parcels/late/', text: 'How long a courier can take, and what to ask.', more: 'delay delayed slow not arrived waiting tracking' },
  { label: 'Lost', path: 'parcels/lost/', text: 'Ask the courier to trace it, then claim.', more: 'missing stolen never arrived compensation refund trace' },
  { label: 'Damaged', path: 'parcels/damaged/', text: 'Keep the proof, and tell the courier the same day.', more: 'broken torn wet compensation refund' },
  { label: 'Opened', path: 'parcels/opened/', text: 'When a courier can open a parcel, and when it is a crime.', more: 'tampered stolen customs read letter privacy interfere' },
  { label: 'Complain to us', path: 'parcels/complain/', text: 'What to send, and what happens in 30 days.', more: 'complaint report incident executive secretary committee dispute' },
  { label: 'Your rights', path: 'parcels/rights/', text: 'What you can expect from a courier or the post office.', more: 'consumer rights obligations duty customer redress disability' },
];
export const sending: Entry[] = [
  { label: 'Sending', path: 'sending/', text: 'Choose a courier, pack well, and keep your receipt.', more: 'send parcel package post' },
  { label: 'Check a courier', path: 'sending/check/', text: 'Three things a licensed courier can show you.', more: 'verify licence licensed genuine fake qr code sticker rider id fraud scam' },
  { label: 'Licensed couriers', path: 'sending/licensed/', text: 'How many there are, and where to see the lists.', more: 'list register good standing dhl fedex operators 2023 2025' },
  { label: 'What you cannot send', path: 'sending/not-allowed/', text: 'Things that are against the law to post.', more: 'prohibited banned explosives drugs knife animal gas dangerous goods money gold' },
  { label: 'The post office', path: 'sending/post-office/', text: 'Ghana Post, and the services that only it can give.', more: 'ghana post letters stamps universal service letter box reserved' },
  { label: 'Report an unlicensed courier', path: 'sending/report/', text: 'Tell us about a courier without a licence.', more: 'illegal unregistered okada rider suspicious' },
];
export const licences: Entry[] = [
  { label: 'Licences', path: 'licences/', text: 'Everyone who delivers for money needs one.', more: 'license permit register registration courier delivery dispatch' },
  { label: 'Riders', path: 'licences/riders/', text: 'Register your motorbike, tricycle or bicycle by phone.', more: 'single biker dispatch rider okada motorcycle aboboyaa bolt glovo yango whatsapp ussd' },
  { label: 'Companies', path: 'licences/companies/', text: 'The steps for a courier or logistics company.', more: 'business start courier company logistics international domestic large medium small' },
  { label: 'Papers you need', path: 'licences/papers/', text: 'A list for riders, sole owners, partnerships and companies.', more: 'documents requirements certificate incorporation business plan ssnit afcfta ghana card insurance' },
  { label: 'Fees', path: 'licences/fees/', text: 'What you pay to start, and what you pay each year.', more: 'cost price how much payment cedis 570 250' },
  { label: 'Renew', path: 'licences/renew/', text: 'When to renew, and what happens if you do not.', more: 'renewal expire expired extend yearly annual' },
  { label: 'Your duties', path: 'licences/duties/', text: 'What you must do once you have a licence.', more: 'obligations rules log delivery trace records inspector sell transfer' },
  { label: 'If your bike is seized', path: 'licences/seized/', text: 'How to get it back, and how to avoid it.', more: 'impounded police stopped fine penalty arrest motorbike' },
  { label: 'Challenge a decision', path: 'licences/challenge/', text: 'If we refuse, change, suspend or cancel a licence.', more: 'appeal minister court refused rejected suspended cancelled' },
];
export const law: Entry[] = [
  { label: 'The law', path: 'law/', text: 'The Act, the regulations, and what they say.', more: 'act 649 li 2205 legislation legal regulations' },
  { label: 'Offences', path: 'law/offences/', text: 'What is a crime, and the most a court can give.', more: 'penalty units prison fine crime stealing mail offence' },
  { label: 'If a courier treats you unfairly', path: 'law/unfair/', text: 'When we can settle a dispute about charges.', more: 'discrimination dispute overcharge settlement price' },
];
export const about: Entry[] = [
  { label: 'What we do', path: 'about/', text: 'Our job, our aims and who we work with.', more: 'mission vision mandate functions objects partners upu papu history' },
  { label: 'Who leads us', path: 'about/leadership/', text: 'The Executive Secretary, the board and our departments.', more: 'board chair cosmas anpengnuo afotey odai staff management director' },
  { label: 'Offices', path: 'about/offices/', text: 'Accra, Kumasi and Tamale.', more: 'location address branch region directions map' },
  { label: 'Right to information', path: 'about/right-to-information/', text: 'Ask for information that we hold.', more: 'rti act 989 request manual' },
];
export const site: Entry[] = [
  { label: 'Privacy', path: 'privacy/', text: 'What this website collects, and why.' }, { label: 'Cookies', path: 'cookies/', text: 'The cookies we use, and your choice.' }, { label: 'Accessibility', path: 'accessibility/', text: 'How we make this website work for everyone.' }, { label: 'Site map', path: 'site-map/', text: 'Every page on this website.' },
];

/** The online fee, and what it is made of. */
export const fee = { total: 'GH₵ 570.00', yearly: 'GH₵ 250.00', parts: [{ label: 'Registration', value: 'GH₵ 500.00' }, { label: 'Sticker', value: 'GH₵ 50.00' }, { label: 'Form', value: 'GH₵ 20.00' }] };
export const proof = [
  { title: 'A QR code sticker', text: 'It may be printed, or saved on the rider\'s phone.' },
  { title: 'A PCSRC Rider ID', text: 'Every registered rider gets one.' },
  { title: 'A licence number', text: 'It comes with the Rider ID. Write it down before you hand over the parcel.' },
];
export const banned = [
  { title: 'Things that burn or explode', text: 'Also anything poisonous, filthy or dangerous.' }, { title: 'Drugs', text: 'Opium, morphine, cocaine and other narcotics.' }, { title: 'Sharp things that are not covered', text: 'Wrap a knife or a tool so that it cannot cut anyone.' },
  { title: 'Animals that can do harm', text: 'Any living creature that could hurt a worker or spoil other parcels.' }, { title: 'Indecent pictures or writing', text: 'Inside the parcel or on the outside. Threats and insults on the cover are banned too.' }, { title: 'Things that put the public in danger', text: 'Printed material that could threaten safety, peace or order.' },
  { title: 'False or used stamps', text: 'You cannot use a stamp a second time.' }, { title: 'Anything that airlines or other countries ban', text: 'International rules apply as well.' },
];
export const board = ['Austin Hesse', 'Sylvia-Rita Osei', 'George Cudjoe Abofra', 'Joshua Kofi Doe', 'Georgina Nkrumah Aboah'];

const ours = (slug: string) => ({ from: `https://pcsrc.gov.gh/${slug}/`, at: 'pcsrc.gov.gh' });
export interface Story { slug: string; date: string; title: string; text: string; body: string[]; from: string; at: string; photo?: 'union' | 'fair'; next?: Link }
export const stories: Story[] = [
  { slug: 'bikes-seized', date: '2026-04-21', title: 'Nearly 100 courier bikes seized in Accra', text: 'Riders get them back after they pay the penalty and apply for a licence.', from: 'https://citinewsroom.com/2026/04/impounded-courier-bikes-to-be-released-only-after-payment-of-fines-pcsrc/', at: 'Citi Newsroom', next: { label: 'What to do if your bike is seized', path: 'licences/seized/' },
    body: ['We have seized nearly 100 motorbikes in Accra from couriers who did not have a licence. We did this with the Ghana Police Service.', 'To get a bike back, the owner must pay the penalty. We then help the owner to apply for a licence.', 'Our Public Relations Manager, Edwin Nii Yeboah Burgesson, said that checks will continue in other places. We will not say where before they happen.'] },
  { slug: 'register-online', date: '2026-03-12', title: 'Couriers can now get a licence by phone', text: 'The Minister launched a system that works on WhatsApp and the web.', from: 'https://www.graphic.com.gh/news/general-news/ghana-news-digital-platform-to-regulate-courier-sector-launched.html', at: 'Graphic Online', next: { label: 'Register as a rider', path: 'licences/riders/' },
    body: ['The Minister for Communication, Digital Technology and Innovations, Samuel Nartey George, has launched the Integrated Courier and Logistics Management System. It is also called iCOLMS-GH.', 'Riders and companies can register, renew and check their licence without coming to our office. They can use WhatsApp, a short code or the web.', 'The public can use it to check a courier before they hand over a parcel. The system is linked to the National Identification Authority and to Ghana.gov.', 'Couriers had until 31 March 2026 to register. Checks with the police started on 1 April 2026.'] },
  { slug: 'how-the-new-system-works', date: '2026-02-09', title: 'How the new system for couriers works', text: 'Every rider and every delivery company must register.', from: 'https://gna.org.gh/2026/02/pcsrc-introduces-digital-system-to-regulate-courier-and-logistics-services/', at: 'the Ghana News Agency website', next: { label: 'Licences for couriers', path: 'licences/' },
    body: ['We have a new digital system for everyone who delivers for money. It covers companies from Ghana and abroad, and people who deliver by motorbike, tricycle or bicycle.', 'After you register, you get a Rider ID, a licence number and a QR code sticker on WhatsApp. Print the sticker or save it, and show it when an officer asks.', 'Couriers also use the system to record each delivery. Customers can use it to report a problem.', 'Our acting Executive Secretary, Cosmas Mweyang Anpengnuo, said the system should make deliveries safer and easier to trust.'] },
  { slug: 'right-to-information', date: '2026-01-20', title: 'Ask us for information', text: 'We have a new guide that explains how.', ...ours('right-to-information'), next: { label: 'How to ask for information', path: 'about/right-to-information/' },
    body: ['We have published our Right to Information Manual for 2026. It says what information we hold, how to ask for it, and how long we take.', 'You can use our form or write a letter.'] },
  { slug: 'lower-fees', date: '2025-09-04', title: 'Fees for riders are cut by half', text: 'Registration falls from GH₵ 1,000 to GH₵ 500.', from: 'https://www.newsghana.com.gh/ghana-slashes-courier-licensing-fees-extends-compliance-deadline/', at: 'the News Ghana website', next: { label: 'See all the fees', path: 'licences/fees/' },
    body: ['The Minister has cut what riders pay for a licence. Registration is now GH₵ 500, down from GH₵ 1,000. The yearly fee is GH₵ 250, down from GH₵ 600.', 'A sticker costs GH₵ 50, and the form costs GH₵ 20.', 'He announced this at a meeting with us and groups of riders. He also gave riders until 1 April 2026 before checks on the road start again.'] },
  { slug: 'licensed-couriers-2025', date: '2025-09-02', title: 'About 140 courier companies had a licence in 2025', text: 'We advise you not to use one without a licence.', from: 'https://www.graphic.com.gh/business/business-news/list-only-140-couriers-are-legal-is-your-delivery-service-on-ghanas-2025-licensed-list.html', at: 'Graphic Online', next: { label: 'How to check a courier', path: 'sending/check/' },
    body: ['We have published the 2025 list of licensed couriers. It has about 140 companies. Of these, 94 deliver only in Ghana and 45 deliver to other countries too.', 'Please do not use a courier without a licence. Its riders can be arrested, and your parcel may be held up or lost.', 'If you know of a courier that looks suspicious, tell us.'] },
  { slug: 'checks-paused', date: '2025-08-25', title: 'Minister pauses checks on riders', text: 'He asked for talks with riders before checks start again.', from: 'https://univers.ug.edu.gh/communications-minister-halts-crackdown-on-courier-riders/', at: 'the Radio Univers website', next: { label: 'Register as a rider', path: 'licences/riders/' },
    body: ['The Minister has asked us to stop our checks on courier riders for now. We started them in Accra on 20 August 2025 with the Ghana Police Service. Some riders were arrested and motorbikes were seized.', 'Riders said that the licence cost too much. The Minister said the checks were lawful, but that everyone should talk first. He will call a meeting with riders and companies.'] },
  { slug: 'new-board', date: '2025-08-04', title: 'A new board takes office', text: 'Bishop Noble Francis Afotey Odai chairs it.', from: 'https://techafricanews.com/2025/08/04/minister-samuel-george-pushes-legislative-reform-to-revamp-22-year-old-postal-regulator/', at: 'the TechAfrica News website', next: { label: 'Who leads us', path: 'about/leadership/' },
    body: ['The Minister has sworn in a new board with seven members. Bishop Noble Francis Afotey Odai chairs it.', 'The Minister asked the board to make the Commission easier to see, and to work in every part of Ghana. He also spoke about a new law. It would give us a wider job, which includes logistics.'] },
  { slug: 'good-standing-2023', date: '2023-10-04', title: 'The 2023 list of licensed couriers', text: 'It has 137 couriers, and Ghana Post.', ...ours('operators-in-good-standing-2023'), next: { label: 'Newer lists', path: 'sending/licensed/' },
    body: ['We have published the names of the companies that can run postal and courier services in 2023. There are 137 couriers on the list, and Ghana Post.', 'It is an offence to run a courier service without a licence from us.'] },
  { slug: 'award-in-arusha', date: '2020-01-20', title: 'Ghana wins a postal award in Arusha', text: 'The Pan African Postal Union gave it at its 40th anniversary.', photo: 'union', ...ours('the-pan-african-postal-union-papu-awards-ghana-40th-anniversary'),
    body: ['The Pan African Postal Union has given Ghana an award for its work on postal and courier services. Ghana received it in Arusha, Tanzania, where the Union marked its 40th anniversary from 17 to 19 January 2020.', 'The Union praised the quality of delivery by Ghana Post and by licensed private couriers.'] },
  { slug: 'results-fair', date: '2020-01-20', title: 'We take part in the 2020 Results Fair', text: 'The president at the time visited our stand.', photo: 'fair', ...ours('pcsrc-results-fair-2020'),
    body: ['We had a stand at the Results Fair from 14 to 16 January 2020. It was at the Accra International Conference Centre.', 'The president at the time, Nana Addo Dankwa Akufo-Addo, and the minister at the time, Ursula Owusu-Ekuful, came to talk to us.'] },
];

export const agency: Agency = {
  key: 'pcsrc', name: 'Postal and Courier Services Regulatory Commission', short: 'PCSRC', source: 'pcsrc.gov.gh', mark, tone: 'white', search: true, cookie: 'gs-pcsrc-cookies', problem: 'contact/',
  menu: [
    { label: 'Parcel problems', path: 'parcels/', links: parcels.slice(1) }, { label: 'Sending', path: 'sending/', links: sending.slice(1) }, { label: 'Licences', path: 'licences/', links: licences.slice(1) },
    { label: 'The law', path: 'law/', links: law.slice(1) }, { label: 'News', path: 'news/' }, { label: 'About', path: 'about/', links: about.slice(1) },
  ],
  quick: [{ label: 'Check a courier', path: 'sending/check/' }, { label: 'Contact', path: 'contact/' }],
  columns: [{ title: 'Customers', links: [parcels[5]!, parcels[6]!, sending[1]!, sending[3]!] }, { title: 'Couriers', links: [licences[1]!, licences[2]!, licences[4]!, licences[5]!] }, { title: 'The Commission', links: [about[0]!, about[1]!, about[2]!, about[3]!] }],
  contact: { address: contact.address, phone: contact.phone, email: contact.email }, social: [], legal: site,
};
export const at = into(agency);

export const index: (Entry & { kind: string })[] = [
  ...parcels.map((e) => ({ ...e, kind: 'Parcel problems' })), ...sending.map((e) => ({ ...e, kind: 'Sending' })), ...licences.map((e) => ({ ...e, kind: 'Licences' })), ...law.map((e) => ({ ...e, kind: 'The law' })), ...about.map((e) => ({ ...e, kind: 'About' })),
  { label: 'News', path: 'news/', text: 'What we have been doing.', kind: 'News' }, ...stories.map((s) => ({ label: s.title, path: `news/${s.slug}/`, text: s.text, kind: 'News' })),
  { label: 'Contact', path: 'contact/', text: 'Phone, WhatsApp, email and address.', kind: 'Help', more: 'telephone hotline office visit' }, ...site.map((s) => ({ ...s, kind: 'About this website' })),
];
