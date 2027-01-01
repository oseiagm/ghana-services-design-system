// The French words for the Ministry of Foreign Affairs. Every other language has the same parts, or the build stops.
// This is a first draft. A fluent speaker has to check every page before it is published.
// Write ~ for a space that must not break, {name} for a fact from foreign-affairs-in.ts, and [words](path) for a link where the page allows it.
export const fr = {
  region: { 'West Africa': "Afrique de l'Ouest", 'Rest of Africa': "Reste de l'Afrique", 'Europe': 'Europe', 'Americas': 'Amériques', 'Asia and Pacific': 'Asie et Pacifique', 'Middle East': 'Moyen-Orient' },
  kind: { 'Embassy': 'Ambassade', 'High Commission': 'Haut-commissariat', 'Consulate-General': 'Consulat général', 'Permanent Mission': 'Mission permanente' },
  use: { 'consular': 'service consulaire', 'emergencies only': 'urgences uniquement', 'passports and visas': 'passeports et visas', 'trade': 'commerce' },
  country: {
    'Algeria': 'Algérie', 'Angola': 'Angola', 'Australia': 'Australie', 'Austria': 'Autriche', 'Belgium': 'Belgique', 'Benin': 'Bénin', 'Brazil': 'Brésil', 'Burkina Faso': 'Burkina Faso', 'Canada': 'Canada', 'China': 'Chine', 'Congo, Democratic Republic': 'Congo, République démocratique', 'Congo, Republic': 'Congo, République', 'Cuba': 'Cuba', 'Czech Republic': 'République tchèque', "Côte d'Ivoire": "Côte d'Ivoire", 'Denmark': 'Danemark', 'Egypt': 'Égypte', 'Equatorial Guinea': 'Guinée équatoriale', 'Ethiopia': 'Éthiopie', 'France': 'France', 'Germany': 'Allemagne', 'Guinea': 'Guinée', 'Holy See': 'Saint-Siège', 'India': 'Inde', 'Iran': 'Iran', 'Israel': 'Israël', 'Italy': 'Italie', 'Japan': 'Japon', 'Kenya': 'Kenya', 'Kuwait': 'Koweït', 'Liberia': 'Libéria', 'Libya': 'Libye', 'Malaysia': 'Malaisie', 'Mali': 'Mali', 'Malta': 'Malte', 'Morocco': 'Maroc', 'Namibia': 'Namibie', 'Netherlands': 'Pays-Bas', 'Niger': 'Niger', 'Nigeria': 'Nigéria', 'Norway': 'Norvège', 'Qatar': 'Qatar', 'Russia': 'Russie', 'Saudi Arabia': 'Arabie saoudite', 'Senegal': 'Sénégal', 'Sierra Leone': 'Sierra Leone', 'South Africa': 'Afrique du Sud', 'South Korea': 'Corée du Sud', 'Spain': 'Espagne', 'Switzerland': 'Suisse', 'Togo': 'Togo', 'Türkiye': 'Turquie', 'United Arab Emirates': 'Émirats arabes unis', 'United Kingdom': 'Royaume-Uni', 'United States': 'États-Unis', 'Zambia': 'Zambie', 'Zimbabwe': 'Zimbabwe',
  },
  city: {
    'Abidjan': 'Abidjan', 'Abu Dhabi': 'Abou Dabi', 'Abuja': 'Abuja', 'Addis Ababa': 'Addis-Abeba', 'Algiers': 'Alger', 'Ankara': 'Ankara', 'Bamako': 'Bamako', 'Beijing': 'Pékin', 'Berlin': 'Berlin', 'Berne': 'Berne', 'Brasília': 'Brasília', 'Brazzaville': 'Brazzaville', 'Brussels': 'Bruxelles', 'Cairo': 'Le Caire', 'Canberra': 'Canberra', 'Conakry': 'Conakry', 'Copenhagen': 'Copenhague', 'Cotonou': 'Cotonou', 'Dakar': 'Dakar', 'Doha': 'Doha', 'Dubai': 'Dubaï', 'Freetown': 'Freetown', 'Geneva': 'Genève', 'Hamburg': 'Hambourg', 'Harare': 'Harare', 'Havana': 'La Havane', 'Istanbul': 'Istanbul', 'Jeddah': 'Djeddah', 'Kinshasa': 'Kinshasa', 'Kuala Lumpur': 'Kuala Lumpur', 'Kuwait City': 'Koweït', 'Lagos': 'Lagos', 'Lomé': 'Lomé', 'London': 'Londres', 'Luanda': 'Luanda', 'Lusaka': 'Lusaka', 'Madrid': 'Madrid', 'Malabo': 'Malabo', 'Monrovia': 'Monrovia', 'Moscow': 'Moscou', 'Nairobi': 'Nairobi', 'New Delhi': 'New Delhi', 'New York': 'New York', 'New York, United Nations': 'New York, Nations unies', 'Niamey': 'Niamey', 'Oslo': 'Oslo', 'Ottawa': 'Ottawa', 'Ouagadougou': 'Ouagadougou', 'Paris': 'Paris', 'Prague': 'Prague', 'Pretoria': 'Pretoria', 'Rabat': 'Rabat', 'Riyadh': 'Riyad', 'Rome': 'Rome', 'Seoul': 'Séoul', 'Tehran': 'Téhéran', 'Tel Aviv': 'Tel Aviv', 'The Hague': 'La Haye', 'Tokyo': 'Tokyo', 'Toronto': 'Toronto', 'Tripoli': 'Tripoli', 'Valletta': 'La Valette', 'Vatican': 'Vatican', 'Vienna': 'Vienne', 'Washington, D.C.': 'Washington, D.C.', 'Windhoek': 'Windhoek',
  },
  /** Opening times. {a} and {b} are two days or two times. */
  hours: {
    always: 'Jour et nuit, tous les jours', consular: 'Service consulaire~: ', applications: 'Dépôt des demandes~: ', until: "Demandes de visa jusqu'à {a}",
    day: { Monday: 'lundi', Tuesday: 'mardi', Wednesday: 'mercredi', Thursday: 'jeudi', Friday: 'vendredi', Saturday: 'samedi', Sunday: 'dimanche' },
    days: 'du {a} au {b}', except: 'sauf le {a}', times: 'de {a} à {b}', and: ' et ', comma: ', ', list: ', ',
    /** The minutes have two digits. */
    clock: (hour: number, minutes: string) => `${hour}~h${minutes === '00' ? '' : `~${minutes}`}`,
  },
  missions: { country: 'Pays', everyCountry: 'Tous les pays', region: 'Région du monde', every: 'Toutes', site: 'Site web', of: ' de la mission à {city}', one: '{n} mission', many: '{n} missions' },
  details: { phone: 'Téléphone', email: 'E-mail', visit: 'Adresse', digitalAddress: 'Adresse numérique~:' },
  site: {
    name: 'Ministère des Affaires étrangères', parent: 'République du Ghana',
    visit: 'Venir au Ghana', embassies: 'Ambassades', abroad: "Aide à l'étranger", contact: 'Contact', outside: 'Hors du Ghana', find: 'Trouver une ambassade', certificate: "Titre de voyage d'urgence",
    inEnglish: 'En anglais', passports: 'Passeports', legalise: 'Légaliser un document', news: 'Actualités', about: 'Le Ministère', privacy: 'Confidentialité', cookies: 'Cookies', access: 'Accessibilité',
    need: "Avez-vous besoin d'un visa~?", evisa: 'Demander un eVisa', other: "Visas d'études ou de travail", section: 'Dans cette rubrique',
  },
  home: {
    title: "Visas, ambassades et aide à l'étranger", ask: 'Où êtes-vous~?', intro: 'Nous accueillons les visiteurs, délivrons les passeports et aidons les Ghanéens partout dans le monde.',
    coming: { title: 'Je viens au Ghana', check: 'Vérifier si un visa est nécessaire', evisa: 'Demander un eVisa', other: 'Étudier ou travailler' },
    abroad: { title: "Je suis à l'étranger", find: 'Trouver une ambassade', home: 'Rentrer en urgence', help: "Obtenir de l'aide" },
    here: { title: 'Je suis au Ghana', contact: 'Contacter le Ministère', passports: 'Passeports (en anglais)', legalise: 'Légaliser un document (en anglais)' },
    embassy: { alt: 'Des soldats hissent un grand drapeau du Ghana sur une pelouse à Berlin', title: 'Le Ghana est plus proche que vous ne le pensez', text: "Nos ambassades, hauts-commissariats et consulats sont présents dans {countries} pays. Ils délivrent des visas, renouvellent les passeports et aident en cas d'urgence.", label: 'Dans quel pays êtes-vous~?', placeholder: 'Choisir un pays', button: "Trouver l'ambassade" },
    big: { title: 'heures pour obtenir un eVisa', text: "Il coûte {cost}~US$ et permet de rester jusqu'à {stay} jours, pour des vacances, une visite familiale ou un voyage d'affaires." },
  },
  entry: { title: "Un visa ne garantit pas l'entrée", text: "À votre arrivée, un agent de l'immigration décide si vous pouvez entrer, et combien de temps vous pouvez rester." },
  visit: {
    lede: "Vérifiez si vous avez besoin d'un visa avant de réserver votre voyage.", depends: "Cela dépend de votre nationalité et du type de passeport que vous avez. Vérifiez sur le site eVisa. C'est rapide et gratuit.", check: 'Vérifier si un visa est nécessaire',
    waysTitle: 'Trois façons de venir',
    ways: [
      { title: 'Sans visa', text: 'Pour les citoyens des pays de la CEDEAO, ainsi que du Burkina Faso, du Mali et du Niger. Apportez un passeport en cours de validité.' },
      { title: 'Avec une autorisation de voyage', text: "On l'appelle aussi ETA. Elle est destinée aux citoyens des autres pays africains, et des pays qui ont un accord de visa avec le Ghana. Elle s'obtient en ligne." },
      { title: 'Avec un visa', text: "Pour toutes les autres personnes. [Demandez un eVisa](visit/evisa/) pour des vacances ou un voyage d'affaires. Pour un séjour plus long, [adressez-vous à une mission](visit/other-visas/)." },
    ],
    everyone: 'Ce dont tout le monde a besoin',
    bring: ["Un certificat de vaccination contre la fièvre jaune. Il peut vous être demandé à l'aéroport ou à la frontière.", 'Le passeport utilisé pour votre demande.', 'Votre billet de retour ou de continuation, et une preuve de votre hébergement.'],
  },
  evisa: {
    lede: "Pour des vacances, une visite familiale ou un voyage d'affaires. Tout se fait en ligne.",
    papers: "Ce qu'il vous faut", steps: 'Comment faire', after: 'Après votre demande', help: "Obtenir de l'aide",
    facts: [{ label: 'Prix', value: '{cost}~US$' }, { label: 'Délai', value: '{hours} heures' }, { label: 'Validité', value: 'Une seule entrée, dans les {within} jours suivant la date du visa' }, { label: 'Durée du séjour', value: '{stay} jours au maximum' }],
    when: "Faites votre demande peu avant le voyage, et non plusieurs mois à l'avance, car les {within} jours commencent à la délivrance du visa. Les services plus rapides coûtent plus cher et ne sont pas toujours ouverts. Le site eVisa indique les choix possibles.",
    bring: ['Un passeport valable 6 mois après votre départ du Ghana, avec 3 pages vierges', 'Une photo en couleur de moins de 6 mois, sur fond blanc ou clair', 'Un billet de retour ou de continuation', 'Une preuve de votre hébergement, pour tout le séjour', 'Un certificat de vaccination contre la fièvre jaune'],
    more: 'Documents supplémentaires', holiday: 'Vacances ou famille', business: 'Affaires',
    holidayBring: ['Vos relevés de compte ou de carte bancaire des 3 derniers mois', "Si quelqu'un vous héberge~: une lettre signée de cette personne, son adresse au Ghana, et une copie de sa Ghana Card (carte d'identité) ou de son passeport"],
    businessBring: ["Une lettre signée de l'entreprise qui vous invite, avec le motif du voyage", "Une copie de la Ghana Card (carte d'identité) ou du passeport de la personne qui l'a signée", "Les documents d'immatriculation de l'entreprise", "L'attestation fiscale de l'entreprise (Tax Clearance Certificate)"],
    host: "Si la personne qui vous héberge n'est pas ghanéenne, elle vous donne aussi une copie de son titre de séjour.",
    how: [
      { title: 'Vérifiez si un visa est nécessaire', text: 'Certaines personnes peuvent venir [sans visa](visit/).' },
      { title: 'Créez un compte et remplissez le formulaire', text: 'Écrivez vos informations exactement comme dans votre passeport.' },
      { title: 'Ajoutez vos documents', text: "Vérifiez tout. Après l'envoi, vous ne pouvez plus modifier ni retirer le formulaire." },
      { title: 'Payez en ligne', text: 'Si le paiement échoue trois fois, attendez de 24 à 48 heures avant de réessayer.' },
      { title: 'Surveillez vos e-mails', text: "Si un agent demande d'autres documents, vous avez 3 jours pour répondre." },
    ],
    questions: [
      { title: 'Comment vais-je recevoir mon visa~?', text: 'Par e-mail. Gardez-en une copie sur votre téléphone et imprimez-en une pour le voyage.' },
      { title: "J'ai fait une erreur. Que faire~?", text: "Contactez le service d'assistance et donnez votre numéro de référence. Ne refaites pas de demande et ne payez pas une deuxième fois. Le service peut ouvrir un formulaire de correction, même après la délivrance du visa." },
      { title: 'Puis-je être remboursé~?', text: "En général, non. Contactez le service d'assistance si vous avez payé deux fois, ou si le site a fait une erreur." },
      { title: 'Et si ma demande est refusée~?', text: "L'e-mail donne la raison. Vous pouvez faire appel une fois, depuis votre compte. Un responsable qui n'a pas pris la première décision réexamine la demande." },
    ],
    helpTitle: "Obtenir de l'aide pour votre eVisa",
  },
  other: {
    lede: "L'eVisa est réservé aux vacances et aux voyages d'affaires. Pour le reste, adressez-vous à une mission du Ghana.", start: 'Commencer votre demande', fees: 'Chaque mission fixe ses tarifs et ses horaires. Renseignez-vous auprès de celle qui est responsable du pays où vous habitez.',
    bring: ['Le formulaire de visa, rempli et signé', 'Un passeport valable au moins 6 mois, avec 2 pages vierges côte à côte', 'Une copie de votre passeport, et de votre titre de séjour si vous en avez un', "Deux photos d'identité récentes en couleur, sur fond blanc", 'Votre billet de retour ou de continuation, si la mission le demande', 'Votre certificat de vaccination'],
    more: 'Autres documents',
    why: [
      { title: 'Pour étudier', list: ["Une lettre de l'école ou de l'université qui confirme votre admission", 'Une preuve de la formation et de ses dates'] },
      { title: 'Pour travailler', list: ["Une offre d'emploi ou une lettre de l'employeur", "L'autorisation ou le permis de travail exigé pour cet emploi"] },
      { title: 'Pour faire du bénévolat', list: ['Une lettre qui confirme votre place', "Les coordonnées de l'organisation", "Une preuve que l'organisation est enregistrée"] },
    ],
    end: "La mission peut demander d'autres documents. S'il manque quelque chose, votre demande peut prendre plus de temps.",
  },
  find: {
    lede: 'Les ambassades, hauts-commissariats et consulats du Ghana dans {countries} pays.', missing: "Votre pays n'est pas dans la liste~?",
    missingText: "Certaines missions sont responsables de plusieurs pays. L'ambassade au Koweït, par exemple, aide aussi les personnes qui sont en Irak. Appelez le Ministère à Accra au [{phone}](tel:{phone}), et nous vous dirons quelle mission est la vôtre.",
    before: "Appelez avant de vous déplacer. Les missions ferment les jours fériés du Ghana et du pays où elles se trouvent. Vous ne savez pas de quoi vous avez besoin~? Consultez [l'aide à l'étranger](abroad/).",
  },
  abroad: {
    lede: 'Pour les Ghanéens qui vivent, travaillent ou voyagent hors du Ghana.', danger: 'Êtes-vous en danger maintenant~?',
    dangerText: 'Appelez la police ou les secours du pays où vous êtes. Appelez ensuite [la mission du Ghana la plus proche](missions/), ou le Ministère à Accra au [{phone}](tel:{phone}).',
    happened: "Que s'est-il passé~?", english: 'Cette page est en anglais.',
    home: 'Vous devez rentrer au Ghana en urgence', homeText: 'Un titre de voyage permet un seul trajet vers le Ghana.', lost: 'Vous avez perdu votre passeport', death: "Une personne est décédée à l'étranger", work: "On vous propose un emploi à l'étranger", police: 'Il vous faut un extrait de casier judiciaire du Ghana', citizen: 'Vous voulez retrouver ou abandonner la nationalité ghanéenne',
    before: 'Avant de quitter le Ghana',
    beforeList: ["Notez le numéro de téléphone de [l'ambassade la plus proche](missions/).", "Vérifiez si vous avez besoin d'un visa. Voici [les pays où vous pouvez entrer sans visa (en anglais)](../passports/visa-free/).", 'Laissez une copie de votre passeport à une personne de confiance.'],
    live: "Vous vivez à l'étranger~?", liveText: "Vous pouvez renouveler votre passeport dans une mission du Ghana. Beaucoup de missions peuvent aussi vous expliquer comment obtenir une Ghana Card (carte d'identité).",
    bureau: 'Bureau des affaires consulaires et humanitaires',
  },
  certificate: {
    title: "Obtenir un titre de voyage d'urgence", lede: 'Pour un seul trajet urgent, quand vous ne pouvez pas utiliser de passeport.',
    facts: [{ label: 'Prix', value: "{certificate} à Accra. À l'étranger, chaque mission fixe son tarif" }, { label: 'Délai', value: 'De {from} à {to} jours ouvrables à Accra' }, { label: 'Validité', value: "Un seul trajet. Ce n'est pas un passeport" }],
    away: "Si vous êtes à l'étranger", awayText: "Une mission du Ghana peut vous donner un titre de voyage (en anglais, travel certificate) pour rentrer au Ghana. [Appelez d'abord la mission](missions/). Elle vous indique le tarif et peut vous demander de venir à un entretien. Apportez~:",
    awayBring: ['une preuve que vous êtes ghanéen ou ghanéenne', "des photos d'identité récentes", 'une preuve de votre voyage'],
    here: 'Si vous êtes au Ghana', bring: 'Apportez~:',
    hereBring: ['la page de votre passeport avec la photo, même si le passeport a expiré', "deux photos d'identité récentes", 'votre réservation de vol', 'une lettre signée qui explique pourquoi vous voyagez'],
    steps: [
      { title: 'Demandez à votre compagnie aérienne', text: "Toutes les compagnies n'acceptent pas ce titre de voyage." },
      { title: 'Payez au Ministère', text: "Payez en espèces à l'agent du Controller and Accountant-General's Department, et demandez un reçu." },
      { title: 'Remettez vos documents', text: 'Donnez-les au Bureau des affaires consulaires et humanitaires, avec le reçu.' },
    ],
    lost: 'Avez-vous perdu votre passeport~?', lostText: 'Il faut aussi en demander un nouveau. Consultez [comment remplacer un passeport perdu ou volé (en anglais)](../passports/lost-passport/).',
  },
  contact: {
    lede: 'Choisissez le sujet de votre demande, pour joindre tout de suite les bonnes personnes.',
    visa: 'Votre eVisa', visaText: '{visaHours}. Donnez votre numéro de référence.', abroad: "Un Ghanéen à l'étranger", abroadText: "Vous pouvez aussi appeler [l'ambassade la plus proche](missions/).",
    passport: 'Votre passeport', passportText: '{passportHours}. Réponse aux e-mails sous 24 heures.', press: 'Presse et médias', pressText: 'Pour les journalistes, et les questions sur les avis officiels.',
    visit: 'Venir au Ministère ou lui écrire', fraud: 'Signaler une fraude', fraudText: "Dites-nous si quelqu'un vous demande de l'argent en plus, ou affirme pouvoir vous obtenir un passeport ou un visa plus vite. Écrivez à [{email}](mailto:{email}). Expliquez ce qui s'est passé, où et quand.",
    site: 'Un problème sur ce site', siteText: 'Écrivez à [{mediaEmail}](mailto:{mediaEmail}). Dites-nous sur quelle page vous étiez.',
  },
  privacy: {
    lede: 'Ce que ce site recueille, et pourquoi.', collect: 'Ce que nous recueillons', collectText: ["Vous n'avez pas besoin de compte pour utiliser ce site. Nous n'utilisons pas de cookies publicitaires.", 'Consultez [les cookies que nous utilisons](cookies/).'],
    apply: 'Quand vous faites une demande', applyText: "Les demandes de passeport et de visa se font sur leurs propres portails. C'est là que vous donnez vos informations personnelles, votre photo et votre paiement, jamais sur ce site.",
    rights: 'Vos droits', rightsText: "La loi ghanéenne de 2012 sur la protection des données (Data Protection Act, Act 843) vous permet de demander à une organisation ce qu'elle sait de vous, et de faire corriger les erreurs. Écrivez à [{email}](mailto:{email}).",
  },
  cookiesLede: "Les cookies sont de petits fichiers qu'un site garde sur votre téléphone ou votre ordinateur.",
  accessText: "Les portails des passeports et des eVisas sont des sites séparés. Ils peuvent être moins faciles à utiliser avec un lecteur d'écran ou un clavier. Appelez-nous si vous avez besoin d'aide.",
  goHome: "Aller à l'accueil",
};
export type Text = typeof fr;
