// The facts behind the Food and Drugs Authority example. They come from fdaghana.gov.gh and the notices, charter, forms and fee regulations it publishes, read on 1 January 2027, in plainer words.
// Where they disagree, the newest document wins: the 2023 fee regulations (L.I. 2481) over older forms, and the contact page over the 2022 charter. A number that could not be settled is left out. Never fill a gap with a guess.
import { url } from './url';
import type { Agency } from './agency';
import mark from '../assets/fda/mark.png';
import markOnDark from '../assets/fda/mark-dark.png';
/** An address inside the example, such as at('check/'). */
export const at = (path = '') => url(`/examples/fda/${path}`);
/** A page or file on the real website. */
export const fda = (path = '') => `https://fdaghana.gov.gh/${path}`;
export const tel = (n: string) => `tel:${n.replaceAll(' ', '')}`;

export const contact = {
  phone: '+233 302 235 100', hotline: '055 111 2224', email: 'fda@fda.gov.gh', safety: 'drug.safety@fda.gov.gh', hours: 'Monday to Friday, 8am to 4:30pm',
  address: 'No. 17 Indian Ocean Street, Nelson Mandela Avenue, Shiashie, Accra', post: 'P.O. Box CT 2783, Accra', digitalAddress: 'GA-237-7316',
};
/** The real services. This website never replaces them. */
export const links = {
  register: fda('product-register/'), facilities: fda('licensed-facilities-register/'), adverts: fda('advertisement-register/'), safetyWatch: 'https://adr.fdaghana.gov.gh/',
  adrForm: fda('adverse-reaction-reporting-form/'), complaint: fda('submit-a-complaint/'), foodForm: fda('foodborne-illness-reporting-online-form/'),
  alerts: fda('newsroom/product-alerts/'), recalls: fda('newsroom/product-recalls-and-alerts/'), guidelines: fda('guidelines-2/'), charter: fda('fda-client-service-delivery-charter/'), fees: fda('fees-and-charges-2/'),
};
export const social = [
  { label: 'Facebook', href: 'https://www.facebook.com/fdaghana' }, { label: 'X', href: 'https://twitter.com/fdaghana' }, { label: 'Instagram', href: 'https://www.instagram.com/fdaghana' },
  { label: 'YouTube', href: 'https://www.youtube.com/@fdaghana7574' }, { label: 'LinkedIn', href: 'https://www.linkedin.com/company/food-and-drugs-authority-ghana/' },
];

