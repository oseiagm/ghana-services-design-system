// The content of the Ghana-India Kofi Annan Centre of Excellence in ICT example, in plainer words. All of it was read on 1 January 2027. Never fill a gap with a guess.
// - Courses, services, programmes, centres, projects and the draft Bill: gi-kace.gov.gh.
// - Start dates and fees: the picture "2027 First Quarter Training Schedule" on gi-kace.com.gh/course-calendar, the Centre's older website. gi-kace.gov.gh still says "to be confirmed".
// - News after June 2026, and the people who manage the Centre: gi-kace.com.gh.
// Never link to gi-kace.com.gh. On 1 January 2027 every page that we read there had hidden links to gambling websites, so someone else has changed it. Its online form for the AI course is left out for the same reason.
// The two websites disagree in places. The notes beside the facts say where.
import { into, type Agency, type Link } from './agency';
import mark from '../assets/aiti-kace/mark.png';
import markOnDark from '../assets/aiti-kace/mark-on-dark.png';
export interface Entry extends Link { text: string }

export const source = 'https://gi-kace.gov.gh/', coders = 'https://onemillioncoders.gov.gh/';
export const contact = { address: 'Haile Selassie Street, Accra', near: 'Opposite the Council of State, near State House', digitalAddress: 'GA-079-3146', phone: '+233 55 666 0355', email: 'info@gi-kace.gov.gh' };
export const tel = (number: string) => `tel:${number.replaceAll(' ', '')}`;
export const say = (date: string, year = true) => new Date(date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: year ? 'numeric' : undefined, timeZone: 'UTC' });
export const weekday = (date: string) => new Date(date).toLocaleDateString('en-GB', { weekday: 'long', timeZone: 'UTC' });
export const money = (n: number | null) => n === null ? 'Ask us' : `GH₵ ${n.toLocaleString('en-GB', { minimumFractionDigits: 2 })}`;

export const subjects = { code: 'Coding', data: 'Data', network: 'Networks and security', office: 'Office and AI', design: 'Design' } as const;
export const times = { weekdays: 'On weekdays', evenings: 'In the evening', weekends: 'At the weekend' } as const;
export const lengths = { short: 'Up to 1 month', medium: '2 or 3 months', long: 'Longer' } as const;
export const levels = { start: 'You can start here', after: 'You need some skills first' } as const;

