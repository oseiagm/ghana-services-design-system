// The GES website in Asante Twi. A first draft: a fluent speaker has to check it before it is published.
export const tw = {
  menu: { ges: 'GES', place: 'Senior high placement', parents: 'Mmoa ma awofoɔ', report: 'Ka ɔhaw bi ho asɛm', contact: 'Frɛ yɛn', english: 'Wɔ Borɔfo mu', dates: 'Sukuu nna ne nsɔhwɛ', offices: 'Mantam ɔfese', free: 'Free SHS ne sika a sukuu bɛtumi abisa', teachers: 'Mmoa ma akyerɛkyerɛfoɔ', privacy: 'Wo ho nsɛm', cookies: 'Cookie', access: 'Obiara bɛtumi de adi dwuma' },
  home: {
    h1: 'Sukuu wɔ Ghana, firi kindergarten kɔsi senior high school', lede: 'Hwɛ deɛ abofra yɛ wɔ BECE akyi, mmoa a ɛwɔ hɔ ma awofoɔ, ne onipa a wobɛka akyerɛ no sɛ biribi nkɔ yie wɔ sukuu bi mu a.', go: 'Senior high school placement', more: 'Mmoa ma awofoɔ',
    path: { title: 'Kwan a abofra fa so wɔ sukuu mu', text: 'Abofra biara fa anammɔn korɔ no ara so. BECE ne placement na ɛkyerɛ senior high school, technical sukuu anaa TVET institute a ɛdi so.', levels: 'Sukuu biara ho asɛm (wɔ Borɔfo mu)', steps: [
      ['Kindergarten', 'Sukuu mfitiaseɛ', '../schools/'], ['Primary sukuu', 'Adesuafoɔ kɔ soro afe biara', '../schools/'], ['Junior high school', 'BECE na ɛde ba awieeɛ', '../schools/'],
      ['BECE', '5 kɔsi 12 May 2027, WAEC na ɛhyehyɛ', '../schools/dates/'], ['Placement', 'Kɔmputa de obiara kɔ sukuu, sɛdeɛ ne nsɔhwɛ mu aba teɛ', 'schools/placement/'], ['Senior high, technical anaa TVET', 'Hwɛ sukuu a wɔde wo akɔ, na kɔ hɔ', '../schools/placement/results/'],
    ] },
    parents: { title: 'Ma awofoɔ ne wɔn a wɔhwɛ mmɔfra', items: [['Mmoa ma awofoɔ', 'parents/'], ['Paw sukuu 8 ma senior high (wɔ Borɔfo mu)', '../schools/placement/choose/'], ['Free SHS ne sika a sukuu bɛtumi abisa (wɔ Borɔfo mu)', '../parents/free-shs/'], ['Ahobammɔ ne bullying (wɔ Borɔfo mu)', '../parents/safety/'], ['Sukuu nna ne nsɔhwɛ (wɔ Borɔfo mu)', '../schools/dates/']] },
    teachers: { title: 'Ma akyerɛkyerɛfoɔ', items: [['Adwuma ma akyerɛkyerɛfoɔ (wɔ Borɔfo mu)', '../teachers/'], ['Promotion ne ranks (wɔ Borɔfo mu)', '../teachers/promotion/'], ['Akyerɛkyerɛ adwuma (wɔ Borɔfo mu)', '../teachers/jobs/'], ['Nkrataa a ɛyɛ atorɔ (wɔ Borɔfo mu)', '../report/fake-notices/']] },
    ladder: { title: 'Biribi nkɔ yie wɔ sukuu bi mu?', text: 'Ka kyerɛ sukuu no kan. Sɛ ɛnyɛ yie a, kɔ deɛ ɔdi hɔ no nkyɛn.', go: 'Ka ɔhaw bi ho asɛm wɔ sukuu bi mu', path: 'report/', steps: [['Sukuu no panin', 'Kyerɛ deɛ ɛbaeɛ, na bisa deɛ wɔbɛyɛ.'], ['District education office', 'Ne nyinaa yɛ 261.'], ['Regional directorate', 'Ɔfese 16, ne fon ne email.'], ['GES ɔfese titire', 'Wɔ Accra, fon anaa email so.']] },
    contact: 'Ne GES nkasa', visit: 'Krataa',
  },
  pages: {
    'schools/placement/': { title: 'Senior high school placement', lede: 'BECE akyi no, kɔmputa de obiara kɔ senior high school, technical sukuu anaa TVET institute, sɛdeɛ ne nsɔhwɛ mu aba teɛ. Wobɛtumi ahwɛ sukuu a wɔde wo akɔ wɔ intanɛt so.', body: [
      { rows: [['System', 'CSSPS'], ['Wɛbsaet', 'www.cssps.gov.gh'], ['Deɛ wohia', 'BECE index number ne wo awoda']] },
      { go: 'Kɔ placement portal no so (wɔ Borɔfo mu)', href: '{cssps}', large: true },
      { notice: 'Fa portal nokorɛ no nko ara di dwuma', kind: 'warning', text: 'Fa wo index number ma placement portal no nko ara, www.cssps.gov.gh. Mfa nkɔma obiara wɔ nkra mu.' },
      { h: 'Sɛdeɛ ɛyɛ adwuma' }, { steps: [
        ['Paw sukuu 8', 'Wo ne w\'awofoɔ anaa deɛ ɔhwɛ wo na ɛyɛ no wɔ JHS. Mohyehyɛ school selection form. W\'awofoɔ de wɔn nsa hyɛ aseɛ, na JHS no headteacher de kɔ. [Mmara a ɛfa sukuu a wobɛpaw ho (wɔ Borɔfo mu)](../schools/placement/choose/).'],
        ['Twerɛ BECE', 'Wɔn a wɔwɔ JHS 3 nko ara na wɔbɛtumi atwerɛ. Ɛfiri 5 kɔsi 12 May 2027. [Sukuu nna ne nsɔhwɛ (wɔ Borɔfo mu)](../schools/dates/).'],
        ['Kɔmputa no paw sukuu ma wo', 'Ɛhwɛ wo grades wɔ English, Mathematics, Integrated Science ne Social Studies mu, ne wo elective grades 2 a ɛyɛ papa pa ara. Ɛhwɛ sukuu a wopaw no dii kan no ansa, na ɛhwɛ deɛ ɛtɔ so mmienu, saa ara kɔsi awieeɛ.'],
        ['Ministry no bɔ ho dawuro', 'Ɛno akyi no, wobɛtumi ahwɛ wo sukuu no wɔ portal no so anaa text message so. Wobɛhunu wo sukuu, wo programme, sɛ woyɛ day anaa boarding, ne da a sukuu bɛfiri aseɛ.'],
        ['Print wo nkrataa na kɔ sukuu no', 'Print wo placement slip ne enrolment form, na fa kɔ wo sukuu no. [Deɛ wobɛyɛ akyire yi (wɔ Borɔfo mu)](../schools/placement/results/).'],
      ] },
      { h: 'Sɛ wonnya sukuu a' }, 'Fa self-placement a ɛwɔ portal no so di dwuma. Ɛkyerɛ sukuu a kwan da so wɔ hɔ nko ara. Wobɛtumi asesa sukuu no mpɛn dodoɔ biara, kɔsi sɛ wobɛkɔ akɔkyerɛw wo din wɔ sukuu no mu.',
      { h: 'Mmoa' }, 'Portal no wɔ fon nɔma mmienu a wobɛtumi afrɛ, adwuma berɛ mu nko ara: {support1} ne {support2}. Wobɛtumi nso akɔ District, Municipal anaa Metro education office.'] },
    'parents/': { title: 'Mmoa ma awofoɔ', lede: 'Di kan kɔ wo ba no sukuu mu. District education office na ɛdi hɔ. Nkratafa yi bua nsɛm a awofoɔ taa bisa.', body: [
      { links: [['Senior high school placement', 'schools/placement/', 'Paw sukuu 8, hwɛ deɛ wɔde wo akɔ, na kɔ hɔ.'], ['Free SHS ne sika a sukuu bɛtumi abisa (wɔ Borɔfo mu)', '../parents/free-shs/', 'Sukuu biara nni ho kwan sɛ ɛgye sika, din biara a wɔde bɛfrɛ no.'], ['Ahobammɔ ne bullying (wɔ Borɔfo mu)', '../parents/safety/', 'Hwan na ɛsɛ sɛ wɔka kyerɛ no.'], ['Sukuu nhyehyɛeɛ (wɔ Borɔfo mu)', '../parents/programmes/', 'Aduane, science nnwinnadeɛ ne mmaayewa apɔmuden.'], ['Ka ɔhaw bi ho asɛm wɔ sukuu bi mu', 'report/', 'Hwan na wɔbɛka akyerɛ no.']] },
      { h: 'Baabi a wobɛnya mmoa' }, 'Wɔn a wɔbɛn wo na wɔbɛtumi aboa wo ntɛm. Di kan kɔ headteacher no nkyɛn, na ɛno akyi kɔ Metro, Municipal anaa District education office. Ne nyinaa yɛ 261. Ɔfese titire no fon ne {phone1}, anaa kyerɛw kɔ {email}.'] },
    'report/': { title: 'Ka ɔhaw bi ho asɛm wɔ sukuu bi mu', lede: 'Di kan ka kyerɛ sukuu no. Sɛ ɛnyɛ yie a, kɔ District education office, afei Regional directorate, na ɛno akyi GES ɔfese titire.', body: [
      { notice: 'Hwɛ wo ho yie', text: 'Sɛ obi ka sɛ ɔbɛboa wo wɔ w\'asɛm no ho a, mfa password anaa sika mma no.' },
      { h: 'Deɛ wobɛtumi aka ho asɛm' }, { list: ['Sukuu a ɛrebisa sika a GES mmaa ho kwan.', 'Basabasayɛ, bullying anaa biribiara a ɛbɛtumi apira abofra.', 'Placement anaa enrolment ho ɔhaw.', 'Krataa, flyer anaa nkra a GES din da so, na ɛyɛ sɛ ɛyɛ atorɔ.', 'Sukuu aduane ho ɔhaw, anaa adwumayɛfoɔ suban ho ɔhaw.'] },
      { h: 'Hwan na wobɛka akyerɛ no, sɛdeɛ ɛtoatoa so' }, { steps: [
        ['Sukuu no panin', 'Kyerɛ deɛ ɛbaeɛ, na bisa deɛ wɔbɛyɛ. Kyerɛw mmuaeɛ no. Sɛ asɛm no fa panin no ankasa ho a, kɔ deɛ ɔdi hɔ no nkyɛn.'],
        ['District education office', 'Metro, municipal ne district directorate nyinaa yɛ 261. Bisa sukuu no ma wɔmma wo wɔn fon nɔma.'],
        ['Regional directorate', 'Ne nyinaa yɛ 16. [Hwɛ mantam ɔfese (wɔ Borɔfo mu)](../offices/), ne fon ne email.'],
        ['GES ɔfese titire', 'Frɛ {phone1}, {phone2} anaa {phone3}, anaa kyerɛw kɔ {email}.'],
      ] },
      { h: 'Deɛ wobɛka akyerɛ wɔn' }, { list: ['Sukuu no din ne baabi a ɛwɔ.', 'Deɛ ɛbaeɛ ne da a ɛbaeɛ.', 'Nnipa a asɛm no fa wɔn ho.', 'Deɛ woayɛ dada, ne mmuaeɛ a woanya.'] },
      '[Nkrataa a ɛyɛ atorɔ (wɔ Borɔfo mu)](../report/fake-notices/).'] },
    'contact/': { title: 'Frɛ yɛn', lede: 'GES ɔfese titire wɔ Accra. Sɛ ɔhaw bi wɔ sukuu bi mu a, di kan kɔ sukuu no ne wo District office.', body: [
      { contact: 'Ghana Education Service', visit: 'Krataa' }, 'Wobɛtumi nso afrɛ {phone2} anaa {phone3}.', { h: 'Wo mantam anaa wo district' }, '[Hwehwɛ wo mantam ɔfese (wɔ Borɔfo mu)](../offices/).', { h: 'Biribi nkɔ yie wɔ sukuu bi mu' }, '[Ka ɔhaw bi ho asɛm](report/).'] },
    'cookies/': { title: 'Cookie', lede: 'Cookie yɛ fael ketewa a wɛbsaet de sie wo fon anaa kɔmputa so.', body: [] },
    'privacy/': { title: 'Wo ho nsɛm', lede: 'Wobɛtumi de wɛbsaet yi adi dwuma a wonka onipa ko a woyɛ.', body: [
      { h: 'Deɛ yɛgye' }, 'Account ho nhia wo wɔ ha. Yɛmfa cookie nkyerɛ wo dawurobɔ, na yɛnni w\'akyi nkɔ wɛbsaet foforɔ so.', { rows: [['Sɛ woka sɛ kratafa bi aboa wo anaa', '"Aane" anaa "Dabi" nko ara'], ['Sɛ wopaw cookie', 'Wo mmuaeɛ no, na ɛda wo ara wo fon anaa kɔmputa so']] }, 'Hwɛ [cookie a yɛde di dwuma](cookies/).',
      { h: 'Wo sukuu ho nsɛm' }, 'Wɛbsaet yi mmisa wo BECE index number anaa wo awoda da. Fa ma placement portal no nko ara, www.cssps.gov.gh.',
      { h: 'Wo hokwan' }, 'Data Protection Act, 2012 (Act 843) bɔ wo ho nsɛm ho ban. Sɛ wopɛ sɛ wobisa deɛ GES wɔ fa wo ho a, kyerɛw kɔ {email}. Sɛ mmuaeɛ no nsɔ w\'ani a, wobɛtumi aka akyerɛ Data Protection Commission.'] },
    'accessibility/': { title: '', lede: '', body: ['Scheme of Service, nhyehyɛeɛ ne nkrataa no yɛ PDF tenten. Ebi yɛ den ma screen reader. Bisa yɛn sɛ wohia no ɔkwan foforɔ so a.'] },
    'thanks/': { title: '', lede: '', body: [{ go: 'San kɔ fie', href: '' }] },
  },
};
