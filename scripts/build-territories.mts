import { mkdir, rm, writeFile } from "node:fs/promises";
import { gzipSync } from "node:zlib";
import { CATALOG, loadChronicle } from "../src/data/catalog";
import { storyOf } from "../src/data/story";
import type { TerritoryZone } from "../src/types/chronicle";
import { signedDistance } from "./distance-field.mjs";
import { EARLY_SOURCES } from "./territories/early.mjs";
import { LATE_SOURCES } from "./territories/late.mjs";
import { REGIONAL_SOURCES } from "./territories/regional.mjs";
import { loadPolities, type Shape } from "./territories/polities.mjs";
import { fill, type Frame, landMask, loadLand, spread } from "./territories/raster.mjs";
import type { BorderSource } from "./territories/source.mjs";

interface Stage {
  readonly years: number[];
  readonly mask: Uint8Array;
}

const OUT_DIR = "public/data/territories";
const SOURCES: Readonly<Record<string, BorderSource>> = { ...EARLY_SOURCES, ...LATE_SOURCES, ...REGIONAL_SOURCES };
const TEXTURE = 224;
const SUPERSAMPLE = 3;
const SHORE_REACH = 0.55;
const SAME_SHAPE = 0.985;
const MIN_OVERLAP = 0.12;

const polities = await loadPolities();
const land = await loadLand();

function unwrap(zone: TerritoryZone): [number, number][] {
  const origin = zone.polygon[0]?.[0] ?? 0;
  return zone.polygon.map(([lon, lat]) => [origin + ((((lon - origin + 180) % 360) + 360) % 360) - 180, lat]);
}

function frameOf(west: number, south: number, east: number, north: number, long: number): Frame {
  const low = Math.max(-89, south);
  const high = Math.min(89, north);
  const squeeze = Math.max(0.2, Math.cos((((low + high) / 2) * Math.PI) / 180));
  const cell = Math.max((east - west) * squeeze, high - low) / long;
  const even = (value: number): number => Math.max(8, Math.round(value / SUPERSAMPLE)) * SUPERSAMPLE;
  return { west, south: low, width: east - west, height: high - low, columns: even(((east - west) * squeeze) / cell), rows: even((high - low) / cell) };
}

function maskAt(year: number, source: BorderSource, authored: Shape, frame: Frame): Uint8Array {
  const labels = new Uint8Array(frame.columns * frame.rows);
  const cell = frame.height / frame.rows;
  const ground = landMask(land, frame);
  const alive = polities.filter((polity) => polity.from <= year && polity.to >= year);
  for (const polity of alive) if (!source.names.includes(polity.name)) fill(polity.shape, frame, labels, 2);
  for (const polity of alive) if (source.names.includes(polity.name)) fill(polity.shape, frame, labels, 1);
  const shore = ground.map((value) => (value === 0 ? 1 : 0));
  spread(shore, frame, Math.round(SHORE_REACH / cell));
  for (let i = 0; i < labels.length; i += 1) {
    if (ground[i] === 0) labels[i] = 0;
    else if (labels[i] === 0 && shore[i] === 0) labels[i] = 2;
  }
  spread(labels, frame, Math.round(SHORE_REACH / cell));
  const inside = labels.map((value) => (value === 1 ? 1 : 0));
  if (source.clip === undefined) return inside;
  const allowed = new Uint8Array(inside.length);
  fill(authored, frame, allowed, 1);
  spread(allowed, frame, Math.round((source.clip * 1.3) / cell));
  return inside.map((value, i) => value & allowed[i]!);
}

function bounds(masks: readonly Uint8Array[], frame: Frame): [number, number, number, number] {
  let [left, bottom, right, top] = [frame.columns, frame.rows, -1, -1];
  for (const mask of masks) {
    for (let i = 0; i < mask.length; i += 1) {
      if (mask[i] === 0) continue;
      const x = i % frame.columns;
      const y = Math.floor(i / frame.columns);
      left = Math.min(left, x);
      right = Math.max(right, x + 1);
      bottom = Math.min(bottom, y);
      top = Math.max(top, y + 1);
    }
  }
  const lon = frame.width / frame.columns;
  const lat = frame.height / frame.rows;
  return [frame.west + left * lon, frame.south + bottom * lat, frame.west + right * lon, frame.south + top * lat];
}

function overlap(a: Uint8Array, b: Uint8Array): number {
  let both = 0;
  let either = 0;
  for (let i = 0; i < a.length; i += 1) {
    both += a[i]! & b[i]!;
    either += a[i]! | b[i]!;
  }
  return either === 0 ? 0 : both / either;
}

