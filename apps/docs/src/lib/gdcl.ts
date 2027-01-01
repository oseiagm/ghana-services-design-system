// The content of the Ghana Digital Centres example, in plainer words. All of it was read on 1 January 2027. Never fill a gap with a guess.
// - Space, rooms, programmes, people and news up to 2023: gdcl.gov.gh.
// - Results and plans for 2025, and news from 2024 on: moc.gov.gh, the website of the Ministry.
// - The buildings: World Bank Group, 2019, Digital Economy for Ghana Diagnostic Report, box 2.4 (CC BY 3.0 IGO).
// - The Ghana Tech Lab: ghanatechlab.com. The board: the Ghanaian Times, 5 August 2025. The chair's full name and seat: parliament.gh.
// The rules for renting are from 2021. GDCL does not publish prices, opening hours, room sizes, tenders or a list of tenants.
import { into, type Agency, type Link } from './agency';
import mark from '../assets/gdcl/mark.png';
import markOnDark from '../assets/gdcl/mark-on-dark.png';
export interface Entry extends Link { text: string; more?: string }

export const contact = { address: 'Accra Digital Centre, Ring Road West, Accra', near: 'Next to the State Housing Company', digitalAddress: 'GA-174-3217', phone: '+233 30 397 8399', email: 'info@gdcl.gov.gh', map: 'https://ghanapostgps.com/map/?search=GA-174-3217' };
export const tel = (number: string) => `tel:${number.replaceAll(' ', '')}`;
export const say = (date: string) => new Date(date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
/** An email with the questions already in it. The person fills it in and sends it from their own email. */
export const letter = (subject: string, lines: string[]) => `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.map((l) => `${l}: `).join('\r\n'))}`;

export const space: Entry[] = [
  { label: 'Rent space', path: 'space/', text: 'Compare the kinds of space, and see what comes with them.', more: 'price cost rent rate fee workspace' },
  { label: 'Offices', path: 'space/offices/', text: 'For technology and outsourcing companies. Who can rent, and the rules.', more: 'tenant tenancy lease eligibility grade a commercial' },
  { label: 'Shared space', path: 'space/shared/', text: 'Desks, office suites and virtual offices for start-ups and small companies.', more: 'coworking co-working hot desk incubator freelancer' },
  { label: 'Apply for an office', path: 'space/apply/', text: 'The steps, what to send, and the lease.', more: 'application form documents advance rent lease' },
  { label: 'Outsourcing companies', path: 'space/outsourcing/', text: 'Space, staff and help for companies that do work for others.', more: 'bpo ites call centre contact center investor recruit' },
];
export const programmes: Entry[] = [
  { label: 'Programmes', path: 'programmes/', text: 'Training, and help for start-ups and students.', more: 'course join apply' },
  { label: 'Digital skills training', path: 'programmes/skills/', text: 'Courses for young people, groups and communities.', more: 'impact sourcing digital marketing advertising certificate free class coding' },
  { label: 'Help for start-ups', path: 'programmes/start-ups/', text: 'Training, competitions, and a chance to meet investors.', more: 'incubation acceleration seed funding pitch grant entrepreneur' },
  { label: 'Students and graduates', path: 'programmes/students/', text: 'Turn a final-year project into a business.', more: 'tdip tertiary digital innovation national service university' },
  { label: 'Events and projects', path: 'programmes/projects/', text: 'Festivals, conferences and contests we have run or planned.', more: 'ghana india hackathon developers techconnect jobs fair' },
];
export const centre: Entry[] = [
  { label: 'The Accra Digital Centre', path: 'centre/', text: 'What is here, and how old warehouses became offices.', more: 'adc building history world bank rockefeller facilities parking internet' },
  { label: 'Tech Lab and Innovation Hub', path: 'centre/hubs/', text: 'The two places here where people learn and test ideas.', more: 'mlab ihub ghana tech lab robotics ai makerspace' },
  { label: 'Getting here', path: 'visit/', text: 'The address, the map, and what to know before you come.', more: 'directions map location parking ring road west state housing' },
  { label: 'Group visits', path: 'tours/', text: 'Bring a school, a company or a team from government.', more: 'study tour excursion school trip delegation exchange' },
];
export const about: Entry[] = [
  { label: 'What we do', path: 'about/', text: 'Our job, our aims and our partners.', more: 'mission vision mandate partner ministry history 2017' },
  { label: 'Who leads us', path: 'about/leadership/', text: 'The chief executive, the heads of department and the board.', more: 'ceo dzifa gunu christine ansong management director chair' },
  { label: 'Results and plans', path: 'about/progress/', text: 'What we did in 2025, and what we are building.', more: 'ict hub solar electric jobs trained statistics impact report 24 hour' },
  { label: 'Right to information', path: 'about/right-to-information/', text: 'Ask for information that we hold.', more: 'rti act 989 request' },
];
export const rooms: Entry = { label: 'Meeting rooms', path: 'rooms/', text: 'An event centre, training rooms and a board room.', more: 'conference hall hire book venue workshop event' };
export const site: Entry[] = [
  { label: 'Privacy', path: 'privacy/', text: 'What this website collects, and why.' }, { label: 'Cookies', path: 'cookies/', text: 'The cookies we use, and your choice.' }, { label: 'Accessibility', path: 'accessibility/', text: 'How we make this website work for everyone.' }, { label: 'Site map', path: 'site-map/', text: 'Every page on this website.' },
];

export const leaders = [
  { name: 'Dzifa Gunu', role: 'Chief Executive Officer', text: ['In the post since 2025, appointed by President Mahama.', 'Worked in marketing, public relations and business development before this, and as a consultant from 2012 to 2024. Holds a master\'s degree in public relations.', 'Led Team Ghana at the AI for Good competition in Geneva in 2025.'] },
  { name: 'Christine Ansong', role: 'Deputy Chief Executive Officer', text: ['Trained in law at the Ghana School of Law and Wisconsin International University College. Also holds a master\'s degree in clinical psychology from the University of Ghana.', 'Has worked as a mental health consultant and as a board secretary.'] },
];
export const heads = [
  { name: 'Frank Ansong', role: 'Operations', text: 'Runs the buildings, renting and partnerships.' }, { name: 'Edward Aikins', role: 'Business Development and Innovations', text: 'Runs the work with start-ups.' },
  { name: 'Vivian Aku Gbade', role: 'Human Resources and Administration', text: 'Looks after staff and training.' }, { name: 'Bright Lorlornyo Dzisenu', role: 'Finance', text: 'Looks after budgets and accounts.' },
  { name: 'Rhodeline Naa Dei Dzanie', role: 'Procurement', text: 'Plans what we buy, and works with suppliers.' }, { name: 'Godsway Awinpang Paul', role: 'IT', text: 'Runs the network and our systems.' }, { name: 'Bridget Mensah', role: 'Corporate Affairs', text: 'Speaks for us, and runs our events.' },
];
export const partners = [
  { title: 'Development', text: 'World Bank, International Telecommunication Union, GIZ' }, { title: 'Training and start-ups', text: 'Terra AI, Aleph Holdings, Diaspora African Forum, Mudunuru Group' },
  { title: 'Projects', text: 'MTN, Youth Employment Agency, Scholarship Secretariat' }, { title: 'Universities', text: 'Riga Technical University' },
];

const ours = (slug: string) => ({ from: `https://gdcl.gov.gh/news-notices/${slug}/`, at: 'gdcl.gov.gh' }), ministry = (slug: string) => ({ from: `https://moc.gov.gh/news-notices/${slug}/`, at: 'moc.gov.gh' });
export interface Story { slug: string; date: string; title: string; text: string; body: string[]; from: string; at: string; photo?: 'launch'; next?: Link }
export const stories: Story[] = [
  { slug: 'space-for-outsourcing', date: '2026-05-13', title: 'Minister promises space for outsourcing companies', text: 'Requests for space will be treated as a priority.', ...ministry('minister-champions-expansion-of-ghanas-bpo-sector-at-high-level-industry-roundtable'), next: { label: 'Space and help for outsourcing companies', path: 'space/outsourcing/' },
    body: ['The Minister for Communication, Digital Technology and Innovations, Samuel Nartey George, met outsourcing companies in Accra on 13 May 2026. Concentrix hosted the meeting.', 'The Minister said the government will treat requests for space from investors as a priority. Companies will be able to use public buildings and networks, so that it costs less to start.', 'Concentrix plans to create 8,000 jobs by 2030. The Minister asked the company to double that.'] },
  { slug: 'new-board', date: '2025-08-05', title: 'A new board takes office', text: 'The Minister asked it to create digital jobs and help businesses grow.', from: 'https://ghanaiantimes.com.gh/minister-of-communications-inaugurates-ghana-digital-centres-limited-governing-board', at: 'the Ghanaian Times website', next: { label: 'Who leads us', path: 'about/leadership/' },
    body: ['The Minister for Communication, Digital Technology and Innovations, Samuel Nartey George, has sworn in a new board for Ghana Digital Centres. John Kwabena Bless Oti, the Member of Parliament for Nkwanta North, chairs it.', 'The Minister asked members to support new ideas and new businesses, and to help make Ghana a hub for digital innovation in Africa.'] },
  { slug: 'first-half-of-2025', date: '2025-07-02', title: '219 young people trained in the first half of 2025', text: 'The Minister also reported on start-ups, jobs and a new building.', ...ministry('q2-briefing-mocdti-2nd-july-2025-07'), next: { label: 'Results and plans', path: 'about/progress/' },
    body: ['We trained 219 young people in the first half of 2025. They learned data analysis, software, digital marketing and skills for work. Trainees then did internships through our Jumpstart Programme.', 'We also helped 61 technology start-ups. With the Japan International Cooperation Agency, we held a workshop to hear what holds start-ups back. With GIZ, we brought people together to talk about fair rules for gig work.', 'The Minister gave these figures at a press briefing on 2 July 2025.'] },
  { slug: 'knowledge-and-skills-bank', date: '2024-09-19', title: 'A free learning website is launched at the Centre', text: 'The Ghana Knowledge and Skills Bank has lessons for every level of school.', photo: 'launch', ...ministry('government-launched-ghana-knowledge-and-skills-bank-portal-to-bridge-skills-gap'), next: { label: 'Hold an event here', path: 'rooms/' },
    body: ['The government launched the Ghana Knowledge and Skills Bank at the Accra Digital Centre. It is a website with free lessons and tutoring, from basic school to university. Some of it works without the internet.', 'The ministers for communications and for education at the time both spoke at the launch. The World Bank helped to pay for the project.'] },
  { slug: 'akim-oda-training', date: '2023-08-04', title: 'Ten days of digital training in Akim Oda', text: 'Everyone who took part got a certificate.', ...ours('akim-oda-digital-skills-training-2023-final-day'), next: { label: 'Digital skills training', path: 'programmes/skills/' },
    body: ['We have finished a 10-day course in Akim Oda. People learned to use a computer, Microsoft Office and Photoshop. They also built websites, and learned about digital marketing and AI tools.', 'Each person got a certificate.'] },
  { slug: 'training-for-constituencies', date: '2023-07-28', title: 'Members of Parliament can ask for training', text: 'We can teach digital skills in a constituency.', ...ours('digital-skills-training-for-constituencies'), next: { label: 'Ask for training where you live', path: 'programmes/skills/' },
    body: ['We have invited Members of Parliament to book digital skills training for the people they represent. We bring the course to the constituency.'] },
  { slug: 'diaspora-african-forum', date: '2023-07-19', title: 'An agreement to train call centre workers', text: 'We signed it with the Diaspora African Forum.', ...ours('gdcl-signs-mou-with-diaspora-african-forum'), next: { label: 'Outsourcing companies', path: 'space/outsourcing/' },
    body: ['We signed an agreement with the Diaspora African Forum on 13 July 2023. Together we will train young people to work in call centres, and help those who get a certificate to find a job.'] },
  { slug: 'pakistan-software-houses', date: '2023-06-02', title: 'Software companies in Pakistan make us a partner', text: 'Their association announced it at a summit in Morocco.', ...ours('gdcl-recognised-by-pakistan-software-houses-association'),
    body: ['The Pakistan Software Houses Association has made us a partner. It announced this at its summit in Morocco.'] },
  { slug: 'jobs-fair', date: '2020-12-03', title: 'Young people meet employers at a digital jobs fair', text: 'The Ghana Tech Lab held it at the Centre.', ...ours('accra-digital-jobs-fair-2020'), next: { label: 'Tech Lab and Innovation Hub', path: 'centre/hubs/' },
    body: ['The 2020 Accra Digital Jobs Fair was held at the Centre on 3 December 2020. The Ghana Tech Lab ran it with Developers in Vogue and the iSpace Foundation.', 'People met several employers in one day, and got help with their CVs.'] },
];

export const agency: Agency = {
  key: 'gdcl', name: 'Ghana Digital Centres Limited', short: 'Ghana Digital Centres', source: 'gdcl.gov.gh', mark, markOnDark, tone: 'white', search: true, cookie: 'gs-gdcl-cookies', problem: 'contact/',
  menu: [
    { label: 'Rent space', path: 'space/', links: space.slice(1) }, { label: 'Rooms', path: 'rooms/' }, { label: 'Programmes', path: 'programmes/', links: programmes.slice(1) },
    { label: 'The Centre', path: 'centre/', links: centre.slice(1) }, { label: 'News', path: 'news/' }, { label: 'About', path: 'about/', links: about.slice(1) },
  ],
  quick: [centre[2]!, { label: 'Contact', path: 'contact/' }],
  columns: [{ title: 'Space', links: [space[1]!, space[2]!, rooms, space[3]!] }, { title: 'Programmes', links: programmes.slice(1, 5) }, { title: 'The Centre', links: [centre[1]!, centre[3]!, about[1]!, about[2]!] }],
  contact: { address: contact.address, digitalAddress: contact.digitalAddress, phone: contact.phone, email: contact.email },
  social: [{ label: 'Facebook', href: 'https://web.facebook.com/GDCLghana' }, { label: 'X', href: 'https://twitter.com/gdclghana' }, { label: 'Instagram', href: 'https://www.instagram.com/gdclghana' }], legal: site,
};
export const at = into(agency);

export const index: (Entry & { kind: string })[] = [
  ...space.map((e) => ({ ...e, kind: 'Rent space' })), { ...rooms, kind: 'Meeting rooms' }, ...programmes.map((e) => ({ ...e, kind: 'Programmes' })), ...centre.map((e) => ({ ...e, kind: 'The Centre' })), ...about.map((e) => ({ ...e, kind: 'About' })),
  { label: 'News', path: 'news/', text: 'What we have been doing.', kind: 'News' }, ...stories.map((s) => ({ label: s.title, path: `news/${s.slug}/`, text: s.text, kind: 'News' })),
  { label: 'Contact', path: 'contact/', text: 'Phone, email, address and complaints.', kind: 'Help', more: 'telephone office complain complaint' }, ...site.map((s) => ({ ...s, kind: 'About this website' })),
];
