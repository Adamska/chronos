import type { Region } from "@/scene/miniatures/regions";

export type Voice = "lute" | "harp" | "zither" | "flute" | "mallet";

export interface Mode {
  readonly id: string;
  readonly root: number;
  readonly steps: readonly number[];
  readonly beat: number;
  readonly voice: Voice;
  readonly answer: Voice;
  readonly pulse: number;
}

const MODES = {
  hellenic: { id: "hellenic", root: 146.83, steps: [0, 1, 3, 5, 7, 8, 10], beat: 0.52, voice: "harp", answer: "flute", pulse: 0 },
  plainsong: { id: "plainsong", root: 146.83, steps: [0, 2, 3, 5, 7, 9, 10], beat: 0.58, voice: "lute", answer: "flute", pulse: 0.15 },
  courtly: { id: "courtly", root: 196, steps: [0, 2, 4, 5, 7, 9, 11], beat: 0.42, voice: "lute", answer: "harp", pulse: 0 },
  maqam: { id: "maqam", root: 146.83, steps: [0, 1.5, 3, 5, 7, 8.5, 10], beat: 0.44, voice: "lute", answer: "flute", pulse: 0.5 },
  nile: { id: "nile", root: 130.81, steps: [0, 1, 4, 5, 7, 8, 11], beat: 0.56, voice: "harp", answer: "flute", pulse: 0.3 },
  raga: { id: "raga", root: 138.59, steps: [0, 2, 3, 5, 7, 9, 10], beat: 0.36, voice: "zither", answer: "flute", pulse: 0.4 },
  jade: { id: "jade", root: 146.83, steps: [0, 2, 4, 7, 9], beat: 0.62, voice: "zither", answer: "flute", pulse: 0 },
  miyako: { id: "miyako", root: 146.83, steps: [0, 1, 5, 7, 8], beat: 0.7, voice: "zither", answer: "flute", pulse: 0 },
  slendro: { id: "slendro", root: 155.56, steps: [0, 2.4, 4.8, 7.2, 9.6], beat: 0.4, voice: "mallet", answer: "mallet", pulse: 0.2 },
  steppe: { id: "steppe", root: 110, steps: [0, 2, 5, 7, 9], beat: 0.34, voice: "lute", answer: "lute", pulse: 0.6 },
  savanna: { id: "savanna", root: 174.61, steps: [0, 2, 4, 5, 7, 9, 10], beat: 0.27, voice: "harp", answer: "mallet", pulse: 0.55 },
  andes: { id: "andes", root: 164.81, steps: [0, 3, 5, 7, 10], beat: 0.48, voice: "flute", answer: "harp", pulse: 0.5 },
  ocean: { id: "ocean", root: 130.81, steps: [0, 2, 4, 7, 9], beat: 0.5, voice: "mallet", answer: "flute", pulse: 0.45 },
} as const satisfies Record<string, Mode>;

const BY_REGION: Readonly<Record<Region, Mode>> = {
  europe: MODES.plainsong,
  mediterranean: MODES.hellenic,
  egypt: MODES.nile,
  mesopotamia: MODES.nile,
  persia: MODES.maqam,
  arabia: MODES.maqam,
  steppe: MODES.steppe,
  india: MODES.raga,
  southeast: MODES.slendro,
  china: MODES.jade,
  japan: MODES.miyako,
  sahel: MODES.savanna,
  africa: MODES.savanna,
  americas: MODES.andes,
  northAmerica: MODES.andes,
  pacific: MODES.ocean,
};

export function modeFor(region: Region, year: number): Mode {
  if ((region === "europe" || region === "mediterranean") && year >= 1450) return MODES.courtly;
  if (region === "mediterranean" && year >= 600) return MODES.plainsong;
  if ((region === "egypt" || region === "mesopotamia") && year >= 640) return MODES.maqam;
  if (region === "northAmerica" && year >= 1700) return MODES.courtly;
  return BY_REGION[region];
}

export const frequencyOf = (mode: Mode, degree: number): number => {
  const size = mode.steps.length;
  const octave = Math.floor(degree / size);
  return mode.root * 2 ** (octave + (mode.steps[((degree % size) + size) % size] ?? 0) / 12);
};
