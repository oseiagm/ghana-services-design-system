// Facts for the Cyber Security Authority example. They come from csa.gov.gh, ncsam.csa.gov.gh and the Cybersecurity Act, 2020 (Act 1038), read on 1 January 2027.
import mark from '../assets/csa/mark.png';
import markOnDark from '../assets/csa/mark-on-dark.png';
import { alsoIn, type Agency, type Link } from './agency';
import { url } from './url';
import type { Lang } from './words';
export const at = (path = '') => url(`/examples/csa/${path}`);

export const source = 'https://www.csa.gov.gh/';
const file = (name: string) => `${source}resources/${encodeURI(name)}`;
const alert = (n: number) => `${source}cert-gh-alert${n}.php`;
export const report = { short: '292', whatsapp: '050 160 3111', chat: 'https://wa.me/233501603111', email: 'report@csa.gov.gh', form: `${source}report` };
export const contact = { phones: ['+233 303 972 530', '+233 303 972 531'], email: 'info@csa.gov.gh', compliance: 'compliance@csa.gov.gh', compliancePhone: '+233 531 140 408', address: '3rd Floor, NCA Tower, 6 Airport By-pass Road, Accra', digital: 'GL-126-7029' };
export const tel = (phone: string) => `tel:${phone.replace(/[^+\d]/g, '')}`;
export const say = (day: string, how: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'long', year: 'numeric' }) => new Date(day).toLocaleDateString('en-GB', { ...how, timeZone: 'UTC' });
export const portal = 'https://nucleus.csa.gov.gh/portal/auth/signup';
export const register = `${source}verification_hub`;

interface Entry { label: string; path: string; text: string }

