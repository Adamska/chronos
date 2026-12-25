import type { CampaignMetaTranslation } from "@/i18n/contentTypes";

export const meta: CampaignMetaTranslation = {
  title: "Les traites et leur abolition",
  subtitle: "Douze siècles de captivité, de résistance et de liberté",
  summary:
    "Pendant plus de douze siècles, des millions d’Africains furent arrachés à leur foyer par le Sahara, l’océan Indien et l’Atlantique. Suivez les routes qu’on les força à parcourir, les plantations et les marchés où on les vendit, et surtout ce qu’ils firent\u00a0: révoltes, communautés libres, livres, procès et une révolution, jusqu’à l’abolition de l’esclavage au Brésil en 1888.",
  keywords: [
    "esclavage",
    "traite négrière",
    "traite atlantique",
    "passage du milieu",
    "abolition",
    "zanj",
    "traite transsaharienne",
    "océan indien",
    "zanzibar",
    "kongo",
    "elmina",
    "ouidah",
    "palmares",
    "zumbi",
    "marrons",
    "equiano",
    "révolution haïtienne",
    "toussaint louverture",
    "schœlcher",
    "brésil",
  ],
  chapters: {
    "slave-ch-zanj": {
      title: "La révolte des marais",
      caption: "Dans les roseaux près de Bassora, des travailleurs esclaves venus d’Afrique de l’Est se soulèvent et tiennent tête quatorze ans à un califat.",
    },
    "slave-ch-sahara": {
      title: "La route du désert",
      caption: "Six cents femmes marchent vers le nord depuis Takedda, dans une caravane qu’un voyageur célèbre mentionne en une ligne.",
    },
    "slave-ch-lagos": {
      title: "Le partage",
      caption: "À Lagos, au Portugal, 235 personnes sont réparties en lots et des familles sont déchirées devant la foule.",
    },
    "slave-ch-palmares": {
      title: "La chute de Palmares libre",
      caption: "Dans les collines derrière la côte sucrière du Brésil, une communauté de gens libres est assiégée après près d’un siècle.",
    },
    "slave-ch-passage": {
      title: "La traversée",
      caption: "Quelque 12,5 millions de personnes sont embarquées de force sur l’Atlantique\u00a0; environ 1,8 million d’entre elles meurent en mer.",
    },
    "slave-ch-haiti": {
      title: "Saint-Domingue se soulève",
      caption: "Les esclaves de la plaine du Nord brûlent les champs de canne et commencent une révolution qui mène à l’indépendance.",
    },
    "slave-ch-jamaica": {
      title: "La grève de Noël",
      caption: "Sam Sharpe appelle les esclaves de l’ouest de la Jamaïque à cesser le travail, et les collines de Montego Bay s’embrasent.",
    },
    "slave-ch-zanzibar": {
      title: "Un marché ferme",
      caption: "À Stone Town, la vente publique d’êtres humains prend fin, même si des bateaux passent encore le chenal la nuit.",
    },
    "slave-ch-brazil": {
      title: "La loi d’or",
      caption: "Deux articles mettent fin à l’esclavage au Brésil, dernier pays des Amériques à l’abolir.",
    },
  },
  arcs: {
    "slave-arc-baqt": { label: "Par le Nil vers l’Égypte", cargo: ["personnes captives"] },
    "slave-arc-swahili": {
      label: "De la côte d’Afrique de l’Est à Oman",
      cargo: ["personnes captives", "ivoire", "perches de palétuvier"],
    },
    "slave-arc-gulf": { label: "Par le Golfe jusqu’à Bassora", cargo: ["personnes captives"] },
    "slave-arc-red-sea": { label: "La traversée de la mer Rouge", cargo: ["personnes captives"] },
    "slave-arc-zawila": {
      label: "Du lac Tchad à Tripoli par Zawila",
      cargo: ["personnes captives", "chevaux", "étoffes"],
    },
    "slave-arc-takedda": {
      label: "La caravane de Takedda vers le Maroc",
      cargo: ["femmes captives", "cuivre", "sel"],
    },
    "slave-arc-lagos": { label: "D’Arguin à Lagos", cargo: ["personnes captives", "or"] },
    "slave-arc-sao-tome": { label: "De l’embouchure du Congo à São Tomé", cargo: ["personnes captives"] },
    "slave-arc-recife": { label: "De Luanda au Pernambouc", cargo: ["personnes captives"] },
    "slave-arc-rio": { label: "De Luanda à Rio de Janeiro", cargo: ["personnes captives"] },
    "slave-arc-bahia": { label: "De Ouidah à Bahia", cargo: ["personnes captives"] },
    "slave-arc-barbados": { label: "De Bonny à la Barbade", cargo: ["personnes captives"] },
    "slave-arc-jamaica": { label: "De la Côte de l’Or à la Jamaïque", cargo: ["personnes captives"] },
    "slave-arc-saint-domingue": { label: "De Loango au Cap-Français", cargo: ["personnes captives"] },
    "slave-arc-coffle": { label: "À pied, de la Virginie à Natchez", cargo: ["personnes captives"] },
    "slave-arc-tubman": { label: "La route du nord de Harriet Tubman", cargo: ["personnes qui se libèrent"] },
    "slave-arc-squadron": { label: "Navires saisis conduits à Freetown", cargo: ["captifs libérés"] },
    "slave-arc-kilwa": { label: "Du lac Nyassa à Kilwa et Zanzibar", cargo: ["personnes captives", "ivoire"] },
  },
  territories: {
    "slave-terr-makuria": { name: "Royaume de Makurie" },
    "slave-terr-kanem": { name: "Kanem-Bornou" },
    "slave-terr-kongo": { name: "Royaume du Kongo" },
    "slave-terr-palmares": { name: "Quilombo de Palmares" },
    "slave-terr-dahomey": { name: "Royaume du Dahomey" },
    "slave-terr-saint-domingue": { name: "Saint-Domingue, puis Haïti" },
    "slave-terr-cotton": { name: "Terres à coton du Sud profond" },
    "slave-terr-zanzibar": { name: "Côte soumise aux sultans de Zanzibar" },
    "slave-terr-brazil": { name: "Terres du sucre, de l’or et du café au Brésil" },
  },
};
