// The content of the NITA example. Facts come from nita.gov.gh, read on 1 January 2027, and are put in plainer words.
// Where NITA has not confirmed something, leave it out or say who to ask. Never fill a gap with a guess.
import { url } from './url';
import type { Agency } from './agency';
import seal from '../assets/nita/seal.png';
import markOnDark from '../assets/nita/seal-on-dark.png';
/** An address inside the example, such as at('services/'). */
export const at = (path = '') => url(`/examples/nita/${path}`);

export const portal = {
  main: 'https://regulatory.nita.gov.gh/',
  professionals: 'https://regulatory.nita.gov.gh/portal/regulatory/registration-of-it-professionals',
  companies: 'https://regulatory.nita.gov.gh/portal/regulatory/registration-of-it-firms',
  check: 'https://regulatory.nita.gov.gh/verify-certificate',
  dataCentres: 'https://dc.regulatory.nita.gov.gh/',
};
export const contact = {
  phone: '+233 302 953 398', email: 'info@nita.gov.gh', hours: 'Monday to Friday, 8am to 5pm',
  address: 'Abdul Diouf Road, Ridge, 3rd Floor, Ministry of Communications Office Complex, Accra, Ghana',
  post: 'PMB Ministries Post Office, Accra', digital: 'GA-079-039', map: 'https://ghanapostgps.com/map/?search=GA-079-039',
  payments: 'certification@nita.gov.gh', support: 'support@nita.gov.gh', supportPhone: '+233 302 661 777', govcert: 'govcert@nita.gov.gh',
};
export const social = [
  { label: 'Facebook', href: 'https://www.facebook.com/NitaGhana' }, { label: 'X', href: 'https://x.com/NITAGhana' },
  { label: 'Instagram', href: 'https://www.instagram.com/nitaghana/' }, { label: 'LinkedIn', href: 'https://www.linkedin.com/company/national-information-technology-agency---nita-ghana' },
];

export interface Entry { label: string; path: string; text: string }
export const services: Entry[] = [
  { label: 'IT professionals', path: 'services/it-professionals/', text: 'Get certified as a technician, graduate, practitioner or professional.' },
  { label: 'IT companies', path: 'services/it-companies/', text: 'Register a company that supplies IT services or equipment to government.' },
  { label: 'Data centres', path: 'services/data-centres/', text: 'Register before you build, and again before you serve customers.' },
  { label: 'Check a certificate', path: 'services/check-a-certificate/', text: 'Make sure a person or company is certified before you hire them.' },
  { label: 'What you need to apply', path: 'services/what-you-need/', text: 'Answer one question to get your list of documents.' },
  { label: 'Online portals', path: 'services/portals/', text: 'The websites where you apply, pay, check or bid.' },
];
export interface Shared extends Entry { slug: string; title: string; lede: string; who: string; parts: { title: string; text?: string; list?: string[]; steps?: { title: string; text: string }[] }[]; ask: string; open?: { label: string; href: string } }
export const shared: Shared[] = [
  { slug: 'digital-certificates', label: 'Digital certificates', path: 'services/digital-certificates/', title: 'Digital certificates and signatures', text: 'Secure a website, sign in safely or sign documents, with the National PKI.',
    lede: 'The National Public Key Infrastructure (PKI) gives websites, people and documents a digital proof of who they are.', who: 'Government institutions, IT companies and IT service providers',
    parts: [
      { title: 'What you can get', list: ['Web server certificates, to secure websites and applications with SSL/TLS.', 'Client certificates, so staff and citizens can sign in to secure systems with more than a password.', 'Document signing, for legally binding signatures on contracts, memos and official records.'] },
      { title: 'How it works', steps: [
        { title: 'Prove who you are', text: 'You give your identity documents to a Registration Authority. It checks them against national databases.' },
        { title: 'Get your keys', text: 'A pair of keys is made for you. The private key is kept on a smart card, a USB token or a central secure device.' },
        { title: 'Get your certificate', text: 'The Certifying Authority links the public key to your identity and issues an X.509 certificate.' },
        { title: 'Sign and check', text: 'People who receive your documents can check your signature. The Certifying Authority also renews and cancels certificates.' } ] } ],
    ask: 'There is no online form. Contact NITA to ask for a certificate.' },
  { slug: 'g-cloud', label: 'G-Cloud', path: 'services/g-cloud/', title: 'G-Cloud for government', text: 'Cloud computing for public agencies that hold sensitive data.',
    lede: 'Secure cloud computing that can grow with your needs, kept for public agencies that hold sensitive data about citizens.', who: 'Ministries, departments, agencies and assemblies',
    parts: [], ask: 'Contact NITA to find out if your institution can use G-Cloud, and how to start.' },
  { slug: 'national-data-centre', label: 'National Data Centre', path: 'services/national-data-centre/', title: 'National Data Centre', text: 'Hosting, storage and space for government systems.',
    lede: "One secure place for the computing, storage, hosting and networks that Ghana's digital government runs on.", who: 'Government institutions',
    parts: [{ title: 'What it offers', list: ['Hosting for government systems.', 'Space for your own equipment, in a quarter, half or full rack.', 'Physical security.', 'Recovery from a second site after a disaster.'] }],
    ask: 'There is no online form. Contact NITA to ask about hosting or rack space.' },
  { slug: 'smartworkplace', label: 'Smartworkplace', path: 'services/smartworkplace/', title: 'Smartworkplace', text: 'The workplace platform for public servants.',
    lede: 'The government workplace platform for public servants.', who: 'Ministries, departments, agencies and assemblies',
    parts: [{ title: 'How to use it', text: 'Open Smartworkplace and sign in with your government account.' }],
    ask: 'Contact NITA if you have a question about Smartworkplace.', open: { label: 'Go to Smartworkplace', href: 'https://smartworkplace.gov.gh/' } },
];
export const help: Entry[] = [
  { label: 'Common questions', path: 'help/', text: 'Payments, certificates and policy documents.' },
  { label: 'Pay for certification', path: 'help/paying/', text: 'By bank card, mobile money, USSD or at a bank.' },
  { label: 'Report a cyber incident', path: 'help/report-an-incident/', text: 'What to do first when a government system is attacked.' },
  { label: 'GovCERT', path: 'help/govcert/', text: 'The team that protects government systems from attack.' },
  { label: 'Make a complaint', path: 'complaint/', text: 'Tell NITA about a delay, a mistake or how you were treated.' },
];
export const about: Entry[] = [
  { label: 'What NITA does', path: 'about/', text: 'Its job, its aims and its values.' },
  { label: 'Duties under the law', path: 'about/duties/', text: 'What Act 771 tells NITA to do.' },
  { label: 'Board and management', path: 'about/people/', text: 'Who sits on the Board and who runs each department.' },
  { label: 'Departments', path: 'about/departments/', text: 'The nine departments, and what each one does.' },
  { label: 'History', path: 'about/history/', text: 'From the ICT policy of 2003 to NITA in 2008.' },
  { label: 'Digital projects', path: 'about/digital-projects/', text: 'Digital identity, payments, data exchange and the proposed document wallet.' },
  { label: 'Right to information', path: 'about/right-to-information/', text: 'How to ask for information NITA holds.' },
  { label: 'Partner with NITA', path: 'about/partner/', text: 'How investors and partners can work with NITA.' },
];

