import type { EventTranslation } from "@/i18n/contentTypes";

export const events2: Readonly<Record<string, EventTranslation>> = {
  "west-homestead": {
    title: "La première concession de colon",
    place: "Près de Beatrice, Nebraska",
    summary: "Le 1er janvier 1863, le jour où Lincoln proclama la liberté des esclaves des États rebelles, la loi sur les concessions entra en vigueur. Quiconque cultivait pendant cinq ans 65 hectares de terre publique pouvait en devenir propriétaire. Daniel Freeman déposa l’une des premières demandes, dans le Nebraska.",
    context: "La guerre de Sécession opposait États libres et États esclavagistes, en partie pour savoir de quel côté irait l’Ouest. Environ 1,6 million de concessions furent finalement accordées, certaines à des immigrants, à des femmes seules et à d’anciens esclaves. La terre venait de nations comme les Otoe-Missourias\u00a0; en décembre 1862, l’armée pendit 38 Dakotas dans le Minnesota, après une guerre née d’indemnités de traité impayées.",
    whyHere: "Freeman choisit un méandre de Cub Creek, avec de l’eau et quelques arbres, rares dans la prairie. Plus à l’ouest, la pluie manque bien des années, et plus de la moitié des demandeurs abandonnèrent avant la fin.",
  },
  "west-sandcreek": {
    title: "Attaque à l’aube à Sand Creek",
    place: "Sand Creek, Colorado",
    summary: "Le 29 novembre 1864, quelque 675 soldats volontaires du colonel Chivington attaquèrent un camp de Cheyennes et d’Arapahos venus faire la paix, où flottait un drapeau américain. Ils tuèrent de 150 à 230 personnes, des femmes, des enfants et des vieillards pour la plupart, et mutilèrent les morts.",
    context: "Une ruée vers l’or avait rempli de colons, à partir de 1858, le pays des Cheyennes et des Arapahos, et l’armée était occupée par la guerre de Sécession. Le capitaine Silas Soule interdit à ses hommes de tirer et témoigna contre son colonel\u00a0; il fut assassiné quelques mois plus tard. Trois enquêtes condamnèrent le massacre, et personne ne fut jugé.",
    whyHere: "Le camp se trouvait dans le lit presque sec d’un ruisseau, en pleine prairie, à 60 kilomètres de Fort Lyon, où des officiers avaient assuré Black Kettle de sa sécurité. Il n’y avait d’autre abri que les berges de sable, où les gens creusèrent des trous à mains nues.",
  },
  "west-longwalk": {
    title: "Les Diné obtiennent de rentrer chez eux",
    place: "Hwéeldi, ou Bosque Redondo, Nouveau-Mexique",
    summary: "En 1864, l’armée brûla les champs et les vergers des Diné, que les autres appellent Navajos, et en fit marcher plus de 8\u00a0000 sur quelque 500 kilomètres jusqu’à un camp du Pecos. Le 1er juin 1868, leurs chefs signèrent un traité qui les laissait revenir.",
    context: "Plus de 2\u00a0000 personnes moururent à Hwéeldi, le lieu de souffrance, de faim, de froid et de maladie. Le général Sherman proposa des terres en Oklahoma, et Barboncito refusa. Les Diné sont parmi les rares nations à avoir récupéré par la négociation une partie de leur pays\u00a0; leur nation est aujourd’hui la plus étendue des États-Unis.",
    whyHere: "Le camp occupait une plaine sans arbres, où l’eau du Pecos était salée et où les chenilles mangeaient le maïs année après année. Dinétah, entre quatre montagnes sacrées, avait des sources, des pêchers, des pâturages et des prières qui ne se disent que là.",
  },
  "west-railway": {
    title: "Un clou d’or à Promontory",
    place: "Promontory Summit, Utah",
    summary: "Le 10 mai 1869, les rails venus de Sacramento rejoignirent à Promontory Summit ceux d’Omaha. La traversée du continent, qui prenait des mois en chariot, dura désormais une semaine environ.",
    context: "De 12\u00a0000 à 20\u00a0000 ouvriers chinois avaient ouvert la voie à la poudre dans le granite de la Sierra Nevada, moins payés que les Blancs\u00a0; des centaines au moins moururent, et peu figurent sur les photographies du jour. De l’est venaient des immigrants irlandais et des vétérans de la guerre de Sécession. En 1882, le Congrès ferma la porte aux travailleurs chinois.",
    whyHere: "Les deux compagnies, payées au mille, avaient préparé leurs voies côte à côte sur quelque 300 kilomètres avant que le Congrès ne fixe un point de rencontre. Promontory se trouve sur un col aride au nord du Grand Lac Salé, en pays shoshone.",
    schematic: {
      westLabel: "L’Ouest",
      eastLabel: "L’Est",
      eastbound: ["argent et or", "bétail", "peaux de bison", "blé"],
      westbound: ["colons", "soldats", "fusils", "machines"],
    },
  },
  "west-bison": {
    title: "Les peaux s’entassent à Dodge City",
    place: "Dodge City, Kansas",
    summary: "Entre 1872 et 1874, les chasseurs de peaux tuèrent plusieurs millions de bisons dans les plaines du Sud et expédièrent les cuirs vers l’est par le rail, depuis des villes comme Dodge City. La viande fut presque toute abandonnée. En 1889, on compta moins de 1\u00a0100 bêtes en Amérique du Nord.",
    context: "Peut-être 30 millions de bêtes ou davantage vivaient dans les plaines vers 1800. Les tanneries faisaient maintenant de leur cuir des courroies pour les machines des usines, et des généraux se réjouissaient de voir disparaître la nourriture des nations des Plaines. En juin 1874, des combattants nʉmʉnʉʉ (comanches), kiowas et cheyennes attaquèrent les chasseurs à Adobe Walls\u00a0; moins d’un an plus tard, la faim mena les derniers Comanches libres dans une réserve.",
    whyHere: "Le chemin de fer atteignit Dodge City en 1872, au cœur des plaines d’herbe rase où paissait le troupeau du Sud. Une lourde peau ne valait rien loin d’une voie ferrée\u00a0; à côté, elle valait environ trois dollars.",
    schematic: { steps: ["Le rail atteint les plaines", "Les usines achètent du cuir", "Des millions de bisons abattus", "La faim dans les camps", "Des nations forcées d’entrer en réserve"] },
  },
  "west-bighorn": {
    title: "Victoire sur la Greasy Grass",
    place: "Rivière Little Bighorn, Montana",
    summary: "Le 25 juin 1876, le lieutenant-colonel Custer attaqua un grand camp de Lakotas, de Cheyennes et d’Arapahos au bord de la rivière que les Lakotas appellent Greasy Grass, l’herbe grasse. Les hommes du camp l’encerclèrent et le tuèrent, avec plus de 200 soldats.",
    context: "Un traité de 1868 laissait pour toujours aux Lakotas les Black Hills, Pahá Sápa. En 1874, Custer lui-même y signala de l’or, les mineurs affluèrent et Washington ordonna à tous de rejoindre la réserve. Après la bataille, l’armée revint en force, et le Congrès s’empara des collines en 1877.",
    whyHere: "La vallée offrait de l’eau, des peupliers et de l’herbe pour des milliers de chevaux, près des derniers grands troupeaux de bisons. Sur la rive est, des crêtes et des ravins cachèrent à Custer la taille du camp, puis isolèrent ses compagnies les unes des autres.",
  },
  "west-nimiipuu": {
    title: "Les Nimíipuu arrêtés près de la frontière",
    place: "Bear Paw, Montana",
    summary: "Le 5 octobre 1877, après une fuite de quelque 1\u00a0900 kilomètres et cinq jours de siège dans la neige, environ 400 Nimíipuu, que les Français avaient nommés Nez-Percés, se rendirent à 65 kilomètres du Canada. D’autres passèrent la frontière avec White Bird.",
    context: "Ils avaient nourri Lewis et Clark et n’avaient jamais combattu les Américains. En 1877, on leur donna trente jours pour quitter la vallée de la Wallowa, que ses habitants n’avaient jamais vendue. Quelque 750 personnes, surtout des familles, tinrent tête à quatre colonnes de l’armée. On leur promit de rentrer chez eux, puis on les envoya au Kansas et en Oklahoma, où beaucoup moururent\u00a0; une partie revint dans le Nord en 1885.",
    whyHere: "Snake Creek coule dans un creux au pied des monts Bear Paw, à l’abri du vent et près des bisons. Les familles s’y arrêtèrent pour souffler, croyant l’armée loin derrière\u00a0; des soldats arrivaient du sud-est, aidés par les bateaux à vapeur et le télégraphe.",
  },
  "west-landrush": {
    title: "Midi à Guthrie",
    place: "Guthrie, Oklahoma",
    summary: "Le 22 avril 1889 à midi, des clairons sonnèrent, et quelque 50\u00a0000 personnes se ruèrent à cheval, en chariot et en train pour réclamer des parcelles sur des terres qui avaient appartenu aux Muscogees et aux Séminoles. Le soir, Guthrie était une ville de tentes d’environ 10\u00a0000 habitants.",
    context: "On avait promis ce pays aux nations expulsées de l’Est, tant que l’herbe pousserait. La loi Dawes de 1887 découpa les réserves en lots familiaux et ouvrit le reste aux acheteurs\u00a0: en 1934, les nations autochtones avaient perdu environ les deux tiers des terres qui leur restaient. Des pensionnats prenaient leurs enfants et les punissaient quand ils parlaient leur langue.",
    whyHere: "Les terres dites non attribuées se trouvaient au milieu du Territoire indien, avec de bons pâturages et un chemin de fer tout neuf. Comme il n’y avait à Guthrie qu’une seule gare, qui sautait du premier train pouvait prendre le meilleur emplacement.",
  },
  "west-woundedknee": {
    title: "Le massacre de Wounded Knee",
    place: "Wounded Knee Creek, Dakota du Sud",
    summary: "Le 29 décembre 1890, quelque 500 soldats désarmaient les familles lakotas de Spotted Elk quand un coup de feu partit. La troupe tira au fusil et avec quatre canons à tir rapide. Elle tua de 250 à 300 personnes, poursuivant des femmes et des enfants sur des kilomètres.",
    context: "Les rations avaient été réduites, et beaucoup de Lakotas avaient rejoint la danse des Esprits, enseignée par le prophète paiute Wovoka, qui promettait le retour des morts et des bisons. Des fonctionnaires effrayés appelèrent l’armée. Sitting Bull fut abattu par des policiers le 15 décembre. Une vingtaine de soldats reçurent la médaille d’honneur pour Wounded Knee\u00a0; les Lakotas en demandent toujours le retrait.",
    whyHere: "Spotted Elk, atteint d’une pneumonie, conduisait les siens à Pine Ridge pour se mettre à l’abri auprès de Red Cloud. L’armée les arrêta au bord du ruisseau, à une journée de marche du but, et plaça ses canons sur la colline qui domine les tentes.",
  },
};
