import { isSolemn } from "@/data/solemn";
import { lonLatToVector3 } from "@/geo/sphericalMath";
import type { Actor } from "@/scene/miniatures/actor";
import { armyFor, travellerFor } from "@/scene/miniatures/casting";
import type { ModelId } from "@/scene/miniatures/models";
import { regionOf, settlementModel } from "@/scene/miniatures/regions";
import { isWater } from "@/scene/miniatures/route";
import { storyFocus } from "@/scene/storyFocus";
import type { HistoricalEvent, LonLat } from "@/types/chronicle";

const DISTANCE = 1.5;
const REACH = 30;
const SPOTS = 5;
const SETTLED_SINCE = -5000;
const INDUSTRY = 1850;

function companions({ coordinates: at, year, layer }: HistoricalEvent): readonly ModelId[] {
  const homes = settlementModel(at, year, 8);
  if (year >= INDUSTRY) return layer === "conflict" ? [armyFor(at, year), "wagon", homes] : ["locomotive", homes, "farmers"];
  if (layer === "conflict") return [armyFor(at, year), "wagon", armyFor(at, year), "builders"];
  if (regionOf(at) === "steppe") return ["yurts", "horsemen", "caravan"];
  return ["farmers", travellerFor("trade", at, year), homes, "artisans", "harvest"];
}

export function entourage(event: HistoricalEvent, mask: Uint8Array): readonly Actor[] {
  if (isSolemn(event.id) || event.year < SETTLED_SINCE) return [];
  const [lon, lat] = event.coordinates;
  const squeeze = Math.max(0.3, Math.cos((lat * Math.PI) / 180));
  const models = companions(event);
  const turn = (Math.abs(lon * 5 + lat * 3) % 1) * Math.PI;
  return Array.from({ length: SPOTS }, (_, index): Actor | null => {
    const angle = turn + (index / SPOTS) * Math.PI * 2;
    const away = DISTANCE * (1 + 0.28 * Math.sin(index * 2.7 + lon));
    const spot: LonLat = [lon + (Math.cos(angle) * away) / squeeze, lat + Math.sin(angle) * away];
    const model = models[index % models.length];
    if (!model || isWater(mask, spot)) return null;
    return {
      id: `${event.id}+${index}`,
      puppets: [{ model, medium: "any" }],
      reach: REACH,
      priority: 40 - index,
      anchor: lonLatToVector3(spot[0], spot[1]),
      ambient: true,
      presence: () => ((storyFocus().events.get(event.id) ?? 0) >= 1 ? 1 : 0),
    };
  }).filter((actor) => actor !== null);
}
