import type { Locale } from "@/i18n/config";
import type { LonLat } from "@/types/chronicle";

type Text = Readonly<Record<Locale, string>>;

export interface OldMap {
  readonly id: string;
  readonly year: number;
  readonly title: Text;
  readonly note: Text;
  readonly at: LonLat;
  readonly reach: number;
  readonly page: string;
  readonly steps: readonly string[];
}

const commons = (file: string): string => `https://commons.wikimedia.org/wiki/File:${file}`;

export const OLD_MAPS: readonly OldMap[] = [
  {
    id: "ptolemy",
    year: 1482,
    title: { en: "Ptolemy, printed at Ulm", fr: "Ptolémée, imprimé à Ulm" },
    note: {
      en: "Written in Alexandria around 150 CE, drawn again thirteen centuries later. The Indian Ocean is a closed lake, India hardly juts out, and Sri Lanka is enormous.",
      fr: "Écrit à Alexandrie vers 150, redessiné treize siècles plus tard. L’océan Indien est un lac fermé, l’Inde avance à peine et le Sri Lanka est immense.",
    },
    at: [52, 26],
    reach: 46,
    page: commons("Claudius_Ptolemy-_The_World.jpg"),
    steps: ["io-step-periplus", "greek-step-alexandria", "bantu-step-periplus"],
  },
  {
    id: "idrisi",
    year: 1154,
    title: { en: "Al-Idrisi, for the king of Sicily", fr: "Al-Idrisi, pour le roi de Sicile" },
    note: {
      en: "Made in Palermo from the reports of travellers, after fifteen years of work. The original has south at the top; it is turned here to fit the globe. This copy was assembled in 1927.",
      fr: "Dressée à Palerme d’après les récits de voyageurs, après quinze ans de travail. L’original place le sud en haut ; il est ici retourné pour épouser le globe. Cette copie a été assemblée en 1927.",
    },
    at: [48, 28],
    reach: 46,
    page: commons("TabulaRogeriana.jpg"),
    steps: ["iga-step-palermo"],
  },
  {
    id: "catalan",
    year: 1375,
    title: { en: "The Catalan Atlas", fr: "L’Atlas catalan" },
    note: {
      en: "Made in Majorca, probably by Abraham Cresques, a Jewish mapmaker. Mansa Musa holds out a gold disc south of the Sahara, and Marco Polo’s caravan crosses Asia.",
      fr: "Réalisé à Majorque, sans doute par le cartographe juif Abraham Cresques. Mansa Moussa tend un disque d’or au sud du Sahara, et la caravane de Marco Polo traverse l’Asie.",
    },
    at: [45, 31],
    reach: 46,
    page: commons("1375_Atlas_Catalan_Abraham_Cresques.jpg"),
    steps: ["sahel-step-atlas", "silk-step-polo"],
  },
  {
    id: "framauro",
    year: 1450,
    title: { en: "Fra Mauro, a monk of Venice", fr: "Fra Mauro, moine de Venise" },
    note: {
      en: "Drawn on an island in the lagoon by a monk who questioned travellers. Africa can be sailed around, forty years before a European ship did it.",
      fr: "Dessinée sur une île de la lagune par un moine qui interrogeait les voyageurs. On peut contourner l’Afrique par la mer, quarante ans avant qu’un navire européen ne le fasse.",
    },
    at: [50, 20],
    reach: 52,
    page: commons("FraMauroDetailedMap.jpg"),
    steps: ["sail-step-cape", "io-step-malacca"],
  },
  {
    id: "ortelius",
    year: 1570,
    title: { en: "Ortelius, the first modern atlas", fr: "Ortelius, le premier atlas moderne" },
    note: {
      en: "Published in Antwerp. South America has a bulge that does not exist, and a huge southern continent fills what nobody had seen.",
      fr: "Publié à Anvers. L’Amérique du Sud porte une bosse qui n’existe pas, et un immense continent austral remplit ce que personne n’avait vu.",
    },
    at: [-45, 8],
    reach: 66,
    page: commons("OrteliusWorldMap1570.jpg"),
    steps: ["sail-step-galleon", "silver-step-one-world", "cx-step-new-foods"],
  },
  {
    id: "kunyu",
    year: 1602,
    title: { en: "Matteo Ricci and Li Zhizao, Beijing", fr: "Matteo Ricci et Li Zhizao, Pékin" },
    note: {
      en: "The oldest surviving Chinese map to show the Americas, by an Italian Jesuit and a Chinese scholar. China sits near the centre. This is a copy made in Japan.",
      fr: "La plus ancienne carte chinoise conservée où figure l’Amérique, par un jésuite italien et un lettré chinois. La Chine est près du centre. Il s’agit ici d’une copie japonaise.",
    },
    at: [118, 22],
    reach: 66,
    page: commons("Kunyu_Wanguo_Quantu_(%E5%9D%A4%E8%BC%BF%E8%90%AC%E5%9C%8B%E5%85%A8%E5%9C%96).jpg"),
    steps: ["silver-step-single-whip"],
  },
];

export const oldMapUrl = (id: string): string => `/oldmaps/${id}.webp`;

export const oldMapFor = (stepId: string): OldMap | undefined => OLD_MAPS.find((map) => map.steps.includes(stepId));