export interface Scam {
  slug: string; label: string; text: string;
  /** How it works, in order. */
  how: string[];
  /** What to do so it does not happen. */
  avoid: string[];
  /** What to do first if it has happened. The last step, to report it, is added on the page. */
  now: { title: string; text: string }[];
  fact?: { text: string; href: string; link: string };
  links?: { label: string; href: string }[];
  words: string;
}
const stop = { title: 'Stop replying, and do not pay again', text: 'People who pay once are often asked for more.' };
const keep = { title: 'Keep the proof', text: 'Take pictures of the messages, names, phone numbers, web addresses and payments. Do not delete the chat.' };
export const scams: Scam[] = [
  {
    slug: 'mobile-money', label: 'Mobile money fraud', text: 'Someone tries to get your PIN, or to make you send money.', words: 'momo pin wallet agent mtn telecel prize cash wrong transfer ghana card link bank otp',
    how: ['You get a text or call from a number you do not know. It may say you have won a prize, or that there is a problem with your wallet.', 'The caller says they work for your network or your bank.', 'They ask for your PIN, or for a code that was sent to your phone.', 'They use it to move your money.'],
    avoid: ['Never give your PIN to anyone. Agents and network staff must not ask for it.', 'Choose a PIN that is hard to guess. Do not use your birthday, 1234 or 1111.', 'Do not give your phone to an agent. Do every step yourself.', 'When you pay money in, wait for the text from your network before you leave. Check who sent it.', 'If you are not sure about a call, hang up. Call your network on its customer service number.'],
    now: [{ title: 'Call your network or your bank', text: 'Use the number you already know, not one from the message. Tell them what happened.' }, { title: 'Change your PIN', text: 'Choose one that you have never used before.' }, keep],
  },
  {
    slug: 'online-shopping', label: 'Online shopping scams', text: 'You pay for something, and it never comes.', words: 'black friday shop facebook instagram google maps fake business brand impersonation delivery refund goods',
    how: ['The seller has a page on social media, or copies the name of a shop you know.', 'Some put a false phone number on Google Search or Google Maps, so you call them and not the real shop.', 'You are asked to pay first, to a wallet in the name of a person and not the shop.', 'After you pay, they block you.'],
    avoid: ['Pay only after the item has come and you have looked at it.', "Get the phone number from the shop's own website, not from a search result.", 'Ask where the shop is. Read what other buyers say.', 'Check that the wallet is in the name of the shop.', 'Never type your mobile money PIN into a form.'],
    now: [stop, keep, { title: 'Report the page', text: 'Tell the website or app where you found the seller.' }],
    fact: { text: 'From January to October 2026, people reported 676 shopping scams. They lost more than GH₵ 1.7 million.', href: alert(46), link: 'Read the alert of 22 November 2026' },
  },
  {
    slug: 'investment', label: 'Investment scams', text: 'A page or video promises that your money will grow fast.', words: 'crypto mining deepfake ai video president darazz returns profit trading double money forex',
    how: ['You see an advert on social media, or someone adds you to a WhatsApp group.', 'The scheme says it belongs to a well-known foreign company. Some use false videos of leaders and TV presenters, made with AI.', 'You are told that your money will pay for crypto machines, or for small online tasks.', 'You send mobile money. You get nothing back, and the scheme changes its name.'],
    avoid: ['Be careful of anyone who promises high profits.', 'Do not join groups that invite you without asking.', 'Check with the Bank of Ghana or another regulator before you pay.', 'Look closely at videos. Lips that do not match the words, strange blinking, a flat voice and odd shadows can mean that a video is false.'],
    now: [stop, keep],
    fact: { text: 'From January to June 2026, people reported 352 of these scams. They lost GH₵ 3.4 million.', href: alert(45), link: 'Read the alert of 6 July 2026' },
    links: [{ label: 'How to spot false videos, 30 June 2025', href: alert(39) }],
  },
  {
    slug: 'fake-messages', label: 'False messages and links', text: 'A text, email or call that pretends to come from someone you trust.', words: 'phishing sms parcel ghana post delivery traffic fine traffitech police bank nia ghana card link click password email courier',
    how: ['The message uses a name you know, such as Ghana Post, your bank or the police.', 'It wants you to act fast. Your parcel will go back, your fine will grow, or your account will close.', 'It has a link to a website that looks real.', 'The website asks for your card number, PIN, password or Ghana Card details.'],
    avoid: ['Do not open links in messages that you did not expect.', 'Call the company on a number that you know is right, not the number in the message.', 'Do not pay for a parcel that you did not order.', 'Check if the message leaves out your name, or has poor spelling. But some false messages look perfect.', 'Turn on a second step for signing in, such as a code, where you can.'],
    now: [{ title: 'Change your password', text: 'Do it at once, and do not use the old one anywhere else.' }, { title: 'Call your bank or network', text: 'Do this if you gave a card number, a PIN or a code.' }, keep],
    fact: { text: 'In November 2026, people got false texts about traffic fines. Real ones come from the sender GPS-MTTD, never from an ordinary phone number.', href: alert(47), link: 'How to check and pay a real traffic fine' },
    links: [{ label: 'False parcel messages, 30 December 2025', href: alert(43) }, { label: 'False links about Ghana Card corrections, 23 August 2023', href: alert(19) }],
  },
  {
    slug: 'whatsapp', label: 'WhatsApp takeover', text: 'Someone gets your code and uses your account to ask your friends for money.', words: 'hacked account code verification otp sim swap group admin gold zip file malware computer',
    how: ['You get a message or call from a friend, or from the person who runs your group.', 'They say you will get a code, and ask you to send it to them.', 'The code lets them into your WhatsApp. You are locked out.', 'They ask your contacts for money in your name.'],
    avoid: ['Treat the code like a password. Never share it.', 'Turn on two-step verification. In WhatsApp, go to Settings, then Account, then Two-step verification.', 'Do not open ZIP files that come by WhatsApp, even from people you know. Some steal bank details from Windows computers.', 'Log out of WhatsApp Web on any computer that you do not know.', 'There is no WhatsApp Gold. The link puts harmful software on your phone.'],
    now: [{ title: 'Warn your friends and family', text: 'Call them. Tell them not to send money or codes.' }, keep],
    fact: { text: 'In the first four months of 2024 there were 187 reports. That is as many as in all of 2023.', href: alert(27), link: 'Read the alert of 29 May 2024' },
    links: [{ label: 'Harmful files on WhatsApp Web, 27 January 2026', href: alert(42) }],
  },
  {
    slug: 'blackmail', label: 'Blackmail with private pictures', text: 'Someone threatens to share pictures or videos of you.', words: 'sextortion nude video call threat intimate revenge porn sex pictures leak',
    how: ['A stranger makes friends with you online, then moves the chat to WhatsApp.', 'They ask for private pictures, or start a video call and record it in secret.', 'Some only need your face from a video call. They use it to make a false picture.', 'They say they will share it unless you pay.'],
    avoid: ['Do not accept friend requests or video calls from people you do not know.', 'Be careful when someone online gets close to you very fast.', 'Do not keep private pictures on your phone. Some have been taken when a phone was being repaired.', 'Keep your social media accounts private.'],
    now: [{ title: 'Do not panic, and do not pay', text: 'Paying does not make them delete the pictures. They often ask for more.' }, { title: 'Stop talking to them', text: 'Keep pictures of the threats, names and web addresses. Then block them.' }, { title: 'Tell someone you trust', text: 'A family member or a counsellor can support you.' }],
    fact: { text: 'This is a crime. Under the Cybersecurity Act, a person who does it can go to prison for 10 to 25 years.', href: at('law/#crimes'), link: 'What the law says about online crimes' },
    links: [{ label: 'More blackmail with private pictures, 2 May 2025', href: alert(38) }],
  },
  {
    slug: 'romance', label: 'Romance scams', text: 'A new love online starts to ask for money.', words: 'dating love boyfriend girlfriend gift card relationship valentine',
    how: ['You meet someone on a dating website or on social media. Their picture looks like a model.', 'They want to leave the website and chat by email or WhatsApp.', 'They send many messages and say kind things very early.', 'They promise to meet you, but something always stops them. Then they ask for money.'],
    avoid: ['Go slowly. Ask questions, and notice answers that do not match.', 'Search for their picture online. See if it has another name.', 'Do not send private pictures. They can be used against you.', 'Never send cash or gift cards to someone you have only met online.'],
    now: [{ title: 'Stop all contact', text: 'You do not have to explain why.' }, keep, { title: 'Report the person', text: 'Tell the dating website or app where you met.' }],
  },
  {
    slug: 'jobs', label: 'Job and recruitment scams', text: 'You are asked to pay to get a job.', words: 'work recruitment army enlistment protocol telegram task like posts remote wassce bece results placement government official',
    how: ['You get a message about an easy job with high pay, such as liking posts online. First you are paid a little. Then you must pay in to get more.', 'Or someone uses the name and picture of a government official, and says they can get you a place.', 'Before recruitment into the security services, many false pages appear.', 'You pay for forms, medical tests or uniforms. There is no job.'],
    avoid: ['Do not pay for a job. Real employers do not charge for forms, tests or training.', 'Check the advert on the website of the company or agency.', 'Ignore anyone who sells protocol places. Real officials do not offer jobs on social media.', 'Do not send your Ghana Card, passport or certificates to someone you have not checked.'],
    now: [stop, keep],
    fact: { text: 'In one week of October 2025, the Authority found 86 false accounts that used the name of the Ghana Armed Forces.', href: alert(40), link: 'Read the alert of 27 October 2025' },
    links: [{ label: 'Jobs that ask you to pay in, 16 January 2024', href: alert(23) }, { label: 'False offers to change BECE results, 29 October 2024', href: alert(35) }],
  },
  {
    slug: 'loan-apps', label: 'Loan apps that threaten you', text: 'An app sends you money you did not ask for, then demands more back.', words: 'lending credit borrow bullying contacts photos bank of ghana data protection',
    how: ['You install a loan app and let it see your contacts and photos.', 'It sends a small amount to your wallet, often less than GH₵ 200, even if you did not ask.', 'A week later you must pay it back with very high interest.', 'They threaten to call you a thief, or to send false pictures to your contacts. Some go on after you pay.'],
    avoid: ['Use only lenders that the Bank of Ghana has licensed.', 'Before you install an app, look at what it wants to see on your phone.', 'Delete apps that you do not use.'],
    now: [keep, { title: 'Tell your contacts', text: 'Let them know that false messages about you may come.' }],
    fact: { text: 'In June 2024, the Authority named 38 of these apps. They did not have approval from the Bank of Ghana.', href: alert(30), link: 'See the names of the apps' },
  },
];
export const scam = (slug: string) => scams.find((s) => s.slug === slug)!;

