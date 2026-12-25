import type { GeoArc, LonLat } from "@/types/chronicle";

export interface Spread extends GeoArc {
  readonly names: { readonly en: string; readonly fr: string };
}

const spread = (id: string, en: string, fr: string, startYear: number, endYear: number, ...path: readonly LonLat[]): Spread => ({
  id,
  label: en,
  names: { en, fr },
  kind: "migration",
  layer: "science",
  path,
  startYear,
  endYear,
  intensity: 0.9,
});

export const LANGUAGE_SPREADS: readonly Spread[] = [
  spread("lang-indo-european-west", "Indo-European speakers move into Europe", "Les langues indo-européennes gagnent l'Europe", -3000, -1800, [45, 48], [34, 48.5], [24, 49.5], [14, 50.5], [4, 49]),
  spread("lang-indo-iranian", "Indo-Iranian speakers move south", "Les langues indo-iraniennes descendent vers le sud", -2000, -900, [60, 53], [64, 45], [65, 38], [66, 32], [74, 30], [80, 27]),
  spread("lang-austronesian-south", "Austronesian voyages", "Les voyages austronésiens", -2500, -900, [121, 23.5], [122, 17], [124, 9], [125, 1], [134, -2], [147, -4], [160, -9], [178, -17]),
  spread("lang-austronesian-west", "Austronesian speakers reach Madagascar", "Des Austronésiens atteignent Madagascar", 300, 900, [115, -3], [106, -8], [90, -7], [70, -8], [55, -12], [49.5, -16]),
  spread("lang-bantu-west", "Bantu expansion, western stream", "Expansion bantoue, courant occidental", -1500, 400, [10.5, 6], [12, 2], [13, -4], [15, -11], [17.5, -17]),
  spread("lang-bantu-east", "Bantu expansion, eastern stream", "Expansion bantoue, courant oriental", -1000, 700, [10.5, 6], [20, 4], [30, -1], [33, -9], [32, -18], [30, -27]),
  spread("lang-arabic-west", "Arabic spreads across North Africa", "L'arabe se répand en Afrique du Nord", 640, 1300, [39.5, 24], [35, 30.5], [31, 30], [20.5, 31], [10, 34.5], [-1, 34], [-6, 34]),
  spread("lang-slavic-south", "Slavic speakers settle the Balkans", "Les langues slaves gagnent les Balkans", 500, 800, [27, 51], [24, 48], [21.5, 45], [22, 41]),
  spread("lang-slavic-east", "Slavic speakers move north-east", "Les langues slaves montent vers le nord-est", 600, 1200, [28, 51], [32, 55], [38, 57], [44, 57.5]),
  spread("lang-germanic-britain", "Angles and Saxons cross to Britain", "Angles et Saxons passent en Bretagne", 430, 650, [9.4, 54.3], [6, 53.8], [2.5, 53], [0, 52.3]),
  spread("lang-turkic", "Turkic languages move west", "Les langues turques avancent vers l'ouest", 550, 1300, [100, 47], [82, 46.5], [66, 43], [58, 37.5], [48, 37.5], [36, 39.3]),
  spread("lang-han-south", "Chinese settlers move south", "Les colons chinois descendent vers le sud", -200, 1200, [112, 34.5], [113, 30], [113, 26], [113.5, 23.2]),
  spread("lang-tai", "Tai speakers move south", "Les peuples taïs descendent vers le sud", 800, 1350, [106, 23.5], [102, 21], [100, 18], [100, 14.5]),
  spread("lang-spanish", "Spanish crosses the Atlantic", "L'espagnol traverse l'Atlantique", 1500, 1800, [-6, 37], [-16, 28], [-45, 18], [-70, 18.5], [-90, 21], [-98, 19.5]),
  spread("lang-english", "English crosses the Atlantic", "L'anglais traverse l'Atlantique", 1610, 1850, [-4, 50.3], [-30, 48], [-55, 43], [-74, 40.7], [-84, 39.5]),
  spread("lang-russian", "Russian reaches the Pacific", "Le russe atteint le Pacifique", 1580, 1900, [56, 58], [68, 58.2], [92, 56], [113, 52], [130, 62], [143, 59.4]),
];

export const RELIGION_SPREADS: readonly Spread[] = [
  spread("faith-buddhism-lanka", "Buddhism reaches Sri Lanka", "Le bouddhisme atteint le Sri Lanka", -260, 0, [83, 26], [84.5, 20], [81, 14.5], [80.4, 8.4]),
  spread("faith-buddhism-china", "Buddhism follows the Silk Road", "Le bouddhisme suit la route de la soie", 50, 600, [83, 26], [73, 33.7], [70, 37], [76, 39.5], [89, 42.5], [102, 38], [112.5, 34.7]),
  spread("faith-buddhism-japan", "Buddhism crosses to Korea and Japan", "Le bouddhisme passe en Corée et au Japon", 370, 750, [112.5, 34.7], [121, 37], [126.7, 37.5], [130, 33.6], [135.8, 34.6]),
  spread("faith-buddhism-tibet", "Buddhism climbs to Tibet", "Le bouddhisme monte au Tibet", 640, 1100, [85, 25.5], [85.3, 27.7], [87.5, 29], [91.1, 29.65]),
  spread("faith-hindu-seas", "Indian cults sail to South-East Asia", "Les cultes indiens gagnent l'Asie du Sud-Est", 150, 900, [80.2, 12.7], [90, 9], [98, 7.5], [102, 2.5], [106, -4], [110, -7.5]),
  spread("faith-christianity-rome", "Christianity crosses the Roman Empire", "Le christianisme traverse l'Empire romain", 40, 400, [35.2, 31.8], [36.2, 36.2], [30, 37.5], [23, 37.5], [17, 39], [12.5, 41.9], [4.8, 45.7]),
  spread("faith-christianity-east", "The Church of the East goes to China", "L'Église d'Orient va jusqu'en Chine", 450, 850, [44.5, 33], [52, 35.5], [62, 37.6], [70, 39.6], [87, 43], [103, 36.5], [109, 34.3]),
  spread("faith-islam-west", "Islam moves west", "L'islam avance vers l'ouest", 632, 760, [39.8, 21.4], [35, 30], [31, 30], [20.5, 31], [10, 35.7], [-1, 34.8], [-5.5, 36], [-4.8, 37.9]),
  spread("faith-islam-east", "Islam moves east", "L'islam avance vers l'est", 632, 900, [39.8, 21.4], [44.4, 32.5], [51.5, 34.5], [61, 36.5], [67, 39.6]),
  spread("faith-islam-sahara", "Islam crosses the Sahara", "L'islam traverse le Sahara", 800, 1350, [-4, 32], [-4.5, 26], [-5.5, 20], [-3, 16.7], [4, 14]),
  spread("faith-islam-seas", "Muslim merchants reach the islands", "Les marchands musulmans atteignent les îles", 1250, 1600, [72, 21], [76, 10], [88, 6], [96, 5.2], [102.2, 2.2], [110.6, -6.9]),
  spread("faith-catholic-americas", "Catholic missions in the Americas", "Les missions catholiques en Amérique", 1500, 1700, [-6, 37], [-30, 25], [-62, 18], [-82, 22.5], [-96, 19.2], [-99, 19.4]),
  spread("faith-reformation", "The Reformation goes north", "La Réforme gagne le nord", 1520, 1600, [12.6, 51.9], [11, 54], [12.5, 55.7], [17.6, 59.9]),
];
