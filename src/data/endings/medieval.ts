import { type Ending, ending } from "@/data/endings/types";

export const medievalEndings: Readonly<Record<string, Ending>> = {
  "journey-xuanzang": ending(
    [
      ["Chinese Buddhist texts disagreed, and Xuanzang wanted the originals.", "Les textes bouddhiques chinois se contredisaient, et Xuanzang voulait les originaux."],
      ["Kings, monks and merchants passed him from oasis to oasis.", "Rois, moines et marchands l’ont conduit d’oasis en oasis."],
      ["He spent the rest of his life translating what he had carried home.", "Il a passé le reste de sa vie à traduire ce qu’il avait rapporté."],
    ],
    [["Quarrels between Chinese Buddhist schools", "Des querelles entre écoles bouddhistes chinoises"], ["Oasis towns that lived from travellers", "Des villes d’oasis qui vivaient des voyageurs"]],
    [["His account guides archaeologists to lost sites", "Son récit guide les archéologues vers des sites perdus"], ["The novel Journey to the West", "Le roman La Pérégrination vers l’Ouest"]],
  ),
  "bantu-expansion": ending(
    [
      ["Small groups of farmers moved a few kilometres each generation.", "De petits groupes d’agriculteurs avançaient de quelques kilomètres à chaque génération."],
      ["They met, married and learned from the peoples already living there.", "Ils ont rencontré les peuples déjà présents, se sont mariés avec eux et ont appris d’eux."],
      ["New crops, cattle and iron opened new lands, down to the south of the continent.", "De nouvelles plantes, le bétail et le fer ont ouvert de nouvelles terres, jusqu’au sud du continent."],
    ],
    [["Yam and oil palm farming in the Grassfields", "La culture de l’igname et du palmier à huile dans les Grassfields"], ["A drier climate that opened paths in the forest", "Un climat plus sec qui ouvre des passages dans la forêt"]],
    [["Some 500 related languages across Africa", "Quelque 500 langues apparentées à travers l’Afrique"], ["Kingdoms such as Kongo and Great Zimbabwe", "Des royaumes comme le Kongo et le Grand Zimbabwe"]],
  ),
  "polynesian-voyaging": ending(
    [
      ["Navigators read stars, swells, clouds and birds, and remembered it all in chants.", "Les navigateurs lisaient les étoiles, la houle, les nuages et les oiseaux, et gardaient tout en mémoire."],
      ["Double canoes carried families, plants and animals, ready to settle.", "Les pirogues doubles portaient des familles, des plantes et des animaux, prêts à s’installer."],
      ["They sailed against the prevailing wind, so that they could always turn back.", "Ils partaient contre le vent dominant, pour pouvoir toujours revenir."],
    ],
    [["Outrigger canoes from Island Southeast Asia", "Les pirogues à balancier d’Asie du Sud-Est"], ["Younger sons in search of an island of their own", "Des cadets en quête d’une île à eux"]],
    [["One family of languages from Madagascar to Rapa Nui", "Une même famille de langues, de Madagascar à Rapa Nui"], ["Hōkūleʻa revives the old navigation in 1976", "Hōkūleʻa fait revivre l’ancienne navigation en 1976"]],
  ),
  "islamic-golden-age": ending(
    [
      ["The caliphs’ capital sat where the roads of Persia, India and the Mediterranean met.", "La capitale des califes était au carrefour des routes de Perse, d’Inde et de Méditerranée."],
      ["Paper made books cheap, and patrons paid Muslims, Christians and Jews to translate.", "Le papier rendait les livres abordables, et des mécènes payaient musulmans, chrétiens et juifs pour traduire."],
      ["Scholars did not only preserve Greek science: they corrected and extended it.", "Les savants n’ont pas seulement conservé la science grecque : ils l’ont corrigée et prolongée."],
    ],
    [["One language of learning from Spain to Central Asia", "Une même langue savante, de l’Espagne à l’Asie centrale"], ["Chinese paper reaches Samarkand and Baghdad", "Le papier chinois atteint Samarcande et Bagdad"]],
    [["Latin translations feed the first universities", "Les traductions latines nourrissent les premières universités"], ["Algebra, algorithm and alcohol enter our languages", "Algèbre, algorithme et alcool entrent dans nos langues"]],
  ),
  vikings: ending(
    [
      ["Little farmland, fast ships and rich, badly defended neighbours pushed them out to sea.", "Peu de terres, des navires rapides et des voisins riches et mal défendus les ont poussés vers la mer."],
      ["Many went to trade or to farm, and the same crew could do all three.", "Beaucoup partaient commercer ou cultiver, et le même équipage pouvait tout faire."],
      ["Where they stayed, they soon became English, Norman, Icelandic or Rus.", "Là où ils sont restés, ils sont vite devenus anglais, normands, islandais ou rus."],
    ],
    [["The keel and the sail reach Scandinavia", "La quille et la voile gagnent la Scandinavie"], ["Rivalries that drove losing chiefs abroad", "Des rivalités qui chassent les chefs vaincus"]],
    [["Normandy, and the conquest of England in 1066", "La Normandie, puis la conquête de l’Angleterre en 1066"], ["The first Europeans to stay in America", "Les premiers Européens à séjourner en Amérique"]],
  ),
  crusades: ending(
    [
      ["Jerusalem was holy to all three faiths, and nobody could hold it alone for long.", "Jérusalem était sainte pour les trois religions, et nul n’a pu la garder seul bien longtemps."],
      ["Between the wars came long years of truce, trade and shared daily life.", "Entre les guerres s’étendaient de longues années de trêve, de commerce et de vie partagée."],
      ["The violence also struck Jews, eastern Christians and people in Europe itself.", "La violence a aussi frappé les Juifs, les chrétiens d’Orient et des populations d’Europe."],
    ],
    [["The pope answers Byzantium’s call for help", "Le pape répond à l’appel à l’aide de Byzance"], ["A Muslim world divided between rival rulers", "Un monde musulman divisé entre souverains rivaux"]],
    [["Egypt and Syria united under the Mamluks", "L’Égypte et la Syrie unies sous les Mamelouks"], ["Byzantium never recovers from 1204", "Byzance ne se remet jamais de 1204"]],
  ),
  "indian-ocean-world": ending(
    [
      ["Sailors went out on one monsoon and came home on the other.", "Les marins partaient avec une mousson et revenaient avec l’autre."],
      ["Waiting for the wind, they lived for months in foreign ports and married there.", "En attendant le vent, ils vivaient des mois dans des ports étrangers et s’y mariaient."],
      ["For centuries no single power ruled this sea.", "Pendant des siècles, aucune puissance n’a dominé seule cette mer."],
    ],
    [["Winds that reverse on a calendar", "Des vents qui s’inversent à date fixe"], ["Goods that each coast lacked: pepper, gold, cloth", "Des biens qui manquaient à chaque rive : poivre, or, étoffes"]],
    [["Islam spreads from port to port", "L’islam se diffuse de port en port"], ["Portuguese cannon try to seize an open trade", "Les canons portugais tentent de confisquer un commerce ouvert"]],
  ),
  "west-african-empires": ending(
    [
      ["Kings taxed the gold on its way north but rarely controlled the mines themselves.", "Les rois taxaient l’or en route vers le nord, mais contrôlaient rarement les mines elles-mêmes."],
      ["Salt, camels and shared faith joined the forest to the Mediterranean.", "Le sel, les chameaux et une foi partagée reliaient la forêt à la Méditerranée."],
      ["Ghana, Mali and Songhai rose in turn where the river meets the desert.", "Le Ghana, le Mali et le Songhaï se sont succédé là où le fleuve touche le désert."],
    ],
    [["The camel makes regular crossings possible", "Le chameau rend possibles des traversées régulières"], ["Mediterranean mints hungry for gold", "Des ateliers monétaires méditerranéens avides d’or"]],
    [["Timbuktu’s manuscripts survive to this day", "Les manuscrits de Tombouctou existent encore"], ["Trade turns towards the Atlantic coast", "Le commerce se tourne vers la côte atlantique"]],
  ),
  "mongol-empire": ending(
    [
      ["Every rider was a soldier, and Genghis promoted loyalty over birth.", "Chaque cavalier était un soldat, et Gengis Khan préférait la fidélité à la naissance."],
      ["They used the skills of the conquered: Chinese engineers, Persian clerks, Uyghur scribes.", "Ils employaient les savoirs des vaincus : ingénieurs chinois, secrétaires persans, scribes ouïghours."],
      ["Terror opened the gates, then one peace covered the roads from China to the Black Sea.", "La terreur ouvrait les portes, puis une même paix a couvert les routes de la Chine à la mer Noire."],
    ],
    [["Steppe clans united in 1206", "Les clans de la steppe réunis en 1206"], ["Rich neighbours divided among themselves", "Des voisins riches et divisés"]],
    [["Travellers cross all of Asia", "Des voyageurs traversent toute l’Asie"], ["The plague follows the same roads", "La peste suit les mêmes routes"]],
  ),
  "thread-numerals": ending(
    [
      ["Indian mathematicians gave zero a sign and rules of its own.", "Des mathématiciens indiens ont donné au zéro un signe et des règles."],
      ["Baghdad’s scholars explained the system in Arabic, and it crossed to Spain and Bugia.", "Les savants de Bagdad ont expliqué le système en arabe, et il a gagné l’Espagne et Bougie."],
      ["European merchants adopted it slowly, because it made sums faster on paper.", "Les marchands d’Europe l’ont adopté lentement, car il accélérait les calculs sur le papier."],
    ],
    [["Astronomers who needed huge numbers", "Des astronomes qui avaient besoin de très grands nombres"], ["Trade that carried methods along with goods", "Un commerce qui portait les méthodes avec les marchandises"]],
    [["Accounting, algebra and modern science", "La comptabilité, l’algèbre et la science moderne"], ["Computers that work with zeros and ones", "Des ordinateurs qui travaillent avec des zéros et des uns"]],
  ),
  "thread-paper": ending(
    [
      ["Paper was cheaper than silk or parchment and lighter than bamboo.", "Le papier coûtait moins que la soie ou le parchemin et pesait moins que le bambou."],
      ["It moved west with Buddhist monks, merchants and Abbasid clerks.", "Il est parti vers l’ouest avec les moines bouddhistes, les marchands et les secrétaires abbassides."],
      ["Each region changed the recipe, until Italian mills made it by the thousand sheets.", "Chaque région a changé la recette, jusqu’aux moulins italiens qui le produisaient par milliers de feuilles."],
    ],
    [["Empires with ever more to write down", "Des empires qui avaient toujours plus à écrire"], ["Raw materials found everywhere: bark, hemp, rags", "Des matières présentes partout : écorces, chanvre, chiffons"]],
    [["The printing press finds a cheap support", "L’imprimerie trouve un support bon marché"], ["Newspapers, money, schoolbooks", "Les journaux, les billets, les livres d’école"]],
  ),
  "thread-plague": ending(
    [
      ["Work became scarce and dear, and many survivors asked for better lives.", "Les bras manquaient et valaient cher, et bien des survivants ont réclamé une vie meilleure."],
      ["Fear looked for culprits, and Jewish communities were massacred.", "La peur a cherché des coupables, et des communautés juives ont été massacrées."],
      ["Cities learned to isolate ships and travellers: the word quarantine remains.", "Les villes ont appris à isoler navires et voyageurs : le mot quarantaine est resté."],
    ],
    [["Trade routes that tied Asia to Europe", "Des routes commerciales qui liaient l’Asie à l’Europe"], ["Rats, fleas and crowded towns", "Les rats, les puces et des villes surpeuplées"]],
    [["Serfdom weakens in western Europe", "Le servage recule en Europe de l’Ouest"], ["The disease returns for more than three centuries", "La maladie revient pendant plus de trois siècles"]],
  ),
  "journey-ibn-battuta": ending(
    [
      ["A judge who knew Arabic and Islamic law could find work from Mali to the Maldives.", "Un juge qui savait l’arabe et le droit musulman trouvait du travail du Mali aux Maldives."],
      ["Caravans, dhows and hospices made such a journey possible.", "Les caravanes, les boutres et les hospices rendaient un tel voyage possible."],
      ["His book mixes what he saw with what he had read, and historians sort the two.", "Son livre mêle ce qu’il a vu et ce qu’il a lu, et les historiens font le tri."],
    ],
    [["A pilgrimage to Mecca at twenty-one", "Un pèlerinage à La Mecque à vingt et un ans"], ["Rulers eager for learned men", "Des souverains avides d’hommes instruits"]],
    [["One of the richest pictures of the fourteenth century", "L’un des plus riches tableaux du XIVe siècle"], ["A rare written witness of Mali and the Swahili coast", "Un rare témoin écrit du Mali et de la côte swahilie"]],
  ),
  "journey-zheng-he": ending(
    [
      ["The voyages served one emperor’s prestige, and they were very expensive.", "Les expéditions servaient le prestige d’un empereur, et elles coûtaient très cher."],
      ["His successors faced Mongols in the north and floods and debts at home.", "Ses successeurs affrontaient les Mongols au nord, les crues et les dettes chez eux."],
      ["Private Chinese traders kept sailing the same seas without the great fleet.", "Les marchands chinois ont continué à naviguer sur les mêmes mers, sans la grande flotte."],
    ],
    [["Yongle wants the world to recognise his throne", "Yongle veut que le monde reconnaisse son trône"], ["Centuries of Chinese skill at sea", "Des siècles de savoir-faire maritime chinois"]],
    [["Malacca grows under Chinese protection", "Malacca grandit sous la protection chinoise"], ["No Chinese war fleet meets the Portuguese in 1498", "Aucune flotte de guerre chinoise face aux Portugais en 1498"]],
  ),
  "india-empires": ending(
    [
      ["Mountains, forests and rich coasts let regions resist any centre.", "Montagnes, forêts et côtes prospères permettaient aux régions de résister à tout centre."],
      ["The plains of the Ganges offered so much wealth that conquerors kept trying.", "Les plaines du Gange étaient si riches que les conquérants recommençaient toujours."],
      ["Those who lasted longest shared power with local rulers and other faiths.", "Ceux qui ont duré partageaient le pouvoir avec les princes locaux et les autres religions."],
    ],
    [["Passes in the north-west, open to armies", "Des passes au nord-ouest, ouvertes aux armées"], ["Cotton, pepper and rice that everyone wanted", "Le coton, le poivre et le riz que tous voulaient"]],
    [["A shared culture larger than any empire", "Une culture commune plus vaste que tout empire"], ["A weakened Mughal court faces trading companies", "Une cour moghole affaiblie face aux compagnies de commerce"]],
  ),
  "southeast-asia": ending(
    [
      ["Ships had to wait here for the winds to change, and ports grew rich.", "Les navires devaient attendre ici que le vent tourne, et les ports se sont enrichis."],
      ["Rice, water works and temples held large kingdoms together inland.", "Le riz, les ouvrages d’eau et les temples soudaient de grands royaumes à l’intérieur."],
      ["Local rulers chose from India, China and Islam what suited them.", "Les souverains locaux ont pris à l’Inde, à la Chine et à l’islam ce qui leur convenait."],
    ],
    [["Narrow straits on the road between two oceans", "Des détroits étroits entre deux océans"], ["River plains fit for rice", "Des plaines fluviales propices au riz"]],
    [["Borobudur, Angkor and Pagan", "Borobudur, Angkor et Pagan"], ["Europeans fight for the spice ports", "Les Européens se disputent les ports des épices"]],
  ),
  byzantium: ending(
    [
      ["Triple walls and the sea stopped almost every army for a thousand years.", "De triples murailles et la mer ont arrêté presque toutes les armées pendant mille ans."],
      ["Taxes, diplomacy and Greek fire replaced the legions the empire no longer had.", "Les impôts, la diplomatie et le feu grégeois ont remplacé les légions disparues."],
      ["The blow of 1204 came from fellow Christians, and the cannon of 1453 finished the work.", "Le coup de 1204 est venu d’autres chrétiens, et les canons de 1453 ont achevé l’œuvre."],
    ],
    [["Constantine chooses a peninsula between two seas", "Constantin choisit une presqu’île entre deux mers"], ["Rich eastern provinces that paid their taxes", "De riches provinces d’Orient qui payaient l’impôt"]],
    [["The Slavs receive an alphabet and a faith", "Les Slaves reçoivent un alphabet et une foi"], ["Greek scholars and books reach Italy", "Des savants et des livres grecs gagnent l’Italie"]],
  ),
};