/** Offices, from the contact page. Where that page and the 2022 charter disagree on a phone number, the number is left out. */
export interface Office { name: string; where: string; post?: string; digital?: string; phones?: string[] }
export const offices: Office[] = [
  { name: 'Head Office', where: 'No. 17 Indian Ocean Street, Nelson Mandela Avenue, Shiashie, Accra', post: 'P.O. Box CT 2783, Accra', digital: 'GA-237-7316', phones: ['+233 302 235 100'] },
  { name: 'Tema Office', where: 'FDA Heights, Meridian Road, Tema', phones: ['+233 302 965 897'] },
  { name: 'Kotoka International Airport Office', where: 'First Floor, Room 114, Ghana Airport Centre, Cargo Village, next to the Presidential Lounge', digital: 'GL-116-0375', phones: ['+233 302 965 897'] },
  { name: 'Ashanti Region', where: 'Regional Coordinating Council, next to the Electoral Commission office, Kumasi', post: 'P.O. Box ST 402, Kumasi', digital: 'AK-133-7324', phones: ['+233 507 187 420'] },
  { name: 'Bono Region', where: 'House No. 61A, Nkwabeng Extension, Sunyani, near St. Mary’s School, opposite Goode Goode Spot', post: 'PMB, Sunyani', digital: 'BS-0054-2542', phones: ['+233 557 887 310', '+233 265 062 697'] },
  { name: 'Central Region', where: 'UCC Credit Union Building, next to the CEDECOM building, Pedu Junction, Cape Coast', post: 'P.O. Box CC 1373, Cape Coast', digital: 'CC-097-0402', phones: ['+233 245 839 521', '+233 504 422 905'] },
  { name: 'Eastern Region', where: 'Hospital Road, opposite the Assemblies of God Church, Koforidua', post: 'P.O. Box KF 2431, Koforidua', digital: 'EN-011-2579', phones: ['+233 277 705 752'] },
  { name: 'Northern Region', where: 'Regional Administration Building, Tamale', post: 'P.O. Box TL 1763, Tamale', digital: 'NT-0066-3381' },
  { name: 'North East Region', where: 'Regional Coordinating Council Building, Nalerigu', post: 'P.O. Box 29, Nalerigu', digital: 'ME-8358-6858' },
  { name: 'Upper East Region', where: 'Regional Administration Building, Bolgatanga', post: 'P.O. Box 612, Bolgatanga', digital: 'UB-0034-4017' },
  { name: 'Upper West Region', where: 'Controller Block, Ministries, Wa', post: 'P.O. Box 291, Wa', phones: ['+233 392 020 111', '+233 244 470 413'] },
  { name: 'Volta Region', where: 'Opposite Ghana Water Works, in the same building as Kuul FM, Ho', post: 'PMB, Ho', digital: 'VH-0016-3748', phones: ['+233 362 026 659', '+233 247 978 956'] },
  { name: 'Western Region', where: 'Next to Fidelity Bank, Ghana Post building, Takoradi Harbour', post: 'P.O. Box MC 2129, Takoradi', digital: 'WS-406-1927', phones: ['+233 312 027 558', '+233 544 338 829'] },
  { name: 'Western North Region', where: 'Western North Regional Coordinating Council Building, Sefwi Wiawso, Old Adiembra', post: 'Box WS 51, Sefwi Wiawso', digital: 'WG-007-8745' },
];

export const leaders = [{ name: 'Professor Kwabena Frimpong-Manso Opuni', role: 'Chief Executive Officer', photo: 'opuni' }];
export const board = [
  { name: 'Dr. Emmanuel Allegye-Cudjoe', role: 'Member', photo: 'allegye-cudjoe' }, { name: 'Dr. Francis Addai', role: 'Member', photo: 'addai' }, { name: 'Dr Michael Kudebong', role: 'Member', photo: 'kudebong' },
  { name: 'Hon. Ernestina Ofori Dangbey', role: 'Member', photo: 'ofori-dangbey' }, { name: 'Prof. Alex Asase', role: 'Member', photo: 'asase' }, { name: 'Mrs Anna Pearl Akiwumi Siriboe', role: 'Member', photo: 'siriboe' },
  { name: 'Prof. Charles Tortoe', role: 'Member', photo: 'tortoe' }, { name: 'Dr. Yakubu Tobor Yusuf', role: 'Member', photo: 'yusuf' }, { name: 'Ms. Joyce Okoree', role: 'Member', photo: 'okoree' },
];

