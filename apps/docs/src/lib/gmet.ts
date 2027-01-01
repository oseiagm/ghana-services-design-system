// The content of the Ghana Meteorological Agency example, read on 1 January 2027 and put in plainer words.
// It comes from meteo.gov.gh and the bulletins, laws and manuals it publishes. Monthly averages come from worldweather.wmo.int, which GMet supplies.
// A forecast goes out of date. Always show when it was issued and when it ends, and link to the live one. Never invent a temperature or a warning.
import { alsoIn, into, type Agency, type Link } from './agency';
import type { Lang } from './words';
import climateList from './gmet-climate.json';
import mark from '../assets/gmet/mark.png';

export interface Entry extends Link { text: string }

const site = 'https://www.meteo.gov.gh';
export const live = { forecast: `${site}/product/24-hour-impact-based-forecast/`, towns: `${site}/weather/`, alerts: `${site}/alerts/`, sea: `${site}/product/coastal-and-maritime-forecast/`, lake: `${site}/product/12-hour-inland-water-forecast/`, farm: `${site}/product/dekadal-agromet-bulletin/`, request: `${site}/data-request/`, atlas: `${site}/climate-atlas/climate-change/`, email: `${site}/sign-up/`, whatsapp: 'https://whatsapp.com/channel/0029VaeMdfd17EmsxVJPyD1f' };
const doc = (path: string) => `${site}/documents/${path}`;
export const contact = { address: '37 Trinity Road, East Legon (Mempeasem), Accra', digitalAddress: 'GA-485-3581', post: 'P.O. Box LG 87, Legon, Accra', phone: '+233 30 396 5563', email: 'info@meteo.gov.gh', data: 'client@meteo.gov.gh', press: 'pr@meteo.gov.gh', marine: 'kiamo@meteo.gov.gh', forecasts: '030 701 0019' };
export const tel = (number: string) => `tel:${number.replaceAll(' ', '')}`;
export const day = (date: string) => new Date(date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

export type ZoneId = 'north' | 'transition' | 'forest' | 'coast';
/** From the night forecast of 31 December 2026. Zones run from north to south, as on the map. */
export const forecast = {
  title: 'Weather for Friday 1 January 2027', issued: '11 pm on 31 December 2026', from: 'midnight', to: '6 pm on 1 January 2027', until: '2027-01-01T18:00:00Z', file: doc('16480/IBF_NIGHT_FORECAST__31122026.pdf'),
  summary: 'Mist over parts of the south until early morning. Then hazy sunshine over much of the country.',
  zones: [
    { id: 'north', text: 'Dry and hazy all day.', low: 19, high: 38 },
    { id: 'transition', text: 'Hazy sunshine.', low: 15, high: 37 },
    { id: 'forest', text: 'Early mist, then hazy sun. Showers in a few places.', low: 22, high: 35 },
    { id: 'coast', text: 'Early mist, then hazy sun. Showers in a few places.', low: 24, high: 33 },
  ] satisfies { id: ZoneId; text: string; low: number; high: number }[],
  parts: [
    { title: 'Night', hours: 'Midnight to 6 am', text: 'Mist over parts of the south, mostly on the coast, in the forest and on high ground. Dry and hazy in the north.' },
    { title: 'Morning', hours: '6 am to noon', text: 'The mist can last into the early morning. Then it is hazy and sunny over much of the country.' },
    { title: 'Afternoon', hours: 'Noon to 6 pm', text: 'Hazy sunshine. Light showers are possible in a few places on the coast and in the middle of the country. The north stays dry.' },
  ],
  risks: [
    { place: 'The north', level: 'Be aware', text: 'Dust, all day.' },
    { place: 'Much of the forest and the south-west', level: 'Be aware', text: 'Mist in the morning.' },
    { place: 'Everywhere else', level: 'Low risk', text: 'No special action.' },
  ],
};
export const sea = { issued: '10 pm on 31 December 2026', until: '2027-01-02T00:00:00Z' };
export const lake = { issued: '11 pm on 31 December 2026', until: '2027-01-01T18:00:00Z' };

/** What the colours in a forecast mean. The colour is always named in words too. */
export const levels = [
  { colour: 'Red', name: 'Take action', text: 'The highest risk. Act to stay safe.', tone: 'red' },
  { colour: 'Orange', name: 'Be prepared', text: 'A serious risk. Get ready.', tone: 'orange' },
  { colour: 'Yellow', name: 'Be aware', text: 'Some risk. Keep checking the forecast.', tone: 'yellow' },
  { colour: 'Green', name: 'Low risk', text: 'Little risk from the weather.', tone: 'green' },
];

interface Part { id: string; title: string; text?: string[]; list?: string[]; after?: string[] }
export interface Hazard { slug: string; label: string; title: string; lede: string; text: string; more: string; parts: Part[]; links?: (Link & { href?: string })[] }
export const hazards: Hazard[] = [
  { slug: 'harmattan', label: 'Harmattan', title: 'Harmattan', text: 'Dust, dry air and cold nights, from late November to March.', lede: 'Dry, dusty wind blows from the north-east between late November and March.', more: 'dust haze dry skin nose mask visibility cold bush fire meningitis',
    parts: [
      { id: 'do', title: 'What to do', list: ['Drink more water than usual.', 'Wear a nose mask when there is a lot of dust.', 'Wear light clothes in the day and warm clothes at night, above all in the north.', 'Use your fog lights or headlights early in the morning and late at night.', 'Do not burn rubbish in the open. Be careful with anything that catches fire easily.'] },
      { id: 'health', title: 'Look after your health', text: ['In the north, keep out of the dust as much as you can. The risk of meningitis is higher there in the dry season.', 'Get medical care quickly if you have a fever with a bad headache or a stiff neck.'] },
      { id: 'season', title: 'This season', text: ['We expect the 2026 to 2027 harmattan to be drier and dustier than usual in many areas.', 'Bush fires are more likely. Water can run short, and crops and animals can suffer.'] },
    ], links: [{ label: 'Heat', path: 'prepare/heat/' }, { label: 'The El Niño of 2026 to 2027', path: 'seasons/el-nino/' }] },
  { slug: 'storms', label: 'Storms and heavy rain', title: 'Storms and heavy rain', text: 'Where to shelter, and how to drive.', lede: 'A storm can bring strong wind, lightning and heavy rain in a short time.', more: 'thunder lightning rainstorm wind shelter tree driving',
    parts: [
      { id: 'outside', title: 'If you are outside', list: ['Do not shelter under a tree or beside a weak building.', 'Look out for falling trees and loose objects.', 'If you live where it floods, stay alert and be ready to move.'] },
      { id: 'driving', title: 'If you are driving', list: ['Slow down.', 'Turn on your headlights.', 'Keep away from flooded roads and low bridges.'] },
      { id: 'water', title: 'If you are at sea or on the lake', text: ['Check the sea or lake forecast before you go out.'] },
    ], links: [{ label: 'Floods', path: 'prepare/floods/' }, { label: 'Sea and coast', path: 'sea/' }] },
  { slug: 'floods', label: 'Floods', title: 'Floods', text: 'Before the rain, during a flood, and after it.', lede: 'Floods can come quickly after heavy rain, above all where drains are blocked.', more: 'flooding drains gutter water rescue nadmo accra rain evacuation',
    parts: [
      { id: 'before', title: 'Before the rainy season', list: ['Clear the drains and gutters around your home.', 'Find out the safe way out of your area, and where you can shelter.', 'If you live near the Volta or on low ground, follow advice from NADMO and the Volta River Authority.'] },
      { id: 'during', title: 'During a flood', list: ['Move to higher ground.', 'Never drive through floodwater.', 'Do what NADMO tells you.'] },
      { id: 'after', title: 'After a flood', list: ['Drink only clean water.', 'Sleep under a treated mosquito net.', 'Get medical care if you have a fever or diarrhoea.'] },
      { id: 'june', title: 'The Accra flood of June 2026', text: ['On 28 and 29 June 2026, 169.2 mm of rain fell on Accra in 24 hours. Twelve people died. Accra had 593.2 mm in the whole month.'] },
    ], links: [{ label: 'Storms and heavy rain', path: 'prepare/storms/' }] },
  { slug: 'heat', label: 'Heat', title: 'Heat', text: 'How to stay safe in the hottest months.', lede: 'The heat is strongest from February to April, above all in the north.', more: 'hot temperature sun water old people children heatwave',
    parts: [
      { id: 'do', title: 'What to do', list: ['Drink enough water.', 'Avoid hard work outside in the hottest hours.', 'Check on older people, young children and anyone who is unwell.', 'Save water. It can run short at this time of year.'] },
      { id: 'season', title: 'What we expect in 2027', text: ['We expect the most heat stress between February and April 2027. The north will feel it most.'] },
      { id: 'record', title: 'How hot it can get', text: ['Navrongo reached 43.2°C in April 2025. That year was one of the warmest in 35 years.'] },
    ], links: [{ label: 'Harmattan', path: 'prepare/harmattan/' }, { label: 'Climate change', path: 'climate/change/' }] },
];
export const emergency = [{ name: 'Any emergency', number: '112' }, { name: 'NADMO, the disaster agency', number: '0302 964 884' }, { name: 'NADMO, second line', number: '0291 913 077' }];

/** Months are counted from 1. A season that passes the new year has an end before its start. */
export const year = [
  { name: 'Rain in the north', from: 5, to: 10, when: 'May to October', kind: 'rain' },
  { name: 'Main rains in the south', from: 3, to: 7, when: 'March to July', kind: 'rain' },
  { name: 'Short rains in the south', from: 9, to: 11, when: 'September to November', kind: 'rain' },
  { name: 'Harmattan', from: 11, to: 3, when: 'Late November to March', kind: 'dust' },
] as const;
export const seasonFiles = [
  { title: '2026 forecast for the northern season', href: doc('10898/2026_FORECAST_FOR_NORTHERN_GHANA_7HjMMCX.pdf'), size: '3.5 MB' },
  { title: '2026 forecast for the short rains in the south', href: doc('12972/Seasonal_Forecast_SON_2026.pdf'), size: '2.5 MB' },
];
export const files = { elNino: doc('15497/EL_NINO_Brief_Final_revised_2_9NMuTt7.pdf'), farm: doc('16363/AGROMET_BULLETIN_NOVEMBER_3RD_DEKAD_2026.pdf'), fees: doc('11846/APPROVED_FEES_AND_CHARGES_-_GMet.pdf'), act: doc('5156/ghana_meteorological_agency_act_2004_act_682.pdf'), rti: doc('11734/NEW_2025_RTI_Manual-GHANA_METEOROLOGICAL_AGENCY_Gmet_2_wbIYST8.pdf') };

export interface Town { name: string; zone: string; wmo: number; rain: number[]; days: number[]; low: number[]; high: number[] }
export const towns = climateList as Town[];
export const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const sum = (list: number[]) => list.reduce((a, b) => a + b, 0);
/** The facts that a town's own figures give, so that no page repeats them by hand. */
export const facts = (t: Town) => ({ rain: Math.round(sum(t.rain)), wettest: months[t.rain.indexOf(Math.max(...t.rain))], driest: months[t.rain.indexOf(Math.min(...t.rain))], hottest: months[t.high.indexOf(Math.max(...t.high))], high: Math.max(...t.high), coolest: months[t.low.indexOf(Math.min(...t.low))], low: Math.min(...t.low), days: sum(t.days) });
export const zones: { id: ZoneId; name: string; places: string; title: string; text: string; lede: string; lead: string; body: string[]; onset: [string, string][] }[] = [
  { id: 'north', name: 'North', places: 'Tamale, Wa, Bolgatanga', title: 'Climate of the north', text: 'One rainy season, then a long dry one.', lede: 'The north has one rainy season, from May to October, and a long dry season.', lead: 'Tamale', body: ['The dry season brings the harmattan. Days are hot, nights can be cool, and dust fills the air.', 'The hottest weather comes just before the rain, between February and April.'], onset: [['Rain usually starts', 'Between the second week of April and the second week of May'], ['Rain usually ends', 'Between the first week of October and the first week of November']] },
  { id: 'transition', name: 'Transition', places: 'Sunyani, Kintampo, Kete Krachi', title: 'Climate of the transition zone', text: 'Between the forest and the dry north.', lede: 'This zone lies between the forest and the north, and its weather has something of both.', lead: 'Sunyani', body: ['In the west, around Sunyani, the rain falls in two parts with a short break in August.', 'Further north, around Kintampo, most of the rain comes between April and October.'], onset: [['Rain usually starts', 'Between the fourth week of March and the second week of April'], ['Rain usually ends', 'In the first three weeks of November']] },
  { id: 'forest', name: 'Forest', places: 'Kumasi, Ho, Koforidua', title: 'Climate of the forest', text: 'Two rainy seasons and damp air.', lede: 'The forest has two rainy seasons, with a drier break around August.', lead: 'Kumasi', body: ['The main rains come between March and July. The short rains come between September and November.', 'June is the wettest month and January the driest in all the towns below.'], onset: [['Short rains usually start', 'Between the third week of August and the first week of September'], ['Short rains usually end', 'Between the first week of November and the first week of December']] },
  { id: 'coast', name: 'Coast', places: 'Accra, Cape Coast, Takoradi, Axim', title: 'Climate of the coast', text: 'Very wet in the west, much drier in the east.', lede: 'The west coast is the wettest part of Ghana. The east coast is the driest.', lead: 'Accra', body: ['Axim, in the west, gets more than twice as much rain as Accra.', 'June is the wettest month all along the coast. Days are a little cooler than inland.'], onset: [['Short rains usually start', 'West: fourth week of August to second week of September. East: first three weeks of September'], ['Short rains usually end', 'West: fourth week of October to fourth week of November. East: last two weeks of October']] },
];
export const zone = (id: ZoneId) => zones.find((z) => z.id === id)!;

export interface Person { name: string; role: string; photo?: string }
export const people: { id: string; title: string; text?: string; list: Person[] }[] = [
  { id: 'management', title: 'Management', list: [
    { name: 'Dr. Eric Asuman', role: 'Director-General', photo: 'eric-asuman' },
    { name: 'Dr. Ignatius Kweku Williams', role: 'Acting Deputy Director-General, Operations', photo: 'ignatius-kweku-williams' },
    { name: 'Vivian Abla Kally', role: 'Acting Deputy Director-General, Support Services', photo: 'vivian-abla-kally' },
    { name: 'Richard Etsey Dogbo', role: 'Director of Finance', photo: 'richard-etsey-dogbo' },
    { name: 'Francisca Martey', role: 'Deputy Director, Research and Applied Meteorology', photo: 'francisca-martey' },
    { name: 'Joseph Portuphy', role: 'Deputy Director, Synoptic Meteorology and Forecasting', photo: 'joseph-portuphy' } ] },
  { id: 'board', title: 'The board', text: 'The board governs the agency. The President appoints its members, in consultation with the Council of State.', list: [
    { name: 'Selasie Woanyah', role: 'Chairperson', photo: 'selasie-woanyah' }, { name: 'Anthony M. Sumah', role: 'Member', photo: 'anthony-sumah' }, { name: 'Dr. Bernadette A. Adjei', role: 'Member', photo: 'bernadette-adjei' }, { name: 'Dr. Hawa Adusei', role: 'Member', photo: 'hawa-adusei' },
    { name: 'Prof. Ablo Austin Dziwornu', role: 'Member', photo: 'ablo-austin-dziwornu' }, { name: 'Amina Aloko Nyaaba', role: 'Member', photo: 'amina-aloko-nyaaba' }, { name: 'Joseph N. Tetteh', role: 'Member', photo: 'joseph-tetteh' }, { name: 'Emmanuel O. Atuah', role: 'Member' } ] },
  { id: 'minister', title: 'The minister', text: 'The agency reports to this ministry.', list: [{ name: 'Samuel Nartey George', role: 'Minister for Communication, Digital Technology and Innovations', photo: 'samuel-nartey-george' }] },
];

export interface Story { slug: string; title: string; date: string; text: string; photo?: 'workshop' | 'new-building' | 'unesco' | 'achimota'; body: string[]; next?: Link }
export const news: Story[] = [
  { slug: 'climate-prediction-workshop', title: 'Forecasters from 15 African countries train in Accra', date: '2026-12-08', photo: 'workshop', text: 'They learned new ways to predict rain, heat and floods.',
    body: ['Weather experts from 15 African countries finished a training workshop in Accra on 8 December 2026. They worked on forecasts of rain, heatwaves and floods, for weeks and seasons ahead.', 'The Director-General, Dr. Eric Asuman, asked forecasters to do more than say what the weather will be. They should explain what it means for people’s lives and work.', 'Dr. Asuman also said that world averages do not always match local conditions. People need forecasts for the place where they live.', 'This was the 18th International Training Workshop on Climate Variability and Predictions.'] },
  { slug: 'new-operations-building', title: 'A new home for Ghana’s forecasters', date: '2026-11-26', photo: 'new-building', text: 'Forecasts for the public, the sea and aircraft now come from one building.',
    body: ['Our new operations building opened on 26 November 2026, at our head office in East Legon, Accra. The Minister for Communication, Digital Technology and Innovations, Samuel Nartey George, opened it.', 'The people who make forecasts for the public, for the sea and for aircraft now work together there. The building also has laboratories, a training room and a place to ask for data.', 'The disaster agency, NADMO, and the Ghana Hydrological Authority have offices inside. This makes it easier to work together on early warnings.', 'The building is named after the late Samuel Edwin Tandoh, a former Director of the Meteorological Services Department.'], next: { label: 'About the agency', path: 'about/' } },
  { slug: 'el-nino-advice', title: 'What the strong El Niño could mean for Ghana', date: '2026-10-29', text: 'Warm water in the Pacific Ocean could change our weather in 2027.',
    body: ['A very strong El Niño has formed in the Pacific Ocean. We expect it to stay very strong into January 2027, and to weaken in the first half of the year.', 'El Niño makes dry and hot weather more likely in Ghana. It does not decide our weather by itself. The rainy seasons of 2027 could go either way.', 'We will publish new seasonal forecasts early in 2027. Farmers should wait for them before they plan what to plant.'], next: { label: 'El Niño and what to do', path: 'seasons/el-nino/' } },
  { slug: 'nine-weather-stations', title: 'Nine new weather stations for early warnings', date: '2026-05-06', photo: 'unesco', text: 'UNESCO handed them over, with money from the Government of Japan.',
    body: ['UNESCO gave us nine automatic weather stations on 6 May 2026. The Government of Japan paid for them, as part of a project on floods and droughts in Ghana.', 'Automatic stations measure the weather all the time. Good measurements make warnings better and earlier.', 'Dr. Eric Asuman, the Director-General, thanked UNESCO and said that Ghana still needs more stations.'], next: { label: 'Weather stations', path: 'stations/' } },
  { slug: 'climate-atlas', title: 'See how the climate will change in your district', date: '2026-03-25', text: 'The Ghana Climate Atlas shows past weather and what may come.',
    body: ['We launched the Ghana Climate Atlas on 25 March 2026. It is a website with maps of heat, rain and sea level, for every district in Ghana’s 16 regions.', 'It shows the climate of the past, and how it could change by the end of the century. Planners, builders, farmers and teachers can all use it.', 'We made it with the Danish Meteorological Institute, with support from the Danish Ministry of Foreign Affairs.'], next: { label: 'Climate change in Ghana', path: 'climate/change/' } },
  { slug: 'achimota-school-station', title: 'Achimota School gets its own weather station', date: '2026-03-11', photo: 'achimota', text: 'Students can now measure the weather, and their figures help our forecasts.',
    body: ['An automatic weather station opened at Achimota School on 11 March 2026. It measures temperature, damp in the air, and the speed and direction of the wind.', 'The school also started a climate club. Students will use the station in their lessons.', 'It is part of our Adopt-A-Weather-Station programme, with Veriground Weather Networks. Schools and companies can help to put up a station and look after it.'], next: { label: 'Weather stations', path: 'stations/' } },
];

const plan: Entry[] = [
  { label: 'Forecast for Ghana', path: 'forecast/', text: 'Temperatures, mist, haze and rain, zone by zone.' }, { label: 'Sea and coast', path: 'sea/', text: 'Wind, waves and visibility for boats.' },
  { label: 'Volta Lake', path: 'sea/volta-lake/', text: 'Weather for boats and ferries on the lake.' }, { label: 'Aviation', path: 'aviation/', text: 'Weather services for pilots, airlines and airports.' },
];
const safe: Entry[] = [{ label: 'Warnings', path: 'warnings/', text: 'Check for a live warning, and learn what the colours mean.' }, { label: 'Get ready for bad weather', path: 'prepare/', text: 'What to do before, during and after.' }, ...hazards.map((h) => ({ label: h.label, path: `prepare/${h.slug}/`, text: h.text }))];
const seasonal: Entry[] = [
  { label: 'Rainy seasons', path: 'seasons/', text: 'When the rain usually starts and ends, and how long dry spells last.' }, { label: 'El Niño', path: 'seasons/el-nino/', text: 'What it is, and what it could mean in 2027.' }, { label: 'Weather for farming', path: 'farming/', text: 'When to plant, and our ten-day bulletin.' },
];
const climate: Entry[] = [{ label: 'Climate of Ghana', path: 'climate/', text: 'Four zones, and usual rain and heat in 16 towns.' }, ...zones.map((z) => ({ label: z.name, path: `climate/${z.id}/`, text: z.text })), { label: 'Climate change', path: 'climate/change/', text: 'How hot, how wet and how high the sea may be by 2100.' }];
const data: Entry[] = [{ label: 'Ask for weather data', path: 'data/', text: 'What you can get, how to ask, and how long it takes.' }, { label: 'Fees', path: 'data/fees/', text: 'Approved prices, in cedis.' }, { label: 'Weather stations', path: 'stations/', text: 'Where our measurements come from.' }];
export const about: Entry[] = [
  { label: 'About us', path: 'about/', text: 'What we do, and why.' }, { label: 'History', path: 'about/history/', text: 'From a garden in Aburi to satellites.' }, { label: 'Leadership', path: 'about/leadership/', text: 'The board and the management team.' },
  { label: 'The law', path: 'about/law/', text: 'The act that made the agency.' }, { label: 'Right to information', path: 'about/right-to-information/', text: 'How to ask for information we hold.' },
];
export const sections = { forecasts: { title: 'Forecasts', items: plan }, warnings: { title: 'Warnings', items: safe }, seasons: { title: 'Seasons', items: seasonal }, climate: { title: 'Climate', items: climate }, data: { title: 'Data', items: data }, about: { title: 'About', items: about } };
export const legal: Entry[] = [
  { label: 'Privacy', path: 'privacy/', text: 'What this website collects, and why.' }, { label: 'Cookies', path: 'cookies/', text: 'The cookies we use, and how to change your choice.' },
  { label: 'Accessibility', path: 'accessibility/', text: 'How easy this website is to use, and how to report a problem.' }, { label: 'Site map', path: 'site-map/', text: 'Every page on this website.' },
];
const words: Record<string, string> = {
  'forecast/': 'today tomorrow temperature rain weather haze mist accra kumasi tamale', 'sea/': 'marine fishing fishermen canoe waves wind tide boat flag beach', 'sea/volta-lake/': 'inland water ferry boat krachi yeji', 'aviation/': 'metar taf sigmet pilot flight airport kotoka briefing',
  'warnings/': 'alert red orange yellow danger', 'seasons/': 'onset cessation dry spell rainfall major minor planting', 'seasons/el-nino/': 'elnino drought pacific', 'farming/': 'farmer crop maize plant agriculture agromet bulletin',
  'climate/': 'average rainfall temperature town monthly', 'climate/change/': 'atlas global warming sea level emissions', 'data/': 'request historical rainfall records insurance report student research', 'data/fees/': 'cost price charge pay', 'stations/': 'automatic weather station school adopt', 'about/leadership/': 'board director general minister', 'about/right-to-information/': 'rti act 989 request',
};
export const index: (Entry & { kind: string; more?: string })[] = [
  ...Object.values(sections).flatMap((s) => s.items.map((i) => ({ ...i, kind: s.title, more: words[i.path] ?? hazards.find((h) => i.path === `prepare/${h.slug}/`)?.more ?? zones.find((z) => i.path === `climate/${z.id}/`)?.places }))),
  ...news.map((n) => ({ label: n.title, path: `news/${n.slug}/`, text: n.text, kind: 'News' })), { label: 'News', path: 'news/', text: 'What is new at the agency.', kind: 'News' },
  { label: 'Contact', path: 'contact/', text: 'Call, email or visit us.', kind: 'Contact', more: 'phone address whatsapp press' }, ...legal.map((l) => ({ ...l, kind: 'About this website' })),
];
const links = (list: Entry[]) => list.map(({ label, path }) => ({ label, path }));
/** The other languages of this website, and the pages they have. The words are in gmet-tw.ts, gmet-ee.ts and gmet-ha.ts. */
export const languages = ['tw', 'ee', 'ha'] as const;
export type Local = (typeof languages)[number];
export const also = (now: Lang) => alsoIn('gmet', now, [...languages], ['', 'warnings/', 'prepare/', 'prepare/harmattan/', 'prepare/storms/', 'prepare/floods/', 'prepare/heat/', 'seasons/', 'farming/', 'contact/', 'privacy/', 'cookies/', 'accessibility/', 'thanks/']);
export const agency: Agency = {
  also: also('en'),
  key: 'gmet', name: 'Ghana Meteorological Agency', short: 'Ghana Meteorological Agency', parent: 'Republic of Ghana', source: 'meteo.gov.gh', mark, tone: 'white', search: true, cookie: 'gs-gmet-cookies', problem: 'contact/',
  menu: [{ label: 'Forecasts', path: 'forecast/', links: links(plan) }, { label: 'Warnings', path: 'warnings/', links: links(safe) }, { label: 'Seasons', path: 'seasons/', links: links(seasonal) }, { label: 'Climate', path: 'climate/', links: links(climate) }, { label: 'Data', path: 'data/', links: links(data) }, { label: 'News', path: 'news/' }],
  quick: [{ label: 'About', path: 'about/' }, { label: 'Contact', path: 'contact/' }],
  columns: [{ title: 'Forecasts', links: [...links(plan), ...links(seasonal).filter((l) => l.label !== 'El Niño')] }, { title: 'Stay safe', links: [...links(safe).filter((l) => l.path !== 'prepare/'), { label: 'El Niño', path: 'seasons/el-nino/' }] }, { title: 'The agency', links: [...links(about).filter((l) => l.label !== 'History'), { label: 'Ask for weather data', path: 'data/' }, { label: 'Climate of Ghana', path: 'climate/' }] }],
  contact: { address: contact.address, digitalAddress: contact.digitalAddress, phone: contact.phone, email: contact.email },
  social: [{ label: 'X', href: 'https://twitter.com/GhanaMet' }, { label: 'Facebook', href: 'https://www.facebook.com/GMetForecastOffice' }, { label: 'Instagram', href: 'https://www.instagram.com/ghana_meteorological_agency' }, { label: 'YouTube', href: 'https://www.youtube.com/channel/UCRTD1Nh74BSEzz7ESE8wG3Q' }, { label: 'WhatsApp', href: live.whatsapp }],
  legal: links(legal),
};
export const at = into(agency);
/** The menu beside a page, for the section it belongs to. */
export const beside = (section: keyof typeof sections, here: string) => [{ title: sections[section].title, items: sections[section].items.map((i) => ({ label: i.label, href: at(i.path), current: here === at(i.path) })) }];