/** What to upload, by who is applying. */
const card = 'Scanned copy of your Ghana Card';
export const categories = [
  { id: 'technician', label: 'IT technician', hint: 'You have a diploma', needs: ['Diploma in IT, engineering or a related field, from an accredited institution', card] },
  { id: 'graduate', label: 'IT graduate', hint: 'You have a graduate certificate', needs: ['Graduate certificate in IT, engineering or a related field, from an accredited institution', card] },
  { id: 'practitioner', label: 'IT practitioner', hint: 'You have a diploma or a graduate certificate', needs: ['Diploma or graduate certificate in IT, engineering or a related field, from an accredited institution', card] },
  { id: 'professional', label: 'IT professional', hint: 'You have a professional certificate in your area', needs: ['Professional certificate in your area, from an accredited institution', card, 'Letters from your employers covering the last 5 years, as PDF files, to confirm your integrity', 'Statements from two referees who know you'] },
];
export const company = ['Business registration certificate (the new combined certificate from the Registrar-General)', 'Certificate of incorporation, from the Registrar-General', 'Certificate to commence business, from the Registrar-General', 'Tax Identification Number (TIN)', 'Digital address', "Certified copies of shareholders' certificates, if your type of company has them"];
export const companyRules = "The company's regulations";
export const foreign = ['Proof of registration with a contractor or a local partner', "Proof of the company's current registration in its home country"];
export const building = ['Architectural plans', 'Site information', 'Compliance declarations', 'Technical documents'];
export const opening = ['As-built drawings', 'Final approvals from regulators', 'Governance documents', 'Details of how you will operate'];

