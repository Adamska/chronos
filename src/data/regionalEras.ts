import type { Locale } from "@/i18n/config";
import type { LonLat } from "@/types/chronicle";

export interface NamedEra {
  readonly start: number;
  readonly end: number;
  readonly name: Readonly<Record<Locale, string>>;
}

type Band = readonly [until: number, en: string, fr: string];

const START = -3500;
const eras = (...bands: readonly Band[]): readonly NamedEra[] => bands.map(([end, en, fr], index) => ({ start: bands[index - 1]?.[0] ?? START, end, name: { en, fr } }));

const ERAS = {
  europe: eras([-800, "Bronze Age", "Âge du bronze"], [-50, "Iron Age", "Âge du fer"], [476, "Roman era", "Époque romaine"], [1450, "Middle Ages", "Moyen Âge"], [1789, "Early modern", "Temps modernes"], [1914, "Industry", "Industrie"], [2030, "Contemporary", "Contemporain"]),
  nearEast: eras([-2000, "First cities", "Premières cités"], [-550, "Babylon and Assyria", "Babylone et Assyrie"], [-330, "Persians", "Perses"], [636, "Greeks to Sasanians", "Des Grecs aux Sassanides"], [1258, "Caliphates", "Califats"], [1500, "Mongols and Mamluks", "Mongols et Mamelouks"], [1918, "Ottomans and Safavids", "Ottomans et Safavides"], [2030, "Contemporary", "Contemporain"]),
  egypt: eras([-2100, "Old Kingdom", "Ancien Empire"], [-1550, "Middle Kingdom", "Moyen Empire"], [-1070, "New Kingdom", "Nouvel Empire"], [-332, "Late period", "Basse époque"], [641, "Greeks and Romans", "Grecs et Romains"], [1517, "Islamic Egypt", "Égypte islamique"], [1882, "Ottoman Egypt", "Égypte ottomane"], [2030, "Contemporary", "Contemporain"]),
  india: eras([-1900, "Indus cities", "Cités de l’Indus"], [-600, "Vedic age", "Époque védique"], [-185, "Mauryas", "Maurya"], [550, "Kushans and Guptas", "Kouchans et Gupta"], [1206, "Regional kingdoms", "Royaumes régionaux"], [1526, "Delhi Sultanate", "Sultanat de Delhi"], [1757, "Mughals", "Moghols"], [1947, "British rule", "Domination britannique"], [2030, "Independence", "Indépendance"]),
  china: eras([-1600, "First cultures", "Premières cultures"], [-1046, "Shang", "Shang"], [-221, "Zhou", "Zhou"], [220, "Qin and Han", "Qin et Han"], [589, "Division", "Divisions"], [907, "Sui and Tang", "Sui et Tang"], [1279, "Song", "Song"], [1368, "Yuan", "Yuan"], [1644, "Ming", "Ming"], [1912, "Qing", "Qing"], [2030, "Republics", "Républiques"]),
  japan: eras([-300, "Jōmon", "Jōmon"], [250, "Yayoi", "Yayoi"], [710, "Kofun and Asuka", "Kofun et Asuka"], [1185, "Nara and Heian", "Nara et Heian"], [1573, "Kamakura and Muromachi", "Kamakura et Muromachi"], [1868, "Edo", "Edo"], [1945, "Empire", "Empire"], [2030, "Contemporary", "Contemporain"]),
  korea: eras([-108, "Gojoseon", "Gojoseon"], [668, "Three Kingdoms", "Trois Royaumes"], [935, "Unified Silla", "Silla unifié"], [1392, "Goryeo", "Goryeo"], [1910, "Joseon", "Joseon"], [1945, "Japanese rule", "Domination japonaise"], [2030, "Two Koreas", "Deux Corées"]),
  southeast: eras([-500, "First rice farmers", "Premiers riziculteurs"], [800, "Trading ports", "Ports marchands"], [1430, "Angkor and Srivijaya", "Angkor et Srivijaya"], [1800, "Sultanates and companies", "Sultanats et compagnies"], [1945, "Colonial rule", "Domination coloniale"], [2030, "Independence", "Indépendances"]),
  africa: eras([-1000, "Herders and farmers", "Éleveurs et agriculteurs"], [500, "Iron and Aksum", "Le fer et Aksoum"], [1450, "Ghana, Mali, Great Zimbabwe", "Ghana, Mali, Grand Zimbabwe"], [1870, "Kingdoms and slave trades", "Royaumes et traites"], [1960, "Colonial rule", "Domination coloniale"], [2030, "Independence", "Indépendances"]),
  mesoamerica: eras([-1200, "First villages", "Premiers villages"], [150, "Olmecs", "Olmèques"], [900, "Classic: Maya, Teotihuacan", "Classique : Mayas, Teotihuacan"], [1521, "Toltecs and Aztecs", "Toltèques et Aztèques"], [1821, "New Spain", "Nouvelle-Espagne"], [2030, "Independence", "Indépendances"]),
  andes: eras([-1200, "Caral", "Caral"], [-200, "Chavín", "Chavín"], [600, "Nazca and Moche", "Nazca et Moche"], [1000, "Wari and Tiwanaku", "Wari et Tiwanaku"], [1430, "Chimú", "Chimú"], [1533, "Incas", "Incas"], [1824, "Spanish Peru", "Pérou espagnol"], [2030, "Republics", "Républiques"]),
  northAmerica: eras([-1000, "Archaic hunters", "Chasseurs archaïques"], [900, "Mound builders", "Bâtisseurs de tertres"], [1600, "Cahokia and Pueblos", "Cahokia et Pueblos"], [1776, "Colonies", "Colonies"], [1890, "Westward expansion", "Expansion vers l’ouest"], [2030, "Contemporary", "Contemporain"]),
  steppe: eras([-800, "Bronze herders", "Pasteurs du bronze"], [370, "Scythians and Xiongnu", "Scythes et Xiongnu"], [1206, "Huns and Turks", "Huns et Turcs"], [1500, "Mongol empires", "Empires mongols"], [1917, "Khanates and Russia", "Khanats et Russie"], [2030, "Contemporary", "Contemporain"]),
  pacific: eras([-1300, "First Australians", "Premiers Australiens"], [0, "Lapita", "Lapita"], [1250, "Great voyages", "Grandes traversées"], [1770, "Island chiefdoms", "Chefferies des îles"], [1945, "Colonial rule", "Domination coloniale"], [2030, "Contemporary", "Contemporain"]),
} as const satisfies Record<string, readonly NamedEra[]>;

