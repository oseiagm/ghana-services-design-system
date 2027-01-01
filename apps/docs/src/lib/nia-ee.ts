// The NIA website in Ewe. A first draft: a fluent speaker has to check it before it is published.
export const ee = {
  free: 'Femaxee',
  hours: { 'Monday to Friday, 8am to 5pm': 'Dzoɖa va ɖo Fiɖa, 8am va ɖo 5pm', 'Day and night, every day': 'Zã kple keli, gbe sia gbe', '8am to 4pm': '8am va ɖo 4pm', '9.30am to 6.30pm': '9.30am va ɖo 6.30pm' },
  menu: { first: 'Kaadi gbãtɔ', replace: 'Kaadi si bu', details: 'Trɔ nyatakakawo', fees: 'Fe', offices: 'Ɔfiswo', contact: 'Ƒo ka na mí', card: 'Xɔ kaadi', help: 'Kpɔ kpekpeɖeŋu', english: 'Le Eŋlisigbe me', children: 'Ðeviwo ƒe kaadi', abroad: 'Ghanatɔ siwo le duta', foreign: 'Ame siwo menye Ghanatɔwo o', complaint: 'Gblɔ kuxi alo amebeble', privacy: 'Wò nyatakakawo', cookies: 'Cookie', access: 'Zazã na amesiame' },
  home: {
    h1: 'Nukae nèhiã le wò Ghana Card ŋu?', intro: 'Tia nusi sɔ na wò. Àkpɔ fe si nàxe, nusi nàtsɔ ayi kple afisi nàyi.', go: 'Yi wò application la dzi (le Eŋlisigbe me)',
    cases: [
      { need: 'Nyemexɔ kaadi kpɔ o', path: 'first-card/', take: 'Na amesiame si xɔ ƒe 15 alo wu nenema', price: 'Femaxee, alo {first} tso ƒe 25' },
      { need: 'Nye kaadi bu, wofii alo wògblẽ', path: 'change/replace/', take: 'Yi kpovitɔwo gbɔ gbã', price: '{replace}' },
      { need: 'Nye nyatakakawo mesɔ o, alo wotrɔ', path: 'change/details/', take: 'Gblɔe na mí le ŋkeke 30 me', price: 'Femaxee, alo {changeCard} kple kaadi yeye' },
      { need: 'Vinye hiã kaadi', path: '../first-card/children/', take: 'Tso ƒe 6. Le Eŋlisigbe me', price: 'Femaxee' },
      { need: 'Meŋlɔ ŋkɔ, gake nyemexɔ nye kaadi haɖe o', path: '../first-card/collect/', take: 'Mègagbugbɔ ŋkɔ ŋlɔ o. Le Eŋlisigbe me', price: 'Femaxee' },
    ],
    hold: { title: 'Fifia la, womate ŋu atrɔ dzigbe o.', text: 'Edze egɔme le 9 November 2026.', more: 'Nusi esia fia (le Eŋlisigbe me)' },
    office: { title: 'Di ɔfis si te ɖe ŋuwò', text: 'District ɔfiswo le Ghana ƒe teƒe akpa gãtɔ. Tia wò region nàkpɔ fon xexlẽmewo kple digital address.', label: 'Region', all: 'Regionwo katã', button: 'Fiam', premium: 'Ɔfis siwo le ʋuʋu ɖi zã kple keli (le Eŋlisigbe me)', alt: 'NIA dɔwɔla etɔ̃ le agbalẽ fiam asitsala aɖe le asi me' },
    before: { title: 'Hafi nàyi', items: [['Xe fe to mɔ nyuitɔ dzi', 'Ƒo *771#, alo nàxee le CalBank. Ɔfiswo mexɔa ga le asi me o. [Kpɔ feawo katã](fees/)'], ['Xlẽ agbalẽa', 'Kpɔ ŋɔŋlɔdzesi ɖesiaɖe nyuie hafi nàde asi ete. Ne èkpɔ vodada emegbe la, àxe fe.'], ['Ðe ame aɖe le ga bubu biama?', 'Mègaxee o. [Gblɔ nusi dzɔ na mí (le Eŋlisigbe me)](../help/complaints/)']] },
    copy: { title: 'Mɔ meli be ame aɖeke nawɔ wò kaadi ƒe photocopy o', text: 'Tso 9 June 2026 dzi la, ele be bank, dɔwɔƒe alo dziɖuɖu ƒe ɔfis nakpɔ wò asibidɛwo ƒe dzesi alo wò mo. Mɔ meli be woakpɔ wò kaadi ko, alo awɔ photocopy o.', button: 'Nya wò gomenɔamesi (le Eŋlisigbe me)' },
  },
  centres: {
    region: 'Region', allRegions: 'Regionwo katã', kind: 'Ɔfis ƒomevi', allKinds: 'Wo katã', kinds: { district: 'District ɔfiswo', premium: 'Premium centre', '24-hour': '24-hour centre', 'non-citizen': 'Ame siwo menye Ghanatɔwo o' }, tags: { district: '', regional: 'Regional ɔfis', '24-hour': '24-hour centre', 'non-citizen': 'Ame siwo menye Ghanatɔwo o', premium: 'premium centre' },
    name: 'Teƒea ƒe ŋkɔ', one: 'Ɔfis {n}', many: 'Ɔfis {n}', none: 'Míekpɔ ɔfis aɖeke o. Te ŋkɔ alo region bubu kpɔ.', open: 'Ɔfis akpa gãtɔ ʋuna Dzoɖa va ɖo Fiɖa, 8am va ɖo 5pm. Ne ɣeyiɣia to vovo la, àkpɔe le ɔfisa gbɔ.', map: 'le map dzi',
    call: 'Ƒo ka hafi nàzɔ mɔ didi', callText: 'Ðewohĩ ɔfisa le tutu, alo network meli o. Ne womexɔe o la, ƒo ka na ɔfis gãtɔ le {phone}.', more: 'Ðe nèdi be yeayi le fiẽ alo le kwasiɖanuwuwua? Kpɔ [premium kple 24-hour centre (le Eŋlisigbe me)](../centres/premium/).',
  },
  pages: {
    'first-card/': { title: 'Xɔ wò Ghana Card gbãtɔ', lede: 'Na Ghanatɔ siwo le Ghana, eye woxɔ ƒe 15 alo wu nenema.', body: [
      { rows: [['Fe', 'Femaxee ne mèxɔ ƒe 25 o. {first} tso ƒe 25'], ['Afisi', 'District ɔfis ɖesiaɖe. Ele be wò ŋutɔ nàyi'], ['Ɣeyiɣi si wòxɔna', 'Woprinta kaadi akpa gãtɔ gbemagbe']] }, { go: 'Dze egɔme le online (le Eŋlisigbe me)', href: '{portal}', large: true },
      { h: 'Nusiwo nàtsɔ ayi' }, 'Tsɔ esiawo dometɔ ɖeka. Tsɔ original la, menye photocopy o:', { list: ['Birth certificate si tso Births and Deaths Registry', 'Ghana passport si ƒe ɣeyiɣi mewu enu o', 'Certificate of naturalisation alo registration, ne èva zu Ghanatɔ emegbe'] }, 'Tsɔ wò aƒeme ƒe digital address hã. Ne SSNIT, NHIS, tax, voter alo driver\'s licence kaadi le asiwò la, tsɔe vɛ. Ne mele asiwò o hã la, àte ŋu aŋlɔ ŋkɔ.',
      { h: 'Nusi nàwɔ' }, { steps: [['Dze egɔme le online, alo yi ɔfis', 'Àte ŋu adze egɔme le portal la dzi. Ne mèwɔe o la, dɔwɔlawo akpe ɖe ŋuwò nàŋlɔ form la.'], ['Fia wò agbalẽwo', 'Dɔwɔla aɖe akpɔ wo, eye wòabia nya aɖewo wò.'], ['Na wò asibidɛwo, ŋkuwo kple foto', 'Woascan wò asibidɛwo katã kple wò ŋku eveawo. Emegbe nàde asi ete.'], ['Kpɔ agbalẽa nyuie', 'Woaprint wò nyatakakawo. Xlẽ wo katã hafi nàde asi ete. Ne èkpɔ vodada esi woprint kaadia vɔ la, àxe fe.'], ['Xɔ wò kaadi', 'Woakpɔ wò asibidɛ, eye woatsɔ kaadia na wò. Ne light alo network meli o la, woagblɔ ŋkeke kple afisi nàxɔe le na wò.']] },
      { h: 'Ne agbalẽ aɖeke mele asiwò o' }, 'Wò ƒometɔ si si Ghana Card le ate ŋu aka atam aɖi ɖase na wò. Ame bubu eve hã ate ŋu awɔe. [Kpɔ alesi wòle (le Eŋlisigbe me)](../first-card/vouching/).',
      { h: 'Ne èŋlɔ ŋkɔ xoxo' }, 'Ðe nèŋlɔ ŋkɔ le 2008 va ɖo 2018 mea? Ekema ele be nàgbugbɔ aŋlɔe.', 'Ðe nèŋlɔe emegbe, gake mèxɔ wò kaadi oa? Mègagbugbɔ ŋkɔ ŋlɔ o. Etsi tre ɖe se la ŋu. Gblɔe na ɔfisa be woadi wò nyatakakawo, eye woaprint wò kaadi.',
      { h: 'Ne nuwɔametɔe nènye' }, 'Dɔwɔlawo akpe ɖe ŋuwò. Àte ŋu akplɔ ƒometɔ alo xɔlɔ̃ hã ayi.', { go: 'Di ɔfis', href: 'centres/' }] },
    'change/replace/': { title: 'Kaadi si bu, si wofi alo si gblẽ', lede: 'Gblɔe na kpovitɔwo gbã. Emegbe nàyi NIA ɔfis.', body: [
      { rows: [['Fe', '{replace} le district ɔfis'], ['Afisi', 'NIA ɔfis ɖesiaɖe si le Ghana'], ['Amesi wòle be wòayi', 'Wò ŋutɔ, elabena woakpɔ wò asibidɛwo']] },
      { h: 'Nusiwo nàtsɔ ayi' }, { list: ['Police extract la, original. Womexɔa photocopy o, gake woagbugbɔ tɔwò ana wò', 'Kaadi si gblẽ la, ne egale asiwò'] },
      { h: 'Nusi nàwɔ' }, { steps: [['Yi kpovitɔwo ƒe ɔfis si te ɖe ŋuwò', 'Gblɔ be wò kaadi bu, wofii alo wògblẽ, eye nàbia police extract.'], ['Yi NIA ɔfis', 'Woakpe ɖe ŋuwò miaŋlɔ form la. De asi ete, alo nàzã wò degblefetsu.'], ['Lala woada asi ɖe edzi', 'Dɔwɔla bubu akpɔe. Ne womelɔ̃ o la, woagblɔ nusita na wò.'], ['Xe fe', 'Ƒo *771#, zã CalBank app, alo yi CalBank ɖesiaɖe. NIA ɔfiswo mexɔa ga le asi me o.'], ['Xɔ wò kaadi yeyea', 'Woagaxɔ wò asibidɛwo, ŋkuwo kple foto. Emegbe woaprint kaadia na wò.']] }, { go: 'Di ɔfis', href: 'centres/' }] },
    'change/details/': { title: 'Ðɔ wò nyatakakawo ɖo alo trɔ wo', lede: 'Address yeye, vodada le wò kaadi dzi, alo tɔtrɔ le wò agbe me.', body: [
      { notice: 'Fifia la, womate ŋu atrɔ dzigbe o', text: 'NIA dzudzɔ esia le 9 November 2026. NIA agblɔ ɣekaɣi wòagadze egɔme. [Xlẽ bubuwo (le Eŋlisigbe me)](../change/name-or-date-of-birth/).', kind: 'warning' },
      { rows: [['Fe', 'Femaxee, alo {changeCard} ne èhiã kaadi yeye'], ['Ɣekaɣi', 'Le ŋkeke 30 me, tso gbesigbe tɔtrɔa va. Enye se'], ['Ɣeyiɣi si wòxɔna', 'Menye gbemagbe ɣesiaɣi o. NIA agblɔe na wò']] },
      { h: 'Nusiwo nàtsɔ ayi' }, { list: ['Wò Ghana Card', 'Agbalẽ si ɖo kpe tɔtrɔa dzi'] }, 'Kpeɖodzi mehiã o ne èle fon xexlẽme, email, address, next of kin, srɔ̃wò ŋuti nyatakaka, alo gbe si nèdona trɔm.',
      { h: 'Nusi nàwɔ' }, { steps: [['Fia wò agbalẽwo', 'Dɔwɔla aɖe akpɔ nusi nèdi be yeatrɔ.'], ['De asi ete', 'Woakpe ɖe ŋuwò miaŋlɔ form la. Dɔwɔla bubu ada asi ɖe edzi, alo agblɔ nusita womelɔ̃ o na wò.'], ['Xe fe, ne ele eme', 'Ƒo *771#, zã CalBank app, alo yi CalBank ɖesiaɖe. NIA ɔfiswo mexɔa ga le asi me o.'], ['Kpɔ agbalẽa nyuie', 'Xlẽ nyatakaka yeyeawo hafi nàde asi ete.'], ['Xɔ wò kaadi yeyea', 'Tɔtrɔ aɖewo hiã kaadi yeye. Ekema woaxɔ xoxoa.']] },
      { h: 'Ŋkɔ yeye' }, 'Ele be ŋkɔ yeyea nado le Ghana Gazette me gbã. NIA mexɔa marriage certificate, affidavit alo receipt si tso Assembly Press o. [Kpɔ seawo (le Eŋlisigbe me)](../change/name-or-date-of-birth/).', { go: 'Di ɔfis', href: 'centres/' }] },
    'fees/': { title: 'Fe', lede: 'Fe si woxena tso 2 February 2026.', body: [
      { h: 'Le Ghana' }, 'District ɔfis ye bɔbɔ wu. Le premium kple 24-hour centre la, àxe fe wòasɔ gbɔ wu, gake àtia ɣeyiɣi si sɔ na wò.', { table: 'ghana', caption: 'Fewo le Ghana', columns: ['Dɔ', 'District ɔfis', 'Premium centre', '24-hour centre'], labels: ['Kaadi gbãtɔ, mèxɔ ƒe 25 o', 'Kaadi gbãtɔ, èxɔ ƒe 25 alo wu nenema', 'Kaadi si bu, si wofi alo si gblẽ', 'Kaadi si ƒe ɣeyiɣi wu enu', 'Trɔ nyatakakawo, kaadi yeye manɔmee', 'Trɔ nyatakakawo, kple kaadi yeye', 'Trɔ wò nationality wòazu Ghanatɔ'] },
      { h: 'Alesi nàxe fe' }, { list: ['Ƒo *771#.', 'Zã CalBank app.', 'Yi CalBank ɖesiaɖe.'] }, { notice: 'Mègaxe ga ɖe asi me gbeɖe o', text: 'NIA ɔfiswo mexɔa ga le asi me o, eye mɔ meli be dɔwɔlawo nabia ga wu fe siwo le afisia o. [Gblɔe ne wowɔe (le Eŋlisigbe me)](../help/complaints/).', kind: 'warning' },
      { h: 'Fe bubuwo' }, '[Ghanatɔ siwo le duta, ame siwo menye Ghanatɔwo o, kple sitsoƒedilawo (le Eŋlisigbe me)](../fees/)'] },
    'centres/': { title: 'Di ɔfis', lede: 'NIA ɔfis siwo le region 16 la katã me.', body: [] },
    'contact/': { title: 'Ƒo ka na mí', lede: 'Ƒo ka Dzoɖa va ɖo Fiɖa, 8am va ɖo 5pm. Ne enye ɔfis ɖeka ŋu nya la, ƒo ka na ɔfis ma.', body: [
      { h: 'Wò kaadi ŋu nya' }, 'Ƒo ka na {phone1}, {phone2}, {phone3} alo {phone4}. Alo ŋlɔ nya na {email}.', { h: 'Ɔfis si te ɖe ŋuwò' }, 'Ɔfis ɖesiaɖe ƒe fon xexlẽme le esi. [Di ɔfis](centres/).', { h: 'Amebeble kple kuxiwo' }, 'Ne dɔwɔla aɖe bia ga wò, alo ame aɖe gbe wò kaadi xɔxɔ la, gblɔe na mí. [Alesi nàgblɔe (le Eŋlisigbe me)](../help/complaints/).', { contact: 'Ɔfis gãtɔ', visit: 'Afisi míele' },
      { h: 'Kpɔ wò nyatakakawo ta' }, 'Mègatsɔ wò kaadi ƒe foto de email me o. Míebiaa wò password alo PIN gbeɖe o.'] },
    'cookies/': { title: 'Cookie', lede: 'Cookie nye fael sue si nyatakakadzraɖoƒe dzrana ɖo ɖe wò fon alo kɔmpiuta dzi.', body: [] },
    'privacy/': { title: 'Wò nyatakakawo', lede: 'Nusi nyatakakadzraɖoƒe sia xɔna, kple nusita.', body: [
      { h: 'Nusi míexɔna' }, 'Account mehiã o. Nyatakakadzraɖoƒe sia mebiaa wò Ghana Card xexlẽme, wò agbalẽwo alo ga gbeɖe o. Míezãa cookie tsɔ ɖea boblododo fiana wò o. Kpɔ [cookie siwo míezãna](cookies/).',
      { h: 'Ne èle application wɔm' }, 'Èwɔa application le NIA portal la dzi. Enye nyatakakadzraɖoƒe bubu. Afima, alo le ɔfis, nàna wò nyatakakawo, wò asibidɛwo kple wò foto le.',
      { h: 'Afisi wodzraa wò nyatakakawo ɖo ɖo' }, 'Wodzraa wò nyatakakawo ɖo ɖe National Identity Register me. Negbe NIA ɖe mɔ eye se la da asi ɖe edzi hafi dɔwɔƒe aɖe ate ŋu akpɔ wo.',
      { h: 'Wò gomenɔamesi' }, 'Data Protection Act, 2012 (Act 843) ɖe mɔ na wò be nàbia nusi wonya tso ŋuwò, eye nàbia be woaɖɔ vodadawo ɖo. Ŋlɔ nya na {email}.'] },
    'accessibility/': { title: '', lede: '', body: ['Portal si dzi wowɔa application le la nye nyatakakadzraɖoƒe bubu, eye agbalẽawo nye PDF. Ðewohĩ womawɔ dɔ nyuie kple screen reader alo keyboard o. Ƒo ka na mí ne èhiã kpekpeɖeŋu.'] },
    'thanks/': { title: '', lede: '', body: [{ go: 'Trɔ yi aƒeme', href: '' }] },
  },
};
