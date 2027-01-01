// The text pages of the GES example, in the same blocks as the translated pages. Source: ges.gov.gh, the GES calendar for basic schools in 2026/27 (as printed by Graphic Online and Joy Online), the placement portal cssps.gov.gh and the WAEC notice for the BECE 2027, read on 1 January 2027. Facts in {names} come from ges.ts.
import { contact, cssps, tel, waec, type Section } from './ges';
import type { Block } from './translated';
export interface Page { title: string; lede: string; section: Section; body: Block[]; photo?: { name: string; caption: string } }
const call = (p: string) => `[${p}](${tel(p)})`, mail = (m: string) => `[${m}](mailto:${m})`;
export const facts: Record<string, string> = {
  phone1: call(contact.phones[0]), phone2: call(contact.phones[1]), phone3: call(contact.phones[2]), email: mail(contact.email), hr: mail(contact.hr), post: contact.post,
  cssps: cssps.home, manual: cssps.manual, vacancies: cssps.vacancies, guide: cssps.guide, support1: call(cssps.support[0]), support2: call(cssps.support[1]), bece: waec.notice, message: contact.message,
};
/** Rows for the tables, without their first column. */
export const tables: Record<string, { rows: string[][]; number?: boolean }> = {
  grades: { rows: [['Teacher in a basic school or a senior high school'], ['Housemaster or housemistress; assistant headteacher of a kindergarten, primary or junior high school'], ['Headteacher of a kindergarten, primary or junior high school; assistant head of a senior high school; head of department; senior housemaster or housemistress; chaplain, imam or guidance and counselling coordinator; School Improvement and Support Officer'], ['Head of a senior high school; district director; deputy regional director; deputy unit head at headquarters'], ['Unit head at headquarters'], ['Head of a division at headquarters; regional director']] },
  terms: { rows: [['8 September to 17 December 2026'], ['5 January to 25 March 2027'], ['20 April to 22 July 2027']] },
  bece: { rows: [['5 May to 12 May 2027'], ['16 November to 4 December 2026'], ['7 December 2026'], ['11 to 23 December 2026']] },
};
export const pages: Record<string, Page> = {
  'schools/': { section: 'schools', title: 'School levels', lede: 'A child goes from kindergarten to primary school, then to junior high school. After the BECE exam, the next step is senior high school, a technical school or a TVET institute.', photo: { name: 'learners', caption: 'Learners from many schools at a sports festival.' }, body: [
    { h: 'The levels' }, { rowsOf: [
      ['Kindergarten', 'Pre-primary', 'The start of school, before primary school.'],
      ['Primary school', 'Public school run by GES', 'Learners move up each year. GES manages public primary schools.'],
      ['Junior high school (JHS)', 'Ends with the BECE', 'In JHS 3, learners sit the Basic Education Certificate Examination. The West African Examinations Council (WAEC) sets it.'],
      ['Senior high school (SHS) and senior high technical school', 'Placement after the BECE', 'A computer system places each candidate by merit, after the BECE.'],
      ['TVET institutes', 'Technical and vocational training', 'These run under the Ghana TVET Service. They are on the same placement portal as senior high schools.'],
    ] },
    { h: 'Who runs the schools' }, 'GES runs public kindergartens, primary schools, junior high schools and senior high schools for the Ministry of Education. Each school has a head who reports to a district education office. There are 261 district, municipal and metro directorates, and 16 regional directorates above them.',
    'The Pre-tertiary Education Act, 2020 (Act 1049) moved some jobs away from GES. School inspection, the curriculum and teacher licensing now belong to other bodies.',
    { h: 'What to do next' }, { list: ['Going into senior high school: [how placement works](schools/placement/).', 'Looking for term dates: [term dates and exams](schools/dates/).', 'Your child has a disability or a special gift: [learners with special needs](schools/special-needs/).', 'Something is wrong at a school: [report a problem](report/).'] }] },
  'schools/placement/': { section: 'schools', title: 'Senior high school placement', lede: 'After the BECE, a computer system places each candidate in a senior high school, a technical school or a TVET institute. It places by merit, and you can check the result online.', body: [
    { rows: [['System', 'CSSPS, the Computerised School Selection and Placement System'], ['Website', 'www.cssps.gov.gh'], ['You need', 'Your BECE index number and your date of birth'], ['Run by', 'The Ministry of Education and GES. WAEC supplies the results']] },
    { go: 'Go to the placement portal', href: '{cssps}', large: true },
    { notice: 'Use only the real portal', kind: 'warning', text: 'Give your index number only on the placement portal, www.cssps.gov.gh. Do not send it to anyone in a message.' },
    { h: 'How it works' }, { steps: [
      ['Choose 8 schools', 'You do this in JHS, with your parent or guardian. You fill in a school selection form. Your parent signs it, and the head teacher of your JHS sends it on. [The rules for your choices](schools/placement/choose/).'],
      ['Sit the BECE', 'Only candidates in JHS 3 can sit it. It takes place from 5 to 12 May 2027. See [term dates and exams](schools/dates/).'],
      ['The computer places you', 'It looks at your grades in English, Mathematics, Integrated Science and Social Studies, and your 2 best grades in elective subjects. It tries your first choice, then your second, and so on.'],
      ['The Ministry announces the results', 'After that, you can check your placement on the portal, or by text message. You see your school, your programme, whether you are a day or boarding student, and your start date.'],
      ['Print your papers and enrol', 'Print your placement slip and enrolment form, and take them to your school. [What to do after you are placed](schools/placement/results/).'],
    ] },
    { h: 'Three kinds of placement' }, { rowsOf: [
      ['Automatic placement', 'The usual way', 'The system places you, by merit, in one of the schools you chose.'],
      ['Self-placement', 'If you got no place', 'You choose a school that still has space, on the portal. This is also for candidates who were placed outside their choices.'],
      ['Manual or special placement', 'For some candidates', 'Candidates with special needs, gifted candidates and seminarians are placed by hand. So are some candidates who get a protocol place.'],
    ] },
    { h: 'Other services on the portal' }, 'The portal also has services to confirm or edit your choices, to apply again if you took the BECE in an earlier year (re-entry), and to apply with a qualification from outside Ghana. Which of them is open changes during the year. The portal shows which are open. There is a [candidate manual]({manual}) for each one.',
    { h: 'Find a school that has space' }, 'The portal lists [schools with vacancies]({vacancies}). You can see the programmes, and how many places are left for boys and girls, and for day and boarding students.',
    { h: 'Help' }, 'The portal gives two support lines, for working hours only: {support1} and {support2}. The 2026 guidelines also tell parents to visit the district, municipal or metro education office for help with self-placement. [Regional offices](offices/).',
    'The full [2026 School Selection Guidelines]({guide}) are a PDF from the Ministry of Education.'] },
  'schools/placement/choose/': { section: 'schools', title: 'Choose your schools', lede: 'You choose 8 schools, in order. The rules on boarding and on school categories decide what you can pick.', body: [
    { rows: [['Number of choices', '8, ranked from the one you want most'], ['Boarding', 'No more than 5 choices can be boarding'], ['Category A schools', 'No more than 2, and no more than 1 of them boarding'], ['Category B schools', 'No more than 3, and no more than 2 of them boarding'], ['Category C schools', 'You may pick all 8'], ['Same school twice', 'Not allowed']] },
    'For each school you choose a programme and whether you want to be a day or a boarding student. The form needs your parent’s or guardian’s signature. Give it to your JHS head teacher, and keep a copy.',
    { h: 'What to think about' }, { list: ['Day choices must be in an area that you can easily travel from.', 'Science is the most sought-after programme, and boarding places are harder to get than day places.', 'If you want to train for a job such as engineer or physician, choose STEM or Science programmes in all 8.', 'If you want purely technical and vocational training, choose 8 TVET institutes.', 'Pilot private senior high schools can count as Category B or C, as day schools.', 'Ask your teacher how realistic each choice is for your grades.'] },
    { h: 'Do' }, { list: ['Look closely at all 8 schools.', 'Take an active interest as a parent or guardian.', 'Accept a place in any school you chose.'] },
    { h: 'Do not' }, { list: ['Do not let someone else choose for you.', 'Do not pick a day place and expect to move to boarding later.', 'Do not pick an easier programme and expect to change to a harder one.', 'Do not pick a school because your friends are going there.'] },
    { h: 'How places are shared out' }, 'Each school says how many places it has for each programme. If more candidates want a place than there are places, the system uses your scores in English, Mathematics, Integrated Science and Social Studies to decide. 30% of the places in the top Category A schools are kept for candidates from public junior high schools.',
    'Schools also give a share of their places to people linked to them, such as the children of former students and of staff. That is why a candidate with a weaker aggregate can get a place that a stronger candidate does not.',
    { go: 'The full 2026 guidelines (PDF)', href: '{guide}' }] },
  'schools/placement/results/': { section: 'schools', title: 'After you are placed', lede: 'Check your placement, print your papers and go to your school to enrol. If you got no place, you can choose a school that has space.', body: [
    { h: 'If you got a place' }, { steps: [
      ['Check your placement', 'Sign in on the [placement portal]({cssps}) with your index number and your date of birth.'],
      ['Print your papers', 'Print your placement slip and enrolment form, and keep a copy on your phone too.'],
      ['Go to the school', 'You or your parent or guardian must go in person, with the forms. The school needs your index number, your address, your parents’ details and a phone number.'],
    ] },
    'A school cannot enrol you if nobody is there to give this information. The head of the school cannot place you on their own either. Placement is done on the vacancies that schools declare, and once the system has filled them, it cannot add more.',
    { h: 'If your name is missing at the school' }, 'If you were enrolled but your details cannot be found on the school’s system, the head has to report it to the right office. The school must not send you away.',
    { h: 'If you got no place' }, { steps: [
      ['Use self-placement', 'Choose a region, then a school that has a vacancy, then a programme and a residence type. The portal shows only schools with space.'],
      ['Check and print', 'Go back to “Check placement” to see and print your papers.'],
      ['Change your mind, if you need to', 'You can change your school as many times as spaces allow, until you enrol. After you enrol, changes stop.'],
    ] },
    { h: 'If you took the BECE in an earlier year' }, 'The portal has a re-entry service. You register with your earlier BECE details, verify your email or phone, and choose from the places that are left. Keep the candidate index that you get.',
    { h: 'If you studied outside Ghana' }, 'The portal has a service for candidates with a foreign qualification. You fill in an application and upload documents. You then get an application number and a recovery code. Keep both private and safe, and use them to follow your application.',
    { h: 'Changes after you enrol' }, 'You cannot change your school, programme or day or boarding status after placement. Moving to another school after you have enrolled counts as a transfer. A student can transfer only after one academic year.',
    { go: 'Go to the placement portal', href: '{cssps}' }] },
  'schools/placement/questions/': { section: 'schools', title: 'Questions about placement', lede: 'Answers from the 2026 School Selection Guidelines of the Ministry of Education.', body: [
    { h: 'I missed out on all my choices. What do I do?' }, 'Use self-placement on the portal. It shows the schools that still have space.',
    { h: 'Can a candidate with good grades miss out?' }, 'Yes. Places are filled by merit, for each programme and for day or boarding. A candidate with a good aggregate can miss a school if the places for that programme and residence are full. The system then tries the next choice.',
    { h: 'How can a weaker candidate get in when a stronger one does not?' }, 'Programmes and residence differ from one candidate to another, so the competition differs. Science and boarding are the most competitive. Schools also keep a share of their places for people linked to them, such as children of former students and staff, missions and traditional authorities. Talented candidates, for example in sport, can also get these places.',
    { h: 'Can I get into a school that I did not choose?' }, 'Not by automatic placement. You can get into it through a protocol place or through self-placement.',
    { h: 'Can I change school after I enrol?' }, 'No. Placement ends when you start to enrol. Moving later is a transfer, and that is possible only after one academic year.',
    { h: 'Can I change my programme or my day or boarding status?' }, 'No. You compete for a place with the programme and residence that you chose.',
    { h: 'I chose my school through self-placement. Can I change it?' }, 'Yes, on the portal, until you have enrolled.',
    { h: 'My school was one of my 8 choices. Can I move to another?' }, 'No. You cannot change to another school when you were placed in one of your 8 choices.',
    { h: 'The head of a school says there is space. Can my child go there?' }, 'No. The system places candidates only on the vacancies that schools declare, and once they are full it cannot add more.',
    { h: 'Where can I read more?' }, 'Read the [2026 School Selection Guidelines]({guide}), or the [candidate manual]({manual}) of the portal. You can also call {support1} or {support2}, in working hours.'] },
  'schools/dates/': { section: 'schools', title: 'Term dates and exams', lede: 'The second term for basic schools starts on 5 January 2027. The BECE runs from 5 to 12 May 2027.', body: [
    { h: 'Kindergarten, primary and junior high school' }, { table: 'terms', caption: 'Terms in 2026/27 for basic schools', columns: ['Term', 'Dates'], labels: ['First term', 'Second term', 'Third term'] },
    'Each term has a mid-term break of 2 days. Schools also close on public holidays.',
    { h: 'Senior high school' }, 'Senior high schools work in semesters, and the dates differ for each year group. Ask your school for the dates of your year.',
    { h: 'The BECE in 2027' }, 'WAEC published a public notice for the 2027 BECE on 18 November 2026. Only students in JHS 3 who are enrolled in the school can be registered. Heads of schools may not register students who are in another year, are not enrolled, or are sitting the exam again.',
    { table: 'bece', caption: 'BECE 2027, from the WAEC public notice', columns: ['What', 'When'], labels: ['The exam', 'Registration of candidates', 'Last day to correct details', 'School marks for year 3 are entered'] },
    'Dates of birth cannot be changed after the results come out, so parents should check them before registration. Read the [WAEC notice]({bece}).',
    { h: 'Before you plan' }, 'GES posts its announcements on its [news page](news/). Dates can change, so ask your school before you plan around one.'] },
  'schools/special-needs/': { section: 'schools', title: 'Learners with special needs', lede: 'GES has a Special Education Division. Candidates with special needs and gifted candidates are placed in senior high school by hand, with their own places.', body: [
    { h: 'Placement after the BECE' }, 'Some senior high schools take learners with special needs, such as learners who are blind or deaf, and gifted learners. The placement system has a separate screen for them, and sets places aside for them in selected schools. Re-entry is open to special candidates.',
    'To ask about a place, talk to the head teacher of your JHS, or visit your district education office. [Senior high school placement](schools/placement/).',
    { h: 'Ghanaian Sign Language' }, 'GES, the National Council for Curriculum and Assessment and the Ghana National Association of the Deaf have tested a curriculum for Ghanaian Sign Language. They want to teach it in the same way in every school from kindergarten to senior high school. [Read the sign language story](news/sign-language/).',
    { h: 'Working with others' }, 'In November 2026, GES signed an agreement with Special Olympics Ghana to help more learners with intellectual disabilities go to school. [Read the Special Olympics story](news/special-olympics/).',
    { h: 'Where it sits in GES' }, 'The Scheme of Service groups Special Education with Gender Education and Safe Schools in one Inclusive Education Division. [How GES is organised](about/structure/).'] },
  'parents/': { section: 'parents', title: 'Help for parents', lede: 'Start with your child’s school. Your district education office is the next step. These pages answer what parents ask most.', body: [
    { links: [['Senior high school placement', 'schools/placement/', 'Choose 8 schools, check the result and enrol.'], ['Free SHS and fees', 'parents/free-shs/', 'No school may charge fees under any name.'], ['Safety and bullying', 'parents/safety/', 'Who to tell, and what GES has said about violence.'], ['School programmes', 'parents/programmes/', 'Meals, science kits and girls’ health.'], ['Report a problem at a school', 'report/', 'Who to tell, in what order.']] },
    { h: 'Where to get help' }, 'Most questions are best answered near home. Go to the head teacher first, then to the metro, municipal or district education office. GES has 261 of them. The [regional offices](offices/) have phone numbers and email addresses. Headquarters is on {phone1}, or at {email}.',
    { h: 'Take care with notices' }, 'GES has said that some letters and flyers in its name are fake. Before you pay or send documents, read [how to spot a fake notice](report/fake-notices/).'] },
  'parents/free-shs/': { section: 'parents', title: 'Free SHS and fees', lede: 'GES says it has not allowed any school to charge fees under any name, for students in the Free Senior High School programme. Report a school that does.', body: [
    { h: 'What GES has said' }, { rowsOf: [
      ['No fees, under any name', 'May 2026', 'GES called a claim that schools were charging GH₵ 1,700 for feeding false. It said that its management has not authorised or sanctioned any school to charge fees, under any name or in any form. It said a school that charges for feeding is acting unlawfully. Parents and students who were asked to pay were told to report it to GES management.'],
      ['Refunds for fees already paid', '29 September 2026', 'At a press conference on 29 September 2026, the Director-General told heads of senior high schools to refund any unauthorised fees they had taken from students, parents or guardians at admission. He warned school heads and teachers who take illegal fees, including admission fees, to stop or face discipline.'],
    ] },
    { h: 'Private schools in the programme' }, 'The Ministry of Education has brought some private senior high schools into Free SHS, with the associations of private schools. The 2026 guidelines say more will be announced later.',
    { h: 'If a school asks you for money' }, { steps: [
      ['Write it down', 'Note what was asked for, how much, who asked, and when.'],
      ['Ask the school', 'Ask who approved it, and ask for it in writing. If you are not sure what a school may ask you to buy, ask your district education office.'],
      ['Report it', 'Tell your district education office and your [regional office](offices/). You can also write to GES headquarters at {email}, or call {phone1}.'],
    ] },
    { go: 'Report a problem at a school', href: 'report/' }] },
  'parents/safety/': { section: 'parents', title: 'Safety and bullying', lede: 'If a child is in danger now, get them to safety first. Then tell the school head, and the district education office if nothing changes.', body: [
    { h: 'Who looks after safety' },
    { list: ['GES has a Safe Schools Unit. It sits in the Inclusive Education Division, with Special Education, Gender Education, the School Health Education Programme, Guidance and Counselling, Sports and Culture.', 'Senior high schools have a Guidance and Counselling Coordinator, and a chaplain or imam.', 'In February 2026, after students were assaulted at inter-school games in the Central Region, the Director-General said that a student who assaults others will face sanctions under the laws of Ghana and the rules of GES. [Read the story](news/violence-in-school-sports/).'] },
    { h: 'What you can do' }, { steps: [
      ['Make sure the child is safe', 'If someone is hurt or in danger, call 112 at once.'],
      ['Write down what happened', 'Note the date, the place, the people and what was said or done.'],
      ['Tell the head teacher', 'Speak to the school head. In a senior high school, you can also ask for the guidance and counselling coordinator.'],
      ['Go higher if nothing changes', 'Tell your district education office, then your [regional office](offices/), then GES headquarters on {phone1} or at {email}.'],
    ] },
    { go: 'Report a problem at a school', href: 'report/' }] },
  'parents/programmes/': { section: 'parents', title: 'School programmes', lede: 'GES runs or takes part in programmes for school meals, science teaching and girls’ health.', photo: { name: 'kitchen', caption: 'Managers of GES look at a school kitchen.' }, body: [
    { h: 'School feeding' }, 'GES says school meals help learners to concentrate. Its Director-General and his team visit schools without warning, to check how meals are cooked, what is served, and what learners, teachers and kitchen staff think. On 1 April 2026, schools in the Ashanti Region had enough food in store. Some said they had too few kitchen staff. [Read the story](news/school-feeding-visit/).',
    { h: 'The STEM Box' }, 'On 4 December 2025, the President and the Minister for Education launched the STEM Box for basic schools, with the Director-General of GES. It is a toolkit that lets pupils try science and technology by hand. GES said it will train teachers to use it.',
    { h: 'Girls and school' }, 'GES says the government gives free sanitary pads to girls of menstruating age at school across the country. GES also ran a five-day Girls in Tech STEM Camp in Kumasi from 24 to 28 August 2026, with UNESCO and Beijing Normal University, for 70 students from five senior high schools. [Menstrual Hygiene Day](news/menstrual-hygiene-day/).',
    { h: 'Better learning in basic schools' }, 'GES works with the World Bank on the Ghana Accountability for Learning Outcomes Project (GALOP), which aims to improve what pupils learn in basic schools.'] },
  'teachers/': { section: 'teachers', title: 'Services for teachers', lede: 'GES looks after the staff of public basic and senior high schools. For posting, transfer and leave, ask the people below.', body: [
    { h: 'Who to ask' }, { rows: [['Human Resource Management Division', '{hr}'], ['Your district education office', 'Start here for posting, transfer and leave'], ['GES headquarters', '{phone1}, or {email}']] },
    'See also [promotion and ranks](teachers/promotion/).',
    { h: 'Who does what' }, { rowsOf: [
      ['Posting and transfer', 'Postings and Transfers Unit', 'The unit sits in the Human Resource Management Division at headquarters. Ask your district office how to apply.'],
      ['Promotion', 'Scheme of Service, 2025', 'It sets the grades, the posts and what you need to move up.'],
      ['Leave', 'Ask your head teacher', 'Your head teacher and your district office can tell you how to ask for leave.'],
      ['Pay and pensions', 'Payroll Unit and Pensions Unit', 'They are units at GES headquarters. Call {phone1} to be put through.'],
      ['Training', 'Staff Development Unit', 'GES also runs a staff development institute, GESDI, and a staff management system called GESMIS.'],
    ] },
    { h: 'Jobs and fakes' }, 'See [teaching jobs](teachers/jobs/). GES has said that a letter about 48,000 jobs, and a paid promotion workshop, were fake. [Fake notices](report/fake-notices/).'] },
  'teachers/promotion/': { section: 'teachers', title: 'Promotion and ranks', lede: 'GES staff move up by grade. A post must be free, your yearly appraisals must be good, and you must pass an interview.', photo: { name: 'training', caption: 'Staff at a training session of the GES Staff Development Institute.' }, body: [
    { notice: 'Check with HR', text: 'This page sums up the Scheme of Service, 2025. It is a long document. Ask the Human Resource Management Division at {hr} before you act on it.' },
    { h: 'The grades and their posts' }, { table: 'grades', caption: 'Teaching posts, from the Scheme of Service, 2025', columns: ['Grade', 'Teaching posts'], labels: ['Principal Superintendent', 'Assistant Director II', 'Assistant Director I', 'Deputy Director', 'Director II', 'Director I'] },
    { h: 'What it takes to move up' }, { list: ['A vacancy in the next grade or post.', 'A satisfactory staff appraisal in each of the last 3 years, with an average score of at least 70%.', 'A pass at a selection interview by the GES Council, with the Public Services Commission.', 'For some posts, a set number of years in the grade below. A headteacher, for example, needs 4 years as an assistant headteacher.'] },
    'Posts go first to people already in the Service. GES advertises them outside only when no one inside is qualified.',
    { h: 'Headteachers and heads of school serve a term' }, 'Headteachers, the head and assistant head of a senior high school, heads of department, housemasters and housemistresses, and district and regional directors hold their posts for 4 years. The term can be renewed once. After two terms they must wait 4 years before they can apply for the same post again.',
    { h: 'Getting in as a teacher' }, 'A teacher in a basic school needs a bachelor’s degree in education, or a related degree, and a professional qualification in education. They must hold a teaching licence, and have finished National Service.',
    { go: 'Read the Scheme of Service (PDF)', href: 'documents/' }] },
  'teachers/jobs/': { section: 'teachers', title: 'Teaching jobs', lede: 'GES announced teaching vacancies in April 2026 and took applications for one week. Watch the news page for the next call.', body: [
    { notice: 'Check before you apply', text: 'Fake GES job letters have been in circulation. A real notice is posted on the [news page](news/) of GES and is signed by its Head of Public Relations. If you are not sure, call {phone1}.' },
    { h: 'The April 2026 call' }, { rows: [['Posts', 'Teaching posts in the Service'], ['Applications', '10 to 17 April 2026. They are now closed'], ['How to apply', 'Online, on the official GES recruitment portal']] },
    { h: 'Who could apply' }, { list: ['A bachelor’s degree in education, or a related bachelor’s degree with a postgraduate diploma or certificate in education, or a diploma in basic education.', 'National Service finished.', 'In good standing with the National Teaching Council, and a valid teaching licence.', 'Strong communication and classroom management skills.', 'Ready to accept a posting to a deprived district.'] },
    { h: 'What applicants uploaded' }, 'Degree or diploma certificates, the National Service certificate, the teaching licence, a Ghana Card, a passport-sized photo, an email address and a phone number. Picture files and PDFs were both accepted.',
    { h: 'Jobs at headquarters' }, 'Other posts in GES are described in the [Scheme of Service](documents/). Vacancies go first to people who already work for GES.',
    { go: 'Fake notices', href: 'report/fake-notices/' }] },
  'report/': { section: 'report', title: 'Report a problem at a school', lede: 'Start with the school. If that does not help, go to your district education office, then your regional directorate, then GES headquarters.', body: [
    { notice: 'Keep your details safe', text: 'Do not send passwords or payments to anyone who says they can help with your report.' },
    { h: 'What you can report' }, { list: ['A school that asks for money that GES has not approved.', 'Violence, bullying or any danger to a child.', 'A problem with placement or enrolment.', 'A letter, flyer or message in the name of GES that looks false.', 'A problem with school meals, or with the way staff behave.'] },
    { h: 'Who to tell, in this order' }, { steps: [
      ['The head of the school', 'Explain what happened, and ask what will be done. Write down the answer. If the head is part of the problem, go to the next step.'],
      ['Your district education office', 'There are 261 metro, municipal and district directorates. Ask your school for the number of your district office.'],
      ['Your regional directorate', 'There are 16. See the [regional offices](offices/), with phone and email.'],
      ['GES headquarters', 'Call {phone1}, {phone2} or {phone3}, email {email}, or send a message with [the form on ges.gov.gh]({message}).'],
    ] },
    { h: 'What to tell them' }, { list: ['The name and place of the school.', 'What happened, on what date.', 'Who was involved.', 'What you have done so far, and the answer you got.'] },
    { h: 'If it is about placement' }, 'Call the portal’s support lines, {support1} or {support2}, in working hours. See [after you are placed](schools/placement/results/).'] },
  'report/fake-notices/': { section: 'report', title: 'Fake notices', lede: 'GES has said that some letters and flyers in its name are false. Check a notice before you pay, or send your papers.', body: [
    { h: 'What GES has called fake' }, { rowsOf: [
      ['A letter about 48,000 jobs', '21 January 2026', 'It was dated 19 January 2026 and said that GES was recruiting 48,000 teaching and non-teaching staff. It asked people to apply on a website and an email address that are not GES’s.'],
      ['A promotion exam workshop', '8 March 2026', 'A flyer advertised a paid workshop to prepare for the GES promotion examination. GES marked it as fake.'],
    ] },
    { h: 'How to check' }, { list: ['Look on the [news page](news/) for the notice. GES posts its real announcements there.', 'Look at the accounts of GES on Facebook, X, Instagram and YouTube, which are linked at the bottom of this page.', 'Call {phone1}, and ask for the Public Relations Unit.', 'Be careful if you are asked to pay, or to send documents to a private email address.'] },
    { h: 'A real notice' }, 'The call for teachers in April 2026 was signed by the Head of Public Relations of GES, and named dates, the qualifications needed and the way to apply. [See the teaching jobs page](teachers/jobs/).',
    { h: 'If you have seen a fake' }, 'Tell GES at {email}, or on {phone1}. Say where you saw it. [Report a problem at a school](report/).'] },
  'about/': { section: 'about', title: 'What GES does', lede: 'The Ghana Education Service runs public kindergartens, primary schools, junior high schools and senior high schools, for the Ministry of Education.', photo: { name: 'hq', caption: 'The headquarters of GES in Accra.' }, body: [
    'Its work is to turn national education policy into programmes that schools carry out, so that every child of school age gets a fair, good education. The law calls this regardless of tribe, gender, disability, religion or politics.',
    { h: 'What it does' }, { list: ['Puts national policy on schools into practice.', 'Manages and supervises public basic and senior high schools.', 'Hires, posts and manages teaching and non-teaching staff.', 'Tracks how money for education is used.', 'Advises the Minister for Education.', 'Coordinates school sports and culture at district and regional level.', 'Deals with discipline of staff at district and regional directorates.'] },
    { h: 'Vision and mission' }, 'Its vision is a world-class education service. Its mission is to give relevant, good and inclusive education to everyone, so that people can reach their full potential.',
    { h: 'How it started' }, 'GES began in 1974, under NRCD 247, when Ghana reformed its schools. The Education Service Act (Act 506) and the Education Act, 2008 (Act 778) came later. The Pre-tertiary Education Act, 2020 (Act 1049) now governs it, and moved school inspection, curriculum and teacher licensing to other bodies.',
    { h: 'Who guides it' }, 'A Council gives GES its direction. The Director-General runs it day to day, with two Deputy Directors-General. [Leadership](about/leadership/). [How GES is organised](about/structure/).'] },
  'about/structure/': { section: 'about', title: 'How GES is organised', lede: 'GES works at four levels: headquarters, 16 regions, 261 districts and the schools.', body: [
    { h: 'The four levels' }, { rowsOf: [
      ['Headquarters', 'Accra', 'The Director-General and two Deputy Directors-General set the direction. There are directorates and units for each kind of work.'],
      ['16 regional directorates', 'One for each region', 'Each has a Regional Director. They support the districts.'],
      ['261 district, municipal and metro directorates', 'Closest to schools', 'They work directly with schools to deliver education.'],
      ['Schools', 'Where children learn', 'Each has a head who reports to the district office. They include kindergarten, primary, junior high, senior high and senior high technical schools.'],
    ] },
    { h: 'Regional offices' }, 'Each region has an office with a director. [See the list, with phone and email](offices/).',
    { h: 'Headquarters directorates' }, { list: ['Administration', 'Finance', 'Human Resource Management Division', 'Schools and Instruction', 'Special Education Division'] },
    { h: 'Headquarters units' }, 'Among the units that GES lists are the Postings and Transfers Unit, the Payroll Unit, the Pensions Unit, the Welfare unit, the Staff Development Unit, the Legal Unit, the Statistics Unit, the Early Childhood Unit, the Science Education Unit, the Girls Education Unit, Guidance and Counselling, Physical Education, the Culture Unit, the School Health Education Programme (SHEP), Planning, Budget, Procurement, Public Relations, Internal Audit, the Registry, ICT and Transport.',
    { h: 'More about staff grades' }, 'The Scheme of Service, 2025, shows the divisions in more detail, and the posts in each. [Documents](documents/).'] },
};