/** The recalls table on fdaghana.gov.gh, as published. One row is left out: its date, 5 October 2013, is very likely a typing mistake. */
export interface Recall { issued: string; product: string; type: string; maker: string; firm: string; batches: string; made?: string; expires?: string }
export const recalls: Recall[] = [
  { issued: '12 August 2024', product: 'Procold Suspension', type: 'Drug', maker: 'Fredun Pharmaceuticals Limited, India', firm: 'Kojach Limited', batches: 'BE248, BE249, BE250, BE251, BE252, BE253', made: '01/05/2022', expires: '01/04/2025' },
  { issued: '8 July 2024', product: 'Disposet IV Infusion Set', type: 'Medical device', maker: 'Disposafe Health and Life Care Limited, India', firm: 'Rowena Healthcare Limited', batches: '23CD0024', made: '01/04/2023', expires: '01/03/2028' },
  { issued: '7 June 2024', product: 'Endure Pregnancy Test Strip', type: 'Medical device', maker: 'Disposafe Health and Life Care Limited, India', firm: 'Endswell Pharmacy Limited', batches: '230705', made: '30/08/2023', expires: '29/08/2026' },
  { issued: '31 May 2024', product: 'Ryverna 10mg/ml solution', type: 'Drug', maker: 'Novartis, Switzerland', firm: 'Ernest Chemist Ltd/Novartis', batches: 'SKHL2', made: '01/07/2022', expires: '30/06/2024' },
  { issued: '18 March 2024', product: 'Bel Aqua Mineral Water', type: 'Food/Beverage', maker: 'Blowchem Industries Limited', firm: 'Blowchem Industries Limited', batches: '102241446', made: '02/01/2024', expires: '31/01/2025' },
  { issued: '5 October 2023', product: 'Clean Best Zone', type: 'Household chemical', maker: 'Monichromos Ventures', firm: 'Monichromos Ventures', batches: '2307201', made: '01/07/2023', expires: '01/07/2026' },
  { issued: '28 September 2023', product: 'Beltcoin Oxytocin Injection BP', type: 'Drug', maker: 'Bharat Parenterals Limited, India', firm: 'Hills Pharmaceuticals', batches: 'GH-B3-48, GH-B3-49, GH-B3-50, GH-B3-51, GH-B3-52, GH-B3-53' },
  { issued: '27 September 2023', product: 'Venetocin Oxytocin Injection BP', type: 'Drug', maker: 'Bharat Parenterals Limited, India', firm: 'AlphaDuo Pharma Ltd', batches: '2014', made: '01/04/2022', expires: '01/03/2024' },
  { issued: '20 September 2023', product: 'Wipe Bleach', type: 'Household chemical', maker: 'Clean Smell Limited', firm: 'Clean Smell Limited', batches: 'WB001', made: '01/04/2023', expires: '01/04/2026' },
];
/** Older alerts, as the FDA lists them. Only the date and the title. */
export const olderAlerts = [
  { when: '27 November 2021', title: 'Public alert: expired Charme sparkling juice' }, { when: '6 October 2021', title: 'Safety alert: use of injectable glutathione as a skin lightening agent' }, { when: '5 April 2021', title: 'Washed-ashore fishes: FDA public health alert' },
];

