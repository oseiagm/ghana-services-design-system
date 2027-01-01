// The facts behind the Ghana Education Service example. They come from ges.gov.gh, read on 1 January 2027, and from the official pages it points to: the school placement portal (cssps.gov.gh, with its 2026 School Selection Guidelines from the Ministry of Education) and the BECE 2027 public notice of WAEC (waecgh.org).
// The term dates are from the calendar that GES released for basic schools, as printed by Graphic Online and Joy Online.
// Where they disagree, the newest and most specific page wins, and where that cannot be told the number is left out: the Act of 1995 or 1994 (Act 506), 15,000+ or 40,000+ schools, and the post box (M.45, or MB-45 on the April 2026 vacancy notice). The district list on ges.gov.gh holds test entries, so it is not used. Never fill a gap with a guess.
import { url } from './url';
import type { Agency } from './agency';
import mark from '../assets/ges/mark.png';

/** An address inside the example, such as at('schools/'). */
export const at = (path = '') => url(`/examples/ges/${path}`);
/** A page or file on the real website. */
export const ges = (path = '') => `https://ges.gov.gh/${path}`;
const doc = (name: string) => ges(`assets/uploads/documents/${name}.pdf`);
export const tel = (n: string) => `tel:${n.replaceAll(' ', '')}`;

export const contact = {
  phones: ['030 297 7663', '030 297 7667', '030 297 7668'], email: 'info@ges.gov.gh', hr: 'hrsecretariat@ges.gov.gh',
  post: 'P.O. Box M.45, Ministries Post Office, Accra', message: ges('contact.php'),
};
/** The placement portal, run for the Ministry of Education. */
export const cssps = { home: 'https://www.cssps.gov.gh/', manual: 'https://www.cssps.gov.gh/candidate-manual', vacancies: 'https://www.cssps.gov.gh/vacancies', guide: 'https://www.cssps.gov.gh/2026-School-Selection-Guidlines.pdf', support: ['0550 377 388', '0599 525 926'] };
export const waec = { notice: 'https://waecgh.org/wp-content/uploads/2026/11/BECE-2027-PUBLIC-NOTICE.pdf', home: 'https://waecgh.org/' };
export const social = [
  { label: 'Facebook', href: 'https://web.facebook.com/ges.gov.gh/' }, { label: 'X', href: 'https://twitter.com/gheduservice' },
  { label: 'Instagram', href: 'https://instagram.com/gheduservice' }, { label: 'YouTube', href: 'https://www.youtube.com/channel/UCFDGcTNgADMaBQF1QoJtnNg/videos' },
];

export const leaders = [
  { name: 'Prof. Ernest Kofi Davis', role: 'Director-General', photo: 'davis', about: 'A teacher educator in mathematics. He was Provost of the College of Education Studies at the University of Cape Coast before he joined GES.', id: 1 },
  { name: 'Prof. (Mrs.) Smile Gavua Dzisi', role: 'Deputy Director-General, Management Services', photo: 'dzisi', about: 'Was the Vice-Chancellor of Koforidua Technical University. She began her career as a teacher at St. Roses Senior High School in Akwatia.', id: 2 },
  { name: 'Dr. Issahaque Munawaru', role: 'Deputy Director-General, Quality and Access', photo: 'munawaru', about: 'Was the Municipal Director of Education for Savelugu, and before that the head of T.I. Ahmadiyya Senior High School.', id: 3 },
];

