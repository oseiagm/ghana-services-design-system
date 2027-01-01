// The Twi (Asante) words for the Ghana Meteorological Agency. Temperatures, dates, phone numbers and emails come from gmet.ts.
// A first draft. A fluent speaker has to check every line before it is published.
// Write [the words](path) for a link. {nadmo}, {phone} and {email} turn into links.
export const tw = {
  country: 'Ghana Ɔman',
  english: '(Borɔfo mu)',
  nav: { warnings: 'Kɔkɔbɔ', prepare: 'Siesie wo ho', seasons: 'Osutɔ berɛ', farming: 'Kuayɛ', contact: 'Di yɛn nkitaho', privacy: 'Wo ho nsɛm', cookies: 'Cookie', accessibility: 'Obiara betumi de adi dwuma' },
  columns: { safe: 'Bɔ wo ho ban', seasons: 'Osu ne kuayɛ', english: 'Borɔfo mu' },
  inEnglish: { forecast: 'Nnɛ wim tebea', sea: 'Ɛpo so wim tebea', lake: 'Volta Lake', climate: 'Ghana wim tebea', data: 'Wim tebea ho data', about: 'Yɛn ho nsɛm' },
  months: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
  home: {
    title: 'Hu wim tebea, na bɔ wo ho ban', lede: 'Hwɛ nea kɔkɔbɔ kyerɛ, ne nea wobɛyɛ ansa na osu, nsuyiri anaa ɔhyew aba.', today: 'Hwɛ nnɛ wim tebea (Borɔfo mu)', colours: 'Nea kɔla no kyerɛ',
    heat: 'Ɔhyew ne awɔw', date: 'Eyi fa {date} ho.', ended: 'Saa da no atwam', endedText: 'Mfa nyɛ nhyehyɛe. [Hwɛ foforo no (Borɔfo mu)]({live}).',
    map: 'Ghana asase mfonini a wɔakyɛ mu anan: atifi fam, mfinimfini, kwae mu ne mpoano.', low: 'Nea ɛba fam koraa', high: 'nea ɛkɔ soro koraa', key: 'Anadwo awɔw ne awia hyew. Baabi a gold kɔla no mu yɛ den no, ɛhɔ na ɛyɛ hyew paa.',
    live: 'Kɔkɔbɔ betumi aba berɛ biara.', liveLink: 'Hwɛ sɛ kɔkɔbɔ bi wɔ hɔ seesei anaa (Borɔfo mu)',
    year: 'Afe no mu wim tebea', yearLink: 'Osutɔ berɛ ho nsɛm pii', phone: 'Nya wim tebea wɔ wo fon so', phoneText: 'Yɛde wim tebea ho nsɛm to yɛn WhatsApp channel no so. Ɛwɔ Borɔfo mu.', follow: 'Di yɛn akyi wɔ WhatsApp so', photo: 'Nnipa gyinagyina dan a wɔhwɛ wim tebea wom mu, wɔ screen akɛse a asase mfonini wɔ so anim.',
  },
  zones: { north: 'Atifi fam', transition: 'Mfinimfini', forest: 'Kwae mu', coast: 'Mpoano' },
  year: [{ name: 'Atifi fam osutɔ berɛ', when: 'May kosi October' }, { name: 'Anaafo fam osutɔ berɛ kɛse', when: 'March kosi July' }, { name: 'Anaafo fam osutɔ berɛ ketewa', when: 'September kosi November' }, { name: 'Ɔpɛ berɛ', when: 'November awiei kosi March' }],
  warnings: {
    title: 'Kɔkɔbɔ', lede: 'Kɔla no kyerɛ sɛnea asiane no te.', always: 'Kɔkɔbɔ betumi aba berɛ biara. Hwɛ kratafa a ɛyɛ foforo no daa. Ɛwɔ Borɔfo mu.', live: 'Hwɛ kɔkɔbɔ a ɛwɔ hɔ seesei',
    colours: 'Nea kɔla no kyerɛ', levels: [['Kɔkɔɔ: yɛ biribi ntɛm', 'Asiane kɛse paa. Yɛ biribi na woanya ahobammɔ.'], ['Orange: siesie wo ho', 'Asiane kɛse. Siesie wo ho.'], ['Akokɔsrade: hwɛ yie', 'Asiane kakra. Kɔ so hwɛ wim tebea ho nsɛm.'], ['Ahabammono: asiane sua', 'Wim tebea no ho nni asiane pii.']],
    call: 'Nea wobɛfrɛ', callText: 'Sɛ obi wɔ asiane mu a, frɛ [112](tel:112).', nadmo: 'NADMO, adwumakuw a wɔboa wɔ atoyerɛnkyɛm berɛ mu', nadmo2: 'NADMO, nɔma a ɛto so abien', ready: 'Siesie wo ho ma wim tebea bɔne',
  },
  prepare: {
    title: 'Siesie wo ho ma wim tebea bɔne', lede: 'Nneɛma nketewa bi betumi abɔ wo ne w’abusua ho ban.', danger: 'Sɛ obi wɔ asiane mu a', dangerText: 'Frɛ [112](tel:112). Wubetumi nso afrɛ NADMO wɔ {nadmo}.', more: 'Hwɛ eyi nso', photo: 'Omununkum tuntum wɔ kar ahorow atifi wɔ kurow bi mu.', caption: 'Ahum bi wɔ Ghana.',
    hazards: {
      harmattan: { label: 'Ɔpɛ', text: 'Mfuturu, mframa a emu awo, ne anadwo awɔw.', lede: 'Mframa a emu awo na mfuturu wom bɔ fi November awiei kosi March.', parts: [
        { title: 'Nea wobɛyɛ', text: [], list: ['Nom nsu pii sen sɛnea wotaa nom.', 'Sɛ mfuturu dɔɔso a, hyɛ nose mask.', 'Hyɛ atade a ɛyɛ hare awia, na hyɛ nea ɛma wo ho yɛ hyew anadwo.', 'Sɔ wo kar kanea anɔpa tutuutu ne anadwo.', 'Nhyew sumina wɔ abɔnten.'] },
        { title: 'Hwɛ w’apɔwmuden so', text: ['Ɔpɛ berɛ mu no, meningitis ho asiane dɔɔso wɔ atifi fam.', 'Sɛ atiridii bɔ wo, na wo ti pae wo denneennen anaa wo kɔn yɛ den a, kɔ ayaresabea ntɛm.'], list: [] }] },
      storms: { label: 'Ahum ne osu kɛse', text: 'Baabi a wobɛhintaw, ne sɛnea wobɛka kar.', lede: 'Ahum betumi de mframa a ano yɛ den, anyinam ne osu kɛse aba berɛ tiaa mu.', parts: [
        { title: 'Sɛ wowɔ abɔnten a', text: [], list: ['Nkogyina dua ase anaa ɔdan a ɛnyɛ den ho.', 'Hwɛ nnua ne nneɛma a ebetumi abu ahwe ase yie.', 'Sɛ nsu taa yiri wɔ baabi a wote a, siesie wo ho sɛ wubefi hɔ.'] },
        { title: 'Sɛ woreka kar a', text: [], list: ['Ka no brɛoo.', 'Sɔ wo kar kanea.', 'Mfa ɔkwan a nsu ayiri so, anaa twene a ɛda fam so.'] }] },
      floods: { label: 'Nsuyiri', text: 'Ansa na osu atɔ, berɛ a nsu ayiri, ne akyi.', lede: 'Osu kɛse akyi no, nsu betumi ayiri ntɛm, titiriw baabi a gota asiw.', parts: [
        { title: 'Ansa na osutɔ berɛ bedu', text: [], list: ['Yi sumina fi gota a ɛbɛn wo fie no mu.', 'Hu ɔkwan a asiane nni so a wobɛfa so afi hɔ.', 'Sɛ wote baabi a ɛda fam anaa ɛbɛn Volta a, tie NADMO afotu.'] },
        { title: 'Berɛ a nsu ayiri', text: [], list: ['Kɔ baabi a ɛkorɔn.', 'Mfa kar mfa nsu a ayiri mu da.', 'Yɛ nea NADMO ka kyerɛ wo.'] },
        { title: 'Nsuyiri akyi', text: [], list: ['Nom nsu a ɛho tew nkutoo.', 'Da mosquito net a aduru wɔ ho ase.', 'Sɛ atiridii bɔ wo anaa wo yam tu wo a, kɔ ayaresabea.'] }] },
      heat: { label: 'Ɔhyew', text: 'Sɛnea wobɛbɔ wo ho ban berɛ a ɛhɔ yɛ hyew.', lede: 'Ɔhyew no mu yɛ den fi February kosi April, titiriw atifi fam.', parts: [
        { title: 'Nea wobɛyɛ', text: [], list: ['Nom nsu a ɛdɔɔso.', 'Nyɛ adwuma den wɔ abɔnten berɛ a owia no ano yɛ den.', 'Hwɛ mpanyin, mmofra nkumaa ne ayarefo so.', 'Nsɛe nsu. Saa berɛ yi, nsu ho betumi ayɛ na.'] }] },
    },
  },
  seasons: { title: 'Osutɔ berɛ', lede: 'Atifi fam nya osutɔ berɛ biako. Anaafo fam nya abien.', usual: 'Eyi ne berɛ a osu taa tɔ. Ɛnkyerɛ nea ɛbɛsi afe yi.', stop: 'Osutɔ berɛ mfinimfini no, osu betumi agyae nnafua bi ansa na atɔ bio.', weeks: '[Nnawɔtwe a osu taa fi ase ne nea etwa to (Borɔfo mu)](../seasons/)', farm: 'Sɛ woyɛ okuafo a, hwɛ [berɛ a wobɛdua](farming/).' },
  farming: {
    title: 'Wim tebea ma akuafo', lede: 'Ma wim tebea mmoa wo na paw nea wobɛdua, ne berɛ a wobɛdua.',
    plant: 'Berɛ a wobɛdua', plantList: ['January ne February osu nkyerɛ sɛ osutɔ berɛ no afi ase.', 'Twɛn kosi sɛ osu bɛtɔ daa ansa na woadua.', 'Hwɛ [berɛ a osu taa tɔ](seasons/) wɔ wo mpɔtam.', 'Bisa kuayɛ ho ɔfotufo (extension officer) nnɔbae a ɛfata.'],
    dry: 'Sɛ ebia osu rentɔ yie a', dryList: ['Dua nea ɛberɛ ntɛm, anaa nea ɛho nhia nsu pii.', 'Kora osu nsu.', 'Gugu w’afuw so nsu, sɛ wubetumi a.', 'Hwɛ sɛ armyworm wɔ wo nnɔbae so anaa.', 'Nhyew wuram.'],
    bulletin: 'Nnafua du biara ho krataa', bulletinText: 'Nnafua du biara, yɛkyerɛw osu ne ɔhyew ho nsɛm ma akuafo. [Hwɛ nea ɛyɛ foforo no (Borɔfo mu)]({live}).',
  },
  contact: { title: 'Di yɛn nkitaho', lede: 'Sɛ wopɛ nnɛ wim tebea a, di kan hwɛ wɛbsaet no so. Ɛyɛ ntɛm sen ɔfrɛ.', office: 'Ɔfese titiriw', address: 'Address', before: 'Frɛ ansa na woaba, na woahu sɛ wɔabue.', whatsapp: 'Wubetumi akyerɛw yɛn wɔ WhatsApp so wɔ {phone}. Anaasɛ [di yɛn WhatsApp channel no akyi]({channel}).', team: 'Nnipa a wobɛfrɛ wɔn', forecasts: 'Nnɛ wim tebea', data: 'Wim tebea ho data', sea: 'Ɛpo ne Volta Lake', press: 'Nsɛm ho amanneɛbɔfo', danger: 'So obi wɔ asiane mu?', dangerText: 'Ɛnyɛ yɛn na yegye nnipa fi asiane mu. Frɛ [112](tel:112).' },
  cookies: 'Cookie yɛ file ketewa a wɛbsaet kora wɔ wo fon anaa kɔmputa so.',
  privacy: {
    title: 'Wo ho nsɛm', lede: 'Nea wɛbsaet yi gye, ne nea enti.', collect: 'Nea yegye', collectText: ['Account ho nhia ansa na woakenkan wɛbsaet yi. Yɛmfa cookie mmɔ dawuru.', 'Hwɛ [cookie a yɛde di dwuma](cookies/).'],
    ask: 'Sɛ wubisa data a', askText: 'Wode wo din ne sɛnea yebenya wo ma, na yɛatumi abua wo. Wonyɛ eyi wɔ wɛbsaet yi so.', rights: 'Wo hokwan', rightsText: 'Data Protection Act, 2012 (Act 843) ma wo kwan sɛ wubisa nea yɛwɔ fa wo ho, na woma yesiesie. Kyerɛw kɔ {email}.',
  },
  pdf: 'Wim tebea ho nkrataa no yɛ PDF, na ebi yɛ mfonini nkutoo. Ebia ɛbɛyɛ den ama screen reader. Frɛ yɛn sɛ wuhia mmoa a.',
  back: 'San kɔ fie',
};
export type GmetText = typeof tw;