export const kinds = { act: 'Act', standard: 'Standard', framework: 'Framework', policy: 'Policy' } as const;
export interface Doc {
  slug: string; title: string; kind: keyof typeof kinds; text: string;
  /** The name on the document itself. */
  official: string;
  number?: string; year?: string; issuer?: string; version?: string; status?: 'Draft' | 'Under review';
  who: string; covers: string[]; list?: string[]; topics: string;
  /** What to read or do next, inside this website. */
  next?: { label: string; path: string; text: string }[];
  related: string[]; email?: string;
}
const government = 'Ministries, departments, agencies, and metropolitan, municipal and district assemblies';
const frameworks = ['e-gif', 'enterprise-architecture'];
export const standards: Doc[] = [
  { slug: 'act-771', title: 'National Information Technology Agency Act, 2008 (Act 771)', official: 'National Information Technology Agency Act, 2008', number: 'Act 771', year: '2008', issuer: 'Parliament of Ghana', kind: 'act', text: 'The law that set up NITA and lists its duties.',
    who: 'NITA, the organisations it licenses, and the people who use their services', topics: 'Certification and registration, ICT law, ICT standards',
    covers: ['Parliament passed this Act in 2008 to set up NITA. NITA puts the government\'s ICT policy into action, and regulates information and communications technology in Ghana.', 'Section 2 gives NITA four aims:'], list: ['regulate how technology is provided', 'make sure that technology is of good quality', 'promote standards of efficiency', 'make sure the quality of service is high.'],
    next: [{ label: 'Duties under the law', path: 'about/duties/', text: 'Everything the Act tells NITA to do, in plain words.' }, { label: 'The Bill that would replace it', path: 'news/nita-authority-bill/', text: 'A 2025 Bill would turn NITA from an Agency into an Authority.' }, { label: 'Certification', path: 'services/', text: 'Services for IT professionals, IT companies and data centres.' }], related: ['act-772', ...frameworks] },
  { slug: 'act-772', title: 'Electronic Transactions Act, 2008 (Act 772)', official: 'Electronic Transactions Act, 2008', number: 'Act 772', year: '2008', issuer: 'Parliament of Ghana', kind: 'act', text: 'The law on electronic transactions. NITA puts it into effect, and is the certifying agency under it.',
    who: 'NITA and the organisations it licenses', topics: 'Digital trust and PKI, ICT law',
    covers: ['This is the law on electronic transactions in Ghana. NITA puts it into effect and enforces it, together with Act 771.', 'Under this Act, NITA:'], list: ['is the certifying agency', 'keeps registers of approved equipment', 'settles disputes that licence holders bring to it', 'sets the measures of service quality that licence holders must report on', 'investigates price-fixing and other unfair trade.'],
    next: [{ label: 'Digital certificates and signatures', path: 'services/digital-certificates/', text: 'Secure a website, sign in safely or sign documents.' }, { label: 'The Bill that would replace it', path: 'news/electronic-transactions-bill/', text: 'The Electronic Transactions Bill, 2025.' }], related: ['act-771'] },
  { slug: 'data-centres', title: 'Data centres', official: 'NITA Data Centre Standards', number: 'NITA Data Centre Standard', kind: 'standard', status: 'Draft', text: 'How to plan and design a data centre for government systems.',
    who: government, topics: 'Government infrastructure, ICT standards',
    covers: ['Everything in an IT system comes from the data centre or passes through it. That makes it critical to plan its design well.', 'This standard is for government data centres. Commercial data centres register with NITA instead.'],
    next: [{ label: 'Register a data centre', path: 'services/data-centres/', text: 'For commercial data centres, before building and before opening.' }, { label: 'National Data Centre', path: 'services/national-data-centre/', text: 'Hosting, storage and space for government systems.' }], related: ['it-infrastructure', 'recovery-and-backup', 'lan-and-wan'] },
  { slug: 'electronic-records', title: 'Electronic records and data management', official: 'NITA Electronic Records and Data Management Standards', number: 'NITA Electronic Records Standard V1', kind: 'standard', version: 'Version 1', status: 'Under review', text: 'How to keep electronic records authentic, reliable, complete and usable.',
    who: government, topics: 'E-government, ICT standards',
    covers: ['Government bodies need to manage electronic records well, from the day they are made. This standard sets out to make sure that every record is:'], list: ['authentic, so people can trust that it is what it says it is', 'reliable', 'whole, with nothing changed or missing', 'usable when someone needs it.'],
    next: [{ label: 'Right to information', path: 'about/right-to-information/', text: 'How people can ask NITA for the information it holds.' }], related: ['it-governance', 'recovery-and-backup', 'data-privacy'] },
  { slug: 'it-governance', title: 'IT governance', official: 'NITA IT Governance Standards', number: 'NITA IT Governance Standard V1', kind: 'standard', version: 'Version 1', status: 'Under review', text: 'The culture, policies and practices that keep IT open and accountable.',
    who: government, topics: 'E-government, ICT standards',
    covers: ['IT governance is the part of corporate governance that deals with IT. It lets leaders oversee IT, and lets others see how decisions are made.', 'This standard covers:'], list: ['culture', 'how IT is organised', 'policies', 'day-to-day practices.'], related: ['it-infrastructure', 'information-security', 'systems-and-applications'] },
  { slug: 'lan-and-wan', title: 'LAN and WAN', official: 'NITA LAN/WAN Standards', number: 'NITA LAN/WAN Standard V1', kind: 'standard', version: 'Version 1', status: 'Under review', text: 'Cabling for data, voice and video when you install or maintain a network.',
    who: government, topics: 'Government infrastructure, ICT standards',
    covers: ['This guide gives the standards for structured cabling in government offices. Follow them when you install or maintain a network for:'], list: ['data', 'voice', 'video conferencing.'], related: ['it-infrastructure', 'data-centres'] },
  { slug: 'it-infrastructure', title: 'Management of IT infrastructure', official: 'NITA Management of IT Infrastructure Standards', number: 'NITA Management of IT Infrastructure V2', kind: 'standard', version: 'Version 2', status: 'Under review', text: 'Common standards for ministries, departments, agencies and assemblies.',
    who: government, topics: 'Government infrastructure, ICT standards',
    covers: ['This standard guides government bodies in using common standards to manage their IT infrastructure.'],
    next: [{ label: 'G-Cloud', path: 'services/g-cloud/', text: 'Cloud computing for public agencies that hold sensitive data.' }, { label: 'National Data Centre', path: 'services/national-data-centre/', text: 'Hosting, storage and space for government systems.' }], related: ['data-centres', 'lan-and-wan', 'it-governance'] },
  { slug: 'recovery-and-backup', title: 'Recovery and backup', official: 'NITA Recovery and Backup Standards', number: 'NITA Recovery and Backup Standard', kind: 'standard', status: 'Under review', text: 'How to protect information and get it back after a loss.',
    who: government, topics: 'Cyber security, ICT standards',
    covers: ['Keeping information safe matters more to Ghana every year, as the rules change and technology moves on. This standard is about backing up information, and recovering it after a loss.'],
    next: [{ label: 'Report a cyber incident', path: 'help/report-an-incident/', text: 'What to do first when a government system is attacked.' }], related: ['information-security', 'data-centres', 'electronic-records'] },
  { slug: 'systems-and-applications', title: 'Systems and applications', official: 'NITA Systems and Applications Standards', number: 'NITA Systems and Applications Standard V1', kind: 'standard', version: 'Version 1', status: 'Under review', text: 'How to build, buy, install and look after applications in government.',
    who: government, topics: 'E-government, ICT standards',
    covers: ['This standard is for computer applications that government uses for its administrative work. It covers how to:'], list: ['develop an application', 'buy and install one', 'maintain and manage it.'], related: ['e-gif', 'enterprise-architecture', 'it-governance'] },
  { slug: 'e-gif', title: 'e-Government Interoperability Framework (e-GIF)', official: 'Ghana e-Government Interoperability Framework', number: 'e-GIF Version 2.0', kind: 'framework', version: 'Version 2.0', status: 'Draft', text: 'How government systems should work together.',
    who: 'Government bodies', topics: 'E-government, ICT standards',
    covers: ['NITA is developing this framework for IT in government. It will help government systems work together, as services across Ghana become digital.', 'The draft was written in 2021 for government bodies and others to review.'],
    next: [{ label: 'Digital projects', path: 'about/digital-projects/', text: 'The shared systems behind Ghana\'s digital services.' }], related: ['enterprise-architecture', 'systems-and-applications', 'act-771'] },
  { slug: 'enterprise-architecture', title: 'Government of Ghana Enterprise Architecture (GGEA)', official: 'Government of Ghana Enterprise Architecture Framework', number: 'GGEA Version 2.0', kind: 'framework', version: 'Version 2.0', status: 'Draft', text: 'How agencies can share services and deliver them smoothly.',
    who: 'Government bodies', topics: 'E-government, ICT standards',
    covers: ['NITA is developing this framework alongside the e-GIF. It will encourage government bodies to share services, and to deliver them without gaps between one office and the next.', 'The draft was written in 2021 for government bodies and others to review.'],
    next: [{ label: 'Digital projects', path: 'about/digital-projects/', text: 'The shared systems behind Ghana\'s digital services.' }], related: ['e-gif', 'systems-and-applications', 'act-771'] },
  { slug: 'data-privacy', title: 'Data privacy policy statement', official: 'NITA Data Privacy Policy Statement', kind: 'policy', text: 'What personal data NITA collects, how it uses it, and your rights.', email: 'legal@nita.gov.gh',
    who: 'People who use NITA\'s website and services, or come to its events', topics: 'ICT law',
    covers: ['This statement explains how NITA handles personal data. It covers:'], list: ['what NITA collects', 'how it uses and shares it', 'how it is stored in Ghana', 'your rights', 'who to contact.'],
    next: [{ label: 'Privacy on this website', path: 'privacy/', text: 'What this website collects, and why.' }], related: ['information-security', 'electronic-records'] },
  { slug: 'information-security', title: 'Information security policy statement', official: 'NITA Information Security Policy Statement', kind: 'policy', text: 'How NITA protects the information it manages, in line with ISO/IEC 27001.',
    who: 'NITA', topics: 'Cyber security',
    covers: ['NITA promises to protect the information it manages, through a management system in line with the international standard ISO/IEC 27001. That means keeping information:'], list: ['confidential, so only the right people see it', 'correct and complete', 'available when it is needed.'],
    next: [{ label: 'GovCERT', path: 'help/govcert/', text: 'The team that protects government systems from attack.' }], related: ['data-privacy', 'recovery-and-backup', 'it-governance'] },
];