/** The 16 regional directorates, as on the contact page of ges.gov.gh. */
export const regions = [
  { name: 'Ahafo', director: 'Mr. Abraham Fletcher', phone: '0544 301 250', email: 'ahafo@ges.gov.gh', post: 'P. O. Box BH 197, Bechem' },
  { name: 'Ashanti', director: 'Dr. William Kwame Amankra Appiah', phone: '0544 301 251', email: 'ashanti@ges.gov.gh', post: 'P.O. Box 1906, Kumasi' },
  { name: 'Bono', director: 'Mr. Gabriel Antwi', phone: '0544 301 252', email: 'bono@ges.gov.gh' },
  { name: 'Bono East', director: 'Rev. Fr. Kingsley Dwamena Asante', phone: '0544 301 253', email: 'bonoeast@ges.gov.gh', post: 'P. O. Box 50, Nkoranza' },
  { name: 'Central', director: 'Mrs. Juliette Dufie Otami, PhD.', phone: '0312 299 927', email: 'central@ges.gov.gh', post: 'P. O. Box 111, Cape Coast' },
  { name: 'Eastern', director: 'Dr. Mrs. Ivy Asantewa Owusu', phone: '0544 301 255', email: 'eastern@ges.gov.gh', post: 'Post Box KF 99, Koforidua' },
  { name: 'Greater Accra', director: 'Hajia Katumi Natogmah Attah (Mrs.)', phone: '0544 301 256', email: 'greateraccra@ges.gov.gh', post: 'P.O. Box M148, Accra' },
  { name: 'North East', director: 'Simon Anaane Amokase', phone: '0544 301 258', email: 'northeast@ges.gov.gh', post: 'P.O. Box WL70, Walewale' },
  { name: 'Northern', director: 'Alhassan Alidu Jnr', phone: '0544 301 257', email: 'northern@ges.gov.gh', post: 'P. O. Box 4 ER, Tamale' },
  { name: 'Oti', director: 'Mrs. Irene Jacquelinda Attabra', phone: '0544 301 259', email: 'oti@ges.gov.gh' },
  { name: 'Savannah', director: 'Bright A. Lawoe', phone: '0544 301 260', email: 'savannah@ges.gov.gh', post: 'Post Office Box UD 90, Damongo' },
  { name: 'Upper East', director: 'Razak Z. Abdul-Korah', phone: '0544 301 261', email: 'uppereast@ges.gov.gh', post: 'P.O. Box 110, Bolgatanga' },
  { name: 'Upper West', director: 'Alice Ellen Abeere-inga', phone: '0544 301 262', email: 'upperwest@ges.gov.gh', post: 'Box 95, Wa' },
  { name: 'Volta', director: 'Francis Yaw Agbemadi', phone: '0544 301 263', email: 'volta@ges.gov.gh', post: 'P. O. Box HP 46, Ho' },
  { name: 'Western', director: 'Emmanuel Essuman', phone: '0544 301 264', email: 'western@ges.gov.gh', post: 'P.O. Box 346, Sekondi' },
  { name: 'Western North', director: 'Seth Boateng', phone: '0544 301 265', email: 'westernnorth@ges.gov.gh', post: 'P. O. Box 71, Bibiani' },
];

const file = (label: string, href: string, note: string) => ({ label, href, note });
export const documents = [
  { title: 'Rules and plans', files: [file('Scheme of Service, 2025', doc('6ab15045a79a7_1790005317'), 'Grades, posts and how staff move up. 730 pages, PDF'), file('2026 School Selection Guidelines', cssps.guide, 'For senior high and TVET placement. From the Ministry of Education, on cssps.gov.gh. PDF'), file('BECE 2027 public notice', waec.notice, 'Dates and rules for the exam. From WAEC, 18 November 2026. PDF')] },
  { title: 'Right to Information', files: [file('RTI Manual, 2025', doc('692f10c5e59a6_1764692165'), 'How to ask GES for information. PDF'), file('RTI Manual, 2024', doc('692f10aa69e67_1764692138'), 'The earlier manual. PDF')] },
  { title: 'Curriculum', files: [file('Additional Mathematics curriculum', doc('69396b7e77079_1765370750'), 'Senior high school. PDF'), file('Agricultural Science curriculum', doc('69396c9376a47_1765371027'), 'Senior high school. PDF')] },
];

