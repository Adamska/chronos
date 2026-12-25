import { angularDistance } from "@/geo/sphericalMath";
import type { LonLat } from "@/types/chronicle";
import type { WorldEvent } from "@/types/world";

const APART = 0.55;

const reach = (year: number): number => (year < -500 ? 220 : year < 500 ? 90 : year < 1500 ? 45 : year < 1800 ? 25 : 9);

export function meanwhile(events: readonly WorldEvent[], year: number, at: LonLat | null, count = 3): readonly WorldEvent[] {
  const window = reach(year);
  const chosen: WorldEvent[] = [];
  const near = events
    .filter((event) => Math.abs(event.year - year) <= window && (!at || angularDistance(event.coordinates, at) > APART))
    .sort((a, b) => Math.abs(a.year - year) / window - a.significance * 0.12 - (Math.abs(b.year - year) / window - b.significance * 0.12));
  for (const event of near) {
    if (chosen.length === count) break;
    if (chosen.every((other) => angularDistance(other.coordinates, event.coordinates) > APART)) chosen.push(event);
  }
  return chosen.sort((a, b) => a.year - b.year);
}
