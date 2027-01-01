// The content of the Ghana Statistical Service example. Facts come from statsghana.gov.gh, read on 1 January 2027.
// Inflation: CPI bulletin and annexes, November 2026. Growth: rebased GDP bulletin, third quarter of 2026.
// The statistics are licensed under CC BY 4.0. Do not round again, and do not add figures from anywhere else.
import { into, type Agency, type Link } from './agency';
// Both the header and the footer are dark green, so this is the mark for dark backgrounds.
import mark from '../assets/statistics/mark-on-dark.png';
export interface Entry extends Link { text: string }
export const contact = { address: 'Finance Drive, Accra', post: 'P.O. Box GP 1098, Accra', phone: '+233 302 664 304', email: 'info@statsghana.gov.gh', prices: 'econsstats@statsghana.gov.gh' };

/** Month, all items, food, everything else. The change over 12 months, in percent. */
export const inflation: [string, number, number, number][] = [["Nov 2025", 6.3, 6.6, 6.1], ["Dec 2025", 5.4, 4.9, 5.8], ["Jan 2026", 3.9, 3.9, 3.9], ["Feb 2026", 3.3, 2.4, 4.0], ["Mar 2026", 3.2, 2.3, 3.9], ["Apr 2026", 3.4, 2.2, 4.2], ["May 2026", 3.7, 3.3, 4.1], ["Jun 2026", 5.3, 3.9, 6.3], ["Jul 2026", 4.6, 3.1, 6.1], ["Aug 2026", 5.0, 3.0, 6.8], ["Sep 2026", 5.2, 4.0, 6.2], ["Oct 2026", 5.5, 2.8, 7.9], ["Nov 2026", 5.4, 2.6, 7.8]];
/** What people buy, the change over 12 months, and its share of household spending. */
export const spending: [string, number, number][] = [["Food and soft drinks", 2.6, 42.7], ["Alcohol and tobacco", 4.4, 3.9], ["Clothing and shoes", 2.6, 8.0], ["Housing, water, electricity and gas", 9.7, 10.2], ["Furniture and household goods", 2.6, 3.2], ["Health", 3.9, 0.7], ["Transport", 14.4, 10.5], ["Phones and internet", 1.7, 3.6], ["Recreation, sport and culture", 7.6, 3.5], ["Education", 8.9, 6.6], ["Restaurants and hotels", 12.9, 4.3], ["Insurance and banking", 6.9, 0.4], ["Personal care", 2.3, 2.5]];
export const regions: [string, number][] = [["Ashanti", 10.0], ["Eastern", 6.7], ["North East", 6.2], ["Upper East", 5.3], ["Greater Accra", 5.1], ["Central", 4.9], ["Volta", 4.7], ["Savannah", 4.7], ["Western North", 4.5], ["Oti", 4.5], ["Ahafo", 4.2], ["Bono", 3.8], ["Upper West", 2.1], ["Northern", 0.6], ["Bono East", 0.2], ["Western", -1.4]];
/** Quarter, whole economy, farming, industry, services, economy without oil and gas. The change over 12 months, in percent. */
export const growth: [string, number, number, number, number, number][] = [["2024 Q3", 7.5, 2.2, 10.7, 7.1, 8.3], ["2024 Q4", 4.0, 3.2, 0.3, 6.9, 4.8], ["2025 Q1", 6.2, 6.6, 4.1, 7.4, 8.0], ["2025 Q2", 6.6, 7.1, 2.4, 9.5, 8.5], ["2025 Q3", 5.3, 8.6, 0.8, 7.1, 6.8], ["2025 Q4", 5.8, 5.3, 1.9, 8.6, 7.1], ["2026 Q1", 6.4, 4.0, 6.9, 7.1, 6.3], ["2026 Q2", 6.0, 3.9, 4.3, 8.0, 5.4], ["2026 Q3", 6.9, 3.8, 5.7, 9.0, 6.3]];