export interface Course {
  slug: string; name: string; short?: string; subject: keyof typeof subjects; text: string;
  /** What you can do at the end. */ learn?: string[]; modules?: string[]; who?: string[]; need?: string; jobs?: string[];
  length?: string; lengths: (keyof typeof lengths)[]; hours?: string[]; times: (keyof typeof times)[]; level?: keyof typeof levels;
  /** The exam or certificate, where the Centre says. */ exam?: string; how?: string;
  /** False when the Centre has published the name only. */ page?: false;
}
export const courses: Course[] = [
  { slug: 'software-development', name: 'Certificate in Software Development', short: 'CSD', subject: 'code', level: 'start', text: 'Build web pages and small programs, and store information in a database.',
    learn: ['Design and build web pages', 'Check what people type into a form', 'Keep track of changes to code with Git', 'Ask a database simple questions with SQL', 'Plan and build a small database project', 'Write a simple program'], modules: ['Software engineering', 'HTML and CSS', 'JavaScript', 'PostgreSQL and databases', 'Python'],
    need: 'You have finished senior high school, or more.', who: ['People who want to start a career in programming', 'Developers who want to improve'], jobs: ['Web developer', 'Applications developer', 'Software engineer', 'Game developer', 'Multimedia programmer'],
    length: '8 weeks', lengths: ['medium'], hours: ['Monday to Friday, 8am to 12pm', 'Afternoons, 1pm to 5pm', 'Saturday and Sunday, 9am to 1pm'], times: ['weekdays', 'weekends'] },
  { slug: 'php-programming', name: 'PHP Programming', subject: 'code', text: 'Make websites that save and show information, step by step.',
    learn: ['Understand what happens on a web server', 'Receive what people send in a form', 'Read and change data in a MySQL database', 'Keep people signed in safely', 'Protect a site from common attacks', 'Test a website, fix it and put it online'], modules: ['PHP basics', 'Conditions, lists and functions', 'Forms', 'Cookies and sessions', 'MySQL with phpMyAdmin', 'PHP data objects', 'An introduction to CodeIgniter'], lengths: [], times: [] },
  { slug: 'power-bi', name: 'Data Analytics with Power BI and SQL Server', subject: 'data', level: 'start', text: 'Collect data, tidy it and turn it into charts and reports that people can use.',
    learn: ['Collect data, sort it and say what it means', 'Show patterns in charts and dashboards', 'Explain what the data can and cannot tell you', 'Work with SQL Server and Power BI together'], modules: ['Microsoft SQL Server, 68 hours', 'Power BI for charts and reports, 52 hours', 'Project work, 40 hours'],
    need: 'It helps if you know a programming language, some SQL or some statistics. You do not have to.', who: ['People who finished the Certificate in Software Development', 'Students, graduates and professionals', 'Programmers'], jobs: ['Data analyst', 'Data scientist', 'Data architect', 'Business analyst'],
    length: '2 months (160 hours)', lengths: ['medium'], hours: ['Monday to Friday, 8am to 12pm', 'Monday to Friday, 5.30pm to 8pm'], times: ['weekdays', 'evenings'] },
  { slug: 'business-computing', name: 'Diploma in Business Computing', short: 'DBC', subject: 'data', level: 'after', text: 'Use data tools to find out what a business needs to know.',
    learn: ['Store and study very large sets of data with Hadoop', 'Use R and Python for statistics and machine learning', 'Use Spark to work with data fast', 'Share what you find in a way people understand'], modules: ['Apache Spark', 'Big data technologies', 'R programming', 'Python for data science'],
    need: 'WASSCE or more, and the Certificate in Software Development or basic programming.', jobs: ['Data scientist', 'Data analyst', 'Big data engineer', 'Machine learning engineer', 'Hadoop administrator'], how: 'Partly in class and partly online, with a teacher.',
    length: '6 months', lengths: ['long'], hours: ['Monday to Friday, 8am to 12pm'], times: ['weekdays'] },
  { slug: 'oracle-database', name: 'Oracle Database', subject: 'data', level: 'start', text: 'Build and look after databases with Oracle. You need little or no programming to start.',
    learn: ['Write fast SQL queries', 'Work with large sets of data', 'Write code that you can use again', 'Look after an Oracle server'], modules: ['SQL basics', 'How databases are planned', 'Tables, views and other objects', 'Changing data', 'Queries, from basic to advanced', 'Large sets of data', 'Dates', 'The data dictionary'],
    need: 'You have finished senior high school.', who: ['Senior high school graduates', 'Database administrators', 'Data analysts'], jobs: ['Database administrator', 'Database designer', 'Support engineer'], lengths: [], times: [] },
  { slug: 'python-data', name: 'Data Analytics Using Python', subject: 'data', text: 'The details are not published yet. Ask us about it.', lengths: [], times: [], page: false },
  { slug: 'ccna', name: 'Cisco Certified Network Associate', short: 'CCNA', subject: 'network', level: 'start', text: 'Set up, run and protect computer networks.',
    learn: ['Set up a computer network', 'Run it and keep it working', 'Keep it secure'], modules: ['Semester 1: Introduction to networks', 'Semester 2: Switching, routing and wireless essentials', 'Semester 3: Enterprise networking, security and automation'],
    need: 'You have finished senior high school, or more.', who: ['Anyone who wants to study networks', 'Network professionals'], jobs: ['Network administrator', 'Technical support engineer', 'Systems engineer', 'Network security specialist'], exam: 'The course helps you prepare for the CCNA exam. Cisco sets the exam, not us.',
    length: '3 semesters', lengths: ['long'], hours: ['9 weeks a semester: Monday, Wednesday and Friday, morning or afternoon', '13 weeks a semester: Tuesday and Friday, 1pm to 5pm', '17 weeks a semester: Saturday, 8am to 2pm or 10am to 4pm'], times: ['weekdays', 'weekends'] },
  { slug: 'network-security', name: 'Network and Information Security', short: 'NIS', subject: 'network', level: 'after', text: 'Protect a network from people who should not be in it.',
    learn: ['Set up common Linux services', 'Protect data with cryptography', 'Scan a network or website for weak points', 'Test how safe a wireless network is', 'Set up a system that detects intruders', 'Set up a Linux firewall'], modules: ['Wide area networks', 'Security and monitoring', 'Finding faults', 'Cryptography', 'Web servers and web applications', 'Detecting intruders', 'Firewalls', 'Introduction to ethical hacking', 'Virtual private networks', 'Wireless networks', 'Linux'],
    need: 'WASSCE or equal. The Centre also lists the Certificate in Software Development and the three CCNA semesters. Ask us which ones you need.', who: ['University graduates', 'Network administrators and managers'], jobs: ['Network security engineer', 'Information security analyst', 'Network administrator'],
    length: '3 months', lengths: ['medium'], hours: ['Monday to Friday, 5.30pm to 8pm'], times: ['evenings'] },
  { slug: 'cyber-attacks', name: 'Certificate in Cyber Attacks and Preventive Techniques', subject: 'network', level: 'after', text: 'Learn how attacks happen, and how to stop them.',
    learn: ['Explain how networks and online security work', 'Recognise the kinds of cyber attack, and what they do', 'Stop attacks on a network', 'Find the weak points in a network', 'Send information safely with cryptography'], modules: ['How computer networks work', 'Cyber attacks', 'Ways to stay secure', 'Cryptography'],
    need: 'The Diploma in Business Computing, CCNA, or some programming and a strong interest in cyber security.', who: ['Computer science and computer engineering graduates', 'IT staff who work with networks', 'People who work in banks, security services, assemblies and NGOs'], jobs: ['Security analyst', 'Security engineer', 'Penetration tester', 'Security consultant'], lengths: [], times: [] },
  { slug: 'cisa', name: 'Certified Information Systems Auditor', short: 'CISA', subject: 'network', level: 'start', text: 'Prepare for the CISA exam, for people who check and control IT systems.',
    learn: ['Audit an information system', 'Check how IT is managed', 'Check how systems are bought and built', 'Check how systems are run and kept working', 'Protect information'], modules: ['Auditing information systems', 'Governance and management of IT', 'Buying, developing and setting up systems', 'Operations, maintenance and support', 'Protecting information'],
    need: 'You have finished senior high school.', who: ['IT and internal auditors', 'IT, audit and security managers', 'Chartered accountants and consultants', 'System administrators'], jobs: ['IT audit manager', 'Internal auditor', 'IT security officer', 'IT consultant'], exam: 'The course prepares you for the CISA exam. ISACA sets the exam, not us.',
    length: '3 months, or a 7-day bootcamp', lengths: ['short', 'medium'], hours: ['Saturdays for 3 months', 'Bootcamp: 7 working days'], times: ['weekdays', 'weekends'] },
  { slug: 'office-productivity', name: 'Office Productivity Suite', short: 'OPS', subject: 'office', level: 'start', text: 'Use Word, Excel, PowerPoint and the internet well at work.',
    learn: ['Work faster with Microsoft Office', 'Study data with Excel', 'Stay safe and do business online'], modules: ['Online essentials', 'Word processing', 'Spreadsheets', 'Presentations', 'Cyber security', 'Digital marketing'],
    who: ['Senior high school graduates', 'People with an HND or a degree', 'Managers and front-line staff'], jobs: ['Administrative assistant', 'Office manager', 'Data analyst', 'Desktop publisher'], length: '8 weeks', lengths: ['medium'], times: [] },
  { slug: 'ai-productivity', name: 'AI for Enhanced Productivity', short: 'AI-EP', subject: 'office', text: 'Use artificial intelligence (AI) for everyday tasks at work.',
    learn: ['See where AI can help with your daily work', 'Use AI to manage information', 'Use AI to write and communicate', 'Use AI to solve problems'], who: ['People who work in any field'], length: '2 days', lengths: ['short'], times: ['weekdays'] },
  { slug: 'process-automation', name: 'Robotic Process Automation', short: 'RPA', subject: 'office', level: 'start', text: 'Build software robots that do repeated office work.',
    learn: ['Explain what automation is and when to use it', 'Plan how an organisation can start', 'Draw the steps of a process', 'Build a simple robot with UiPath Studio'], modules: ['Introduction', 'Working out what is needed', 'Cost, effort and benefit', 'Improving how work is done', 'Planning', 'Checking how well it works'],
    need: 'You have finished senior high school or university, or you are keen on robotics.', jobs: ['Automation consultant'], length: '1 month, full day', lengths: ['short'], hours: ['Monday to Friday. Ask us for the times.'], times: ['weekdays'] }, // The Centre says "5:30am – 5:30pm", which looks like a mistake.
  { slug: 'multimedia', name: 'Multimedia and Animation', subject: 'design', text: 'Design for print and the web, edit video, and make simple animations.',
    learn: ['Use Photoshop, CorelDRAW and After Effects', 'Make a basic animation', 'Design for print and for web pages'], modules: ['Storyboards', 'Editing pictures', 'Editing sound and video', '2D animation', 'Textures', '3D models and animation', 'Designing screens', 'Interactive animation', 'Project work'],
    who: ['People who want to work in animation or graphic design'], jobs: ['Animator', 'Graphic designer', 'Illustrator'], how: 'Partly in class and partly online, with a teacher.', lengths: [], times: [] },
];
export const pages = courses.filter((c) => c.page !== false);

