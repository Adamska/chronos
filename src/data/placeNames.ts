import type { LonLat } from "@/types/chronicle";

export interface PlaceName {
  readonly kind: "sea" | "land" | "river";
  readonly en: string;
  readonly fr: string;
  readonly at: LonLat;
  readonly span: number;
  readonly angle?: number;
  readonly bend?: number;
}

const sea = (en: string, fr: string, at: LonLat, span: number): PlaceName => ({ kind: "sea", en, fr, at, span });
const land = (en: string, fr: string, at: LonLat, span: number): PlaceName => ({ kind: "land", en, fr, at, span });

function along(kind: PlaceName["kind"], en: string, fr: string, a: LonLat, at: LonLat, b: LonLat): PlaceName {
  const flat = Math.cos((at[1] * Math.PI) / 180);
  const [ax, ay, bx, by] = [(a[0] - at[0]) * flat, a[1] - at[1], (b[0] - at[0]) * flat, b[1] - at[1]];
  const chord = Math.atan2(by - ay, bx - ax);
  const turn = (x: number, y: number) => [x * Math.cos(chord) + y * Math.sin(chord), y * Math.cos(chord) - x * Math.sin(chord)] as const;
  const [ua, height] = turn(ax, ay);
  const [ub] = turn(bx, by);
  const bend = -height / Math.min(-1e-3, ua * ub);
  return { kind, en, fr, at, span: Math.hypot(bx - ax, by - ay) * 0.82, angle: chord - Math.atan(bend * (ua + ub)), bend };
}

const river = (en: string, fr: string, a: LonLat, at: LonLat, b: LonLat) => along("river", en, fr, a, at, b);
const range = (en: string, fr: string, a: LonLat, at: LonLat, b: LonLat) => along("land", en, fr, a, at, b);

