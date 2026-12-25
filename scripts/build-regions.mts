import { existsSync } from "node:fs";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { geoArea, geoCentroid } from "d3-geo";
import type { Feature, FeatureCollection, MultiPolygon, Polygon } from "geojson";
import { mergeArcs, quantize } from "topojson-client";
import { topology } from "topojson-server";
import { filter, filterWeight, presimplify, quantile, simplify } from "topojson-simplify";
import type { GeometryCollection, Topology } from "topojson-specification";
import { REGION_HISTORIES } from "../src/data/world/regions";
import { COUNTRY_RULES } from "./regions/rules.mjs";

type Shape = Feature<Polygon | MultiPolygon, Record<string, string | null>>;

const SOURCE = "https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_10m_admin_1_states_provinces.geojson";
const CACHE = ".cache/ne/admin1.geojson";
const OUT = "public/data/regions.json";
const KEEP = 0.06;
const GRID = 16_000;

if (!existsSync(CACHE)) {
  await mkdir(".cache/ne", { recursive: true });
  await writeFile(CACHE, Buffer.from(await (await fetch(SOURCE)).arrayBuffer()));
}
const provinces = (JSON.parse(await readFile(CACHE, "utf8")) as FeatureCollection<Polygon | MultiPolygon, Record<string, string | null>>).features as Shape[];
const countryIds = new Map(REGION_HISTORIES.filter(({ id }) => !/^[a-z]{2}-/.test(id)).map(({ id, name }) => [name, id]));
const matched = new Set<string>();
const divided = new Set<string>();

function wound(geometry: Polygon | MultiPolygon): MultiPolygon {
  const polygons = geometry.type === "Polygon" ? [geometry.coordinates] : geometry.coordinates;
  return {
    type: "MultiPolygon",
    coordinates: polygons.map((rings) => (geoArea({ type: "Polygon", coordinates: rings }) > 2 * Math.PI ? rings.map((ring) => [...ring].reverse()) : rings)),
  };
}

const labelled = provinces.flatMap((shape): Feature<Polygon | MultiPolygon, { region: string }>[] => {
  const admin = shape.properties.admin ?? "";
  const rules = COUNTRY_RULES[admin];
  if (!rules) return [];
  const geometry = wound(shape.geometry);
  const [lon, lat] = geoCentroid(geometry);
  const about = { admin, name: shape.properties.name ?? "", area: shape.properties.region ?? "", lon, lat };
  const rule = rules.find(([, test]) => test(about));
  const own = countryIds.get(admin) ?? countryIds.get(admin.replace("United Republic of ", "").replace("Bosnia and Herzegovina", "Bosnia and Herz.").replace("Ivory Coast", "Côte d'Ivoire"));
  if (!rule && !own) throw new Error(`No country history for ${admin}`);
  if (own) divided.add(own);
  const region = rule?.[0] ?? own ?? "";
  matched.add(region);
  return [{ type: "Feature", properties: { region }, geometry }];
});

const missing = REGION_HISTORIES.filter(({ id }) => /^[a-z]{2}-/.test(id) && !matched.has(id)).map(({ id }) => id);
if (missing.length > 0) console.warn(`Regions without provinces: ${missing.join(", ")}`);

const raw = topology({ provinces: { type: "FeatureCollection", features: labelled } }) as unknown as Topology;
const weighted = presimplify(raw);
const thinned = filter(simplify(weighted, quantile(weighted, KEEP)), filterWeight(weighted, 2e-5)) as Topology;
const source = thinned.objects.provinces as GeometryCollection<{ region: string }>;
const groups = Map.groupBy(source.geometries.filter((geometry) => geometry.type === "Polygon" || geometry.type === "MultiPolygon"), (geometry) => geometry.properties?.region ?? "");
const merged: Topology = {
  ...thinned,
  objects: { regions: { type: "GeometryCollection", geometries: [...groups].map(([id, members]) => ({ ...mergeArcs(thinned, members as never), id })) } },
};

const used = new Map<number, number>();
const arcs: Topology["arcs"] = [];
const remap = (value: unknown): unknown => {
  if (Array.isArray(value)) return value.map(remap);
  const index = value as number;
  const real = index < 0 ? ~index : index;
  if (!used.has(real)) {
    used.set(real, arcs.length);
    arcs.push(merged.arcs[real]!);
  }
  const next = used.get(real)!;
  return index < 0 ? ~next : next;
};
for (const geometry of (merged.objects.regions as GeometryCollection).geometries) if ("arcs" in geometry) geometry.arcs = remap(geometry.arcs) as never;
const json = JSON.stringify({ ...quantize({ ...merged, arcs, transform: undefined } as never, GRID), divided: [...divided] });
await writeFile(OUT, json);
console.log(`${groups.size} regions, ${(json.length / 1024).toFixed(0)} KB`);
