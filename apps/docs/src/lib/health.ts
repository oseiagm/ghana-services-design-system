// The content of the Ministry of Health example, read on 1 January 2027 and put in plainer words.
// moh.gov.gh refused our connection, so its facts come from the text that search engines hold for it, and from the ministry's other websites: khub.moh.gov.gh, hr.moh.gov.gh and register.healthtraining.gov.gh.
// Facts that belong to an agency come from that agency: ghs.gov.gh, nhis.gov.gh, gmtf.gov.gh, nas.gov.gh. News also uses the Ghana News Agency.
// Where nobody official has confirmed something, leave it out or say who to ask. Never add medical advice that is not in one of these sources.
import { url } from './url';
import type { Agency } from './agency';
import arms from '../assets/site/coat-of-arms.png';
/** An address inside the example, such as at('care/'). */
export const at = (path = '') => url(`/examples/health/${path}`);

export const contact = {
  phone: '+233 302 665 651', email: 'info@moh.gov.gh', hours: 'Monday to Friday, 8am to 5pm',
  address: 'Sekou Toure Avenue, North Ridge, Accra, next to the National Health Insurance head office', post: 'P.O. Box M 44, Ministries, Accra', digital: 'GA-029-4296', map: 'https://ghanapostgps.com/map/?search=GA-029-4296',
  clients: 'clientservice@moh.gov.gh', clientPhones: ['020 688 7882', '020 688 7884'],
};
/** Other websites and numbers, each run by the agency that owns it. */
export const ghs = { phone: '030 398 2351', email: 'info@ghs.gov.gh', finder: 'https://ghs.gov.gh/facility-finder', free: 'https://ghs.gov.gh/fphc-implementation-facilities', complaint: 'https://ghs.gov.gh/complaint-or-suggestion', vaccines: 'https://ghs.gov.gh/immunisation', outbreaks: 'https://ghs.gov.gh/disease-outbreaks', declare: 'https://ehds.ghs.gov.gh/' };
export const nhis = { phone: '054 444 6447', line: '030 274 6447', short: '6447', email: 'info@nhia.gov.gh', providers: 'https://www.nhis.gov.gh/providers', medicines: 'https://www.nhis.gov.gh/medlist', site: 'https://www.nhis.gov.gh/' };
/** What people pay to the NHIS to join. */
export const fund = { phone: '+233 34 229 5105', email: 'ask@gmtf.gov.gh', address: '5A Second Circular Road, Cantonments, Accra', hours: 'Monday to Friday, 8am to 5pm', providers: 'https://gmtf.gov.gh/providers/', site: 'https://gmtf.gov.gh/', act: 'https://gmtf.gov.gh/wp-content/uploads/2026/02/GHANA-MEDICAL-TRUST-FUND-ACT-2025-1.pdf' };
export const ambulance = { phones: ['050 161 4877', '050 598 2870'], email: 'info@nas.gov.gh', site: 'https://nas.gov.gh/' };
export const training = { portal: 'https://register.healthtraining.gov.gh/', phones: ['055 700 2631', '055 700 5665', '055 722 3960', '055 738 5895', '055 720 8487'] };
export const jobs = { portal: 'https://hr.moh.gov.gh/', check: 'https://hr.moh.gov.gh/check-clearance', phones: ['054 647 1389', '054 647 1364', '054 647 1374'] };
export const tel = (phone: string) => `tel:${phone.replaceAll(' ', '')}`;

