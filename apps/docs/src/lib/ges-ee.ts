// The GES website in Ewe. A first draft: a fluent speaker has to check it before it is published.
import type { tw } from './ges-tw';
export const ee: typeof tw = {
  menu: { ges: 'GES', place: 'Senior high suku ƒe placement', parents: 'Kpekpeɖeŋu na dzilawo', report: 'Gblɔ kuxi aɖe', contact: 'Ƒo ka na mí', english: 'Le Eŋlisigbe me', dates: 'Suku ƒe ɣeyiɣiwo kple dodokpɔwo', offices: 'Region ƒe ɔfiswo', free: 'Free SHS kple ga si suku ate ŋu abia', teachers: 'Kpekpeɖeŋu na nufialawo', privacy: 'Wò nyatakakawo', cookies: 'Cookie', access: 'Zazã na amesiame' },
  home: {
    h1: 'Sukuwo le Ghana, tso kindergarten va ɖo senior high school', lede: 'Nyae alesi ɖevi yina ŋgɔ le BECE megbe, kpɔ kpekpeɖeŋu abe dzila ene, eye nànya ame si nàgblɔ nya na ne nane mele bɔbɔe le suku aɖe me o.', go: 'Senior high school placement', more: 'Kpekpeɖeŋu na dzilawo',
    path: { title: 'Mɔ si ɖevi zɔna le suku me', text: 'Ɖevi sia ɖevi zɔna to afɔɖeɖe ɖeka ma ke me. BECE kple placement woe fiaa senior high school, technical suku alo TVET institute si wòayi.', levels: 'Suku sia suku ŋuti nyawo (le Eŋlisigbe me)', steps: [
      ['Kindergarten', 'Suku ƒe gɔmedzedze', '../schools/'], ['Primary suku', 'Nusrɔ̃lawo yia dzi ƒe sia ƒe', '../schools/'], ['Junior high school', 'Ewua enu kple BECE', '../schools/'],
      ['BECE', '5 va ɖo 12 May 2027, WAEC ƒe dɔ', '../schools/dates/'], ['Placement', 'Kɔmpiuta tsɔa ame sia ame ɖoa teƒe ɖe eƒe merit nu', 'schools/placement/'], ['Senior high, technical alo TVET', 'Kpɔ wò teƒe, eye nàyi suku la me', '../schools/placement/results/'],
    ] },
    parents: { title: 'Na dzilawo kple ame siwo léa ɖeviwo ɖe asi', items: [['Kpekpeɖeŋu na dzilawo', 'parents/'], ['Tia suku 8 na senior high (le Eŋlisigbe me)', '../schools/placement/choose/'], ['Free SHS kple ga si suku ate ŋu abia (le Eŋlisigbe me)', '../parents/free-shs/'], ['Dedienɔnɔ kple bullying (le Eŋlisigbe me)', '../parents/safety/'], ['Suku ƒe ɣeyiɣiwo kple dodokpɔwo (le Eŋlisigbe me)', '../schools/dates/']] },
    teachers: { title: 'Na nufialawo', items: [['Dɔwɔwɔ na nufialawo (le Eŋlisigbe me)', '../teachers/'], ['Promotion kple ranks (le Eŋlisigbe me)', '../teachers/promotion/'], ['Nufiafia ƒe dɔwo (le Eŋlisigbe me)', '../teachers/jobs/'], ['Agbalẽ siwo nye alakpa (le Eŋlisigbe me)', '../report/fake-notices/']] },
    ladder: { title: 'Nane mele bɔbɔe le suku aɖe me oa?', text: 'Gblɔe na suku la gbã. Ne mewɔ dɔ o la, yi ame si kplɔe ɖo la gbɔ.', go: 'Gblɔ kuxi aɖe si le suku aɖe me', path: 'report/', steps: [['Suku la ƒe ŋgɔnɔla', 'Gblɔ nusi dzɔ, eye nàbia nusi woawɔ.'], ['District education office', 'Wo katã le 261.'], ['Regional directorate', 'Ɔfis 16, kple fon kple email.'], ['GES ƒe ɔfis gãtɔ', 'Le Accra, to fon alo email dzi.']] },
    contact: 'Ƒo nu kple GES', visit: 'Lɛta',
  },
  pages: {
    'schools/placement/': { title: 'Senior high school placement', lede: 'Le BECE megbe la, kɔmpiuta tsɔa ame sia ame ɖoa senior high school, technical suku alo TVET institute me ɖe eƒe merit nu. Àte ŋu akpɔ nusi do le Internet dzi.', body: [
      { rows: [['System', 'CSSPS'], ['Nyatakakadzraɖoƒe', 'www.cssps.gov.gh'], ['Nusi wòhiã', 'BECE index number kple wò dzigbeŋkeke']] },
      { go: 'Yi placement portal la dzi (le Eŋlisigbe me)', href: '{cssps}', large: true },
      { notice: 'Zã portal vavã la ɖeka ko', kind: 'warning', text: 'Tsɔ wò index number na placement portal la ɖeka ko, www.cssps.gov.gh. Mègatsɔe na ame aɖeke le gbedasi me o.' },
      { h: 'Alesi wòwɔa dɔ' }, { steps: [
        ['Tia suku 8', 'Wò kple wò dzila alo ametakpɔla wɔa esia le JHS. Èŋlɔa school selection form. Wò dzila ŋlɔa eƒe ŋkɔ ɖe edzi, eye JHS la ƒe headteacher ɖonɛ ɖa. [Se siwo ku ɖe suku siwo nàtia ŋu (le Eŋlisigbe me)](../schools/placement/choose/).'],
        ['Ŋlɔ BECE', 'Ame siwo le JHS 3 ko ate ŋu aŋlɔe. Woawɔe tso 5 va ɖo 12 May 2027. [Suku ƒe ɣeyiɣiwo kple dodokpɔwo (le Eŋlisigbe me)](../schools/dates/).'],
        ['Kɔmpiuta tsɔ wò ɖo teƒe', 'Ekpɔa wò grades le English, Mathematics, Integrated Science kple Social Studies me, kple wò elective grades 2 siwo nyo wu. Ekpɔa suku gbãtɔ si nètia la gbã, emegbe evelia, eye wòyia edzi nenema.'],
        ['Ministry la ɖea gbeƒã metsonuwo', 'Le ema megbe la, àte ŋu akpɔ wò suku la le portal la dzi alo le text message dzi. Àkpɔ wò suku, wò programme, ne ènye day alo boarding, kple ŋkeke si dzi nàdze egɔme.'],
        ['Print wò agbalẽwo, eye nàyi suku la me', 'Print wò placement slip kple enrolment form, eye nàtsɔ yi wò suku la me. [Nusi nàwɔ le megbe (le Eŋlisigbe me)](../schools/placement/results/).'],
      ] },
      { h: 'Ne mèkpɔ suku o' }, 'Zã self-placement le portal la dzi. Ekpɔa suku siwo ƒe teƒe li ko. Àte ŋu atrɔ wò suku la zi geɖe va se ɖe esime nàdze suku la me.',
      { h: 'Kpekpeɖeŋu' }, 'Fon xexlẽme eve le portal la si siwo nàte ŋu aƒo ka na, le dɔwɔɣi ko: {support1} kple {support2}. Àte ŋu ayi District, Municipal alo Metro education office hã.'] },
    'parents/': { title: 'Kpekpeɖeŋu na dzilawo', lede: 'Dze egɔme tso wò ɖevi ƒe suku gbɔ. District education office nye afɔɖeɖe si kplɔe ɖo. Axa siawo ɖo nya siwo dzilawo biana zi geɖe la ŋu.', body: [
      { links: [['Senior high school placement', 'schools/placement/', 'Tia suku 8, kpɔ nusi do, eye nàyi suku la me.'], ['Free SHS kple ga si suku ate ŋu abia (le Eŋlisigbe me)', '../parents/free-shs/', 'Mɔ meli na suku aɖeke be wòaxɔ fe le ŋkɔ aɖeke te o.'], ['Dedienɔnɔ kple bullying (le Eŋlisigbe me)', '../parents/safety/', 'Ame kae nàgblɔ nya na.'], ['Suku ƒe ɖoɖowo (le Eŋlisigbe me)', '../parents/programmes/', 'Nuɖuɖu, science dɔwɔnuwo kple nyɔnuviwo ƒe lãmesẽ.'], ['Gblɔ kuxi aɖe si le suku aɖe me', 'report/', 'Ame kae nàgblɔ nya na.']] },
      { h: 'Afisi nàkpɔ kpekpeɖeŋu le' }, 'Ame siwo te ɖe ŋuwò ate ŋu akpe ɖe ŋuwò kaba. Yi headteacher la gbɔ gbã, emegbe Metro, Municipal alo District education office. Wo katã le 261. Ɔfis gãtɔ ƒe fon nye {phone1}, alo ŋlɔ ɖe {email}.'] },
    'report/': { title: 'Gblɔ kuxi aɖe si le suku aɖe me', lede: 'Dze egɔme tso suku la ŋutɔ gbɔ. Ne mewɔ dɔ o la, yi District education office, emegbe Regional directorate, eye emegbe GES ƒe ɔfis gãtɔ.', body: [
      { notice: 'Lé wò nyatakakawo ɖe eme nyuie', text: 'Mègatsɔ password alo ga na ame aɖeke si gblɔ be yeakpe ɖe ŋuwò le wò nyagblɔɖi ŋu o.' },
      { h: 'Nusi nàte ŋu agblɔ' }, { list: ['Suku si le ga biam si GES meda asi ɖe edzi o.', 'Ŋutasesẽ, bullying alo nu sia nu si ate ŋu awɔ nuvevi ɖevi.', 'Kuxi le placement alo enrolment ŋu.', 'Agbalẽ, flyer alo gbedasi si dzi GES ƒe ŋkɔ le, gake wòdze abe alakpa ene.', 'Kuxi le suku ƒe nuɖuɖu ŋu, alo dɔwɔlawo ƒe nuwɔna ŋu.'] },
      { h: 'Ame kae nàgblɔ nya na, le ɖoɖo nu' }, { steps: [
        ['Suku la ƒe ŋgɔnɔla', 'Gblɔ nusi dzɔ, eye nàbia nusi woawɔ. Ŋlɔ ŋuɖoɖoa ɖe eme. Ne nyaa ku ɖe ŋgɔnɔla la ŋutɔ ŋu la, yi ame si kplɔe ɖo la gbɔ.'],
        ['District education office', 'Metro, municipal kple district directorate wo katã le 261. Bia suku la be wòana woƒe fon xexlẽme wò.'],
        ['Regional directorate', 'Wole 16. [Kpɔ region ƒe ɔfiswo (le Eŋlisigbe me)](../offices/), kple fon kple email.'],
        ['GES ƒe ɔfis gãtɔ', 'Ƒo ka na {phone1}, {phone2} alo {phone3}, alo ŋlɔ ɖe {email}.'],
      ] },
      { h: 'Nusi nàgblɔ na wo' }, { list: ['Suku la ƒe ŋkɔ kple afi si le.', 'Nusi dzɔ kple ŋkeke si dzi wòdzɔ.', 'Ame siwo ŋu nyaa ku ɖo.', 'Nusi èwɔ xoxo, kple ŋuɖoɖo si nèxɔ.'] },
      '[Agbalẽ siwo nye alakpa (le Eŋlisigbe me)](../report/fake-notices/).'] },
    'contact/': { title: 'Ƒo ka na mí', lede: 'GES ƒe ɔfis gãtɔ le Accra. Ne kuxi aɖe le suku aɖe me la, dze egɔme tso suku la kple wò District office gbɔ.', body: [
      { contact: 'Ghana Education Service', visit: 'Lɛta' }, 'Àte ŋu aƒo ka na {phone2} alo {phone3} hã.', { h: 'Wò region alo wò district' }, '[Di wò region ƒe ɔfis (le Eŋlisigbe me)](../offices/).', { h: 'Nane mele bɔbɔe le suku aɖe me o' }, '[Gblɔ kuxi aɖe](report/).'] },
    'cookies/': { title: 'Cookie', lede: 'Cookie nye fael sue si nyatakakadzraɖoƒe dzrana ɖo ɖe wò fon alo kɔmpiuta dzi.', body: [] },
    'privacy/': { title: 'Wò nyatakakawo', lede: 'Àte ŋu azã nyatakakadzraɖoƒe sia evɔ màgblɔ ame si nènye o.', body: [
      { h: 'Nusi míexɔna' }, 'Account mehiã le afisia o. Míezãa cookie tsɔ ɖea boblododo fiana wò o, eye míekplɔa wò ɖo yia nyatakakadzraɖoƒe bubuwo dzi o.', { rows: [['Ne ègblɔ be axa aɖe kpe ɖe ŋuwò', '"Ẽ" alo "Ao" ko'], ['Ne ètia cookie', 'Wò ŋuɖoɖo, eye wòle wò ŋutɔ wò fon alo kɔmpiuta dzi']] }, 'Kpɔ [cookie siwo míezãna](cookies/).',
      { h: 'Wò suku ŋuti nyatakakawo' }, 'Nyatakakadzraɖoƒe sia mebiaa wò BECE index number alo wò dzigbeŋkeke gbeɖe o. Tsɔe na placement portal la ɖeka ko, www.cssps.gov.gh.',
      { h: 'Wò gomenɔamesi' }, 'Data Protection Act, 2012 (Act 843) kpɔa wò nyatakakawo ta. Ne èdi be yeabia nusi GES nya tso ŋuwò la, ŋlɔ nya na {email}. Ne ŋuɖoɖoa medze ŋuwò o la, àte ŋu agblɔe na Data Protection Commission.'] },
    'accessibility/': { title: '', lede: '', body: ['Scheme of Service, mɔfiamewo kple agbalẽawo nye PDF tenten. Ðewo sesẽna na screen reader. Bia mí ne èhiã wo le mɔ bubu nu.'] },
    'thanks/': { title: '', lede: '', body: [{ go: 'Trɔ yi aƒeme', href: '' }] },
  },
};
