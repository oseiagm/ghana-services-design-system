// The Health website in Asante Twi. A first draft: a fluent speaker, and a health worker for the medical words, have to check it before it is published.
export const tw = {
  hours: { 'Monday to Friday, 8am to 5pm': 'Dwoada kɔsi Fiada, 8am kɔsi 5pm' },
  menu: { where: 'Baabi a wobɛkɔ', ambulance: 'Frɛ ambulance', insurance: 'NHIS', vaccines: 'Mmɔfra vaccine', contact: 'Frɛ yɛn', call: 'Frɛ ambulance: 112', care: 'Nya ayaresa', english: 'Wɔ Borɔfo mu', free: 'Ayaresa a wontua hwee', fund: 'MahamaCares', alerts: 'Nyarewa ho kɔkɔbɔ', complaint: 'Ka ɔhaw bi ho asɛm', privacy: 'Wo ho nsɛm', cookies: 'Cookie', access: 'Obiara betumi de adi dwuma' },
  home: {
    alt: 'Nɛɛsefoɔ baanan a wɔresere',
    h1: 'Hwehwɛ ayaresa wɔ baabi a ɛbɛn wo', lede: 'Klinik a ɛbɛn wo no bɛtumi ahwɛ w\'apɔmuden na asa nyarewa a ɛtaa ba. Wɔ mansini pii mu no, wontua hwee.', go: 'Baabi a wobɛnya ayaresa',
    urgent: { ask: 'So obi nkwa da asiane mu?', call: 'Frɛ [112](tel:112). Wontua hwee, awia ne anadwo, wɔ network biara so.', more: 'Deɛ wobɛka berɛ a worefrɛ' },
    need: { title: 'Mepɛ sɛ', items: [['Mehwehwɛ klinik anaa asopiti', 'care/'], ['Menya NHIS kaad anaa meyɛ no foforɔ', 'care/insurance/'], ['Me ba nya vaccine', 'care/vaccines/'], ['Mefrɛ ambulance', 'care/emergency/'], ['Menya mmoa tua kokoram (cancer) ayaresa ho ka (wɔ Borɔfo mu)', '../programmes/mahamacares/']] },
    ladder: { title: 'Hyɛ aseɛ wɔ baabi a ɛbɛn wo', text: 'Mmeaeɛ mmiɛnsa a ɛdi kan no sa nyarewa a ɛtaa ba. Sɛ ɛho hia a, wɔbɛma woakɔ asopiti. Sɛ ɛyɛ asiane a, wobɛtumi akɔ asopiti tee.', where: ['Wɔ wo mpɔtam', 'Wɔ wo sub-district mu', 'Wɔ nkuro akɛseɛ mu', 'Wɔ wo mansini mu', 'Wɔ region dodoɔ no ara mu', 'Wɔ nkuropɔn kakraa bi mu'], free: 'Wontua hwee wɔ mansini a ɛka ho mu', pay: 'Fa wo NHIS kaad kɔ', actions: [['Nya NHIS kaad', 'care/insurance/'], ['Ayaresa a wontua hwee (wɔ Borɔfo mu)', '../programmes/free-primary-health-care/']] },
    contact: 'Bra ministry no hɔ anaa frɛ', visit: 'Baabi a yɛwɔ',
  },
  pages: {
    'care/': { title: 'Baabi a wobɛnya ayaresa', lede: 'Di kan kɔ klinik a ɛbɛn wo. Sɛ ɛho hia a, wɔbɛma woakɔ asopiti.', body: [
      { notice: 'Sɛ ɛyɛ asiane a, frɛ 112', text: 'Wontua hwee, awia ne anadwo. [Berɛ a ɛsɛ sɛ wofrɛ, ne deɛ wobɛka](care/emergency/).', kind: 'danger' },
      { h: 'Hwehwɛ klinik anaa asopiti' }, 'Ghana Health Service akyerɛw klinik ne asopiti a ɛboro 10,000 din. Wobɛtumi de baabi a wowɔ ahwehwɛ.', { go: 'Hwehwɛ wɔ ha (wɔ Borɔfo mu)', href: '{finder}' }, 'Wonni intanɛt? Frɛ Ghana Health Service wɔ {ghs}.',
      { h: 'Deɛ baabiara yɛ' }, { rowsOf: [['CHPS compound', 'Wɔ wo mpɔtam', 'Wɔhwɛ apemfoɔ ne mmɔfra nkumaa, na wɔsa nyarewa nketewa.'], ['Health centre', 'Wɔ wo sub-district mu', 'Wɔsa nyarewa te sɛ atiridiinini (malaria), wɔyɛ test, na wɔma nnuro.'], ['Polyclinic', 'Wɔ nkuro akɛseɛ mu', 'Wɔhwɛ ayarefoɔ a wɔba na wɔkɔ fie da no ara, na wɔyɛ operation nketewa.'], ['District hospital', 'Wɔ wo mansini mu', 'Wɔhwɛ asiane mu ayarefoɔ awia ne anadwo. Wɔgye awoɔ, yɛ operation, na wɔhwɛ mmɔfra.'], ['Regional hospital', 'Wɔ region dodoɔ no ara mu', 'Wɔhwɛ ayarefoɔ a district hospital ama wɔaba hɔ.'], ['Teaching hospital', 'Wɔ nkuropɔn kakraa bi mu', 'Ɛhɔ na adɔkotafoɔ a wɔasua nyarewa titire ho adeɛ wɔ, te sɛ akoma ne ani yareɛ.']] },
      { h: 'Deɛ wode bɛkɔ' }, { list: ['Wo Ghana Card, anaa ID foforɔ a ɛkyerɛ sɛ wote hɔ.', 'Wo NHIS kaad, sɛ wowɔ bi a. Ɛho hia wɔ district, regional ne teaching hospital.', 'Krataa a klinik no de ama wo (referral), sɛ wɔrema woakɔ asopiti a.'] }, 'Sɛ klinik no ka wɔn a wɔma ayaresa a wontua hwee ho a, NHIS kaad ho nhia wo.'] },
    'care/emergency/': { title: 'Frɛ ambulance', lede: 'Frɛ 112. Wontua hwee, wɔ network biara so, awia ne anadwo, wɔ Ghana baabiara.', body: [
      { go: 'Frɛ 112 seesei', href: 'tel:112', large: true },
      { h: 'Berɛ a ɛsɛ sɛ wofrɛ' }, 'Frɛ berɛ a ebia obi nkwa da asiane mu. Nhwɛsoɔ:', { list: ['yareɛ denden anaa opira kɛseɛ', 'onipa no atɔ beraw', 'ɔntumi nhome yie', 'ne koko mu yɛ no ya', 'ebia ɔanya stroke', 'mogya pii refiri no', 'akwanhyia wɔ kwan so', 'asiane wɔ nyinsɛn anaa awoɔ mu'] },
      { h: 'Deɛ wobɛka' }, { list: ['Wo din ne wo fon nɔma.', 'Baabi pɛpɛɛpɛ a wowɔ, ne biribi a nnipa nim a ɛbɛn hɔ.', 'Deɛ asi.', 'Nnipa dodoɔ a wɔhia mmoa, ne sɛdeɛ wɔn ho teɛ.'] },
      { h: 'Berɛ a woretwɛn' }, { list: ['Ma wo bo ntɔ wo yam, na hwɛ sɛ asiane biara nni hɔ.', 'Yɛ deɛ onipa a ɔwɔ fon no so no ka kyerɛ wo.', 'Ma ɔyarefoɔ no ho ntɔ no.', 'Nyi obi a wapira kɛseɛ mfiri hɔ, gye sɛ ɛho hia paa.', 'Soma obi ma ɔnkɔkyerɛ ambulance no kwan.'] },
      { h: 'So wobɛtua ka?' }, 'Mpɛn pii no, Ghana aban na ɛtua ambulance ho ka wɔ asiane mu. Ebia wobɛtua ka wɔ nnwuma titire bi ho.', 'Mpɛn pii no, obusuani baako bɛtumi ne ɔyarefoɔ no akɔ, sɛ kwan wɔ hɔ a.',
      { h: 'Nsɛm foforɔ' }, 'Sɛ ɛnyɛ asiane a, frɛ National Ambulance Service wɔ {amb1} anaa {amb2}. {hours}.'] },
    'care/vaccines/': { title: 'Mmɔfra vaccine', lede: 'Vaccine bɔ wo ba ho ban firi nyarewa a ɛyɛ den ho. Wobɛnya wɔ aban klinik ne asopiti.', body: [
      { h: 'Deɛ wo ba hia, ne berɛ a ɔhia' }, { table: 'vaccines', caption: 'Ghana nhyehyɛeɛ, firi awoɔ kɔsi mfeɛ 9', columns: ['Berɛ', 'Deɛ ɔnya'], labels: ['Awoɔ da', 'Nnawɔtwe 6', 'Nnawɔtwe 10', 'Nnawɔtwe 14', 'Abosome 6', 'Abosome 7', 'Abosome 9', 'Abosome 12', 'Abosome 18', 'Abosome 24', 'Mfeɛ 9'] }, 'Yɛde Borɔfo na akyerɛw vaccine no din, sɛdeɛ wɔkyerɛw no klinik no. "Dose" kyerɛ mpɛn dodoɔ a wanya.',
      '* Malaria ne HPV vaccine nnuruu baabiara. Bisa wo klinik sɛ wɔwɔ bi a.', 'Sɛ wo ba di abosome 18 a, ɛsɛ sɛ ɔnya ntontom net a aduro wɔ ho nso.',
      { h: 'Sɛ wo ba annya baako a' }, 'Kɔ wo klinik na wo ne ayaresafoɔ nkasa. Wɔwɔ kwan a wɔfa so boa mmɔfra a wɔannya bi.',
      { h: 'Apemfoɔ ne mpanimfoɔ' }, 'Apemfoɔ bɛtumi anya tetanus ne diphtheria (Td) vaccine. COVID-19 vaccine wɔ hɔ ma obiara a wadi mfeɛ 15 anaa deɛ ɛboro saa.',
      { notice: 'Bisa ayaresafoɔ fa wo ara wo ba ho', text: 'Yei yɛ ɔman no nhyehyɛeɛ. Wo klinik bɛkyerɛ wo deɛ wo ba anya, ne deɛ ɛdi hɔ. [Hwehwɛ klinik](care/).' }], },
    'care/insurance/': { title: 'Apɔmuden insurance (NHIS)', lede: 'NHIS tua ayaresa dodoɔ no ara ho ka, wɔ klinik ne asopiti a ɛwɔ Ghana nyinaa.', body: [
      'Obiara a ɔte Ghana bɛtumi de ne ho ahyɛ mu. Ɛdi afe baako, na afei woyɛ no foforɔ.',
      { h: 'De wo ho hyɛ mu' }, { steps: [['Kɔ NHIS ɔfese, anaa fa app no', 'Fa wo Ghana Card kɔ NHIS ɔfese a ɛwɔ wo mansini mu. Anaa nya MyNHIS app no firi Google Play anaa App Store.'], ['Ma wo ho nsɛm', 'Wo din, da a wɔwoo wo, sɛ woaware anaa, fon nɔma, address ne Ghana Card. Mmɔfra a wɔadi mfeɛ 15 anaa wɔnnuruu saa nhia Ghana Card.'], ['Fa adanseɛ ba, sɛ ɛnsɛ sɛ wotua a', 'Nhwɛsoɔ, sɛ woyɛ ɔpemfoɔ a, fa wo antenatal kaad. Sɛ wotua SSNIT a, fa wo SSNIT nɔma.'], ['Gye wo kaad', 'Wɔ ɔfese hɔ no, wɔbɛtwa wo mfonini, na wɔagye wo nsatea ahyɛnsodeɛ. Wɔde wo kaad bɛma wo hɔ ara.']] },
      { h: 'Ka a wobɛtua' }, 'NHIS mfa ne boɔ ahodoɔ nto intanɛt so. Ansa na wobɛtua no, bisa wɔ wo district ɔfese, anaa frɛ {nhis}.', 'Nnipa binom ntua afe biara ka no. Ebia wɔbɛtua kaad no ho ka ketewa bi:', { list: ['mmɔfra a wɔnnii mfeɛ 18', 'apemfoɔ', 'wɔn a wɔadi boro mfeɛ 70', 'wɔn a wɔtua SSNIT, ne wɔn a wɔgye SSNIT pension', 'wɔn a aban agye atom sɛ wɔyɛ ahiafoɔ (indigent)', 'nnipa a wɔadi dɛm no bi', 'nnipa a wɔyare adwene mu yareɛ'] },
      { notice: 'Nnipa foforɔ twɛn bosome baako', text: 'Ɛno akyi no, NHIS tua w\'ayaresa ho ka. Apemfoɔ, wɔn a wɔadi boro mfeɛ 70 ne mmɔfra a wɔnnii mfeɛ 5 ntwɛn.' },
      { h: 'Deɛ NHIS tua ho ka' }, { list: ['Sɛ wokɔhu dɔkota anaa nɛɛse', 'Laboratory test, X-ray ne scan', 'Nnuro a ɛwɔ NHIS list no so, sɛ ayaresafoɔ kyerɛw ma wo a', 'Mpa wɔ asopiti (general ward)', 'Awoɔ, ne awoɔ a wɔnam operation so (Caesarean)', 'Asiane ne akwanhyia'] }, 'Ɛntua biribiara ho ka. [Hwɛ deɛ ɛka ho ne deɛ ɛnka ho (wɔ Borɔfo mu)](../care/insurance-covers/).',
      { h: 'Yɛ wo kaad foforɔ' }, { steps: [['Frɛ *929#', 'Ɛyɛ adwuma wɔ network biara so.'], ['Paw 2', 'Afei paw "NHIS Card".'], ['Kyerɛw wo membership nɔma', 'Ɛyɛ nɔma 8 a ɛwɔ wo kaad no anim.'], ['Di akwankyerɛ no so tua ka', 'Wobɛtumi de wo kaad no adi dwuma hɔ ara.']] }, 'Sɛ wo kaad no berɛ atwam bɛboro nnafua 90 a, wobɛtwɛn bosome baako bio.', 'Sɛ woyɛ ɔpemfoɔ a, yɛ no foforɔ wɔ ɔfese. Fa adanseɛ te sɛ scan ka wo ho. Ɛno deɛ, wontua hwee na wontwɛn.',
      { h: 'Hwɛ sɛ wo kaad no yɛ adwuma' }, 'Frɛ *929#, paw 1, afei "NHIS Card", na kyerɛw wo membership nɔma.',
      { h: 'Nya mmoa' }, 'Frɛ NHIS wɔ {nhis} anaa {nhisLine}. Sɛ wowɔ MTN anaa Telecel so a, wobɛtumi afrɛ {nhisShort} nso.', '[Klinik ne asopiti a wɔgye NHIS (wɔ Borɔfo mu)]({providers})'] },
    'contact/': { title: 'Frɛ yɛn', lede: 'Sɛ ɛfa wo ara w\'apɔmuden ho a, kɔ klinik a ɛbɛn wo. Sɛ ɛfa ministry no ho a, frɛ anaa kyerɛw yɛn.', body: [
      { notice: 'Sɛ ɛyɛ asiane a, frɛ 112', text: 'Wontua hwee, awia ne anadwo, wɔ network biara so.', kind: 'danger' }, { contact: 'Ministry of Health', visit: 'Baabi a yɛwɔ' }, 'Aban nnapɔnna no, ɔfese no to mu. Krataa kɔ {post}. [Hwɛ map no]({map}).',
      { h: 'Mmoa wɔ ministry no nnwuma ho' }, 'Kyerɛw kɔ {clients}, anaa frɛ {client1} anaa {client2}. Wɔbɛbua wo wɔ adwumayɛ nnafua 5 mu.', 'Biribi ankɔ yie? [Ka ho asɛm (wɔ Borɔfo mu)](../complaint/).',
      { h: 'Wɔn a wɔbɛboa wo ntɛm' }, { table: 'others', caption: 'Nɔma foforɔ', columns: ['Asɛm', 'Hwan', 'Fon'], labels: ['Klinik ne asopiti', 'NHIS kaad', 'Kokoram (cancer) ayaresa ho ka', 'Ayaresafoɔ sukuu', 'Ambulance ho nsɛmmisa a ɛnyɛ asiane'] }] },
    'cookies/': { title: 'Cookie', lede: 'Cookie yɛ fael ketewa a wɛbsaet de sie wo fon anaa kɔmputa so.', body: [] },
    'privacy/': { title: 'Wo ho nsɛm', lede: 'Wobɛtumi de wɛbsaet yi adi dwuma a wonka onipa ko a woyɛ.', body: [
      { h: 'Deɛ yɛgye' }, 'Account ho nhia wo. Yɛmfa cookie nkyerɛ wo dawurobɔ, na yɛnni w\'akyi nkɔ wɛbsaet foforɔ so.', { rows: [['Sɛ woka sɛ kratafa bi aboa wo anaa', '"Aane" anaa "Dabi" nko ara'], ['Sɛ wopaw cookie', 'Wo mmuaeɛ no, na ɛda wo ara wo fon anaa kɔmputa so']] }, 'Hwɛ [cookie a yɛde di dwuma](cookies/).',
      { h: 'W\'apɔmuden' }, 'Wɛbsaet yi mmisa wo w\'apɔmuden ho asɛm da. Yɛsrɛ wo, mfa wo yareɛ ho nkrataa anaa ID nɔma nhyɛ email mu. Sɛ wohia ayaresa a, wo ne ayaresafoɔ nkasa.',
      { h: 'Wɛbsaet foforɔ' }, 'Nneɛma bi te sɛ NHIS wɔ aban wɛbsaet foforɔ so. Emu biara wɔ n\'ankasa mmara a ɛfa wo ho nsɛm ho.',
      { h: 'Wo hokwan' }, 'Data Protection Act, 2012 (Act 843) bɔ wo ho nsɛm ho ban. Sɛ wopɛ sɛ wobisa deɛ ministry no wɔ fa wo ho a, kyerɛw kɔ {email}. Sɛ mmuaeɛ no nsɔ w\'ani a, wobɛtumi aka akyerɛ Data Protection Commission.'] },
    'accessibility/': { title: '', lede: '', body: ['Policy nkrataa no yɛ PDF. Ebi yɛ akɛseɛ, na ɛyɛ den ma screen reader. Bisa yɛn sɛ wohia no ɔkwan foforɔ so a.'] },
    'thanks/': { title: '', lede: '', body: [{ go: 'San kɔ fie', href: '' }] },
  },
  then: 'Vitamin A, na afei abosome 6 biara, kɔsi sɛ ɔbɛdi mfeɛ 5',
};
