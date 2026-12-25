import type { KeyFigure } from "@/types/story";

export const figures: readonly KeyFigure[] = [
  {
    id: "amer-fig-pakal",
    name: "K'inich Janaab' Pakal",
    role: "Holy lord of Palenque for sixty-eight years",
    born: 603,
    died: 683,
    wikipediaSlug: "Kʼinich_Janaabʼ_Pakal",
    places: [
      { year: 603, place: "Palenque, Chiapas", coordinates: [-92.05, 17.48], note: "Born in March 603, in a city that the Snake kings had attacked four years earlier and would sack again." },
      { year: 615, place: "Palace of Palenque", coordinates: [-92.05, 17.48], note: "Takes the throne at twelve; a carved panel shows his mother, Lady Sak K'uk', handing him the headdress of rule." },
      { year: 683, place: "Temple of the Inscriptions, Palenque", coordinates: [-92.05, 17.48], note: "Dies at eighty and is laid in a carved sarcophagus beneath the pyramid prepared for him." },
    ],
  },
  {
    id: "amer-fig-six-sky",
    name: "Lady Six Sky",
    role: "Princess of Dos Pilas who ruled at Naranjo",
    born: 667,
    died: 741,
    wikipediaSlug: "Lady_Six_Sky",
    places: [
      { year: 667, place: "Dos Pilas, Petén", coordinates: [-90.3, 16.45], note: "Born around this date to the king of Dos Pilas, an ally of Calakmul against his own kin at Tikal." },
      { year: 682, place: "Naranjo, Petén", coordinates: [-89.27, 17.13], note: "Arrives to marry into a city whose dynasty had been broken, and performs its rituals within days." },
      { year: 693, place: "Naranjo, Petén", coordinates: [-89.27, 17.13], note: "Her five-year-old son becomes king, while her own monuments show her standing on captives like a ruler." },
      { year: 741, place: "Naranjo, Petén", coordinates: [-89.27, 17.13], note: "Dies after nearly sixty years at the centre of the city's politics; Dos Pilas also records her death." },
    ],
  },
  {
    id: "amer-fig-jasaw",
    name: "Jasaw Chan K'awiil I",
    role: "King who restored the fortunes of Tikal",
    born: 660,
    died: 734,
    wikipediaSlug: "Jasaw_Chan_Kʼawiil_I",
    places: [
      { year: 682, place: "Tikal, Petén", coordinates: [-89.62, 17.22], note: "Takes the throne of a city humbled by Calakmul; his own birth date is not recorded." },
      { year: 695, place: "Between Tikal and Calakmul", coordinates: [-89.7, 17.7], note: "Defeats the army of the Snake king in August and stages a triumph at Tikal weeks later." },
      { year: 734, place: "Temple I, Tikal", coordinates: [-89.62, 17.22], note: "Is buried about this time under Temple I, with jade, shells and carved bones, facing the temple linked to his wife." },
    ],
  },
  {
    id: "amer-fig-anacaona",
    name: "Anacaona",
    role: "Taíno cacica and poet of Jaragua",
    born: 1474,
    died: 1503,
    wikipediaSlug: "Anacaona",
    places: [
      { year: 1474, place: "Jaragua, Hispaniola", coordinates: [-72.63, 18.51], note: "Born around this date into the ruling family of the island's south-western chiefdom." },
      { year: 1492, place: "Maguana, Hispaniola", coordinates: [-71.2, 18.8], note: "Is married to the cacique Caonabo when the first Spanish ships reach the north coast." },
      { year: 1497, place: "Jaragua, Hispaniola", coordinates: [-72.3, 18.55], note: "Receives Bartholomew Columbus with her brother Bohechío and offers him carved wooden seats and cotton." },
      { year: 1503, place: "Jaragua, Hispaniola", coordinates: [-72.63, 18.51], note: "Welcomes Governor Ovando, whose men burn her chiefs alive; she is taken away and hanged." },
    ],
  },
];
