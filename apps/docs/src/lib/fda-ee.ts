// The FDA website in Ewe. A first draft: a fluent speaker, and someone who knows health and medicine, have to check it before it is published.
import type { tw } from './fda-tw';
export const ee: typeof tw = {
  hours: { 'Monday to Friday, 8am to 4:30pm': 'Dzoɖa va ɖo Fiɖa, 8am va ɖo 4:30pm' },
  menu: { check: 'Kpɔ nu aɖe', report: 'Gblɔ kuxi aɖe', register: 'Ŋlɔ nu aɖe ƒe ŋkɔ', contact: 'Ƒo ka na mí', english: 'Le Eŋlisigbe me', alerts: 'Nuxlɔ̃amewo', offices: 'Ɔfiswo', about: 'FDA ŋuti nyawo', fees: 'Ga si nàxe', times: 'Ɣeyiɣi si wòxɔna' },
  home: {
    h1: 'Ðe woŋlɔ nua ƒe ŋkɔa? Kpɔe ɖa hafi nàƒlee',
    lede: 'Di nuɖuɖu, atike, ŋutilãŋutinu alo dɔyɔmɔ̃ le FDA register la me. Ne nane nye alakpa, alo wòna ame aɖe dze dɔ la, gblɔe na FDA.',
    go: 'Kpɔ nu aɖe', note: 'Axa si kplɔe ɖo la ʋua FDA register la.', alerts: 'Nuxlɔ̃amewo (le Eŋlisigbe me)',
    danger: { title: 'Ðe nèzã nane eye mèle nyuie oa? Di dɔyɔyɔ fifia', text: 'Ƒo ka na 112, alo yi kliniki alo kɔdzi. Gblɔ nusi nèzã la na wo. Emegbe nàgblɔe na FDA.', go: 'Alesi nàgblɔe' },
    ledger: { title: 'Nuxlɔ̃ame yeyewo', undated: '', more: 'Nuxlɔ̃amewo katã' },
    types: { title: 'Nusiwo ƒe ŋkɔ FDA ŋlɔna', time: 'Nu yeye xɔna', items: [['Nuɖuɖu', 'Nuɖuɖu kple nunono siwo wobla.', 'Dɔwɔŋkeke 30'], ['Atike', 'Amegbetɔwo ƒe atike, lãwo ƒe atike kple amagbewo.', 'Ɣleti 3 va ɖo 6'], ['Ŋutilãŋutinuwo kple aƒemetikewo (household chemicals)', 'Nusi nèsina na ŋutilã, alo nèzãna tsɔ kɔa aƒe me ŋu.', 'Ɣleti 1 va ɖo 6'], ['Dɔyɔmɔ̃wo', 'Mɔ̃ kple nu siwo wozãna tsɔ kpɔa dɔnɔwo dzi.', 'Ɣleti 6']], more: 'Ɣeyiɣi si dɔ ɖesiaɖe xɔna (le Eŋlisigbe me)' },
    report: { title: 'Ðe kuxi le nane ŋua?', text: 'Gblɔe na FDA. Womagblɔ wò nyatakakawo na ame aɖeke o.', ways: [['Atike aɖe na ame aɖe dze dɔ', 'Yi Safety Watch dzi. Enye FDA ƒe nyatakakadzraɖoƒe si wogblɔa nya le.'], ['Nu si menyo o alo si nye alakpa', 'Ŋlɔ nu ɖe FDA complaint form la me.'], ['Ƒo ka na FDA hotline la', 'Ƒo nu kple FDA tso nane ŋu.']], call: 'Ƒo ka na', more: 'Alesi nàgblɔe' },
    biz: { title: 'Ðe nèle nu dzram alo nèle nuwo tsɔm tso duta vaa? Afɔɖeɖe etɔ̃', steps: [['Ŋlɔ nua ƒe ŋkɔ', 'Nuɖuɖu: dɔwɔŋkeke 30. Atike: ɣleti 3 va ɖo 6.'], ['Xɔ licence na wò dɔwɔƒe', 'Licence yeye: kwasiɖa 4. Food hygiene permit: ɣleti 1.'], ['Xɔ import permit', 'Import permit: ŋkeke 1.']], more: 'Alesi nàŋlɔ nu aɖe ƒe ŋkɔe (le Eŋlisigbe me)' },
    contact: 'Ƒo nu kple FDA', visit: 'Afisi míele',
  },
  pages: {
    'check/': { title: 'Kpɔ nu aɖe', lede: 'Di nuɖuɖu, atike, ŋutilãŋutinu alo dɔyɔmɔ̃ le FDA register la me, hafi nàƒlee alo nàzãe.', body: [
      { notice: 'Ðe nèzã nane eye mèle nyuie oa? Di dɔyɔyɔ fifia', text: 'Ƒo ka na 112, alo yi kliniki alo kɔdzi. Gblɔ nusi nèzã la na wo. Emegbe [nàgblɔ nua ŋuti nya](report/).', kind: 'danger' },
      { go: 'Yi FDA register la dzi (le Eŋlisigbe me)', href: '{register}', large: true }, 'Ne axa la ʋu la, tia link si yi register la dzi.',
      { h: 'Nusiwo nàte ŋu akpɔ' }, { list: ['Nuɖuɖu kple nunono', 'Amegbetɔwo ƒe atike, lãwo ƒe atike kple amagbewo', 'Vaccine', 'Ŋutilãŋutinuwo kple aƒemetikewo', 'Dɔyɔmɔ̃wo', 'Atamanuwo'] },
      { h: 'Alesi nàkpɔe' }, { steps: [['Xlẽ nusi le nua ŋu', 'Kpɔ nua ƒe ŋkɔ, amesiwo wɔe, batch xexlẽme kple ŋkeke si dzi wògblẽna.'], ['Di le register la me', 'Ŋlɔ nua ƒe ŋkɔ. Ne mele afima o la, ɖewohĩ womeŋlɔ eƒe ŋkɔ o.'], ['Kpɔ nuxlɔ̃ameawo', 'Di wò batch xexlẽme le [nuxlɔ̃ameawo me (le Eŋlisigbe me)](../alerts/).'], ['Ne mènya o la, bia', 'Ƒo ka na {hotline}, alo ŋlɔ nya na {email}. [Di ɔfis (le Eŋlisigbe me)](../offices/).']] },
      { h: 'Kpɔ nua ŋu nyuie' }, 'Ƒle atike le afisi wona mɔ le ko. Kpɔ aɖaka la alo atukpa la ŋu nyuie, be nane mesɔ o hã. [Nusiwo nye alakpa (le Eŋlisigbe me)](../check/fake/).'] },
    'report/': { title: 'Gblɔ atike alo nu vɔ̃ aɖe ŋuti nya', lede: 'Gblɔe na FDA ne nane na ame aɖe dze dɔ, mewɔ dɔ o, alo wòdze abe alakpa ene.', body: [
      { notice: 'Ne ame aɖe le afɔku me la, di dɔyɔyɔ fifia', text: 'Ƒo ka na 112, alo yi kliniki alo kɔdzi. Gblɔ nusi wòzã la na wo. Emegbe nàgblɔe na FDA.', kind: 'danger' },
      { h: 'Atike aɖe na ame aɖe dze dɔ' }, 'Gblɔe ne atike alo vaccine aɖe he kuxi vɛ, ne atike aɖe mewɔ dɔ o, alo ne wona atike si mesɔ o ame aɖe.',
      { list: ['Le Internet dzi: [Safety Watch (le Eŋlisigbe me)]({safety}).', 'Le wò fon dzi: Med Safety app la, le Google Play alo App Store.', 'Le agbalẽ dzi: [xɔ form la (le Eŋlisigbe me)]({adrForm}), ŋlɔ nu ɖe eme, eye nàɖoe ɖe FDA, {post}. Àte ŋu aŋlɔ nya na {safetyMail} hã.'] },
      'FDA magblɔ wò ŋkɔ alo dɔnɔa ƒe ŋkɔ na ame aɖeke o.',
      { h: 'Nusi nàŋlɔ' }, { list: ['Dɔnɔa ƒe ƒexɔxɔ, eƒe kpekpeme, ne ŋutsu alo nyɔnu wònye, kple kɔdzi la.', 'Nusi dzɔ, ŋkeke si dzi wòdze egɔme, kple ŋkeke si dzi wònu le.', 'Ne dɔnɔa haya, mehaya haɖe o, alo mènya o.', 'Nua ƒe ŋkɔ, batch xexlẽme, ŋkeke si dzi wògblẽna, kple amesiwo wɔe.', 'Atike bubu siwo wòzã le ɣleti 3 siwo va yi me.', 'Wò ŋkɔ, kple alesi woate ŋu aƒo nu kpli wò.'] },
      'Ne mènya be nuae he kuxia vɛ o, alo nyatakakawo katã mele asiwò o gɔ̃ hã la, gblɔe.',
      { h: 'Nu si menyo o alo si nye alakpa' }, { list: ['Ŋlɔ nu ɖe FDA [complaint form la me (le Eŋlisigbe me)]({complaint}).', 'Ƒo ka na FDA hotline la le {hotline}.', 'Yi FDA ɔfis. [Di ɔfis (le Eŋlisigbe me)](../offices/).'] },
      'Gblɔ esiawo na FDA:', { list: ['Nua ƒe ŋkɔ, kple nusi ƒomevi wònye.', 'Batch xexlẽme la.', 'Afisi nèƒlee le, kple ŋkeke si dzi nèƒlee.', 'Ŋkeke si dzi wowɔe, kple ŋkeke si dzi wògblẽna.', 'Amesiwo wɔe ƒe ŋkɔ kple address.', 'Kuxi si le nua ŋu.'] },
      { h: 'Ne nua gale asiwò la' }, 'Mègazãe azɔ o. Tsɔe yi FDA ɔfis si te ɖe ŋuwò. [Nuxlɔ̃amewo (le Eŋlisigbe me)](../alerts/).',
      { h: 'Nuɖuɖu na ame aɖe dze dɔ' }, '[Gblɔe na FDA (le Eŋlisigbe me)](../report/food-illness/).'] },
    'contact/': { title: 'Ƒo ka na mí', lede: 'Ƒo ka na FDA, alo ŋlɔ nya na wo.', body: [
      { contact: 'Food and Drugs Authority', visit: 'Afisi míele' }, { h: 'Nane ŋuti nya' }, 'Ƒo ka na {hotline}. [Alesi nàgblɔe](report/).',
      { h: 'Yi ɔfis alo ŋlɔ lɛta' }, '[Di ɔfis si te ɖe ŋuwò (le Eŋlisigbe me)](../offices/). Ðo lɛta ɖe {post}.'] },
    'cookies/': { title: 'Cookie', lede: 'Cookie nye fael sue si nyatakakadzraɖoƒe dzrana ɖo ɖe wò fon alo kɔmpiuta dzi.', body: [] },
    'privacy/': { title: 'Wò nyatakakawo', lede: 'Àte ŋu azã nyatakakadzraɖoƒe sia evɔ màgblɔ ame si nènye o.', body: [
      { h: 'Nusi míexɔna' }, 'Account mehiã le afisia o. Míezãa cookie tsɔ ɖea boblododo fiana wò o, eye míekplɔa wò ɖo yia nyatakakadzraɖoƒe bubuwo dzi o.', { rows: [['Ne ègblɔ be axa aɖe kpe ɖe ŋuwò', '"Ẽ" alo "Ao" ko'], ['Ne ètia cookie', 'Wò ŋuɖoɖo, eye wòle wò ŋutɔ wò fon alo kɔmpiuta dzi']] }, 'Kpɔ [cookie siwo míezãna](cookies/).',
      { h: 'Ne ègblɔ nane ŋuti nya' }, 'Nyatakakadzraɖoƒe sia mebiaa wò ID xexlẽme, password alo ga gbeɖe o. Ètsɔa nyatakakawo naa FDA ŋutɔ, le woƒe form alo Safety Watch dzi.',
      { h: 'Wò gomenɔamesi' }, 'Data Protection Act, 2012 (Act 843) kpɔa wò nyatakakawo ta. Ne èdi be yeabia nusi FDA nya tso ŋuwò la, ŋlɔ nya na {email}. Ne ŋuɖoɖoa medze ŋuwò o la, àte ŋu agblɔe na Data Protection Commission.'] },
    'accessibility/': { title: '', lede: '', body: ['Formwo kple agbalẽawo nye fael siwo tso fdaghana.gov.gh. Ðewo sesẽna na screen reader. Bia mí ne èhiã wo le mɔ bubu nu.'] },
    'thanks/': { title: '', lede: '', body: [{ go: 'Trɔ yi aƒeme', href: '' }] },
  },
};
