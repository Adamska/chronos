import type { Feature, MultiPolygon, Polygon, Position } from "geojson";
import { feature } from "topojson-client";
import type { GeometryCollection, Topology } from "topojson-specification";
import { LANGUAGE_STYLES, RELIGION_STYLES } from "@/data/world/regionStyles";
import { REGION_HISTORIES } from "@/data/world/regions";
import type { LonLat } from "@/types/chronicle";
import type { CategoryStyle, LanguageId, RegionHistory, ReligionId, Timeline } from "@/types/world";

export type RegionKind = "religion" | "language";

export interface RegionShape {
  readonly history: RegionHistory;
  readonly feature: Feature<Polygon | MultiPolygon>;
}

type CountryFeature = Feature<Polygon | MultiPolygon, { name: string }> & { id?: string };

const FILL_ALPHA = 0.6;
const HATCHES_ACROSS = 512;
let shapes: Promise<RegionShape[]> | null = null;

export function timelineValue<T extends string>(timeline: Timeline<T>, year: number): T | null {
  let value: T | null = timeline[0]?.[1] ?? null;
  for (const [from, entry] of timeline) {
    if (from > year) break;
    value = entry;
  }
  return value;
}

async function loadDivided(): Promise<Topology & { divided: readonly string[] }> {
  const response = await fetch("/data/regions.json");
  if (!response.ok) throw new Error(`Regions answered ${response.status}`);
  return (await response.json()) as Topology & { divided: readonly string[] };
}

const featuresOf = (topology: Topology, name: string): readonly CountryFeature[] =>
  (feature(topology, topology.objects[name] as GeometryCollection<{ name: string }>) as unknown as { features: CountryFeature[] }).features;

export function loadRegionShapes(): Promise<RegionShape[]> {
  shapes ??= Promise.all([import("world-atlas/countries-50m.json"), loadDivided()]).then(([module, divided]) => {
    const countries = (module.default ?? module) as unknown as Topology;
    const split = new Set(divided.divided);
    const byId = new Map(REGION_HISTORIES.map((history) => [history.id, history]));
    const whole = featuresOf(countries, "countries").filter((entry) => !split.has(String(entry.id)));
    return [...whole, ...featuresOf(divided, "regions")].flatMap((entry) => {
      const history = byId.get(String(entry.id ?? entry.properties.name)) ?? byId.get(entry.properties.name);
      return history ? [{ history, feature: entry }] : [];
    });
  });
  return shapes;
}

export function minorValue(history: RegionHistory, kind: RegionKind, year: number): ReligionId | LanguageId | null {
  const timeline = kind === "religion" ? history.minorReligion : history.minorLanguage;
  const value = timeline ? timelineValue<ReligionId | LanguageId | "none">(timeline, year) : null;
  return value === "none" || value === regionValue(history, kind, year) ? null : value;
}

const polygonsOf = ({ geometry }: Feature<Polygon | MultiPolygon>): readonly Position[][][] => (geometry.type === "Polygon" ? [geometry.coordinates] : geometry.coordinates);

function trace(context: CanvasRenderingContext2D, shape: RegionShape, width: number): void {
  const scale = width / 360;
  for (const ring of polygonsOf(shape.feature).flat()) {
    ring.forEach(([lon = 0, lat = 0], index) => {
      const x = (lon + 180) * scale;
      const y = (90 - lat) * scale;
      if (index === 0) context.moveTo(x, y);
      else context.lineTo(x, y);
    });
    context.closePath();
  }
}

function contains(shape: RegionShape, [lon, lat]: LonLat): boolean {
  let inside = false;
  for (const ring of polygonsOf(shape.feature).flat()) {
    for (let i = 0, j = ring.length - 1; i < ring.length; j = i, i += 1) {
      const [ax = 0, ay = 0] = ring[i] ?? [];
      const [bx = 0, by = 0] = ring[j] ?? [];
      if (ay > lat !== by > lat && lon < ((bx - ax) * (lat - ay)) / (by - ay) + ax) inside = !inside;
    }
  }
  return inside;
}

function hatchPattern(context: CanvasRenderingContext2D, color: string, size: number): CanvasPattern | null {
  const tile = document.createElement("canvas");
  tile.width = size;
  tile.height = size;
  const brush = tile.getContext("2d");
  if (!brush) return null;
  brush.strokeStyle = color;
  brush.lineWidth = size * 0.32;
  for (const shift of [-size, 0, size]) {
    brush.beginPath();
    brush.moveTo(shift - 1, size + 1);
    brush.lineTo(shift + size + 1, -1);
    brush.stroke();
  }
  return context.createPattern(tile, "repeat");
}