// The official website does not give a phone number for these two yet, so both use the head office.
/** From the schedule for January to March 2027. The official website says dates and fees are still to be confirmed, so every list says "planned". The fee for CCNA is for the first semester. */
export interface Start { date: string; course: string; what?: string; length: string; /** Null when the Centre has not said it clearly. */ fee: number | null }
export const starts: Start[] = [
  { date: '2027-01-25', course: 'ai-productivity', length: '2 days', fee: 750 }, { date: '2027-01-30', course: 'ccna', what: 'Semester 1, weekends', length: '17 weeks', fee: 1380 }, { date: '2027-02-01', course: 'ccna', what: 'Semester 1, weekdays', length: '9 weeks', fee: 1380 },
  { date: '2027-02-22', course: 'software-development', length: '2 months', fee: 1900 }, { date: '2027-02-22', course: 'office-productivity', length: '2 months', fee: 1059 }, { date: '2027-02-22', course: 'power-bi', length: '2 months', fee: 2300 },
  { date: '2027-03-01', course: 'business-computing', length: '6 months', fee: null }, { date: '2027-03-01', course: 'network-security', length: '3 months', fee: 2910 }, { date: '2027-03-01', course: 'cisa', what: 'Bootcamp', length: '7 days', fee: 3680 }, { date: '2027-03-27', course: 'cisa', what: 'Weekends', length: '3 months', fee: 2185 },
];
export const course = (slug: string) => courses.find((c) => c.slug === slug)!;
export const title = (c: Course) => c.short ? `${c.name} (${c.short})` : c.name;
export const startsOf = (slug: string) => starts.filter((s) => s.course === slug);