function encode(mask: Uint8Array, frame: Frame, range: number): { bytes: Uint8Array; depth: number } {
  const cell = frame.height / frame.rows;
  const fine = signedDistance(mask.map((value) => value * 255), frame.columns, frame.rows, range / cell);
  const columns = frame.columns / SUPERSAMPLE;
  const rows = frame.rows / SUPERSAMPLE;
  const bytes = new Uint8Array(columns * rows);
  let deepest = 0;
  for (let row = 0; row < rows; row += 1) {
    let previous = 0;
    for (let column = 0; column < columns; column += 1) {
      let sum = 0;
      for (let k = 0; k < SUPERSAMPLE ** 2; k += 1) sum += fine[(row * SUPERSAMPLE + Math.floor(k / SUPERSAMPLE)) * frame.columns + column * SUPERSAMPLE + (k % SUPERSAMPLE)]!;
      const value = Math.round(sum / SUPERSAMPLE ** 2);
      deepest = Math.max(deepest, value);
      bytes[row * columns + column] = (value - previous) & 255;
      previous = value;
    }
  }
  return { bytes, depth: (deepest / 255 - 0.5) * 2 * range };
}

function stagesOf(years: readonly number[], source: BorderSource, authored: Shape, frame: Frame): Stage[] {
  const stages: Stage[] = [];
  for (const year of years) {
    const clamped = Math.min(source.to ?? Infinity, Math.max(source.from ?? -Infinity, year));
    const mask = maskAt(clamped, source, authored, frame);
    if (!mask.includes(1)) continue;
    const last = stages.at(-1);
    if (last && overlap(last.mask, mask) > SAME_SHAPE) last.years.push(year);
    else stages.push({ years: [year], mask });
  }
  return stages;
}

function buildZone(zone: TerritoryZone, years: readonly number[]): { head: object; chunks: Uint8Array[] } | null {
  const source = SOURCES[zone.id];
  if (!source || years.length === 0) return null;
  const outline = unwrap(zone);
  const authored: Shape = [[outline]];
  const lons = outline.map(([lon]) => lon);
  const lats = outline.map(([, lat]) => lat);
  const [west, south, east, north] = [Math.min(...lons), Math.min(...lats), Math.max(...lons), Math.max(...lats)];
  const pad = Math.min(14, Math.max(3, Math.max(east - west, north - south) * 0.4));
  const search = frameOf(west - pad, south - pad, east + pad, north + pad, 360);
  const rough = stagesOf(years, source, authored, search);
  const drawn = new Uint8Array(search.columns * search.rows);
  fill(authored, search, drawn, 1);
  const ground = landMask(land, search);
  const onLand = (value: number, i: number): number => value & ground[i]!;
  const score = Math.max(0, ...rough.map((stage) => overlap(stage.mask.map(onLand), drawn.map(onLand))));
  if (score < MIN_OVERLAP) {
    console.log(`${zone.id.padEnd(32)} no match (${score.toFixed(2)})`);
    return null;
  }
  const [left, bottom, right, top] = bounds(rough.map((stage) => stage.mask), search);
  const extent = Math.max(right - left, top - bottom);
  const range = Math.min(9, Math.max(1, extent * 0.2));
  const margin = Math.max(0.6, range * 0.35);
  const frame = frameOf(left - margin, bottom - margin, right + margin, top + margin, TEXTURE * SUPERSAMPLE);
  const stages = stagesOf(years, source, authored, frame);
  const encoded = stages.map((stage) => encode(stage.mask, frame, range));
  console.log(`${zone.id.padEnd(32)} ${score.toFixed(2)} ${stages.map((stage) => stage.years.join(",")).join(" | ")}`);
  return {
    head: {
      id: zone.id,
      frame: [frame.west, frame.south, frame.width, frame.height].map((value) => Number(value.toFixed(4))),
      size: [frame.columns / SUPERSAMPLE, frame.rows / SUPERSAMPLE],
      range: Number(range.toFixed(3)),
      stages: stages.map((stage, i) => ({ years: stage.years, depth: Number(encoded[i]!.depth.toFixed(2)) })),
    },
    chunks: encoded.map(({ bytes }) => bytes),
  };
}

const only = process.argv.slice(2);
if (only.length === 0) await rm(OUT_DIR, { recursive: true, force: true });
await mkdir(OUT_DIR, { recursive: true });
let total = 0;
for (const entry of CATALOG.filter(({ id }) => only.length === 0 || only.includes(id))) {
  const campaign = await loadChronicle(entry.id, "en");
  if (!campaign) continue;
  const { steps } = storyOf(campaign);
  const zones = campaign.territories.flatMap((zone) => {
    const years = [...new Set(steps.filter((step) => step.territories.includes(zone.id)).map((step) => Math.round(step.year)))];
    return buildZone(zone, years) ?? [];
  });
  if (zones.length === 0) continue;
  const head = Buffer.from(JSON.stringify(zones.map((zone) => zone.head)));
  const size = Buffer.alloc(4);
  size.writeUInt32LE(head.length);
  const packed = gzipSync(Buffer.concat([size, head, ...zones.flatMap((zone) => zone.chunks)]), { level: 9 });
  await writeFile(`${OUT_DIR}/${entry.id}.bin`, packed);
  total += packed.length;
}
console.log(`${(total / 1024 / 1024).toFixed(2)} MB`);
