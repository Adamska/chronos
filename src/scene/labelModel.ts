import type { Vector3 } from "three";
import { CITIES } from "@/data/cities";
import { placeAt } from "@/data/figurePlaces";
import { CHOKEPOINTS } from "@/data/geography";
import { storyOf } from "@/data/story";
import { lonLatToVector3 } from "@/geo/sphericalMath";
import { localChokepoint, localCityName } from "@/i18n/reference";
import type { CityRecord } from "@/types/atlas";
import type { ChronicleCampaign, HistoricalEvent } from "@/types/chronicle";
import type { KeyFigure } from "@/types/story";
import type { TradeRoute, WorldEvent } from "@/types/world";

export type LabelKind = "event" | "chokepoint" | "city" | "world" | "figure" | "route";

export interface LabelSpec {
  readonly id: string;
  readonly kind: LabelKind;
  readonly text: string;
  readonly priority: number;
  readonly anchor: Vector3;
  readonly event?: HistoricalEvent;
  readonly city?: CityRecord;
  readonly world?: WorldEvent;
  readonly figure?: KeyFigure;
  readonly stepId?: string;
  readonly route?: TradeRoute;
  readonly stops?: readonly Vector3[];
}

const cache = new WeakMap<ChronicleCampaign, readonly LabelSpec[]>();
const cityCache = new WeakMap<ChronicleCampaign, readonly LabelSpec[]>();
const EMPTY: readonly LabelSpec[] = [];

export const labelNodes = new Map<string, HTMLDivElement>();

function medallions(campaign: ChronicleCampaign): LabelSpec[] {
  const story = storyOf(campaign);
  return story.steps.flatMap((step) => {
    const around = campaign.events.filter((event) => step.events.includes(event.id)).map((event) => event.coordinates);
    return step.figures.flatMap((id) => {
      const figure = story.figures.find((entry) => entry.id === id);
      const place = figure ? placeAt(figure, step.year, around) : null;
      if (!figure || !place) return [];
      return [{ id: `medal-${step.id}-${id}`, kind: "figure" as const, text: figure.name, priority: 10, anchor: lonLatToVector3(place[0], place[1], 1.008), figure, stepId: step.id }];
    });
  });
}

function build(campaign: ChronicleCampaign): LabelSpec[] {
  const events: LabelSpec[] = campaign.events.map((event) => ({
    id: event.id,
    kind: "event",
    text: event.title,
    priority: 20 + event.significance * 10,
    anchor: lonLatToVector3(event.coordinates[0], event.coordinates[1], 1.008),
    event,
  }));
  const straits: LabelSpec[] = CHOKEPOINTS.map((point) => ({
    id: `strait-${point.id}`,
    kind: "chokepoint",
    text: localChokepoint(point.id, point).name,
    priority: 8 + point.rank * 4,
    anchor: lonLatToVector3(point.coordinates[0], point.coordinates[1], 1.006),
  }));
  return [...events, ...straits, ...medallions(campaign)].sort((a, b) => b.priority - a.priority);
}

let cityLabelCache: readonly LabelSpec[] | null = null;

const cityLabels = (): readonly LabelSpec[] =>
  (cityLabelCache ??= CITIES.map((city) => ({
    id: `city-${city.id}`,
    kind: "city",
    text: localCityName(city.id, city.name),
    priority: 0,
    anchor: lonLatToVector3(city.coordinates[0], city.coordinates[1], 1.006),
    city,
  })));

export function labelsFor(campaign: ChronicleCampaign | null, withCities = false): readonly LabelSpec[] {
  if (!campaign) return EMPTY;
  const store = withCities ? cityCache : cache;
  const cached = store.get(campaign);
  if (cached) return cached;
  const labels = withCities ? [...build(campaign), ...cityLabels()] : build(campaign);
  store.set(campaign, labels);
  return labels;
}

const worldCache = new WeakMap<readonly WorldEvent[], readonly LabelSpec[]>();
const NO_WORLD: readonly WorldEvent[] = [];

export function worldLabelsFor(events: readonly WorldEvent[] | undefined): readonly LabelSpec[] {
  const list = events ?? NO_WORLD;
  const cached = worldCache.get(list);
  if (cached) return cached;
  const specs = list.map((event) => ({
    id: event.id,
    kind: "world" as const,
    text: event.title,
    priority: 30 + event.significance * 8,
    anchor: lonLatToVector3(event.coordinates[0], event.coordinates[1], 1.008),
    world: event,
  }));
  worldCache.set(list, specs);
  return specs;
}

const combined = new WeakMap<readonly LabelSpec[], WeakMap<readonly LabelSpec[], readonly LabelSpec[]>>();

export function combineLabels(base: readonly LabelSpec[], extra: readonly LabelSpec[]): readonly LabelSpec[] {
  if (extra.length === 0) return base;
  const inner = combined.get(base) ?? new WeakMap<readonly LabelSpec[], readonly LabelSpec[]>();
  combined.set(base, inner);
  const cached = inner.get(extra);
  if (cached) return cached;
  const seen = new Set(base.map((label) => label.id));
  const merged = [...base, ...extra.filter((label) => !seen.has(label.id))].sort((a, b) => b.priority - a.priority);
  inner.set(extra, merged);
  return merged;
}
