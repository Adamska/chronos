import type { LonLat } from "@/types/chronicle";

export interface PlaceName {
  readonly kind: "sea" | "land";
  readonly en: string;
  readonly fr: string;
  readonly at: LonLat;
  readonly span: number;
}

const sea = (en: string, fr: string, at: LonLat, span: number): PlaceName => ({ kind: "sea", en, fr, at, span });
const land = (en: string, fr: string, at: LonLat, span: number): PlaceName => ({ kind: "land", en, fr, at, span });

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
  land("Alps", "Alpes", [10, 46.6], 3.4),
  land("Pyrenees", "Pyrénées", [0.7, 42.7], 2.6),
  land("Carpathians", "Carpates", [24.8, 47.2], 3.6),
  land("Caucasus", "Caucase", [44, 42.6], 3.8),
  land("Anatolia", "Anatolie", [33, 39], 6),
  land("Arabian Desert", "Désert d’Arabie", [47, 21], 8),
  land("Zagros", "Zagros", [48.8, 33], 3.4),
  land("Pontic Steppe", "Steppe pontique", [38, 48], 8),
  land("Kazakh Steppe", "Steppe kazakhe", [66, 49], 11),
  land("Urals", "Oural", [59.5, 58], 5),
  land("Siberia", "Sibérie", [98, 63], 17),
  land("Himalayas", "Himalaya", [84, 28.9], 7.5),
  land("Tibetan Plateau", "Plateau du Tibet", [88, 33.4], 10),
  land("Gobi", "Gobi", [105, 42.8], 7),
  land("Taklamakan", "Taklamakan", [82.5, 39], 6),
  land("Deccan", "Deccan", [77, 17], 5),
  land("Congo Basin", "Bassin du Congo", [22.5, -0.8], 8),
  land("Kalahari", "Kalahari", [22, -23.6], 6),
  land("Sahel", "Sahel", [8, 14.8], 7),
  land("Andes", "Andes", [-67.5, -20], 5),
  land("Amazon Basin", "Amazonie", [-62, -5], 13),
  land("Great Plains", "Grandes Plaines", [-101, 43], 10),
  land("Rocky Mountains", "Montagnes Rocheuses", [-112, 46], 8),
  land("Mesoamerica", "Mésoamérique", [-96.5, 18.4], 6),
  land("Outback", "Outback", [133, -24.5], 11),
];
