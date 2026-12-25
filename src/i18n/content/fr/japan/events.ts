import type { EventTranslation } from "@/i18n/contentTypes";

export const events: Readonly<Record<string, EventTranslation>> = {
  "japan-buddhism": {
    title: "Un bouddha traverse le détroit",
    place: "Asuka, Yamato",
    summary: "Le roi Seong de Baekje, au sud-ouest de la Corée, envoya à la cour du Yamato une statue dorée du Bouddha et des textes sacrés. Une tradition donne la date de 538, la chronique du Nihon Shoki celle de 552.",
    context: "Baekje cherchait des soldats contre ses rivaux Silla et Goguryeo, et offrait du savoir en échange. À la cour, le clan Soga accueillit la nouvelle foi, tandis que d’autres grandes familles craignaient la colère des dieux du pays. Les Soga l’emportèrent et, en 596, un vrai monastère, l’Asuka-dera, se dressait dans la vallée.",
    whyHere: "La vallée d’Asuka se trouve au sud du bassin de Nara, à une journée de marche du fond de la mer Intérieure. Depuis la Corée, les navires allaient d’île en île par Tsushima et Iki, franchissaient le détroit de Shimonoseki, puis naviguaient en eaux abritées presque jusqu’à sa porte.",
    schematic: {
      westLabel: "Baekje et la Chine des Tang",
      eastLabel: "Yamato",
      eastbound: ["bouddhisme", "écriture chinoise", "tuiles", "calendriers"],
      westbound: ["soldats", "bois", "étoffes"],
    },
  },
  "japan-taika": {
    title: "Le coup d’État et les réformes de Taika",
    place: "Palais d’Itabuki, Asuka",
    summary: "En 645, le prince Naka no Ōe et Nakatomi no Kamatari firent tuer le puissant ministre Soga no Iruka sous les yeux de l’impératrice. Le nouveau pouvoir proclama que la terre et les hommes appartenaient au trône, et entreprit d’imiter le système chinois de provinces, de registres et d’impôts.",
    context: "La Chine des Tang venait de s’imposer comme l’État le plus puissant d’Asie, et les étudiants qui en revenaient décrivaient ses lois et ses ministères. Les historiens doutent que les réformes aient été appliquées aussi largement que l’affirme le Nihon Shoki\u00a0; les codes qui organisèrent vraiment l’État datent des environs de 701.",
    whyHere: "Asuka était un ensemble de palais et de domaines claniques serrés dans une petite vallée, où les familles rivales vivaient à portée de regard. Qui tenait le palais tenait le souverain\u00a0: quelques hommes armés pouvaient changer le gouvernement en une matinée.",
  },
  "japan-baekgang": {
    title: "Défaite à l’embouchure du Geum",
    place: "Estuaire du Geum, Corée",
    summary: "À l’automne 663, une flotte du Yamato voulut secourir les derniers défenseurs de Baekje et se heurta à une escadre des Tang à l’embouchure du Geum. En deux jours, les Japonais furent battus\u00a0; les sources chinoises parlent de quatre cents navires brûlés.",
    context: "Les Tang et Silla avaient détruit Baekje en 660, et ses fidèles appelèrent à l’aide leur vieil allié. Après la défaite, de nombreux nobles, artisans et scribes de Baekje s’installèrent au Japon, tandis que la cour, redoutant une invasion, élevait des forts et la levée de Mizuki dans le nord de Kyushu.",
    whyHere: "L’estuaire était la porte maritime de la capitale de Baekje, en amont sur le même fleuve. Les navires des Tang avaient pris position les premiers dans cette embouchure étroite, soumise aux marées, et les Japonais durent attaquer par vagues, sans place pour manœuvrer.",
  },
  "japan-nara": {
    title: "Le Grand Bouddha de Nara",
    place: "Tōdai-ji, Nara",
    summary: "En 752, le moine indien Bodhisena peignit les yeux d’un bouddha de bronze d’une quinzaine de mètres de haut, devant la cour et des milliers de moines. L’empereur Shōmu l’avait commandé après une épidémie de variole, des famines et une révolte.",
    context: "Nara était la capitale depuis 710, un damier d’avenues inspiré de Chang’an, la ville des Tang. L’épidémie de 735 à 737 avait tué peut-être un quart de la population, sinon davantage, et Shōmu espérait qu’un temple dans chaque province protégerait le royaume.",
    whyHere: "Nara s’étend au pied de collines boisées, au bord oriental de la plaine du Yamato, près du bois et de l’argile. Le cuivre arrivait de Nagato, loin à l’ouest, par la mer Intérieure et les rivières, et le trésor du Shōsō-in conserve des objets venus de Perse et d’Asie centrale.",
  },
  "japan-heian": {
    title: "La fondation de Heian-kyō",
    place: "Heian-kyō, aujourd’hui Kyoto",
    summary: "En 794, l’empereur Kanmu installa la cour dans une ville nouvelle, Heian-kyō, la capitale de la paix et de la tranquillité. Dessinée comme un rectangle d’environ quatre kilomètres et demi sur cinq, elle resta la résidence des empereurs jusqu’en 1869.",
    context: "Kanmu voulait s’éloigner des grands temples de Nara, dont les moines s’étaient mêlés de la succession. Une première tentative, à Nagaoka, avait été abandonnée après un meurtre, des inondations et la crainte d’un fantôme vengeur.",
    whyHere: "Le site est un bassin fermé par des montagnes sur trois côtés et arrosé par la Kamo et la Katsura. La Yodo lui ouvre une route d’eau vers la mer Intérieure, et le lac Biwa, derrière un col peu élevé, mène vers le nord et l’est.",
  },
  "japan-aterui": {
    title: "Aterui et la guerre du Nord",
    place: "Isawa, vallée du Kitakami",
    summary: "Aterui, chef des Emishi d’Isawa, avait mis en déroute une armée impériale sur le Kitakami en 789. En 802, alors qu’une forteresse s’élevait dans son pays, il se rendit avec environ cinq cents compagnons. Le général Sakanoue no Tamuramaro demanda sa grâce, mais la cour le fit décapiter.",
    context: "Les Emishi étaient les peuples du nord de Honshu qui vivaient hors de l’autorité de la cour, de culture, de chasse et d’élevage de chevaux. Des décennies de guerre vidèrent les villages, déplacèrent les captifs vers des provinces lointaines et installèrent des colons autour des forts. Aucun récit venu de leur côté ne nous est parvenu.",
    whyHere: "La vallée du Kitakami est le long couloir fertile du Nord, propice au riz et aux chevaux. En bâtissant le château d’Isawa en son milieu, la cour coupait les hommes d’Aterui de leurs champs et de leurs alliés d’amont.",
  },
  "japan-genji": {
    title: "Murasaki écrit Le Dit du Genji",
    place: "Résidence de Tsuchimikado, Heian-kyō",
    summary: "En novembre 1008, on lisait déjà à la cour des chapitres du Dit du Genji. Leur auteure, une dame de compagnie connue sous le nom de Murasaki Shikibu, suivait les amours et les deuils du fils d’un empereur au long de plus de cinquante chapitres.",
    context: "Les régents Fujiwara gouvernaient en mariant leurs filles aux empereurs, et entouraient celles-ci de femmes de talent. Les hommes écrivaient un chinois officiel\u00a0; les femmes se servaient des kana, une écriture cursive, et en firent l’instrument d’une prose nouvelle.",
    whyHere: "La cour vivait serrée au nord d’une seule ville, où rumeurs, lettres et manuscrits prêtés passaient d’une maison à l’autre en quelques heures. La résidence de Fujiwara no Michinaga, proche du palais, avait à la fois les lectrices et le papier, si coûteux.",
  },
  "japan-dannoura": {
    title: "Les Taira engloutis à Dan-no-ura",
    place: "Détroit de Shimonoseki",
    summary: "Le 25 avril 1185, la flotte des Minamoto, menée par Yoshitsune, détruisit celle des Taira dans le détroit qui sépare Honshu de Kyushu. Voyant la bataille perdue, les Taira se jetèrent à la mer, et une grand-mère y entraîna l’empereur enfant Antoku.",
    context: "La guerre de Genpei avait commencé en 1180 par une révolte contre Taira no Kiyomori, le guerrier qui avait rempli la cour de ses parents. Chassés de Kyoto en 1183, les Taira avaient fui vers l’ouest avec l’empereur et les insignes sacrés, traqués d’île en île.",
    whyHere: "Le détroit est la porte occidentale de la mer Intérieure, large par endroits d’à peine 700 mètres, avec des courants qui s’inversent plusieurs fois par jour. Selon la tradition, ils aidèrent les Taira le matin et se retournèrent contre eux l’après-midi.",
  },
  "japan-kamakura": {
    title: "Le premier shogunat",
    place: "Kamakura, Sagami",
    summary: "En 1192, la cour nomma Minamoto no Yoritomo shogun. Depuis Kamakura, il commandait déjà un réseau de guerriers liés par serment et, depuis 1185, il avait placé ses intendants et ses gouverneurs militaires dans les provinces.",
    context: "L’empereur régnait toujours à Kyoto et distribuait toujours les titres\u00a0: le Japon avait désormais deux centres. Après la mort de Yoritomo, les Hōjō, la famille de sa veuve Masako, gouvernèrent comme régents et, en 1221, vainquirent un empereur retiré qui voulait les renverser.",
    whyHere: "Kamakura s’ouvre sur la baie de Sagami et se ferme ailleurs derrière des collines abruptes, percées de quelques passages étroits taillés dans la roche. Elle se trouvait dans le Kantō, parmi les guerriers qui avaient fait Yoritomo, à quelque 400 kilomètres des intrigues de la cour.",
    schematic: {
      steps: ["Des guerriers gardent les domaines", "La guerre de Genpei détruit les Taira", "Yoritomo place partout ses intendants", "La cour accorde le titre de shogun", "Deux capitales se partagent le pouvoir"],
    },
  },
  "japan-mongols": {
    title: "Les invasions mongoles",
    place: "Baie de Hakata, Kyushu",
    summary: "Les forces de Kubilai Khan ravagèrent Tsushima et Iki et débarquèrent à Hakata en novembre 1274, avant de se retirer après un jour de combat. En 1281, deux flottes plus grandes revinrent, furent tenues en échec pendant des semaines, puis brisées par un typhon à la mi-août.",
    context: "Le régent Hōjō Tokimune avait laissé sans réponse toutes les lettres de Kubilai. Les chroniques comptent 140\u00a0000 envahisseurs en 1281, un chiffre que beaucoup d’historiens réduisent de moitié ou bien davantage. Les chantiers et les marins de Corée, enrôlés par les Yuan, payèrent un lourd tribut, et le shogunat n’avait aucune terre conquise pour récompenser ses hommes.",
    whyHere: "Hakata est le point de débarquement naturel depuis la Corée, avec Tsushima et Iki pour étapes sur quelque 200 kilomètres de mer. Après 1274, les défenseurs bordèrent la baie d’un mur de pierre, et la flotte resta entassée au large quand vint la saison des typhons.",
    schematic: {
      steps: ["Kubilai exige la soumission", "Kamakura refuse de répondre", "Premier débarquement en 1274, puis retrait", "Un mur de pierre défend la baie", "Un typhon brise la flotte de 1281"],
    },
  },
  "japan-ming-trade": {
    title: "Des navires à licence vers la Chine des Ming",
    place: "Hyōgo, aujourd’hui Kobe",
    summary: "À partir de 1404, des navires munis de souches de papier numérotées partirent de Hyōgo pour Ningbo, en ambassades autorisées. Le shogun Ashikaga Yoshimitsu avait accepté de l’empereur Ming le titre de roi du Japon, au grand dam de beaucoup de ses compatriotes.",
    context: "Les Ming n’admettaient le commerce étranger que sous forme de tribut et voulaient de l’aide contre les pirates qui ravageaient leurs côtes. Yoshimitsu, retiré dans son Pavillon d’or au nord de Kyoto, voulait des pièces de cuivre, car le Japon n’en frappait presque plus. Dix-neuf missions prirent la mer entre 1401 et 1547.",
    whyHere: "Hyōgo était le port en eau profonde de Kyoto, à l’extrémité orientale de la mer Intérieure. Les navires attendaient dans l’ouest de Kyushu le vent de printemps ou d’automne qui les porterait, à travers la mer de Chine orientale, jusqu’à l’embouchure du Yangzi.",
    schematic: {
      westLabel: "Chine des Ming",
      eastLabel: "Japon de Muromachi",
      eastbound: ["pièces de cuivre", "soie", "livres", "porcelaine"],
      westbound: ["sabres", "soufre", "minerai de cuivre", "éventails"],
    },
  },
};
