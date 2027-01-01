// The GRA website in Ewe. A first draft: a fluent speaker, and someone who knows tax, have to check it before it is published.
import type { tw } from './gra-tw';
export const ee: typeof tw = {
  hours: { 'Monday to Friday, 8am to 5pm': 'Dzoɖa va ɖo Fiɖa, 8am va ɖo 5pm' },
  menu: { tax: 'Adzɔ', tin: 'Xɔ wò adzɔxexlẽme', file: 'Gblɔ wò ga eye nàxe adzɔ', safe: 'Xe adzɔ dedie', contact: 'Ƒo ka na mí', english: 'Le Eŋlisigbe me', dates: 'Ŋkeke siwo wòle be nàɖo ŋku edzi', offices: 'Ɔfiswo', customs: 'Customs', complaint: 'Gblɔ kuxi aɖe', privacy: 'Wò nyatakakawo', cookies: 'Cookie', access: 'Zazã na amesiame' },
  home: {
    h1: 'Nya adzɔ si wòle be nàxe, kple ɣekaɣi', lede: 'Gblɔ ga si nèkpɔ, xe wò adzɔ, eye nàkpɔ kpekpeɖeŋu le teƒe ɖeka.', go: 'Gblɔ wò ga eye nàxe adzɔ', account: 'Ʋu wò account le Internet dzi (le Eŋlisigbe me)',
    due: { title: 'Ŋkeke siwo wòle be nàɖo ŋku edzi', items: [['15', 'Ɣleti ɖesiaɖe', 'PAYE kple withholding tax', '../taxes/paye/'], ['Nuwuwu', 'Ɣleti ɖesiaɖe ƒe dɔwɔŋkeke mamlɛtɔ', 'VAT', '../taxes/vat/'], ['15', 'January, April, July kple October', 'Ʋu siwo kɔa amewo ƒe adzɔ, kple tax stamp', '../taxes/vehicle/'], ['30', 'April', 'Wò ƒe sia ƒe agbalẽ (tax return)', 'file/']], more: 'Ƒea me ŋkekeawo katã (le Eŋlisigbe me)' },
    who: { title: 'Di wò adzɔ (le Eŋlisigbe me)', items: [['Mewɔa dɔ na ame aɖe', '../taxes/paye/'], ['Mewɔa nye ŋutɔ nye dɔ', '../taxes/self-employed/'], ['Company le asinye', '../taxes/company/'], ['Metsɔa xɔ alo fiase haya', '../taxes/rent/'], ['Mekua taxi, trotro alo lɔri', '../taxes/vehicle/'], ['Mele adzɔnuwo tsɔm va Ghana', '../customs/']] },
    pay: { title: 'Màxe adzɔ ɖe GH₵ 588 gbãtɔ ta le ɣleti ɖesiaɖe me o', text: 'Le ema megbe la, adzɔa dzina ɖe edzi vivivi. Èxea akpa ɖesiaɖe ƒe adzɔ ɖe ga si le akpa ma me ko ta. Ne ga la wu GH₵ 50,000 le ɣleti ɖeka me la, adzɔa nye 35%.', free: 'Adzɔ aɖeke meli o', upTo: 'Vaseɖe', go: 'Bu wò fetu ƒe adzɔ (le Eŋlisigbe me)' },
    safe: { title: 'Xe na GRA, ke menye na ame aɖe o', text: 'To portal la, *222#, gadzraɖoƒe alo GRA ɔfis dzi, eye nàxɔ risiti ɣesiaɣi. Mèka ɖe dɔwɔla aɖe dzi oa? Ƒo ka na [0800 900 110](tel:0800900110). Femaxee wònye.', go: 'Alesi nàxe adzɔ dedie' }, contact: 'Ƒo nu kple GRA', visit: 'Afisi míele',
  },
  pages: {
    'register/': { title: 'Xɔ wò adzɔxexlẽme', lede: 'Wò Ghana Card xexlẽme enye wò adzɔxexlẽme. Ne kaadia le asiwò la, ekema xexlẽmea le asiwò xoxo.', body: [
      { rows: [['Fe', 'Femaxee'], ['Nusi nèhiã', 'Ghana Card'], ['Ameka hiãe', 'Amesiame si kpɔa ga le Ghana']] },
      { h: 'Ne Ghana Card le asiwò' }, { steps: [['Ʋu wò account', 'Zã xexlẽme si le wò kaadi dzi le GRA portal la dzi. [Alesi nàwɔe (le Eŋlisigbe me)](../file/account/).'], ['Tia adzɔ siwo nèxena', 'Ame yeyewo biaa adzɔ siwo ku ɖe wo ŋu, abe income tax ene. Àte ŋu awɔe le ɔfis hã.'], ['Gblɔ wò ga eye nàxe fe', 'Ne GRA tsɔ adzɔawo kpe ɖe wò account ŋu la, àte ŋu awɔ wo katã le Internet dzi.']] }, { go: 'Yi GRA portal la dzi (le Eŋlisigbe me)', href: '{portal}', large: true },
      { h: 'Ne Ghana Card mele asiwò o' }, 'Xɔe le National Identification Authority gbɔ. Teƒe aɖewo le GRA ɔfis aɖewo siwo nàte ŋu aŋlɔ ŋkɔ le. Ƒo ka na {free} gbã, be nàkpɔe ɖa be woʋu hã.', 'Ne ètso dukɔ bubu me eye nèle Ghana la, èhiã non-citizen Ghana Card.',
      { h: 'Ne TIN xoxo le asiwò' }, 'Ele be woatsɔ TIN xoxoa akpe ɖe wò Ghana Card ŋu. Tsɔ wo ame eve la yi GRA ɔfis ɖesiaɖe. Ne TIN geɖe le asiwò la, tsɔ wo katã yi.',
      { h: 'Afisi nàhiã xexlẽmea le' }, { list: ['Ne èle account ʋum le gadzraɖoƒe', 'Ne èle dɔwɔƒe, ʋu alo anyigba ŋlɔm', 'Ne èle passport alo driver\'s licence xɔm', 'Ne èle adzɔnuwo xɔm le melidzeƒe alo yameʋudzeƒe'] }] },
    'file/': { title: 'Gblɔ wò ga eye nàxe adzɔ', lede: 'Tax return nye agbalẽ si fiaa ga si nèkpɔ la GRA. Tsɔ ƒe si va yi tɔ ɖo ɖa hafi 30 April nava yi.', body: [
      { go: 'Wɔe le GRA portal la dzi (le Eŋlisigbe me)', href: '{portal}', large: true },
      { h: 'Ameka wòle be wòawɔe' }, { list: ['Èkpɔa ga tso afi sia afi, abe dɔ, asitsatsa alo xɔ si nètsɔ haya ene.', 'Dɔwɔƒe si ŋkɔ woŋlɔ le asiwò, wò ɖeka alo wò kple ame bubuwo.', 'Èkpɔa company, trust alo dziɖuɖu ƒe dɔwɔƒe dzi.'] }, 'Wò dɔtɔ ɖoa wò fetu ƒe PAYE ɖe GRA ɣleti sia ɣleti. Wò ŋutɔ wò agbalẽ ƒoa wò ga katã nu ƒu, eye wònana nète ŋu bia be woaɖe adzɔa dzi akpɔtɔ, alo woagbugbɔ ga aɖe na wò.',
      { h: 'Alesi nàwɔe le Internet dzi' }, { steps: [['Ge ɖe wò account me', 'Account hiã. [Ʋu ɖeka (le Eŋlisigbe me)](../file/account/) ne enye wò zi gbãtɔ.'], ['Ʋu agbalẽa', 'GRA ŋlɔa nu ɖe akpa aɖewo na wò. Kpɔ wo katã nyuie hafi nàyi edzi.'], ['Tsɔ wò agbalẽwo kpe ɖe eŋu', 'Tsɔ withholding certificate kple kpeɖodzi bubuwo de eme abe PDF alo CSV ene.'], ['Ðoe ɖa', 'Àkpɔ gbedasi si gblɔ be GRA xɔe. Dzrae ɖo.'], ['Xe fe', 'Xe nusi nènyi la gbe ma gbe.']] },
      { h: 'Mɔ siwo dzi nàto axe fe' }, { list: ['Mobile money alo bank card, le portal la dzi', '*222#, le fon ɖesiaɖe dzi. Intanɛt mehiã o', 'Gadzraɖoƒe'] }, 'Ne èxea adzɔ bɔbɔe si li na dɔwɔƒe suewo la, ƒo *880#.',
      { h: 'Ne èdi be yeawɔe le agbalẽ dzi' }, '[Xɔ agbalẽa (le Eŋlisigbe me)](../forms/), ŋlɔ nu ɖe eme, de asi ete, eye nàtsɔe ayi [ɔfis si te ɖe ŋuwò (le Eŋlisigbe me)](../offices/). Dɔwɔlawo akpe ɖe ŋuwò.',
      { h: 'Ne ètsi megbe' }, 'Wɔe kaba. Tohehe si nàxe ɖe megbetsitsi ta la nye GH₵ 500, kpakple GH₵ 10 ɖe ŋkeke ɖesiaɖe ta. Ƒo ka na {free} eye nàƒo nu kple GRA tso adzɔa xexe vivivi ŋu.'] },
    'help/pay-safely/': { title: 'Xe adzɔ dedie', lede: 'Nya ame si nèle nu wɔm kplii, eye mègaxe fe gbeɖe risiti manɔmee o.', body: [
      { h: 'Lé ŋku ɖe amea ŋu' }, 'GRA dɔwɔlawo dea ŋkɔ tag eye ID kaadi nɔa wo si. Bia wo be woafia wo wò. Ne mèka ɖe edzi o la, mègaxe naneke o. Ƒo ka na {free}.',
      { h: 'Lé ŋku ɖe alesi nèxea fee ŋu' }, { list: ['Xe fe le portal la dzi, to *222# dzi, le gadzraɖoƒe alo GRA ɔfis.', 'Mègaɖo ga ɖe ame aɖe ŋutɔ ƒe fon xexlẽme dzi o.', 'Xɔ risiti ɖe fexexe ɖesiaɖe ta.', 'Mègafia wò password, alo kood si va wò fon dzi, ame aɖeke o.'] },
      { h: 'Ne ame aɖe bia zãnu (bribe)' }, 'Mègaxee o, eye mègatsɔe na ame aɖeke o. Bia be yeakpɔ eƒe amegã. Emegbe nàgblɔe na mí.', { rows: [['Ŋlɔ esiawo ɖi', 'Ŋkɔ si le tag la dzi, teƒea, ŋkekea kple nya si wogblɔ'], ['Dzra esiawo ɖo', 'Gbedasiwo, risitiwo kple fon xexlẽmewo']] }, 'Ƒo ka na {free}, ɖo WhatsApp gbedasi ɖe {wa1}, alo ŋlɔ email na {care}.',
      { notice: 'Etsi tre ɖe se la ŋu', text: 'Ame si xɔa adzɔ evɔ mɔnukpɔkpɔ mele esi o la, woate ŋu ana wòaxe ga la teƒe eve.' }, 'Ðe dɔwɔlawo mewɔ dɔ na wò nyuie oa? [Gblɔe (le Eŋlisigbe me)](../help/complaint/).'] },
    'contact/': { title: 'Ƒo ka na mí', lede: 'Ne èƒo ka na xexlẽme vevitɔ la, màxe naneke o.', body: [
      { contact: 'Ghana Revenue Authority', visit: 'Afisi míele' }, 'Ɔfis la nɔa tutu le dukɔa ƒe mɔkekewo dzi. Lɛta yia {post}.', { h: 'WhatsApp' }, 'Ðo gbedasi ɖe {wa1} alo {wa2}.', { h: 'Kpekpeɖeŋu le portal la ŋu' }, 'Ƒo ka na {desk1} alo {desk2}.',
      { h: 'Va ɔfis la' }, '[Di ɔfis si te ɖe ŋuwò (le Eŋlisigbe me)](../offices/).', { h: 'Nane meyi nyuie o' }, '[Gblɔe (le Eŋlisigbe me)](../help/complaint/), alo [gblɔ ame si bia zãnu ŋu nya](help/pay-safely/).'] },
    'cookies/': { title: 'Cookie', lede: 'Cookie nye fael sue si nyatakakadzraɖoƒe dzrana ɖo ɖe wò fon alo kɔmpiuta dzi.', body: [] },
    'privacy/': { title: 'Wò nyatakakawo', lede: 'Àte ŋu azã nyatakakadzraɖoƒe sia evɔ màgblɔ ame si nènye o.', body: [
      { h: 'Nusi míexɔna' }, 'Account mehiã le afisia o. Míezãa cookie tsɔ ɖea boblododo fiana wò o, eye míekplɔa wò ɖo yia nyatakakadzraɖoƒe bubuwo dzi o.', { rows: [['Ne ègblɔ be axa aɖe kpe ɖe ŋuwò', '"Ẽ" alo "Ao" ko'], ['Ne ètia cookie', 'Wò ŋuɖoɖo, eye wòle wò ŋutɔ wò fon alo kɔmpiuta dzi']] }, 'Kpɔ [cookie siwo míezãna](cookies/).',
      { h: 'Wò adzɔ ŋuti nyatakakawo' }, 'Nyatakakadzraɖoƒe sia mebiaa wò Ghana Card xexlẽme, TIN alo ga gbeɖe o. GRA portal la dzi koe nàtsɔ nyatakaka mawo ana le.',
      { h: 'Wò gomenɔamesi' }, 'Data Protection Act, 2012 (Act 843) kpɔa wò nyatakakawo ta. Ne èdi be yeabia nusi GRA nya tso ŋuwò la, ŋlɔ nya na {email}. Ne ŋuɖoɖoa medze ŋuwò o la, àte ŋu agblɔe na Data Protection Commission.'] },
    'accessibility/': { title: '', lede: '', body: ['Agbalẽawo kple seawo nye fael siwo tso gra.gov.gh. Ðewo sesẽna na screen reader. Bia mí ne èhiã wo le mɔ bubu nu.'] },
    'thanks/': { title: '', lede: '', body: [{ go: 'Trɔ yi aƒeme', href: '' }] },
  },
};
