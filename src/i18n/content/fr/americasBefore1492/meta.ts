import type { CampaignMetaTranslation } from "@/i18n/contentTypes";

export const meta: CampaignMetaTranslation = {
  title: "Les Amériques avant 1492",
  subtitle: "Quatre mille cinq cents ans de cités, de routes et d’idées",
  summary:
    "Bien avant les premières voiles européennes, les Amériques avaient des pyramides, des observatoires, des échanges à longue distance et plus d’une manière de vivre ensemble. De Caral, sur la côte du Pérou, à Cahokia, sur le Mississippi, suivez les peuples qui les ont bâties, les rivières et les pistes qui les reliaient, et ce qui existait quand trois navires atteignirent les Bahamas.",
  keywords: [
    "précolombien",
    "amérindiens",
    "peuples autochtones",
    "caral",
    "olmèques",
    "chavin",
    "teotihuacan",
    "mayas",
    "tikal",
    "palenque",
    "pakal",
    "lignes de nazca",
    "moche",
    "tiwanaku",
    "chaco canyon",
    "cahokia",
    "chimu",
    "chan chan",
    "taïnos",
    "1492",
  ],
  chapters: {
    "amer-ch-caral": {
      title: "Les premières places",
      caption: "Dans les vallées désertiques du Pérou, cultivateurs de coton et pêcheurs d’anchois élèvent des plateformes de pierre sans un seul mur de défense.",
    },
    "amer-ch-olmec": {
      title: "Des têtes de pierre",
      caption: "Sur un plateau au-dessus du Coatzacoalcos, les souverains olmèques se font sculpter dans un basalte venu de volcans lointains.",
    },
    "amer-ch-chavin": {
      title: "L’oracle des montagnes",
      caption: "Les pèlerins de la côte, des hauteurs et de la forêt se croisent à Chavín, où un dieu de pierre attend dans des galeries souterraines.",
    },
    "amer-ch-teotihuacan": {
      title: "L’allée des Morts",
      caption: "Peut-être cent mille personnes venues de nombreuses régions partagent le quadrillage de Teotihuacan, au pied de deux grandes pyramides.",
    },
    "amer-ch-maya": {
      title: "La guerre des cités mayas",
      caption: "Tikal bat les rois Serpent de Calakmul après plus d’un siècle d’encerclement dans la forêt du Petén.",
    },
    "amer-ch-cahokia": {
      title: "La cité des tertres",
      caption: "Là où le Missouri rejoint le Mississippi, des villages sont rebâtis en ville planifiée autour d’une grande pyramide de terre.",
    },
    "amer-ch-chaco": {
      title: "Les routes du canyon",
      caption: "Des routes rectilignes traversent un bassin aride jusqu’aux grandes maisons de Chaco, où l’on boit du cacao des tropiques.",
    },
    "amer-ch-chimor": {
      title: "Des palais d’adobe",
      caption: "Depuis Chan Chan, les Chimús gouvernent un millier de kilomètres de côte désertique, tenus ensemble par des canaux.",
    },
    "amer-ch-guanahani": {
      title: "Trois navires",
      caption: "À l’aube du 12 octobre 1492, les Lucayens de Guanahani aperçoivent trois navires à l’ancre au-delà du récif.",
    },
  },
  arcs: {
    "amer-arc-galena": { label: "La pierre descend le Mississippi", cargo: ["galène", "silex", "stéatite"] },
    "amer-arc-basalt": { label: "Le basalte des monts Tuxtla", cargo: ["blocs de basalte"] },
    "amer-arc-jade": { label: "Le jade, du Motagua à La Venta", cargo: ["jade", "obsidienne", "cacao"] },
    "amer-arc-spondylus": { label: "Des coquillages des mers chaudes pour Chavín", cargo: ["spondyles", "conques"] },
    "amer-arc-orinoco": { label: "En pirogue de l’Orénoque aux îles", cargo: ["manioc", "poterie", "chiens"] },
    "amer-arc-hopewell": { label: "L’obsidienne, des Rocheuses à l’Ohio", cargo: ["obsidienne", "dents d’ours"] },
    "amer-arc-obsidian": {
      label: "De Teotihuacan au versant pacifique",
      cargo: ["obsidienne verte", "cacao", "jade", "plumes de quetzal"],
    },
    "amer-arc-entrada": { label: "La route de Siyaj K’ak’", cargo: ["propulseurs", "envoyés de Teotihuacan"] },
    "amer-arc-six-sky": { label: "Dame Six Ciel gagne Naranjo" },
    "amer-arc-wari-road": { label: "La route de Wari à Pikillacta", cargo: ["fonctionnaires", "bière de maïs", "étoffes"] },
    "amer-arc-llamas": {
      label: "Les caravanes de lamas de Tiwanaku",
      cargo: ["textiles", "tablettes à priser", "cuivre", "sel"],
    },
    "amer-arc-canoes": {
      label: "Les pirogues de mer autour du Yucatán",
      cargo: ["sel", "cacao", "cotonnades", "or"],
    },
    "amer-arc-macaws": { label: "Cacao et aras pour Chaco", cargo: ["cacao", "aras rouges", "grelots de cuivre"] },
    "amer-arc-whelk": {
      label: "Des coquillages du Golfe à Cahokia",
      cargo: ["coquilles de buccin", "dents de requin", "sel"],
    },
    "amer-arc-four-corners": { label: "De Mesa Verde au Rio Grande", cargo: ["familles", "semences de maïs"] },
    "amer-arc-taino": {
      label: "Les routes de pirogues des Taïnos",
      cargo: ["coton", "galettes de manioc", "haches de pierre", "alliage d’or"],
    },
    "amer-arc-topa-inca": { label: "L’armée inca descend sur le Chimor" },
    "amer-arc-columbus": { label: "Trois navires partis de Palos" },
  },
  territories: {
    "amer-terr-olmec": { name: "Cœur du pays olmèque" },
    "amer-terr-chavin": { name: "Aire du culte de Chavín" },
    "amer-terr-teotihuacan": { name: "Teotihuacan et son arrière-pays" },
    "amer-terr-maya": { name: "Cités-États mayas" },
    "amer-terr-wari": { name: "Aire de Wari" },
    "amer-terr-tiwanaku": { name: "Aire de Tiwanaku" },
    "amer-terr-cahokia": { name: "Cahokia et le monde mississippien" },
    "amer-terr-taino": { name: "Chefferies taïnos" },
    "amer-terr-chimor": { name: "Royaume du Chimor" },
  },
};
