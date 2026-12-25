import { angularDistance } from "@/geo/sphericalMath";
import type { LonLat } from "@/types/chronicle";
import type { KeyFigure } from "@/types/story";

const NEAR_YEARS = 3;
const NEAR_RADIANS = 0.11;

export function placeAt(figure: KeyFigure, year: number, around: readonly LonLat[]): LonLat | null {
  let best: LonLat | null = null;
  let nearest = NEAR_RADIANS;
  for (const place of figure.places) {
    if (Math.abs(place.year - year) > NEAR_YEARS) continue;
    for (const point of around) {
      const distance = angularDistance(place.coordinates, point);
      if (distance >= nearest) continue;
      nearest = distance;
      best = place.coordinates;
    }
  }
  return best;
}