export interface Story { slug: string; title: string; kind: 'News' | 'Notice' | 'Event'; date: string; text: string; source: string; picture?: 'commerce' | 'wallet-event' | 'ict-week'; closed?: string; body: (string | { title: string } | { list: string[] })[] }
const from = (slug: string) => `https://nita.gov.gh/news-notices/${slug}/`;
const asked = 'NITA asked for comments from government bodies, companies, professional groups, universities, civil society, development partners and the public.';
const after = (bill: string) => `NITA said it would then finish the ${bill} and send it to the Minister, who would take it to Cabinet and Parliament.`;
export const stories: Story[] = [
  { slug: 'national-ict-week-2026', title: 'National ICT Week 2026', kind: 'Event', date: '2026-08-13', picture: 'ict-week', text: 'Four days on creating opportunities across Ghana\'s digital ecosystem. This event has taken place.', source: from('national-ict-week-2026'), closed: 'This event has taken place. It ran from 17 to 20 August 2026.',
    body: ['The theme was "Innovation At Scale: Creating Opportunities Across Ghana\'s Digital Ecosystem".', { title: 'When and where' }, { list: ['17 to 20 August 2026', '9am to 3:30pm each day', 'Cedi Conference Centre, University of Ghana, Legon'] }, { title: 'Sponsors' }, 'The poster shows Broadspectrum, Smart Infraco, Huawei, GDS Africa, MTN, Margins Group, IPMC, CSquared and Mingo Blox as sponsors.'] },
  { slug: 'digital-commerce', title: 'Making online trade in Ghana safer', kind: 'News', date: '2026-06-25', picture: 'commerce', text: 'NITA and GIZ Ghana brought regulators and businesses together to discuss a national guide for e-commerce.', source: from('strengthening-ghanas-digital-commerce-ecosystem'),
    body: ['NITA and GIZ Ghana held a focus group discussion on the National E-Commerce Practitioners Guide, through the Pan-African E-Commerce Initiative (PeCI). The guide is meant to support a safer and more inclusive online market that puts consumers first.', 'Regulators, businesses, development partners and others in e-commerce looked at what holds back online trade. They talked about AI tools, automated monitoring and closer work between regulators.', { title: 'What they discussed' }, { list: ['Protecting consumers, so they can buy online with confidence', 'Cyber security for online shops and platforms', 'Digital payments that people can trust', 'Better coordination between regulators', 'New ideas, including AI tools and automated monitoring', 'Growth that includes everyone'] }, 'Dr. Mark-Oliver Kevor, Director-General of NITA, said that government, regulators, industry and development partners must work together to protect consumers and help Ghana benefit from the digital economy.'] },
  { slug: 'document-wallet', title: 'Shaping a digital document wallet for Ghana', kind: 'News', date: '2026-06-25', picture: 'wallet-event', text: 'Government, banks, universities and technology companies discussed the proposed Ghana Electronic Document Wallet.', source: from('nita-engages-stakeholders-on-ghana-electronic-document-wallet-ecosystem'),
    body: ['NITA held an early meeting with the market on the proposed Ghana Electronic Document Wallet (GEDW). People came from government, universities, finance, technology companies, start-ups and the private sector.', 'The wallet is expected to change how people, businesses and institutions receive, manage, share and check digital documents. The aim is less paper, less checking by hand and less document fraud.', { title: 'Main points' }, { list: ['Institutions need systems that trust and work with each other', 'Documents must be issued and checked securely', 'Fraud and paperwork should fall', 'People should control their own personal data', 'Public and private services should be easier to use', 'Public Key Infrastructure (PKI) can keep transactions secure'] }, { title: 'Who spoke' }, { list: ['Ing. Dr. Mark-Oliver Kevor, Director-General of NITA, on why trusted digital systems matter for development', 'Mr. Emmanuel Ofori, Director for Innovation at the Ministry of Communication, Digital Technology and Innovations, on protecting personal data while improving access', 'Mr. Solomon Kofi Richardson, Head of Technical Services at NITA, on how the wallet would be designed, governed and introduced'] }] },
  { slug: 'data-harmonisation-bill', title: 'Comments on the Data Harmonisation Bill, 2025', kind: 'Notice', date: '2025-10-17', text: 'A proposed law on sharing data of public interest through a National Data Exchange Platform. Closed.', source: from('invitation-for-comments-nita-data-harmonisation-bill-2025'), closed: 'This consultation has closed. It ran from 19 to 27 November 2025. NITA will publish news about the Bill here.',
    body: ['The Bill would set rules for sharing data between public and private institutions, and for making their data and systems work together.', 'Data of public interest would move through a secure National Data Exchange Platform. The aim is better services, better policy and progress on national digital plans. NITA looks after the draft Bill.', { title: 'Who was asked' }, asked, { title: 'What happens next' }, after('Bill')] },
  { slug: 'electronic-transactions-bill', title: 'Comments on the Electronic Transactions Bill, 2025', kind: 'Notice', date: '2025-10-17', text: 'A proposed law to replace the Electronic Transactions Act, 2008 (Act 772). Closed.', source: from('invitation-for-comments-electronic-transactions-bill-2025'), closed: 'This consultation has closed. It ran from 17 to 31 October 2025. NITA will publish news about the Bill here.',
    body: ['NITA reviewed the Electronic Transactions Act, 2008 (Act 772) and drafted a new Bill to replace it.', { title: 'What the Bill covers' }, { list: ['Electronic communications', 'Digital signatures', 'Cyber security standards', 'Electronic government services'] }, { title: 'Who was asked' }, asked, { title: 'What happens next' }, after('Bill')] },
  { slug: 'nita-authority-bill', title: 'Comments on the National Information Technology Authority Bill, 2025', kind: 'Notice', date: '2025-10-17', text: 'A proposed law to turn NITA from an Agency into an Authority. Closed.', source: from('invitation-for-comments-national-information-technology-authority-bill-2025'), closed: 'This consultation has closed. It ran from 17 to 31 October 2025. NITA will publish news about the Bill here.',
    body: ['NITA reviewed the law that set it up, the National Information Technology Agency Act, 2008 (Act 771). The new Bill would make NITA an Authority, with more independence and stronger powers to regulate and enforce.', { title: 'What would change' }, { list: ['IT service providers would need a licence.', 'New technologies could be tested under a sandbox framework.', 'The law would cover AI, blockchain, the Internet of Things and cloud infrastructure.', 'Working without a licence and false certification would be offences.', 'The Authority could suspend or cancel licences, charge penalties, close premises and seize assets.', 'A licensed company would run government operations and infrastructure, as the e-Government ICT operator.'] }, { title: 'Who was asked' }, asked, { title: 'What happens next' }, after('Bill')] },
  { slug: 'national-ict-week-2025', title: 'National ICT Week 2025: call for sponsors', kind: 'Event', date: '2024-12-05', text: 'NITA invited organisations to sponsor National ICT Week 2025. This event has taken place.', source: from('national-ict-week-2025-call-for-sponsorship'), closed: 'This event has taken place. It was planned for 25 to 29 August 2025.',
    body: ['NITA planned National ICT Week 2025 to bring together people who work in technology, business leaders and innovators, to share ideas and celebrate progress in Ghana.', { title: 'What sponsors were offered' }, { list: ['A chance to reach government, industry and young people', 'Packages for sponsors and exhibitors', 'A way to support education, innovation and technology in Ghana'] }] },
  { slug: 'data-centre-rules', title: 'Planning rules for data centres and the cloud', kind: 'News', date: '2024-03-12', text: 'A three-day workshop with Smart Africa looked at how Ghana should regulate data centres and cloud services.', source: from('nita-engages-stakeholders-for-effective-data-centre-and-cloud-regulations'),
    body: ['NITA held a three-day workshop on how to regulate data centres and cloud services. Smart Africa was co-host.', { title: 'When and where' }, { list: ['20 February 2024, Accra City Hotel, with members of the Parliamentary Select Committee on Communication', '21 and 22 February 2024, Mensvic Grand Hotel, East Legon'] }, { title: 'What was said' }, 'Hon. Mrs. Ursula Owusu-Ekuful, then Minister of Communications and Digitalization, said data matters more each year and needs clear rules. The Minister pointed to the National Data Centre and the Government Cloud, and hoped to see Ghana become a regional hub for data centres.', 'Mr. Solomon Richardson, Director of Technical Services, spoke for the Director General. He said Acts 771 and 772 give NITA the job of regulating critical databases.', 'People at the workshop asked NITA to adopt rules that can adapt as the technology changes. The Arab Bank for Economic Development in Africa (BADEA) and GIZ supported the work.'] },
  { slug: 'media-workshop', title: 'Helping the media report on technology', kind: 'News', date: '2023-11-29', text: 'More than 70 people joined a workshop for journalists in Greater Accra.', source: from('nita-builds-capacity-of-media-practitioners-in-ict'),
    body: ['NITA and GIZ held a workshop for journalists in the Greater Accra Region on Tuesday 14 November 2023. More than 70 people came, including morning show hosts, journalists and staff of other agencies.', 'The workshop explained what NITA does and how it works with its sister agencies.', { title: 'Who presented' }, { list: ['NITA', 'National Communications Authority (NCA)', 'Cyber Security Authority (CSA)', 'Ghana Investment Fund for Electronic Communications (GIFEC)'] }, 'Richard Okyere-Fosu, then Director General, spoke about the media\'s part in changing how people see NITA, and about checking that IT equipment brought into Ghana meets the required standards.', 'Journalists asked about artificial intelligence, data centres and bringing digital services to communities.'] },
];

