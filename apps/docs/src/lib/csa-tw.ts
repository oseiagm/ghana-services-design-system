// The Twi (Asante) words for the Cyber Security Authority. Phone numbers, emails and addresses come from csa.ts.
// A first draft. A fluent speaker has to check every line before it is published.
// Write [the words](path) for a link. {number}, {whatsapp} and {email} turn into links.
export const tw = {
  country: 'Ghana Ɔman',
  english: '(Borɔfo mu)',
  nav: { report: 'Bɔ amanneɛ', scams: 'Nsisi', children: 'Bɔ mmofra ho ban', contact: 'Di yɛn nkitaho', privacy: 'Wo ho nsɛm', cookies: 'Cookie', accessibility: 'Obiara betumi de adi dwuma' },
  columns: { help: 'Nya mmoa', english: 'Borɔfo mu', about: 'Wɛbsaet yi' },
  inEnglish: { alerts: 'Kɔkɔbɔ', licences: 'Laesɛnse', about: 'Yɛn ho nsɛm', news: 'Kaseɛbɔ' },
  home: {
    title: 'Obi asisi wo anaa ɔrehunahuna wo wɔ intanɛt so?', say: 'Frɛ anaa kyerɛw text, awia ne anadwo', form: 'Bɔ amanneɛ wɔ intanɛt so',
    first: { title: 'Di kan yɛ eyi', list: [['Nyi ano bio.', 'Mma wɔn sika foforo.'], ['Frɛ wo sikakorabea anaa wo MoMo network', 'sɛ sika ayera, anaa woama obi wo PIN anaa code.'], ['Kora nkrasɛm no.', 'Twa din, fon nɔma ne sika a wotuae no ho mfonini.'], ['Frɛ yɛn wɔ {n}.', '']] },
    happened: { title: 'Dɛn na asi?', all: 'Hwɛ nsisi nyinaa', list: ['Obi ayi sika afi me MoMo anaa me sikakorabea', 'Metuaa biribi ho ka, nanso me nsa nkae', 'Obi se ɔbɛda me kokoam mfonini adi', 'Obi de me WhatsApp redi dwuma', 'Mibuee link bi, anaa mede me password maa obi', 'Mede sika hyɛɛ investment bi mu', 'Ɛtoo abofra bi', 'Wɔatow ahyɛ m’adwumakuw so'] },
    talk: { title: 'Wo ne wo mma nkasa ho seesei', text: 'Wɔhunahuna mmofra pii wɔ intanɛt so, nanso wɔnka nkyerɛ obiara, efisɛ wosuro. Ma wonhu sɛ wobetumi aba wo nkyɛn berɛ biara.', button: 'Bɔ mmofra ho ban wɔ intanɛt so', photo: 'Cyber Security Authority no dwumayɛni bi de microphone rekasa akyerɛ sukuufo.' },
  },
  report: {
    title: 'Bɔ asɛm bi ho amanneɛ', lede: 'Ka asɛm a asi kyerɛ CERT-GH, ɔman no kuw a wodi intanɛt so ntua ho dwuma. Obiara betumi abɔ amanneɛ.',
    how: 'Sɛnea wobɛbɔ amanneɛ', ways: { call: 'Frɛ anaa kyerɛw text', callNote: 'Awia ne anadwo', whatsappNote: 'Wubetumi de nkrasɛm no ho mfonini aba', email: 'Email', emailNote: 'Eye ma amanneɛbɔ a ɛware', form: 'Intanɛt so form', formLink: 'Bɔ amanneɛ wɔ csa.gov.gh', formNote: 'Paw nea asi. Form no wɔ Borɔfo mu.' },
    danger: 'So obi wɔ asiane mu seesei?', dangerText: 'Di kan frɛ [112](tel:112).',
    ready: 'Nea wobɛsiesie ato hɔ', readyList: ['Nea asi, ne berɛ a esii', 'Nkrasɛm no ho mfonini, a din ne fon nɔma wɔ so', 'Wɛb address anaa username no', 'Sikatua ho nkrasɛm no, sɛ wode sika kɔe a'],
    never: 'Mfa wo PIN, wo password anaa code biara mmrɛ yɛn da. Ɛho nhia yɛn.',
    what: 'Nea wubetumi abɔ ho amanneɛ', whatList: ['Nsisi', 'Ahunahuna', 'Kokoam mfonini a obi ada no adi a wɔmmaa no kwan', 'Mmofra a obi teetee wɔn wɔ intanɛt so', 'Obi a ɔyɛ ne ho sɛ wo', 'Account a obi abɔ mu akɔ mu', 'Nkrasɛm ne link a ɛyɛ atoro'],
    next: 'Nea edi hɔ', nextList: [{ title: 'Odwumayɛni bi kenkan w’asɛm no', text: 'Ebia obebisa wo nsɛm foforo.' }, { title: 'Wɔhwɛ sɛnea ehia ntɛm', text: 'Wɔde ma onipa biako ma odi ho dwuma.' }, { title: 'Saa onipa no di ho dwuma', text: 'Ebia ɔne polisifo anaa aban adwumakuw foforo bɛyɛ adwuma.' }],
    office: 'Wɔatow ahyɛ adwumakuw bi so? [Ɛsɛ sɛ mobɔ ho amanneɛ wɔ nnɔnhwerew 24 mu (Borɔfo mu)](../report/organisations/).',
  },
  scams: {
    title: 'Nsisi ahorow', lede: 'Hwɛ sɛnea wɔyɛ, sɛnea wobɛkwati, ne nea wobɛyɛ sɛ ato wo a.',
    list: {
      'mobile-money': ['MoMo nsisi', 'Obi pɛ sɛ ohu wo PIN, anaa ɔpɛ sɛ wode sika kɔ.'], 'online-shopping': ['Adetɔ ho nsisi', 'Wotua biribi ho ka wɔ intanɛt so, nanso wo nsa nka da.'], investment: ['Investment ho nsisi', 'Krataafa anaa video bi hyɛ bɔ sɛ wo sika bɛdɔɔso ntɛm.'], 'fake-messages': ['Nkrasɛm ne link a ɛyɛ atoro', 'Text, email anaa ɔfrɛ a ɛyɛ ne ho sɛ efi obi a wugye no di hɔ.'], whatsapp: ['Obi fa wo WhatsApp', 'Obi nya wo code, na ɔde wo account srɛ wo nnamfo sika.'],
      blackmail: ['Kokoam mfonini ho ahunahuna', 'Obi hunahuna wo sɛ ɔbɛda wo mfonini anaa video adi.'], romance: ['Ɔdɔ ho nsisi', 'Obi a wuhyiaa no wɔ intanɛt so ka sɛ ɔdɔ wo, na afei ɔsrɛ sika.'], jobs: ['Adwuma ho nsisi', 'Wɔka sɛ tua sika ansa na woanya adwuma.'], 'loan-apps': ['Bosea app a ɛhunahuna nnipa', 'App bi de sika a woansrɛ brɛ wo, na afei egye nea ɛdɔɔso sen saa.'],
    },
    signs: 'Nsisi biara ho nsɛnkyerɛnne', signsList: ['Wɔka sɛ yɛ ntɛm, anyɛ saa a biribi bɔne bɛsi.', 'Ɛyɛ dɛ dodo sɛ ɛbɛyɛ nokware.', 'Ɛsɛ sɛ wudi kan tua sika.', 'Obi bisa wo PIN, password anaa code.'],
    unsure: 'Wunnim sɛ ɛyɛ nsisi anaa?', unsureText: 'Frɛ anaa kyerɛw text kɔ {number} na bisa, ansa na woatua sika.', alerts: 'Kɔkɔbɔ foforo', alertsText: '[Kenkan kɔkɔbɔ a aba foforo (Borɔfo mu)](../alerts/)',
    jump: 'So ato wo dedaw? Di kan yɛ eyi', how: 'Sɛnea wɔyɛ', avoid: 'Sɛnea wobɛkwati', now: 'Sɛ ato wo a', tell: 'Frɛ yɛn wɔ {n}', tellText: 'Frɛ anaa kyerɛw text kɔ {number}, awia ne anadwo. Wubetumi nso akyerɛw WhatsApp akɔ {whatsapp}, anaa [fa ɔkwan foforo so bɔ amanneɛ](report/).', more: 'Kenkan pii ne kɔkɔbɔ a ɛfa ho (Borɔfo mu)',
    keep: { title: 'Kora adanse no', text: 'Twa nkrasɛm, din, fon nɔma ne sikatua no ho mfonini. Mpopa chat no.' },
  },
  pages: {
    'mobile-money': {
      how: ['Obi a wunnim no frɛ wo anaa ɔkyerɛw text. Ebia ose woadi nkonim, anaa ɔhaw bi wɔ wo wallet so.', 'Ose ɔyɛ adwuma ma wo network anaa wo sikakorabea.', 'Obisa wo PIN, anaa code a aba wo fon so.', 'Ɔde yi wo sika.'],
      avoid: ['Mfa wo PIN mma obiara da. Agent ne network adwumayɛfo nni kwan sɛ wobisa.', 'Paw PIN a obi rentumi nhu. Mfa wo awoda, 1234 anaa 1111.', 'Mfa wo fon mma agent. W’ankasa yɛ biribiara.', 'Sɛ wode sika gu mu a, twɛn network no text no ansa na woakɔ.', 'Sɛ wunnye ɔfrɛ bi nni a, twa so. Afei frɛ wo network wɔ nɔma a wunim so.'],
      now: [{ title: 'Frɛ wo network anaa wo sikakorabea', text: 'Frɛ nɔma a wunim dedaw, ɛnyɛ nea ɛwɔ nkrasɛm no mu.' }, { title: 'Sesa wo PIN', text: 'Paw nea womfaa nnii dwuma da.' }],
    },
    'fake-messages': {
      how: ['Nkrasɛm no de din a wunim di dwuma, te sɛ Ghana Post, wo sikakorabea anaa polisi.', 'Ɛpɛ sɛ woyɛ ade ntɛm.', 'Link bi wom a ɛkɔ wɛbsaet bi a ɛte sɛ nokware so.', 'Wɛbsaet no bisa wo card nɔma, PIN, password anaa Ghana Card ho nsɛm.'],
      avoid: ['Mmue link a ɛwɔ nkrasɛm a na wonhwɛ kwan mu.', 'Frɛ adwumakuw no wɔ nɔma a wunim sɛ ɛyɛ nokware so.', 'Ntua ade a woantɔ ho ka.', 'Nkrasɛm a ɛyɛ atoro bi nni mfomso biara. Enti hwɛ yie berɛ nyinaa.'],
      now: [{ title: 'Sesa wo password', text: 'Yɛ no ntɛm ara.' }, { title: 'Frɛ wo sikakorabea anaa wo network', text: 'Yɛ eyi sɛ wode card nɔma, PIN anaa code maa wɔn a.' }],
    },
    whatsapp: {
      how: ['W’adamfo anaa nea ɔhwɛ wo group so frɛ wo anaa ɔkyerɛw wo.', 'Ose code bi bɛba wo fon so, na ɔsrɛ sɛ fa brɛ no.', 'Code no ma ɔkɔ wo WhatsApp mu. Wo de, wuntumi nkɔ mu bio.', 'Ɔde wo din srɛ wo nnamfo sika.'],
      avoid: ['Mfa wo code mma obiara da. Ɛte sɛ password.', 'Sɔ two-step verification. Wɔ WhatsApp mu no, kɔ Settings, Account, Two-step verification.', 'Mmue ZIP file a ɛba WhatsApp so, sɛ mpo efi obi a wunim no hɔ a.', 'WhatsApp Gold biara nni hɔ. Link no de app bɔne ba wo fon so.'],
      now: [{ title: 'Bɔ wo nnamfo ne w’abusua kɔkɔ', text: 'Frɛ wɔn. Ka sɛ wɔmmfa sika anaa code nkɔ.' }],
    },
    blackmail: {
      how: ['Ɔhɔho bi fa wo adamfo wɔ intanɛt so, na mode nkɔmmɔ no kɔ WhatsApp so.', 'Obisa wo kokoam mfonini, anaa ɔfrɛ wo wɔ video so na ɔrekɔd wo a wunnim.', 'Ose sɛ woantua sika a, ɔbɛda no adi.'],
      avoid: ['Nnye adamfofa anaa video call a efi obi a wunnim no hɔ ntom.', 'Hwɛ yie sɛ obi bɛn wo ntɛmntɛm wɔ intanɛt so a.', 'Nkora kokoam mfonini wɔ wo fon so.'],
      now: [{ title: 'Mma wo koma ntu, na ntua sika', text: 'Sɛ wutua mpo a, wɔrempopa mfonini no. Wɔtaa bisa pii.' }, { title: 'Wo ne no nnkasa bio', text: 'Twa ahunahuna nkrasɛm no ho mfonini. Afei block no.' }, { title: 'Ka kyerɛ obi a wugye no di', text: 'Obusuani anaa ɔfotufo betumi aboa wo.' }],
    },
  },
  children: {
    title: 'Bɔ mmofra ho ban wɔ intanɛt so', lede: 'Nea wobɛyɛ sɛ biribi si a, ne sɛnea wobɛbɔ wɔn ho ban.',
    happened: 'Sɛ biribi asi a',
    steps: [{ title: 'Nya abotare, na mmu abofra no fɔ', text: 'Ebia ani awu no. Da no ase sɛ ɔka kyerɛɛ wo.' }, { title: 'Mfa mfonini anaa nkrasɛm no nkɔma obiara', text: 'Ka kyerɛ afoforo sɛ wɔn nso mmfa nkɔ. Sɛ wokora abofra ho adagyaw mfonini anaa wode ma obi a, ɛyɛ bɔne kɛse wɔ mmara mu.' }, { title: 'Block onipa no, na bɔ account no ho amanneɛ', text: 'Di kan kyerɛw din ne wɛb address no to hɔ.' }, { title: 'Frɛ {n}', text: 'Frɛ anaa kyerɛw text kɔ {number}, awia ne anadwo. Sɛ abofra bi wɔ asiane mu seesei a, frɛ [112](tel:112).' }],
    advice: 'Afotu ma wo', parents: 'Awofo ne akyerɛkyerɛfo', parentsList: ['Wo ne mmofra no nni nkɔmmɔ a fon nka ho.', 'Ka kyerɛ wɔn sɛ wobetumi de ɔhaw biara aba wo nkyɛn.', 'Hu app a wɔde di dwuma, ne mfe a ɛsɛ sɛ wodi ansa.', 'Fa parental controls si nea ɛmfata wɔn mfe kwan.'],
    young: 'Mmabun', youngList: ['Mfa wo fie, wo sukuu anaa w’abusua ho nsɛm nto intanɛt so.', 'Wo ne obi a wunim no wɔ intanɛt so nkutoo nnhyia.', 'Hwɛ yie wɔ nea wugye no sɛ adamfo ho.', 'Sɛ biribi haw wo a, ka kyerɛ ɔpanyin bi a wugye no di.', 'Sɛ obi teetee wo a, nyi ano. Block no, na ka kyerɛ obi.'],
    pretend: 'Mpanyin a wɔyɛ wɔn ho sɛ mmofra', pretendText: 'Mpanyin bi yɛ wɔn ho sɛ mmofra. Wɔfa abofra bi adamfo, na afei wobisa kokoam mfonini. Wɔde mfonini no hunahuna abofra no.',
    law: 'Eyi yɛ bɔne. Wobetumi de obi ato afiase mfe 5 kosi 15. [Nea mmara no ka (Borɔfo mu)](../law/#crimes)', photo: 'Authority no dwumayɛni bi rekasa akyerɛ mmofra wɔ Mmarahyɛ Bagua no fi.',
  },
  contact: { title: 'Di yɛn nkitaho', lede: 'Frɛ, kyerɛw, anaa bra ɔfese no wɔ Accra.', now: 'So biribi asi seesei ara?', nowText: 'Frɛ anaa kyerɛw text kɔ {number}, awia ne anadwo. [Hwɛ akwan foforo a wobɛfa so abɔ amanneɛ](report/).', office: 'Ɔfese no', address: 'Address', general: 'Ɛma nsɛmmisa ne wɛbsaet yi so haw', other: 'Nneɛma foforo', licences: 'Laesɛnse ne accreditation', incident: 'Asɛm bi a asi', before: 'Frɛ ansa na woaba, na woahu sɛ nea wohwehwɛ no wɔ hɔ.' },
  cookies: 'Cookie yɛ file ketewa a wɛbsaet kora wɔ wo fon anaa kɔmputa so.',
  privacy: {
    title: 'Wo ho nsɛm', lede: 'Nea wɛbsaet yi gye, ne nea enti.',
    collect: 'Nea yegye', collectText: ['Account ho nhia ansa na woakenkan wɛbsaet yi. Ɛho nhia nso sɛ woka wo din.', 'Sɛ woka sɛ kratafa bi boaa wo a, yegye “aane” anaa “dabi” nkutoo.', 'Wo cookie mmuae no wɔ w’ankasa wo fon anaa kɔmputa so. Hwɛ [cookie a yɛde di dwuma](cookies/).'],
    report: 'Sɛ wobɔ amanneɛ a', reportText: 'Sɛ wofrɛ, wokyerɛw, anaa wode form a ɛwɔ csa.gov.gh di dwuma a, ebia Authority no bɛkora wo din, wo fon nɔma, wo email ne nea wode kɔe. Wɔde bua wo, na wɔde di w’asɛm no ho dwuma.',
    rights: 'Wo hokwan', rightsText: 'Data Protection Act, 2012 (Act 843) ma wo kwan sɛ wubisa nea yɛwɔ fa wo ho, na woma yesiesie. Kyerɛw kɔ {email}.',
  },
  pdf: 'Mmara no ne amanneɛbɔ nkrataa no yɛ PDF. Ebia ɛbɛyɛ den ama screen reader. Sɛ wuhia no ɔkwan foforo so a, ka kyerɛ yɛn.',
  back: 'San kɔ fie',
};
export type CsaText = typeof tw;
