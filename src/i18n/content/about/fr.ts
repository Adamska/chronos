import type { AboutContent } from "@/i18n/content/about/types";

export const aboutFr: AboutContent = {
  title: "Sources et méthode",
  lede: "Chronos dessine l’histoire sur un globe. Une carte paraît toujours plus sûre que les preuves sur lesquelles elle repose. Cette page indique donc d’où vient chaque couche et jusqu’où s’y fier.",
  sections: [
    {
      title: "Ce que disent les frontières",
      paragraphs: [
        "Les frontières des États viennent de Cliopatria, un jeu de données de recherche qui va de 3400 av. J.-C. à aujourd’hui. Avant l’époque contemporaine, une frontière était rarement une ligne : le pouvoir s’affaiblissait avec la distance et deux souverains revendiquaient souvent la même vallée. Un contour ancien se lit comme une zone d’influence.",
        "Une terre sans couleur n’était pas vide. Elle signifie que les données n’y recensent aucun État à cette date, ce qui est courant pour les sociétés nomades, villageoises ou insulaires.",
        "Les territoires montrés dans les récits sont des dessins simplifiés, faits pour le récit. Ils indiquent l’ampleur et la direction d’un changement, pas un tracé relevé sur le terrain.",
      ],
    },
    {
      title: "Religions et langues",
      paragraphs: [
        "Ces deux cartes sont des approximations. Chaque pays actuel prend la couleur de la religion ou de la famille de langues majoritaire à la date choisie. Les minorités, les régions mixtes et les limites anciennes n’apparaissent pas.",
      ],
    },
    {
      title: "Population",
      paragraphs: ["La densité vient de HYDE 3.2, un modèle qui répartit des estimations de population sur les terres. Les chiffres antérieurs à 1700 sont des reconstitutions, et les spécialistes divergent parfois du simple au double, voire davantage."],
    },
    {
      title: "Routes et parcours",
      paragraphs: ["Les routes commerciales, les campagnes et les vies sont tracées entre des lieux attestés. La ligne qui relie deux lieux est une illustration : la route ou la voie maritime exacte est le plus souvent inconnue."],
    },
    {
      title: "Les récits",
      paragraphs: [
        "La narration, les notices et les dates ont été rédigées pour Chronos à partir d’ouvrages de référence. Chaque événement renvoie à un article de Wikipédia, pour vérifier et aller plus loin. Aucun historien n’a encore relu ces textes.",
        "Les dates anciennes peuvent être fausses de quelques années ou de quelques décennies. Quand les sources divergent, le récit retient la date la plus souvent donnée.",
      ],
    },
  ],
  sourcesTitle: "Données et images",
  sources: [
    { name: "Natural Earth", use: "Relief peint, côtes, fleuves, lacs et contours des pays", license: "Domaine public", url: "https://www.naturalearthdata.com/" },
    { name: "NOAA ETOPO 2022", use: "Profondeur des océans et altitude", license: "Domaine public", url: "https://www.ncei.noaa.gov/products/etopo-global-relief-model" },
    { name: "Cliopatria, Seshat Global History Databank", use: "Frontières historiques des États", license: "CC BY 4.0", url: "https://doi.org/10.1038/s41597-025-04516-9" },
    { name: "HYDE 3.2, Klein Goldewijk et collègues", use: "Densité de population", license: "CC BY 3.0", url: "https://doi.org/10.5194/essd-9-927-2017" },
    { name: "Wikipédia", use: "Images et résumés des récits et des notices", license: "CC BY-SA 4.0 pour le texte ; variable selon l’image", url: "https://fr.wikipedia.org/" },
    { name: "Lucide", use: "Pictogrammes de la carte", license: "ISC", url: "https://lucide.dev/" },
  ],
  coversTitle: "Couvertures des récits",
  coversNote: "Les couvertures sont recadrées. Chaque titre mène au fichier d’origine.",
  back: "Retour à Chronos",
};
