// The Hausa words for the Cyber Security Authority. They have the same parts as csa-tw.ts.
// A first draft. A fluent speaker has to check every line before it is published.
import type { CsaText } from './csa-tw';
export const ha: CsaText = {
  country: 'Jamhuriyar Ghana',
  english: '(da Turanci)',
  nav: { report: 'Kai rahoto', scams: 'Zamba', children: 'Kare yara', contact: 'Tuntuɓe mu', privacy: 'Sirrinku', cookies: 'Cookie', accessibility: 'Sauƙin amfani' },
  columns: { help: 'Nemi taimako', english: 'Da Turanci', about: 'Wannan gidan yanar gizo' },
  inEnglish: { alerts: 'Gargaɗi', licences: 'Lasisi', about: 'Game da mu', news: 'Labarai' },
  home: {
    title: 'An yi muku zamba ko barazana a intanet?', say: 'Ku kira ko ku tura text, dare da rana', form: 'Kai rahoto ta intanet',
    first: { title: 'Ku fara yin wannan', list: [['Ku daina ba su amsa.', 'Kada ku ƙara tura kuɗi.'], ['Ku kira bankinku ko kamfanin MoMo', 'idan kuɗi sun ɓace, ko kun ba wani PIN ko code.'], ['Ku adana saƙonnin.', 'Ku ɗauki hoton sunaye, lambobi da kuɗin da kuka biya.'], ['Ku kira mu a {n}.', '']] },
    happened: { title: 'Me ya faru?', all: 'Duba duk nau’o’in zamba', list: ['Wani ya ɗauki kuɗi daga MoMo ko bankina', 'Na biya kuɗin wani abu, amma bai zo ba', 'Wani ya ce zai yaɗa hotunana na sirri', 'Wani yana amfani da WhatsApp ɗina', 'Na buɗe link, ko na ba wani password ɗina', 'Na saka kuɗi a wani investment', 'Ya faru da yaro', 'An kai wa ma’aikatarmu hari'] },
    talk: { title: 'Ku yi magana da yaranku tun yanzu', text: 'Ana yi wa yara da yawa barazana a intanet, amma ba sa gaya wa kowa, saboda suna jin tsoro. Ku sanar da su cewa za su iya zuwa wurinku a kowane lokaci.', button: 'Kare yara a intanet', photo: 'Ma’aikacin Cyber Security Authority yana magana da ɗalibai ta makirufo.' },
  },
  report: {
    title: 'Kai rahoton abin da ya faru', lede: 'Ku gaya wa CERT-GH, ƙungiyar ƙasa da ke kula da hare-haren intanet. Kowa zai iya kai rahoto.',
    how: 'Yadda za ku kai rahoto', ways: { call: 'Ku kira ko ku tura text', callNote: 'Dare da rana', whatsappNote: 'Za ku iya tura hotunan saƙonnin', email: 'Imel', emailNote: 'Ya dace da dogon rahoto', form: 'Fom na intanet', formLink: 'Kai rahoto a csa.gov.gh', formNote: 'Ku zaɓi abin da ya faru. Fom ɗin da Turanci ne.' },
    danger: 'Akwai wanda yake cikin haɗari yanzu?', dangerText: 'Ku fara kiran [112](tel:112).',
    ready: 'Abin da za ku shirya', readyList: ['Abin da ya faru, da lokacin da ya faru', 'Hotunan saƙonnin, masu ɗauke da sunaye da lambobin waya', 'Adireshin yanar gizo ko username', 'Saƙon biyan kuɗi, idan kun tura kuɗi'],
    never: 'Kada ku taɓa tura mana PIN, password ko code. Ba ma buƙatarsu.',
    what: 'Abin da za ku iya kai rahoto a kai', whatList: ['Zamba', 'Barazana', 'Hotunan sirri da aka yaɗa ba da izini ba', 'Cin zarafin yara a intanet', 'Wanda yake yin kamar ku ne', 'Account da wani ya shiga', 'Saƙonni da link na ƙarya'],
    next: 'Abin da zai biyo baya', nextList: [{ title: 'Ma’aikaci zai karanta rahotonku', text: 'Yana iya neman ƙarin bayani.' }, { title: 'Za a duba gaggawar lamarin', text: 'Za a ba mutum ɗaya ya kula da shi.' }, { title: 'Wannan mutumin zai yi aiki a kai', text: 'Yana iya aiki tare da ’yan sanda ko wasu hukumomin gwamnati.' }],
    office: 'An kai wa wata ma’aikata hari? [Dole ne ku kai rahoto cikin awa 24 (da Turanci)](../report/organisations/).',
  },
  scams: {
    title: 'Nau’o’in zamba', lede: 'Duba yadda ake yin kowace, yadda za ku guje mata, da abin da za ku yi idan ta faru da ku.',
    list: {
      'mobile-money': ['Zambar MoMo', 'Wani yana neman PIN ɗinku, ko yana son ku tura kuɗi.'], 'online-shopping': ['Zambar sayayya', 'Kun biya kuɗin wani abu a intanet, amma ba ya zuwa.'], investment: ['Zambar investment', 'Wani shafi ko bidiyo yana alƙawarin cewa kuɗinku za su ƙaru da sauri.'], 'fake-messages': ['Saƙonni da link na ƙarya', 'Text, imel ko kira da ke yin kamar daga wanda kuka yarda da shi ne.'], whatsapp: ['Ƙwace WhatsApp', 'Wani ya sami code ɗinku, ya yi amfani da account ɗinku ya roƙi abokanku kuɗi.'],
      blackmail: ['Barazana da hotunan sirri', 'Wani yana barazanar yaɗa hotunanku ko bidiyonku.'], romance: ['Zambar soyayya', 'Wanda kuka haɗu da shi a intanet ya ce yana son ku, sannan ya fara neman kuɗi.'], jobs: ['Zambar aiki', 'Ana neman ku biya kuɗi kafin ku sami aiki.'], 'loan-apps': ['App na bashi masu barazana', 'App ya turo muku kuɗin da ba ku nema ba, sannan ya nemi fiye da haka.'],
    },
    signs: 'Alamun kowace zamba', signsList: ['An ce ku yi abu yanzu, ko wani mugun abu zai faru.', 'Abin ya yi kyau fiye da yadda zai zama gaskiya.', 'Dole ne ku fara biyan kuɗi.', 'Wani yana neman PIN, password ko code.'],
    unsure: 'Ba ku da tabbas ko zamba ce?', unsureText: 'Ku kira ko ku tura text zuwa {number} ku tambaya, kafin ku biya.', alerts: 'Sababbin gargaɗi', alertsText: '[Karanta sababbin gargaɗi (da Turanci)](../alerts/)',
    jump: 'Ya riga ya faru da ku? Ku fara yin wannan', how: 'Yadda ake yi', avoid: 'Yadda za ku guje mata', now: 'Idan ya faru da ku', tell: 'Ku kira mu a {n}', tellText: 'Ku kira ko ku tura text zuwa {number}, dare da rana. Za ku iya tura saƙon WhatsApp zuwa {whatsapp}, ko ku [kai rahoto ta wata hanya](report/).', more: 'Ƙarin bayani da gargaɗi (da Turanci)',
    keep: { title: 'Ku adana shaida', text: 'Ku ɗauki hoton saƙonni, sunaye, lambobin waya da kuɗin da kuka biya. Kada ku goge hirar.' },
  },
  pages: {
    'mobile-money': {
      how: ['Wanda ba ku sani ba ya kira ko ya turo text. Yana iya cewa kun ci kyauta, ko akwai matsala a wallet ɗinku.', 'Yakan ce yana aiki da kamfanin wayarku ko bankinku.', 'Yakan nemi PIN ɗinku, ko code da aka turo zuwa wayarku.', 'Da shi yake ɗaukar kuɗinku.'],
      avoid: ['Kada ku taɓa ba kowa PIN ɗinku. Bai kamata agent ko ma’aikatan kamfanin waya su tambaya ba.', 'Ku zaɓi PIN mai wuyar hasashe. Kada ku yi amfani da ranar haihuwa, 1234 ko 1111.', 'Kada ku ba agent wayarku. Ku yi komai da kanku.', 'Idan kun saka kuɗi, ku jira text daga kamfanin kafin ku tafi.', 'Idan ba ku yarda da wani kira ba, ku kashe. Sannan ku kira kamfanin a lambar da kuka sani.'],
      now: [{ title: 'Ku kira kamfanin waya ko bankinku', text: 'Ku yi amfani da lambar da kuka sani, ba wadda take cikin saƙon ba.' }, { title: 'Ku canza PIN ɗinku', text: 'Ku zaɓi wanda ba ku taɓa amfani da shi ba.' }],
    },
    'fake-messages': {
      how: ['Saƙon yana amfani da sunan da kuka sani, kamar Ghana Post, bankinku ko ’yan sanda.', 'Yana son ku yi abu da sauri.', 'Yana da link zuwa gidan yanar gizo mai kama da na gaske.', 'Gidan yanar gizon yana neman lambar kati, PIN, password ko bayanan Ghana Card.'],
      avoid: ['Kada ku buɗe link a saƙon da ba ku yi tsammani ba.', 'Ku kira kamfanin a lambar da kuka san ta gaskiya ce.', 'Kada ku biya kuɗin kayan da ba ku saya ba.', 'Wasu saƙonnin ƙarya ba su da kuskure ko kaɗan. Saboda haka ku yi hankali a kowane lokaci.'],
      now: [{ title: 'Ku canza password ɗinku', text: 'Ku yi haka nan take.' }, { title: 'Ku kira bankinku ko kamfanin waya', text: 'Ku yi haka idan kun ba su lambar kati, PIN ko code.' }],
    },
    whatsapp: {
      how: ['Aboki ko mai kula da group ɗinku ya kira ku ko ya turo saƙo.', 'Yakan ce code zai zo wayarku, kuma ya roƙe ku ku tura masa.', 'Code ɗin yana ba shi damar shiga WhatsApp ɗinku. Ku kuma ba za ku iya shiga ba.', 'Yakan roƙi abokanku kuɗi da sunanku.'],
      avoid: ['Kada ku taɓa ba kowa code ɗinku. Kamar password yake.', 'Ku kunna two-step verification. A WhatsApp, ku je Settings, Account, Two-step verification.', 'Kada ku buɗe ZIP file da ya zo ta WhatsApp, ko daga wanda kuka sani.', 'Babu wani WhatsApp Gold. Link ɗin yana saka mugun app a wayarku.'],
      now: [{ title: 'Ku gargaɗi abokai da iyali', text: 'Ku kira su. Ku ce kada su tura kuɗi ko code.' }],
    },
    blackmail: {
      how: ['Baƙo yakan yi abota da ku a intanet, sannan ku koma WhatsApp.', 'Yakan nemi hotunan sirri, ko ya kira ku ta bidiyo ya ɗauka a ɓoye.', 'Yakan ce zai yaɗa su idan ba ku biya ba.'],
      avoid: ['Kada ku karɓi neman abota ko kiran bidiyo daga wanda ba ku sani ba.', 'Ku yi hankali idan wani ya kusance ku da sauri a intanet.', 'Kada ku adana hotunan sirri a wayarku.'],
      now: [{ title: 'Kada ku firgita, kuma kada ku biya', text: 'Ko da kun biya, ba za su goge hotunan ba. Yawanci sukan nemi ƙari.' }, { title: 'Ku daina magana da su', text: 'Ku ɗauki hoton saƙonnin barazanar. Sannan ku yi block ɗinsu.' }, { title: 'Ku gaya wa wanda kuka yarda da shi', text: 'Ɗan’uwa ko mai ba da shawara zai iya taimaka muku.' }],
    },
  },
  children: {
    title: 'Kare yara a intanet', lede: 'Abin da za ku yi idan wani abu ya faru, da yadda za ku kare su.',
    happened: 'Idan wani abu ya faru',
    steps: [{ title: 'Ku kwantar da hankali, kada ku zargi yaron', text: 'Yana iya jin kunya. Ku gode masa da ya gaya muku.' }, { title: 'Kada ku tura hoton ko saƙon ga kowa', text: 'Ku ce wa sauran mutane ma kada su tura. Adana ko tura hoton tsiraicin yaro babban laifi ne.' }, { title: 'Ku yi block, kuma ku kai rahoton account ɗin', text: 'Da farko ku rubuta suna da adireshin yanar gizon.' }, { title: 'Ku kira {n}', text: 'Ku kira ko ku tura text zuwa {number}, dare da rana. Idan yaro yana cikin haɗari yanzu, ku kira [112](tel:112).' }],
    advice: 'Shawara gare ku', parents: 'Iyaye da malamai', parentsList: ['Ku yi hira da yara ba tare da waya ba.', 'Ku ce musu za su iya kawo muku kowace matsala.', 'Ku san app ɗin da suke amfani da su, da shekarun da ake buƙata.', 'Ku yi amfani da parental controls don hana abin da bai dace da shekarunsu ba.'],
    young: 'Matasa', youngList: ['Kada ku saka bayanan gida, makaranta ko iyalinku a intanet.', 'Kada ku haɗu da wanda kuka sani a intanet kawai.', 'Ku yi hankali da wanda kuke karɓa a matsayin aboki.', 'Idan wani abu yana damunku, ku gaya wa babba da kuka yarda da shi.', 'Idan wani yana cin zarafinku, kada ku ba shi amsa. Ku yi block ɗinsa, ku gaya wa wani.'],
    pretend: 'Manya masu yin kamar yara', pretendText: 'Wasu manya suna yin kamar su yara ne. Sukan yi abota da yaro, sannan su nemi hotunan sirri. Da hotunan suke yi wa yaron barazana.',
    law: 'Wannan laifi ne. Ana iya ɗaure mutum shekara 5 zuwa 15. [Abin da doka ta ce (da Turanci)](../law/#crimes)', photo: 'Ma’aikacin Hukumar yana magana da yara a Majalisar Dokoki.',
  },
  contact: { title: 'Tuntuɓe mu', lede: 'Ku kira, ku rubuta, ko ku zo ofis a Accra.', now: 'Wani abu ya faru yanzu?', nowText: 'Ku kira ko ku tura text zuwa {number}, dare da rana. [Duba wasu hanyoyin kai rahoto](report/).', office: 'Ofis', address: 'Adireshi', general: 'Don tambayoyi, da matsalolin wannan gidan yanar gizo', other: 'Sauran abubuwa', licences: 'Lasisi da accreditation', incident: 'Abin da ya faru', before: 'Ku kira kafin ku zo, don ku tabbata wanda kuke nema yana nan.' },
  cookies: 'Cookie ƙaramin fayil ne da gidan yanar gizo yake adanawa a wayarku ko kwamfutarku.',
  privacy: {
    title: 'Sirrinku', lede: 'Abin da wannan gidan yanar gizo yake karɓa, da dalili.',
    collect: 'Abin da muke karɓa', collectText: ['Ba kwa buƙatar account don karanta wannan gidan yanar gizo. Ba dole ne ku faɗi sunanku ba.', 'Idan kun ce shafi ya taimaka muku, “eh” ko “a’a” kawai muke karɓa.', 'Amsarku game da cookie tana kan wayarku ko kwamfutarku. Duba [cookie da muke amfani da su](cookies/).'],
    report: 'Idan kun kai rahoto', reportText: 'Idan kun kira, kun rubuta, ko kun yi amfani da fom na csa.gov.gh, Hukumar tana iya adana sunanku, lambar wayarku, imel ɗinku da abin da kuka tura. Tana amfani da su don ba ku amsa da kuma yin aiki a kan rahotonku.',
    rights: 'Haƙƙoƙinku', rightsText: 'Data Protection Act, 2012 (Act 843) ta ba ku damar tambayar abin da muke da shi game da ku, da neman a gyara shi. Ku rubuta zuwa {email}.',
  },
  pdf: 'Doka da rahotanni fayilolin PDF ne. Suna iya yi wa na’urar karanta allo wuya. Ku gaya mana idan kuna buƙatar su ta wata hanya.',
  back: 'Koma shafin farko',
};