export interface Entry { label: string; path: string; text: string }
export const care: Entry[] = [
  { label: 'Where to go', path: 'care/', text: 'Which clinic or hospital to go to first, and what it can do.' },
  { label: 'Call an ambulance', path: 'care/emergency/', text: 'When to call 112, what to say and what to do while you wait.' },
  { label: 'Health insurance', path: 'care/insurance/', text: 'Join the National Health Insurance Scheme, renew, or check your card.' },
  { label: 'What insurance covers', path: 'care/insurance-covers/', text: 'The care that NHIS pays for, and what it does not pay for.' },
  { label: 'Vaccines for children', path: 'care/vaccines/', text: 'What a child needs at each age, from birth to 9 years.' },
  { label: 'Travelling to Ghana', path: 'care/travel/', text: 'The free health declaration that every arriving passenger completes.' },
  { label: 'Health alerts', path: 'care/alerts/', text: 'Mpox and Ebola: the signs, and how to protect yourself.' },
  { label: 'Make a complaint', path: 'complaint/', text: 'Who to tell when care goes wrong or someone asks you to pay.' },
];
export const programmes: Entry[] = [
  { label: 'Free primary health care', path: 'programmes/free-primary-health-care/', text: 'Free check-ups and treatment at clinics close to home, with or without insurance.' },
  { label: 'MahamaCares', path: 'programmes/mahamacares/', text: 'The Ghana Medical Trust Fund helps to pay for cancer treatment.' },
  { label: 'CHPS: care in your community', path: 'programmes/chps/', text: 'Community health officers who treat people near home and visit them.' },
];
export const careers: Entry[] = [
  { label: 'Apply to train', path: 'careers/training/', text: 'How to apply to a health training institution.' },
  { label: 'Jobs in public health care', path: 'careers/jobs/', text: 'How health workers apply for a post, and how to spot a scam.' },
];
export const about: Entry[] = [
  { label: 'What the ministry does', path: 'about/', text: 'Its vision, its duties and how the health system fits together.' },
  { label: 'Leadership', path: 'about/people/', text: 'The Minister, the Deputy Minister and the Chief Director.' },
  { label: 'Directorates', path: 'about/directorates/', text: 'The eleven directorates, and what each one does.' },
  { label: 'Agencies', path: 'agencies/', text: 'Hospitals, regulators and services that report to the ministry.' },
  { label: 'Right to information', path: 'about/right-to-information/', text: 'How to ask for information the ministry holds.' },
];
/** The ladder of care, from nearest to most specialised. From the Health Infrastructure Strategic Plan 2025-2029 and the CHPS policy. */
export const levels: { name: string; where: string; does: string; free: boolean }[] = [
  { name: 'CHPS compound', where: 'In your community', does: 'Care in pregnancy and for young children, family planning, first aid, treatment for minor illness, and health advice.', free: true },
  { name: 'Health centre', where: 'In your sub-district', does: 'Treatment for illnesses such as malaria and asthma, tests, medicines, wound care, and care before and after birth. It has beds for up to 23 hours.', free: true },
  { name: 'Polyclinic', where: 'In large towns', does: 'Outpatient care, basic emergency care and minor surgery. Some also treat eyes, teeth, or the ear, nose and throat.', free: true },
  { name: 'District hospital', where: 'In your district', does: 'Emergency care day and night, childbirth, surgery, care for children, and X-ray and ultrasound scans.', free: false },
  { name: 'Regional hospital', where: 'In most regions', does: 'Specialist care for people sent by a district hospital.', free: false },
  { name: 'Teaching hospital', where: 'In a few large cities', does: 'Highly specialised care, for example for the heart, the brain, the eyes and bones.', free: false },
];
/** Ghana Health Service, National Immunisation and Vitamin A Schedule. One line on its page repeats the first doses without an age, so it is left out. */
export const vaccines: [string, string][] = [
  ['At birth', 'BCG, polio drops, hepatitis B'],
  ['6 weeks', 'Five-in-one (DPT-HepB-Hib), polio drops, PCV, rotavirus: dose 1'],
  ['10 weeks', 'Five-in-one, polio drops, PCV, rotavirus: dose 2'],
  ['14 weeks', 'Five-in-one, polio drops, PCV, rotavirus: dose 3. Polio injection: dose 1'],
  ['6 months', 'Vitamin A. Malaria*: dose 1'],
  ['7 months', 'Polio injection: dose 2. Malaria*: dose 2'],
  ['9 months', 'Measles-rubella: dose 1. Yellow fever. Malaria*: dose 3'],
  ['12 months', 'Vitamin A'],
  ['18 months', 'Measles-rubella: dose 2. Meningitis A. Malaria*: dose 4. Vitamin A'],
  ['24 months', 'Vitamin A, then every 6 months until 5 years old'],
  ['9 years', 'HPV*'],
];