/** Notices carry the date that ges.gov.gh gives. */
export const stories = [
  { slug: 'special-olympics', title: 'GES and Special Olympics Ghana sign an agreement', when: '5 December 2026', text: 'They will work together for learners with intellectual disabilities.', from: 'article.php?slug=ges-special-olympics-ghana-sign-mou-to-advance-inclusive-education-in-ghana',
    body: ['GES and Special Olympics Ghana signed a memorandum of understanding on Friday 13 November 2026, in Accra. It forms part of the Global Coalition for Inclusion.', 'The two bodies want to give more learners with intellectual disabilities a place in school, by joining up education, sport and social development.', 'Prof. Smile Dzisi, the Deputy Director-General for Management Services, spoke for the Director-General.'], next: { label: 'Learners with special needs', path: 'schools/special-needs/' } },
  { slug: 'menstrual-hygiene-day', title: 'Menstrual Hygiene Day 2026 is held at Okuapeman Senior High School', when: '28 May 2026', text: 'The government gives free sanitary pads to girls at school.', from: 'article.php?slug=menstrual-hygiene-day-celebration-2026',
    body: ['GES marked Menstrual Hygiene Day on Tuesday 26 May 2026, at Okuapeman Senior High School in the Eastern Region. The theme was “Together for a Period Friendly Ghana”.', 'GES said that the government hands out free sanitary pads to girls of menstruating age at school across the country. It used the day to teach girls and boys about menstrual hygiene.', 'The Deputy Director-General, Prof. Smile Dzisi, said that no girl should miss out on a good education because of menstruation.'], next: { label: 'School programmes', path: 'parents/programmes/' } },
  { slug: 'teacher-vacancies-2026', title: 'GES invited teachers to apply in April 2026', when: '11 April 2026', text: 'Applications ran from 10 to 17 April 2026.', from: 'article.php?slug=ges-opens-applications-for-2026-recruitment',
    body: ['GES published a vacancy announcement on 10 April 2026. It asked graduates with a degree in education, or a related degree and a teaching qualification, to apply for teaching posts.', 'Applications were open from 10 to 17 April 2026, on the official GES recruitment portal. Applicants had to have finished National Service, hold a valid teaching licence from the National Teaching Council, and be ready to accept a posting to a deprived district.'], next: { label: 'Teaching jobs', path: 'teachers/jobs/' } },
  { slug: 'school-feeding-visit', title: 'The Director-General visits school kitchens in Ashanti without warning', when: '2 April 2026', text: 'Schools had enough food. Some asked for more kitchen staff.', from: 'article.php?slug=surprise-working-visit-by-the-director-general-to-schools-in-the-ashanti-region', photo: 'kitchen',
    body: ['The Director-General and his team visited some schools in the Ashanti Region on Wednesday 1 April 2026, without telling them first. They spoke to staff and looked at how food is stored and cooked.', 'They found enough food in store, and said the meals and the way they are served had got better. Some schools said that they have too few kitchen staff. The Director-General said he would consider this.'], next: { label: 'School programmes', path: 'parents/programmes/' } },
  { slug: 'violence-in-school-sports', title: 'GES holds a crisis meeting after violence at school sports', when: '24 February 2026', text: 'Students were hurt at inter-school games in the Central Region. The Director-General said those who assault others will face sanctions.', from: 'article.php?slug=' + encodeURIComponent('𝗚𝗘𝗦 𝗛𝗼𝗹𝗱𝘀 𝗖𝗿𝗶𝘀𝗶𝘀 𝗠𝗲𝗲𝘁𝗶𝗻𝗴 𝘁𝗼 𝗔𝗱𝗱𝗿𝗲𝘀𝘀 𝗩𝗶𝗼𝗹𝗲𝗻𝗰𝗲 𝗶𝗻 𝗜𝗻𝘁𝗲𝗿-𝘀𝗰𝗵𝗼𝗼𝗹 𝗦𝗽𝗼𝗿𝘁𝘀'),
    body: ['The Director-General, Prof. Ernest Kofi Davis, and his management team held a crisis meeting on 23 February 2026. It followed assaults at inter-school sports games in some districts of the Central Region.', 'The Central Regional Director suspended all sporting activities until the incidents had been investigated. GES said that no one died, although some media had reported a death. Students who had been in hospital had left it. The people who carried out the assaults had been arrested.', 'The Director-General said that any student who assaults others will face sanctions under the laws of Ghana and the rules of GES.'], next: { label: 'Safety and bullying', path: 'parents/safety/' } },
  { slug: 'fake-recruitment-letter', title: 'GES says a letter about 48,000 jobs is fake', when: '21 January 2026', text: 'The letter is dated 19 January 2026. It does not come from GES.', from: 'article.php?slug=fake-recruitment-notice',
    body: ['GES marked a letter as fake. The letter said that GES was recruiting 48,000 teaching and non-teaching staff, and that people should apply on a website and an email address that do not belong to GES.', 'In March 2026, GES also marked a flyer as fake. It advertised a paid workshop to prepare for a promotion exam.', 'GES asked the public to stay careful with letters like these.'], next: { label: 'How to spot a fake notice', path: 'report/fake-notices/' } },
  { slug: 'council-inaugurated', title: 'The Minister for Education inaugurates the GES Council', when: '2 December 2025', text: 'The 12 members guide the Service. Prof. Mawutor Avoke chairs it.', from: 'article.php?slug=ges-council-inaugurated',
    body: ['The Minister for Education, Hon. Haruna Iddrisu, inaugurated a 12-member Council for GES on 2 December 2025.', 'The Council is chaired by Prof. Mawutor Avoke, a former Vice-Chancellor of the University of Education, Winneba. It gives GES its direction, and watches over pre-tertiary education.', 'Its members come from WAEC, the National Schools Inspectorate Authority, the National Teaching Council, the National Council for Curriculum and Assessment, the Ministry of Education, teacher associations, local government, faith groups and GES staff.'], next: { label: 'Leadership', path: 'about/leadership/' } },
  { slug: 'sign-language', title: 'GES tests a Ghanaian Sign Language curriculum', when: '2 December 2025', text: 'It will be used in schools from kindergarten to senior high school.', from: 'article.php?slug=ges-pilots-ghanaian-sign',
    body: ['GES worked with the National Council for Curriculum and Assessment and the Ghana National Association of the Deaf to test a curriculum for Ghanaian Sign Language.', 'A five-day workshop took place from 13 to 17 October 2025. Curriculum experts, teachers from special schools and advocates went through the materials.', 'The aim is to teach sign language the same way in every pre-tertiary school, from kindergarten to senior high school. GES also plans to train teachers.'], next: { label: 'Learners with special needs', path: 'schools/special-needs/' } },
];

