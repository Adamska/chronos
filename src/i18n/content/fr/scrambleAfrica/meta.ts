import type { CampaignMetaTranslation } from "@/i18n/contentTypes";

export const meta: CampaignMetaTranslation = {
  title: "Le partage de l’Afrique",
  subtitle: "Quarante-cinq ans, vus des royaumes envahis",
  summary:
    "En 1870, les Européens tiennent un dixième environ de l’Afrique, surtout le long des côtes. En 1914, ils la revendiquent presque entière. Entre ces deux dates, les régiments zoulous, les armuriers de Samori, la reine mère d’Ejisu, les éleveurs hereros et les paysans du Matumbi ont combattu, négocié, migré ou enduré. Ce récit les suit, avec les frontières qui sont restées.",
  keywords: [
    "partage de l’afrique",
    "colonisation",
    "conférence de berlin",
    "léopold ii",
    "état indépendant du congo",
    "canal de suez",
    "zoulous",
    "isandhlwana",
    "cetshwayo",
    "samori touré",
    "mitrailleuse maxim",
    "omdourman",
    "fachoda",
    "ashanti",
    "yaa asantewaa",
    "herero",
    "nama",
    "génocide",
    "maji-maji",
    "frontières",
  ],
  chapters: {
    "scramble-ch-suez": {
      title: "Le canal",
      caption: "Une entaille dans le sable fait de l’Égypte la charnière entre l’Europe et l’Asie.",
    },
    "scramble-ch-isandlwana": {
      title: "Isandhlwana",
      caption: "Des régiments zoulous détruisent un camp britannique, et la Grande-Bretagne revient en force.",
    },
    "scramble-ch-berlin": {
      title: "Les règles de la course",
      caption: "Quatorze États s’entendent sur la façon de revendiquer l’Afrique, sans un Africain dans la salle.",
    },
    "scramble-ch-samori": {
      title: "La guerre de Samori",
      caption: "Un État recule vers l’est avec ses familles, ses troupeaux et ses armuriers.",
    },
    "scramble-ch-kumasi": {
      title: "Le Siège d’or",
      caption: "Les Ashantis perdent leur roi, mais pas le siège qui abrite l’âme de leur nation.",
    },
    "scramble-ch-omdurman": {
      title: "Le Nil",
      caption: "Les mitrailleuses mettent fin à l’État mahdiste, puis deux empires se font face à Fachoda.",
    },
    "scramble-ch-rubber": {
      title: "Le caoutchouc rouge",
      caption: "Dans le Congo de Léopold, des villages paient de leur vie les pneus de l’Europe.",
    },
    "scramble-ch-herero": {
      title: "L’Omaheke",
      caption: "Les troupes allemandes poussent les Hereros dans le désert\u00a0: le premier génocide du siècle.",
    },
    "scramble-ch-map": {
      title: "Les lignes qui sont restées",
      caption: "Des frontières fixées dans de lointains bureaux survivront aux empires qui les ont tracées.",
    },
  },
  arcs: {
    "scramble-arc-suez": { label: "La nouvelle route des Indes", cargo: ["charbon", "coton", "thé", "soldats"] },
    "scramble-arc-zulu": { label: "Chelmsford envahit le Zoulouland", cargo: ["tuniques rouges", "chars à bœufs"] },
    "scramble-arc-egypt": { label: "Les Britanniques entrent en Égypte par le canal", cargo: ["infanterie", "artillerie"] },
    "scramble-arc-congo": { label: "Les vapeurs de Stanley sur le Congo", cargo: ["traités à signer", "tissus", "vapeurs en pièces"] },
    "scramble-arc-samori": { label: "Samori déplace son État vers l’est", cargo: ["familles", "troupeaux", "armuriers"] },
    "scramble-arc-matabele": { label: "La colonne de la compagnie vers Bulawayo", cargo: ["mitrailleuses Maxim", "chariots"] },
    "scramble-arc-kumasi": { label: "La route de Kumasi", cargo: ["porteurs", "soldats haoussas"] },
    "scramble-arc-prempeh": { label: "L’exil de Prempeh aux Seychelles" },
    "scramble-arc-kitchener": { label: "Kitchener suit le Nil", cargo: ["rails", "canonnières", "obus"] },
    "scramble-arc-marchand": { label: "Marchand traverse l’Afrique", cargo: ["tirailleurs sénégalais", "un vapeur démonté"] },
    "scramble-arc-railway": { label: "Le chemin de fer de Mombasa", cargo: ["ouvriers indiens", "rails", "coton"] },
    "scramble-arc-rubber": { label: "Le caoutchouc du Congo part pour Anvers", cargo: ["caoutchouc", "ivoire"] },
    "scramble-arc-omaheke": { label: "Les Hereros fuient à travers l’Omaheke", cargo: ["familles", "le dernier bétail"] },
    "scramble-arc-maji": { label: "L’eau sacrée gagne le sud", cargo: ["eau", "messages", "millet"] },
  },
  territories: {
    "scramble-terr-zulu": { name: "Royaume zoulou" },
    "scramble-terr-wassoulou": { name: "État du Wassoulou de Samori" },
    "scramble-terr-asante": { name: "Royaume ashanti" },
    "scramble-terr-mahdist": { name: "État mahdiste" },
    "scramble-terr-congo": { name: "État indépendant du Congo" },
    "scramble-terr-southwest": { name: "Sud-Ouest africain allemand" },
    "scramble-terr-east-africa": { name: "Afrique orientale allemande" },
    "scramble-terr-sokoto": { name: "Califat de Sokoto" },
  },
};