export type AlertKind = 'Scam' | 'Blackmail and bullying' | 'Software';
export const alerts: { title: string; date: string; kind: AlertKind; n: number; guide?: string; text: string }[] = [
  { n: 46, date: '2026-11-22', kind: 'Scam', guide: 'online-shopping', title: 'Black Friday shopping scams', text: 'Pay only after you have seen what you bought.' },
  { n: 47, date: '2026-11-05', kind: 'Scam', guide: 'fake-messages', title: 'False texts about traffic fines', text: 'The texts copy TraffiTech-GH, the police system for traffic offences.' },
  { n: 45, date: '2026-07-06', kind: 'Scam', guide: 'investment', title: 'False investment schemes', text: 'They promise high profits and change their names often.' },
  { n: 44, date: '2026-04-30', kind: 'Scam', guide: 'online-shopping', title: 'False businesses on search and maps', text: 'The phone number you find may not belong to the real company.' },
  { n: 42, date: '2026-01-27', kind: 'Software', guide: 'whatsapp', title: 'Harmful files on WhatsApp Web', text: 'A ZIP file steals bank details from Windows computers.' },
  { n: 43, date: '2025-12-30', kind: 'Scam', guide: 'fake-messages', title: 'False parcel delivery messages', text: 'Many use the name of Ghana Post.' },
  { n: 41, date: '2025-11-28', kind: 'Scam', guide: 'online-shopping', title: 'Black Friday shopping scams, 2025', text: 'There were 266 reports from January to October 2025.' },
  { n: 40, date: '2025-10-27', kind: 'Scam', guide: 'jobs', title: 'False accounts of the Ghana Armed Forces', text: 'They ask for money for recruitment.' },
  { n: 39, date: '2025-06-30', kind: 'Scam', guide: 'investment', title: 'False videos made with AI', text: 'They show leaders who seem to support investments and medicines.' },
  { n: 38, date: '2025-05-02', kind: 'Blackmail and bullying', guide: 'blackmail', title: 'More blackmail with private pictures', text: 'Losses rose to GH₵ 499,044 in four months.' },
  { n: 37, date: '2025-03-28', kind: 'Scam', guide: 'online-shopping', title: 'Eid and Easter scams', text: 'False shops and links appear before the holidays.' },
  { n: 34, date: '2024-11-27', kind: 'Scam', guide: 'online-shopping', title: 'Black Friday shopping scams, 2024', text: 'There were 210 reports from January to October 2024.' },
  { n: 35, date: '2024-10-29', kind: 'Scam', guide: 'jobs', title: 'False offers to change BECE results', text: 'Nobody can change your results or your school for a fee.' },
  { n: 32, date: '2024-07-31', kind: 'Blackmail and bullying', guide: 'blackmail', title: 'Blackmail with private pictures', text: 'There were 226 reports in the first half of 2024.' },
  { n: 31, date: '2024-07-19', kind: 'Software', title: 'Computers stop after a CrowdStrike update', text: 'Windows computers crashed in many countries.' },
  { n: 30, date: '2024-06-28', kind: 'Blackmail and bullying', guide: 'loan-apps', title: 'Loan apps that threaten people', text: 'The Authority named 38 apps.' },
  { n: 29, date: '2024-06-20', kind: 'Software', title: 'Hidden code in a Linux library', text: 'It affects XZ Utils 5.6.0 and 5.6.1. Update to the latest version.' },
  { n: 28, date: '2024-06-20', kind: 'Software', title: 'A weakness in PHP for Windows', text: 'It lets an attacker run code on your server. Update PHP.' },
  { n: 27, date: '2024-05-29', kind: 'Scam', guide: 'whatsapp', title: 'More WhatsApp accounts taken over', text: 'People were tricked into sharing their code.' },
  { n: 23, date: '2024-01-16', kind: 'Scam', guide: 'jobs', title: 'Job scams on the rise', text: 'They pay a little first, then ask you to pay in.' },
];
export const alertLink = alert;