export function regionValue(history: RegionHistory, kind: RegionKind, year: number): ReligionId | LanguageId | null {
  return kind === "religion" ? timelineValue(history.religion, year) : timelineValue(history.language, year);
}

export function regionColor(kind: RegionKind, value: ReligionId | LanguageId): string {
  return kind === "religion" ? (RELIGION_STYLES[value as ReligionId]?.color ?? "#777") : (LANGUAGE_STYLES[value as LanguageId]?.color ?? "#777");
}

export async function rasterizeRegions(kind: RegionKind, year: number, width: number, previousKey: string) {
  const list = await loadRegionShapes();
  const values = list.map((shape) => regionValue(shape.history, kind, year));
  const minors = list.map((shape) => minorValue(shape.history, kind, year));
  const key = `${kind}:${values.join(",")}:${minors.join(",")}`;
  if (key === previousKey) return "unchanged" as const;
  const height = width / 2;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d", { willReadFrequently: true });
  if (!context) return null;
  const groups = new Map<string, RegionShape[]>();
  list.forEach((shape, index) => {
    const value = values[index];
    if (value) groups.set(value, [...(groups.get(value) ?? []), shape]);
  });
  context.lineJoin = "round";
  groups.forEach((members, value) => {
    const color = regionColor(kind, value as ReligionId | LanguageId);
    context.beginPath();
    members.forEach((shape) => trace(context, shape, width));
    context.globalAlpha = 1;
    context.fillStyle = color;
    context.fill("evenodd");
    context.lineWidth = width / 2048;
    context.strokeStyle = color;
    context.stroke();
  });
  list.forEach((shape, index) => {
    const minor = minors[index];
    const pattern = minor ? hatchPattern(context, regionColor(kind, minor), Math.round(width / HATCHES_ACROSS)) : null;
    if (!pattern) return;
    context.beginPath();
    trace(context, shape, width);
    context.fillStyle = pattern;
    context.fill();
  });
  context.globalCompositeOperation = "destination-in";
  context.globalAlpha = FILL_ALPHA;
  context.fillStyle = "#000";
  context.fillRect(0, 0, width, height);
  return { key, width, height, pixels: context.getImageData(0, 0, width, height).data };
}

const GRID = 360;
const SPACING = 9;

export async function regionGrid(kind: RegionKind, year: number, locale: "en" | "fr") {
  const list = await loadRegionShapes();
  const values = list.map((shape) => regionValue(shape.history, kind, year));
  const canvas = document.createElement("canvas");
  canvas.width = GRID;
  canvas.height = GRID / 2;
  const context = canvas.getContext("2d", { willReadFrequently: true });
  if (!context) return null;
  const present = [...new Set(values.filter((value) => value !== null))];
  present.forEach((value, index) => {
    context.beginPath();
    list.forEach((shape, at) => values[at] === value && trace(context, shape, GRID));
    context.lineWidth = 1.8;
    context.fillStyle = context.strokeStyle = `rgb(${(index + 1) * SPACING} 0 0)`;
    context.fill("evenodd");
    context.stroke();
  });
  const { data } = context.getImageData(0, 0, GRID, GRID / 2);
  const cells = new Uint8Array(GRID * (GRID / 2)).map((_, cell) => ((data[cell * 4 + 3] ?? 0) > 200 ? Math.round((data[cell * 4] ?? 0) / SPACING) : 0));
  const styles: Readonly<Record<string, CategoryStyle>> = kind === "religion" ? RELIGION_STYLES : LANGUAGE_STYLES;
  const names = present.map((value) => (styles[value]?.[locale] ?? "").replace(/ \(.*\)/, ""));
  return { key: `${kind}:${locale}:${values.join(",")}`, cells, width: GRID, height: GRID / 2, names };
}

export async function regionAt(point: LonLat): Promise<RegionHistory | null> {
  const list = await loadRegionShapes();
  return list.find((shape) => contains(shape, point))?.history ?? null;
}

export async function regionTally(kind: RegionKind, year: number): Promise<Map<string, number>> {
  const list = await loadRegionShapes();
  const tally = new Map<string, number>();
  for (const shape of list) {
    const value = regionValue(shape.history, kind, year);
    if (value) tally.set(value, (tally.get(value) ?? 0) + 1);
  }
  return tally;
}
