import type { EventTranslation } from "@/i18n/contentTypes";

export const events: Readonly<Record<string, EventTranslation>> = {
  "india-chandragupta": {
    title: "Chandragupta fonde l’Empire maurya",
    place: "Pataliputra, Magadha",
    summary:
      "Vers 321 av. J.-C., Chandragupta Maurya renverse les rois Nanda du Magadha et prend leur capitale, Pataliputra. Vers 303 av. J.-C., il traite avec Séleucos, l’un des successeurs d’Alexandre, et obtient des terres autour de l’Indus contre 500 éléphants de guerre.",
    context:
      "Le retrait puis la mort d’Alexandre avaient laissé le Nord-Ouest sans maître, et les riches Nanda étaient impopulaires. L’ordre des conquêtes de Chandragupta est débattu, mais il est le premier souverain connu à avoir tenu à la fois les plaines de l’Indus et du Gange.",
    whyHere:
      "Pataliputra, l’actuelle Patna, se dressait à la rencontre du Gange et de la Son, près des confluents de la Gandak et de la Ghaghara. Les bateaux y apportaient le riz et les impôts, les cours d’eau servaient de fossés, et les collines du sud fournissaient minerai de fer et éléphants.",
    schematic: {
      westLabel: "Séleucos",
      eastLabel: "Chandragupta",
      eastbound: ["Terres de l’Indus", "Alliance matrimoniale", "Ambassadeurs"],
      westbound: ["500 éléphants de guerre", "Paix sur la frontière"],
    },
  },
  "india-kalinga": {
    title: "La conquête du Kalinga",
    place: "Dhauli, Kalinga",
    summary:
      "Vers 261 av. J.-C., Ashoka, petit-fils de Chandragupta, conquiert le Kalinga, sur la côte de l’actuel Odisha. Selon sa propre inscription, 150\u00a0000 personnes furent déportées, 100\u00a0000 tuées, et bien d’autres moururent encore.",
    context:
      "Ces chiffres ronds sont ceux du vainqueur, et aucun récit venu du Kalinga ne nous est parvenu. Dans le même texte, Ashoka exprime son remords, chose rare chez un souverain antique\u00a0; il garda pourtant la province et avertit les peuples des forêts qu’il avait toujours le pouvoir de punir.",
    whyHere:
      "Le Kalinga possédait les deltas fertiles de la Mahanadi et les ports du golfe du Bengale, entre la plaine du Gange et le Sud. Son indépendance laissait un vide sur la côte de l’empire et sur la route de la péninsule. La tradition situe la bataille à Dhauli, au bord de la Daya.",
    schematic: {
      steps: ["Le Kalinga résiste à l’empire", "Ashoka l’envahit", "Morts et déportations massives", "Le roi dit son remords", "Des édits gravés dans tout l’empire"],
    },
  },
  "india-edicts": {
    title: "Ashoka écrit sur la pierre",
    place: "Girnar, Gujarat",
    summary:
      "À partir de 260 av. J.-C. environ, Ashoka fait graver des messages sur des rochers, puis sur des piliers polis, de l’Afghanistan au Deccan. Il y demande à ses agents et à ses sujets de pratiquer le dhamma\u00a0: bonté, retenue, respect de toutes les écoles et moins d’animaux tués.",
    context:
      "La plupart sont en prakrit et en écriture brahmi, mais le Nord-Ouest reçut des versions en écriture kharoshthi, en grec et en araméen. Ces écritures furent ensuite oubliées, jusqu’à ce que James Prinsep déchiffre la brahmi dans les années 1830 et rende à Ashoka sa voix.",
    whyHere:
      "Le grand rocher de Girnar borde l’ancienne route d’une montagne de pèlerinage, près d’une ville qui commerçait avec la mer d’Arabie. Ashoka choisissait de tels lieux, routes, frontières et points de rassemblement, où ses agents pouvaient lire le texte à voix haute aux passants.",
  },
  "india-lanka": {
    title: "Le bouddhisme gagne le Sri Lanka",
    place: "Mihintale, Sri Lanka",
    summary:
      "Selon les chroniques srilankaises, le moine Mahinda, présenté comme le fils d’Ashoka, rencontra le roi Devanampiya Tissa sur la colline de Mihintale vers 250 av. J.-C. et le gagna au bouddhisme. Sa sœur Sanghamitta apporta ensuite une bouture de l’arbre de la Bodhi.",
    context:
      "Ces chroniques furent écrites des siècles plus tard, mais une inscription ancienne de Rajagala cite Mahinda parmi les moines venus dans l’île. La tradition theravada conservée ici se répandit ensuite en Birmanie, au Siam et au Cambodge.",
    whyHere:
      "Mihintale s’élève près d’Anuradhapura, la ville royale de la plaine sèche du nord, où des réservoirs alimentaient les rizières. Le Sri Lanka n’était qu’à une courte navigation de la côte orientale de l’Inde\u00a0: les moines pouvaient suivre les routes des marchands.",
  },
  "india-muziris": {
    title: "Muziris, le poivre contre l’or romain",
    place: "Muziris, côte de Malabar",
    summary:
      "Au Ier siècle, des navires partis de l’Égypte romaine rejoignent chaque année Muziris, en pays chera, dans le sud de l’Inde. Ils apportent de l’or, du vin et du corail, et repartent avec du poivre, des perles, de l’ivoire et des étoffes fines.",
    context:
      "L’extrême Sud ne fit jamais partie de l’Empire maurya, et ses rois chera, chola et pandya vivaient en partie de ce commerce. Un papyrus du IIe siècle conserve un contrat de prêt pour une cargaison de Muziris, tandis que Pline déplorait l’or englouti par l’Inde.",
    whyHere:
      "La mousson du sud-ouest porte les navires tout droit de l’entrée de la mer Rouge à cette côte en quelques semaines, et le vent d’hiver les ramène. Le poivre pousse sur les collines humides toutes proches, et le Periyar descendait les sacs jusqu’au port. Le site exact est débattu\u00a0; Pattanam est un candidat sérieux.",
    schematic: {
      westLabel: "Égypte romaine",
      eastLabel: "Côte de Malabar",
      eastbound: ["Pièces d’or", "Vin", "Corail", "Verre"],
      westbound: ["Poivre noir", "Perles", "Ivoire", "Étoffes fines"],
    },
  },
  "india-kanishka": {
    title: "Kanishka, maître des cols",
    place: "Purushapura, Gandhara",
    summary:
      "À partir de 127 environ, le roi kouchan Kanishka règne de l’Asie centrale à la plaine du Gange, avec pour capitales Purushapura, l’actuelle Peshawar, et Mathura. Ses monnaies montrent des dieux grecs, iraniens et indiens, ainsi que le Bouddha.",
    context:
      "Les Kouchans descendaient de nomades venus des confins de la Chine. Leur paix profita aux marchands comme aux moines, et les ateliers de leurs terres, au Gandhara et à Mathura, produisirent certaines des premières images du Bouddha sous forme humaine.",
    whyHere:
      "Purushapura garde le débouché indien de la passe de Khyber, la plus célèbre porte entre la plaine de l’Indus et les montagnes. Les caravanes reliant la Chine, l’Iran et l’Inde s’y croisaient, apportant des péages au roi et des idées nouvelles aux monastères.",
  },
  "india-samudragupta": {
    title: "La marche de Samudragupta vers le sud",
    place: "Prayagraj, plaine du Gange",
    summary:
      "Au milieu du IVe siècle, le roi gupta Samudragupta élimine ses rivaux dans la plaine du Gange et descend la côte orientale jusqu’à Kanchi. Une inscription en vers sanskrits énumérant ses victoires est ajoutée à un vieux pilier d’Ashoka.",
    context:
      "Les rois du Sud furent capturés, puis libérés comme tributaires\u00a0: l’Empire gupta administrait le Nord et n’exerçait ailleurs qu’une influence. L’inscription est un éloge de cour, écrit par le ministre Harishena. Des monnaies d’or montrent aussi le roi jouant d’un instrument à cordes.",
    whyHere:
      "Prayagraj se trouve au confluent du Gange et de la Yamuna, lieu sacré et carrefour fluvial au cœur du domaine gupta. Écrire à côté des mots d’Ashoka, sur la même pierre, reliait la jeune dynastie à un passé impérial plus ancien. L’emplacement d’origine du pilier est discuté.",
  },
  "india-aryabhata": {
    title: "Aryabhata fait tourner la Terre",
    place: "Kusumapura, près de Pataliputra",
    summary:
      "Dans un bref traité en vers sanskrits lié à l’année 499, Aryabhata, 23 ans, donne 3,1416 comme valeur approchée de pi, explique les éclipses par des ombres et enseigne que la Terre tourne sur elle-même.",
    context:
      "L’Empire gupta subissait déjà les attaques de souverains huns au nord-ouest, mais ses villes faisaient toujours vivre des savants. L’Aryabhatiya fut étudié et commenté en Inde pendant des siècles, et les chiffres et la trigonométrie indiens gagnèrent plus tard Bagdad.",
    whyHere:
      "On identifie en général Kusumapura à Pataliputra, encore foyer de savoir huit siècles après les Maurya. Les cours et les temples du Gange avaient besoin de calendriers pour les impôts, les récoltes et les rites, et ils payaient les spécialistes capables de les calculer.",
  },
  "india-chola": {
    title: "Le grand temple des Chola",
    place: "Thanjavur, pays tamoul",
    summary:
      "En 1010, le roi chola Rajaraja Ier achève à Thanjavur un temple de granit haut d’une soixantaine de mètres. Son fils Rajendra envoie des armées jusqu’au Gange et, en 1025, une flotte contre les ports de Srivijaya, en Asie du Sud-Est.",
    context:
      "Les murs du temple recensent des dons d’or, de terres, de bétail et de lampes, mais aussi les noms des danseuses et du personnel. Les Chola avaient déjà envahi le nord du Sri Lanka, dont les chroniques gardent la mémoire du pillage des monastères d’Anuradhapura.",
    whyHere:
      "Thanjavur se trouve à la tête du delta de la Kaveri, où un éventail de canaux irriguait des rizières parmi les plus riches du Sud. Ce surplus payait temples et armées, et les ports du delta s’ouvraient directement sur la route maritime de l’Asie du Sud-Est.",
  },
  "india-tarain": {
    title: "La seconde bataille de Tarain",
    place: "Taraori, Haryana",
    summary:
      "En 1192, Muhammad de Ghor revient sur le champ où il avait été battu un an plus tôt et défait Prithviraj Chauhan, le roi rajpoute d’Ajmer. Ses archers à cheval épuisent l’armée adverse, plus nombreuse, avant la charge finale.",
    context:
      "Les chroniqueurs persans prêtent 300\u00a0000 hommes à Prithviraj, un chiffre que rejettent les historiens. Après la bataille, les chefs ghorides prirent Delhi puis, en une dizaine d’années, les principales villes de la plaine du Gange, qu’ils gouvernèrent en petite élite militaire.",
    whyHere:
      "Tarain se trouve dans l’étroit couloir entre les contreforts de l’Himalaya et le désert du Thar, sur le chemin du Khyber à Delhi. Toute armée visant le Gange devait y passer, ce qui explique que tant de batailles décisives se soient livrées à quelques dizaines de kilomètres les unes des autres.",
  },
  "india-delhi": {
    title: "Delhi, ville des sultans",
    place: "Mehrauli, Delhi",
    summary:
      "Quand Muhammad de Ghor est tué en 1206, son ancien esclave Qutb al-Din Aibak prend le pouvoir dans le nord de l’Inde. Son successeur Iltutmish fait de Delhi la capitale et achève le Qutb Minar, une tour de plus de 70 mètres.",
    context:
      "Cinq dynasties se succédèrent à la tête du sultanat en trois siècles. Sa première mosquée de Delhi remploya les colonnes de temples hindous et jaïns, au nombre de 27 selon sa propre inscription, et la fille d’Iltutmish, Razia, régna de 1236 à 1240.",
    whyHere:
      "Delhi s’étend entre la dernière crête des monts Aravalli et la Yamuna, à l’entrée de la plaine du Gange. Le terrain rocheux donnait pierre et défense, le fleuve donnait l’eau, et la ville surveillait la route qu’empruntaient les envahisseurs venus du nord-ouest.",
  },
};