export const PLACE_NAMES: readonly PlaceName[] = [
  sea("North Atlantic Ocean", "Océan Atlantique Nord", [-42, 33], 34),
  sea("South Atlantic Ocean", "Océan Atlantique Sud", [-15, -25], 34),
  sea("North Pacific Ocean", "Océan Pacifique Nord", [-165, 28], 42),
  sea("South Pacific Ocean", "Océan Pacifique Sud", [-125, -28], 42),
  sea("Indian Ocean", "Océan Indien", [77, -20], 32),
  sea("Arctic Ocean", "Océan Arctique", [-10, 82], 60),
  sea("Southern Ocean", "Océan Austral", [40, -60], 40),
  sea("Mediterranean Sea", "Mer Méditerranée", [18.2, 34.7], 9),
  sea("Black Sea", "Mer Noire", [34.5, 43.3], 6.5),
  sea("Caspian Sea", "Mer Caspienne", [50.7, 41.6], 4.2),
  sea("Red Sea", "Mer Rouge", [38.2, 20.3], 3.6),
  sea("Arabian Sea", "Mer d’Arabie", [64, 14.5], 12),
  sea("Bay of Bengal", "Golfe du Bengale", [88.5, 14.5], 9),
  sea("South China Sea", "Mer de Chine méridionale", [114.5, 14], 9),
  sea("East China Sea", "Mer de Chine orientale", [125.2, 28.8], 5.5),
  sea("Sea of Japan", "Mer du Japon", [134.8, 40], 7),
  sea("Philippine Sea", "Mer des Philippines", [132, 18], 11),
  sea("North Sea", "Mer du Nord", [3.2, 56.4], 5.4),
  sea("Baltic Sea", "Mer Baltique", [19.4, 57.2], 3.4),
  sea("Norwegian Sea", "Mer de Norvège", [2, 68], 14),
  sea("Bay of Biscay", "Golfe de Gascogne", [-5, 45.4], 5),
  sea("Adriatic Sea", "Mer Adriatique", [15.7, 42.7], 2.6),
  sea("Aegean Sea", "Mer Égée", [25, 38.8], 2),
  sea("Tyrrhenian Sea", "Mer Tyrrhénienne", [12, 40], 3.6),
  sea("Persian Gulf", "Golfe Persique", [51.4, 27.2], 3.6),
  sea("Caribbean Sea", "Mer des Caraïbes", [-75.5, 15], 11),
  sea("Gulf of Mexico", "Golfe du Mexique", [-90, 25.3], 9),
  sea("Coral Sea", "Mer de Corail", [154, -17], 9),
  sea("Tasman Sea", "Mer de Tasman", [160, -38], 9),
  sea("Bering Sea", "Mer de Béring", [-178, 58], 14),
  sea("Hudson Bay", "Baie d’Hudson", [-86, 59.5], 8),
  sea("Gulf of Guinea", "Golfe de Guinée", [2.5, 1], 9),
  land("Sahara", "Sahara", [10, 23.4], 12),
  land("Anatolia", "Anatolie", [33, 39], 6),
  land("Arabian Desert", "Désert d’Arabie", [47, 21], 8),
  land("Pontic Steppe", "Steppe pontique", [38, 48], 8),
  land("Kazakh Steppe", "Steppe kazakhe", [66, 49], 11),
  land("Siberia", "Sibérie", [98, 63], 17),
  land("Tibetan Plateau", "Plateau du Tibet", [88, 33.4], 10),
  land("Gobi", "Gobi", [105, 42.8], 7),
  land("Taklamakan", "Taklamakan", [82.5, 39], 6),
  land("Deccan", "Deccan", [77, 17], 5),
  land("Congo Basin", "Bassin du Congo", [22.5, -0.8], 8),
  land("Kalahari", "Kalahari", [22, -23.6], 6),
  land("Sahel", "Sahel", [8, 14.8], 7),
  land("Amazon Basin", "Amazonie", [-62, -5], 13),
  land("Great Plains", "Grandes Plaines", [-101, 43], 10),
  land("Mesoamerica", "Mésoamérique", [-96.5, 18.4], 6),
  land("Outback", "Outback", [133, -24.5], 11),
  range("Alps", "Alpes", [6.6, 44.6], [8.6, 46.3], [14, 47.3]),
  range("Pyrenees", "Pyrénées", [-1.6, 43.1], [0.6, 42.7], [2.9, 42.5]),
  range("Apennines", "Apennins", [10.2, 44.3], [13.2, 42.7], [15.9, 40.6]),
  range("Carpathians", "Carpates", [20.4, 49.2], [24.6, 47.8], [26, 45.6]),
  range("Caucasus", "Caucase", [39.6, 44], [43.6, 42.9], [48, 41.4]),
  range("Taurus", "Taurus", [30.4, 37.1], [33.6, 36.9], [37.4, 38]),
  range("Atlas", "Atlas", [-8.6, 30.9], [-3, 33], [4.6, 35]),
  range("Zagros", "Zagros", [45.8, 36], [48.8, 33.2], [53, 29.6]),
  range("Hindu Kush", "Hindou Kouch", [67.4, 34.9], [70.2, 35.8], [73.6, 36.7]),
  range("Tian Shan", "Tian Shan", [73, 42], [79.4, 42.4], [87, 43.6]),
  range("Altai", "Altaï", [85, 50.4], [89.6, 48.6], [95.4, 46.4]),
  range("Kunlun", "Kunlun", [78.6, 36], [85.4, 36.4], [93, 35.9]),
  range("Himalayas", "Himalaya", [76.6, 32.8], [84, 28.7], [93.4, 28.2]),
  range("Western Ghats", "Ghats occidentaux", [73.7, 19.2], [74.6, 15.2], [76.8, 10.6]),
  range("Urals", "Oural", [58.6, 53.4], [59.2, 58.4], [60.4, 63.6]),
  range("Scandes", "Alpes scandinaves", [8.4, 61], [13.4, 64.6], [18.4, 68.2]),
  range("Ethiopian Highlands", "Hauts plateaux d’Éthiopie", [37.2, 13.6], [38.4, 10.4], [39, 7]),
  range("Drakensberg", "Drakensberg", [30.3, -25], [29.5, -28.6], [27.6, -31.2]),
  range("Andes", "Andes", [-78, -8.4], [-71.4, -15.6], [-68, -24.6]),
  range("Rocky Mountains", "Montagnes Rocheuses", [-116.6, 51.4], [-110.6, 44.4], [-105.8, 37]),
  range("Appalachians", "Appalaches", [-84, 35], [-79.8, 38.6], [-74.6, 42.4]),
  range("Sierra Madre", "Sierra Madre", [-108, 28.6], [-105.4, 24.6], [-103, 21]),
  range("Great Dividing Range", "Cordillère australienne", [145.2, -19], [150.2, -26], [149.2, -34.4]),
  river("Nile", "Nil", [31.1, 29], [30.8, 27.8], [31.9, 26.4]),
  river("Blue Nile", "Nil Bleu", [33.2, 14.6], [34.4, 12.2], [36, 10.4]),
  river("Tigris", "Tigre", [42.6, 36.8], [44, 34.4], [45.8, 32.4]),
  river("Euphrates", "Euphrate", [39.4, 35.7], [41.4, 34.3], [44, 32.6]),
  river("Indus", "Indus", [71, 31.2], [70.4, 28.9], [68.2, 26.4]),
  river("Ganges", "Gange", [79.6, 27.4], [82.6, 25.5], [86.6, 25.4]),
  river("Brahmaputra", "Brahmapoutre", [84.6, 29.4], [89.4, 29.3], [94, 29.2]),
  river("Yellow River", "Fleuve Jaune", [110.5, 38.8], [110.6, 36.4], [111.6, 34.8]),
  river("Yangtze", "Yangzi", [109.6, 31], [112.8, 29.9], [116.4, 30.1]),
  river("Mekong", "Mékong", [102.4, 18], [104.7, 16.9], [105.8, 14.6]),
  river("Amu Darya", "Amou-Daria", [66, 37.4], [63, 39.2], [60.2, 41.8]),
  river("Syr Darya", "Syr-Daria", [63.4, 45.4], [66.6, 43.8], [68.6, 41.6]),
  river("Volga", "Volga", [48.6, 53], [46.4, 50.8], [46.4, 48.2]),
  river("Dnieper", "Dniepr", [31.4, 49.8], [34, 48.7], [34, 46.9]),
  river("Don", "Don", [40.4, 49.7], [42.6, 48.7], [40, 47.4]),
  river("Danube", "Danube", [20.2, 44.9], [23.6, 43.8], [27.2, 44.1]),
  river("Rhine", "Rhin", [6.6, 51.4], [7.5, 50.3], [8.3, 48.9]),
  river("Loire", "Loire", [-0.8, 47.3], [1, 47.5], [2.9, 47]),
  river("Rhone", "Rhône", [4.8, 45.6], [4.75, 44.7], [4.7, 43.8]),
  river("Tagus", "Tage", [-7.4, 39.6], [-5.4, 39.8], [-3.4, 40]),
  river("Ob", "Ob", [77, 60.8], [70.8, 61], [66.6, 63.6]),
  river("Yenisei", "Ienisseï", [89.6, 60.6], [87.8, 64], [86.6, 67]),
  river("Lena", "Léna", [121, 60.4], [128, 62.4], [126.8, 65.8]),
  river("Amur", "Amour", [126.6, 50.8], [131, 48], [136, 49.8]),
  river("Niger", "Niger", [-4, 16.4], [-0.6, 16.9], [2.4, 13.4]),
  river("Senegal", "Sénégal", [-15.4, 16.5], [-13.6, 15.9], [-12.2, 14.8]),
  river("Congo", "Congo", [18.2, 0.8], [21.6, 2], [24.4, 1.2]),
  river("Zambezi", "Zambèze", [23.6, -16.6], [27.6, -17.6], [32.6, -16]),
  river("Mississippi", "Mississippi", [-90.6, 38], [-90.2, 35.4], [-91.2, 32.6]),
  river("Missouri", "Missouri", [-104.4, 47.8], [-100.6, 45.6], [-96.6, 42]),
  river("Ohio", "Ohio", [-87.4, 37.8], [-84.6, 38.8], [-81.4, 39.2]),
  river("Rio Grande", "Rio Grande", [-104.4, 29.8], [-101.4, 29.6], [-99.2, 27]),
  river("Saint Lawrence", "Saint-Laurent", [-75, 45], [-72, 46.4], [-69.4, 48]),
  river("Amazon", "Amazone", [-66, -2.5], [-60.4, -3.1], [-54.8, -2.3]),
  river("Orinoco", "Orénoque", [-67.4, 6.4], [-65.4, 7.8], [-62, 8.4]),
  river("Paraná", "Paraná", [-57, -27.5], [-59.4, -29], [-60.4, -32]),
  river("Darling", "Darling", [146.6, -29.8], [143.8, -31.6], [142, -33.8]),
];