export const advice: Entry[] = [
  { label: 'Protect yourself', path: 'advice/', text: 'Passwords, updates, links and what you share.' },
  { label: 'Keep children safe online', path: 'advice/children/', text: 'For parents, teachers and young people.' },
  { label: 'Advice for businesses', path: 'advice/businesses/', text: 'Protect your staff, your website and your customers.' },
  { label: 'Advice for government offices', path: 'advice/government/', text: 'False officials, old software and what to do after an attack.' },
];
export const licences: Entry[] = [
  { label: 'Who needs a licence', path: 'licences/', text: 'The rules for people and companies that work in cybersecurity.' },
  { label: 'Licences for companies', path: 'licences/companies/', text: 'What you need, how to apply and how long it takes.' },
  { label: 'Accreditation', path: 'licences/accreditation/', text: 'For security professionals, forensic labs and security operations centres.' },
  { label: 'Check a company', path: 'licences/check/', text: 'See the companies that have a licence.' },
];
export const organisations: Entry[] = [
  { label: 'Report an attack on an organisation', path: 'report/organisations/', text: 'You must report it within 24 hours.' },
  { label: 'Critical systems', path: 'critical-systems/', text: 'The rules for the 13 sectors the country depends on.' },
  { label: 'CERT-GH and sector teams', path: 'cert-gh/', text: 'The national team that responds to attacks.' },
];
export const about: Entry[] = [
  { label: 'What we do', path: 'about/', text: 'Our work, our values and our plan to 2028.' },
  { label: 'Leadership', path: 'about/leadership/', text: 'The Director-General, the Board and our units.' },
  { label: 'The law', path: 'law/', text: 'What the Cybersecurity Act, 2020 (Act 1038) says.' },
  { label: 'Awareness month', path: 'awareness-month/', text: 'Events and talks in October each year.' },
  { label: 'Reports and documents', path: 'about/documents/', text: 'Strategies, rules and annual reports.' },
  { label: 'Right to information', path: 'about/right-to-information/', text: 'Ask for information that the Authority holds.' },
];
export const site: Entry[] = [
  { label: 'Privacy', path: 'privacy/', text: 'What this website collects, and why.' },
  { label: 'Cookies', path: 'cookies/', text: 'The cookies we use, and how to change your choice.' },
  { label: 'Accessibility', path: 'accessibility/', text: 'How easy this website is to use, and how to tell us about a problem.' },
  { label: 'Site map', path: 'site-map/', text: 'Every page on this website.' },
];