export const board = [
  { name: 'Ms. Estelle Akofio-Sowah', role: 'Chairperson', photo: 'akofio-sowah' }, { name: 'Mr. Yaw Amoah-Yeboah', role: 'Member', photo: 'amoah-yeboah-board' },
  { name: 'Prof. Akumey-Affizie', role: 'Member', photo: 'akumey-affizie' }, { name: 'Mr. Gbeasor Alain', role: 'Member', photo: 'gbeasor' },
  { name: 'Mr. Nkansah Dwira', role: 'Member', photo: 'nkansah-dwira' }, { name: 'Mr. George Anti Ohene', role: 'Member' },
  { name: 'Ms. Angela Kyeremateng-Jimoh', role: 'Member', photo: 'kyeremateng-jimoh' }, { name: 'Mr. Kwasi Danso Amoah', role: 'Member', photo: 'danso-amoah' },
  { name: 'Mr. Samuel Antwi-Gyekye', role: 'Member', photo: 'antwi-gyekye' }, { name: 'Mr. Bernard Kofi Edem Dzinyela, Esq', role: 'Board Secretary', photo: 'dzinyela' },
];
export const management = [
  { name: 'Mr. Boadu', role: 'Director, Finance & Administration', photo: 'boadu' }, { name: 'Mr. Solomon Richardson', role: 'Director of Technical Services', photo: 'richardson' },
  { name: 'Mr. Musah Issah', role: 'Director of Regulatory Department', photo: 'issah' }, { name: 'Ms. Samantha Odonkor', role: 'Head of Human Resource', photo: 'odonkor' },
  { name: 'Mr. Haruna Mohammed', role: 'Head of Research and Development', photo: 'mohammed' }, { name: 'Mrs. Florence Adzayao', role: 'Head of Consumer Affairs', photo: 'adzayao' },
];