const M = 'food-and-drugs-authority-ghana-elected-chair-of-the-first-medical-device-assessment-technical-committee-mda-tc-of-the-african-medical-devices-forum-amdf-in-maputo'; // The FDA gave these three notices this address by mistake.
export interface Story { slug: string; title: string; when: string; sort: string; kind: 'alert' | 'notice'; text: string; from: string; body: string[]; photo?: { name: 'diapers' | 'omama'; alt: string; caption: string } }
/** Every date is the one the FDA gives in its own text. One notice gives none. */
export const stories: Story[] = [
  { slug: 'diapers', title: 'The FDA destroys 151 bales of unregistered baby diapers', when: '24 to 26 February 2026', sort: '2026-02-26', kind: 'alert', text: 'They were stopped at Tema Port. The FDA says baled diapers can be unsafe for babies.', from: 'safe-disposal-of-unregistered-baled-diapers/',
    photo: { name: 'diapers', alt: 'Workers lift white bales of diapers out of a shipping container.', caption: 'Bales of diapers, as shown on the FDA page.' },
    body: ['The FDA watched over the safe disposal of 151 bales of unregistered baby diapers at Vigour DW Enterprise in Ashaiman. It happened from 24 to 26 February 2026.', 'The diapers had been stopped at Tema Port during routine checks. They were kept in a state warehouse until they were destroyed.', 'The FDA says baled diapers may get damp, dusty or infested with pests in storage. It says this lets bacteria and fungi grow. It also says unregistered diapers may cause skin irritation, infections and other health risks for babies.', 'Several bodies took part, including the Environmental Protection Agency, Port Health, the Bureau of National Investigations, the Customs Division of the Ghana Revenue Authority, National Security and Ghana Ports and Harbours Authority security.', 'The FDA asks importers and distributors to follow the rules, so that only approved products reach shops.'] },
  { slug: 'cement', title: 'Cement is not allowed for preserving beans', when: '16 February 2026', sort: '2026-02-16', kind: 'notice', text: 'The FDA answers a video that shows a white powder used on beans.', from: `${M}-2-2-2/`,
    body: ['The FDA noticed a video on social media. It shows someone preserving beans with a white powder believed to be cement.', 'The FDA says this is not part of Ghanaian farming or food preservation. The Ministry of Food and Agriculture’s Plant Protection and Regulation Services Directorate does not recommend it.', 'The FDA says the video shows unsafe handling: chemicals applied with bare hands, and a person standing on the beans with no protective clothing.', 'It asks farm produce sellers to avoid unsafe ways of preserving food. It asks consumers to report any food handling or preserving that looks wrong, so that it can investigate.'] },
  { slug: 'ors-spray', title: 'Fake ORS Olive Oil Sheen Spray seized at Madina Market', when: '11 February 2026', sort: '2026-02-11', kind: 'alert', text: 'The FDA seized 643 pieces from 14 shops. The shops could not show where they bought them.', from: 'raid-on-counterfeit-ors-olive-oil-sheen-spray/',
    body: ['On 11 February 2026, FDA officers raided the cosmetics lane at Madina Market. The FDA acted after the makers of ORS Olive Oil Sheen Spray complained through the FDA portal.', 'Officers visited 14 shops. The FDA says every shop had the fake spray on display. None of them could show proof of purchase.', 'The FDA seized 643 pieces in different sizes. It says it removed them because of doubts about what they are, how they are labelled, and possible risks to buyers.', 'The shop owners were told to report to the FDA office in Tema, to help find where the products came from.', 'The FDA’s photos show the real pack, which has a hologram.'] },
  { slug: 'nestle', title: 'Nestlé baby food recalled in Europe: the FDA says Ghana is not affected', when: '8 January 2026', sort: '2026-01-08', kind: 'alert', text: 'The FDA says the recalled batches were not sold in Ghana.', from: `${M}-2/`,
    body: ['Some Nestlé baby foods were recalled in France, Germany, Austria, Denmark, Italy and Sweden. The cause was a possible toxin called cereulide.', 'The FDA says that Nestlé Ghana told it that the SMA infant formula sold in Ghana is made in Singapore, and the NAN infant formula in Mexico. None of the recalled batches were sent to Ghana.', 'The FDA says cereulide can cause nausea, vomiting and stomach cramps, and that boiling water does not destroy it. It says infant formula bought from proper shops in Ghana is safe to use.', 'The FDA asked Nestlé for the recalled batch numbers, sent inspectors to shops and pharmacies, and tightened checks at ports.', 'It asks people to rely on official FDA messages, and not to spread reports that are not confirmed.'] },
  { slug: 'akeshaa', title: 'Soda ash in food is not bleach, says the FDA', when: '28 January 2026', sort: '2026-01-28', kind: 'notice', text: 'The FDA answers videos about “akeshaa parazone” in waakye, okro and ayoyo soup.', from: `${M}-2-2/`,
    body: ['Videos on social media said that a cleaning substance called “akeshaa parazone” is used in waakye, okro soup and ayoyo soup.', 'The FDA says its tests show that the white powder used in these foods is sodium carbonate, also called soda ash light. It says this is an approved food additive around the world, and that it is not a cleaning powder or bleach.', 'The FDA says bleach has a strong, sharp smell and is toxic. It says bleach can cause severe harm if swallowed, and can be fatal. It says bleach must never be used in food.', 'The FDA asks people to report foods or products with an unusual chemical smell, or any reaction to a product, through the “Make a Complaint” section of its website.'] },
  { slug: 'omama', title: 'The FDA withdraws Omama Herbal Mixture from sale', when: '31 October 2025', sort: '2025-10-31', kind: 'alert', text: 'The FDA says tests found medicines in a product sold as herbal. It has started a recall.', from: 'fda-bans-omama-herbal-mixture-over-safety-concerns/',
    photo: { name: 'omama', alt: 'Boxes, bottles and packs of medicines piled on a floor.', caption: 'Medicines the FDA says it found at the production site.' },
    body: ['On 31 October 2025, the FDA cancelled the registration of Omama Herbal Mixture. The product was registered as a herbal medicine for malaria and loss of appetite.', 'The FDA acted after a joint operation with the Ghana Police Service, and laboratory tests. It says the mixture contained Diazepam, Metronidazole, Paracetamol and Niacinamide, which are not herbal. It calls the product falsified.', 'The FDA says it found the product being made at a site at Meduma in the Ashanti Region, from dissolved tablets and capsules, and with many unlabelled bottles.', 'The FDA has started a recall across the country. It warns the public, pharmacies and over-the-counter medicine sellers not to sell or use any product from Omama Herbal Group Limited. It says these products are unauthorised and may threaten life.', 'If you have the mixture, the FDA says to stop using it and hand what is left to the nearest FDA office. To give information about who sells it, use the FDA hotlines or a regional office.'] },
  { slug: 'sustanon', title: 'Fake Sustanon 250 injection found at a pharmacy in Accra', when: 'Batch E0ZB1B', sort: '0000', kind: 'alert', text: 'There are four ways to tell the fake pack apart.', from: 'fda-detects-falsified-sustanon-injection-on-ghanaian-market/',
    body: ['The FDA confirmed that it found falsified Sustanon 250 mg/ml injection (testosterone ester) at a retail pharmacy in Accra.', 'The fake pack has batch number E0ZB1B. The FDA says it was made to copy a real batch made and sold in Turkey.', 'The FDA says you can tell the fake apart from the real one like this:', '• The ampoule has no colour ring.', '• The batch number and expiry date have spelling mistakes.', '• The folding box is not the right design.', '• The sticky label is different.', 'The FDA says a falsified product may have too little of the medicine, or none. It may also contain unknown chemicals, and an injection that is not clean can cause infection. It says some facilities have been sanctioned.', 'The FDA advises people to buy medicines only from authorised health outlets, to look closely at the packaging, and to report a product they think is fake to the nearest health facility or FDA office.'] },
  { slug: 'galvus', title: 'Unregistered Turkish Galvus Met tablets found in pharmacies', when: '31 January 2024', sort: '2024-01-31', kind: 'alert', text: 'Nine batches with Turkish writing on the pack are not registered in Ghana.', from: 'alert-unregistered-turkish-brand-of-galvus-met-50mg-1000mg-tablets-on-the-ghanaian-market/',
    body: ['The FDA found unregistered Turkish Galvus Met tablets (Vildagliptin/Metformin Hydrochloride 50mg/1000mg) in some pharmacies. The maker is given as Novartis Pharmaceuticals, and the writing on the pack is Turkish.', 'The batches are KJM25, KLX74, KLY93, KLN34, KLP92, KLP93, KLR95, KLP38 and KLW59.', 'The FDA says these batches are not registered, so their quality, safety and effect cannot be confirmed. It says they have been linked to suspected failure of the treatment, and to serious or life-threatening risks.', 'The FDA has taken the product out of the pharmacies where it found it. It tells importers and shops to stop supplying all the listed batches, and to return stock to the nearest FDA office.'] },
  { slug: 'para-clear', title: 'Para Clear Suspension 125: the FDA warns about a paracetamol syrup', when: '26 June 2023', sort: '2023-06-26', kind: 'alert', text: 'The FDA says it is not registered in Ghana. It gives the batch number.', from: 'safety-alert-substandard-paracetamol-suspension-received-from-republic-of-liberia/',
    body: ['The FDA warned doctors, nurses, pharmacists and the public about Para Clear Suspension 125 (Paracetamol Oral Suspension BP 125mg/5ml).', 'The FDA says Nigeria’s drug agency, NAFDAC, tested a sample sent from Liberia and found ethylene glycol, a toxic substance that should not be in medicines. The FDA says it can be fatal.', 'The product details given by the FDA are: maker SyneCare, Mumbai, India. Batch number L220008. Manufacturing date 01/2022. Expiry date 12/2024.', 'The FDA says the product is not registered in Ghana and is not expected on the market, but may have been sold illegally. It says all medical products must come from authorised or licensed suppliers, and that you should check how the pack looks.', 'If you have this product, the FDA says to stop selling or using it and hand it to the nearest FDA office.'] },
  { slug: 'sausages', title: 'Two batches of recalled sausages: AIA Wudy and Pavo', when: '12 October 2022', sort: '2022-10-12', kind: 'alert', text: 'Italy recalled them because of Listeria. The FDA found Pavo Frankfurt sausages in Ho.', from: 'contaminated-sausages-aia-wudy-and-pavo-brand/',
    body: ['Italian authorities recalled sausages of the AIA Wudy and Pavo brands, made from poultry meat, because of Listeria bacteria.', 'The two batches are 1785417 and 01810919. Their expiry date is 30 November 2022.', 'After checking markets, the FDA found Pavo Frankfurt sausages that expire in November 2022 in Ho, in the Volta Region. It has held them for safe disposal. It says no AIA Wudy sausages had been found.', 'The FDA says anyone who has these products should take them to its Head Office or a regional office.'] },
];
export const storyBySlug = (slug: string) => stories.find((s) => s.slug === slug)!;

