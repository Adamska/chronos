import { readFile, readdir, writeFile } from "node:fs/promises";
import type { PolityProperties } from "../src/geo/borderRaster";
import { CATALOG, loadChronicle } from "../src/data/catalog";
import { EARLY_SOURCES } from "./territories/early.mjs";
import { LATE_SOURCES } from "./territories/late.mjs";
import { REGIONAL_SOURCES } from "./territories/regional.mjs";

const FOLDER = "public/data/borders";
const OUT = "public/data/polities.json";
const SOURCES = { ...EARLY_SOURCES, ...LATE_SOURCES, ...REGIONAL_SOURCES };
const STORIES_EACH = 3;

const spans = new Map<string, Map<number, PolityProperties>>();
for (const file of (await readdir(FOLDER)).filter((name) => /^-?\d+\.json$/.test(name))) {
  const topology = JSON.parse(await readFile(`${FOLDER}/${file}`, "utf8"));
  for (const { properties } of topology.objects.polities.geometries as { properties: PolityProperties }[]) {
    const known = spans.get(properties.name) ?? new Map<number, PolityProperties>();
    const previous = known.get(properties.from);
    known.set(properties.from, previous && previous.to > properties.to ? previous : properties);
    spans.set(properties.name, known);
  }
}

const told = new Map<string, string[]>();
for (const { id } of CATALOG) {
  const campaign = await loadChronicle(id);
  for (const zone of campaign?.territories ?? []) {
    for (const name of SOURCES[zone.id]?.names ?? []) {
      const stories = told.get(name) ?? [];
      if (!stories.includes(id)) told.set(name, [...stories, id]);
    }
  }
}

const out: Record<string, readonly [end: number, sizes: readonly number[], stories?: readonly string[]]> = {};
for (const [name, known] of [...spans].sort(([a], [b]) => a.localeCompare(b))) {
  const steps = [...known.values()].sort((a, b) => a.from - b.from);
  const sizes = steps.filter((step, index) => step.area !== steps[index - 1]?.area).flatMap((step) => [step.from, Math.round(step.area / 1000)]);
  const end = Math.max(...steps.map((step) => step.to));
  const stories = told.get(name)?.slice(0, STORIES_EACH);
  out[name] = stories ? [end, sizes, stories] : [end, sizes];
}
const text = JSON.stringify(out);
await writeFile(OUT, text);
console.log(`${Object.keys(out).length} polities, ${(text.length / 1000).toFixed(0)} KB`);