export const sectors = ['National security and intelligence', 'Information and communications technology', 'Banking and finance', 'Energy', 'Water', 'Transport', 'Health', 'Emergency services', 'Government', 'Food and agriculture', 'Manufacturing', 'Mining', 'Education'];
export const services = [
  { title: 'Security testing', text: 'Looking for weak points in a computer system, and trying to get in through them.' },
  { title: 'Digital forensics', text: 'Finding and keeping evidence from computers and phones, for a court or an organisation.' },
  { title: 'Managed security', text: 'Watching systems for attacks, and stopping them. This includes response teams and operations centres.' },
  { title: 'Governance, risk and compliance', text: 'Advice on rules, risks and good management.' },
  { title: 'Training', text: 'Teaching any of these services.' },
];

export interface Doc { title: string; href: string; size: string; pages?: number; kind: 'The law and rules' | 'Strategy' | 'Annual reports' }
export const docs: Doc[] = [
  { kind: 'The law and rules', title: 'Cybersecurity Act, 2020 (Act 1038)', href: file('cybersecurity_Act_2020(Act_1038).pdf'), size: '545 KB', pages: 68 },
  { kind: 'The law and rules', title: 'Directive for the Protection of Critical Information Infrastructure', href: file('Directive_CII.pdf'), size: '3.1 MB', pages: 24 },
  { kind: 'The law and rules', title: 'Risk Assessment Framework', href: file('Risk Assessment Framework.pdf'), size: '4.5 MB' },
  { kind: 'The law and rules', title: 'Draft Cybersecurity (Amendment) Bill, 2025', href: file('Cybersecurity (Amendment) Draft Bill 2025 final 15102025.pdf'), size: '331 KB' },
  { kind: 'Strategy', title: 'Ghana: Leading Africa in Cybersecurity Excellence, our plan to 2028', href: file('LACE- A STRATEGIC ROADMAP.pdf'), size: '10.1 MB', pages: 22 },
  { kind: 'Strategy', title: 'National Cybersecurity Policy and Strategy', href: file('National Cybersecurity Policy and Strategy.pdf'), size: '13.9 MB' },
  { kind: 'Strategy', title: 'National Child Online Protection Framework', href: file('National COP Framework.pdf'), size: '13.4 MB' },
  { kind: 'Annual reports', title: 'Annual report 2024', href: file('Annual Report 2024.pdf'), size: '21.7 MB', pages: 44 },
  { kind: 'Annual reports', title: 'Annual report 2023', href: file('Annual Report Edit 2023.pdf'), size: '1.7 MB' },
  { kind: 'Annual reports', title: 'Annual report 2022', href: file('Annual Report Edit 2022.pdf'), size: '12 MB' },
];