export interface Entry { label: string; path: string; text: string; more?: string }
export const check: Entry[] = [
  { label: 'Check a product', path: 'check/', text: 'Look up a food, medicine, cosmetic or medical device on the FDA register.', more: 'register registered product search verify genuine safe' },
  { label: 'Check a licensed business', path: 'check/business/', text: 'Find a business the FDA has licensed, and look for a food hygiene permit.', more: 'licence license facility restaurant permit hygiene' },
  { label: 'Fake and unsafe products', path: 'check/fake/', text: 'What to do when a product may be fake.', more: 'counterfeit falsified substandard unwholesome' },
];
export const alerts: Entry[] = [
  { label: 'Alerts and recalls', path: 'alerts/', text: 'Products the FDA has warned about or recalled, with batch numbers.', more: 'recall batch warning withdrawn' }, { label: 'News', path: 'news/', text: 'Notices and press releases from the FDA.', more: 'press release notice' },
];
export const report: Entry[] = [
  { label: 'Report a side effect or an unsafe product', path: 'report/', text: 'Tell the FDA when a product made someone unwell, or looks fake.', more: 'adverse reaction medicine complaint fake counterfeit hotline safety watch' },
  { label: 'Report food poisoning', path: 'report/food-illness/', text: 'Tell the FDA when food made you or others ill.', more: 'foodborne illness vomiting diarrhoea' },
];
export const register: Entry[] = [
  { label: 'Register a product', path: 'register/', text: 'The steps, the time it takes and the forms.', more: 'marketing authorisation renew label name search' },
  { label: 'Register a food product', path: 'register/food/', text: 'Documents, fees and times for food.', more: 'import imported local manufactured premium certificate of analysis' },
  { label: 'License a business', path: 'license/', text: 'Permits and licences for food sellers, factories and stores.', more: 'licence facility hygiene permit manufacturing storage' },
  { label: 'Food hygiene permit', path: 'license/food-service/', text: 'For restaurants, canteens, hotels, caterers and street food.', more: 'restaurant chop bar canteen street vendor inspection' },
  { label: 'License a factory or store', path: 'license/factory/', text: 'Manufacturing and storage licences, and the Progressive Licensing Scheme.', more: 'gmp inspection warehouse cold store pink yellow green' },
  { label: 'Import and export permits', path: 'license/import/', text: 'Permits for goods that cross the border.', more: 'icums clearing agent customs port' },
  { label: 'Fees', path: 'fees/', text: 'What the FDA charges, from the 2023 fee regulations.', more: 'cost price l.i. 2481 payment' },
  { label: 'How long it takes', path: 'times/', text: 'The time the FDA promises for each service.', more: 'timeline charter processing waiting' },
];
export const about: Entry[] = [
  { label: 'What the FDA does', path: 'about/', text: 'Its job, its law and how it is organised.', more: 'mandate act 851 public health ministry of health' },
  { label: 'How the FDA checks products', path: 'about/how/', text: 'Laboratories, markets, ports, recalls and court cases.', more: 'laboratory enforcement raid surveillance inspection' },
  { label: 'Leadership', path: 'about/leadership/', text: 'The Chief Executive Officer and the Governing Board.', more: [...leaders, ...board].map((p) => `${p.name} ${p.role}`).join(' ') },
  { label: 'Programmes', path: 'about/programmes/', text: 'Take back unwanted medicines, the Progressive Licensing Scheme and more.', more: 'tbum pls daabi drugs youth blood donation buy ghana' },
];
export const site: Entry[] = [
  { label: 'Privacy', path: 'privacy/', text: 'What this website keeps about you.' }, { label: 'Cookies', path: 'cookies/', text: 'The small files this website uses.' },
  { label: 'Accessibility', path: 'accessibility/', text: 'How to use this website your way.' }, { label: 'Site map', path: 'site-map/', text: 'Every page on this website.' },
];
const other: Entry[] = [
  { label: 'Find an office', path: 'offices/', text: 'Head Office, seaports, the airport and the regions.', more: offices.map((o) => `${o.name} ${o.where}`).join(' ') },
  { label: 'Forms and documents', path: 'forms/', text: 'Application forms, report forms and guidelines.', more: 'download pdf guideline' }, { label: 'Contact', path: 'contact/', text: 'Call the hotline or the main number, or write.' },
];
export const sections = { check: { title: 'Check a product', path: 'check/', links: check }, alerts: { title: 'Alerts', path: 'alerts/', links: alerts }, report: { title: 'Report a problem', path: 'report/', links: report }, register: { title: 'Register and license', path: 'register/', links: register }, about: { title: 'About the FDA', path: 'about/', links: about } };
export type Section = keyof typeof sections;
/** The menu beside a page. */
export const beside = (section: Section, here: string) => [{ title: sections[section].title, items: sections[section].links.map((l) => ({ label: l.label, href: at(l.path), current: here === at(l.path) })) }];
export const index = [
  ...Object.values(sections).flatMap((s) => s.links.map((l) => ({ ...l, kind: s.title }))), ...other.map((l) => ({ ...l, kind: 'Help' })),
  ...stories.map((s) => ({ label: s.title, path: `news/${s.slug}/`, text: s.text, kind: 'News' })), ...site.map((l) => ({ ...l, kind: 'This website' })),
];