/** About the website itself. These are in the last line of the footer. */
export const site: Entry[] = [
  { label: 'Privacy', path: 'privacy/', text: 'What this website collects, and why.' },
  { label: 'Cookies', path: 'cookies/', text: 'The cookies we use, and how to change your choice.' },
  { label: 'Accessibility', path: 'accessibility/', text: 'How easy this website is to use, and how to report a problem.' },
  { label: 'Disclaimer', path: 'disclaimer/', text: 'What you can rely on, and how you can use what is here.' },
  { label: 'Site map', path: 'site-map/', text: 'Every page on this website.' },
];

export const menu = [
  { label: 'Services', path: 'services/', links: [...services, ...shared] }, { label: 'Standards and law', path: 'standards/', links: [{ label: 'Act 771', path: 'standards/act-771/', text: '' }, { label: 'Act 772', path: 'standards/act-772/', text: '' }, { label: 'Standards', path: 'standards/?type=standard', text: '' }, { label: 'Frameworks', path: 'standards/?type=framework', text: '' }, { label: 'Policies', path: 'standards/?type=policy', text: '' }] },
  { label: 'Help', path: 'help/', links: help.slice(1) }, { label: 'News', path: 'news/' }, { label: 'About', path: 'about/', links: about.slice(1) },
] as { label: string; path: string; links?: Entry[] }[];