export interface Doc { title: string; when: string; text: string; href: string; size: string; pages: number; group: string }
const hub = (file: string) => `https://khub.moh.gov.gh/storage/uploads/publications/${file}.pdf`;
/** Downloaded and opened on 1 January 2027. Titles and dates are the ones on the documents. */
export const docs: Doc[] = [
  { group: 'The health system', title: 'National Health Policy: Ensuring healthy lives for all', when: 'Revised edition, January 2020', text: 'The main policy. It sets five aims for the health of everyone in Ghana.', href: hub('dmS2kWRAf5GmhIz63gtJ5oQyvlEKZItkX5lEAvXs'), size: '770 KB', pages: 46 },
  { group: 'The health system', title: 'National Essential Health Services Package', when: '2022 to 2030', text: 'The services that should be available at each level of care.', href: hub('dx8wRdJekvOBUbTInlkS8blk66cbtTyqNKh47EHo'), size: '9.2 MB', pages: 95 },
  { group: 'The health system', title: 'Health Infrastructure Strategic Plan', when: '2025 to 2029', text: 'Where to build, repair and equip hospitals and clinics.', href: hub('2sS8TpfzUVrQ5zUvPS0eJBWmy8M6XsK8XtUiDUvZ'), size: '1.9 MB', pages: 186 },
  { group: 'The health system', title: 'National Human Resource Policy and Strategies for Health', when: 'Revised edition, February 2020', text: 'How Ghana trains, shares out and keeps its health workers.', href: hub('NWoR2DhpCTPTNI6QjqTd6oDmo0Ib9oEUK0ns7MpY'), size: '8 MB', pages: 50 },
  { group: 'The health system', title: 'National Health Sector Gender Policy', when: 'October 2024', text: 'Fair care for women, men, girls and boys.', href: hub('fVOjpM61QXhSimB0E116IAYG4dJPRm4uA2D1m8kz'), size: '1.2 MB', pages: 56 },
  { group: 'Care and emergencies', title: 'National Community-Based Health Planning and Services (CHPS) Policy', when: 'March 2016', text: 'How health officers care for people in their own communities.', href: hub('vWsWUrYB86xcFQctKzeT8sYMljnw2LpY90d0q93d'), size: '7.3 MB', pages: 39 },
  { group: 'Care and emergencies', title: 'National Pre-Hospital Emergency Medical Service Policy', when: 'October 2020', text: 'Ambulances, and care before a patient reaches hospital.', href: hub('4PbNRb5jTdTGKo4DWhcT5DtCVuCV8dWzQMeT535l'), size: '890 KB', pages: 28 },
  { group: 'Care and emergencies', title: 'National Surgical, Obstetric and Anaesthesia Plan', when: '2025 to 2029', text: 'Safer surgery and childbirth in every region.', href: hub('9eRt4LSkqTAsq5j8GhuSn5xQ7rbTxEcFSmnVK5Af'), size: '3.3 MB', pages: 117 },
  { group: 'Care and emergencies', title: 'National Infection Prevention and Control Strategy', when: '2024 to 2028', text: 'How hospitals and clinics stop infections from spreading.', href: hub('MupDM5hvdqqhixgckCuiokIAHcW2iy240KyGFesN'), size: '37 MB', pages: 109 },
  { group: 'Medicines, vaccines and blood', title: 'Ghana National Medicines Policy', when: 'Third edition, 2017 to 2021', text: 'Safe medicines that people can afford and use well.', href: hub('ZpBffiE3v3gYes8MqYnBhSbKqRcN7LH63nupuU8V'), size: '1.7 MB', pages: 112 },
  { group: 'Medicines, vaccines and blood', title: 'National Vaccine Policy', when: 'March 2022', text: 'How vaccines are bought, kept, given and checked.', href: hub('VE5aQ4I8RRjG2d2tmxW47lL2CvUhZsMKH63S0wkr'), size: '20 MB', pages: 50 },
  { group: 'Medicines, vaccines and blood', title: 'National Blood Policy', when: 'Safe and adequate blood for all', text: 'How blood is given, tested and shared.', href: hub('cRSfxWQNm6rY3ed0w3ojQcXOTd7DTH1wh86Mu5KM'), size: '760 KB', pages: 25 },
  { group: 'Food and visitors', title: 'National Food Safety Policy', when: 'No date on the cover', text: 'Who keeps food safe, from farm to table.', href: hub('8ozBhTufPEiA4ZRPRkDPnWr105SX1NLFIuvF0csF'), size: '3.8 MB', pages: 53 },
  { group: 'Food and visitors', title: 'National Strategy for the Elimination of Trans-Fatty Acids', when: '2025 to 2030', text: "A plan to take trans fats out of Ghana's food.", href: hub('uDS0R19c60Fv7aLWlxh8uX39lvjKYjyOHEaAWhnF'), size: '1.7 MB', pages: 54 },
  { group: 'Food and visitors', title: 'National Non-Resident Visitors Health Insurance Policy', when: 'December 2023', text: 'Health insurance for people who visit Ghana.', href: hub('NhpQ6vuYoZCTgaKPbi8387D0zLgNS8q3gd7R2m1L'), size: '20 MB', pages: 52 },
];
/** Published by the ministry on moh.gov.gh. We could not open them there, so people are told to ask for a copy. */
export const askFor: { title: string; text: string }[] = [
  { title: 'Client Service Charter', text: 'December 2024. The standards of service you can expect.' },
  { title: 'Right to Information Manual', text: '2026. The information the ministry holds, and how to ask for it.' },
  { title: 'Health Sector Medium-Term Development Plan', text: '2026 to 2029. The plan for the whole health sector.' },
  { title: 'National Healthcare Quality Strategy', text: 'Revised edition, 2024 to 2030. How to make care safer and better.' },
  { title: 'Health National Adaptation Plan', text: 'March 2026. How the health sector prepares for climate change.' },
];

