import type { EventTranslation } from "@/i18n/contentTypes";

export const events2: Readonly<Record<string, EventTranslation>> = {
  "russia-poltava": {
    title: "La Suède arrêtée à Poltava",
    place: "Poltava, Ukraine",
    summary: "Le 8 juillet 1709, l’armée de Pierre détruisit devant Poltava les forces d’invasion de Charles XII de Suède. L’hetman ukrainien Ivan Mazepa, qui avait rejoint Charles, s’enfuit avec lui en territoire ottoman.",
    context: "L’hetmanat cosaque s’était placé en 1654 sous l’autorité du tsar tout en gardant ses lois, et Mazepa jugeait que Pierre les lui retirait. En 1708, des troupes russes avaient brûlé sa capitale, Batouryn, tuant des milliers d’habitants. La Russie remplaçait désormais la Suède comme première puissance du Nord.",
    whyHere: "Charles avait obliqué vers l’Ukraine pour trouver des vivres et des alliés, les villages de la route de Moscou ayant été brûlés. Poltava gardait un passage de la Vorskla, sur le chemin des terres cosaques et criméennes d’où il espérait du secours.",
  },
  "russia-pugachev": {
    title: "Pougatchev assiège Orenbourg",
    place: "Orenbourg, sud de l’Oural",
    summary: "En octobre 1773, le Cosaque Emelian Pougatchev, qui se disait le tsar assassiné Pierre III, mit le siège devant Orenbourg. Cosaques, Bachkirs, Tatars, serfs des usines et paysans le rejoignirent\u00a0; en juillet 1774, il brûla Kazan et promit la liberté à tous les serfs.",
    context: "Catherine II écrivait à Voltaire sur la justice pendant que les nobles pouvaient vendre leurs serfs sans la terre. Les insurgés tuèrent quelque 3\u00a0000 nobles, fonctionnaires et prêtres\u00a0; l’armée répondit par des gibets flottant sur la Volga. Pougatchev fut exécuté à Moscou en janvier 1775, et le poète bachkir Salavat Ioulaïev condamné au bagne à vie.",
    whyHere: "Orenbourg commandait une ligne de forts bâtis le long du fleuve Oural sur les pâturages des Bachkirs. Autour d’elle vivaient tous les mécontents\u00a0: des Cosaques privés de leurs droits, des Bachkirs privés de leurs terres et des serfs enchaînés aux forges de la montagne.",
    schematic: { steps: ["Droits des Cosaques rognés", "Un faux tsar paraît", "Bachkirs et serfs des usines se soulèvent", "Kazan brûle", "L’emprise des nobles se resserre"] },
  },
  "russia-crimea": {
    title: "Catherine annexe le khanat de Crimée",
    place: "Bakhtchissaraï, Crimée",
    summary: "En avril 1783, Catherine II déclara le khanat de Crimée partie de son empire, et son dernier khan, Şahin Giray, quitta le palais de Bakhtchissaraï. Son ministre Potemkine créa la même année la base navale de Sébastopol.",
    context: "Pendant trois siècles, le khanat, allié des Ottomans, avait razzié les pays du nord et vendu des captifs par Caffa. Après l’annexion, des dizaines de milliers de Tatars de Crimée partirent vers les terres ottomanes, et d’autres après chaque guerre. Entre 1772 et 1795, Catherine prit aussi la plus grosse part de la Pologne partagée.",
    whyHere: "La presqu’île s’avance au milieu de la mer Noire, avec des ports profonds et libres de glace. Bakhtchissaraï se cache derrière eux, dans une vallée des collines, près de l’eau et des pâturages.",
  },
  "russia-moscow1812": {
    title: "Moscou brûle autour de Napoléon",
    place: "Moscou",
    summary: "Napoléon entra dans Moscou le 14 septembre 1812 et la trouva presque vide. Des incendies éclatèrent la nuit même, sans doute allumés sur ordre du gouverneur, et détruisirent environ les deux tiers de la ville. Après cinq semaines sans réponse du tsar, il fit demi-tour.",
    context: "Plus de 400\u00a0000 hommes avaient franchi le Niémen en juin, venus de France, de Pologne, d’Italie et des États allemands. Quelques dizaines de milliers seulement le repassèrent en décembre. Les morts du côté russe, soldats et villageois, furent sans doute aussi nombreux.",
    whyHere: "Moscou est à 900 kilomètres du Niémen, au bout d’une seule route déjà mise à nu par les deux armées. La ville était en grande partie de bois, sèche au sortir de l’été, et le vent fit le reste.",
  },
  "russia-bezdna": {
    title: "La liberté lue à voix haute à Bezdna",
    place: "Bezdna, province de Kazan",
    summary: "En mars 1861, Alexandre II mit fin au servage de quelque 23 millions de personnes. À Bezdna, Anton Petrov, un paysan qui savait lire, expliqua à des milliers d’auditeurs que la loi devait signifier la liberté entière et la terre gratuite. En avril, la troupe tira sur la foule, tuant au moins cinquante personnes, et Petrov fut fusillé.",
    context: "La défaite de Crimée avait convaincu le tsar qu’une armée de serfs ne pouvait égaler ses rivales. Les familles libérées durent payer leurs parcelles pendant 49 ans, souvent pour moins de terre qu’elles n’en cultivaient avant. Les derniers versements ne furent annulés qu’après la révolution de 1905.",
    whyHere: "Bezdna se trouvait dans un riche pays de terres noires, près de la Volga, où les seigneurs gardaient les meilleurs champs. Les statuts couvraient des centaines de pages, et les nouvelles passaient de village en village par les rares paysans capables de les lire.",
    schematic: { steps: ["Défaite de Crimée", "Servage aboli en 1861", "Parcelles payées en 49 ans", "Faim de terre dans les villages", "Départs vers les usines"] },
  },
  "russia-railway": {
    title: "Un chemin de fer commencé au Pacifique",
    place: "Vladivostok",
    summary: "En mai 1891, l’héritier du trône, le futur Nicolas II, renversa une brouette de terre à Vladivostok pour lancer un chemin de fer vers Moscou. En 1904, les trains circulaient de bout en bout, en partie par la Mandchourie\u00a0; la ligne entièrement russe fut achevée en 1916.",
    context: "Forçats, soldats, paysans et ouvriers chinois posèrent les rails. Plusieurs millions de colons l’empruntèrent vers l’est, en quête de terres que Bouriates, Kazakhs et d’autres utilisaient comme pâturages. L’avancée en Mandchourie mena à la guerre contre le Japon en 1904, et à une défaite qui ébranla le trône.",
    whyHere: "La baie abritée de Vladivostok n’était russe que depuis 1860, prise à la Chine par traité. Par mer, elle était à une quarantaine de jours de Saint-Pétersbourg\u00a0; le train ramena le voyage à environ deux semaines.",
  },
  "russia-sunday": {
    title: "Le Dimanche rouge du palais d’Hiver",
    place: "Place du Palais, Saint-Pétersbourg",
    summary: "Le dimanche 22 janvier 1905, des dizaines de milliers d’ouvriers marchèrent vers le palais d’Hiver derrière le pope Gueorgui Gapone, portant des icônes et une pétition au tsar. La troupe ouvrit le feu. Les autorités comptèrent 130 morts\u00a0; d’autres estimations vont jusqu’à 1\u00a0000 tués et blessés.",
    context: "Ils demandaient la journée de huit heures, un salaire juste et une assemblée élue. Grèves, mutineries et révoltes paysannes gagnèrent l’empire, de la Pologne à la Géorgie. En octobre, Nicolas II promit un parlement, la Douma, puis passa des années à reprendre une bonne part de ce qu’il avait accordé.",
    whyHere: "Les usines de la capitale occupaient les faubourgs autour du fleuve, le palais le centre. Les cortèges devaient passer par quelques ponts et portes, et des soldats attendaient à chacun d’eux.",
  },
  "russia-revolution": {
    title: "Octobre à Petrograd",
    place: "Institut Smolny, Petrograd",
    summary: "En mars 1917, des ouvrières du textile en grève pour du pain déclenchèrent une révolution qui força Nicolas II à abdiquer. Le 7 novembre, les bolcheviks prirent les ponts, le télégraphe et le palais d’Hiver, et Lénine annonça la paix et la terre au congrès des soviets, à Smolny.",
    context: "Quelque deux millions de soldats russes étaient morts dans la Première Guerre mondiale, et le gouvernement qui avait remplacé le tsar la poursuivait. En janvier 1918, les bolcheviks fermèrent l’Assemblée constituante élue, où ils avaient obtenu environ un quart des voix.",
    whyHere: "Petrograd réunissait le gouvernement, la garnison et les plus grandes usines de l’empire à distance de marche. Qui tenait quelques ponts, gares et lignes de téléphone tenait la capitale.",
  },
  "russia-ussr": {
    title: "Quatre républiques fondent l’URSS",
    place: "Théâtre Bolchoï, Moscou",
    summary: "Le 30 décembre 1922, des délégués réunis au théâtre Bolchoï de Moscou unirent la Russie, l’Ukraine, la Biélorussie et la Transcaucasie dans l’Union des républiques socialistes soviétiques. Lénine, paralysé par des attaques, était absent.",
    context: "La guerre civile, les épidémies et la famine de 1921 et 1922 avaient tué entre sept et douze millions de personnes. La Finlande, la Pologne et les pays baltes avaient quitté l’empire\u00a0; les gouvernements indépendants d’Ukraine et de Géorgie avaient été vaincus par l’Armée rouge. Dans des notes dictées cette semaine-là, Lénine accusait son propre camp de chauvinisme grand-russe.",
    whyHere: "La capitale était revenue à Moscou en 1918, quand les troupes allemandes s’approchèrent de Petrograd. Au croisement des chemins de fer, loin de toutes les frontières, la ville avait été le centre d’où l’Armée rouge se battait sur tous les fronts.",
  },
};
