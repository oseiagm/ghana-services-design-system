// The Electoral Commission website in Hausa. A first draft: a fluent speaker has to check it before it is published.
import type { tw } from './ec-tw';
export const ha: typeof tw = {
  menu: { title: 'Electoral Commission', register: 'Yi rajista', fix: 'Gyara bayananku', vote: 'Yadda ake kaɗa kuri’a', contact: 'Tuntuɓe mu', english: 'Da Turanci', results: 'Sakamakon zaɓe', parties: 'Jam’iyyun siyasa', offices: 'Ofisoshi', news: 'Labarai', privacy: 'Bayananku', cookies: 'Cookie', access: 'Sauƙin amfani ga kowa' },
  home: {
    h1: 'Ku yi rajista, ku duba bayananku, ku kaɗa kuri’a', lede: 'District ofis ɗinku zai iya taimaka muku game da bayananku. Don kaɗa kuri’a, ku je polling station ɗin da kuka yi rajista.', go: 'Yi rajista',
    ballot: { title: 'Me kuke so ku yi?', items: [['Ina so in yi rajista don in kaɗa kuri’a', 'register/'], ['Ina so in duba ko in gyara bayanaina', 'register/fix/'], ['Voter ID card ɗina ya ɓace (da Turanci)', '../register/replace/'], ['Ina so in san yadda ake kaɗa kuri’a', 'vote/'], ['Ina so in ga sakamakon zaɓe (da Turanci)', '../results/'], ['Ina so in ga jam’iyyun siyasa (da Turanci)', '../parties/']] },
    open: { title: 'Ana rajista yanzu?', text: 'Commission tana sanar da ranakun kafin kowace rajista. District ofis ɗinku zai iya gaya muku ko ana yi yau.', go: 'Nemo ofis (da Turanci)' },
    day: { title: 'Ranar zaɓe', items: [['Ku tafi da katinku', 'Ku tafi da voter ID card ɗinku zuwa inda kuka yi rajista.'], ['Za a duba sunanku', 'Za a duba sunanku a cikin jerin sunaye.'], ['Ku karɓi ballot paper', 'Ku duba cewa babu rubutu a kanta kuma tana da stamp.'], ['Ku sa yatsanku a kan wanda kuka zaɓa', 'Ku yi haka a cikin booth, a asirce.'], ['Ku saka ta a cikin box ɗin, ku fita', 'Kuna iya dawowa da 5pm don ganin ƙirga.']] },
    contact: 'Tuntuɓi Electoral Commission', visit: 'Wasiƙa',
  },
  pages: {
    'register/': { title: 'Yi rajista don kaɗa kuri’a', lede: 'Ku je wurin rajista a yankinku da kanku. Ku tafi da Ghana Card ko passport.', body: [
      { notice: 'Ana rajista yanzu?', text: 'Commission tana sanar da ranakun kafin kowace rajista. Ku tambayi district ofis ɗinku ko ana yi yanzu. [Nemo ofis (da Turanci)](../offices/).', kind: 'warning' },
      { rows: [['Abin da kuke buƙata', 'Ghana Card ko passport, ko guarantee form'], ['Inda za ku je', 'Wurin rajista a yankinku'], ['Wani zai iya zuwa a madadinku?', 'A’a. Dole ku je da kanku']] },
      { h: 'Matakai 4' }, { steps: [['Nuna ID ɗinku', 'Ku nuna Ghana Card ko passport. Idan ba ku da ɗaya ba, ku kawo guarantee form da masu rajista biyu suka sa wa hannu.'], ['Ku ba da bayananku', 'Registration officer zai tambayi sunanku, shekarunku, jinsinku da adireshin gidanku, ya cike Form 1A.'], ['Za a ɗauki hotonku da zanen yatsunku', 'Ku ba data entry clerk fom ɗin. Zai ɗauki zanen yatsunku da hotonku.'], ['Ku karɓi katinku da receipt', 'Jami’in zai ba ku laminated voter ID card da receipt.']] },
      { h: 'Inda kuka yi rajista shi ne inda za ku kaɗa kuri’a' }, 'Kuna iya yin rajista a wuri ɗaya kawai. Za a sanya ku a polling station ɗaya. Ku zaɓi yankin da kuka fi zama.',
      { go: 'Waɗanda za su iya yin rajista (da Turanci)', href: '../register/who/' }] },
    'register/fix/': { title: 'Gyara bayanan voter ɗinku', lede: 'Kuna iya neman a canza suna, a ƙara sunan da ya ɓace, ko a gyara kuskure. Kuna yin haka a lokacin exhibition, wato lokacin da ake nuna wa jama’a jerin sunaye.', body: [
      { notice: 'Ranaku', text: 'Kowane zaɓe yana da nasa ranakun exhibition. Ku tambayi district ofis ɗinku game da na gaba. [Nemo ofis (da Turanci)](../offices/).', kind: 'warning' },
      { h: 'Abin da za ku iya nema' }, { list: ['Ƙara sunan da aka bari', 'Cire sunan wanda ya mutu', 'Maye voter ID card mara kyau ko wanda ya lalace', 'Canza suna', 'Gyara registration centre code mara daidai', 'Gyara kuskure a bayananku'] },
      { h: 'Abin da za ku yi' }, { steps: [['Ku je exhibition centre', 'Shi ne polling station ɗin da kuka yi rajista.'], ['Ku nemi a canza', 'Wani jami’i zai rubuta buƙatarku a exhibition form da kuma provisional register.'], ['Ku je district ofis', 'Wasu canje-canje, kamar suna ko hoto, suna buƙatar ku je district ofis. Suna duba zanen yatsunku kafin a saka canjin a national register.']] },
      { h: 'Wa yake yanke hukunci' }, 'District Registration Review Officer yana yanke hukunci kan kowace buƙata. Commission tana aiwatar da hukuncin cikin kwana 14. Kuna iya ɗaukaka ƙara zuwa High Court.'] },
    'vote/': { title: 'Yadda ake kaɗa kuri’a', lede: 'Ku tafi da voter ID card ɗinku zuwa polling station ɗinku. Ku kaɗa kuri’a ga shugaban ƙasa da ɗan Majalisa. Kuna iya dawowa da 5pm don ganin ƙirga.', body: [
      { h: 'Ranar zaɓe' }, { steps: [['Ku tsaya a layi', 'Ku tafi da voter ID card ɗinku zuwa polling station ɗinku. Ku jira har a zo kanku.'], ['Za a duba sunanku', 'Polling assistant zai nemi sunanku a cikin jerin sunaye.'], ['Za a tabbatar da ku', 'Verification officer zai yi amfani da na’ura don tabbatar da cewa kun yi rajista.'], ['Ku karɓi presidential ballot paper', 'Da ita za ku zaɓi shugaban ƙasa. Ku duba cewa babu rubutu a kanta kuma tana da stamp.'], ['Ku shiga booth', 'Ku sa yatsanku kusa da wanda kuka zaɓa. Ku matse shi da kyau.'], ['Ku saka ta a presidential box', 'Ku duba cewa box ɗin daidai ne.'], ['Ku karɓi parliamentary ballot paper', 'Da ita za ku zaɓi ɗan Majalisa. Ku je wurin polling assistant na gaba.'], ['Ku yi zaɓi, ku saka a parliamentary box', 'Ku yi haka a parliamentary booth. Idan kuka saka ta a wani akwati dabam, ba za a karɓa ba.'], ['Ku fita daga polling station', 'Kuna iya dawowa da 5pm don ganin ƙirga.']] },
      { h: 'Wa zai iya kaɗa kuri’a' }, 'Kowane ɗan Ghana mai shekara 18 ko fiye, mai lafiyar hankali, wanda ya yi rajista. Kuna kaɗa kuri’a ne kawai a polling station ɗin da kuka yi rajista.',
      { h: 'Idan ba za ku iya zuwa ba' }, { list: ['[Wani ya kaɗa muku kuri’a, proxy (da Turanci)](../vote/proxy/)', '[Special voting, ga masu aiki a ranar zaɓe (da Turanci)](../vote/special/)', '[Canza inda kuke kaɗa kuri’a (da Turanci)](../register/move/)', '[Taimako ga masu naƙasa (da Turanci)](../vote/help/)'] }] },
    'contact/': { title: 'Tuntuɓe mu', lede: 'Ku kira Electoral Commission, ku rubuta mata, ko ku je district ofis ɗinta.', body: [
      { contact: 'Electoral Commission of Ghana', visit: 'Wasiƙa' }, { h: 'Zamba ko barazana' }, 'Ku kira {hotline}.',
      { h: 'Ku je ofis' }, '[Nemo ofis (da Turanci)](../offices/).'] },
    'cookies/': { title: 'Cookie', lede: 'Cookie ƙaramin fayil ne da gidan yanar gizo yake ajiyewa a wayarku ko kwamfutarku.', body: [] },
    'privacy/': { title: 'Bayananku', lede: 'Kuna iya amfani da wannan gidan yanar gizo ba tare da faɗin ko ku wane ne ba.', body: [
      { h: 'Abin da muke tattarawa' }, 'Ba ku buƙatar account a nan. Ba ma amfani da advertising cookie, kuma ba ma bin ku zuwa wasu gidajen yanar gizo.', { rows: [['Idan kuka ce shafi ya taimake ku ko bai taimake ku ba', '"Eh" ko "A’a" kawai'], ['Idan kuka zaɓi cookie', 'Amsarku, kuma a wayarku ko kwamfutarku take']] }, 'Duba [cookie da muke amfani da su](cookies/).',
      { h: 'Voter ID ɗinku' }, 'Wannan gidan yanar gizo ba ya taɓa tambayar lambar voter ID, lambar Ghana Card ko kuɗi.',
      { h: 'Haƙƙinku' }, 'Data Protection Act, 2012 (Act 843) yana kare bayananku. Idan kuna so ku san abin da Commission ke da shi game da ku, ku rubuta zuwa {email}. Idan amsar ba ta gamsar da ku ba, kuna iya kai ƙara ga Data Protection Commission.'] },
    'accessibility/': { title: '', lede: '', body: ['Takardu daga ec.gov.gh fayiloli ne. Wasu suna da wahala ga na’urar karanta allo. Ku tambaye mu idan kuna buƙatar su ta wata hanya.'] },
    'thanks/': { title: '', lede: '', body: [{ go: 'Koma shafin farko', href: '' }] },
  },
};
