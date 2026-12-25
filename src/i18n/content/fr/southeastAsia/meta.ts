import type { CampaignMetaTranslation } from "@/i18n/contentTypes";

export const meta: CampaignMetaTranslation = {
  title: "Les royaumes d’Asie du Sud-Est",
  subtitle: "Temples, marées et ports de la mousson",
  summary:
    "Entre l’Inde et la Chine, des plaines fluviales et des détroits resserrés ont vu naître le Funan, Srivijaya, Angkor, Pagan, le Đại Việt, Majapahit et Malacca. Suivez les vents de mousson, les rizières et les navires d’épices pendant quatorze siècles, des premiers ports du delta du Mékong vers l’an 100 à l’attaque portugaise de Malacca en 1511.",
  keywords: [
    "asie du sud-est",
    "funan",
    "srivijaya",
    "angkor",
    "angkor vat",
    "empire khmer",
    "borobudur",
    "java",
    "pagan",
    "bagan",
    "dai viet",
    "viêt nam",
    "bach dang",
    "champa",
    "majapahit",
    "gajah mada",
    "malacca",
    "commerce des épices",
    "mousson",
    "albuquerque",
  ],
  chapters: {
    "sea-ch-oc-eo": {
      title: "Les premiers ports",
      caption: "Dans le delta du Mékong, canaux et ateliers accueillent les marins qui attendent le vent entre l’Inde et la Chine.",
    },
    "sea-ch-srivijaya": {
      title: "Les maîtres du détroit",
      caption: "Depuis un port fluvial de Sumatra, Srivijaya attire navires, péages et lettrés bouddhistes.",
    },
    "sea-ch-bach-dang": {
      title: "Des pieux et la marée",
      caption: "Ngô Quyền brise une flotte sur des pieux cachés\u00a0: le delta du fleuve Rouge sort d’une longue domination chinoise.",
    },
    "sea-ch-pagan": {
      title: "La plaine aux temples",
      caption: "Sur une boucle de l’Irrawaddy, les rois de Pagan unissent une vallée et commencent à couvrir une plaine de sanctuaires.",
    },
    "sea-ch-angkor": {
      title: "Des tours au-dessus de l’eau",
      caption: "Nourrie par les canaux et les crues, Angkor élève les cinq tours de son plus grand temple.",
    },
    "sea-ch-majapahit": {
      title: "Né d’une ruse",
      caption: "Raden Wijaya retourne à son profit une expédition mongole, et Majapahit grandit dans les rizières de Java.",
    },
    "sea-ch-malacca": {
      title: "Le port de tous les vents",
      caption: "À la rencontre de deux moussons, Malacca devient le marché de l’océan Indien et de la mer de Chine.",
    },
    "sea-ch-1511": {
      title: "L’attaque portugaise",
      caption: "Les canons d’Albuquerque prennent la ville, et les marchands du détroit cherchent d’autres ports.",
    },
  },
  arcs: {
    "sea-arc-india-oc-eo": {
      label: "De l’Inde à Óc Eo par l’isthme",
      cargo: ["perles de verre", "or", "textes sanskrits"],
    },
    "sea-arc-wu-envoys": { label: "Les envoyés de Wu font voile vers le Funan", cargo: ["envoyés", "soie"] },
    "sea-arc-yijing": { label: "Yijing navigue de Canton à Srivijaya", cargo: ["moines", "textes bouddhiques"] },
    "sea-arc-strait": {
      label: "La route de Srivijaya par le détroit",
      cargo: ["camphre", "benjoin", "céramiques"],
    },
    "sea-arc-belitung": {
      label: "Le dernier voyage du navire de Belitung",
      cargo: ["bols de Changsha", "or", "anis étoilé"],
    },
    "sea-arc-southern-han": { label: "La flotte des Han du Sud entre dans le delta", cargo: ["navires de guerre"] },
    "sea-arc-chola": { label: "La flotte chola depuis Nagapattinam", cargo: ["soldats", "éléphants"] },
    "sea-arc-thaton": {
      label: "La campagne d’Anawrahta vers Thaton",
      cargo: ["écritures sacrées", "moines", "artisans"],
    },
    "sea-arc-cham-fleet": { label: "La flotte cham atteint Angkor", cargo: ["pirogues de guerre"] },
    "sea-arc-khmer-road": { label: "La route royale d’Angkor à Phimai", cargo: ["riz", "sel", "pèlerins"] },
    "sea-arc-yuan-dai-viet": {
      label: "La flotte des Yuan et sa retraite fatale",
      cargo: ["navires de guerre", "grain"],
    },
    "sea-arc-yuan-java": { label: "L’armada des Yuan fait voile vers Java", cargo: ["soldats", "chevaux"] },
    "sea-arc-spice": {
      label: "Muscade et girofle vers Java oriental",
      cargo: ["clous de girofle", "noix de muscade", "macis"],
    },
    "sea-arc-java-malacca": {
      label: "Les jonques javanaises vers Malacca",
      cargo: ["riz", "clous de girofle", "noix de muscade"],
    },
    "sea-arc-gujarat": {
      label: "Les navires du Gujarat vers Malacca",
      cargo: ["cotonnades", "opium", "savoir islamique"],
    },
    "sea-arc-ayutthaya": { label: "La marche d’Ayutthaya sur Angkor" },
    "sea-arc-le-champa": { label: "La flotte de Lê Thánh Tông descend vers le sud", cargo: ["canons", "soldats"] },
    "sea-arc-albuquerque": { label: "Albuquerque part de Cochin", cargo: ["canons de marine", "soldats"] },
  },
  territories: {
    "sea-terr-funan": { name: "Le Funan" },
    "sea-terr-champa": { name: "Le Champa" },
    "sea-terr-srivijaya": { name: "Sphère d’influence de Srivijaya" },
    "sea-terr-pagan": { name: "Royaume de Pagan" },
    "sea-terr-khmer": { name: "Empire khmer" },
    "sea-terr-dai-viet": { name: "Le Đại Việt" },
    "sea-terr-sukhothai": { name: "Sukhothaï" },
    "sea-terr-majapahit": { name: "Le cœur de Majapahit, à Java et à Bali" },
    "sea-terr-malacca": { name: "Sultanat de Malacca" },
  },
};