/** Other words people may search for, by page. */
const words: Record<string, string> = {
  'services/it-professionals/': 'certified certification certificate register technician graduate practitioner training fee cost ghana card',
  'services/it-companies/': 'certified certification certificate business supplier vendor contractor tin fee cost', 'services/data-centres/': 'registration construction operational tier fee cost',
  'services/check-a-certificate/': 'verify certified qr code', 'services/what-you-need/': 'certified certification documents checklist',
  'services/digital-certificates/': 'pki ssl tls signature digital signing', 'services/g-cloud/': 'hosting cloud', 'services/national-data-centre/': 'colocation rack server',
  'help/': 'faq', 'help/paying/': 'payment momo mtn telecel airteltigo fee cost invoice ghana.gov', 'help/govcert/': 'cert incident response security advisory forensics malware', 'services/portals/': 'login sign in account tender bid ghaneps procurement ghana.gov', 'about/departments/': 'units structure organogram staff', 'about/partner/': 'investor investment partnership proposal', 'help/report-an-incident/': 'govcert hack attack virus cyber security', 'complaint/': 'complain problem',
  'about/duties/': 'mandate functions', 'about/people/': 'director general chairperson leadership staff', 'about/history/': 'gicted ict4ad', 'about/digital-projects/': 'gedw dpi x-road ghana card wallet', 'about/right-to-information/': 'rti manual act 989',
};
/** Everything the search page can find. */
export const index: (Entry & { kind: string; more?: string })[] = [
  ...services.map((s) => ({ ...s, kind: 'Service' })), ...shared.map((s) => ({ ...s, label: s.title, kind: 'Service' })), ...help.map((s) => ({ ...s, kind: 'Help' })), ...about.map((s) => ({ ...s, kind: 'About' })),
  { label: 'Standards and law', path: 'standards/', kind: 'Standards', text: 'All the standards, frameworks, policies and Acts.' },
  ...standards.map((s) => ({ label: s.title, path: `standards/${s.slug}/`, text: s.text, kind: kinds[s.kind] as string, more: `${s.official} ${s.topics}` })),
  ...stories.map((s) => ({ label: s.title, path: `news/${s.slug}/`, text: s.text, kind: s.kind as string })),
  ...site.map((s) => ({ ...s, kind: 'About this website' })),
  { label: 'Contact NITA', path: 'contact/', kind: 'About', text: 'Phone, email, address and opening hours.', more: 'telephone office visit' },
].map((i) => ({ more: words[i.path], ...i }));