export interface Figure { id: string; value: string; label: string; when: string; means: string; was?: string; path?: string }
export const figures: Figure[] = [
  { id: 'inflation', value: '5.4%', label: 'Inflation', when: 'November 2026', was: '5.5% in October', means: 'How much prices have risen in 12 months. It follows 307 things that people buy, in 57 markets.', path: 'releases/inflation-november-2026/' },
  { id: 'growth', value: '6.9%', label: 'Economic growth', when: 'July to September 2026', was: '6.0% in the quarter before', means: 'How much more the country produced than in the same months of the year before. This is called gross domestic product, or GDP.', path: 'releases/growth-third-quarter-2026/' },
  { id: 'population', value: '34,378,768', label: 'People in Ghana', when: '2026', means: 'A projection, worked out from the last census.' },
  { id: 'unemployment', value: '13.0%', label: 'Unemployment', when: 'July to September 2025', was: '12.6% in the quarter before', means: 'The share of people in the labour force who do not have work.' },
  { id: 'poverty', value: '21.9%', label: 'People in poverty', when: 'July to September 2025', was: '23.9% in January to March 2025', means: 'People who lack several basic things at once, such as health care, schooling or a decent home. This is called multidimensional poverty.' },
  { id: 'food', value: '38.1%', label: 'People short of food', when: 'July to September 2025', was: '35.3% in January to March 2024', means: 'People who cannot always get enough safe and healthy food. This is called food insecurity.' },
  { id: 'producer-prices', value: '4.9%', label: 'Producer price inflation', when: 'November 2026', was: '5.2% in October', means: 'How much the prices that producers get have risen in 12 months.' },
  { id: 'building-costs', value: '5.5%', label: 'Building costs', when: 'November 2026', was: '5.5% in October', means: 'How much the cost of building has risen in 12 months.' },
  { id: 'monthly-growth', value: '6.8%', label: 'Monthly economic growth', when: 'August 2026', was: '7.4% in July', means: 'A faster, rougher sign of how the economy is doing between the quarterly figures.' },
  { id: 'industry', value: '3.0%', label: 'Industrial production', when: 'April to June 2026', was: '3.2% in the quarter before', means: 'How much more factories, mines and power plants produced than a year before.' },
];
export const releases = [
  { slug: 'growth-third-quarter-2026', title: 'The economy grew by 6.9%', date: '2026-12-09', text: 'Services grew fastest, at 9.0%. The figures cover July to September 2026.', kind: 'Economic growth' },
  { slug: 'inflation-november-2026', title: 'Prices rose by 5.4% in the year to November', date: '2026-12-02', text: 'Food prices rose by 2.6%. Everything else rose by 7.8%.', kind: 'Inflation' },
];
export const news = [
  { id: 'towns', title: 'How towns and cities are growing', date: '2026-10-28', text: ['A new edition of Ghana in Numbers looks at how towns and cities have grown over the past 20 years.'] },
  { id: 'trade', title: 'Two decades of trade', date: '2026-08-11', text: ['A new review covers what Ghana bought from and sold to other countries from 2004 to 2025.'] },
  { id: 'youth', title: 'More than a third of people are young', date: '2026-07-28', text: ['People aged 15 to 35 now make up 36.9% of the population.', 'Youth unemployment is 21.9%. That is nearly twice the national rate.'] },
  { id: 'measures', title: 'What a bowl or a bag really weighs', date: '2026-07-08', text: ['The Service has published the results of its 2026 survey of non-standard units. These are the everyday measures that people use to buy and sell.'] },
  { id: 'mobile-business', title: 'Counting mobile businesses', date: '2026-03-19', text: ['The business survey now includes people who sell on the move and in open spaces. It found 82,920 mobile operators.', 'Women run 64,237 of these businesses, or 77.5%. More than 60% of operators are aged 15 to 35.'] },
];
/** From the release calendar. */
export const regular = [['Inflation (consumer prices)', 'Every month'], ['Producer prices', 'Every month'], ['Building costs', 'Every month'], ['Monthly economic growth', 'Every month'], ['Economic growth (GDP)', 'Every 3 months'], ['Industrial production', 'Every 3 months'], ['Jobs and unemployment', 'Every 3 months'], ['Poverty', 'Every 3 months'], ['Food insecurity', 'Every 3 months'], ['Trade', 'Every 3 months'], ['House prices', 'Every 3 months']];
export const coming = [{ title: 'Economic growth, October to December 2026', date: '2027-03-10' }, { title: 'Economic growth, January to March 2027', date: '2027-06-09' }, { title: 'Economic growth, April to June 2027', date: '2027-09-08' }];

