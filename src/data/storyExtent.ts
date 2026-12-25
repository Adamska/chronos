import { angularDistance } from "@/geo/sphericalMath";
import type { ChronicleCampaign, LonLat } from "@/types/chronicle";
import type { KeyFigure, StoryStep } from "@/types/story";

export interface Extent {
  readonly center: LonLat;
  readonly radius: number;
}

const DEGREES = 180 / Math.PI;
const MIN_RADIUS = 4.4;
const MAX_RADIUS = 42;
const BACKDROP_LIMIT = 15;
const WIDE_RADIUS = 28;

function meanPoint(points: readonly LonLat[]): LonLat {
  let x = 0;
  let y = 0;
  let z = 0;
  for (const [lon, lat] of points) {
    const cos = Math.cos(lat / DEGREES);
    x += cos * Math.cos(lon / DEGREES);
    y += cos * Math.sin(lon / DEGREES);
    z += Math.sin(lat / DEGREES);
  }
  return [Math.atan2(y, x) * DEGREES, Math.atan2(z, Math.hypot(x, y)) * DEGREES];
}

export function extentOf(points: readonly LonLat[]): Extent | null {
  if (points.length === 0) return null;
  let center = meanPoint(points);
  let radius = 0;
  for (let round = 0; round < 24; round += 1) {
    const farthest = points.reduce((best, point) => (angularDistance(center, point) > angularDistance(center, best) ? point : best));
    radius = angularDistance(center, farthest) * DEGREES;
    const pull = 0.5 / (round + 2);
    center = meanPoint([...new Array<LonLat>(Math.round((1 - pull) * 100)).fill(center), ...new Array<LonLat>(Math.round(pull * 100)).fill(farthest)]);
  }
  return { center, radius: Math.min(MAX_RADIUS, Math.max(MIN_RADIUS, radius)) };
}

export function stepExtent(campaign: ChronicleCampaign, step: StoryStep): Extent | null {
  const events = campaign.events.filter((event) => step.events.includes(event.id)).map((event) => event.coordinates);
  const arcs = campaign.arcs.filter((arc) => step.arcs.includes(arc.id)).flatMap((arc) => arc.path);
  const zones = campaign.territories.filter((zone) => step.territories.includes(zone.id)).flatMap((zone) => zone.polygon);
  const core = extentOf([...events, ...arcs]);
  const whole = extentOf([...events, ...arcs, ...zones]);
  if (!core || !whole) return core ?? whole;
  const heart = extentOf(events);
  if (heart && core.radius > WIDE_RADIUS && heart.radius < WIDE_RADIUS) return { center: meanPoint([heart.center, heart.center, core.center]), radius: WIDE_RADIUS };
  return whole.radius <= Math.max(BACKDROP_LIMIT, core.radius * 1.5) ? whole : { center: core.center, radius: Math.max(core.radius, BACKDROP_LIMIT * 0.8) };
}

export const figureExtent = (figure: KeyFigure): Extent | null => extentOf(figure.places.map((place) => place.coordinates));
