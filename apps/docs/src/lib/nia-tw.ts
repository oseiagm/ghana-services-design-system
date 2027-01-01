// The NIA website in Asante Twi. A first draft: a fluent speaker has to check it before it is published.
export const tw = {
  free: 'Wontua hwee',
  hours: { 'Monday to Friday, 8am to 5pm': 'Dwoada kɔsi Fiada, 8am kɔsi 5pm', 'Day and night, every day': 'Awia ne anadwo, da biara', '8am to 4pm': '8am kɔsi 4pm', '9.30am to 6.30pm': '9.30am kɔsi 6.30pm' },
  menu: { first: 'Kaad a ɛdi kan', replace: 'Kaad a ayera', details: 'Sesa wo ho nsɛm', fees: 'Ka', offices: 'Ɔfese', contact: 'Frɛ yɛn', card: 'Nya kaad', help: 'Nya mmoa', english: 'Wɔ Borɔfo mu', children: 'Mmɔfra kaad', abroad: 'Ghanafoɔ a wɔwɔ amannɔne', foreign: 'Wɔn a wɔnyɛ Ghanafoɔ', complaint: 'Ka ɔhaw anaa nsisie ho asɛm', privacy: 'Wo ho nsɛm', cookies: 'Cookie', access: 'Obiara betumi de adi dwuma' },
  home: {
    h1: 'Deɛn na wohia wɔ wo Ghana Card ho?', intro: 'Paw deɛ ɛfa wo ho. Wobɛhu ka a wobɛtua, deɛ wode bɛkɔ, ne baabi a wobɛkɔ.', go: 'Toa wo application no so (wɔ Borɔfo mu)',
    cases: [
      { need: 'Mennyaa kaad da', path: 'first-card/', take: 'Obiara a wadi mfeɛ 15 anaa deɛ ɛboro saa', price: 'Wontua hwee, anaa {first} firi mfeɛ 25' },
      { need: 'Me kaad ayera, wɔawia anaa asɛe', path: 'change/replace/', take: 'Di kan kɔ polisifoɔ hɔ', price: '{replace}' },
      { need: 'Me ho nsɛm no yɛ mfomsoɔ, anaa asesa', path: 'change/details/', take: 'Ka kyerɛ yɛn wɔ nnafua 30 mu', price: 'Wontua hwee, anaa {changeCard} ne kaad foforɔ' },
      { need: 'Me ba hia kaad', path: '../first-card/children/', take: 'Firi mfeɛ 6. Wɔ Borɔfo mu', price: 'Wontua hwee' },
      { need: 'Mayɛ registration, nanso mennyaa me kaad', path: '../first-card/collect/', take: 'Nyɛ registration bio. Wɔ Borɔfo mu', price: 'Wontua hwee' },
    ],
    hold: { title: 'Seesei deɛ, wontumi nsesa da a wɔwoo wo.', text: 'Ɛhyɛɛ aseɛ wɔ 9 November 2026.', more: 'Deɛ yei kyerɛ (wɔ Borɔfo mu)' },
    office: { title: 'Hwehwɛ ɔfese a ɛbɛn wo', text: 'District ɔfese wɔ Ghana mmeaeɛ dodoɔ no ara. Paw wo region na hwɛ fon nɔma ne digital address.', label: 'Region', all: 'Region nyinaa', button: 'Kyerɛ me', premium: 'Ɔfese a wɔabue awia ne anadwo (wɔ Borɔfo mu)', alt: 'NIA adwumayɛfoɔ baasa rekyerɛ odwadini bi krataa wɔ dwa so' },
    before: { title: 'Ansa na wobɛkɔ', items: [['Fa kwan pa so tua ka', 'Frɛ *771#, anaa tua wɔ CalBank. Ɔfese no nnye sika wɔ nsam. [Hwɛ ka nyinaa](fees/)'], ['Kenkan krataa no', 'Hwɛ atwerɛdeɛ biara yie ansa na wode wo nsa ahyɛ aseɛ. Sɛ wohu mfomsoɔ akyire yi a, wobɛtua ka.'], ['Obi rebisa sika ka ho?', 'Ntua. [Ka deɛ asi kyerɛ yɛn (wɔ Borɔfo mu)](../help/complaints/)']] },
    copy: { title: 'Obiara nni ho kwan sɛ ɔyɛ wo kaad photocopy', text: 'Firi 9 June 2026, ɛsɛ sɛ bank, kampani anaa aban ɔfese hwɛ wo nsatea ahyɛnsodeɛ anaa w\'anim. Wɔnni ho kwan sɛ wɔhwɛ wo kaad no kɛkɛ, anaa wɔyɛ photocopy.', button: 'Hunu wo hokwan (wɔ Borɔfo mu)' },
  },
  centres: {
    region: 'Region', allRegions: 'Region nyinaa', kind: 'Ɔfese ko', allKinds: 'Ne nyinaa', kinds: { district: 'District ɔfese', premium: 'Premium centre', '24-hour': '24-hour centre', 'non-citizen': 'Wɔn a wɔnyɛ Ghanafoɔ' }, tags: { district: '', regional: 'Regional ɔfese', '24-hour': '24-hour centre', 'non-citizen': 'Wɔn a wɔnyɛ Ghanafoɔ', premium: 'premium centre' },
    name: 'Baabi no din', one: 'Ɔfese {n}', many: 'Ɔfese {n}', none: 'Yɛannya ɔfese biara. Sɔ din anaa region foforɔ hwɛ.', open: 'Ɔfese dodoɔ no ara bue Dwoada kɔsi Fiada, 8am kɔsi 5pm. Sɛ berɛ no yɛ foforɔ a, wobɛhu wɔ ɔfese no ho.', map: 'wɔ map so',
    call: 'Frɛ ansa na woakɔ akyirikyiri', callText: 'Ebia ɔfese no ato mu, anaa network nni hɔ. Sɛ wɔannye so a, frɛ ɔfese kɛseɛ no wɔ {phone}.', more: 'Wopɛ sɛ wokɔ anwummerɛ anaa nnawɔtwe awieeɛ? Hwɛ [premium ne 24-hour centre (wɔ Borɔfo mu)](../centres/premium/).',
  },
  pages: {
    'first-card/': { title: 'Nya wo Ghana Card a ɛdi kan', lede: 'Ghanafoɔ a wɔte Ghana na wɔadi mfeɛ 15 anaa deɛ ɛboro saa.', body: [
      { rows: [['Ka', 'Wontua hwee sɛ wonnii mfeɛ 25 a. {first} firi mfeɛ 25'], ['Baabi', 'District ɔfese biara. Ɛsɛ sɛ wo ara wokɔ'], ['Berɛ a ɛgye', 'Wɔprint kaad dodoɔ no ara da no ara']] }, { go: 'Hyɛ aseɛ wɔ online (wɔ Borɔfo mu)', href: '{portal}', large: true },
      { h: 'Deɛ wode bɛkɔ' }, 'Fa yeinom mu baako. Fa original no, ɛnyɛ photocopy:', { list: ['Birth certificate a ɛfiri Births and Deaths Registry', 'Ghana passport a ne berɛ ntwaam', 'Certificate of naturalisation anaa registration, sɛ wobɛyɛɛ Ghanani akyire yi a'] }, 'Fa wo fie digital address nso ka ho. Sɛ wowɔ SSNIT, NHIS, tax, voter anaa driver\'s licence kaad a, fa ba. Sɛ wonni bi mpo a, wobɛtumi ayɛ registration.',
      { h: 'Deɛ wobɛyɛ' }, { steps: [['Hyɛ aseɛ wɔ online, anaa kɔ ɔfese', 'Wobɛtumi ahyɛ aseɛ wɔ portal no so. Sɛ woanyɛ saa a, adwumayɛfoɔ no bɛboa wo ma woahyɛ form no ma.'], ['Kyerɛ wo nkrataa', 'Ɔdwumayɛni bɛhwɛ, na wabisa wo nsɛm bi.'], ['Ma wo nsatea, w\'ani ne wo mfonini', 'Wɔbɛscan wo nsatea nyinaa ne w\'ani mmienu. Afei wode wo nsa bɛhyɛ aseɛ.'], ['Hwɛ krataa no yie', 'Wɔbɛprint wo ho nsɛm. Kenkan ne nyinaa ansa na wode wo nsa ahyɛ aseɛ. Sɛ wohu mfomsoɔ berɛ a wɔaprint kaad no awie a, wobɛtua ka.'], ['Gye wo kaad', 'Wɔbɛhwɛ wo nsatea, na wɔde kaad no ama wo. Sɛ light anaa network nni hɔ a, wɔbɛka da ne baabi a wobɛgye akyerɛ wo.']] },
      { h: 'Sɛ wonni nkrataa' }, 'Obusuani a ɔwɔ Ghana Card bɛtumi aka ntam adi adanseɛ ama wo. Nnipa foforɔ mmienu nso bɛtumi ayɛ saa. [Hwɛ sɛdeɛ ɛteɛ (wɔ Borɔfo mu)](../first-card/vouching/).',
      { h: 'Sɛ woayɛ registration dada' }, 'So woyɛɛ registration wɔ 2008 kɔsi 2018? Ɛneɛ ɛsɛ sɛ woyɛ bio.', 'So woyɛɛ no akyire yi, na woannya wo kaad? Nyɛ registration bio. Ɛtia mmara. Ka kyerɛ ɔfese no na wɔnhwehwɛ wo nsɛm na wɔnprint wo kaad.',
      { h: 'Sɛ wodi dɛm' }, 'Adwumayɛfoɔ no bɛboa wo. Wobɛtumi de obusuani anaa adamfo aba.', { go: 'Hwehwɛ ɔfese', href: 'centres/' }] },
    'change/replace/': { title: 'Kaad a ayera, wɔawia anaa asɛe', lede: 'Di kan ka kyerɛ polisifoɔ. Afei kɔ NIA ɔfese.', body: [
      { rows: [['Ka', '{replace} wɔ district ɔfese'], ['Baabi', 'NIA ɔfese biara a ɛwɔ Ghana'], ['Onipa a ɛsɛ sɛ ɔkɔ', 'Wo ara, ɛfiri sɛ wɔbɛhwɛ wo nsatea']] },
      { h: 'Deɛ wode bɛkɔ' }, { list: ['Police extract no, original. Wɔnnye photocopy, nanso wɔde wo deɛ bɛma wo bio', 'Kaad a asɛe no, sɛ ɛda so wɔ wo nkyɛn a'] },
      { h: 'Deɛ wobɛyɛ' }, { steps: [['Kɔ polisi station a ɛbɛn wo', 'Ka sɛ wo kaad ayera, wɔawia anaa asɛe, na bisa police extract.'], ['Kɔ NIA ɔfese', 'Wɔne wo bɛhyɛ form no ma. Fa wo nsa hyɛ aseɛ, anaa fa wo kokurobetie.'], ['Twɛn ma wɔnpene so', 'Ɔdwumayɛni foforɔ bɛhwɛ. Sɛ wɔampene so a, wɔbɛkyerɛ wo deɛ enti.'], ['Tua ka', 'Frɛ *771#, fa CalBank app, anaa kɔ CalBank biara. NIA ɔfese nnye sika wɔ nsam.'], ['Gye wo kaad foforɔ', 'Wɔbɛgye wo nsatea, w\'ani ne wo mfonini bio. Afei wɔbɛprint kaad no ama wo.']] }, { go: 'Hwehwɛ ɔfese', href: 'centres/' }] },
    'change/details/': { title: 'Siesie anaa sesa wo ho nsɛm', lede: 'Address foforɔ, mfomsoɔ wɔ wo kaad so, anaa nsesaeɛ wɔ w\'asetena mu.', body: [
      { notice: 'Seesei deɛ, wontumi nsesa da a wɔwoo wo', text: 'NIA gyaeɛ yei wɔ 9 November 2026. NIA bɛka berɛ a ɛbɛsan ahyɛ aseɛ. [Kenkan pii (wɔ Borɔfo mu)](../change/name-or-date-of-birth/).', kind: 'warning' },
      { rows: [['Ka', 'Wontua hwee, anaa {changeCard} sɛ wohia kaad foforɔ a'], ['Berɛ', 'Nnafua 30 mu, firi da a nsesaeɛ no baeɛ. Ɛyɛ mmara'], ['Berɛ a ɛgye', 'Ɛnyɛ da no ara berɛ nyinaa. NIA bɛka akyerɛ wo']] },
      { h: 'Deɛ wode bɛkɔ' }, { list: ['Wo Ghana Card', 'Krataa a ɛkyerɛ nsesaeɛ no'] }, 'Adanseɛ ho nhia sɛ woresesa fon nɔma, email, address, next of kin, wo kunu anaa wo yere ho nsɛm, anaa kasa a woka.',
      { h: 'Deɛ wobɛyɛ' }, { steps: [['Kyerɛ wo nkrataa', 'Ɔdwumayɛni bɛhwɛ deɛ wopɛ sɛ wosesa.'], ['Fa wo nsa hyɛ aseɛ', 'Wɔne wo bɛhyɛ form no ma. Ɔdwumayɛni foforɔ bɛpene so, anaa ɔbɛkyerɛ wo deɛ enti a wɔampene so.'], ['Tua ka, sɛ ɛwɔ hɔ a', 'Frɛ *771#, fa CalBank app, anaa kɔ CalBank biara. NIA ɔfese nnye sika wɔ nsam.'], ['Hwɛ krataa no yie', 'Kenkan nsɛm foforɔ no ansa na wode wo nsa ahyɛ aseɛ.'], ['Gye wo kaad foforɔ', 'Nsesaeɛ no bi hia kaad foforɔ. Ɛno deɛ, wɔbɛgye dada no.']] },
      { h: 'Din foforɔ' }, 'Ɛsɛ sɛ din foforɔ no di kan ba Ghana Gazette mu. NIA nnye marriage certificate, affidavit anaa receipt a ɛfiri Assembly Press. [Hwɛ mmara no (wɔ Borɔfo mu)](../change/name-or-date-of-birth/).', { go: 'Hwehwɛ ɔfese', href: 'centres/' }] },
    'fees/': { title: 'Ka', lede: 'Ka a wotua firi 2 February 2026.', body: [
      { h: 'Wɔ Ghana' }, 'District ɔfese na ne boɔ yɛ fo paa. Wɔ premium ne 24-hour centre no, wotua pii, nanso wopaw berɛ a ɛyɛ ma wo.', { table: 'ghana', caption: 'Ka wɔ Ghana', columns: ['Adwuma', 'District ɔfese', 'Premium centre', '24-hour centre'], labels: ['Kaad a ɛdi kan, wonnii mfeɛ 25', 'Kaad a ɛdi kan, woadi mfeɛ 25 anaa deɛ ɛboro saa', 'Kaad a ayera, wɔawia anaa asɛe', 'Kaad a ne berɛ atwam', 'Sesa wo ho nsɛm, a kaad foforɔ nka ho', 'Sesa wo ho nsɛm, ne kaad foforɔ', 'Sesa wo nationality kɔ Ghanani'] },
      { h: 'Sɛdeɛ wotua' }, { list: ['Frɛ *771#.', 'Fa CalBank app.', 'Kɔ CalBank biara.'] }, { notice: 'Mfa sika mma wɔ nsam da', text: 'NIA ɔfese nnye sika wɔ nsam, na adwumayɛfoɔ nni ho kwan sɛ wɔbisa deɛ ɛboro ka a ɛwɔ ha. [Ka ho asɛm (wɔ Borɔfo mu)](../help/complaints/).', kind: 'warning' },
      { h: 'Ka foforɔ' }, '[Ghanafoɔ a wɔwɔ amannɔne, wɔn a wɔnyɛ Ghanafoɔ, ne dwanekɔbeafoɔ (wɔ Borɔfo mu)](../fees/)'] },
    'centres/': { title: 'Hwehwɛ ɔfese', lede: 'NIA ɔfese a ɛwɔ region 16 no nyinaa mu.', body: [] },
    'contact/': { title: 'Frɛ yɛn', lede: 'Frɛ Dwoada kɔsi Fiada, 8am kɔsi 5pm. Sɛ ɛfa ɔfese baako ho a, frɛ saa ɔfese no.', body: [
      { h: 'Wo kaad ho nsɛm' }, 'Frɛ {phone1}, {phone2}, {phone3} anaa {phone4}. Anaa kyerɛw kɔ {email}.', { h: 'Ɔfese a ɛbɛn wo' }, 'Ɔfese biara wɔ n\'ankasa fon nɔma. [Hwehwɛ ɔfese](centres/).', { h: 'Nsisie ne ɔhaw' }, 'Sɛ odwumayɛni bi bisa wo sika, anaa obi annye wo kaad a, ka kyerɛ yɛn. [Sɛdeɛ wobɛka (wɔ Borɔfo mu)](../help/complaints/).', { contact: 'Ɔfese kɛseɛ', visit: 'Baabi a yɛwɔ' },
      { h: 'Bɔ wo ho nsɛm ho ban' }, 'Mfa wo kaad mfonini nhyɛ email mu. Yɛmmisa wo password anaa PIN da.'] },
    'cookies/': { title: 'Cookie', lede: 'Cookie yɛ fael ketewa a wɛbsaet de sie wo fon anaa kɔmputa so.', body: [] },
    'privacy/': { title: 'Wo ho nsɛm', lede: 'Deɛ wɛbsaet yi gye, ne deɛ enti.', body: [
      { h: 'Deɛ yɛgye' }, 'Account ho nhia wo. Wɛbsaet yi mmisa wo Ghana Card nɔma, wo nkrataa anaa sika da. Yɛmfa cookie nkyerɛ wo dawurobɔ. Hwɛ [cookie a yɛde di dwuma](cookies/).',
      { h: 'Sɛ woyɛ application a' }, 'Woyɛ application wɔ NIA portal so. Ɛyɛ wɛbsaet foforɔ. Ɛhɔ, anaa wɔ ɔfese, na wode wo ho nsɛm, wo nsatea ne wo mfonini ma.',
      { h: 'Baabi a wɔde wo nsɛm sie' }, 'Wɔde wo nsɛm sie National Identity Register mu. Gye sɛ NIA ama kwan na mmara pene so ansa na kampani anaa ɔfese bi atumi ahwɛ.',
      { h: 'Wo hokwan' }, 'Data Protection Act, 2012 (Act 843) ma wo kwan sɛ wobisa deɛ wɔwɔ fa wo ho, na wose wɔnsiesie mfomsoɔ. Kyerɛw kɔ {email}.'] },
    'accessibility/': { title: '', lede: '', body: ['Portal a wɔyɛ application wɔ so no yɛ wɛbsaet foforɔ, na nkrataa no yɛ PDF. Ebia ɛrenyɛ adwuma yie ne screen reader anaa keyboard. Frɛ yɛn sɛ wohia mmoa a.'] },
    'thanks/': { title: '', lede: '', body: [{ go: 'San kɔ fie', href: '' }] },
  },
};
