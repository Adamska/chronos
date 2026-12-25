import type { Locale } from "@/i18n/config";

export interface ReadingPath {
  readonly id: string;
  readonly title: Readonly<Record<Locale, string>>;
  readonly pitch: Readonly<Record<Locale, string>>;
  readonly stories: readonly string[];
}

export const READING_PATHS: readonly ReadingPath[] = [
  {
    id: "empires",
    title: { en: "How empires rise and break", fr: "Comment naissent et meurent les empires" },
    pitch: { en: "Four ways of holding a very large territory, and four ways of losing it.", fr: "Quatre façons de tenir un immense territoire, et quatre façons de le perdre." },
    stories: ["persian-empire", "roman-empire", "mongol-empire", "ottoman-empire"],
  },
  {
    id: "seas",
    title: { en: "People of the sea", fr: "Les peuples de la mer" },
    pitch: { en: "From outrigger canoes to galleons, how sailors read the winds and stars.", fr: "Des pirogues aux galions, comment les marins ont lu les vents et les étoiles." },
    stories: ["polynesian-voyaging", "vikings", "indian-ocean-world", "age-of-sail"],
  },
  {
    id: "ideas",
    title: { en: "Ideas that travelled", fr: "Les idées qui voyagent" },
    pitch: { en: "A digit, a sheet, a letter of lead: small things that changed every country they entered.", fr: "Un chiffre, une feuille, une lettre de plomb : de petites choses qui ont tout changé sur leur passage." },
    stories: ["thread-numerals", "thread-paper", "islamic-golden-age", "thread-printing"],
  },
  {
    id: "price",
    title: { en: "The price of the modern world", fr: "Le prix du monde moderne" },
    pitch: { en: "Who paid for sugar, silver and cotton, and how they fought back.", fr: "Qui a payé le sucre, l’argent et le coton, et comment ces peuples ont résisté." },
    stories: ["columbian-exchange", "slave-trades", "industrial-revolution", "decolonization"],
  },
  {
    id: "faiths",
    title: { en: "What people believed", fr: "Ce que les gens ont cru" },
    pitch: { en: "Monks, merchants and kings who carried a faith far from where it began.", fr: "Des moines, des marchands et des rois qui ont porté une foi loin de son lieu de naissance." },
    stories: ["buddhism", "ethiopia", "byzantium", "renaissance-reformations"],
  },
  {
    id: "neighbours",
    title: { en: "Living beside China", fr: "Vivre à côté de la Chine" },
    pitch: { en: "Three thousand years of borrowing, resisting and trading around one great neighbour.", fr: "Trois mille ans d’emprunts, de résistances et d’échanges autour d’un très grand voisin." },
    stories: ["imperial-china", "korea", "japan", "qing-china"],
  },
  {
    id: "freedom",
    title: { en: "Whose freedom?", fr: "La liberté de qui ?" },
    pitch: { en: "Independence for some, land taken from others, on two sides of the same ocean.", fr: "L’indépendance pour les uns, la terre prise aux autres, des deux côtés d’un même océan." },
    stories: ["american-independences", "american-west", "scramble-africa", "decolonization"],
  },
  {
    id: "roads",
    title: { en: "The long way round", fr: "Par le plus long chemin" },
    pitch: { en: "Four journeys so long that the travellers came home as different people.", fr: "Quatre voyages si longs que ceux qui en revenaient n’étaient plus les mêmes." },
    stories: ["silk-road", "journey-xuanzang", "journey-ibn-battuta", "journey-zheng-he"],
  },
];
