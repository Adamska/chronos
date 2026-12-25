import { type Locale, getActiveLocale } from "@/i18n/config";
import { localCityName } from "@/i18n/reference";
import type { CityRecord } from "@/types/atlas";

type Title = readonly [from: number, en: string, fr: string];

const TITLES: Readonly<Record<string, readonly Title[]>> = {
  istanbul: [[-660, "Byzantium", "Byzance"], [330, "Constantinople", "Constantinople"], [1930, "Istanbul", "Istanbul"]],
  xian: [[-1100, "Haojing", "Haojing"], [-202, "Chang’an", "Chang’an"], [1369, "Xi’an", "Xi’an"]],
  beijing: [[-1000, "Ji", "Ji"], [938, "Yanjing", "Yanjing"], [1153, "Zhongdu", "Zhongdu"], [1271, "Khanbaliq (Dadu)", "Khanbaliq (Dadu)"], [1368, "Beijing", "Pékin"]],
  nanjing: [[229, "Jiankang", "Jiankang"], [589, "Jinling", "Jinling"], [1368, "Nanjing", "Nankin"]],
  hangzhou: [[589, "Hangzhou", "Hangzhou"], [1129, "Lin’an", "Lin’an"], [1276, "Hangzhou", "Hangzhou"]],
  kaifeng: [[-364, "Daliang", "Daliang"], [907, "Bianjing", "Bianjing"], [1368, "Kaifeng", "Kaifeng"]],
  kyoto: [[794, "Heian-kyō", "Heian-kyō"], [1150, "Kyoto", "Kyoto"]],
  tokyo: [[1457, "Edo", "Edo"], [1868, "Tokyo", "Tokyo"]],
  nara: [[710, "Heijō-kyō", "Heijō-kyō"], [794, "Nara", "Nara"]],
  thebes: [[-2100, "Thebes", "Thèbes"], [700, "Luxor", "Louxor"]],
  pataliputra: [[-490, "Pataliputra", "Pataliputra"], [1541, "Patna", "Patna"]],
  ctesiphon: [[-300, "Seleucia", "Séleucie"], [120, "Ctesiphon", "Ctésiphon"]],
  cairo: [[641, "Fustat", "Fustat"], [969, "Cairo", "Le Caire"]],
  paris: [[-250, "Lutetia", "Lutèce"], [310, "Paris", "Paris"]],
  london: [[47, "Londinium", "Londinium"], [600, "Lundenwic", "Lundenwic"], [900, "London", "Londres"]],
  "mexico-city": [[1521, "Mexico City", "Mexico"]],
  "new-york": [[1624, "New Amsterdam", "La Nouvelle-Amsterdam"], [1664, "New York", "New York"]],
  guangzhou: [[-214, "Panyu", "Panyu"], [226, "Guangzhou", "Guangzhou"], [1550, "Canton", "Canton"], [1950, "Guangzhou", "Canton (Guangzhou)"]],
  kolkata: [[1690, "Calcutta", "Calcutta"], [2001, "Kolkata", "Calcutta"]],
  mumbai: [[1500, "Bombay", "Bombay"], [1995, "Mumbai", "Bombay"]],
  chennai: [[1639, "Madras", "Madras"], [1996, "Chennai", "Madras (Chennai)"]],
  vijayanagara: [[1336, "Vijayanagara", "Vijayanagar"]],
  cordoba: [[-169, "Corduba", "Corduba"], [711, "Córdoba", "Cordoue"]],
  jakarta: [[1527, "Jayakarta", "Jayakarta"], [1619, "Batavia", "Batavia"], [1942, "Jakarta", "Jakarta"]],
  hanoi: [[1010, "Thăng Long", "Thang Long"], [1831, "Hanoi", "Hanoï"]],
  yangon: [[1755, "Rangoon", "Rangoun"], [1989, "Yangon", "Rangoun"]],
  smyrna: [[-1000, "Smyrna", "Smyrne"], [1930, "İzmir", "Izmir"]],
  edirne: [[125, "Adrianople", "Andrinople"], [1361, "Edirne", "Edirne"]],
  bursa: [[-200, "Prusa", "Pruse"], [1326, "Bursa", "Bursa"]],
  jerusalem: [[-1000, "Jerusalem", "Jérusalem"], [135, "Aelia Capitolina", "Aelia Capitolina"], [324, "Jerusalem", "Jérusalem"]],
  "saint-petersburg": [[1703, "Saint Petersburg", "Saint-Pétersbourg"], [1914, "Petrograd", "Petrograd"], [1924, "Leningrad", "Léningrad"], [1991, "Saint Petersburg", "Saint-Pétersbourg"]],
  cologne: [[50, "Colonia Agrippina", "Colonia Agrippina"], [500, "Cologne", "Cologne"]],
  trier: [[-16, "Augusta Treverorum", "Augusta Treverorum"], [450, "Trier", "Trèves"]],
  lyon: [[-43, "Lugdunum", "Lugdunum"], [700, "Lyon", "Lyon"]],
  marseille: [[-600, "Massalia", "Massalia"], [-49, "Massilia", "Massilia"], [900, "Marseille", "Marseille"]],
  milan: [[-222, "Mediolanum", "Mediolanum"], [700, "Milan", "Milan"]],
  naples: [[-600, "Neapolis", "Néapolis"], [700, "Naples", "Naples"]],
  seville: [[-206, "Hispalis", "Hispalis"], [712, "Ishbiliya", "Ishbiliya"], [1248, "Seville", "Séville"]],
  lisbon: [[-200, "Olisipo", "Olisipo"], [714, "al-Ushbuna", "al-Ushbuna"], [1147, "Lisbon", "Lisbonne"]],
  budapest: [[90, "Aquincum", "Aquincum"], [1000, "Buda", "Bude"], [1873, "Budapest", "Budapest"]],
  kinshasa: [[1881, "Léopoldville", "Léopoldville"], [1966, "Kinshasa", "Kinshasa"]],
  dongola: [[500, "Dongola", "Dongola"]],
  wuhan: [[223, "Wuchang", "Wuchang"], [1927, "Wuhan", "Wuhan"]],
  seoul: [[1394, "Hanyang", "Hanyang"], [1910, "Keijō (Seoul)", "Keijō (Séoul)"], [1945, "Seoul", "Séoul"]],
  kaesong: [[919, "Gaegyeong", "Gaegyeong"], [1394, "Kaesong", "Kaesong"]],
  varanasi: [[-800, "Kashi", "Kashi"], [1000, "Varanasi", "Bénarès"]],
  ahmedabad: [[1411, "Ahmedabad", "Ahmedabad"]],
  tehran: [[1200, "Tehran", "Téhéran"]],
};

export function cityTitle(city: CityRecord, year: number, locale: Locale = getActiveLocale()): string {
  const titles = TITLES[city.id];
  const title = titles?.reduce((best, entry) => (entry[0] <= year ? entry : best), titles[0] as Title);
  return title ? title[locale === "fr" ? 2 : 1] : localCityName(city.id, city.name, locale);
}