export interface Body { name: string; text: string; href?: string }
export const agencies: { id: string; title: string; text: string; list: Body[] }[] = [
  { id: 'care', title: 'Care and services', text: 'They treat people, run clinics or keep services going.', list: [
    { name: 'Ghana Health Service', text: 'Runs public clinics and hospitals in regions and districts, and leads public health.', href: 'https://ghs.gov.gh/' },
    { name: 'National Ambulance Service', text: 'Emergency care and transport to hospital.', href: 'https://nas.gov.gh/' },
    { name: 'National Blood Service', text: 'Collects, tests and supplies blood.', href: 'https://nbs.gov.gh/' },
    { name: 'Mental Health Authority', text: 'Leads mental health care.' } ] },
  { id: 'hospitals', title: 'Teaching hospitals', text: 'They give specialist care and train health workers.', list: [
    { name: 'Korle Bu Teaching Hospital', text: 'Accra, Greater Accra Region', href: 'https://kbth.gov.gh/' },
    { name: 'Komfo Anokye Teaching Hospital', text: 'Kumasi, Ashanti Region', href: 'https://kath.gov.gh/' },
    { name: 'Tamale Teaching Hospital', text: 'Tamale, Northern Region', href: 'https://tth.gov.gh/' },
    { name: 'Cape Coast Teaching Hospital', text: 'Cape Coast, Central Region', href: 'https://www.ccthghana.org/' },
    { name: 'Ho Teaching Hospital', text: 'Ho, Volta Region', href: 'https://hth.gov.gh/' },
    { name: 'Sunyani Teaching Hospital', text: 'Sunyani, Bono Region', href: 'https://sth.gov.gh/' } ] },
  { id: 'money', title: 'Paying for care', text: 'They help people to afford care.', list: [
    { name: 'National Health Insurance Authority', text: 'Runs the National Health Insurance Scheme (NHIS).', href: 'https://www.nhis.gov.gh/' },
    { name: 'Ghana Medical Trust Fund', text: 'Also called MahamaCares. Helps to pay for specialist treatment of long-term illness.', href: 'https://gmtf.gov.gh/' } ] },
  { id: 'rules', title: 'Rules and registers', text: 'They check that health workers, clinics, food and medicines are safe.', list: [
    { name: 'Food and Drugs Authority', text: 'Sets and enforces standards for food, medicines, cosmetics and medical devices.', href: 'https://fdaghana.gov.gh/' },
    { name: 'Health Facilities Regulatory Agency', text: 'Licenses and checks clinics and hospitals, public and private.' },
    { name: 'Medical and Dental Council', text: 'Regulates the training and practice of doctors and dentists.', href: 'https://mdc.gov.gh/' },
    { name: 'Nursing and Midwifery Council', text: 'Regulates nurses and midwives.', href: 'https://www.nmc.gov.gh/' },
    { name: 'Pharmacy Council', text: 'Regulates pharmacists and the places that sell medicines.', href: 'https://pcghana.org/' },
    { name: 'Allied Health Professions Council', text: 'Regulates allied health professionals.' },
    { name: 'Ghana Psychology Council', text: 'Regulates psychologists.' },
    { name: 'Traditional Medicine Practice Council', text: 'Regulates traditional medicine practitioners.' },
    { name: 'Mortuary and Funeral Facilities Agency', text: 'Regulates mortuaries and funeral homes.' } ] },
  { id: 'learning', title: 'Specialist training and research', text: 'They train specialists and find new ways to treat people.', list: [
    { name: 'Ghana College of Physicians and Surgeons', text: 'Specialist training for doctors.', href: 'https://gcps.edu.gh/' },
    { name: 'Ghana College of Nurses and Midwives', text: 'Specialist training for nurses and midwives.', href: 'https://gcnm.edu.gh/' },
    { name: 'Ghana College of Pharmacists', text: 'Specialist training for pharmacists.', href: 'https://gcpharm.edu.gh/' },
    { name: 'Centre for Plant Medicine Research', text: 'Research on plant medicines, at Mampong-Akwapim since 1975.', href: 'https://cpmr.org.gh/' },
    { name: 'National Vaccine Institute', text: "Builds Ghana's ability to research and make vaccines.", href: 'https://nvi.gov.gh/' } ] },
  { id: 'partners', title: 'Partners', text: 'Faith groups run many clinics and hospitals beside the public ones.', list: [
    { name: 'Christian Health Association of Ghana', text: 'A network of church hospitals, clinics and training institutions.', href: 'https://chag.org.gh/' },
    { name: 'Ahmadiyya Mission Health Services', text: 'Hospitals and clinics of the Ahmadiyya Muslim Mission.' } ] },
];
/** From the 2026 Right to Information Manual, the Client Service Charter and the pages of each directorate. */
export const directorates: [string, string][] = [
  ['Policy, Planning, Monitoring and Evaluation', 'Starts health policies and laws, advises on plans, and checks how well the health sector is doing.'],
  ['Human Resources for Health', 'Plans the health workforce, shares newly trained staff between agencies, and runs staff training.'],
  ['Finance', "Manages the ministry's money."],
  ['Internal Audit', 'Plans and carries out audits, and checks that financial rules are followed.'],
  ['Infrastructure', 'Plans health buildings, and sets standards for buildings and equipment.'],
  ['General Administration', 'Looks after staff welfare, records, transport, buildings and security.'],
  ['Procurement and Supply Chain', 'Buys, stores and delivers health supplies, and oversees the Central Medical Stores.'],
  ['Traditional and Alternative Medicine', 'Guides policy, rules and standards for traditional and alternative medicine.'],
  ['Research, Statistics and Information Management', 'Keeps a data bank on the health sector, to help people make decisions.'],
  ['Technical Coordination', 'Gives expert advice on medical and dental care, nursing, public health and allied health.'],
  ['Pharmacy', 'Works on medicines policy and rules, and on information about medicines.'],
];
export const people = [
  { name: 'Mr Kwabena Mintah Akandoh', short: 'KA', role: 'Minister of Health', text: ['Member of Parliament for Juaboso, in the Western North Region, since 2013. Before becoming Minister in 2025, the ranking member of the Parliamentary Select Committee on Health.', 'Born in 1980 in Sefwi Antobia. Studied statistics and mathematics at the University of Cape Coast, law at Mountcrest University College, and natural resources law at the University of Ghana.'] },
  { name: 'Dr Grace Ayensu-Danquah', short: 'GA', role: 'Deputy Minister of Health', text: ['Member of Parliament for Essikado-Ketan. Speaks for the ministry on cancer, tuberculosis, malaria and vaccines.'] },
  { name: 'Mr Desmond Boateng', short: 'DB', role: 'Chief Director', text: ['The most senior civil servant in the ministry. The Chief Director coordinates its work and is the chief adviser to the Minister.'] },
];

