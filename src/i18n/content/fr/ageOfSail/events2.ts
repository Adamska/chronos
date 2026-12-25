import type { EventTranslation } from "@/i18n/contentTypes";

export const events2: Readonly<Record<string, EventTranslation>> = {
  "sail-middle-passage": {
    title: "Le passage du milieu",
    place: "São Tomé, golfe de Guinée",
    summary:
      "En 1518, Charles Quint autorisa l’envoi d’Africains réduits en esclavage vers les Indes espagnoles ; au cours des siècles suivants, des millions de captifs furent transportés de force à travers l’Atlantique, entassés dans les cales meurtrières des navires négriers.",
    context:
      "La demande vint d’abord des plantations sucrières des Caraïbes, puis du Brésil, où les populations autochtones s’étaient effondrées ; les trafiquants portugais, puis néerlandais, anglais et français, y répondirent. Sur quelque 12,5 millions de personnes embarquées au cours de toute l’histoire de la traite, environ une sur sept mourut en mer, et la traversée n’était qu’une étape d’un système fait de capture, de vente et de servitude à vie.",
    whyHere:
      "Les régimes de vents qui avaient servi les explorateurs organisèrent aussi cette traite : depuis l’Afrique centrale occidentale, les alizés du sud-est et le courant équatorial du Sud menaient tout droit au Brésil, tandis que depuis la côte de Guinée, les alizés du nord-est conduisaient aux Caraïbes. São Tomé, colonie portugaise de plantation insulaire dans le golfe de Guinée, fut un premier centre où l’on détenait les captifs avant la traversée.",
  },
  "sail-magellan": {
    title: "La circumnavigation de Magellan et Elcano",
    place: "Détroit de Magellan",
    summary:
      "Cinq navires espagnols commandés par Fernand de Magellan quittèrent Sanlúcar en 1519, se faufilèrent par le détroit de l’extrémité de l’Amérique du Sud et traversèrent le Pacifique ; après la mort de Magellan à Mactan, aux Philippines, Juan Sebastián Elcano ramena la Victoria en septembre 1522 avec 18 hommes.",
    context:
      "Magellan, navigateur portugais au service de l’Espagne, entendait démontrer que les Moluques se trouvaient dans la moitié castillane du monde en les atteignant par l’ouest. Le voyage révéla un Pacifique bien plus vaste que les Européens ne l’avaient supposé, ce qui rendait la route occidentale des épices commercialement inutile.",
    whyHere:
      "Le détroit, passage sinueux d’environ 570 kilomètres entre le continent et la Terre de Feu, demanda 38 jours de navigation et fut la seule brèche maritime que la flotte trouva à travers les Amériques. Au-delà, les alizés portèrent les navires vers le nord-ouest à travers un océan si immense que les équipages faillirent mourir de faim.",
    schematic: {
      steps: [
        "L’Espagne cherche les Moluques par l’ouest",
        "Un détroit trouvé vers 52° sud",
        "Le Pacifique se révèle immense",
        "La Victoria rentre par le Cap",
      ],
    },
  },
  "sail-tenochtitlan": {
    title: "La chute de Tenochtitlan",
    place: "Tenochtitlan, vallée de Mexico",
    summary:
      "Après un siège d’environ trois mois, les forces espagnoles d’Hernán Cortés et des dizaines de milliers d’alliés autochtones, tlaxcaltèques avant tout, prirent la capitale mexica le 13 août 1521 et firent Cuauhtémoc prisonnier.",
    context:
      "Une épidémie de variole avait déjà ravagé la ville en 1520. Sur ses ruines, les Espagnols bâtirent Mexico, capitale de la vice-royauté de Nouvelle-Espagne à partir de 1535, qui allait relier les flottes de l’Atlantique, à Veracruz, aux galions du Pacifique, à Acapulco.",
    whyHere:
      "Tenochtitlan se dressait sur une île du lac Texcoco, reliée à la rive par de seules chaussées, ce qui la rendait presque imprenable pour des armées à pied. Cortés fit construire et lancer sur le lac une flottille de brigantins, dont les voiles et les canons coupèrent le ravitaillement par pirogues et appuyèrent les assauts le long des chaussées.",
  },
  "sail-potosi": {
    title: "La découverte de l’argent de Potosí",
    place: "Cerro Rico, Potosí",
    summary:
      "En 1545, les Espagnols commencèrent à exploiter le Cerro Rico, une montagne de minerai d’argent dans les hautes Andes, et la ville champignon de Potosí devint à ses pieds l’une des plus grandes cités des Amériques.",
    context:
      "À partir des années 1570, le vice-roi Francisco de Toledo accrut la production grâce à l’amalgamation au mercure, tiré de Huancavelica, et à la mita, une conscription de travail forcé qui envoyait chaque année des milliers d’Andins dans les mines. L’argent de l’Amérique espagnole devint une monnaie mondiale, affluant vers Séville, puis à travers l’Europe et jusqu’en Asie, et, par le Pacifique, jusqu’en Chine.",
    whyHere:
      "Le minerai gît dans un pic conique culminant à plus de 4 000 mètres, sur un plateau froid et sans arbres où vivres, combustible et main-d’œuvre devaient tous être acheminés. L’argent descendait à dos de lama et de mule jusqu’au port d’Arica, sur le Pacifique, puis par mer jusqu’à Callao et Panamá : les flottes de l’argent prenaient leur source loin de tout océan.",
    schematic: {
      steps: [
        "Minerai d’argent découvert au Cerro Rico",
        "Le mercure et la mita accroissent la production",
        "L’argent expédié par Arica et Panamá",
        "Les pesos inondent l’Europe et l’Asie",
        "La Chine absorbe l’argent",
      ],
    },
  },
  "sail-manila-galleon": {
    title: "La route du galion de Manille",
    place: "Manille, Luçon",
    summary:
      "En 1565, Andrés de Urdaneta découvrit une route fiable vers l’est à travers le Pacifique ; à partir de 1571, quand Miguel López de Legazpi s’empara du port musulman de Maynila et fonda la Manille espagnole, des galions relièrent Manille à Acapulco presque chaque année jusqu’en 1815.",
    context:
      "Des jonques chinoises venaient du Fujian à Manille avec de la soie et de la porcelaine pour les échanger contre l’argent américain, que la Chine des Ming utilisait au poids comme monnaie et exigeait de plus en plus pour l’impôt. Parce que cette route reliait directement l’argent américain aux marchandises chinoises, certains historiens datent la naissance du commerce mondial de la fondation de Manille, en 1571.",
    whyHere:
      "Vers l’ouest, les navires suivaient les alizés du nord-est aux basses latitudes jusqu’à Guam et aux Philippines, mais aucun ne pouvait revenir contre ces vents. Urdaneta mit plutôt le cap loin au nord, à peu près à la latitude du Japon, où le Kuroshio et les vents d’ouest le portèrent jusqu’à la Californie, avant qu’il ne longe la côte vers le sud jusqu’à Acapulco.",
    schematic: {
      westLabel: "Manille",
      eastLabel: "Acapulco",
      eastbound: ["soie", "porcelaine", "épices", "laques"],
      westbound: ["argent", "soldats", "missionnaires"],
    },
  },
  "sail-armada": {
    title: "La défaite de l’Invincible Armada",
    place: "Gravelines, côte de Flandre",
    summary:
      "L’Armada de Philippe II, forte d’environ 130 navires, remonta la Manche à l’été 1588 pour escorter une armée d’invasion depuis les Flandres, mais des brûlots anglais la dispersèrent devant Calais et elle fut malmenée à Gravelines le 8 août.",
    context:
      "Depuis 1580, Philippe régnait sur le Portugal et son empire en plus de ceux de l’Espagne, et les raids anglais contre la navigation ibérique comme le soutien à la révolte des Pays-Bas le poussèrent à frapper. La défaite ne mit pas fin à la puissance navale espagnole, mais elle montra que la prétention ibérique à la maîtrise des océans pouvait être contestée.",
    whyHere:
      "L’armée du duc de Parme attendait sur une côte flamande dépourvue de port en eau profonde où les grands navires auraient pu l’embarquer, tandis que les flibots hollandais patrouillaient les hauts-fonds. Après Gravelines, les vents dominants de sud-ouest repoussèrent l’Armada en mer du Nord, l’obligeant à un long retour par l’Écosse et l’Irlande, où les tempêtes jetèrent de nombreux navires à la côte.",
  },
  "sail-voc": {
    title: "La fondation de la Compagnie néerlandaise des Indes orientales",
    place: "Amsterdam, Provinces-Unies",
    summary:
      "Le 20 mars 1602, les États généraux fusionnèrent les entreprises néerlandaises rivales en une Vereenigde Oostindische Compagnie, dotée du monopole du commerce néerlandais à l’est du cap de Bonne-Espérance et à l’ouest du détroit de Magellan, ainsi que du droit de bâtir des forts, de faire la guerre et de conclure des traités.",
    context:
      "Des flottes néerlandaises gagnaient directement l’Asie depuis le voyage de Cornelis de Houtman en 1595–1597, car la guerre avec l’Espagne, dont le roi régnait aussi sur le Portugal depuis 1580, entravait l’accès au marché des épices de Lisbonne. Avec ses actions négociables, la compagnie fut une pionnière de la société par actions.",
    whyHere:
      "Amsterdam réunissait les profits du commerce balte du grain et du bois, le plus vaste réservoir de capitaux d’Europe et des chantiers navals qui construisaient des navires efficaces et bon marché. Les navires en partance pour les Indes se rassemblaient en rade du Texel, porte de sortie du Zuiderzee peu profond vers la mer du Nord.",
  },
  "sail-cape-horn": {
    title: "Le Maire et Schouten doublent le cap Horn",
    place: "Cap Horn, Terre de Feu",
    summary:
      "Le 29 janvier 1616, le navire néerlandais Eendracht, commandé par Jacob Le Maire et Willem Schouten, doubla le cap le plus austral des Amériques et le baptisa Kaap Hoorn, d’après la ville de Hoorn.",
    context:
      "Isaac Le Maire, père de Jacob, voulait une route vers le Pacifique qui n’enfreigne pas le monopole de la VOC, lequel couvrait le passage par le détroit de Magellan. Lorsque l’expédition atteignit Java plus tard en 1616, Jan Pieterszoon Coen, de la VOC, refusa d’admettre qu’une nouvelle route avait été trouvée et saisit le navire ; Jacob Le Maire mourut sur le chemin du retour.",
    whyHere:
      "Au sud de la Terre de Feu, le passage de Drake est le seul endroit où l’océan Austral s’écoule sans interruption entre l’Atlantique et le Pacifique. Ses vents d’ouest et sa forte houle rendaient le passage du cap dangereux, mais il offrait des eaux libres autour du continent au lieu des chenaux étroits du détroit, où le vent bloquait les navires.",
  },
  "sail-batavia": {
    title: "Coen fonde Batavia",
    place: "Batavia (Jakarta), Java",
    summary:
      "En mai 1619, les forces de la VOC commandées par Jan Pieterszoon Coen détruisirent la ville de Jayakarta, sur la côte nord de Java, et bâtirent à sa place Batavia, quartier général asiatique de la compagnie jusqu’à la fin de son existence.",
    context:
      "Coen entendait chasser par la force les rivaux anglais et asiatiques du commerce des épices, et en 1621 il conquit les îles Banda, tuant, asservissant ou chassant la plupart de leurs habitants pour contrôler la noix de muscade du monde entier. Batavia devint la plaque tournante d’un réseau commercial intra-asiatique s’étendant du Japon à la Perse.",
    whyHere:
      "À partir de 1611, les navires de la VOC suivirent la route de Hendrik Brouwer, filant vers l’est depuis le Cap avec les puissants vents d’ouest des quarantièmes rugissants avant de remonter au nord vers le détroit de la Sonde. Batavia, juste au-delà de ce détroit sur la mer de Java, en était l’atterrissage naturel, une base qui contournait entièrement la Malacca portugaise.",
  },
  "sail-malacca-1641": {
    title: "Les Néerlandais prennent Malacca",
    place: "Malacca, péninsule Malaise",
    summary:
      "Après un siège de plus de cinq mois, les forces de la VOC, alliées au sultanat de Johor, s’emparèrent de la Malacca portugaise en janvier 1641.",
    context:
      "La VOC bloquait le détroit depuis des années, et la chute de la ville mit fin à cent trente ans de domination portugaise. Les Néerlandais tinrent Malacca surtout pour en priver leurs rivaux, faisant plutôt transiter l’essentiel de leur commerce par Batavia.",
    whyHere:
      "Malacca gardait toujours le tronçon le plus étroit de son détroit, mais la route de Brouwer par le détroit de la Sonde en avait déjà réduit la valeur aux yeux des Néerlandais. Sa prise fermait une porte portugaise entre l’océan Indien et la mer de Chine méridionale et privait Goa de son escale essentielle sur la route de Macao.",
  },
  "sail-cape-town": {
    title: "La fondation du Cap",
    place: "Baie de la Table, cap de Bonne-Espérance",
    summary:
      "Le 6 avril 1652, Jan van Riebeeck atteignit la baie de la Table avec trois navires de la VOC pour y bâtir un fort et des jardins destinés à fournir aux flottes de passage eau douce, viande et légumes.",
    context:
      "Le poste devait être une station de ravitaillement, non une colonie, mais à partir de 1657 la VOC libéra des employés pour en faire des fermiers libres, poussant la colonisation sur les terres de pâture des Khoïkhoï. Leur résistance déboucha sur la première guerre entre Khoïkhoï et Néerlandais, en 1659.",
    whyHere:
      "La baie de la Table se trouve à peu près à mi-chemin entre les Pays-Bas et Java, là où les équipages rongés par le scorbut avaient le plus besoin de vivres frais. Les ruisseaux descendus de la montagne de la Table fournissaient l’eau, et le climat méditerranéen convenait aux cultures européennes, même si la baie ouverte était exposée aux coups de vent hivernaux de nord-ouest, qui firent naufrager bien des navires.",
  },
};