export interface Centre { slug: string; town: string; name: string; text: string; address: string; near: string; digitalAddress: string; phone: string }
export const centres: Centre[] = [
  { slug: 'accra', town: 'Accra', name: 'Head office', text: 'Our main training centre, with an auditorium you can hire.', address: contact.address, near: contact.near, digitalAddress: contact.digitalAddress, phone: contact.phone },
  // The two websites give this digital address as BS-0051-1845 and BS-00-511-845. Only the first one has the right form.
  { slug: 'sunyani', town: 'Sunyani', name: 'Smart Technologies Research Centre', text: 'Courses, and research on artificial intelligence.', address: 'New Dormaa Road, Penkwase, Sunyani', near: 'Opposite Medical Village Junction', digitalAddress: 'BS-0051-1845', phone: contact.phone },
  { slug: 'bolgatanga', town: 'Bolgatanga', name: 'Ghana Centre for Free and Open Source Resource and Research', text: 'Courses, and software that anyone can use and change.', address: 'Ministries enclave, Bolgatanga', near: 'Next to the High Court', digitalAddress: 'UB-0032-1853', phone: contact.phone },
];

export const projects: { name: string; text?: string; state: 'Made' | 'In progress' | 'Planned' }[] = [
  { name: 'NOSS', text: "Nyansapo Operating System Solutions, Ghana's first GNU/Linux operating system. Our Bolgatanga centre made it in 2019. EduNOSS is the version for schools.", state: 'Made' },
  { name: 'MSME Gateway', text: 'Advice, a forum and an online market for small businesses. Built with support from UNDP, and made bigger in 2026.', state: 'Made' },
  { name: 'Election monitoring system (MbEC)', text: 'Used by the Ghana Broadcasting Corporation to report results from all 275 constituencies in 2020.', state: 'Made' },
  { name: 'e-Leave', text: 'Staff ask for leave without paper.', state: 'Made' }, { name: 'Enterprise Invoicing System', state: 'Made' },
  { name: 'Asset Tracker', text: 'A GPS device and a phone app that show where a vehicle or other item is. It can warn you when the item leaves an area.', state: 'In progress' },
  { name: 'Cocoa bean sorting', text: 'A camera checks the size and shape of cocoa beans and puts them into groups.', state: 'In progress' },
  { name: 'Performance Appraisal System', text: 'Helps an organisation see how well staff are doing in their jobs.', state: 'In progress' },
  { name: 'Hospital Management System', state: 'In progress' }, { name: 'TV white space', text: 'Internet for rural places, sent over TV channels that are not in use.', state: 'In progress' }, { name: 'e-Asset Management System', text: 'Keeps a record of what an organisation owns.', state: 'In progress' }, { name: 'Legal-Tech Project', state: 'In progress' },
  { name: 'Budget platform for ministries, departments and agencies', state: 'Planned' }, { name: 'Rural e-commerce platform', state: 'Planned' },
];

