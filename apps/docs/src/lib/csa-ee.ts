// The Ewe words for the Cyber Security Authority. They have the same parts as csa-tw.ts.
// A first draft. A fluent speaker has to check every line before it is published.
import type { CsaText } from './csa-tw';
export const ee: CsaText = {
  country: 'Ghana Dukɔ',
  english: '(le Eŋlisigbe me)',
  nav: { report: 'Ka nya ta', scams: 'Amebeble', children: 'Kpɔ ɖeviwo ta', contact: 'Ƒo nu kpli mí', privacy: 'Ŋuwò nyawo', cookies: 'Cookie', accessibility: 'Zazã na amesiame' },
  columns: { help: 'Kpɔ kpekpeɖeŋu', english: 'Le Eŋlisigbe me', about: 'Nyatakakadzraɖoƒe sia' },
  inEnglish: { alerts: 'Nuxlɔ̃amewo', licences: 'License', about: 'Mía ŋuti nyawo', news: 'Nya yeyewo' },
  home: {
    title: 'Ɖe ame aɖe ble wò, alo le ŋɔdzi dom na wò le internet dzia?', say: 'Ƒo ka alo ŋlɔ text, zã kple keli', form: 'Ka nya ta le internet dzi',
    first: { title: 'Wɔ esia gbã', list: [['Mègaɖo eŋu na wo azɔ o.', 'Mègaɖo ga bubu ɖa o.'], ['Ƒo ka na wò gadzraɖoƒe alo MoMo network', 'ne ga bu, alo nèna PIN alo code ame aɖe.'], ['Dzra gbedasiawo ɖo.', 'Ɖe foto ŋkɔwo, fon xexlẽdzesiwo kple fexexewo.'], ['Ƒo ka na mí le {n}.', '']] },
    happened: { title: 'Nuka dzɔ?', all: 'Kpɔ amebeblewo katã', list: ['Ame aɖe ɖe ga le nye MoMo alo gadzraɖoƒe', 'Mexe fe ɖe nane ta, gake nyemexɔe o', 'Ame aɖe be yeaɖe nye foto ɣaɣlawo afia', 'Ame aɖe le nye WhatsApp zãm', 'Meʋu link aɖe, alo mena nye password ame aɖe', 'Metsɔ ga de investment aɖe me', 'Edzɔ ɖe ɖevi aɖe dzi', 'Wodze nye dɔwɔƒe dzi'] },
    talk: { title: 'Ƒo nu tso eŋu kple viwòwo fifia', text: 'Wodoa ŋɔdzi na ɖevi geɖewo le internet dzi, gake womegblɔnɛ na ame aɖeke o, elabena wole vɔvɔ̃m. Na woanya be yewoate ŋu ava gbɔwò ɣesiaɣi.', button: 'Kpɔ ɖeviwo ta le internet dzi', photo: 'Cyber Security Authority ƒe dɔwɔla aɖe le nu ƒom na sukuviwo to microphone me.' },
  },
  report: {
    title: 'Ka nya si dzɔ la ta', lede: 'Gblɔ nya si dzɔ la na CERT-GH, dukɔa ƒe ha si kpɔa internet dzi amedzidzedzewo gbɔ. Amesiame ate ŋu aka nya ta.',
    how: 'Alesi nàka nya ta', ways: { call: 'Ƒo ka alo ŋlɔ text', callNote: 'Zã kple keli', whatsappNote: 'Àte ŋu aɖo gbedasiawo ƒe foto ɖa', email: 'Email', emailNote: 'Enyo na nya didiwo', form: 'Internet dzi form', formLink: 'Ka nya ta le csa.gov.gh', formNote: 'Tia nusi dzɔ. Form la le Eŋlisigbe me.' },
    danger: 'Ɖe ame aɖe le afɔku me fifia?', dangerText: 'Ƒo ka na [112](tel:112) gbã.',
    ready: 'Nusi nàdzra ɖo', readyList: ['Nusi dzɔ, kple ɣeyiɣi si wòdzɔ', 'Gbedasiawo ƒe foto, kple ŋkɔ kple fon xexlẽdzesi', 'Web address alo username la', 'Fexexe ƒe gbedasi, ne nèɖo ga ɖa'],
    never: 'Mègaɖo wò PIN, password alo code aɖeke ɖe mí gbeɖe o. Míehiãe o.',
    what: 'Nya siwo ta nàte ŋu aka', whatList: ['Amebeble', 'Ŋɔdzidodo', 'Foto ɣaɣla siwo woɖe fia mɔɖeɖe manɔmee', 'Ŋutasesẽ le ɖeviwo ŋu le internet dzi', 'Ame si wɔ eɖokui abe wò ene', 'Account si me ame aɖe ge ɖo', 'Gbedasi kple link siwo nye alakpa'],
    next: 'Nusi adzɔ emegbe', nextList: [{ title: 'Dɔwɔla aɖe axlẽ wò nya la', text: 'Ɖewohĩ abia nya bubuwo wò.' }, { title: 'Woakpɔ ne ehiã kabakaba', text: 'Woatsɔe na ame ɖeka be wòawɔ dɔ le eŋu.' }, { title: 'Ame ma awɔ dɔ le eŋu', text: 'Ɖewohĩ awɔ dɔ kple kpovitɔwo alo dziɖuɖu ƒe dɔwɔƒe bubuwo.' }],
    office: 'Ɖe wodze dɔwɔƒe aɖe dzia? [Ele be miaka nya la ta le gaƒoƒo 24 me (le Eŋlisigbe me)](../report/organisations/).',
  },
  scams: {
    title: 'Amebeblewo', lede: 'Kpɔ alesi wowɔnɛ, alesi nàƒo asa nae, kple nusi nàwɔ ne edzɔ ɖe dziwò.',
    list: {
      'mobile-money': ['MoMo amebeble', 'Ame aɖe di be yeanya wò PIN, alo be nàɖo ga ɖa.'], 'online-shopping': ['Nuƒeƒle ƒe amebeble', 'Èxe fe ɖe nane ta le internet dzi, gake mèxɔe gbeɖe o.'], investment: ['Investment ƒe amebeble', 'Axa alo video aɖe do ŋugbe be wò ga adzi ɖe edzi kaba.'], 'fake-messages': ['Gbedasi kple link alakpawo', 'Text, email alo kaƒoƒo si wɔ abe ame si dzi nèka ɖo gbɔe wòtso ene.'], whatsapp: ['Ame aɖe xɔ wò WhatsApp', 'Ame aɖe xɔ wò code, eye wòzã wò account bia ga xɔ̃wòwo.'],
      blackmail: ['Foto ɣaɣlawo ƒe ŋɔdzidodo', 'Ame aɖe do ŋɔdzi na wò be yeaɖe wò foto alo video afia.'], romance: ['Lɔlɔ̃ ƒe amebeble', 'Ame si nèdo goe le internet dzi be yelɔ̃ wò, emegbe wòbia ga.'], jobs: ['Dɔ ƒe amebeble', 'Wobe nàxe ga hafi akpɔ dɔ.'], 'loan-apps': ['Gadodo app siwo doa ŋɔdzi', 'App aɖe ɖo ga si mèbia o la ɖe wò, emegbe wòbia ga geɖe wu.'],
    },
    signs: 'Amebeble ɖe sia ɖe ƒe dzesiwo', signsList: ['Wobe nàwɔ nu fifia, ne menye nenema o la, nu vɔ̃ aɖe adzɔ.', 'Enyo akpa be wòanye nyateƒe.', 'Ele be nàxe ga gbã.', 'Ame aɖe bia PIN, password alo code.'],
    unsure: 'Mèka ɖe edzi oa?', unsureText: 'Ƒo ka alo ŋlɔ text na {number} nàbia, hafi nàxe ga.', alerts: 'Nuxlɔ̃ame yeyewo', alertsText: '[Xlẽ nuxlɔ̃ame yeyewo (le Eŋlisigbe me)](../alerts/)',
    jump: 'Ɖe wòdzɔ ɖe dziwò xoxoa? Wɔ esia gbã', how: 'Alesi wowɔnɛ', avoid: 'Alesi nàƒo asa nae', now: 'Ne edzɔ ɖe dziwò', tell: 'Ƒo ka na mí le {n}', tellText: 'Ƒo ka alo ŋlɔ text na {number}, zã kple keli. Àte ŋu aŋlɔ WhatsApp na {whatsapp}, alo [aka nya ta le mɔ bubu nu](report/).', more: 'Xlẽ nya bubuwo kple nuxlɔ̃amewo (le Eŋlisigbe me)',
    keep: { title: 'Dzra kpeɖodziawo ɖo', text: 'Ɖe foto gbedasiwo, ŋkɔwo, fon xexlẽdzesiwo kple fexexewo. Mègatutu chat la o.' },
  },
  pages: {
    'mobile-money': {
      how: ['Ame si mènya o ƒoa ka alo ŋlɔa text na wò. Ɖewohĩ agblɔ be nèɖu dzi, alo be kuxi le wò wallet ŋu.', 'Egblɔna be yele dɔ wɔm na wò network alo wò gadzraɖoƒe.', 'Ebiaa wò PIN, alo code si va wò fon dzi.', 'Ezãnɛ tsɔ ɖea wò ga.'],
      avoid: ['Mègana wò PIN ame aɖeke gbeɖe o. Mele be agent alo network dɔwɔlawo nabiae o.', 'Tia PIN si amewo mate ŋu anya o. Mègazã wò dzigbegbe, 1234 alo 1111 o.', 'Mègatsɔ wò fon na agent o. Wɔ nusianu na ɖokuiwò.', 'Ne ètsɔ ga de eme la, lala network la ƒe text hafi nàdzo.', 'Ne mèka ɖe kaƒoƒo aɖe dzi o la, tsoe. Emegbe ƒo ka na wò network le xexlẽdzesi si nènya dzi.'],
      now: [{ title: 'Ƒo ka na wò network alo gadzraɖoƒe', text: 'Zã xexlẽdzesi si nènya xoxo, menye esi le gbedasia me o.' }, { title: 'Trɔ wò PIN', text: 'Tia esi mèzã kpɔ o.' }],
    },
    'fake-messages': {
      how: ['Gbedasia zãa ŋkɔ si nènya, abe Ghana Post, wò gadzraɖoƒe alo kpovitɔwo ene.', 'Edi be nàwɔ nu kaba.', 'Link aɖe le eme si yia nyatakakadzraɖoƒe si ɖi nyateƒetɔ dzi.', 'Ebiaa wò card xexlẽdzesi, PIN, password alo Ghana Card ŋuti nyawo.'],
      avoid: ['Mègaʋu link si le gbedasi si mènɔ mɔ kpɔm na o la me o.', 'Ƒo ka na dɔwɔƒea le xexlẽdzesi si nènya be enye nyateƒetɔ dzi.', 'Mègaxe fe ɖe nu si mèƒle o la ta o.', 'Vodada aɖeke mele gbedasi alakpa aɖewo me o. Eyata kpɔ nyuie ɣesiaɣi.'],
      now: [{ title: 'Trɔ wò password', text: 'Wɔe enumake.' }, { title: 'Ƒo ka na wò gadzraɖoƒe alo network', text: 'Wɔ esia ne nèna card xexlẽdzesi, PIN alo code wo.' }],
    },
    whatsapp: {
      how: ['Xɔ̃wò alo ame si kpɔa wò group dzi la ƒoa ka alo ŋlɔa nya na wò.', 'Egblɔna be code aɖe ava wò fon dzi, eye wòbiana be nàɖoe ɖe ye.', 'Code la nana wògena ɖe wò WhatsApp me. Wò la, màte ŋu age ɖe eme azɔ o.', 'Ebiaa ga xɔ̃wòwo le wò ŋkɔ me.'],
      avoid: ['Mègana wò code ame aɖeke gbeɖe o. Ele abe password ene.', 'Ʋu two-step verification. Le WhatsApp me la, yi Settings, Account, Two-step verification.', 'Mègaʋu ZIP file si va to WhatsApp dzi o, ne etso ame si nènya gbɔ gɔ̃ hã.', 'WhatsApp Gold aɖeke meli o. Link la tsɔa app vɔ̃ dea wò fon me.'],
      now: [{ title: 'Xlɔ̃ nu xɔ̃wòwo kple wò ƒometɔwo', text: 'Ƒo ka na wo. Gblɔ be woagaɖo ga alo code ɖa o.' }],
    },
    blackmail: {
      how: ['Amedzro aɖe dzea xɔ̃ kpli wò le internet dzi, eye mieyia WhatsApp dzi.', 'Ebiaa foto ɣaɣlawo, alo ƒoa video ka na wò eye wòlénɛ ɖi mènya o.', 'Egblɔna be ne mèxe ga o la, yeaɖe wo afia amewo.'],
      avoid: ['Mègalɔ̃ ɖe xɔ̃dzedze alo video call si tso ame si mènya o gbɔ la dzi o.', 'Kpɔ nyuie ne ame aɖe te ɖe ŋuwò kabakaba le internet dzi.', 'Mègadzra foto ɣaɣlawo ɖo ɖe wò fon dzi o.'],
      now: [{ title: 'Mègatsi dzi o, eye mègaxe ga o', text: 'Ne èxe ga hã la, womatutu fotoawo o. Zi geɖe la, wobiaa bubu.' }, { title: 'Mègaƒo nu kplii azɔ o', text: 'Ɖe foto ŋɔdzidodo gbedasiawo. Emegbe nàblock ame la.' }, { title: 'Gblɔe na ame si dzi nèka ɖo', text: 'Ƒometɔ alo aɖaŋuɖola ate ŋu akpe ɖe ŋuwò.' }],
    },
  },
  children: {
    title: 'Kpɔ ɖeviwo ta le internet dzi', lede: 'Nusi nàwɔ ne nane dzɔ, kple alesi nàkpɔ wo tae.',
    happened: 'Ne nane dzɔ',
    steps: [{ title: 'Gbɔ dzi ɖi, eye mègabu fɔ ɖevia o', text: 'Ɖewohĩ ŋukpe le ewɔm. Da akpe nɛ be wògblɔe na wò.' }, { title: 'Mègaɖo foto alo gbedasia ɖe ame aɖeke o', text: 'Gblɔ na ame bubuwo hã be woagaɖoe ɖa o. Ɖevi ƒe amama foto didzraɖo alo eɖoɖo ɖe ame nye nuvɔ̃ gã aɖe le se la nu.' }, { title: 'Block ame la, eye nàka account la ta', text: 'Ŋlɔ ŋkɔ la kple web address la ɖi gbã.' }, { title: 'Ƒo ka na {n}', text: 'Ƒo ka alo ŋlɔ text na {number}, zã kple keli. Ne ɖevi aɖe le afɔku me fifia la, ƒo ka na [112](tel:112).' }],
    advice: 'Aɖaŋuɖoɖo na wò', parents: 'Dzilawo kple nufialawo', parentsList: ['Mi kple ɖeviwo miaɖo dze, fon manɔmee.', 'Gblɔ na wo be woate ŋu atsɔ kuxi ɖe sia ɖe vɛ na wò.', 'Nya app siwo wozãna, kple ƒe si wòle be woaxɔ hafi azã wo.', 'Zã parental controls nàtsɔ axe mɔ na nusi mesɔ na woƒe ƒexɔxɔ o.'],
    young: 'Sɔhɛwo', youngList: ['Mègada wò aƒe, suku alo ƒome ŋuti nyawo ɖe internet dzi o.', 'Mègado go ame si nènya le internet dzi ko la o.', 'Kpɔ nyuie le ame siwo nèlɔ̃ ɖo abe xɔ̃wòwo ene la ŋu.', 'Ne nane le fu ɖem na wò la, gblɔe na ame tsitsi si dzi nèka ɖo.', 'Ne ame aɖe le fu ɖem na wò la, mègaɖo eŋu nɛ o. Block ame la, eye nàgblɔe na ame aɖe.'],
    pretend: 'Ame tsitsi siwo wɔa wo ɖokui abe ɖeviwo ene', pretendText: 'Ame tsitsi aɖewo wɔa wo ɖokui abe ɖeviwo ene. Wodzea xɔ̃ kple ɖevi aɖe, emegbe wobiaa foto ɣaɣlawo. Wozãa fotoawo tsɔ doa ŋɔdzi na ɖevia.',
    law: 'Esia nye nuvɔ̃. Woate ŋu ade ame gaxɔ me ƒe 5 vaseɖe 15. [Nusi se la gblɔ (le Eŋlisigbe me)](../law/#crimes)', photo: 'Authority la ƒe dɔwɔla aɖe le nu ƒom na ɖeviwo le Sewɔtakpekpe la ƒe xɔ me.',
  },
  contact: { title: 'Ƒo nu kpli mí', lede: 'Ƒo ka, ŋlɔ nya, alo va dɔwɔƒea le Accra.', now: 'Ɖe nane dzɔ fifia koa?', nowText: 'Ƒo ka alo ŋlɔ text na {number}, zã kple keli. [Kpɔ mɔ bubu siwo nu nàka nya ta le](report/).', office: 'Dɔwɔƒea', address: 'Address', general: 'Na nyabiasewo, kple kuxi siwo le nyatakakadzraɖoƒe sia ŋu', other: 'Nu bubuwo', licences: 'License kple accreditation', incident: 'Nya si dzɔ', before: 'Ƒo ka hafi nàva, be nànya be ame si dim nèle la le afima.' },
  cookies: 'Cookie nye file sue si nyatakakadzraɖoƒe dzrana ɖo ɖe wò fon alo kɔmpiuta dzi.',
  privacy: {
    title: 'Ŋuwò nyawo', lede: 'Nusi nyatakakadzraɖoƒe sia xɔna, kple nusita.',
    collect: 'Nusi míexɔna', collectText: ['Mehiã account hafi nàxlẽ nyatakakadzraɖoƒe sia o. Mehiã be nàgblɔ wò ŋkɔ hã o.', 'Ne ègblɔ be axa aɖe kpe ɖe ŋuwò la, “ẽ” alo “ao” koe míexɔna.', 'Wò cookie ŋuɖoɖo nɔa wò ŋutɔ wò fon alo kɔmpiuta dzi. Kpɔ [cookie siwo míezãna](cookies/).'],
    report: 'Ne èka nya ta', reportText: 'Ne èƒo ka, ŋlɔ nya, alo zã form si le csa.gov.gh la, Authority la ate ŋu adzra wò ŋkɔ, fon xexlẽdzesi, email kple nusi nèɖo ɖa la ɖo. Wozãnɛ tsɔ ɖoa eŋu na wò, eye wowɔa dɔ le wò nya la ŋu.',
    rights: 'Wò gomenɔamesiwo', rightsText: 'Data Protection Act, 2012 (Act 843) ɖe mɔ na wò be nàbia nusi míenya tso ŋuwò, eye nàna míaɖɔe ɖo. Ŋlɔ nya na {email}.',
  },
  pdf: 'Se la kple nutsotso agbalẽwo nye PDF. Ɖewohĩ asesẽ na screen reader. Gblɔe na mí ne èhiãe le mɔ bubu nu.',
  back: 'Trɔ yi aƒeme',
};
