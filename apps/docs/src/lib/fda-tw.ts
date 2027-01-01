// The FDA website in Asante Twi. A first draft: a fluent speaker, and someone who knows health and medicine, have to check it before it is published.
export const tw = {
  hours: { 'Monday to Friday, 8am to 4:30pm': 'Dwoada kɔsi Fiada, 8am kɔsi 4:30pm' },
  menu: { check: 'Hwɛ adeɛ bi', report: 'Ka ɔhaw bi ho asɛm', register: 'Kyerɛw adeɛ din', contact: 'Frɛ yɛn', english: 'Wɔ Borɔfo mu', alerts: 'Kɔkɔbɔ', offices: 'Ɔfese', about: 'FDA ho nsɛm', fees: 'Sika a wobɛtua', times: 'Berɛ a ɛgye' },
  home: {
    h1: 'Wɔakyerɛw adeɛ no din anaa? Hwɛ ansa na woatɔ',
    lede: 'Hwehwɛ aduane, aduro, ahosiesie adeɛ anaa ayaresa afidie wɔ FDA register no mu. Sɛ adeɛ bi yɛ atorɔ, anaa ama obi yare a, ka kyerɛ FDA.',
    go: 'Hwɛ adeɛ bi', note: 'Kratafa a ɛdi hɔ no bue FDA register no.', alerts: 'Kɔkɔbɔ (wɔ Borɔfo mu)',
    danger: { title: 'Wode adeɛ bi dii dwuma na wo ho nyɛ wo dɛ anaa? Hwehwɛ ayaresa mmoa seesei', text: 'Frɛ 112, anaa kɔ clinic anaa ayaresabea. Ka deɛ wode dii dwuma no kyerɛ wɔn. Afei ka kyerɛ FDA.', go: 'Sɛdeɛ wobɛka ho asɛm' },
    ledger: { title: 'Kɔkɔbɔ foforɔ', undated: '', more: 'Kɔkɔbɔ nyinaa' },
    types: { title: 'Nneɛma a FDA kyerɛw din', time: 'Adeɛ foforɔ gye', items: [['Aduane', 'Aduane ne nsa a wɔahyehyɛ mu.', 'Adwuma nna 30'], ['Aduro', 'Nnipa aduro, mmoa aduro ne abibiduro.', 'Abosome 3 kɔsi 6'], ['Ahosiesie nneɛma ne efie nnuro (household chemicals)', 'Deɛ wode sra wo ho, anaa wode siesie wo fie.', 'Abosome 1 kɔsi 6'], ['Ayaresa afidie', 'Afidie ne nneɛma a wɔde hwɛ ayarefoɔ.', 'Abosome 6']], more: 'Berɛ a adwuma biara gye (wɔ Borɔfo mu)' },
    report: { title: 'Ɔhaw bi wɔ adeɛ bi ho anaa?', text: 'Ka kyerɛ FDA. Wɔrenka wo ho nsɛm nkyerɛ obiara.', ways: [['Aduro bi ama obi yare', 'Kɔ Safety Watch so. Ɛyɛ FDA wɛbsaet a wɔka ho asɛm wɔ so.'], ['Adeɛ a ɛnyɛ anaa ɛyɛ atorɔ', 'Hyehyɛ FDA complaint form no.'], ['Frɛ FDA hotline no', 'Ne FDA nkasa fa adeɛ bi ho.']], call: 'Frɛ', more: 'Sɛdeɛ wobɛka ho asɛm' },
    biz: { title: 'Wotɔn adeɛ anaa wode nneɛma firi amannɔne ba? Anammɔn mmiɛnsa', steps: [['Kyerɛw adeɛ no din', 'Aduane: adwuma nna 30. Aduro: abosome 3 kɔsi 6.'], ['Gye licence ma w\'adwumam', 'Licence foforɔ: nnawɔtwe 4. Food hygiene permit: bosome 1.'], ['Gye import permit', 'Import permit: da 1.']], more: 'Sɛdeɛ wobɛkyerɛw adeɛ din (wɔ Borɔfo mu)' },
    contact: 'Ne FDA nkasa', visit: 'Baabi a yɛwɔ',
  },
  pages: {
    'check/': { title: 'Hwɛ adeɛ bi', lede: 'Hwehwɛ aduane, aduro, ahosiesie adeɛ anaa ayaresa afidie wɔ FDA register no mu, ansa na woatɔ anaa wode adi dwuma.', body: [
      { notice: 'Wode adeɛ bi dii dwuma na wo ho nyɛ wo dɛ anaa? Hwehwɛ ayaresa mmoa seesei', text: 'Frɛ 112, anaa kɔ clinic anaa ayaresabea. Ka deɛ wode dii dwuma no kyerɛ wɔn. Afei [ka adeɛ no ho asɛm](report/).', kind: 'danger' },
      { go: 'Kɔ FDA register no so (wɔ Borɔfo mu)', href: '{register}', large: true }, 'Kratafa no bue a, paw link a ɛkɔ register no so.',
      { h: 'Deɛ wobɛtumi ahwɛ' }, { list: ['Aduane ne nsa', 'Nnipa aduro, mmoa aduro ne abibiduro', 'Vaccine', 'Ahosiesie nneɛma ne efie nnuro', 'Ayaresa afidie', 'Tawa nneɛma'] },
      { h: 'Sɛdeɛ wobɛhwɛ' }, { steps: [['Kenkan adeɛ no ho', 'Hwɛ adeɛ no din, wɔn a wɔyɛeɛ, batch nɔma ne da a ɛbɛsɛe.'], ['Hwehwɛ wɔ register no mu', 'Kyerɛw adeɛ no din. Sɛ ɛnni hɔ a, ebia wɔnkyerɛw din.'], ['Hwɛ kɔkɔbɔ no', 'Hwehwɛ wo batch nɔma wɔ [kɔkɔbɔ no mu (wɔ Borɔfo mu)](../alerts/).'], ['Sɛ wonnim a, bisa', 'Frɛ {hotline}, anaa kyerɛw kɔ {email}. [Hwehwɛ ɔfese (wɔ Borɔfo mu)](../offices/).']] },
      { h: 'Hwɛ adeɛ no ho yie' }, 'Tɔ aduro wɔ baabi a wɔama wɔn ho kwan nko ara. Hwɛ adaka no anaa toa no ho yie, sɛ biribi nyɛ anaa. [Nneɛma a ɛyɛ atorɔ (wɔ Borɔfo mu)](../check/fake/).'] },
    'report/': { title: 'Ka aduro anaa adeɛ bɔne ho asɛm', lede: 'Ka kyerɛ FDA sɛ adeɛ bi ama obi yare, anyɛ adwuma, anaa ɛyɛ sɛ ɛyɛ atorɔ.', body: [
      { notice: 'Sɛ obi wɔ asiane mu a, hwehwɛ ayaresa mmoa seesei', text: 'Frɛ 112, anaa kɔ clinic anaa ayaresabea. Ka adeɛ a ɔde dii dwuma no kyerɛ wɔn. Ɛno akyi na wobɛka akyerɛ FDA.', kind: 'danger' },
      { h: 'Aduro bi ama obi yare' }, 'Ka ho asɛm sɛ aduro anaa vaccine bi de ɔhaw aba, sɛ aduro bi anyɛ adwuma, anaa wɔmaa obi aduro a ɛnyɛ ne deɛ.',
      { list: ['Intanɛt so: [Safety Watch (wɔ Borɔfo mu)]({safety}).', 'Wo fon so: Med Safety app no, wɔ Google Play anaa App Store.', 'Krataa so: [gye form no (wɔ Borɔfo mu)]({adrForm}), hyehyɛ, na fa kɔma FDA, {post}. Wobɛtumi nso akyerɛw kɔ {safetyMail}.'] },
      'FDA renka wo din anaa ɔyarefoɔ no din nkyerɛ obiara.',
      { h: 'Deɛ wobɛkyerɛw' }, { list: ['Ɔyarefoɔ no mfeɛ, ne mu duro, sɛ ɔyɛ ɔbarima anaa ɔbaa, ne ayaresabea no.', 'Deɛ ɛsiiɛ, da a ɛhyɛɛ aseɛ, ne da a ɛgyaeɛ.', 'Sɛ ɔyarefoɔ no ho atɔ no, ne ho ntɔɔ no, anaa wonnim.', 'Adeɛ no din, batch nɔma, da a ɛbɛsɛe, ne wɔn a wɔyɛeɛ.', 'Nnuro foforɔ a ɔnom wɔ abosome 3 a atwam no mu.', 'Wo din, ne sɛdeɛ wɔbɛtumi ne wo akasa.'] },
      'Sɛ wonnim sɛ adeɛ no na ɛde ɔhaw no baeɛ, anaa wonni nsɛm no nyinaa mpo a, ka ho asɛm.',
      { h: 'Adeɛ a ɛnyɛ anaa ɛyɛ atorɔ' }, { list: ['Hyehyɛ FDA [complaint form no (wɔ Borɔfo mu)]({complaint}).', 'Frɛ FDA hotline no wɔ {hotline}.', 'Kɔ FDA ɔfese. [Hwehwɛ ɔfese (wɔ Borɔfo mu)](../offices/).'] },
      'Ka yeinom kyerɛ FDA:', { list: ['Adeɛ no din, ne adeɛ ko a ɛyɛ.', 'Batch nɔma no.', 'Baabi a wotɔeɛ, ne da a wotɔeɛ.', 'Da a wɔyɛeɛ, ne da a ɛbɛsɛe.', 'Wɔn a wɔyɛeɛ no din ne address.', 'Ɔhaw a ɛwɔ adeɛ no ho.'] },
      { h: 'Sɛ adeɛ no da so wɔ wo nkyɛn a' }, 'Mfa nni dwuma bio. Fa kɔ FDA ɔfese a ɛbɛn wo. [Kɔkɔbɔ (wɔ Borɔfo mu)](../alerts/).',
      { h: 'Aduane ama obi yare' }, '[Ka kyerɛ FDA (wɔ Borɔfo mu)](../report/food-illness/).'] },
    'contact/': { title: 'Frɛ yɛn', lede: 'Frɛ FDA, anaa kyerɛw kɔma wɔn.', body: [
      { contact: 'Food and Drugs Authority', visit: 'Baabi a yɛwɔ' }, { h: 'Adeɛ bi ho asɛm' }, 'Frɛ {hotline}. [Sɛdeɛ wobɛka ho asɛm](report/).',
      { h: 'Kɔ ɔfese anaa kyerɛw krataa' }, '[Hwehwɛ ɔfese a ɛbɛn wo (wɔ Borɔfo mu)](../offices/). Fa krataa kɔma {post}.'] },
    'cookies/': { title: 'Cookie', lede: 'Cookie yɛ fael ketewa a wɛbsaet de sie wo fon anaa kɔmputa so.', body: [] },
    'privacy/': { title: 'Wo ho nsɛm', lede: 'Wobɛtumi de wɛbsaet yi adi dwuma a wonka onipa ko a woyɛ.', body: [
      { h: 'Deɛ yɛgye' }, 'Account ho nhia wo wɔ ha. Yɛmfa cookie nkyerɛ wo dawurobɔ, na yɛnni w\'akyi nkɔ wɛbsaet foforɔ so.', { rows: [['Sɛ woka sɛ kratafa bi aboa wo anaa', '"Aane" anaa "Dabi" nko ara'], ['Sɛ wopaw cookie', 'Wo mmuaeɛ no, na ɛda wo ara wo fon anaa kɔmputa so']] }, 'Hwɛ [cookie a yɛde di dwuma](cookies/).',
      { h: 'Sɛ woka adeɛ bi ho asɛm a' }, 'Wɛbsaet yi mmisa wo ID nɔma, password anaa sika da. Wode nsɛm no ma FDA ankasa, wɔ wɔn form anaa Safety Watch so.',
      { h: 'Wo hokwan' }, 'Data Protection Act, 2012 (Act 843) bɔ wo ho nsɛm ho ban. Sɛ wopɛ sɛ wobisa deɛ FDA wɔ fa wo ho a, kyerɛw kɔ {email}. Sɛ mmuaeɛ no nsɔ w\'ani a, wobɛtumi aka akyerɛ Data Protection Commission.'] },
    'accessibility/': { title: '', lede: '', body: ['Form ne nkrataa no yɛ fael a ɛfiri fdaghana.gov.gh. Ebi yɛ den ma screen reader. Bisa yɛn sɛ wohia no ɔkwan foforɔ so a.'] },
    'thanks/': { title: '', lede: '', body: [{ go: 'San kɔ fie', href: '' }] },
  },
};
