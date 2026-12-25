import type { AboutContent } from "@/i18n/content/about/types";

export const aboutEn: AboutContent = {
  title: "Sources and method",
  lede: "Chronos draws history on a globe. A map always looks more certain than the evidence behind it, so this page says where each layer comes from and how far to trust it.",
  sections: [
    {
      title: "What the borders mean",
      paragraphs: [
        "State borders come from Cliopatria, a research dataset covering 3400 BCE to today. Before the modern era a border was rarely a line: power faded with distance, and two rulers often claimed the same valley. Read an ancient outline as an area of influence.",
        "Land without a colour was not empty. It means that the dataset records no state there at that date, which is common for nomadic, village and island societies.",
        "The territories shown inside the stories use the same data where it exists, softened at the edges. A few small ones, such as the Haudenosaunee lands or the hill towns, were outlined for the story and only show rough extent.",
      ],
    },
    {
      title: "Religions and languages",
      paragraphs: [
        "These two maps are approximations. Each modern country takes the colour of the religion or language family of most of its people at the chosen date. Minorities, mixed regions and older boundaries do not appear.",
      ],
    },
    {
      title: "Population",
      paragraphs: ["Density comes from HYDE 3.2, a model that spreads population estimates over the land. Figures before 1700 are reconstructions, and specialists disagree on some of them by a factor of two or more."],
    },
    {
      title: "Routes and journeys",
      paragraphs: ["Trade routes, campaigns and lives are drawn between documented places. The line between two places is an illustration: the exact road or sea lane is usually unknown."],
    },
    {
      title: "The stories",
      paragraphs: [
        "The narration, event notes and dates were written for Chronos from standard references, and each event links to a Wikipedia article so that you can check it and read further. No historian has reviewed the texts yet.",
        "Early dates can be off by years or decades. When sources disagree, the story uses the date most often given.",
      ],
    },
    {
      title: "Figures and music",
      paragraphs: [
        "The small ships, armies and buildings were modelled for Chronos. They show the kind of thing that happened, not a portrait of it: a galley stands for a fleet, a walled town for any city of its region and time.",
        "Each model is chosen for its place and date, but there are only about two hundred of them. A costume, a weapon or a roof may therefore come from a neighbouring century or a related people. The figures are drawn hundreds of times too large, and how many you see says nothing about real numbers.",
        "The music is improvised by the page in a mode that evokes the region. It is not a reconstruction.",
      ],
    },
    {
      title: "Privacy",
      paragraphs: ["Chronos has no account, no advertising and no visitor tracking. Your progress stays in your browser. When the page meets an error, it sends the message, the technical trace and the page address to the site, and nothing else. Pictures and summaries come directly from Wikipedia, which receives your request."],
    },
  ],
  sourcesTitle: "Data and artwork",
  sources: [
    { name: "Natural Earth", use: "Painted relief, coastlines, rivers, lakes and country outlines", license: "Public domain", url: "https://www.naturalearthdata.com/" },
    { name: "Natural Earth, first-level regions", use: "Regions of the religion and language maps", license: "Public domain", url: "https://www.naturalearthdata.com/downloads/10m-cultural-vectors/" },
    { name: "NOAA ETOPO 2022", use: "Ocean depth and elevation", license: "Public domain", url: "https://www.ncei.noaa.gov/products/etopo-global-relief-model" },
    { name: "Cliopatria, Seshat Global History Databank", use: "Historical state borders", license: "CC BY 4.0", url: "https://doi.org/10.1038/s41597-025-04516-9" },
    { name: "HYDE 3.2, Klein Goldewijk and colleagues", use: "Population density", license: "CC BY 3.0", url: "https://doi.org/10.5194/essd-9-927-2017" },
    { name: "Wikipedia", use: "Pictures and summaries shown in the stories and event notes", license: "CC BY-SA 4.0 for text; see each picture", url: "https://en.wikipedia.org/" },
    { name: "Meredith Reba, Femke Reitsma, Karen Seto, 2016", use: "Population of historical cities, from Chandler and Modelski", license: "CC BY 4.0", url: "https://doi.org/10.1038/sdata.2016.34" },
    { name: "Wikimedia Commons and its museums", use: "Paintings, engravings and objects shown at each step, old maps", license: "Public domain, CC0 or CC BY only", url: "https://commons.wikimedia.org/" },
    { name: "Wellcome Collection", use: "Museum pieces and prints shown at some steps", license: "Public domain, CC0 or CC BY 4.0", url: "https://wellcomecollection.org/" },
    { name: "Cleveland Museum of Art", use: "Museum pieces and prints shown at some steps", license: "CC0", url: "https://www.clevelandart.org/open-access" },
    { name: "Lucide", use: "Symbols on the map", license: "ISC", url: "https://lucide.dev/" },
    { name: "d3-celestial, Olaf Frohn", use: "Stars and constellation figures", license: "BSD 3-Clause", url: "https://github.com/ofrohn/d3-celestial" },
    { name: "French Wikipedia", use: "French names of most states", license: "CC BY-SA 4.0", url: "https://fr.wikipedia.org/" },
    { name: "Cormorant Garamond, EB Garamond, Instrument Sans", use: "Typefaces", license: "SIL Open Font License 1.1", url: "https://fonts.google.com/" },
  ],
  platesTitle: "Plates of the miniatures",
  plates: [
    { id: "monuments", title: "Plate I. Buildings", names: "Pyramids, ziggurat, Greek temple, Colosseum, Petra. Hagia Sophia, Angkor, Lalibela, Taj Mahal, Saint Basil. Himeji, Potala, Great Zimbabwe, stepped pyramid, Eiffel Tower." },
    { id: "ships", title: "Plate II. Ships", names: "Galley, longship, dhow, junk, outrigger canoe. Carrack, frigate, clipper, steamer, battleship." },
    { id: "peoples", title: "Plate III. People", names: "Phalanx, legion, steppe riders, knights, samurai. Mandekalu, jaguar warriors, Zulu regiment, janissaries, caravan. Monks, farmers, scribes, war elephants, trench soldiers." },
  ],
  oldMapsTitle: "Old maps laid on the globe",
  coversTitle: "Story covers",
  coversNote: "Covers are cropped. Each title links to the original file.",
  back: "Back to Chronos",
};
