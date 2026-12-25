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
];