const inside = (links: Entry[]) => links.map(({ label, path }) => ({ label, path }));
export const agency: Agency = {
  key: 'fda', name: 'Food and Drugs Authority', short: 'FDA', source: 'fdaghana.gov.gh', mark, markOnDark, tone: 'white', search: true, cookie: 'gs-fda-cookies', problem: 'contact/',
  menu: [
    { label: 'Check a product', path: 'check/', links: inside(check) }, { label: 'Alerts', path: 'alerts/', links: inside(alerts) }, { label: 'Report a problem', path: 'report/', links: inside(report) },
    { label: 'Register and license', path: 'register/', links: inside(register) }, { label: 'About', path: 'about/', links: inside(about) },
  ],
  quick: [{ label: 'Find an office', path: 'offices/' }, { label: 'Forms', path: 'forms/' }, { label: 'Contact', path: 'contact/' }],
  columns: [
    { title: 'Most used', links: [{ label: 'Check a product', path: 'check/' }, { label: 'Alerts and recalls', path: 'alerts/' }, { label: 'Report a side effect or unsafe product', path: 'report/' }, { label: 'Register a product', path: 'register/' }, { label: 'License a business', path: 'license/' }] },
    { title: 'FDA', links: [{ label: 'What the FDA does', path: 'about/' }, { label: 'Leadership', path: 'about/leadership/' }, { label: 'News', path: 'news/' }, { label: 'Fees', path: 'fees/' }, { label: 'Forms and documents', path: 'forms/' }] },
  ],
  contact: { address: contact.address, digitalAddress: contact.digitalAddress, phone: contact.phone, email: contact.email, hours: contact.hours },
  social, legal: inside(site),
};
