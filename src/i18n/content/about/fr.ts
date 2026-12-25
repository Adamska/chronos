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
    {
      title: "Figurines, musique et voix",
      paragraphs: [
        "Les petits navires, les armées et les bâtiments ont été modélisés pour Chronos. Ils montrent le genre de chose qui se passe, pas son portrait : une galère vaut pour une flotte, un bourg fortifié pour toute ville de sa région et de son temps.",
        "La musique est improvisée par la page dans un mode qui évoque la région. Ce n’est pas une reconstitution. Les voix enregistrées sont des voix de synthèse.",
      ],
    },
    {
      title: "Vie privée",
      paragraphs: ["Chronos n’a ni compte, ni publicité, ni suivi des visites. Votre progression reste dans votre navigateur. Quand la page rencontre une erreur, elle envoie au site le message, la trace technique et l’adresse de la page, rien d’autre. Les images et les résumés viennent directement de Wikipédia, qui reçoit votre requête."],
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
    { name: "d3-celestial, Olaf Frohn", use: "Étoiles et figures des constellations", license: "BSD 3-Clause", url: "https://github.com/ofrohn/d3-celestial" },
    { name: "Wikipédia en français", use: "Noms français de la plupart des États", license: "CC BY-SA 4.0", url: "https://fr.wikipedia.org/" },
    { name: "Kokoro 82M", use: "Voix de synthèse des narrations enregistrées", license: "Apache 2.0", url: "https://huggingface.co/hexgrad/Kokoro-82M" },
    { name: "SIWIS French Speech Synthesis Database", use: "Enregistrements à l’origine de la voix française", license: "CC BY 4.0", url: "https://datashare.ed.ac.uk/handle/10283/2353" },
    { name: "Cormorant Garamond, EB Garamond, Instrument Sans", use: "Caractères typographiques", license: "SIL Open Font License 1.1", url: "https://fonts.google.com/" },
  ],
  coversTitle: "Couvertures des récits",
  coversNote: "Les couvertures sont recadrées. Chaque titre mène au fichier d’origine.",
  back: "Retour à Chronos",
};