export interface Story { slug: string; title: string; date: string; text: string; body: (string | { title: string } | { list: string[] })[]; next?: { label: string; path: string } }
export const stories: Story[] = [
  { slug: 'free-care-60-more-districts', title: 'Free primary health care to reach 60 more districts', date: '2026-12-28', text: 'The next districts join by March 2027, which brings the total to about 210.', next: { label: 'How free primary health care works', path: 'programmes/free-primary-health-care/' },
    body: ['Free primary health care will open in 60 more districts by March 2027. That brings the number of districts to about 210.', 'The Minister of Health, Mr Kwabena Mintah Akandoh, announced it on 16 December 2026, at the annual stakeholder conference of the National Health Insurance Scheme in Accra.', 'More than 4,500 health facilities already take part. They are CHPS compounds, health centres and polyclinics.', { title: 'Why it grows in phases' }, 'Each phase gives clinics time to get ready. Another group of districts may join in the last quarter of 2027, depending on how the first phases go.'] },
  { slug: 'ten-thousand-health-workers', title: 'Checks begin for 10,000 health workers', date: '2026-12-02', text: 'Nurses, midwives, pharmacists and others must apply on the recruitment portal. It is free.', next: { label: 'How to apply for a post', path: 'careers/jobs/' },
    body: ['The Ministry of Health will begin to verify 10,000 health professionals on 15 December 2026, before it recruits them.', 'The Minister, Mr Kwabena Mintah Akandoh, said that everyone must use the recruitment portal. People who do not apply there will not get an appointment letter.', { title: 'How postings will work' }, { list: ['The ministry advertises posts where health facilities need staff.', 'You choose the regions, and sometimes the districts, where you want to work.', 'You go to an interview there before the final posting.'] }, 'Recruitment is free. The Minister asked people to ignore anyone who wants money for a job or a posting. The ministry is working with the security agencies to look into reports of fraud.', { title: 'House officers' }, 'House officers now get their allowance every month. Before, it was paid after they finished their rotations.'] },
  { slug: 'specialist-nurses', title: 'Train specialist nurses where they are needed most', date: '2026-10-07', text: 'The ministry will match specialist training with the gaps in hospitals and clinics.', next: { label: 'Apply to train', path: 'careers/training/' },
    body: ['Specialist training for nurses and midwives must lead to the right posting, a career, and the equipment to do the job. The Minister of Health, Mr Kwabena Mintah Akandoh, said this to the Ghana College of Nurses and Midwives at Gomoa Fetteh.', 'The ministry will work with the College, health facilities and training institutions to match training with the gaps in staff and services.', 'Specialist nurses are important in emergency and critical care, cancer care, kidney care, mental health, and care for mothers and newborn babies.', { title: 'Looking after health workers' }, 'The Minister said: "Caring for the workforce is therefore part of caring for the patient." That means good supervision, workloads that people can manage, safety at work, and a career that moves forward.'] },
  { slug: 'pink-october', title: 'National Pink October: early action, better outcomes', date: '2026-09-30', text: 'Around 4,650 people in Ghana are found to have breast cancer each year. Go early.', next: { label: 'Help with the cost of cancer treatment', path: 'programmes/mahamacares/' },
    body: ['The Ministry of Health and the Ghana Health Service have launched National Pink October. The theme is "Early Action, Better Outcomes".', 'Ghana has an estimated 4,650 new cases of breast cancer and about 2,060 deaths each year, said the Deputy Minister of Health, Dr Grace Ayensu-Danquah.', 'The Deputy Minister asked people to see a health worker promptly if they notice an unusual change in a breast. Fear, stigma, false information and delay can make things worse.', { title: 'Help with the cost' }, 'The Ghana Medical Trust Fund, also called MahamaCares, helps to pay for breast cancer treatment. Free primary health care includes screening.'] },
  { slug: 'hepatitis-day', title: 'World Hepatitis Day: get screened', date: '2026-07-29', text: 'About 4 million people in Ghana live with hepatitis B or C. Many do not know it.', next: { label: 'Vaccines for children', path: 'care/vaccines/' },
    body: ['About 4 million people in Ghana live with hepatitis B or C, and many do not know it. That is why Ghana marked World Hepatitis Day 2026 with a call to get screened.', 'The Minister\'s message was that the response must reach "every newborn, pregnant woman and person in underserved communities". Free primary health care gives more people a chance to be tested early.', 'A new technical working group will coordinate the work on viral hepatitis and look for lasting ways to pay for it.', 'Babies can get a hepatitis B vaccine at birth. It is the first step in the vaccine schedule for children.'] },
  { slug: 'free-care-upper-east', title: 'Free primary health care starts in the Upper East Region', date: '2026-07-03', text: '14 of the 15 districts are in the first phase, and new equipment has arrived.', next: { label: 'How free primary health care works', path: 'programmes/free-primary-health-care/' },
    body: ['Free primary health care has started in the Upper East Region. 14 of its 15 districts are in the first phase. Only Bolgatanga Municipality is still to join.', 'The first equipment has arrived. It includes incubators for babies, ultrasound scanners, blood pressure monitors, defibrillators and two mobile X-ray machines.', { title: 'What comes next' }, 'Health posts will open in 11 places, such as markets and lorry stations. Health workers will also get motorcycles, tricycles and kits for home visits.'] },
  { slug: 'free-care-launch', title: 'President launches free primary health care', date: '2026-04-15', text: 'Basic care is free at CHPS compounds, health centres and polyclinics in the first 150 districts.', next: { label: 'How free primary health care works', path: 'programmes/free-primary-health-care/' },
    body: ['President John Dramani Mahama launched free primary health care today at the Shai Osudoku District Hospital in Dodowa.', 'At CHPS compounds, health centres and polyclinics, screening and treatment for basic illness are free. You do not need a health insurance card. You show your Ghana Card, or another ID that proves you live in the community.', 'The aim is to find illness early. The President said that everyone in Ghana should be screened at least once a year, for example for high blood pressure.', { title: 'Three phases' }, 'The first phase covers 150 districts. The other districts join in 2027, and the whole country should be covered by 2028.', 'The programme works beside the National Health Insurance Scheme. If you are sent to a hospital, you need your insurance card.'] },
  { slug: 'world-tb-day', title: 'New machines to find tuberculosis earlier', date: '2026-03-24', text: 'Ghana marks World TB Day with equipment worth nearly GH₵ 30 million.', next: { label: 'Where to go for care', path: 'care/' },
    body: ['New machines worth nearly GH₵ 30 million will help health workers to find tuberculosis (TB) earlier. They include 15 GeneXpert test machines and 10 digital X-ray machines.', 'The Deputy Minister of Health, Dr Grace Ayensu-Danquah, spoke at the event for World TB Day 2026. Many people with TB have not been found yet. They need to be found and start treatment quickly, so that it does not spread.', 'TB can be prevented and cured, said Dr Samuel Kaba Akoriyea, Director-General of the Ghana Health Service.'] },
];

