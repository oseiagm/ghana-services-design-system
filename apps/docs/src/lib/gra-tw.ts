// The GRA website in Asante Twi. A first draft: a fluent speaker, and someone who knows tax, have to check it before it is published.
export const tw = {
  hours: { 'Monday to Friday, 8am to 5pm': 'Dwoada kɔsi Fiada, 8am kɔsi 5pm' },
  menu: { tax: 'Toɔ', tin: 'Nya wo toɔ nɔma', file: 'Kyerɛ wo sika na tua toɔ', safe: 'Tua toɔ dwoodwoo', contact: 'Frɛ yɛn', english: 'Wɔ Borɔfo mu', dates: 'Nna a ɛsɛ sɛ wokae', offices: 'Ɔfese', customs: 'Customs', complaint: 'Ka ɔhaw bi ho asɛm', privacy: 'Wo ho nsɛm', cookies: 'Cookie', access: 'Obiara betumi de adi dwuma' },
  home: {
    h1: 'Hunu toɔ a ɛsɛ sɛ wotua, ne berɛ a wobɛtua', lede: 'Kyerɛ sika a wonyaeɛ, tua wo toɔ, na nya mmoa wɔ baabi baako.', go: 'Kyerɛ wo sika na tua toɔ', account: 'Bue wo account wɔ intanɛt so (wɔ Borɔfo mu)',
    due: { title: 'Nna a ɛsɛ sɛ wokae', items: [['15', 'Bosome biara', 'PAYE ne withholding tax', '../taxes/paye/'], ['Awieɛ', 'Bosome biara mu adwumada a ɛtwa toɔ', 'VAT', '../taxes/vat/'], ['15', 'January, April, July ne October', 'Kaa a ɛfa nnipa ho toɔ, ne tax stamp', '../taxes/vehicle/'], ['30', 'April', 'Wo afe krataa (tax return)', 'file/']], more: 'Afe no mu nna nyinaa (wɔ Borɔfo mu)' },
    who: { title: 'Hwehwɛ wo toɔ (wɔ Borɔfo mu)', items: [['Meyɛ adwuma ma obi', '../taxes/paye/'], ['Meyɛ m\'ankasa m\'adwuma', '../taxes/self-employed/'], ['Mewɔ company', '../taxes/company/'], ['Mede efie anaa sotɔɔ ma hae', '../taxes/rent/'], ['Meka taxi, trotro anaa lɔre', '../taxes/vehicle/'], ['Mede nneɛma reba Ghana', '../customs/']] },
    pay: { title: 'Wontua toɔ wɔ GH₵ 588 a ɛdi kan bosome biara ho', text: 'Ɛno akyi no, toɔ no kɔ soro nkakrankakra. Wotua ɔfa biara toɔ wɔ sika a ɛwɔ saa ɔfa no mu nko ara ho. Sika a ɛboro GH₵ 50,000 bosome biara no, toɔ no yɛ 35%.', free: 'Toɔ biara nni ho', upTo: 'Kɔsi', go: 'Bu wo akatua ho toɔ (wɔ Borɔfo mu)' },
    safe: { title: 'Tua ma GRA, ɛnyɛ onipa bi', text: 'Fa portal no, *222#, sikakorabea anaa GRA ɔfese so, na gye risiiti berɛ biara. Wonnye ɔdwumayɛni bi nni? Frɛ [0800 900 110](tel:0800900110). Wontua hwee.', go: 'Sɛdeɛ wobɛtua toɔ dwoodwoo' }, contact: 'Ne GRA nkasa', visit: 'Baabi a yɛwɔ',
  },
  pages: {
    'register/': { title: 'Nya wo toɔ nɔma', lede: 'Wo Ghana Card nɔma no ne wo toɔ nɔma. Sɛ wowɔ kaad no a, na wowɔ nɔma no dada.', body: [
      { rows: [['Ka', 'Wontua hwee'], ['Deɛ wohia', 'Ghana Card'], ['Hwan na ɔhia', 'Obiara a ɔnya sika wɔ Ghana']] },
      { h: 'Sɛ wowɔ Ghana Card a' }, { steps: [['Bue wo account', 'Fa nɔma a ɛwɔ wo kaad so no bue account wɔ GRA portal no so. [Sɛdeɛ wobɛyɛ (wɔ Borɔfo mu)](../file/account/).'], ['Paw toɔ a wotua', 'Wɔn a wɔyɛ foforɔ bisa toɔ a ɛfa wɔn ho, te sɛ income tax. Wobɛtumi ayɛ wɔ ɔfese nso.'], ['Kyerɛ wo sika na tua', 'Sɛ GRA de toɔ no ka wo account ho a, wobɛtumi ayɛ ne nyinaa wɔ intanɛt so.']] }, { go: 'Kɔ GRA portal no so (wɔ Borɔfo mu)', href: '{portal}', large: true },
      { h: 'Sɛ wonni Ghana Card a' }, 'Nya bi firi National Identification Authority hɔ. GRA ɔfese bi wɔ baabi a wobɛtumi ayɛ registration. Di kan frɛ {free} na hwɛ sɛ wɔabue.', 'Sɛ wofiri ɔman foforɔ so na wote Ghana a, wohia non-citizen Ghana Card.',
      { h: 'Sɛ wowɔ TIN dadaa a' }, 'Ɛsɛ sɛ wɔde TIN dadaa no ka wo Ghana Card no ho. Fa mmienu no nyinaa kɔ GRA ɔfese biara. Sɛ wowɔ TIN bebree a, fa ne nyinaa kɔ.',
      { h: 'Baabi a wobɛhia nɔma no' }, { list: ['Sɛ wobue account wɔ sikakorabea', 'Sɛ woyɛ adwuma, kaa anaa asaase ho registration', 'Sɛ wogye passport anaa driver\'s licence', 'Sɛ wogye nneɛma firi po so anaa wiemhyɛn gyinabea'] }] },
    'file/': { title: 'Kyerɛ wo sika na tua toɔ', lede: 'Tax return yɛ krataa a ɛkyerɛ GRA sika a wonyaeɛ. Fa afe a atwam no deɛ kɔma ansa na 30 April atwam.', body: [
      { go: 'Yɛ wɔ GRA portal no so (wɔ Borɔfo mu)', href: '{portal}', large: true },
      { h: 'Hwan na ɛsɛ sɛ ɔyɛ' }, { list: ['Wonya sika firi baabiara, te sɛ adwuma, edwa anaa efie a wode ma hae.', 'Wowɔ adwuma a woayɛ ho registration, wo nko ara anaa wo ne afoforɔ.', 'Wohwɛ company, trust anaa aban adwuma so.'] }, 'Wo adwumawura de wo akatua ho PAYE kɔma GRA bosome biara. W\'ankasa wo krataa no boaboa wo sika nyinaa ano, na ɛma wotumi bisa sɛ wɔte toɔ no so anaa wɔmma wo sika no bi nsan mma.',
      { h: 'Sɛdeɛ woyɛ no wɔ intanɛt so' }, { steps: [['Kɔ wo account mu', 'Wohia account. [Bue bi (wɔ Borɔfo mu)](../file/account/) sɛ ɛyɛ wo mpɛn a ɛdi kan a.'], ['Bue krataa no', 'GRA hyɛ emu bi ma wo. Hwɛ ne nyinaa yie ansa na woatoa so.'], ['Fa wo nkrataa ka ho', 'Fa withholding certificate ne adanseɛ foforɔ to so sɛ PDF anaa CSV.'], ['Fa kɔ', 'Wobɛnya nkra a ɛkyerɛ sɛ GRA nsa aka. Kora so.'], ['Tua', 'Tua deɛ wode no da no ara.']] },
      { h: 'Akwan a wobɛfa so atua' }, { list: ['Mobile money anaa bank card, wɔ portal no so', '*222#, wɔ fon biara so. Intanɛt ho nhia', 'Sikakorabea'] }, 'Sɛ wotua toɔ a ɛyɛ mmerɛ ma nnwuma nketewa a, frɛ *880#.',
      { h: 'Sɛ wopɛ sɛ wode krataa yɛ a' }, '[Nya krataa no (wɔ Borɔfo mu)](../forms/), hyɛ no ma, fa wo nsa hyɛ aseɛ, na fa kɔ [ɔfese a ɛbɛn wo (wɔ Borɔfo mu)](../offices/). Adwumayɛfoɔ no bɛboa wo.',
      { h: 'Sɛ woaka akyi a' }, 'Yɛ no ntɛm. Ka a wobɛtua wɔ akyirika ho no yɛ GH₵ 500, ne GH₵ 10 wɔ da biara ho. Frɛ {free} na wo ne GRA nkasa fa toɔ a wobɛtua no nkakrankakra ho.'] },
    'help/pay-safely/': { title: 'Tua toɔ dwoodwoo', lede: 'Hunu onipa a wo ne no redi, na ntua ka biara a wonnya ho risiiti.', body: [
      { h: 'Hwɛ onipa no' }, 'GRA adwumayɛfoɔ hyɛ din tag na wɔkura ID kaad. Ka sɛ wɔmfa nkyerɛ wo. Sɛ wonnye no nni a, ntua hwee. Frɛ {free}.',
      { h: 'Hwɛ kwan a wofa so tua' }, { list: ['Tua wɔ portal no so, *222# so, sikakorabea anaa GRA ɔfese.', 'Mfa sika nkɔ onipa ankasa fon nɔma so.', 'Gye risiiti wɔ ka biara ho.', 'Nkyerɛ obiara wo password, anaa kood a aba wo fon so.'] },
      { h: 'Sɛ obi bisa wo adanmudeɛ (bribe) a' }, 'Ntua, na mfa bi mma obiara. Ka sɛ wopɛ sɛ wohu ne panin. Afei bɔ ho amaneɛ.', { rows: [['Kyerɛw', 'Din a ɛwɔ tag no so, baabi a ɛsiiɛ, da no ne deɛ wɔkaeɛ'], ['Kora so', 'Nkra, risiiti ne fon nɔma biara']] }, 'Frɛ {free}, fa WhatsApp nkra kɔ {wa1}, anaa kyerɛw email kɔ {care}.',
      { notice: 'Ɛtia mmara', text: 'Obi a ɔgye toɔ a ɔnni ho tumi no, wɔbɛtumi ama watua sika no mmɔho mmienu.' }, 'Adwumayɛfoɔ no ansom wo yie? [Ka ho asɛm (wɔ Borɔfo mu)](../help/complaint/).'] },
    'contact/': { title: 'Frɛ yɛn', lede: 'Sɛ wofrɛ nɔma titire no a, wontua hwee.', body: [
      { contact: 'Ghana Revenue Authority', visit: 'Baabi a yɛwɔ' }, 'Aban nnapɔnna no, ɔfese no to mu. Krataa kɔ {post}.', { h: 'WhatsApp' }, 'Fa nkra kɔ {wa1} anaa {wa2}.', { h: 'Mmoa wɔ portal no ho' }, 'Frɛ {desk1} anaa {desk2}.',
      { h: 'Bra ɔfese' }, '[Hwehwɛ ɔfese a ɛbɛn wo (wɔ Borɔfo mu)](../offices/).', { h: 'Biribi ankɔ yie' }, '[Ka ho asɛm (wɔ Borɔfo mu)](../help/complaint/), anaa [bɔ obi a ɔbisaa adanmudeɛ ho amaneɛ](help/pay-safely/).'] },
    'cookies/': { title: 'Cookie', lede: 'Cookie yɛ fael ketewa a wɛbsaet de sie wo fon anaa kɔmputa so.', body: [] },
    'privacy/': { title: 'Wo ho nsɛm', lede: 'Wobɛtumi de wɛbsaet yi adi dwuma a wonka onipa ko a woyɛ.', body: [
      { h: 'Deɛ yɛgye' }, 'Account ho nhia wo wɔ ha. Yɛmfa cookie nkyerɛ wo dawurobɔ, na yɛnni w\'akyi nkɔ wɛbsaet foforɔ so.', { rows: [['Sɛ woka sɛ kratafa bi aboa wo anaa', '"Aane" anaa "Dabi" nko ara'], ['Sɛ wopaw cookie', 'Wo mmuaeɛ no, na ɛda wo ara wo fon anaa kɔmputa so']] }, 'Hwɛ [cookie a yɛde di dwuma](cookies/).',
      { h: 'Wo toɔ ho nsɛm' }, 'Wɛbsaet yi mmisa wo Ghana Card nɔma, TIN anaa sika da. GRA portal no nko ara so na wode saa nsɛm no ma.',
      { h: 'Wo hokwan' }, 'Data Protection Act, 2012 (Act 843) bɔ wo ho nsɛm ho ban. Sɛ wopɛ sɛ wobisa deɛ GRA wɔ fa wo ho a, kyerɛw kɔ {email}. Sɛ mmuaeɛ no nsɔ w\'ani a, wobɛtumi aka akyerɛ Data Protection Commission.'] },
    'accessibility/': { title: '', lede: '', body: ['Nkrataa ne mmara no yɛ fael a ɛfiri gra.gov.gh. Ebi yɛ den ma screen reader. Bisa yɛn sɛ wohia no ɔkwan foforɔ so a.'] },
    'thanks/': { title: '', lede: '', body: [{ go: 'San kɔ fie', href: '' }] },
  },
};