export type EraRegion = keyof typeof ERAS;

type Box = readonly [region: EraRegion, west: number, south: number, east: number, north: number];

const BOXES: readonly Box[] = [
  ["egypt", 24, 20, 36, 31.8],
  ["korea", 124, 33, 130.5, 43],
  ["japan", 129, 28, 150, 46],
  ["nearEast", 27, 12, 63, 42],
  ["india", 63, 4, 90, 34],
  ["southeast", 90, -11, 129, 22],
  ["china", 90, 18, 129, 42],
  ["steppe", 44, 42, 180, 78],
  ["africa", -20, -36, 52, 30],
  ["mesoamerica", -112, 8, -60, 25],
  ["andes", -92, -58, -34, 8],
  ["northAmerica", -170, 25, -52, 84],
  ["europe", -26, 30, 44, 74],
];

export function eraRegionAt([lon, lat]: LonLat): EraRegion {
  return BOXES.find(([, west, south, east, north]) => lon >= west && lon <= east && lat >= south && lat <= north)?.[0] ?? "pacific";
}

export const erasOf = (region: EraRegion): readonly NamedEra[] => ERAS[region];

export const eraNameAt = (region: EraRegion, year: number, locale: Locale): string => erasOf(region).find((era) => year < era.end)?.name[locale] ?? "";