export const about: Entry[] = [
  { label: 'What we do', path: 'about/', text: 'Our job under the law, and what we value.' }, { label: 'People', path: 'about/people/', text: 'The Government Statistician, directors and Board.' }, { label: 'History', path: 'about/history/', text: 'From the first census in 1891 to today.' },
];
export const data: Entry[] = [
  { label: 'Latest figures', path: 'figures/', text: 'Ten main figures about Ghana, and what each one means.' }, { label: 'Releases', path: 'releases/', text: 'New statistics, explained with charts and tables.' }, { label: 'Release calendar', path: 'calendar/', text: 'When the next figures come out.' }, { label: 'Use our data', path: 'use-our-data/', text: 'Download, reuse and quote our statistics.' },
];
export const surveys: Entry[] = [
  { label: 'Surveys and censuses', path: 'surveys/', text: 'What we are asking about now, and the next census.' }, { label: 'If we visit or call you', path: 'taking-part/', text: 'What we ask, and how we protect your answers.' },
];
export const legal: Entry[] = [
  { label: 'Privacy', path: 'privacy/', text: 'What this website collects, and why.' }, { label: 'Cookies', path: 'cookies/', text: 'The cookies we use, and how to change your choice.' }, { label: 'Accessibility', path: 'accessibility/', text: 'How easy this website is to use, and how to report a problem.' }, { label: 'Site map', path: 'site-map/', text: 'Every page on this website.' },
];
export const index: (Entry & { kind: string; more?: string })[] = [
  ...releases.map((r) => ({ label: r.title, path: `releases/${r.slug}/`, text: r.text, kind: 'Release', more: `${r.kind} cpi gdp cost of living region food transport` })),
  ...figures.map((f) => ({ label: f.label, path: f.path ?? `figures/#${f.id}`, text: `${f.value}, ${f.when}`, kind: 'Figure', more: f.means })),
  ...data.map((d) => ({ ...d, kind: 'Statistics', more: 'download licence csv api' })), ...surveys.map((d) => ({ ...d, kind: 'Surveys', more: 'census interviewer field officer confidential' })),
  ...news.map((n) => ({ label: n.title, path: `news/#${n.id}`, text: n.text[0], kind: 'News' })), ...about.map((a) => ({ ...a, kind: 'About' })),
  { label: 'Contact', path: 'contact/', text: 'Call, email or visit us.', kind: 'About' }, ...legal.map((l) => ({ ...l, kind: 'About this website' })),
];
export const agency: Agency = {
  key: 'statistics-service', name: 'Ghana Statistical Service', short: 'Ghana Statistical Service', source: 'statsghana.gov.gh', mark, tone: 'green', search: true, cookie: 'gs-statistics-cookies', problem: 'contact/',
  menu: [{ label: 'Latest figures', path: 'figures/' }, { label: 'Releases', path: 'releases/' }, { label: 'Calendar', path: 'calendar/' }, { label: 'Surveys', path: 'surveys/', links: surveys.slice(1) }, { label: 'Use our data', path: 'use-our-data/' }, { label: 'News', path: 'news/' }, { label: 'About', path: 'about/', links: about.slice(1) }],
  quick: [{ label: 'If we visit or call you', path: 'taking-part/' }, { label: 'Contact', path: 'contact/' }],
  columns: [{ title: 'Statistics', links: data }, { title: 'Surveys', links: surveys }, { title: 'About', links: [...about, { label: 'News', path: 'news/' }, { label: 'Contact', path: 'contact/' }] }],
  contact: { address: `${contact.address}. ${contact.post}`, phone: contact.phone, email: contact.email },
  social: [{ label: 'Facebook', href: 'https://web.facebook.com/statsghana' }, { label: 'X', href: 'https://x.com/StatsGhana' }, { label: 'Instagram', href: 'https://www.instagram.com/stats_ghana/' }, { label: 'YouTube', href: 'https://www.youtube.com/@ghanastatisticalservice' }, { label: 'LinkedIn', href: 'https://www.linkedin.com/company/ghana-statistical-service' }],
  legal,
};
export const at = into(agency);
export const day = (date: string) => new Date(`${date}T12:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Africa/Accra' });
export const pct = (v: number) => `${v.toFixed(1).replace('-', '\u2212')}%`;