// gi-kace.com.gh and the news of September 2025 name this board. The news of 1 August 2025 has Kofi Selorm Gladstone Dake in place of the last person.
export const board = [['Hon. Felix Akwetey Okle', 'Chairperson'], ['Ing. Dr. Collins Yeboah-Afari', 'Director-General'], ['Dr. Angenu Benjamin Baroson', 'Member'], ['Dr. Jarvis Tornam Tchorly', 'Member'], ['Dr. Akyana Britwum', 'Member'], ['Hon. Frank Afriyie, MP', 'Member'], ['Hon. Fredrick Yaw Ahenkwah, MP', 'Member'], ['Prof. David Dodoo-Arhin', 'Member'], ['Israel Kwaku Mensa Susuli', 'Member']] as const;
// Consultancy is left out: one page names Dr. Patrick Ofei, and the news of December 2026 names Priscilla Hope as Acting Director.
export const managers = [['Ing. Dr. Collins Yeboah-Afari', 'Director-General'], ['Hon. Mohammed Abdul-Aziz', 'Deputy Director-General'], ['Frederick Yeboah', 'Research and Innovation'], ['Kobi Hemaa Osisiadan-Bekoe', 'Corporate Affairs'], ['Stephen Baffoe', 'Finance and Administration'], ['Haruna B. Musah', 'Studies (acting)']] as const;

