import { Color, Vector3 } from "three";
import { easeToward } from "@/scene/temporal";

interface Tone {
  readonly year: number;
  readonly paper: Vector3;
  readonly deep: Color;
  readonly shelf: Color;
  readonly dots: number;
}

const tone = (year: number, paper: readonly [number, number, number], deep: string, shelf: string, dots: number): Tone => ({ year, paper: new Vector3(...paper), deep: new Color(deep), shelf: new Color(shelf), dots });

const TONES: readonly Tone[] = [
  tone(-500, [1.05, 0.985, 0.9], "#17292b", "#2b3d3a", 0),
  tone(350, [1.05, 0.985, 0.9], "#17292b", "#2b3d3a", 0),
  tone(700, [1.04, 1, 0.92], "#122932", "#263a3d", 0),
  tone(1400, [1.04, 1, 0.92], "#122932", "#263a3d", 0),
  tone(1560, [1, 1, 0.97], "#0e293d", "#1f3c4d", 0),
  tone(1800, [1, 1, 0.97], "#0e293d", "#1f3c4d", 0),
  tone(1850, [1.02, 0.99, 0.94], "#142838", "#2a4049", 0.25),
  tone(1905, [1.02, 0.99, 0.94], "#142838", "#2a4049", 0.35),
  tone(1930, [0.95, 0.96, 0.96], "#18262e", "#2c373d", 1),
];

const shift = { paper: new Vector3(1, 1, 1), deep: new Color(), shelf: new Color(), dots: 0 };
let started = false;

function sample(year: number): void {
  const after = TONES.findIndex((entry) => entry.year > year);
  const next = TONES[after === -1 ? TONES.length - 1 : after];
  const last = TONES[after === -1 ? TONES.length - 1 : Math.max(0, after - 1)];
  if (!next || !last) return;
  const share = next === last ? 0 : Math.min(1, Math.max(0, (year - last.year) / (next.year - last.year)));
  shift.paper.lerpVectors(last.paper, next.paper, share);
  shift.deep.lerpColors(last.deep, next.deep, share);
  shift.shelf.lerpColors(last.shelf, next.shelf, share);
  shift.dots = last.dots + (next.dots - last.dots) * share;
}

export interface EraUniforms {
  readonly uEra: { readonly value: Vector3 };
  readonly uDeep: { readonly value: Color };
  readonly uShelf: { readonly value: Color };
  readonly uDots: { value: number };
}

export function applyEraTone({ uEra, uDeep, uShelf, uDots }: EraUniforms, year: number, delta: number): void {
  sample(year);
  const share = started ? easeToward(0, 1, delta, 1.4) : 1;
  started = true;
  uEra.value.lerp(shift.paper, share);
  uDeep.value.lerp(shift.deep, share);
  uShelf.value.lerp(shift.shelf, share);
  uDots.value += (shift.dots - uDots.value) * share;
}