export interface Entry { label: string; path: string; text: string; more?: string }
export const schools: Entry[] = [
  { label: 'School levels', path: 'schools/', text: 'From kindergarten to senior high school.', more: 'kindergarten primary jhs shs technical tvet basic' },
  { label: 'Senior high school placement', path: 'schools/placement/', text: 'How the computer places you after the BECE.', more: 'cssps bece placement portal admission self-placement' },
  { label: 'Choose your schools', path: 'schools/placement/choose/', text: 'Eight choices, and the rules for boarding and categories.', more: 'school selection form boarding day category a b c programme' },
  { label: 'After you are placed', path: 'schools/placement/results/', text: 'Check, enrol, or choose again.', more: 'slip enrolment self-placement re-entry foreign transfer' },
  { label: 'Questions about placement', path: 'schools/placement/questions/', text: 'Answers to the most common questions.', more: 'faq protocol vacancy change school' },
  { label: 'Term dates and exams', path: 'schools/dates/', text: 'When each term starts and ends, and when the BECE is.', more: 'calendar reopen vacation 2026/27 bece wassce waec' },
  { label: 'Learners with special needs', path: 'schools/special-needs/', text: 'Placement, sign language and inclusive education.', more: 'disability deaf special education inclusive gifted' },
];
export const parents: Entry[] = [
  { label: 'Help for parents', path: 'parents/', text: 'Where to start, for every question about school.', more: 'guardian' },
  { label: 'Free SHS and fees', path: 'parents/free-shs/', text: 'What to do if a school asks for money.', more: 'free senior high feeding fee money levy admission refund' },
  { label: 'Safety and bullying', path: 'parents/safety/', text: 'What to do if a child is hurt or afraid.', more: 'violence assault safe schools counselling' },
  { label: 'School programmes', path: 'parents/programmes/', text: 'School feeding, the STEM Box and free sanitary pads.', more: 'feeding meals stem box galop girls sanitary pads' },
];
export const teachers: Entry[] = [
  { label: 'Services for teachers', path: 'teachers/', text: 'Posting, transfer, promotion and leave.', more: 'posting transfer leave hr payroll pension welfare' },
  { label: 'Promotion and ranks', path: 'teachers/promotion/', text: 'What the Scheme of Service says.', more: 'scheme of service grade superintendent headteacher appraisal interview' },
  { label: 'Teaching jobs', path: 'teachers/jobs/', text: 'Who can apply, and how GES announces posts.', more: 'recruitment vacancy licence ntc national service' },
];
export const report: Entry[] = [
  { label: 'Report a problem at a school', path: 'report/', text: 'Who to tell, in what order.', more: 'complaint complain misconduct' },
  { label: 'Fake notices', path: 'report/fake-notices/', text: 'Letters and flyers that GES says are false.', more: 'scam fraud fake letter recruitment workshop' },
  { label: 'Regional offices', path: 'offices/', text: '16 regional directorates, with phone and email.', more: regions.map((r) => `${r.name} ${r.director}`).join(' ') },
  { label: 'Contact', path: 'contact/', text: 'Headquarters phone, email and post box.' },
];
export const about: Entry[] = [
  { label: 'What GES does', path: 'about/', text: 'The body that runs public basic and senior high schools.', more: 'mandate vision mission history act 1049 act 506' },
  { label: 'Leadership', path: 'about/leadership/', text: 'The Director-General, two deputies and the Council.', more: leaders.map((p) => `${p.name} ${p.role}`).join(' ') },
  { label: 'How GES is organised', path: 'about/structure/', text: 'Headquarters, regions, districts and schools.', more: 'directorate unit division postings transfers payroll pensions welfare girls education shep' },
  { label: 'Documents', path: 'documents/', text: 'The Scheme of Service, guidelines and manuals.', more: documents.flatMap((g) => g.files.map((f) => f.label)).join(' ') },
];
export const site: Entry[] = [
  { label: 'Privacy', path: 'privacy/', text: 'What this website keeps about you.' }, { label: 'Cookies', path: 'cookies/', text: 'The small files this website uses.' },
  { label: 'Accessibility', path: 'accessibility/', text: 'How to use this website your way.' }, { label: 'Site map', path: 'site-map/', text: 'Every page on this website.' },
];
export const sections = { schools: { title: 'Schools', path: 'schools/', links: schools }, parents: { title: 'Parents', path: 'parents/', links: parents }, teachers: { title: 'Teachers', path: 'teachers/', links: teachers }, report: { title: 'Report a problem', path: 'report/', links: report }, about: { title: 'About GES', path: 'about/', links: about } };
export type Section = keyof typeof sections;
/** The menu beside a page. */
export const beside = (section: Section, here: string) => [{ title: sections[section].title, items: sections[section].links.map((l) => ({ label: l.label, href: at(l.path), current: here === at(l.path) })) }];
export const index = [
  ...Object.values(sections).flatMap((s) => s.links.map((l) => ({ ...l, kind: s.title }))),
  { label: 'News', path: 'news/', text: 'Announcements and stories from GES.', kind: 'About GES' },
  ...stories.map((s) => ({ label: s.title, path: `news/${s.slug}/`, text: s.text, kind: 'News' })), ...site.map((l) => ({ ...l, kind: 'This website' })),
];