export interface Story { slug: string; title: string; date: string; text: string; body: string[]; /** The same story on gi-kace.gov.gh. */ from?: string; picture?: string; link?: [string, string] }
export const stories: Story[] = [
  { slug: 'girls-in-ict-oti', title: 'Girls in Oti finish their ICT training', date: '2026-12-08', text: 'We asked them to lead the next wave of technology in Ghana.',
    body: ['Girls in the Oti Region have finished the Girls in ICT programme. Priscilla Hope, Acting Director of our Consultancy Department, spoke at the closing event for the Director-General.', 'The theme was "AI for Development: Girls Shaping the Digital Future".', '"Do not see yourselves as too young. Do not see your location as a limit. Do not let anyone tell you certain careers are not for you," Ms Hope said.', 'She asked teachers and parents to keep supporting the girls with advice and more training.'] },
  { slug: 'digital-farming', title: 'Teachers at five farming colleges learn digital farming', date: '2026-11-06', text: 'They learn to use soil sensors, smart greenhouses and farm software.', picture: 'farm-tech',
    body: ['We have started to train teachers at five public agricultural colleges: Kwadaso, Damongo, Ohawu, Wenchi and Ejura.', 'They learn to use soil sensors, control a smart greenhouse and work with farm software. Then they teach their students.', 'Some of the training is online. The rest is hands-on, with the equipment.', 'The World Food Programme, the Ministry of Food and Agriculture, and the Commission for Technical and Vocational Education and Training (CTVET) support the work.'] },
  { slug: 'ai-at-work', title: 'New two-day course on using AI at work', date: '2026-10-20', text: 'The first group learned how AI can help with everyday tasks.', picture: 'asking', link: ['See the next date', 'courses/ai-productivity/'],
    body: ['We ran our AI for Enhanced Productivity course on 20 and 21 October 2026.', 'People from different jobs learned how artificial intelligence can help them manage information, write, communicate and solve problems.'] },
  { slug: 'msme-gateway', title: 'Staff learn to run the gateway for small businesses', date: '2026-10-05', text: 'Ghana Enterprises Agency staff took a five-day course.', link: ['See what else we have built', 'research/projects/'],
    body: ['We trained staff of the Ghana Enterprises Agency for five days. They now run the MSME Digital Gateway, a website for small businesses that we built.', 'The gateway has advice on rules, tax and money, a forum, and a market where businesses can sell.', 'The staff learned how to check sellers and products, and how to settle disputes.', 'UNDP, the European Union, UNCDF and UNCTAD supported the work.'] },
  { slug: 'koica-youth-leaders', title: '100 young public servants visit us', date: '2026-08-10', text: 'They came from across West Africa to learn about digital services.',
    body: ['We hosted 100 young public sector leaders from across West Africa, as part of the KOICA Youth Leaders Programme 2026. Hallym University in Korea was our partner.', 'They heard how Ghana is changing its public services, and saw software that we have made, such as NOSS and e-Leave.'] },
  { slug: 'jhs-leavers', title: 'Digital skills for young people after BECE', date: '2026-06-25', text: 'An eight-week course for junior high school leavers.', picture: 'trainer', from: `${source}news-notices/gi-kace-equips-jhs-leavers-with-essential-digital-skills/`,
    body: ['Young people who have just finished junior high school are learning digital skills with us. The course began on 25 May 2026 and runs for eight weeks.', 'They learn Word, Excel, PowerPoint, internet skills, digital marketing and how to stay safe online.', '"Give your child the knowledge to navigate the digital world safely and confidently," said Haruna B. Musah, Acting Director of Studies.'] },
  { slug: 'washington-and-lee', title: 'Students from the United States visit the Centre', date: '2026-05-18', text: 'They asked about skills, cyber security and AI in Ghana.', picture: 'talk', from: `${source}news-notices/students-from-washington-and-lee-university-pay-courtesy-call-on-gi-kace/`,
    body: ['Students and teachers from Washington and Lee University visited us on 12 May 2026. They were in Ghana for a 21-day course.', 'They asked about digital skills, cyber security and artificial intelligence, and toured the Centre. They saw our supercomputer and some of the software we make.'] },
  { slug: 'girls-in-ict-tema', title: 'Over 300 girls at Tema Senior High School learn about AI', date: '2026-05-08', text: 'The training marked Girls in ICT Day.', from: `${source}news-notices/gi-kace-marks-girls-in-ict-day-empowering-over-300-girls-at-temascho/`,
    body: ['More than 300 girls at Tema Senior High School learned how to use artificial intelligence in their school work. We ran the training with the Ghana Education Service, to mark Girls in ICT Day.', '"I learned that AI can help us do a lot of things," said Gloria, one of the students.'] },
  { slug: 'deputy-director-general', title: 'A new Deputy Director-General', date: '2025-11-21', text: 'Hon. Mohammed Abdul-Aziz joins us from GIFEC.', from: `${source}news-notices/hon-abdul-aziz-mohammed-appointed-deputy-director-general-of-gi-kace/`, link: ['See who leads the Centre', 'about/leadership/'],
    body: ['Hon. Mohammed Abdul-Aziz is our new Deputy Director-General.', 'He was Acting Deputy Administrator of the Ghana Investment Fund for Electronic Communications (GIFEC), and a Member of Parliament for Mion. He has worked in public service and politics for over 25 years.'] },
  { slug: 'student-forum', title: 'Students tell us what to improve', date: '2025-10-15', text: 'We plan to bring notes and quizzes together in one place online.', from: `${source}news-notices/gi-kace-holds-2025-student-forum-to-drive-feedback/`,
    body: ['Students met our managers at the Student Forum on 10 October 2025. The theme was "Step Up, Speak Out, and Lead the Change".', 'Frederick Yeboah, Director of Research and Innovation, said that we are building an online place for lecture notes, quizzes and other study materials, for students at all our centres.'] },
  { slug: 'new-board', title: 'We have a new board', date: '2025-08-01', text: 'The Minister asked it to work towards a law for the Centre.', from: `${source}news-notices/gi-kace-gets-new-governing-board-inaugurated/`, link: ['Read what the draft Bill says', 'about/bill/'],
    body: ['The Minister for Communication, Digital Technology and Innovations, Hon. Samuel Nartey George, inaugurated our new board on 31 July 2025. Hon. Felix Akwetey Okle leads it.', 'The Minister asked the board to work towards a law for the Centre, which does not have an Act of its own. He also asked for more digital skills training and more partners.'] },
];