type Photo = 'school-talk' | 'director-general' | 'opening';
export interface Story { slug: string; title: string; date: string; kind: 'News' | 'Decision'; text: string; photo?: Photo; body: string[]; from: string }
export const stories: Story[] = [
  {
    slug: 'report-what-you-see', title: 'If you see something, tell us on 292', date: '2026-10-26', kind: 'News', photo: 'director-general', from: `${source}csa-urges-public-to-report-suspicious-cyber-activities.php`, text: 'The Director-General asked people in the Volta Region to report anything that looks wrong.',
    body: ['The Director-General, Divine Selase Agbeti, has asked the public to report suspicious activity online by calling or texting 292. He spoke at the fifth Cyber Secure Volta Conference in Ho.', 'He gave an example: houses where groups of young people seem to work all night with laptops and phones. He also asked landlords to find out what new tenants do for a living.', 'The Volta Regional Minister, James Gunu, asked government staff to be careful online, at work and at home. Weak security in public offices can damage trust, he said.', 'The Genius I.T Foundation held the conference with the Authority, the University of Health and Allied Sciences and the Volta Regional Coordinating Council.'],
  },
  {
    slug: 'akosombo-school', title: 'Students in Akosombo learn to stay safe online', date: '2026-10-23', kind: 'News', photo: 'school-talk', from: `${source}csa-educates-akosombo-international-school-on-online-safety.php`, text: 'They talked about bullying, mobile money fraud and what stays online for ever.',
    body: ['Officers of the Authority visited Akosombo International School on 21 October 2026, with the Ghana Chamber of Telecommunications. MTN Ghana and Telecel Ghana came too.', 'Jael Amponsah Bempah of the Authority used real situations to show how criminals use trust. Students learned to share less about themselves, not to meet people they know only online, and to tell an adult they trust.', 'The telecoms companies explained that posts, comments and videos can be seen for years. They can affect the chance of getting a job.', 'Students can report bullying and blackmail on 292.'],
  },
  {
    slug: 'operation-cyber-hunt', title: '120 people rescued from fraud centres in Greater Accra', date: '2026-10-01', kind: 'News', from: `${source}csa-security-agencies-bust-cybercrime-centres-in-greater-accra.php`, text: 'Eight suspects were arrested in a joint operation with the security agencies.',
    body: ['The Authority and the security agencies searched suspected fraud centres in parts of Greater Accra on 24 and 25 September 2026. They arrested eight suspects.', 'They also rescued 120 people. The Authority says they had been trafficked and made to work on online fraud, including romance scams. They were from Nigeria and have gone home.', 'The teams took 136 mobile phones, 130 laptops and four vehicles. The case is still being investigated.', 'The operation is called Cyber Hunt, and also Operation Blackout. On 8 October the Authority said that Ghana planned and led it, with help from partners in the United Kingdom, the United States and Nigeria.'],
  },
  {
    slug: 'awareness-month-2026', title: 'Awareness month opens with a call to work together', date: '2026-10-01', kind: 'News', photo: 'opening', from: `${source}csa-opens-ncsam-2026-with-a-call-for-stronger-cybersecurity-collaboration.php`, text: 'Banks, telecoms companies and regulators were asked to share what they know faster.',
    body: ['National Cyber Security Awareness Month 2026 opened at the Cedi Conference Centre, University of Ghana. The theme was "Securing Ghana\'s Digital Finance Ecosystem".', 'The Director-General asked banks to share what they learn about threats, and telecoms companies to work more closely with them. Attacks must be stopped before people lose money, he said.', 'The Bank of Ghana said it has changed its rules on information security and set up a digital forensic laboratory. It is also working on a centre where the industry can share information about fraud.', 'The event also marked five years of the Authority.'],
  },
  {
    slug: 'ey-ghana-penalty', title: 'EY Ghana fined GH₵ 360,000 for working without a licence', date: '2026-08-18', kind: 'Decision', from: file('CSA Sanctions EY GHANA (18 AUGUST 2026)v2 - Simplified.pdf'), text: 'The company gave cybersecurity services without a licence, the Authority says.',
    body: ['The Authority has fined Ernst & Young (EY) Ghana GH₵ 360,000. It says the company gave cybersecurity services without a licence, and did not follow three directives.', 'The penalty is GH₵ 120,000 for each directive. The company was told to stop the services at once and to finish its application for a licence.', 'Applying is not enough. A company must have the licence before it starts to work.', 'Ernst & Young is on the list of licensed companies that the Authority published on 21 October 2026.'],
  },
  {
    slug: 'registrar-penalty', title: 'Registrar of Companies fined over an unlicensed provider', date: '2026-08-12', kind: 'Decision', from: file('2026 August -CSA Sanctions ORC and Purpleline (12-08-26).pdf'), text: 'Organisations must check the licence before they sign a contract.',
    body: ['The Authority has fined the Office of the Registrar of Companies GH₵ 240,000. It says the office hired a company without a licence, after it was told to use one with a Tier 1 licence.', 'The company, Purpleline Solutions, was fined GH₵ 120,000 for working without a licence. It applied for one on 15 July 2026, after it had been hired.', 'The Authority asks every organisation to check the licence, and its tier, before it signs a contract.'],
  },
];

