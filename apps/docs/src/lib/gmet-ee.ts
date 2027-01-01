// The Ewe words for the Ghana Meteorological Agency. They have the same parts as gmet-tw.ts.
// A first draft. A fluent speaker has to check every line before it is published.
import type { GmetText } from './gmet-tw';
export const ee: GmetText = {
  country: 'Ghana Dukɔ',
  english: '(le Eŋlisigbe me)',
  nav: { warnings: 'Nuxlɔ̃ame', prepare: 'Dzra ɖokuiwò ɖo', seasons: 'Tsidzaɣi', farming: 'Agbledede', contact: 'Ƒo nu kpli mí', privacy: 'Ŋuwò nyawo', cookies: 'Cookie', accessibility: 'Zazã na amesiame' },
  columns: { safe: 'Kpɔ ɖokuiwò ta', seasons: 'Tsidzadza kple agbledede', english: 'Le Eŋlisigbe me' },
  inEnglish: { forecast: 'Egbe ƒe yame nɔnɔme', sea: 'Ƒudzi ƒe yame nɔnɔme', lake: 'Volta Lake', climate: 'Ghana ƒe yame nɔnɔme', data: 'Yame nɔnɔme ŋuti data', about: 'Mía ŋuti nyawo' },
  months: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
  home: {
    title: 'Nya yame nɔnɔme, eye nàkpɔ ɖokuiwò ta', lede: 'Kpɔ nusi nuxlɔ̃amewo fia, kple nusi nàwɔ hafi tsidzadza, tsiɖɔɖɔ alo dzoxɔxɔ nava.', today: 'Kpɔ egbe ƒe yame nɔnɔme (le Eŋlisigbe me)', colours: 'Nusi amadedewo fia',
    heat: 'Dzoxɔxɔ kple vuvɔ', date: 'Esia ku ɖe {date} ŋu.', ended: 'Ŋkeke ma va yi', endedText: 'Mègazãe tsɔ wɔ ɖoɖo o. [Kpɔ yeyea (le Eŋlisigbe me)]({live}).',
    map: 'Ghana ƒe anyigbatata si woma ɖe akpa ene me: dziehe, titina, ave kple ƒuta.', low: 'Esi bɔbɔ wu', high: 'esi kɔ wu', key: 'Zã ƒe vuvɔ kple ŋkeke ƒe dzoxɔxɔ. Afi si gold ƒe amadedea sẽ le la, afi mae xɔa dzo wu.',
    live: 'Nuxlɔ̃ame ate ŋu ava ɣesiaɣi.', liveLink: 'Kpɔe ɖa be nuxlɔ̃ame aɖe li fifia (le Eŋlisigbe me)',
    year: 'Yame nɔnɔme le ƒea me', yearLink: 'Nya bubuwo tso tsidzaɣi ŋu', phone: 'Xɔ yame nɔnɔme ŋuti nyawo le wò fon dzi', phoneText: 'Míedaa yame nɔnɔme ŋuti nyawo ɖe míaƒe WhatsApp channel dzi. Wole Eŋlisigbe me.', follow: 'Dze mía yome le WhatsApp dzi', photo: 'Amewo le tsitre ɖe xɔ si me wokpɔa yame nɔnɔme le la me, le screen gã siwo dzi anyigbatatawo le la ŋgɔ.',
  },
  zones: { north: 'Dziehe', transition: 'Titina', forest: 'Ave', coast: 'Ƒuta' },
  year: [{ name: 'Dziehe ƒe tsidzaɣi', when: 'May vaseɖe October' }, { name: 'Anyiehe ƒe tsidzaɣi gãtɔ', when: 'March vaseɖe July' }, { name: 'Anyiehe ƒe tsidzaɣi suetɔ', when: 'September vaseɖe November' }, { name: 'Pepiɣi', when: 'November ƒe nuwuwu vaseɖe March' }],
  warnings: {
    title: 'Nuxlɔ̃ame', lede: 'Amadedea fia alesi gbegbe afɔkua lolo.', always: 'Nuxlɔ̃ame ate ŋu ava ɣesiaɣi. Kpɔ axa yeyea ɣesiaɣi. Ele Eŋlisigbe me.', live: 'Kpɔ nuxlɔ̃ame siwo li fifia',
    colours: 'Nusi amadedewo fia', levels: [['Dzĩ: wɔ nane enumake', 'Afɔku gã aɖe. Wɔ nane be nànɔ dedie.'], ['Orange: dzra ɖokuiwò ɖo', 'Afɔku sesẽ. Dzra ɖokuiwò ɖo.'], ['Yellow: kpɔ nyuie', 'Afɔku vi aɖe. Yi edzi nànɔ yame nɔnɔme ŋuti nyawo kpɔm.'], ['Gbemu: afɔkua sue', 'Yame nɔnɔmea ƒe afɔku mesɔ gbɔ o.']],
    call: 'Amesi nàƒo ka na', callText: 'Ne ame aɖe le afɔku me la, ƒo ka na [112](tel:112).', nadmo: 'NADMO, dɔwɔƒe si kpena ɖe amewo ŋu le afɔkuɣi', nadmo2: 'NADMO, xexlẽdzesi evelia', ready: 'Dzra ɖokuiwò ɖo ɖe yame nɔnɔme vɔ̃ ŋu',
  },
  prepare: {
    title: 'Dzra ɖokuiwò ɖo ɖe yame nɔnɔme vɔ̃ ŋu', lede: 'Nu sue aɖewo wɔwɔ ate ŋu akpɔ wò kple wò ƒome ta.', danger: 'Ne ame aɖe le afɔku me', dangerText: 'Ƒo ka na [112](tel:112). Àte ŋu aƒo ka na NADMO hã le {nadmo}.', more: 'Kpɔ esiawo hã', photo: 'Lilikpo yibɔwo do ɖe ʋuwo tame le du aɖe me.', caption: 'Ahom aɖe le Ghana.',
    hazards: {
      harmattan: { label: 'Pepi', text: 'Ʋuʋudedi, ya ƒuƒu kple zã vuvɔ.', lede: 'Ya ƒuƒu si me ʋuʋudedi le la ƒona tso November ƒe nuwuwu vaseɖe March.', parts: [
        { title: 'Nusi nàwɔ', text: [], list: ['No tsi wu alesi nènona tsã.', 'Do nose mask ne ʋuʋudedi sɔ gbɔ.', 'Do awu tsɛwo le ŋkeke me, eye nàdo awu titriwo le zã me.', 'Si wò ʋu ƒe akaɖiwo ŋdi kanya kple zã me.', 'Mègatɔ dzo gbeɖuɖɔ le gota o.'] },
        { title: 'Kpɔ wò lãmesẽ ta', text: ['Meningitis ƒe afɔku lolo wu le dziehe le ƒuƒuɣi.', 'Ne ŋudza le asiwò, eye ta le vewòm vevie alo wò kɔ sẽ la, yi kɔdzi kaba.'], list: [] }] },
      storms: { label: 'Ahom kple tsidzadza sesẽ', text: 'Afi si nàbe ɖo, kple alesi nàku ʋui.', lede: 'Ahom ate ŋu ahe ya sesẽ, dzikedzo kple tsidzadza sesẽ vɛ le ɣeyiɣi kpui aɖe me.', parts: [
        { title: 'Ne èle gota', text: [], list: ['Mègabe ɖe ati te, alo ɖe xɔ si mesẽ o la xa o.', 'Kpɔ nyuie le ati kple nu siwo ate ŋu adze anyi la ŋu.', 'Ne tsi ɖɔna le afi si nèle la, nɔ klalo nàdzo.'] },
        { title: 'Ne èle ʋu kum', text: [], list: ['Ku ʋua blewu.', 'Si wò ʋu ƒe akaɖiwo.', 'Ƒo asa na mɔ siwo dzi tsi ɖɔ le, kple tɔdzisasrã siwo bɔbɔ.'] }] },
      floods: { label: 'Tsiɖɔɖɔ', text: 'Hafi tsi nadza, ne tsi le ɖɔɖɔm, kple emegbe.', lede: 'Tsi ate ŋu aɖɔ kaba le tsidzadza sesẽ megbe, vevietɔ le afi si tsimɔwo xe le.', parts: [
        { title: 'Hafi tsidzaɣi naɖo', text: [], list: ['Ɖe gbeɖuɖɔ le tsimɔ siwo te ɖe wò aƒe ŋu la me.', 'Nya mɔ si dzi nàto adzo dedie.', 'Ne èle afi si bɔbɔ alo te ɖe Volta ŋu la, ɖo to NADMO ƒe aɖaŋuɖoɖo.'] },
        { title: 'Ne tsi le ɖɔɖɔm', text: [], list: ['Yi teƒe kɔkɔ.', 'Mègaku ʋu to tsiɖɔɖɔ me gbeɖe o.', 'Wɔ nusi NADMO gblɔ na wò.'] },
        { title: 'Le tsiɖɔɖɔ megbe', text: [], list: ['No tsi dzadzɛ ko.', 'Mlɔ mosquito net si ŋu atike le la te.', 'Ne ŋudza alo mitsinya le asiwò la, yi kɔdzi.'] }] },
      heat: { label: 'Dzoxɔxɔ', text: 'Alesi nànɔ dedie ne dzo le xɔxɔm.', lede: 'Dzo xɔna wu tso February vaseɖe April, vevietɔ le dziehe.', parts: [
        { title: 'Nusi nàwɔ', text: [], list: ['No tsi geɖe.', 'Mègawɔ dɔ sesẽ le gota ne ɣe le sesẽm o.', 'Kpɔ ame tsitsiwo, ɖevi suewo kple dɔnɔwo ɖa.', 'Mègagblẽ tsi o. Tsi ate ŋu avɔ le ɣeyiɣi sia me.'] }] },
    },
  },
  seasons: { title: 'Tsidzaɣi', lede: 'Tsidzaɣi ɖeka le dziehe. Eve le anyiehe.', usual: 'Esiawoe nye ɣeyiɣi siwo tsi dzana zi geɖe. Mefia nusi adzɔ le ƒe sia me o.', stop: 'Tsi ate ŋu atɔ ŋkeke aɖewo le tsidzaɣia titina hafi adza ake.', weeks: '[Kwasiɖa siwo me tsi dzea egɔme kple esiwo me wòwua enu (le Eŋlisigbe me)](../seasons/)', farm: 'Ne agbledelae nènye la, kpɔ [ɣeyiɣi si nàƒã nu](farming/).' },
  farming: {
    title: 'Yame nɔnɔme na agbledelawo', lede: 'Na yame nɔnɔme nakpe ɖe ŋuwò nàtia nusi nàƒã, kple ɣeyiɣi si nàƒãe.',
    plant: 'Ɣeyiɣi si nàƒã nu', plantList: ['January kple February ƒe tsidzadza mefia be tsidzaɣia dze egɔme o.', 'Lala vaseɖe esime tsi adza edziedzi hafi nàƒã nu.', 'Kpɔ [ɣeyiɣi si tsi dzana](seasons/) le wò nutome.', 'Bia agbledede ŋuti aɖaŋuɖola (extension officer) nuku siwo sɔ.'],
    dry: 'Ne ɖewohĩ tsi madza nyuie o', dryList: ['Ƒã nusi tsina kaba, alo nusi mehiã tsi geɖe o.', 'Dzra tsidzatsi ɖo.', 'De tsi agblea me, ne àte ŋui.', 'Kpɔe ɖa be armyworm le wò nukuwo ŋu.', 'Mègatɔ dzo gbe o.'],
    bulletin: 'Ŋkeke ewo ɖe sia ɖe ƒe nyatakaka', bulletinText: 'Le ŋkeke ewo ɖe sia ɖe megbe la, míeŋlɔa nu tso tsidzadza kple dzoxɔxɔ ŋu na agbledelawo. [Kpɔ yeyetɔ (le Eŋlisigbe me)]({live}).',
  },
  contact: { title: 'Ƒo nu kpli mí', lede: 'Ne èdi egbe ƒe yame nɔnɔme la, kpɔ nyatakakadzraɖoƒea gbã. Ewɔa kaba wu kaƒoƒo.', office: 'Dɔwɔƒegã', address: 'Address', before: 'Ƒo ka hafi nàva, be nànya ne míeʋu.', whatsapp: 'Àte ŋu aŋlɔ WhatsApp na mí le {phone}. Alo [dze míaƒe WhatsApp channel yome]({channel}).', team: 'Ame siwo nàƒo ka na', forecasts: 'Egbe ƒe yame nɔnɔme', data: 'Yame nɔnɔme ŋuti data', sea: 'Ƒu kple Volta Lake', press: 'Nyadzɔdzɔgblɔlawo', danger: 'Ɖe ame aɖe le afɔku mea?', dangerText: 'Menye míawoe ɖea ame tso afɔku me o. Ƒo ka na [112](tel:112).' },
  cookies: 'Cookie nye file sue si nyatakakadzraɖoƒe dzrana ɖo ɖe wò fon alo kɔmpiuta dzi.',
  privacy: {
    title: 'Ŋuwò nyawo', lede: 'Nusi nyatakakadzraɖoƒe sia xɔna, kple nusita.', collect: 'Nusi míexɔna', collectText: ['Mehiã account hafi nàxlẽ nyatakakadzraɖoƒe sia o. Míezãa cookie tsɔ ɖea boblo o.', 'Kpɔ [cookie siwo míezãna](cookies/).'],
    ask: 'Ne èbia data', askText: 'Èna wò ŋkɔ kple alesi míake ɖe ŋuwò, be míate ŋu aɖo eŋu na wò. Mèwɔa esia le nyatakakadzraɖoƒe sia dzi o.', rights: 'Wò gomenɔamesiwo', rightsText: 'Data Protection Act, 2012 (Act 843) ɖe mɔ na wò be nàbia nusi míenya tso ŋuwò, eye nàna míaɖɔe ɖo. Ŋlɔ nya na {email}.',
  },
  pdf: 'Yame nɔnɔme ŋuti agbalẽwo nye PDF, eye aɖewo nye foto ko. Ɖewohĩ asesẽ na screen reader. Ƒo ka na mí ne èhiã kpekpeɖeŋu.',
  back: 'Trɔ yi aƒeme',
};
