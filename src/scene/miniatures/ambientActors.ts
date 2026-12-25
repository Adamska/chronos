import { CITIES } from "@/data/cities";
import { solemnStep } from "@/data/solemnStep";
import { routePresence } from "@/data/worldLayer";
import { lonLatToVector3 } from "@/geo/sphericalMath";
import { populationAt } from "@/scene/cityMetrics";
import type { Actor } from "@/scene/miniatures/actor";
import { figuresAwake } from "@/scene/reveal";
import { shipFor, travellerFor } from "@/scene/miniatures/casting";
import { cityIcon } from "@/scene/miniatures/landmarks";
import { settlementModel } from "@/scene/miniatures/regions";
import { buildTrack } from "@/scene/miniatures/route";
import { useAtlasStore } from "@/store/useAtlasStore";
import { useChronosStore } from "@/store/useChronosStore";
import type { GeoArc, LonLat } from "@/types/chronicle";

const CITY_LIMIT = 48;
const CREATURES: readonly LonLat[] = [[-38, 34], [-28, -22], [72, -16], [-150, 24], [150, 8], [-110, -26], [4, -36], [-14, 58], [62, 12], [128, -34]];

function lively(overlay: "cities" | "trade"): number {
  if (overlay === "trade" && solemnStep()) return 0;
  const { landingOpen, overlays, baseMap, oldMap } = useAtlasStore.getState();
  if (oldMap) return 0;
  if (landingOpen) return figuresAwake();
  return useChronosStore.getState().mode === "story" || overlays[overlay] || baseMap === "none" ? 1 : 0;
}

const cityPresence = (): number => lively("cities");
const trafficPresence = (): number => lively("trade");

export function cityActors(year: number, life: number): readonly Actor[] {
  return CITIES.map((city) => ({ city, population: populationAt(city, year) }))
    .filter((entry) => entry.population > 0)
    .sort((a, b) => b.population - a.population)
    .slice(0, Math.round(CITY_LIMIT * life))
    .map(({ city, population }, index): Actor => {
      return {
        id: `town-${city.id}`,
        puppets: [{ model: cityIcon(city.id, year) ?? settlementModel(city.coordinates, year, population), medium: "any" }],
        reach: 20 + Math.min(9, Math.log10(Math.max(1, population)) * 3),
        priority: 30 - index / 10,
        anchor: lonLatToVector3(city.coordinates[0], city.coordinates[1]),
        ambient: true,
        presence: cityPresence,
      };
    });
}

export function trafficActors(arcs: readonly GeoArc[], year: number, mask: Uint8Array, life: number): readonly Actor[] {
  return arcs
    .filter((arc) => routePresence(arc, year) > 0.3 && arc.path.length > 1)
    .slice(0, Math.round(18 * life))
    .flatMap((arc): Actor[] => {
      const track = buildTrack(arc.path, mask);
      const from = arc.path[0] ?? [0, 0];
      const count = track.length > 0.9 ? 2 : 1;
      return Array.from({ length: count }, (_, index) => ({
        id: `traffic-${arc.id}-${index}`,
        puppets: [
          { model: travellerFor("trade", from, year), medium: "land" },
          { model: shipFor(from, year, false, arc.id), medium: "water" },
        ],
        reach: 19,
        priority: 10 - index,
        anchor: lonLatToVector3(from[0], from[1]),
        track,
        offset: (index + 0.37 * arc.id.length) / count,
        pace: 0.5,
        ambient: true,
        presence: trafficPresence,
      }));
    });
}

export function creatureActors(year: number): readonly Actor[] {
  return CREATURES.map((at, index): Actor => {
    const period = 17 + index * 2.3;
    return {
      id: `creature-${index}`,
      puppets: [{ model: year < 1750 && index % 2 === 0 ? "serpent" : "whale", medium: "any" }],
      reach: 26,
      priority: 4,
      anchor: lonLatToVector3(at[0], at[1]),
      ambient: true,
      presence: () => (Math.sin((performance.now() / 1000 / period) * Math.PI * 2 + index) > -0.1 ? figuresAwake() : 0),
    };
  });
}
