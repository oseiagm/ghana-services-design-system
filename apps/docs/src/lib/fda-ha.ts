// The FDA website in Hausa. A first draft: a fluent speaker, and someone who knows health and medicine, have to check it before it is published.
import type { tw } from './fda-tw';
export const ha: typeof tw = {
  hours: { 'Monday to Friday, 8am to 4:30pm': 'Litinin zuwa Juma’a, 8am zuwa 4:30pm' },
  menu: { check: 'Duba kaya', report: 'Kai rahoton matsala', register: 'Yi wa kaya rajista', contact: 'Tuntuɓe mu', english: 'Da Turanci', alerts: 'Gargaɗi', offices: 'Ofisoshi', about: 'Game da FDA', fees: 'Kuɗin da za a biya', times: 'Tsawon lokaci' },
  home: {
    h1: 'An yi wa kayan rajista? Ku duba kafin ku saya',
    lede: 'Ku nemi abinci, magani, kayan kwalliya ko na’urar lafiya a rajistar FDA. Idan wani abu na jabu ne, ko ya sa wani rashin lafiya, ku gaya wa FDA.',
    go: 'Duba kaya', note: 'Shafi na gaba yana buɗe rajistar FDA.', alerts: 'Gargaɗi (da Turanci)',
    danger: { title: 'Kun yi amfani da wani abu kuma ba ku jin daɗi? Ku nemi taimakon likita yanzu', text: 'Ku kira 112, ko ku je asibiti. Ku gaya musu abin da kuka yi amfani da shi. Sannan ku gaya wa FDA.', go: 'Yadda ake kai rahoto' },
    ledger: { title: 'Sababbin gargaɗi', undated: '', more: 'Duk gargaɗi' },
    types: { title: 'Kayan da FDA ke yi wa rajista', time: 'Sabon kaya yana ɗaukar', items: [['Abinci', 'Abinci da abin sha da aka shirya a marufi.', 'Kwanakin aiki 30'], ['Magunguna', 'Magungunan mutane, na dabbobi da na gargajiya.', 'Watanni 3 zuwa 6'], ['Kayan kwalliya da sinadaran gida (household chemicals)', 'Abin da kuke shafawa a jiki, ko kuke tsaftace gida da shi.', 'Watanni 1 zuwa 6'], ['Na’urorin lafiya', 'Kayan aiki na kula da marasa lafiya.', 'Watanni 6']], more: 'Tsawon lokacin kowane aiki (da Turanci)' },
    report: { title: 'Akwai matsala da wani kaya?', text: 'Ku gaya wa FDA. Ba za a bayyana bayananku ga kowa ba.', ways: [['Magani ya sa wani rashin lafiya', 'Ku je Safety Watch, shafin FDA na kai rahoto.'], ['Kaya marar kyau ko na jabu', 'Ku cika FDA complaint form.'], ['Ku kira FDA hotline', 'Ku yi magana da FDA game da wani kaya.']], call: 'Kira', more: 'Yadda ake kai rahoto' },
    biz: { title: 'Kuna sayarwa ko shigo da kaya? Matakai uku', steps: [['Ku yi wa kayan rajista', 'Abinci: kwanakin aiki 30. Magani: watanni 3 zuwa 6.'], ['Ku karɓi licence na wurin aiki', 'Sabon licence: makonni 4. Food hygiene permit: wata 1.'], ['Ku karɓi import permit', 'Import permit: rana 1.']], more: 'Yadda ake yi wa kaya rajista (da Turanci)' },
    contact: 'Ku yi magana da FDA', visit: 'Inda muke',
  },
  pages: {
    'check/': { title: 'Duba kaya', lede: 'Ku nemi abinci, magani, kayan kwalliya ko na’urar lafiya a rajistar FDA, kafin ku saya ko ku yi amfani da su.', body: [
      { notice: 'Kun yi amfani da wani abu kuma ba ku jin daɗi? Ku nemi taimakon likita yanzu', text: 'Ku kira 112, ko ku je asibiti. Ku gaya musu abin da kuka yi amfani da shi. Sannan [ku kai rahoton kayan](report/).', kind: 'danger' },
      { go: 'Je rajistar FDA (da Turanci)', href: '{register}', large: true }, 'A shafin da zai buɗe, ku zaɓi link na rajistar.',
      { h: 'Abin da za ku iya dubawa' }, { list: ['Abinci da abin sha', 'Magungunan mutane, na dabbobi da na gargajiya', 'Vaccine', 'Kayan kwalliya da sinadaran gida', 'Na’urorin lafiya', 'Kayan taba'] },
      { h: 'Yadda ake dubawa' }, { steps: [['Ku karanta marufin', 'Ku duba sunan kayan, kamfanin da ya yi shi, lambar batch da ranar da zai lalace.'], ['Ku nema a rajistar', 'Ku rubuta sunan kayan. Idan ba ya ciki, wataƙila ba a yi masa rajista ba.'], ['Ku duba gargaɗi', 'Ku nemi lambar batch ɗinku a [shafin gargaɗi (da Turanci)](../alerts/).'], ['Idan ba ku da tabbas, ku tambaya', 'Ku kira {hotline}, ko ku rubuta zuwa {email}. [Nemo ofis (da Turanci)](../offices/).']] },
      { h: 'Ku duba marufin da kyau' }, 'Ku sayi magani a wuraren da aka ba izini kawai. Ku duba kwalin ko kwalbar da kyau, ko akwai abin da bai dace ba. [Kayan jabu (da Turanci)](../check/fake/).'] },
    'report/': { title: 'Kai rahoton magani ko kaya marar kyau', lede: 'Ku gaya wa FDA idan wani kaya ya sa wani rashin lafiya, bai yi aiki ba, ko yana kama da na jabu.', body: [
      { notice: 'Idan wani yana cikin haɗari, ku nemi taimakon likita yanzu', text: 'Ku kira 112, ko ku je asibiti. Ku gaya musu kayan da aka yi amfani da shi. Bayan haka, ku gaya wa FDA.', kind: 'danger' },
      { h: 'Magani ya sa wani rashin lafiya' }, 'Ku kai rahoto idan magani ko vaccine ya jawo matsala, idan magani bai yi aiki ba, ko idan an ba wani maganin da bai dace ba.',
      { list: ['A intanet: [Safety Watch (da Turanci)]({safety}).', 'A wayarku: Med Safety app, a Google Play ko App Store.', 'A takarda: [ku ɗauki form ɗin (da Turanci)]({adrForm}), ku cika, ku aika zuwa FDA, {post}. Kuna kuma iya rubutawa zuwa {safetyMail}.'] },
      'FDA ba za ta bayyana sunanku ko sunan mara lafiya ga kowa ba.',
      { h: 'Abin da za ku rubuta' }, { list: ['Shekarun mara lafiya, nauyinsa, namiji ko mace, da asibitin.', 'Abin da ya faru, ranar da ya fara, da ranar da ya tsaya.', 'Ko mara lafiya ya warke, bai warke ba tukuna, ko ba ku sani ba.', 'Sunan kayan, lambar batch, ranar da zai lalace, da kamfanin da ya yi shi.', 'Sauran magungunan da ya sha a watanni 3 da suka wuce.', 'Sunanku, da yadda za a same ku.'] },
      'Ku kai rahoto ko da ba ku da tabbas cewa kayan ne ya jawo matsalar, ko kuma ba ku da duk bayanan.',
      { h: 'Kaya marar kyau ko na jabu' }, { list: ['Ku cika FDA [complaint form (da Turanci)]({complaint}).', 'Ku kira FDA hotline a {hotline}.', 'Ku je ofishin FDA. [Nemo ofis (da Turanci)](../offices/).'] },
      'Ku gaya wa FDA waɗannan:', { list: ['Sunan kayan, da irin kayan.', 'Lambar batch.', 'Inda kuka saya, da ranar da kuka saya.', 'Ranar da aka yi shi, da ranar da zai lalace.', 'Sunan kamfanin da ya yi shi, da address ɗinsa.', 'Matsalar da kayan yake da ita.'] },
      { h: 'Idan har yanzu kuna da kayan' }, 'Ku daina amfani da shi. Ku kai shi ofishin FDA mafi kusa da ku. [Gargaɗi (da Turanci)](../alerts/).',
      { h: 'Abinci ya sa wani rashin lafiya' }, '[Ku gaya wa FDA (da Turanci)](../report/food-illness/).'] },
    'contact/': { title: 'Tuntuɓe mu', lede: 'Ku kira FDA, ko ku rubuta mata.', body: [
      { contact: 'Food and Drugs Authority', visit: 'Inda muke' }, { h: 'Rahoto game da kaya' }, 'Ku kira {hotline}. [Yadda ake kai rahoto](report/).',
      { h: 'Ku je ofis ko ku rubuta wasiƙa' }, '[Nemo ofis mafi kusa da ku (da Turanci)](../offices/). Ku aika wasiƙa zuwa {post}.'] },
    'cookies/': { title: 'Cookie', lede: 'Cookie ƙaramin fayil ne da gidan yanar gizo yake ajiyewa a wayarku ko kwamfutarku.', body: [] },
    'privacy/': { title: 'Bayananku', lede: 'Kuna iya amfani da wannan gidan yanar gizo ba tare da faɗin ko ku wane ne ba.', body: [
      { h: 'Abin da muke karɓa' }, 'Ba ku buƙatar account a nan. Ba ma amfani da cookie na talla, kuma ba ma bin ku zuwa wasu gidajen yanar gizo.', { rows: [['Idan kuka faɗi ko shafi ya taimaka', '"Eh" ko "A’a" kawai'], ['Idan kuka zaɓi cookie', 'Amsarku, kuma a wayarku ko kwamfutarku take']] }, 'Duba [cookie da muke amfani da su](cookies/).',
      { h: 'Idan kuka kai rahoto' }, 'Wannan gidan yanar gizo ba ya taɓa tambayar lambar ID, password ko kuɗi. Kuna ba da bayanan ga FDA da kanta, a form ɗinta ko a Safety Watch.',
      { h: 'Haƙƙinku' }, 'Data Protection Act, 2012 (Act 843) yana kare bayananku. Idan kuna so ku tambayi abin da FDA ta sani game da ku, ku rubuta zuwa {email}. Idan amsar ba ta gamsar da ku ba, kuna iya kai ƙara ga Data Protection Commission.'] },
    'accessibility/': { title: '', lede: '', body: ['Form da takardun fayiloli ne daga fdaghana.gov.gh. Wasu suna da wahala ga na’urar karanta allo. Ku tambaye mu idan kuna buƙatar su ta wata hanya.'] },
    'thanks/': { title: '', lede: '', body: [{ go: 'Koma shafin farko', href: '' }] },
  },
};