const learn: Entry[] = [
  { label: 'Find a course', path: 'courses/', text: 'Choose by subject, time, length and level.' }, { label: 'Dates and fees', path: 'dates/', text: 'What starts from January to March 2027, and what it costs.' },
  { label: 'How to join a course', path: 'enrol/', text: 'Choose, ask, and get your place.' }, { label: 'Certificates and exams', path: 'certificates/', text: 'What you get at the end, and who sets the exam.' }, { label: 'Funded programmes', path: 'programmes/', text: 'One Million Coders, DARE and eSkills4Jobs.' },
];
export const programmes: Entry[] = [{ label: 'DARE', path: 'programmes/dare/', text: 'For young women aged 15 to 35 in rural Ghana.' }, { label: 'eSkills4Jobs', path: 'programmes/eskills4jobs/', text: 'For people who find it hard to get digital skills or work.' }];
export const organisations: Entry[] = [
  { label: 'For organisations', path: 'organisations/', text: 'What we can do for your team.' }, { label: 'Train your staff', path: 'organisations/training/', text: 'Courses for public offices, companies and NGOs.' }, { label: 'Test your software', path: 'organisations/software-testing/', text: 'Find faults and weak points before people use it.' },
  { label: 'IT support and audits', path: 'organisations/it-support/', text: 'Support, system audits and new software.' }, { label: 'Consultancy', path: 'organisations/consultancy/', text: 'Advice on strategy, systems and projects.' }, { label: 'Hire a venue', path: 'organisations/venue/', text: 'An auditorium, a video conference room and more, in Accra.' }, { label: 'Work we have done', path: 'organisations/our-work/', text: 'For UNDP, Ghana EXIM, GBC and others.' },
];
export const research: Entry[] = [{ label: 'Research', path: 'research/', text: 'What we study, and why.' }, { label: 'What we have built', path: 'research/projects/', text: 'NOSS, the MSME Gateway and other projects.' }];
export const places: Entry[] = [{ label: 'Our centres', path: 'centres/', text: 'Accra, Sunyani and Bolgatanga.' }, { label: 'Sunyani', path: 'centres/sunyani/', text: 'Courses, and research on artificial intelligence.' }, { label: 'Bolgatanga', path: 'centres/bolgatanga/', text: 'Courses, and open source software.' }];
export const about: Entry[] = [
  { label: 'About the Centre', path: 'about/', text: 'Who we are, and how we began in 2003.' }, { label: 'Board and managers', path: 'about/leadership/', text: 'The people who lead the Centre.' }, { label: 'The draft Bill', path: 'about/bill/', text: 'What a new law could change. It is not law yet.' }, { label: 'Right to information', path: 'about/right-to-information/', text: 'Ask for information that we hold.' },
];
export const site: Entry[] = [
  { label: 'Privacy', path: 'privacy/', text: 'What this website collects, and why.' }, { label: 'Cookies', path: 'cookies/', text: 'The cookies we use, and your choice.' }, { label: 'Accessibility', path: 'accessibility/', text: 'How we make this website work for everyone.' }, { label: 'Site map', path: 'site-map/', text: 'Every page on this website.' },
];
export const groups = { learn, organisations, research, centres: places, about };