/** The other languages of this website, and the pages they have. The words are in csa-tw.ts, csa-ee.ts and csa-ha.ts. */
export const languages = ['tw', 'ee', 'ha'] as const;
export type Local = (typeof languages)[number];
export const also = (now: Lang) => alsoIn('csa', now, [...languages], ['', 'report/', 'scams/', 'scams/mobile-money/', 'scams/fake-messages/', 'scams/whatsapp/', 'scams/blackmail/', 'advice/children/', 'contact/', 'privacy/', 'cookies/', 'accessibility/', 'thanks/']);
export const agency: Agency = {
  also: also('en'),
  key: 'csa', name: 'Cyber Security Authority', short: 'Cyber Security Authority', parent: 'Republic of Ghana', source: 'csa.gov.gh', mark, markOnDark, tone: 'white', search: true, cookie: 'gs-csa-cookies', problem: 'contact/',
  menu: [
    { label: 'Report', path: 'report/' },
    { label: 'Scams', path: 'scams/', links: [...scams.map((s) => ({ label: s.label, path: `scams/${s.slug}/` })), { label: 'All alerts', path: 'alerts/' }] },
    { label: 'Advice', path: 'advice/', links: advice },
    { label: 'Organisations', path: 'licences/', links: [...licences, ...organisations] },
    { label: 'About', path: 'about/', links: about },
  ],
  quick: [{ label: 'News', path: 'news/' }, { label: 'Contact', path: 'contact/' }],
  columns: [
    { title: 'Get help', links: [{ label: 'Report an incident', path: 'report/' }, { label: 'Scams', path: 'scams/' }, { label: 'Alerts', path: 'alerts/' }, advice[0]!, { label: 'Child safety', path: 'advice/children/' }] },
    { title: 'Organisations', links: [licences[0]!, licences[3]!, organisations[1]!, { label: 'CERT-GH', path: 'cert-gh/' }, { label: 'Business advice', path: 'advice/businesses/' }] },
    { title: 'Authority', links: [about[0]!, about[1]!, about[2]!, about[3]!, about[5]!] },
  ],
  contact: { address: contact.address, digitalAddress: contact.digital, phone: contact.phones[0], email: contact.email },
  social: [{ label: 'Facebook', href: 'https://facebook.com/CSAGHANA' }, { label: 'X', href: 'https://x.com/CSAGhana' }, { label: 'Instagram', href: 'https://www.instagram.com/csaghana/' }, { label: 'LinkedIn', href: 'https://www.linkedin.com/company/cyber-security-authority/' }],
  legal: site as Link[],
};

