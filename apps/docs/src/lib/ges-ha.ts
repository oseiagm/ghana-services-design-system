// The GES website in Hausa. A first draft: a fluent speaker has to check it before it is published.
import type { tw } from './ges-tw';
export const ha: typeof tw = {
  menu: { ges: 'GES', place: 'Samun gurbi a senior high', parents: 'Taimako ga iyaye', report: 'Ku kai rahoton matsala', contact: 'Tuntuɓe mu', english: 'Da Turanci', dates: 'Ranakun makaranta da jarrabawa', offices: 'Ofisoshin yanki', free: 'Free SHS da abin da makaranta za ta iya nema', teachers: 'Taimako ga malamai', privacy: 'Bayananku', cookies: 'Cookie', access: 'Sauƙin amfani ga kowa' },
  home: {
    h1: 'Makarantu a Ghana, daga kindergarten zuwa senior high school', lede: 'Ku san yadda yaro yake ci gaba bayan BECE, ku sami taimako a matsayin iyaye, kuma ku ga wanda za ku faɗa wa idan akwai matsala a wata makaranta.', go: 'Senior high school placement', more: 'Taimako ga iyaye',
    path: { title: 'Hanyar da yaro yake bi a makaranta', text: 'Kowane yaro yana bin matakai iri ɗaya. BECE da placement ne suke nuna senior high school, makarantar fasaha ko TVET institute da zai shiga.', levels: 'Game da kowane matakin makaranta (da Turanci)', steps: [
      ['Kindergarten', 'Farkon makaranta', '../schools/'], ['Primary school', 'Ɗalibai suna hawa aji na gaba kowace shekara', '../schools/'], ['Junior high school', 'Yana ƙarewa da jarrabawar BECE', '../schools/'],
      ['BECE', '5 zuwa 12 May 2027, WAEC ce ke shirya ta', '../schools/dates/'], ['Placement', 'Kwamfuta tana sanya kowane ɗalibi gwargwadon sakamakon jarrabawarsa', 'schools/placement/'], ['Senior high, fasaha ko TVET', 'Ku duba gurbinku, sannan ku shiga makarantar', '../schools/placement/results/'],
    ] },
    parents: { title: 'Ga iyaye da masu kula da yara', items: [['Taimako ga iyaye', 'parents/'], ['Zaɓi makarantu 8 na senior high (da Turanci)', '../schools/placement/choose/'], ['Free SHS da abin da makaranta za ta iya nema (da Turanci)', '../parents/free-shs/'], ['Tsaro da bullying (da Turanci)', '../parents/safety/'], ['Ranakun makaranta da jarrabawa (da Turanci)', '../schools/dates/']] },
    teachers: { title: 'Ga malamai', items: [['Ayyuka ga malamai (da Turanci)', '../teachers/'], ['Promotion da ranks (da Turanci)', '../teachers/promotion/'], ['Ayyukan koyarwa (da Turanci)', '../teachers/jobs/'], ['Takardun ƙarya (da Turanci)', '../report/fake-notices/']] },
    ladder: { title: 'Akwai matsala a makaranta?', text: 'Ku faɗa wa makarantar tukuna. Idan hakan bai taimaka ba, ku tafi mataki ɗaya sama.', go: 'Ku kai rahoton matsala a makaranta', path: 'report/', steps: [['Shugaban makaranta', 'Ku bayyana abin da ya faru, ku tambayi abin da za a yi.'], ['District education office', 'Guda 261 ne.'], ['Regional directorate', 'Ofisoshi 16, da waya da email.'], ['Hedikwatar GES', 'A Accra, ta waya ko email.']] },
    contact: 'Ku yi magana da GES', visit: 'Wasiƙa',
  },
  pages: {
    'schools/placement/': { title: 'Senior high school placement', lede: 'Bayan BECE, kwamfuta tana sanya kowane ɗalibi a senior high school, makarantar fasaha ko TVET institute, gwargwadon sakamakon jarrabawarsa. Kuna iya duba sakamakon a intanet.', body: [
      { rows: [['System', 'CSSPS'], ['Gidan yanar gizo', 'www.cssps.gov.gh'], ['Abin da kuke buƙata', 'BECE index number da ranar haihuwarku']] },
      { go: 'Je zuwa placement portal (da Turanci)', href: '{cssps}', large: true },
      { notice: 'Ku yi amfani da ainihin portal ɗin kawai', kind: 'warning', text: 'Ku ba da index number ɗinku a placement portal kaɗai, www.cssps.gov.gh. Kada ku aika shi ga kowa a saƙo.' },
      { h: 'Yadda yake aiki' }, { steps: [
        ['Ku zaɓi makarantu 8', 'Ku yi haka a JHS tare da iyayenku ko mai kula da ku. Kuna cika school selection form. Iyayenku suna sa hannu, kuma headteacher na JHS ɗinku yana aika shi. [Dokokin zaɓenku (da Turanci)](../schools/placement/choose/).'],
        ['Ku rubuta BECE', 'Ɗaliban JHS 3 kaɗai ne za su iya rubutawa. Za a yi ta daga 5 zuwa 12 May 2027. [Ranakun makaranta da jarrabawa (da Turanci)](../schools/dates/).'],
        ['Kwamfuta ta sanya ku', 'Tana duba grades ɗinku a English, Mathematics, Integrated Science da Social Studies, da mafi kyawun elective grades guda 2. Tana sanya ku a zaɓinku na farko, sannan na biyu, haka dai.'],
        ['Ma’aikatar ta sanar da sakamako', 'Bayan haka, za ku iya duba makarantarku a portal ko ta text message. Za ku ga makarantarku, programme ɗinku, ko kuna day ko boarding, da ranar farawa.'],
        ['Ku buga takardunku ku tafi makaranta', 'Ku buga placement slip da enrolment form ɗinku, ku kai makarantarku. [Abin da za ku yi bayan an sanya ku (da Turanci)](../schools/placement/results/).'],
      ] },
      { h: 'Idan ba ku sami gurbi ba' }, 'Ku yi amfani da self-placement a portal. Yana nuna makarantu masu gurbi kawai. Kuna iya canza makarantarku sau da yawa har sai kun shiga ta.',
      { h: 'Taimako' }, 'Portal ɗin yana da layukan waya guda biyu na taimako, a lokutan aiki kawai: {support1} da {support2}. Kuna iya zuwa ofishin District, Municipal ko Metro education office kuma.'] },
    'parents/': { title: 'Taimako ga iyaye', lede: 'Ku fara da makarantar yaronku. District education office ne mataki na gaba. Waɗannan shafuka suna amsa abin da iyaye suka fi tambaya.', body: [
      { links: [['Senior high school placement', 'schools/placement/', 'Ku zaɓi makarantu 8, ku duba sakamako, ku shiga makaranta.'], ['Free SHS da abin da makaranta za ta iya nema (da Turanci)', '../parents/free-shs/', 'Babu makarantar da aka yarda ta karɓi kuɗi, ko da wane suna.'], ['Tsaro da bullying (da Turanci)', '../parents/safety/', 'Wa za ku faɗa wa.'], ['Shirye-shiryen makaranta (da Turanci)', '../parents/programmes/', 'Abinci, kayan kimiyya da lafiyar ’yan mata.'], ['Ku kai rahoton matsala a makaranta', 'report/', 'Wa za ku faɗa wa, a wane tsari.']] },
      { h: 'Inda za ku sami taimako' }, 'Yawancin tambayoyi ana amsa su mafi kyau kusa da gida. Ku je wurin headteacher tukuna, sannan Metro, Municipal ko District education office. GES tana da 261. Lambar hedikwata ita ce {phone1}, ko ku rubuta zuwa {email}.'] },
    'report/': { title: 'Ku kai rahoton matsala a makaranta', lede: 'Ku fara da makarantar kanta. Idan hakan bai taimaka ba, ku je District education office, sannan Regional directorate, sannan hedikwatar GES.', body: [
      { notice: 'Ku kiyaye bayananku', text: 'Kada ku aika password ko kuɗi ga wanda ya ce zai taimaka da rahotonku.' },
      { h: 'Abin da za ku iya kai rahoto a kai' }, { list: ['Makaranta da take neman kuɗin da GES ba ta amince da su ba.', 'Tashin hankali, bullying ko wani haɗari ga yaro.', 'Matsala game da placement ko enrolment.', 'Wasiƙa, flyer ko saƙo mai ɗauke da sunan GES da ake ganin na ƙarya ne.', 'Matsala game da abincin makaranta, ko halin ma’aikata.'] },
      { h: 'Wa za ku faɗa wa, a wane tsari' }, { steps: [
        ['Shugaban makaranta', 'Ku bayyana abin da ya faru, ku tambayi abin da za a yi. Ku rubuta amsar. Idan shugaban ne ke cikin matsalar, ku je mataki na gaba.'],
        ['District education office', 'Akwai metro, municipal da district directorate guda 261. Ku tambayi makarantarku ta ba ku lambar waya.'],
        ['Regional directorate', 'Akwai 16. [Duba ofisoshin yanki (da Turanci)](../offices/), da waya da email.'],
        ['Hedikwatar GES', 'Ku kira {phone1}, {phone2} ko {phone3}, ko ku rubuta zuwa {email}.'],
      ] },
      { h: 'Abin da za ku faɗa musu' }, { list: ['Sunan makarantar da inda take.', 'Abin da ya faru da ranar da ya faru.', 'Waɗanda abin ya shafa.', 'Abin da kuka riga kuka yi, da amsar da kuka samu.'] },
      '[Takardun ƙarya (da Turanci)](../report/fake-notices/).'] },
    'contact/': { title: 'Tuntuɓe mu', lede: 'Hedikwatar GES tana Accra. Idan akwai matsala a makaranta, ku fara da makarantar da District office ɗinku.', body: [
      { contact: 'Ghana Education Service', visit: 'Wasiƙa' }, 'Kuna iya kiran {phone2} ko {phone3} kuma.', { h: 'Yankinku ko gundumarku' }, '[Nemo ofishin yankinku (da Turanci)](../offices/).', { h: 'Akwai matsala a makaranta' }, '[Ku kai rahoton matsala](report/).'] },
    'cookies/': { title: 'Cookie', lede: 'Cookie ƙaramin fayil ne da gidan yanar gizo yake adanawa a wayarku ko kwamfutarku.', body: [] },
    'privacy/': { title: 'Bayananku', lede: 'Kuna iya amfani da wannan gidan yanar gizo ba tare da faɗin ko ku wane ne ba.', body: [
      { h: 'Abin da muke karɓa' }, 'Ba kwa buƙatar account a nan. Ba mu amfani da cookie na talla, kuma ba mu bin ku zuwa wasu gidajen yanar gizo.', { rows: [['Idan kuka faɗi ko shafi ya taimaka', '"Eh" ko "A’a" kawai'], ['Idan kuka zaɓi cookie', 'Amsarku, kuma a wayarku ko kwamfutarku take']] }, 'Duba [cookie da muke amfani da su](cookies/).',
      { h: 'Bayananku na makaranta' }, 'Wannan gidan yanar gizo ba ya taɓa tambayar BECE index number ko ranar haihuwarku. Ku ba da su ga placement portal kaɗai, www.cssps.gov.gh.',
      { h: 'Haƙƙinku' }, 'Data Protection Act, 2012 (Act 843) tana kare bayananku. Idan kuna so ku tambayi abin da GES ta sani game da ku, ku rubuta zuwa {email}. Idan amsar ba ta gamsar da ku ba, kuna iya kai ƙara ga Data Protection Commission.'] },
    'accessibility/': { title: '', lede: '', body: ['Scheme of Service, jagorori da littattafan ƙa’ida fayilolin PDF ne masu tsayi. Wasu suna da wahala ga na’urar karanta allo. Ku tambaye mu idan kuna buƙatar su ta wata hanya.'] },
    'thanks/': { title: '', lede: '', body: [{ go: 'Koma shafin farko', href: '' }] },
  },
};