export const agency: Agency = {
  key: 'aiti-kace', name: 'Ghana-India Kofi Annan Centre of Excellence in ICT', short: 'Kofi Annan ICT Centre', parent: 'Republic of Ghana', source: 'gi-kace.gov.gh', mark, markOnDark, tone: 'white', search: true, cookie: 'gs-kace-cookies', problem: 'contact/',
  menu: [
    { label: 'Courses', path: 'courses/', links: learn.slice(1) }, { label: 'Organisations', path: 'organisations/', links: organisations.slice(1) }, { label: 'Research', path: 'research/', links: research.slice(1) },
    { label: 'Centres', path: 'centres/', links: places.slice(1) }, { label: 'News', path: 'news/' }, { label: 'About', path: 'about/', links: about.slice(1) },
  ],
  quick: [learn[1]!, { label: 'Contact', path: 'contact/' }],
  columns: [{ title: 'Learn', links: [learn[0]!, learn[1]!, learn[2]!, learn[4]!] }, { title: 'Organisations', links: [organisations[1]!, organisations[2]!, organisations[4]!, organisations[5]!] }, { title: 'The Centre', links: [about[1]!, places[0]!, research[1]!, about[3]!] }],
  contact: { address: `${contact.address}. ${contact.near}`, digitalAddress: contact.digitalAddress, phone: contact.phone, email: contact.email },
  social: [{ label: 'Facebook', href: 'https://www.facebook.com/KofiAnnanICT' }, { label: 'Instagram', href: 'https://www.instagram.com/kofiannanict/' }, { label: 'X', href: 'https://twitter.com/KofiAnnanICT' }, { label: 'YouTube', href: 'https://youtube.com/channel/UCn2OUHG36s1GSlvacVn5GCQ' }], legal: site,
};
export const at = into(agency);

export const index: (Entry & { kind: string; more?: string })[] = [
  ...pages.map((c) => ({ label: title(c), path: `courses/${c.slug}/`, text: c.text, kind: 'Course', more: [subjects[c.subject], 'class training learn certificate fee price', ...(c.modules ?? []), ...(c.jobs ?? [])].join(' ') })),
  ...learn.map((e) => ({ ...e, kind: 'Learn', more: 'class training fees cost price money start intake calendar register apply enrol admission free certificate' })), ...programmes.map((e) => ({ ...e, kind: 'Funded programme', more: 'free women youth disability job world bank mastercard' })),
  ...organisations.map((e) => ({ ...e, kind: 'For organisations', more: 'company ministry staff corporate hall room conference rent security load qa website app audit' })), ...research.map((e) => ({ ...e, kind: 'Research', more: 'noss linux artificial intelligence open source innovation' })),
  ...places.map((e) => ({ ...e, kind: 'Centres', more: 'address location map branch office bono upper east' })), ...about.map((e) => ({ ...e, kind: 'About', more: 'director chairperson history rti act law vacancy job career kofi annan india aiti' })),
  { label: 'News', path: 'news/', text: 'What the Centre has been doing.', kind: 'News' }, ...stories.map((s) => ({ label: s.title, path: `news/${s.slug}/`, text: s.text, kind: 'News' })),
  { label: 'Contact', path: 'contact/', text: 'Phone, email and addresses.', kind: 'Help', more: 'telephone call visit whatsapp complain complaint' }, ...site.map((s) => ({ ...s, kind: 'About this website' })),
];