export const site: { label: string; path: string }[] = [{ label: 'Privacy', path: 'privacy/' }, { label: 'Cookies', path: 'cookies/' }, { label: 'Accessibility', path: 'accessibility/' }, { label: 'Site map', path: 'site-map/' }];
const sections = { care: { title: 'Get care', items: care }, programmes: { title: 'Programmes', items: programmes }, careers: { title: 'Train and work', items: careers }, about: { title: 'About the ministry', items: about } };
/** The menu beside a page, for the section it belongs to. */
export const beside = (section: keyof typeof sections, here: string) => [{ title: sections[section].title, items: sections[section].items.map((i) => ({ label: i.label, href: at(i.path), current: here === at(i.path) })) }];

const words: Record<string, string> = {
  'care/': 'hospital clinic doctor nurse chps polyclinic health centre facility finder near me sick referral', 'care/emergency/': 'emergency 112 accident stroke bleeding chest pain unconscious', 'care/insurance/': 'nhis nhia card *929# renew register premium ghana card expired', 'care/insurance-covers/': 'nhis benefits dialysis glasses dental eye maternity surgery exclusions', 'care/vaccines/': 'immunisation immunization baby polio measles bcg malaria hpv vitamin a', 'care/travel/': 'airport ebola declaration passenger flight visitor', 'care/alerts/': 'outbreak disease cholera meningitis mpox ebola symptoms', 'complaint/': 'report problem charge money staff',
  'programmes/free-primary-health-care/': 'fphc free clinic screening blood pressure diabetes district', 'programmes/mahamacares/': 'gmtf trust fund cancer breast cervical prostate children apply appeal', 'programmes/chps/': 'community nurse home visit volunteer', 'careers/training/': 'admission nursing midwifery school college voucher form', 'careers/jobs/': 'recruitment vacancy posting clearance nurse doctor salary', 'about/people/': 'minister akandoh ayensu-danquah boateng', 'about/right-to-information/': 'rti act 989 request',
};
export const index: (Entry & { kind: string; more?: string })[] = [
  ...care.map((e) => ({ ...e, kind: 'Get care', more: words[e.path] })),
  { label: 'Programmes', path: 'programmes/', text: 'The big programmes that change how people get care and pay for it.', kind: 'Programmes' }, ...programmes.map((e) => ({ ...e, kind: 'Programmes', more: words[e.path] })),
  { label: 'Train and work in health', path: 'careers/', text: 'Become a health worker, or find a post.', kind: 'Train and work' }, ...careers.map((e) => ({ ...e, kind: 'Train and work', more: words[e.path] })),
  { label: 'Policies and documents', path: 'policies/', text: 'Policies, plans and strategies you can download.', kind: 'Policies and documents', more: docs.map((d) => d.title).join(' ') },
  { label: 'The National Health Policy', path: 'policies/national-health-policy/', text: 'Five aims for the health of everyone in Ghana.', kind: 'Policies and documents' },
  ...about.map((e) => ({ ...e, kind: 'About', more: e.path === 'agencies/' ? agencies.flatMap((g) => g.list.map((b) => b.name)).join(' ') : words[e.path] })),
  { label: 'Contact', path: 'contact/', text: 'Phone, email, address and opening hours.', kind: 'Contact', more: 'telephone office map' },
  { label: 'News', path: 'news/', text: 'The latest from the Ministry of Health.', kind: 'News' }, ...stories.map((s) => ({ label: s.title, path: `news/${s.slug}/`, text: s.text, kind: 'News' })),
];

