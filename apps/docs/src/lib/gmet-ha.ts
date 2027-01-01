// The Hausa words for the Ghana Meteorological Agency. They have the same parts as gmet-tw.ts.
// A first draft. A fluent speaker has to check every line before it is published.
import type { GmetText } from './gmet-tw';
export const ha: GmetText = {
  country: 'Jamhuriyar Ghana',
  english: '(da Turanci)',
  nav: { warnings: 'Gargaɗi', prepare: 'Ku shirya', seasons: 'Lokacin damina', farming: 'Noma', contact: 'Tuntuɓe mu', privacy: 'Sirrinku', cookies: 'Cookie', accessibility: 'Sauƙin amfani' },
  columns: { safe: 'Ku kare kanku', seasons: 'Damina da noma', english: 'Da Turanci' },
  inEnglish: { forecast: 'Yanayin yau', sea: 'Yanayin teku', lake: 'Volta Lake', climate: 'Yanayin Ghana', data: 'Bayanan yanayi', about: 'Game da mu' },
  months: ['Janairu', 'Fabrairu', 'Maris', 'Afrilu', 'Mayu', 'Yuni', 'Yuli', 'Agusta', 'Satumba', 'Oktoba', 'Nuwamba', 'Disamba'],
  home: {
    title: 'Ku san yanayi, ku kare kanku', lede: 'Duba ma’anar gargaɗi, da abin da za ku yi kafin ruwan sama, ambaliya ko zafi ya zo.', today: 'Duba yanayin yau (da Turanci)', colours: 'Ma’anar launuka',
    heat: 'Zafi da sanyi', date: 'Wannan na ranar {date} ne.', ended: 'Wannan rana ta wuce', endedText: 'Kada ku yi shiri da shi. [Duba sabon hasashe (da Turanci)]({live}).',
    map: 'Taswirar Ghana a kashi huɗu: arewa, tsakiya, yankin daji da bakin teku.', low: 'Mafi ƙaranci', high: 'mafi yawa', key: 'Sanyin dare da zafin rana. Inda launin zinariya ya fi duhu, nan ya fi zafi.',
    live: 'Gargaɗi na iya zuwa a kowane lokaci.', liveLink: 'Duba ko akwai gargaɗi yanzu (da Turanci)',
    year: 'Yanayi a cikin shekara', yearLink: 'Ƙarin bayani game da damina', phone: 'Ku sami yanayi a wayarku', phoneText: 'Muna saka hasashen yanayi a WhatsApp channel ɗinmu. Da Turanci ne.', follow: 'Ku biyo mu a WhatsApp', photo: 'Mutane suna tsaye a ɗakin hasashen yanayi, a gaban manyan allo masu taswirori.',
  },
  zones: { north: 'Arewa', transition: 'Tsakiya', forest: 'Yankin daji', coast: 'Bakin teku' },
  year: [{ name: 'Damina a arewa', when: 'Mayu zuwa Oktoba' }, { name: 'Babbar damina a kudu', when: 'Maris zuwa Yuli' }, { name: 'Ƙaramar damina a kudu', when: 'Satumba zuwa Nuwamba' }, { name: 'Hunturu', when: 'Ƙarshen Nuwamba zuwa Maris' }],
  warnings: {
    title: 'Gargaɗi', lede: 'Launi yana nuna girman haɗarin.', always: 'Gargaɗi na iya zuwa a kowane lokaci. Koyaushe ku duba sabon shafin. Da Turanci ne.', live: 'Duba gargaɗin da ke akwai yanzu',
    colours: 'Ma’anar launuka', levels: [['Ja: ku ɗauki mataki', 'Haɗari mafi girma. Ku yi abin da zai kare ku.'], ['Ruwan lemo: ku shirya', 'Babban haɗari. Ku shirya.'], ['Rawaya: ku lura', 'Akwai ɗan haɗari. Ku ci gaba da duba hasashen yanayi.'], ['Kore: ƙaramin haɗari', 'Haɗarin yanayi kaɗan ne.']],
    call: 'Wanda za ku kira', callText: 'Idan wani yana cikin haɗari, ku kira [112](tel:112).', nadmo: 'NADMO, hukumar agajin gaggawa', nadmo2: 'NADMO, lamba ta biyu', ready: 'Ku shirya wa mummunan yanayi',
  },
  prepare: {
    title: 'Ku shirya wa mummunan yanayi', lede: 'Ƙananan matakai za su iya kare ku da iyalinku.', danger: 'Idan wani yana cikin haɗari', dangerText: 'Ku kira [112](tel:112). Za ku iya kiran NADMO ma a {nadmo}.', more: 'Duba waɗannan ma', photo: 'Baƙin hadari a saman motoci a titin wani gari.', caption: 'Hadari a Ghana.',
    hazards: {
      harmattan: { label: 'Hunturu', text: 'Ƙura, busasshiyar iska da sanyin dare.', lede: 'Busasshiyar iska mai ƙura tana kadawa daga ƙarshen Nuwamba zuwa Maris.', parts: [
        { title: 'Abin da za ku yi', text: [], list: ['Ku sha ruwa fiye da yadda kuka saba.', 'Ku sa nose mask idan akwai ƙura da yawa.', 'Ku sa tufafi marasa nauyi da rana, da masu ɗumi da dare.', 'Ku kunna fitilun mota da sassafe da kuma da dare.', 'Kada ku ƙona shara a waje.'] },
        { title: 'Ku kula da lafiyarku', text: ['Haɗarin sanƙarau (meningitis) ya fi yawa a arewa a lokacin rani.', 'Idan kuna da zazzaɓi tare da matsanancin ciwon kai ko taurin wuya, ku je asibiti da sauri.'], list: [] }] },
      storms: { label: 'Hadari da ruwan sama mai ƙarfi', text: 'Inda za ku fake, da yadda za ku tuƙa mota.', lede: 'Hadari na iya kawo iska mai ƙarfi, walƙiya da ruwan sama mai yawa cikin ɗan lokaci.', parts: [
        { title: 'Idan kuna waje', text: [], list: ['Kada ku fake a ƙarƙashin bishiya ko kusa da gini marar ƙarfi.', 'Ku kula da bishiyoyi da abubuwan da za su iya faɗowa.', 'Idan ana yawan ambaliya a inda kuke, ku kasance a shirye don barin wurin.'] },
        { title: 'Idan kuna tuƙi', text: [], list: ['Ku rage gudu.', 'Ku kunna fitilun mota.', 'Ku guji hanyoyin da ruwa ya mamaye, da gadojin da ke ƙasa-ƙasa.'] }] },
      floods: { label: 'Ambaliya', text: 'Kafin ruwan sama, lokacin ambaliya, da bayanta.', lede: 'Ambaliya na iya zuwa da sauri bayan ruwan sama mai yawa, musamman inda magudanan ruwa suka toshe.', parts: [
        { title: 'Kafin damina', text: [], list: ['Ku share magudanan ruwa da ke kusa da gidanku.', 'Ku san hanyar da za ku bi ku fita lafiya.', 'Idan kuna zaune a ƙasa-ƙasa ko kusa da Volta, ku bi shawarar NADMO.'] },
        { title: 'Lokacin ambaliya', text: [], list: ['Ku koma wuri mai tudu.', 'Kada ku taɓa tuƙa mota cikin ruwan ambaliya.', 'Ku yi abin da NADMO ta ce.'] },
        { title: 'Bayan ambaliya', text: [], list: ['Ku sha ruwa mai tsabta kawai.', 'Ku kwana a cikin gidan sauro mai magani.', 'Idan kuna da zazzaɓi ko gudawa, ku je asibiti.'] }] },
      heat: { label: 'Zafi', text: 'Yadda za ku kare kanku a watannin zafi.', lede: 'Zafi ya fi ƙarfi daga Fabrairu zuwa Afrilu, musamman a arewa.', parts: [
        { title: 'Abin da za ku yi', text: [], list: ['Ku sha isasshen ruwa.', 'Kada ku yi aiki mai wuya a waje lokacin da rana ta fi zafi.', 'Ku duba tsofaffi, ƙananan yara da marasa lafiya.', 'Ku yi tattalin ruwa. Yana iya ƙaranci a wannan lokaci.'] }] },
    },
  },
  seasons: { title: 'Lokacin damina', lede: 'Arewa tana da damina ɗaya. Kudu tana da biyu.', usual: 'Waɗannan ne lokutan da aka saba yin ruwa. Ba hasashen wannan shekara ba ne.', stop: 'Ruwan sama na iya tsayawa na wasu kwanaki a tsakiyar damina, kafin ya dawo.', weeks: '[Makonnin da damina takan fara da ƙarewa (da Turanci)](../seasons/)', farm: 'Idan ku manoma ne, ku duba [lokacin shuka](farming/).' },
  farming: {
    title: 'Yanayi don manoma', lede: 'Ku yi amfani da yanayi don zaɓar abin da za ku shuka, da lokacin shuka.',
    plant: 'Lokacin shuka', plantList: ['Ruwan sama a Janairu da Fabrairu ba ya nufin damina ta fara.', 'Ku jira sai ruwan ya daidaita kafin ku shuka.', 'Ku duba [lokacin da aka saba yin ruwa](seasons/) a yankinku.', 'Ku tambayi malamin gona (extension officer) irin shukar da ta dace.'],
    dry: 'Idan ruwa zai iya ƙaranci', dryList: ['Ku zaɓi iri mai saurin nuna, ko wanda ba ya buƙatar ruwa da yawa.', 'Ku tara ruwan sama ku adana.', 'Ku yi ban ruwa idan za ku iya.', 'Ku duba ko armyworm yana cikin shukarku.', 'Kada ku ƙona daji.'],
    bulletin: 'Bayanin kowane kwana goma', bulletinText: 'Kowane kwana goma muna rubuta bayani game da ruwa da zafi don manoma. [Duba na baya-bayan nan (da Turanci)]({live}).',
  },
  contact: { title: 'Tuntuɓe mu', lede: 'Idan kuna son yanayin yau, ku fara duba hasashen a yanar gizo. Ya fi kira sauri.', office: 'Babban ofis', address: 'Adireshi', before: 'Ku kira kafin ku zo, don ku tabbata a buɗe muke.', whatsapp: 'Za ku iya tura mana WhatsApp a {phone}. Ko ku [bi WhatsApp channel ɗinmu]({channel}).', team: 'Waɗanda za ku tuntuɓa', forecasts: 'Hasashen yanayi', data: 'Bayanan yanayi', sea: 'Teku da Volta Lake', press: '’Yan jarida', danger: 'Wani yana cikin haɗari?', dangerText: 'Ba mu ne muke ceton mutane ba. Ku kira [112](tel:112).' },
  cookies: 'Cookie ƙaramin fayil ne da gidan yanar gizo yake adanawa a wayarku ko kwamfutarku.',
  privacy: {
    title: 'Sirrinku', lede: 'Abin da wannan gidan yanar gizo yake karɓa, da dalili.', collect: 'Abin da muke karɓa', collectText: ['Ba kwa buƙatar account don karanta wannan gidan yanar gizo. Ba ma amfani da cookie don talla.', 'Duba [cookie da muke amfani da su](cookies/).'],
    ask: 'Idan kun nemi bayanai', askText: 'Kuna ba da sunanku da yadda za a same ku, don mu ba ku amsa. Ba a wannan gidan yanar gizo kuke yin haka ba.', rights: 'Haƙƙoƙinku', rightsText: 'Data Protection Act, 2012 (Act 843) ta ba ku damar tambayar abin da muke da shi game da ku, da neman a gyara shi. Ku rubuta zuwa {email}.',
  },
  pdf: 'Takardun hasashen yanayi fayilolin PDF ne, kuma wasu hoto ne kawai. Suna iya yi wa na’urar karanta allo wuya. Ku kira mu idan kuna buƙatar taimako.',
  back: 'Koma shafin farko',
};
