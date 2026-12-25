import { lonLatToVector3 } from "@/geo/sphericalMath";
import type { Actor } from "@/scene/miniatures/actor";
import { shipFor, travellerFor } from "@/scene/miniatures/casting";
import { buildTrack } from "@/scene/miniatures/route";
import { figuresAwake } from "@/scene/reveal";
import type { ModelId } from "@/scene/miniatures/models";
import { useAtlasStore } from "@/store/useAtlasStore";
import { useChronosStore } from "@/store/useChronosStore";
import type { LonLat } from "@/types/chronicle";

type Haunt = readonly [lon: number, lat: number, width: number, height: number, since: number];

const SEAS: readonly Haunt[] = [
  [5.5, 40.6, 2.6, 1.1, -1000], [12, 39.6, 1.5, 0.9, -1500], [18.6, 36.6, 2.4, 1.1, -1800], [25.2, 37.6, 1.1, 1, -2200], [30.5, 34.2, 1.8, 0.8, -2500],
  [16.4, 42.6, 1.3, 0.6, -700], [33.5, 43.2, 2.6, 0.7, -600], [-12, 46, 2, 1.6, 100], [3, 55.6, 1.6, 1.3, 400], [19.3, 57, 1, 1.6, 500],
  [-13, 36, 1.6, 2, 1000], [38, 20.4, 0.7, 2.2, -1500], [51.6, 27, 1.3, 0.8, -2300], [64, 17, 3.4, 2.2, -300], [88, 14, 2.6, 2, 0],
  [112, 13, 2, 2.6, 200], [111, -5, 2.6, 0.7, 200], [124, 29, 1.4, 2, 300], [134.5, 39, 1.8, 1.2, 600], [98, 4.4, 0.8, 1, 200],
  [-76, 15.2, 2.6, 1.1, 1000], [-88, 24.6, 2.4, 1.2, 1520], [-45, 32, 5, 2.6, 1500], [-18, 4, 3.4, 1.6, 1480], [-34, -14, 1.8, 3, 1510],
  [44, -14, 1.8, 2.4, 900], [-83, -8, 1.4, 2.6, 1532], [-150, -17, 3, 1.6, 900], [172, -20, 3, 2, -800], [-52, 46, 2.6, 1.6, 1500], [-126, 40, 1.6, 3, 1780],
];

const LANDS: readonly Haunt[] = [
  [-4, 40, 1.8, 1.1, -800], [2.6, 47, 1.8, 1.1, -600], [10.6, 50.6, 1.8, 1, -400], [21, 52, 2.4, 1, 300], [33, 50.6, 3, 1.2, -700],
  [33, 39, 2.4, 0.8, -2000], [43.6, 33.6, 1.4, 1.4, -3000], [31, 27, 0.4, 2, -3000], [2, 33.6, 3, 0.8, -500], [5, 22, 3.6, 2.2, 400],
  [45, 23, 2.4, 1.8, -900], [56, 34, 2.8, 1.3, -1500], [66, 40, 3, 1.1, -400], [86, 42.5, 4, 1, -150], [77, 26, 2.6, 1.3, -1500],
  [78, 16.5, 1.4, 1.8, -500], [113, 34, 2.6, 1.4, -1800], [104, 30.4, 1.4, 1.2, -500], [103, 16, 1.4, 1.4, 300], [37, 8.6, 1.4, 1.6, 200],
  [3, 12, 2.6, 0.7, 700], [21, -5, 2.4, 1.8, 500], [28, -20, 1.8, 1.8, 900], [-99.6, 19.8, 1.4, 0.9, -800], [-73, -12.6, 1, 1.8, -200],
  [-92, 38, 2.8, 1.8, 900], [-48, -18, 2.2, 1.6, 1650], [50, 55.6, 4, 1.2, 900],
];

const HERDS: readonly (readonly [haunt: Haunt, until: number, model: ModelId])[] = [
  [[-101, 42, 2.6, 2, -4000], 1874, "bison"], [[-99.5, 35, 2, 1.8, -4000], 1874, "bison"], [[-107, 49, 2.6, 1.4, -4000], 1878, "bison"],
  [[-70.4, -14.6, 1.1, 1.3, -1500], 1950, "llamas"], [[-67, -20, 1, 1.8, -1500], 1950, "llamas"],
];

const CORNERS = 9;

function loopAround([lon, lat, width, height]: Haunt, seed: number): readonly LonLat[] {
  return Array.from({ length: CORNERS + 1 }, (_, corner): LonLat => {
    const angle = ((corner % CORNERS) / CORNERS) * Math.PI * 2 + seed;
    const wobble = 0.82 + 0.18 * Math.sin((corner % CORNERS) * 2.4 + seed);
    return [lon + Math.cos(angle) * width * wobble, lat + Math.sin(angle) * height * wobble];
  });
}

function presence(): number {
  const { landingOpen, overlays, baseMap } = useAtlasStore.getState();
  if (landingOpen) return figuresAwake();
  return useChronosStore.getState().mode === "story" || overlays.trade || baseMap === "none" ? 1 : 0;
}

function wander(haunt: Haunt, index: number, year: number, mask: Uint8Array, afloat: boolean, herd?: ModelId): Actor {
  const at: LonLat = [haunt[0], haunt[1]];
  const kind = index % 3 === 0 && year < 1845 ? "migration" : "trade";
  return {
    id: `${herd ?? (afloat ? "sail" : "road")}-${index}`,
    puppets: [herd ? { model: herd, medium: "land" } : afloat ? { model: shipFor(at, year, false), medium: "water" } : { model: travellerFor(kind, at, year), medium: "land" }],
    reach: 23,
    priority: 8 - index / 100,
    anchor: lonLatToVector3(at[0], at[1]),
    track: buildTrack(loopAround(haunt, index), mask),
    offset: (index * 0.37) % 1,
    pace: herd ? 0.16 : 0.4,
    ambient: true,
    presence,
  };
}

export function wandererActors(year: number, mask: Uint8Array, life: number): readonly Actor[] {
  const pick = (haunts: readonly Haunt[], afloat: boolean) =>
    haunts.flatMap((haunt, index) => (year >= haunt[4] && (life > 0.6 || index % 2 === 0) ? [wander(haunt, index, year, mask, afloat)] : []));
  const herds = HERDS.flatMap(([haunt, until, model], index) => (year >= haunt[4] && year < until ? [wander(haunt, index, year, mask, false, model)] : []));
  return [...herds, ...pick(SEAS, true), ...pick(LANDS, false)];
}