export const departments: { id: string; title: string; text: string; head?: string; units?: [string, string][] }[] = [
  { id: 'regulatory', title: 'Regulatory', text: 'Makes sure that people and companies follow the rules, hold the right licences and meet the standards.', head: 'Mr. Musah Issah', units: [['Monitoring and compliance', 'Checks that rules are followed, and supports enforcement.'], ['IT standards', 'Sets the standards for technology.'], ['Certifications', 'Runs certification, and checks systems against the standards.']] },
  { id: 'technical', title: 'Technical Services', text: 'Keeps the technology behind public services working.', head: 'Mr. Solomon Richardson', units: [['Enterprise architecture', 'Plans how systems fit together.'], ['Internal IT', 'Supports NITA\'s own staff and systems.'], ['IT infrastructure', 'Looks after networks and storage.'], ['IT applications', 'Builds and manages applications.'], ['Security Operations Centre', 'Watches systems and finds threats.']] },
  { id: 'finance', title: 'Finance and Administration', text: 'Runs the services that the rest of NITA depends on.', head: 'Mr. Boadu', units: [['Administration', 'Coordinates the work of the office.'], ['Estates', 'Looks after buildings and offices.'], ['Business development', 'Supports growth and partnerships.'], ['Transport', 'Plans transport for staff and work.'], ['Stores', 'Manages stock and supplies.'], ['Procurement', 'Buys goods and services, and manages suppliers.']] },
  { id: 'accounts', title: 'Accounts', text: 'Manages budgets, payments and financial reports, so that spending is open and accountable.' },
  { id: 'audit', title: 'Internal Audit', text: 'Checks risks and controls independently, to keep NITA well governed.' },
  { id: 'people', title: 'Human Resource', text: 'Hires and develops staff, and looks after their welfare.', head: 'Ms. Samantha Odonkor' },
  { id: 'legal', title: 'Legal', text: 'Advises on governance, contracts, policy and regulation.' },
  { id: 'research', title: 'Research and Planning', text: 'Studies new ideas and plans for the future.', head: 'Mr. Haruna Mohammed' },
  { id: 'consumer', title: 'Corporate and Consumer Affairs', text: 'Speaks for NITA, listens to the public and handles complaints.', head: 'Mrs. Florence Adzayao', units: [['Corporate affairs', 'Manages news and communication.'], ['Call centre', 'Answers questions and requests.'], ['Consumer affairs', 'Deals with concerns and feedback about services.']] },
];

export const agency: Agency = {
  key: 'nita', name: 'National Information Technology Agency', short: 'NITA', parent: 'NITA Ghana', source: 'nita.gov.gh', mark: seal, markOnDark, tone: 'white', search: true, cookie: 'gs-nita-cookies', problem: 'complaint/',
  menu, social, legal: site,
  quick: [{ label: 'Report a cyber incident', path: 'help/report-an-incident/' }, { label: 'Contact', path: 'contact/' }],
  contact: { address: contact.address, digitalAddress: contact.digital, phone: contact.phone, email: contact.email, hours: contact.hours },
  columns: [{ title: 'Services', links: services.slice(1) }, { title: 'Help', links: [...help.slice(1), { label: 'Contact', path: 'contact/' }] }, { title: 'About', links: about.slice(1) }],
};