const inside = (links: Entry[]) => links.map(({ label, path }) => ({ label, path }));
export const agency: Agency = {
  key: 'ges', name: 'Ghana Education Service', short: 'GES', source: 'ges.gov.gh', mark, tone: 'white', search: true, cookie: 'gs-ges-cookies', problem: 'contact/',
  menu: [
    { label: 'Schools', path: 'schools/', links: inside(schools) }, { label: 'Parents', path: 'parents/', links: inside(parents) }, { label: 'Teachers', path: 'teachers/', links: inside(teachers) },
    { label: 'Report a problem', path: 'report/', links: inside(report) }, { label: 'About GES', path: 'about/', links: inside(about) },
  ],
  quick: [{ label: 'Regional offices', path: 'offices/' }, { label: 'News', path: 'news/' }, { label: 'Contact', path: 'contact/' }],
  columns: [
    { title: 'Most used', links: [{ label: 'Senior high school placement', path: 'schools/placement/' }, { label: 'Term dates and exams', path: 'schools/dates/' }, { label: 'Free SHS and fees', path: 'parents/free-shs/' }, { label: 'Services for teachers', path: 'teachers/' }, { label: 'Report a problem at a school', path: 'report/' }] },
    { title: 'GES', links: [{ label: 'What GES does', path: 'about/' }, { label: 'Leadership', path: 'about/leadership/' }, { label: 'Regional offices', path: 'offices/' }, { label: 'Documents', path: 'documents/' }, { label: 'News', path: 'news/' }] },
  ],
  contact: { address: contact.post, phone: contact.phones[0], email: contact.email },
  social, legal: inside(site),
};
