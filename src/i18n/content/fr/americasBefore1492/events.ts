import type { EventTranslation } from "@/i18n/contentTypes";

export const events: Readonly<Record<string, EventTranslation>> = {
  "amer-caral": {
    title: "Des pyramides dans la vallée de Supe",
    place: "Caral, vallée de Supe, Pérou",
    summary:
      "Vers 2600 av. J.-C., les habitants de Caral avaient bâti des plateformes de pierre, des places circulaires en contrebas et des logements pour peut-être trois mille personnes. Des flûtes en os d’oiseau reposaient près d’une place, et aucun mur de défense n’a été retrouvé.",
    context:
      "Caral était l’un des quelque trente sites de la côte désertique au nord de Lima, dont les plus anciens remontent peut-être au-delà de 3000 av. J.-C. On y vivait sans poterie et avec peu de maïs. Ses bâtisseurs furent à peu près contemporains de ceux des pyramides d’Égypte, et chacun ignorait l’existence de l’autre.",
    whyHere:
      "Les rivières des Andes découpent des bandes vertes dans l’un des déserts les plus secs du monde, tout près d’un courant froid riche en anchois. Les paysans cultivaient le coton des filets, les pêcheurs renvoyaient du poisson, et cet échange, sur une vingtaine de kilomètres de vallée, nourrissait les uns et les autres.",
    schematic: {
      westLabel: "Villages de pêcheurs",
      eastLabel: "Bourgs de la vallée",
      eastbound: ["anchois", "sardines", "coquillages"],
      westbound: ["filets de coton", "flotteurs en calebasse", "fruits"],
    },
  },
  "amer-poverty-point": {
    title: "Les terrassements de Poverty Point",
    place: "Poverty Point, Louisiane",
    summary:
      "Entre 1700 et 1100 av. J.-C. environ, des gens qui vivaient de chasse, de pêche et de cueillette élevèrent six rangées de levées courbes et plusieurs tertres au-dessus d’un bayou. Le plus grand, le tertre A, contient quelque 238 000 mètres cubes de terre portée à la main.",
    context:
      "On a longtemps cru que les grands chantiers exigeaient l’agriculture, des chefs et le travail forcé. Poverty Point montre que des communautés sans champs pouvaient se rassembler en nombre et s’organiser. Venaient-elles y vivre, commercer ou célébrer un culte\u00a0? On en débat encore.",
    whyHere:
      "Le site occupe une hauteur à l’abri des crues du Mississippi, au bord d’eaux poissonneuses. La plaine alentour n’a presque pas de pierre\u00a0: tout ce qui était dur devait venir par les rivières, parfois de plus de mille kilomètres en amont.",
  },
  "amer-san-lorenzo": {
    title: "Les têtes colossales de San Lorenzo",
    place: "San Lorenzo, Veracruz",
    summary:
      "Sur un plateau remodelé à force de remblais, les Olmèques sculptèrent dix têtes de pierre colossales, chacune avec ses traits et sa coiffe. On y voit généralement des portraits de souverains, et les plus lourdes dépassent largement vingt tonnes.",
    context:
      "D’environ 1400 à 900 av. J.-C., San Lorenzo fut le plus grand centre de Mésoamérique. Ses poteries et ses symboles se retrouvent à des centaines de kilomètres. Les spécialistes se demandent si les Olmèques furent la source des cultures suivantes ou un partenaire parmi d’autres.",
    whyHere:
      "Le plateau domine la plaine inondable du Coatzacoalcos, dont les levées boueuses pouvaient donner deux récoltes de maïs par an. Le basalte venait des monts Tuxtla, à une soixantaine de kilomètres, sans doute par traîneau puis par radeau sur les rivières.",
    schematic: {
      steps: ["Les crues renouvellent le sol", "Deux récoltes par an", "Des chefs mobilisent les bras", "Le basalte arrive des Tuxtlas", "Les souverains sculptés dans la pierre"],
    },
  },
  "amer-la-venta": {
    title: "Les offrandes enfouies de La Venta",
    place: "La Venta, Tabasco",
    summary:
      "Quand San Lorenzo déclina, vers 900 av. J.-C., La Venta s’éleva près du golfe du Mexique, avec une pyramide d’argile d’une trentaine de mètres. Sous ses cours reposaient des mosaïques de blocs de serpentine et des dépôts de figurines de jade, recouverts peu après avoir été posés.",
    context:
      "Ces offrandes n’étaient pas faites pour être admirées\u00a0: on les fabriquait, puis on les cachait. Le plan de la ville, un axe légèrement décalé vers l’ouest du nord, avec des places et une pyramide, relève d’une manière de bâtir que reprendront d’autres cités mésoaméricaines.",
    whyHere:
      "La Venta se dressait sur une éminence au milieu des marais et des mangroves, près de la mer et de rivières lentes. Elle n’avait pas de pierre dure, et son jade venait de la vallée du Motagua, dans l’actuel Guatemala, par-delà les montagnes et l’isthme.",
  },
  "amer-chavin": {
    title: "L’oracle de Chavín",
    place: "Chavín de Huántar, Andes",
    summary:
      "Dans une haute vallée andine, les pèlerins étaient conduits dans de sombres galeries de pierre qui abritaient le Lanzón, une lame de granite sculptée de quelque quatre mètres et demi. Des conques gravées, retrouvées sur place, laissent penser que le son, l’obscurité et l’eau faisaient partie du rite.",
    context:
      "Chavín était un sanctuaire plus qu’une capitale, et aucune armée connue n’a porté son style. Ses êtres à crocs, mi-hommes, mi-jaguars ou aigles, apparaissent pourtant sur les étoffes, l’or et la poterie de la côte et des hautes terres du Pérou.",
    whyHere:
      "Le temple se trouve à 3 180 mètres d’altitude, au confluent de deux rivières, à peu près à mi-chemin entre le Pacifique et la forêt amazonienne. Les sentiers de la côte, des pâturages d’altitude et de la jungle s’y croisent\u00a0: coquillages, lamas et animaux de la forêt s’y rencontraient.",
    schematic: {
      westLabel: "Côte pacifique",
      eastLabel: "Sanctuaire des hautes terres",
      eastbound: ["conques", "spondyles", "étoffes de coton"],
      westbound: ["images religieuses", "orfèvrerie", "pratiques rituelles"],
    },
  },
  "amer-monte-alban": {
    title: "Une ville sur une montagne arasée",
    place: "Monte Albán, Oaxaca",
    summary:
      "Vers 500 av. J.-C., des communautés zapotèques fondèrent une nouvelle capitale au sommet d’une colline, peu à peu aplanie en une vaste place. Quelque trois cents dalles sculptées, jadis appelées les danseurs, représentent sans doute des captifs tués ou sacrifiés.",
    context:
      "La vallée d’Oaxaca était partagée entre des bourgs rivaux. Monte Albán devint la capitale d’un État qui soumit ses voisins et dura plus de mille ans. Les glyphes gravés près des figures comptent parmi les premières écritures des Amériques.",
    whyHere:
      "La colline domine d’environ quatre cents mètres le point où se rejoignent les trois bras de la vallée. L’eau y est rare et le sol pauvre, mais du sommet on voit chaque champ et chaque route\u00a0: un lieu choisi pour commander, non pour cultiver.",
  },
  "amer-long-count": {
    title: "Compter les jours avec le zéro",
    place: "Chiapa de Corzo, Chiapas",
    summary:
      "Une dalle brisée de Chiapa de Corzo porte ce que l’on considère généralement comme la plus ancienne date connue en Compte long, soit décembre de l’an 36 av. J.-C. Ce système compte chaque jour depuis un point de départ en 3114 av. J.-C., en colonnes de barres et de points.",
    context:
      "Les dates les plus anciennes viennent des terres situées entre le Golfe et le Pacifique, hors du cœur du pays maya, même si les Mayas en tirèrent le meilleur parti. La numération de position exige un signe pour la colonne vide\u00a0: le zéro fut conçu ici indépendamment de l’Ancien Monde.",
    whyHere:
      "Chiapa de Corzo se trouve sur le Grijalva, dans le passage naturel entre les basses terres olmèques du Golfe, la côte pacifique et les hautes terres mayas. Les idées sur le temps empruntaient le même couloir que le jade et le cacao.",
  },
  "amer-hopewell": {
    title: "Le réseau de Hopewell",
    place: "Mound City, Ohio",
    summary:
      "Aux premiers siècles de notre ère, des communautés de la vallée de l’Ohio bâtirent des cercles, des carrés et des octogones de terre de plusieurs centaines de mètres. Près de leurs morts, elles déposaient du cuivre des Grands Lacs, du mica des Appalaches, des coquillages du Golfe et de l’obsidienne des Rocheuses.",
    context:
      "Hopewell n’était pas un État, et la plupart des gens vivaient dans de petits hameaux. Des groupes éloignés partageaient des cérémonies, des rites funéraires et le goût des matières rares, puis élevaient ensemble les vastes enceintes. Le réseau s’effaça entre 400 et 500 environ.",
    whyHere:
      "La vallée de la Scioto débouche sur l’Ohio, et l’Ohio sur le Mississippi et le Missouri. Un canot pouvait aller de là presque jusqu’aux Rocheuses, dont les gisements d’obsidienne sont à quelque 2 400 kilomètres.",
  },
  "amer-nazca": {
    title: "Les lignes de Nazca",
    place: "Désert de Nazca, Pérou",
    summary:
      "Entre 500 av. J.-C. et 500 apr. J.-C. environ, les habitants de la côte sud du Pérou retirèrent les pierres sombres du désert pour découvrir le sol clair. Ils tracèrent des droites de plusieurs kilomètres, des trapèzes, des plantes, un singe et un colibri.",
    context:
      "Les hypothèses sont nombreuses, de l’observation du ciel aux processions, et aucune n’explique à elle seule toutes les lignes. Des poteries brisées laissent penser que l’on y marchait et que l’on y déposait des offrandes, peut-être pour obtenir de l’eau. On découvre encore de nouvelles figures.",
    whyHere:
      "Ce plateau ne reçoit presque pas de pluie et le vent touche peu le sol\u00a0: une trace de pas peut y durer des siècles. Les rivières voisines sont à sec une bonne partie de l’année, et les paysans creusèrent des galeries souterraines pour atteindre l’eau.",
  },
  "amer-teotihuacan": {
    title: "Teotihuacan, la cité des pyramides",
    place: "Teotihuacan, vallée de Mexico",
    summary:
      "Vers 250, Teotihuacan comptait peut-être 100 000 habitants ou plus, ce qui la plaçait parmi les plus grandes villes de son temps. Son avenue longeait la pyramide du Soleil, haute de quelque soixante-cinq mètres, et la plupart des familles logeaient dans de solides ensembles de pierre.",
    context:
      "Des migrants d’Oaxaca, de la côte du Golfe et du pays maya y avaient leurs quartiers. Nous ignorons comment la ville se nommait et quelle langue on y parlait, et aucun portrait royal n’a été identifié avec certitude. Ses grands édifices furent incendiés vers 550.",
    whyHere:
      "Des sources arrosaient les champs de cette vallée latérale, et l’obsidienne verte de Pachuca se trouvait à une cinquantaine de kilomètres. La ville tenait aussi la route des hauts plateaux vers le Golfe\u00a0: ses lames et ses marchands allaient loin.",
  },
  "amer-entrada": {
    title: "Des étrangers arrivent à Tikal",
    place: "Tikal, Petén, Guatemala",
    summary:
      "Des inscriptions mayas rapportent que le 16 janvier 378, un homme nommé Siyaj K’ak’ arriva à Tikal. Le roi de la cité mourut le jour même, et un garçon dont le père portait un nom étranger, Hibou-Propulseur, monta bientôt sur le trône.",
    context:
      "Les nouveaux venus portaient les armes et les dieux de Teotihuacan, et des édifices de son style apparurent à Tikal. Invasion, coup d’État appuyé par des alliés locaux ou situation intermédiaire\u00a0? On en débat encore.",
    whyHere:
      "Tikal occupait la ligne de partage entre les rivières du Golfe et celles des Caraïbes\u00a0: qui la tenait pouvait taxer les porteurs qui traversaient la forêt. Teotihuacan se trouvait à un millier de kilomètres, à parcourir à pied ou en pirogue.",
    schematic: {
      steps: ["Siyaj K’ak’ arrive de l’ouest", "Le roi de Tikal meurt ce jour-là", "Une nouvelle dynastie s’installe", "Le style de Teotihuacan se répand"],
    },
  },
  "amer-moche": {
    title: "La Dame de Cao",
    place: "El Brujo, vallée de Chicama, Pérou",
    summary:
      "Vers 450, une jeune femme tatouée fut inhumée dans un temple peint des Moche, enveloppée de nombreuses couches de coton, avec des parures d’or, des massues et des propulseurs. Sa tombe, ouverte en 2006, montra que des femmes moche pouvaient exercer un haut pouvoir.",
    context:
      "Les Moche ne formaient pas un empire unique, mais un ensemble d’États de vallée sur la côte nord du Pérou. Leurs potiers modelaient des visages, des animaux et des rites, et leurs temples montraient des guerriers menant au sacrifice des captifs nus.",
    whyHere:
      "La rivière Chicama ne change le désert en champs que jusqu’où vont ses canaux. Les familles qui tenaient l’eau, et les temples d’adobe au bord de la mer, pouvaient mobiliser toute une vallée, jusqu’à ce qu’inondations et sécheresses ébranlent le système.",
  },
};