const pick = (list: Entry[]) => list.map(({ label, path }) => ({ label, path }));
export const agency: Agency = {
  key: 'health', name: 'Ministry of Health', short: 'Ministry of Health', parent: 'Republic of Ghana', source: 'moh.gov.gh', mark: arms, tone: 'white', search: true, cookie: 'gs-health-cookies', problem: 'complaint/',
  menu: [{ label: 'Get care', path: 'care/', links: pick(care) }, { label: 'Programmes', path: 'programmes/', links: pick(programmes) }, { label: 'Train and work', path: 'careers/', links: pick(careers) }, { label: 'Policies', path: 'policies/' }, { label: 'News', path: 'news/' }, { label: 'About', path: 'about/', links: pick(about) }],
  quick: [{ label: 'Call an ambulance: 112', path: 'care/emergency/' }, { label: 'Contact', path: 'contact/' }],
  contact: { address: contact.address, digitalAddress: contact.digital, phone: contact.phone, email: contact.email, hours: contact.hours },
  columns: [{ title: 'Get care', links: pick(care) }, { title: 'More services', links: [...pick(programmes), ...pick(careers)] }, { title: 'The ministry', links: [...pick(about), { label: 'Policies and documents', path: 'policies/' }, { label: 'News', path: 'news/' }] }],
  social: [], legal: site,
};
