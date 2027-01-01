// The GRA website in Hausa. A first draft: a fluent speaker, and someone who knows tax, have to check it before it is published.
import type { tw } from './gra-tw';
export const ha: typeof tw = {
  hours: { 'Monday to Friday, 8am to 5pm': 'Litinin zuwa Jumma’a, 8am zuwa 5pm' },
  menu: { tax: 'Haraji', tin: 'Ku sami lambar haraji', file: 'Ku bayyana kuɗinku ku biya', safe: 'Ku biya lafiya', contact: 'Tuntuɓe mu', english: 'Da Turanci', dates: 'Ranakun da za ku tuna', offices: 'Ofisoshi', customs: 'Kwastam', complaint: 'Ku kai ƙara', privacy: 'Bayananku', cookies: 'Cookie', access: 'Sauƙin amfani ga kowa' },
  home: {
    h1: 'Ku san harajin da za ku biya, da lokacinsa', lede: 'Ku bayyana kuɗin da kuka samu, ku biya haraji, ku sami taimako, duka a wuri ɗaya.', go: 'Ku bayyana kuɗinku ku biya', account: 'Ku buɗe account ɗinku a intanet (da Turanci)',
    due: { title: 'Ranakun da za ku tuna', items: [['15', 'Kowane wata', 'PAYE da withholding tax', '../taxes/paye/'], ['Ƙarshe', 'Ranar aiki ta ƙarshe a kowane wata', 'VAT', '../taxes/vat/'], ['15', 'January, April, July da October', 'Harajin motocin haya, da tax stamp', '../taxes/vehicle/'], ['30', 'April', 'Takardar harajinku ta shekara (tax return)', 'file/']], more: 'Duk ranakun shekara (da Turanci)' },
    who: { title: 'Nemo harajinku (da Turanci)', items: [['Ina yi wa wani aiki', '../taxes/paye/'], ['Ina yin aikin kaina', '../taxes/self-employed/'], ['Ina da kamfani', '../taxes/company/'], ['Ina ba da hayar gida ko shago', '../taxes/rent/'], ['Ina tuƙa taxi, trotro ko babbar mota', '../taxes/vehicle/'], ['Ina shigo da kaya Ghana', '../customs/']] },
    pay: { title: 'Ba ku biyan haraji a kan GH₵ 588 na farko a kowane wata', text: 'Bayan haka, harajin yana ƙaruwa mataki-mataki. Kuna biyan harajin kowane mataki ne kawai a kan kuɗin da ke cikinsa. Idan ya wuce GH₵ 50,000 a wata, harajin 35% ne.', free: 'Babu haraji', upTo: 'Har zuwa', go: 'Ku lissafa harajin albashinku (da Turanci)' },
    safe: { title: 'Ku biya GRA, ba wani mutum ba', text: 'Ku yi amfani da portal, *222#, banki ko ofishin GRA, kuma ku karɓi rasiti kullum. Kuna shakkar wani jami’i? Ku kira [0800 900 110](tel:0800900110). Kyauta ne.', go: 'Yadda za ku biya lafiya' }, contact: 'Ku yi magana da GRA', visit: 'Inda muke',
  },
  pages: {
    'register/': { title: 'Ku sami lambar haraji', lede: 'Lambar Ghana Card ɗinku ita ce lambar harajinku. Idan kuna da katin, kun riga kun samu.', body: [
      { rows: [['Kuɗi', 'Kyauta'], ['Abin da kuke buƙata', 'Ghana Card'], ['Wa yake buƙata', 'Duk mai samun kuɗi a Ghana']] },
      { h: 'Idan kuna da Ghana Card' }, { steps: [['Ku buɗe account ɗinku', 'Ku yi amfani da lambar katinku a GRA portal. [Yadda za ku yi (da Turanci)](../file/account/).'], ['Ku zaɓi harajin da kuke biya', 'Sababbin masu biyan haraji suna neman irin harajin da ya shafe su, kamar income tax. Kuna iya yin haka a ofis ma.'], ['Ku bayyana kuɗinku ku biya', 'Da zarar GRA ta ƙara harajin a account ɗinku, kuna iya yin komai a intanet.']] }, { go: 'Ku je GRA portal (da Turanci)', href: '{portal}', large: true },
      { h: 'Idan ba ku da Ghana Card' }, 'Ku karɓa daga National Identification Authority. Wasu ofisoshin GRA suna da wurin yin rajista. Ku fara kiran {free} ku tabbata a buɗe yake.', 'Idan kun fito daga wata ƙasa kuma kuna zaune a Ghana, kuna buƙatar non-citizen Ghana Card.',
      { h: 'Idan kuna da tsohuwar TIN' }, 'Dole a haɗa tsohuwar TIN da Ghana Card ɗinku. Ku kai su biyu zuwa kowane ofishin GRA. Idan kuna da TIN fiye da ɗaya, ku kai su duka.',
      { h: 'Inda za ku yi amfani da lambar' }, { list: ['Buɗe account a banki', 'Rajistar kasuwanci, mota ko fili', 'Karɓar fasfo ko lasisin tuƙi', 'Karɓar kaya a tashar jirgin ruwa ko filin jirgin sama'] }] },
    'file/': { title: 'Ku bayyana kuɗinku ku biya', lede: 'Tax return takarda ce da take gaya wa GRA kuɗin da kuka samu. Ku aika ta shekarar da ta wuce kafin 30 April ya wuce.', body: [
      { go: 'Ku yi a GRA portal (da Turanci)', href: '{portal}', large: true },
      { h: 'Wa ya kamata ya yi' }, { list: ['Kuna samun kuɗi ta kowace hanya, kamar aiki, kasuwanci ko haya.', 'Kuna da kasuwanci mai rajista, ku kaɗai ko tare da wasu.', 'Kuna tafiyar da kamfani, trust ko ma’aikatar gwamnati.'] }, 'Mai ɗaukar ku aiki yana aika PAYE na albashinku kowane wata. Takardarku kuma tana haɗa duk kuɗinku, kuma tana ba ku damar neman ragin haraji ko a mayar muku da kuɗi.',
      { h: 'Yadda za ku yi a intanet' }, { steps: [['Ku shiga', 'Kuna buƙatar account. [Ku buɗe ɗaya (da Turanci)](../file/account/) idan wannan ne karonku na farko.'], ['Ku buɗe takardar', 'GRA tana cika muku wasu wurare. Ku duba komai kafin ku ci gaba.'], ['Ku ƙara takardunku', 'Ku haɗa withholding certificate da sauran shaida a matsayin PDF ko CSV.'], ['Ku aika', 'Za ku sami saƙo cewa GRA ta karɓa. Ku ajiye shi.'], ['Ku biya', 'Ku biya abin da ake binku a ranar.']] },
      { h: 'Hanyoyin biya' }, { list: ['Mobile money ko katin banki, a portal', '*222#, a kowace waya. Ba a buƙatar intanet', 'Banki'] }, 'Idan kuna biyan haraji mai sauƙi na ƙananan kasuwanci, ku danna *880#.',
      { h: 'Idan kuna so ku yi a takarda' }, '[Ku ɗauki takardar (da Turanci)](../forms/), ku cika ta, ku sa hannu, ku kai ta [ofis mafi kusa da ku (da Turanci)](../offices/). Ma’aikata za su taimaka muku.',
      { h: 'Idan kun makara' }, 'Ku yi da sauri. Tarar makara GH₵ 500 ce, da GH₵ 10 na kowace rana. Ku kira {free} ku yi magana da GRA game da biyan haraji kaɗan-kaɗan.'] },
    'help/pay-safely/': { title: 'Ku biya lafiya', lede: 'Ku san wanda kuke hulɗa da shi, kuma kada ku taɓa biya ba tare da rasiti ba.', body: [
      { h: 'Ku duba mutumin' }, 'Ma’aikatan GRA suna sanye da alamar suna, kuma suna da katin shaida. Ku ce su nuna muku. Idan ba ku tabbata ba, kada ku biya. Ku kira {free}.',
      { h: 'Ku duba yadda kuke biya' }, { list: ['Ku biya a portal, ta *222#, a banki ko a ofishin GRA.', 'Kada ku tura kuɗi zuwa lambar wayar wani mutum.', 'Ku karɓi rasiti na kowane biya.', 'Kada ku gaya wa kowa password ɗinku, ko lambar sirri da ta zo wayarku.'] },
      { h: 'Idan wani ya nemi cin hanci' }, 'Kada ku biya, kuma kada ku ba da shi. Ku nemi ganin shugabansa. Sannan ku kai rahoto.', { rows: [['Ku rubuta', 'Sunan da ke jikin alamar, wurin, ranar da abin da aka faɗa'], ['Ku ajiye', 'Duk saƙonni, rasitai da lambobin waya']] }, 'Ku kira {free}, ku aika saƙon WhatsApp zuwa {wa1}, ko ku rubuta imel zuwa {care}.',
      { notice: 'Laifi ne', text: 'Wanda yake karɓar haraji ba tare da izini ba, ana iya sa shi ya biya kuɗin sau biyu.' }, 'Ma’aikata ba su kula da ku da kyau ba? [Ku faɗa mana (da Turanci)](../help/complaint/).'] },
    'contact/': { title: 'Tuntuɓe mu', lede: 'Kiran babbar lambar kyauta ne.', body: [
      { contact: 'Ghana Revenue Authority', visit: 'Inda muke' }, 'Ofishin a rufe yake a ranakun hutu na ƙasa. Wasiƙa tana zuwa {post}.', { h: 'WhatsApp' }, 'Ku aika saƙo zuwa {wa1} ko {wa2}.', { h: 'Taimako game da portal' }, 'Ku kira {desk1} ko {desk2}.',
      { h: 'Ku zo ofis' }, '[Nemo ofis mafi kusa da ku (da Turanci)](../offices/).', { h: 'Wani abu bai tafi daidai ba' }, '[Ku faɗa mana (da Turanci)](../help/complaint/), ko [ku kai rahoton wanda ya nemi cin hanci](help/pay-safely/).'] },
    'cookies/': { title: 'Cookie', lede: 'Cookie ƙaramin fayil ne da gidan yanar gizo yake adanawa a wayarku ko kwamfutarku.', body: [] },
    'privacy/': { title: 'Bayananku', lede: 'Kuna iya amfani da wannan gidan yanar gizo ba tare da faɗin ko ku wane ne ba.', body: [
      { h: 'Abin da muke karɓa' }, 'Ba kwa buƙatar account a nan. Ba mu amfani da cookie na talla, kuma ba mu bin ku zuwa wasu gidajen yanar gizo.', { rows: [['Idan kuka faɗi ko shafi ya taimaka', '"Eh" ko "A’a" kawai'], ['Idan kuka zaɓi cookie', 'Amsarku, kuma a wayarku ko kwamfutarku take']] }, 'Duba [cookie da muke amfani da su](cookies/).',
      { h: 'Bayanan harajinku' }, 'Wannan gidan yanar gizo ba ya taɓa tambayar lambar Ghana Card, TIN ko kuɗi. A GRA portal kaɗai za ku ba da waɗannan.',
      { h: 'Haƙƙinku' }, 'Data Protection Act, 2012 (Act 843) tana kare bayananku. Idan kuna so ku tambayi abin da GRA ta sani game da ku, ku rubuta zuwa {email}. Idan amsar ba ta gamsar da ku ba, kuna iya kai ƙara ga Data Protection Commission.'] },
    'accessibility/': { title: '', lede: '', body: ['Takardu da dokoki fayiloli ne daga gra.gov.gh. Wasu suna da wahala ga na’urar karanta allo. Ku tambaye mu idan kuna buƙatar su ta wata hanya.'] },
    'thanks/': { title: '', lede: '', body: [{ go: 'Koma shafin farko', href: '' }] },
  },
};
