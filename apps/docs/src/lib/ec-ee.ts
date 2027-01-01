// The Electoral Commission website in Ewe. A first draft: a fluent speaker has to check it before it is published.
import type { tw } from './ec-tw';
export const ee: typeof tw = {
  menu: { title: 'Electoral Commission', register: 'Ŋlɔ wò ŋkɔ', fix: 'Ðɔ wò nyatakakawo ɖo', vote: 'Alesi nàda akɔe', contact: 'Ƒo ka na mí', english: 'Le Eŋlisigbe me', results: 'Akɔdada ƒe metsonuwo', parties: 'Dunyahehabɔbɔwo', offices: 'Ɔfiswo', news: 'Nya yeyewo', privacy: 'Wò nyatakakawo', cookies: 'Cookie', access: 'Zazã na amesiame' },
  home: {
    h1: 'Ŋlɔ wò ŋkɔ, kpɔ wò nyatakakawo, eye nàda akɔ', lede: 'Wò district ɔfis ate ŋu akpe ɖe ŋuwò le wò nyatakakawo ŋu. Ne èdi be yeada akɔ la, yi polling station si nèŋlɔ wò ŋkɔ le.', go: 'Ŋlɔ wò ŋkɔ',
    ballot: { title: 'Nuka nèdi be yeawɔ?', items: [['Medi be maŋlɔ nye ŋkɔ be mate ŋu ada akɔ', 'register/'], ['Medi be makpɔ nye nyatakakawo alo aɖɔ wo ɖo', 'register/fix/'], ['Nye voter ID card bu (le Eŋlisigbe me)', '../register/replace/'], ['Medi be manya alesi wodaa akɔe', 'vote/'], ['Medi be makpɔ akɔdada ƒe metsonuwo (le Eŋlisigbe me)', '../results/'], ['Medi be makpɔ dunyahehabɔbɔwo (le Eŋlisigbe me)', '../parties/']] },
    open: { title: 'Ðe wole ŋkɔwo ŋlɔm fifia?', text: 'Commission la ɖea gbeƒã ŋkekeawo hafi ŋkɔŋlɔa dzea egɔme. Wò district ɔfis ate ŋu agblɔe na wò ne wole ŋkɔwo ŋlɔm egbe.', go: 'Di ɔfis (le Eŋlisigbe me)' },
    day: { title: 'Akɔdadagbe', items: [['Tsɔ wò kaadi yi', 'Tsɔ wò voter ID card yi polling station si nèŋlɔ wò ŋkɔ le.'], ['Na woakpɔ wò ŋkɔ', 'Dɔwɔla aɖe adi wò ŋkɔ le ŋkɔwo dome.'], ['Xɔ wò ballot paper', 'Kpɔe ɖa be naneke mele edzi o, eye stamp la le edzi.'], ['Tsɔ wò degblefetsu te edzi', 'Wɔe le booth la me, eye mègana ame aɖeke nakpɔe o.'], ['Tsɔe de aɖaka la me, eye nàdzo', 'Àte ŋu atrɔ ava le 5pm be nàkpɔ alesi woaxlẽ akɔawoe.']] },
    contact: 'Ƒo nu kple Electoral Commission', visit: 'Lɛta',
  },
  pages: {
    'register/': { title: 'Ŋlɔ wò ŋkɔ be nàte ŋu ada akɔ', lede: 'Wò ŋutɔe ayi ŋkɔŋlɔƒe, le nuto si me nèdi be yeada akɔ le. Tsɔ Ghana Card alo passport ɖe asi.', body: [
      { notice: 'Ðe wole ŋkɔwo ŋlɔm fifia?', text: 'Commission la ɖea gbeƒã ŋkekeawo hafi ŋkɔŋlɔa dzea egɔme. Bia wò district ɔfis be woʋu fifia hã. [Di ɔfis (le Eŋlisigbe me)](../offices/).', kind: 'warning' },
      { rows: [['Nusi nèhiã', 'Ghana Card alo passport, alo guarantee form'], ['Afisi nàyi', 'Ŋkɔŋlɔƒe si le wò nuto me'], ['Ðe ame bubu ate ŋu ayi ɖe tewòƒea?', 'Ao. Wò ŋutɔe wòle be nàyi']] },
      { h: 'Afɔɖeɖe 4' }, { steps: [['Fia wò ID', 'Fia Ghana Card alo passport. Ne ɖeke mele asiwò o la, tsɔ guarantee form si me ame eve siwo ŋlɔ woƒe ŋkɔ xoxo de asi ete na wò la yi.'], ['Na wò nyatakakawo', 'Registration officer la abia wò ŋkɔ, ƒe nenie nèxɔ, ne ŋutsu alo nyɔnu nènye, kple afisi nèle. Aŋlɔ wo ɖe Form 1A dzi.'], ['Na woaɖe wò foto, eye woaxɔ wò asibidɛwo ƒe dzesi', 'Tsɔ form la na data entry clerk la. Eyae awɔ esia.'], ['Xɔ wò kaadi kple risiti', 'Dɔwɔla la atsɔ voter ID card kple risiti na wò.']] },
      { h: 'Afisi nèŋlɔ wò ŋkɔ le la, afi mae nàda akɔ le' }, 'Teƒe ɖeka ko nàte ŋu aŋlɔ wò ŋkɔ le. Woatsɔ wò ade polling station ɖeka. Tia nuto si me nènɔna zi geɖe.',
      { go: 'Ame siwo ate ŋu aŋlɔ woƒe ŋkɔ (le Eŋlisigbe me)', href: '../register/who/' }] },
    'register/fix/': { title: 'Ðɔ wò nyatakakawo ɖo', lede: 'Àte ŋu abia be woatrɔ ŋkɔ, woatsɔ ŋkɔ si mele eme o akpe ɖe eŋu, alo woaɖɔ vodada ɖo. Èwɔa esia le exhibition la me, esime wotsɔa ŋkɔawo katã ɖoa anyi be amewo nakpɔ.', body: [
      { notice: 'Ŋkekewo', text: 'Akɔdada ɖesiaɖe kple eya ŋutɔ ƒe exhibition ŋkekewo. Bia wò district ɔfis tso esiwo gbɔna ŋu. [Di ɔfis (le Eŋlisigbe me)](../offices/).', kind: 'warning' },
      { h: 'Nusiwo nàte ŋu abia' }, { list: ['Be woatsɔ ŋkɔ si wogblẽ ɖi la akpe ɖe eŋu', 'Be woaɖe ame si ku la ƒe ŋkɔ ɖa', 'Be woaɖɔ li voter ID card si gblẽ', 'Be woatrɔ ŋkɔ', 'Be woaɖɔ registration centre code si mesɔ o ɖo', 'Be woaɖɔ vodada si le wò nyatakakawo me ɖo'] },
      { h: 'Nusi nàwɔ' }, { steps: [['Yi wò exhibition centre', 'Enye polling station si nèŋlɔ wò ŋkɔ le.'], ['Gblɔ nusi nèdi be woatrɔ', 'Dɔwɔla aɖe aŋlɔe ɖe exhibition form kple provisional register la dzi.'], ['Yi district ɔfis', 'Ne èdi be woatrɔ nane abe ŋkɔ alo foto ene la, ele be nàyi district ɔfis. Woakpɔ wò asibidɛwo ƒe dzesi gbã, emegbe woatrɔe le national register la me.']] },
      { h: 'Ame si tsoa nya me' }, 'District Registration Review Officer ye tsoa nya ɖesiaɖe me. Commission la wɔna ɖe edzi le ŋkeke 14 me. Ne mèda asi ɖe edzi o la, àte ŋu ayi High Court.'] },
    'vote/': { title: 'Alesi nàda akɔe', lede: 'Tsɔ wò voter ID card yi wò polling station. Da akɔ na dukplɔla, kple Sewɔtakpekpea me tɔ. Àte ŋu atrɔ ava le 5pm be nàkpɔ alesi woaxlẽ akɔawoe.', body: [
      { h: 'Akɔdadagbe' }, { steps: [['Tɔ fli', 'Tsɔ wò voter ID card yi wò polling station. Lala vaseɖe esime wòaɖo dziwò.'], ['Na woakpɔ wò ŋkɔ', 'Polling assistant la adi wò ŋkɔ le ŋkɔwo dome.'], ['Na woakpɔe be wòe', 'Verification officer la azã mɔ̃ atsɔ akpɔe be èŋlɔ wò ŋkɔ.'], ['Xɔ presidential ballot paper la', 'Eyae nàtsɔ atia dukplɔla. Kpɔe ɖa be naneke mele edzi o, eye stamp la le edzi.'], ['De dzesii le booth la me', 'Tsɔ wò degblefetsu te ame si nèdi la xa. Te edzi nyuie.'], ['Tsɔe de presidential box la me', 'Kpɔe ɖa be enye aɖaka si wòle be wòanye.'], ['Xɔ parliamentary ballot paper la', 'Eyae nàtsɔ atia Sewɔtakpekpea me tɔ. Yi polling assistant si kplɔe ɖo la gbɔ.'], ['De dzesii, eye nàtsɔe de parliamentary box la me', 'Wɔe le parliamentary booth la me. Ne ètsɔe de aɖaka bubu me la, womaxɔe o.'], ['Dzo le polling station la', 'Àte ŋu atrɔ ava le 5pm be nàkpɔ alesi woaxlẽ akɔawoe.']] },
      { h: 'Ame siwo ate ŋu ada akɔ' }, 'Ghanatɔ ɖesiaɖe si xɔ ƒe 18 alo wu nenema, si ƒe susu me kɔ, eye wòŋlɔ eƒe ŋkɔ. Polling station si nèŋlɔ wò ŋkɔ le la ko nàte ŋu ada akɔ le.',
      { h: 'Ne màte ŋu ayi o' }, { list: ['[Na ame bubu nada akɔ ɖe tewòƒe, proxy (le Eŋlisigbe me)](../vote/proxy/)', '[Special voting, na ame siwo le dɔ wɔm akɔdadagbe (le Eŋlisigbe me)](../vote/special/)', '[Trɔ afisi nàda akɔ le (le Eŋlisigbe me)](../register/move/)', '[Kpekpeɖeŋu na nuwɔametɔwo (le Eŋlisigbe me)](../vote/help/)'] }] },
    'contact/': { title: 'Ƒo ka na mí', lede: 'Ƒo ka na Electoral Commission, ŋlɔ nya na wo, alo yi wò district ɔfis.', body: [
      { contact: 'Electoral Commission of Ghana', visit: 'Lɛta' }, { h: 'Amebeble alo ŋɔdzidodo' }, 'Ƒo ka na {hotline}.',
      { h: 'Yi ɔfis' }, '[Di ɔfis (le Eŋlisigbe me)](../offices/).'] },
    'cookies/': { title: 'Cookie', lede: 'Cookie nye fael sue si nyatakakadzraɖoƒe dzrana ɖo ɖe wò fon alo kɔmpiuta dzi.', body: [] },
    'privacy/': { title: 'Wò nyatakakawo', lede: 'Àte ŋu azã nyatakakadzraɖoƒe sia evɔ màgblɔ ame si nènye o.', body: [
      { h: 'Nusi míexɔna' }, 'Account mehiã le afisia o. Míezãa cookie tsɔ ɖea boblododo fiana wò o, eye míekplɔa wò ɖo yia nyatakakadzraɖoƒe bubuwo dzi o.', { rows: [['Ne ègblɔ be axa aɖe kpe ɖe ŋuwò', '"Ẽ" alo "Ao" ko'], ['Ne ètia cookie', 'Wò ŋuɖoɖo, eye wòle wò ŋutɔ wò fon alo kɔmpiuta dzi']] }, 'Kpɔ [cookie siwo míezãna](cookies/).',
      { h: 'Wò voter ID' }, 'Nyatakakadzraɖoƒe sia mebiaa wò voter ID xexlẽme, Ghana Card xexlẽme alo ga gbeɖe o.',
      { h: 'Wò gomenɔamesi' }, 'Data Protection Act, 2012 (Act 843) kpɔa wò nyatakakawo ta. Ne èdi be yeabia nusi Commission la nya tso ŋuwò la, ŋlɔ nya na {email}. Ne ŋuɖoɖoa medze ŋuwò o la, àte ŋu agblɔe na Data Protection Commission.'] },
    'accessibility/': { title: '', lede: '', body: ['Formwo kple agbalẽawo nye fael siwo tso ec.gov.gh. Ðewo sesẽna na screen reader. Bia mí ne èhiã wo le mɔ bubu nu.'] },
    'thanks/': { title: '', lede: '', body: [{ go: 'Trɔ yi aƒeme', href: '' }] },
  },
};