export const index: (Entry & { kind: string; more?: string })[] = [
  { label: 'Report an incident', path: 'report/', text: 'Call or text 292, day and night.', kind: 'Help', more: 'phone whatsapp email hacked scammed stolen money help police complaint' },
  ...scams.map((s) => ({ label: s.label, path: `scams/${s.slug}/`, text: s.text, kind: 'Scam', more: s.words })),
  { label: 'All scams', path: 'scams/', text: 'How each one works, and what to do.', kind: 'Scam', more: 'fraud list' },
  { label: 'Alerts', path: 'alerts/', text: 'Warnings from CERT-GH, newest first.', kind: 'Alert', more: alerts.map((a) => a.title).join(' ') },
  ...advice.map((a) => ({ ...a, kind: 'Advice', more: 'password update backup bullying grooming parents website staff sharepoint' })),
  ...licences.map((a) => ({ ...a, kind: 'Licence', more: 'csp ce cp provider establishment professional certificate renew tier register fee' })),
  ...organisations.map((a) => ({ ...a, kind: 'Organisations', more: 'cii infrastructure 24 hours bank audit computer emergency response team' })),
  ...about.map((a) => ({ ...a, kind: 'About', more: a.path.includes('info') ? 'rti request act 989' : a.path.includes('awareness') ? 'ncsam october' : a.path.includes('law') ? 'act 1038 penalty prison offence' : 'agbeti director board minister' })),
  { label: 'News', path: 'news/', text: 'What the Authority has been doing.', kind: 'News' },
  ...stories.map((s) => ({ label: s.title, path: `news/${s.slug}/`, text: s.text, kind: s.kind })),
  { label: 'Contact', path: 'contact/', text: 'Phone numbers, email and address.', kind: 'Help', more: 'telephone office visit' },
  ...site.map((s) => ({ ...s, kind: 'About this website' })),
];
