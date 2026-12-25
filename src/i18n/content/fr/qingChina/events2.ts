import type { EventTranslation } from "@/i18n/contentTypes";

export const events2: Readonly<Record<string, EventTranslation>> = {
  "qing-macartney": {
    title: "Macartney devant l’empereur",
    place: "Chengde, au nord de la Grande Muraille",
    summary: "Le 14 septembre 1793, l’envoyé britannique George Macartney fut reçu par l’empereur Qianlong sous une grande tente, à Chengde. Il demandait de nouveaux ports, des droits plus faibles et un ambassadeur permanent. Tout lui fut refusé.",
    context: "La querelle sur son refus de se prosterner front contre terre a fait oublier le reste\u00a0: les Britanniques demandaient aussi une île à eux. Depuis 1757, les navires occidentaux étaient confinés à Canton. La Grande-Bretagne y achetait toujours plus de thé et payait surtout en argent, jusqu’à ce que ses marchands découvrent que l’opium du Bengale se vendait aussi bien.",
    whyHere: "Chengde était la capitale d’été, au-delà de la Muraille, près des terrains de chasse mandchous. Les empereurs y recevaient princes mongols et lamas tibétains, parmi des copies de leurs temples. La Grande-Bretagne y fut accueillie comme un hôte lointain de plus, porteur de cadeaux.",
    schematic: {
      westLabel: "Grande-Bretagne et Bengale",
      eastLabel: "Canton",
      eastbound: ["argent", "lainages", "opium"],
      westbound: ["thé", "porcelaine", "soie"],
    },
  },
  "qing-humen": {
    title: "Lin Zexu détruit l’opium",
    place: "Humen, rivière des Perles",
    summary: "En juin 1839, le commissaire Lin Zexu fit dissoudre dans des fosses, avec de l’eau, du sel et de la chaux, plus de 20\u00a0000 caisses d’opium confisqué, plus d’un millier de tonnes. L’opération dura environ trois semaines.",
    context: "La drogue était interdite en Chine. Cultivée sous monopole britannique au Bengale, vendue aux enchères à Calcutta, elle était introduite en contrebande par des marchands privés. La dépendance gagnait soldats et fonctionnaires, et l’argent sortait du pays pour la payer. Londres envoya des navires de guerre exiger réparation\u00a0; Lin fut destitué et exilé dans l’Ili.",
    whyHere: "Humen, que les Européens appelaient le Bogue, est l’embouchure étroite de la rivière des Perles, en aval de Canton, seul port ouvert au commerce occidental. La marée vidait les fosses droit dans la mer\u00a0; Lin composa une prière d’excuse à ses esprits.",
  },
  "qing-nanjing": {
    title: "Un traité signé sous les canons",
    place: "À bord du HMS Cornwallis, Nankin",
    summary: "Le 29 août 1842, sur un navire de guerre britannique mouillé devant les murs de Nankin, des envoyés Qing cédèrent l’île de Hong Kong, ouvrirent cinq ports au commerce britannique et acceptèrent de payer 21 millions de dollars d’argent. L’opium n’était pas mentionné.",
    context: "Les vapeurs et l’artillerie navale avaient eu raison des forts côtiers l’un après l’autre. En juillet, à Zhenjiang, la garnison mandchoue se battit jusqu’au bout et de nombreuses familles se donnèrent la mort plutôt que d’être prises. Les États-Unis et la France obtinrent bientôt leurs propres traités. La Chine y voit les premiers des traités inégaux.",
    whyHere: "En remontant le Yangzi jusqu’à Zhenjiang, la flotte britannique atteignit le croisement du fleuve et du Grand Canal. Elle coupait la route des bateaux qui nourrissaient Pékin avec le riz du Sud, et Nankin, l’ancienne capitale, était à portée de canon.",
    schematic: {
      steps: ["L’opium est détruit à Humen", "Londres envoie une flotte", "Le Grand Canal est coupé", "Cinq ports ouverts, Hong Kong cédée", "D’autres puissances exigent autant"],
    },
  },
  "qing-taiping": {
    title: "Les Taiping prennent Nankin",
    place: "Nankin, rebaptisée Capitale céleste",
    summary: "En mars 1853, les armées du Royaume céleste de la Grande Paix prirent Nankin et tuèrent ses habitants mandchous. Pendant onze ans, un État rival gouverna une partie du bas Yangzi. La guerre, close par la chute de la ville en juillet 1864, coûta au moins 20 millions de vies.",
    context: "Son chef Hong Xiuquan, un maître d’école qui avait échoué aux examens impériaux, se croyait le frère cadet de Jésus. Il promettait le partage des terres et interdisait l’opium et les pieds bandés. La plupart des morts furent des villageois, emportés par la faim et la maladie. La dynastie fut sauvée par des armées provinciales, comme celle de Zeng Guofan, et le pouvoir glissa de Pékin vers les provinces.",
    whyHere: "Nankin commande le bas Yangzi et le plus riche pays de riz et de soie de Chine. Les rebelles descendirent le fleuve depuis Wuchang sur des milliers de bateaux\u00a0; qui tenait la ville tenait le grain et les impôts du Sud.",
  },
  "qing-summer-palace": {
    title: "L’incendie du palais d’Été",
    place: "Yuanmingyuan, près de Pékin",
    summary: "En octobre 1860, des troupes françaises et britanniques pillèrent le Yuanmingyuan, le palais-jardin des empereurs. Le 18 octobre, lord Elgin le fit incendier en représailles de la torture et de la mort d’envoyés et de soldats capturés. Quelque 300 serviteurs cachés à l’intérieur y auraient péri.",
    context: "Les alliés voulaient davantage de ports, des ambassades à Pékin et un opium légal. L’empereur Xianfeng s’enfuit à Chengde et y mourut en 1861\u00a0; Cixi, la mère de son fils, prit le pouvoir par un coup de palais. La Russie profita de la crise pour obtenir les terres au nord de l’Amour et à l’est de l’Oussouri, où elle fonda Vladivostok.",
    whyHere: "Les jardins s’étendaient sur 3,5 kilomètres carrés de sources et de lacs au nord-ouest de la capitale, et les empereurs y passaient la plus grande partie de l’année. Les brûler, c’était frapper la maison du souverain sans détruire la ville qu’il avait quittée.",
  },
  "qing-shimonoseki": {
    title: "Taïwan cédée à Shimonoseki",
    place: "Shimonoseki, Japon",
    summary: "Le 17 avril 1895, après huit mois de défaites sur terre et sur mer, Li Hongzhang signa la paix avec le Japon. La Chine renonçait à sa suzeraineté sur la Corée, cédait Taïwan et les îles Penghu et promettait 200 millions de taels d’argent.",
    context: "Depuis trente ans, la cour achetait des navires et bâtissait des arsenaux sans changer l’État qui les dirigeait. La défaite face à un voisin bouleversa les lettrés. À Taïwan, la population combattit pendant des mois le débarquement japonais. En 1898, le jeune empereur Guangxu tenta de vastes réformes\u00a0; après une centaine de jours, Cixi le fit garder prisonnier et décapiter six réformateurs.",
    whyHere: "Shimonoseki surveille le détroit entre Honshu et Kyushu, par où les transports de troupes japonais partaient pour le front. Li Hongzhang pouvait les voir passer pendant qu’il négociait.",
  },
  "qing-boxers": {
    title: "Les Boxers assiègent les légations",
    place: "Quartier des légations, Pékin",
    summary: "En juin 1900, les combattants du Yihetuan, les Boxers, et des troupes impériales assiégèrent pendant 55 jours les étrangers et les chrétiens chinois de Pékin. Une armée de huit nations força le passage le 14 août, pilla la ville et mena des raids dans les villages pendant des mois.",
    context: "Le mouvement était né au Shandong de la sécheresse, des inondations et de la colère contre les missionnaires et les concessions étrangères. Il tua environ 200 missionnaires et, selon une estimation courante, quelque 32\u00a0000 chrétiens chinois. La paix de 1901 imposa une amende de 450 millions de taels, plus d’une année de revenus de l’État.",
    whyHere: "Les légations se serraient au sud-est de la Cité interdite, contre la grande muraille de la ville. Depuis la côte, à Dagu, une voie ferrée menait à Tianjin et à Pékin\u00a0; les Boxers l’arrachèrent, et l’armée de secours dut marcher le long du fleuve dans la chaleur de l’été.",
    schematic: {
      steps: ["Les puissances se taillent des concessions", "Sécheresse et inondations dans le nord", "Les Boxers marchent sur Pékin", "Huit armées interviennent", "Une indemnité écrasante"],
    },
  },
  "qing-wuchang": {
    title: "Le soulèvement de Wuchang",
    place: "Wuchang, aujourd’hui à Wuhan",
    summary: "Le 10 octobre 1911, des soldats de l’armée moderne se mutinèrent à Wuchang et chassèrent le gouverneur général. À la fin de l’année, la plupart des provinces du Sud et du Centre s’étaient déclarées indépendantes des Qing.",
    context: "La veille, une bombe avait explosé par accident dans une cache de conjurés, et la police avait saisi des listes de noms. La nationalisation des chemins de fer locaux avait déjà soulevé la colère. Dans plusieurs villes de garnison, surtout à Xi’an, des familles mandchoues furent massacrées. Sun Yat-sen, qui avait organisé des révoltes depuis l’exil, apprit la nouvelle aux États-Unis.",
    whyHere: "Wuchang fait face à Hankou et à Hanyang, là où la Han rejoint le Yangzi, au centre du trafic fluvial chinois et sur la nouvelle voie ferrée de Pékin. Elle possédait un arsenal, des écoles nouvelles et une garnison pleine de jeunes lecteurs.",
  },
  "qing-abdication": {
    title: "Le dernier empereur abdique",
    place: "Cité interdite, Pékin",
    summary: "Le 12 février 1912, l’impératrice douairière Longyu publia un édit d’abdication au nom de Puyi, âgé de six ans. Il remettait la souveraineté à une république. L’enfant gardait son titre, une pension et une partie du palais.",
    context: "Le général Yuan Shikai avait négocié avec les deux camps\u00a0; il devint président. L’édit parlait d’une république de cinq peuples, mandchou, han, mongol, musulman et tibétain. La Mongolie avait déjà proclamé son indépendance, et le Tibet expulsa cette année-là sa garnison Qing. Deux mille ans de régime impérial prenaient fin\u00a0; Puyi fut chassé du palais en 1924.",
    whyHere: "La Cité interdite était le siège du pouvoir depuis 1420. En 1912, la cour ne tenait plus guère que le Nord, et l’armée de Yuan se dressait entre le palais et les républicains de Nankin.",
  },
};
