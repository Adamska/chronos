import type { Vector3 } from "three";
import { SurfaceCurve } from "@/geo/sphericalMath";
import type { LabelSpec } from "@/scene/labelModel";
import type { WorldData } from "@/data/worldLayer";
import type { TradeRoute } from "@/types/world";

const SURFACE = 1.004;
const STOPS = [0.5, 0.36, 0.64, 0.24, 0.76, 0.14, 0.86] as const;
const NAMED_GOODS = 3;
const NOTHING: readonly LabelSpec[] = [];
const cache = new WeakMap<readonly TradeRoute[], readonly LabelSpec[]>();

export const cargoLine = (goods: readonly string[]): string => goods.slice(0, NAMED_GOODS).join(", ");

export function routeStops(route: TradeRoute): readonly Vector3[] {
  const curve = new SurfaceCurve(route.path, SURFACE);
  return STOPS.map((share) => curve.getPointAt(share));
}

export function routeLabelsFor(data: WorldData | null): readonly LabelSpec[] {
  if (!data) return NOTHING;
  const cached = cache.get(data.routes);
  if (cached) return cached;
  const labels = data.routes.flatMap((route): LabelSpec[] => {
    const stops = routeStops(route);
    const [middle] = stops;
    return middle ? [{ id: `route-label-${route.id}`, kind: "route", text: route.name, priority: 26 + Math.min(12, (route.endYear - route.startYear) / 90), anchor: middle, stops, route }] : [];
  });
  cache.set(data.routes, labels);
  return labels;
}
