import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { createRequire } from "node:module";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { geoArea, geoEquirectangular, geoPath } from "d3-geo";
import type { FeatureCollection, MultiPolygon, Polygon, Position } from "geojson";
import sharp from "sharp";
import { feature } from "topojson-client";
import type { GeometryObject, Topology } from "topojson-specification";
import { signedDistance } from "./distance-field.mts";

const WIDTH = 8192;
const HEIGHT = WIDTH / 2;
const COAST_RANGE = 40;
const RIVER_RANGE = 14;
const RASTER = "NE2_50M_SR_W";
const RASTER_URL = `https://naciscdn.org/naturalearth/50m/raster/${RASTER}.zip`;
const VECTOR_URL = "https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const cache = path.join(root, "node_modules", ".cache", "chronos", "natural-earth");
const output = path.join(root, "public", "textures");
const require = createRequire(import.meta.url);
const pixels = { limitInputPixels: false, unlimited: true } as const;
const projection = geoEquirectangular().scale(WIDTH / (2 * Math.PI)).translate([WIDTH / 2, HEIGHT / 2]).precision(0.05);
const toPath = geoPath(projection).digits(2);

async function cached(name: string, url: string): Promise<string> {
  const file = path.join(cache, name);
  if (existsSync(file)) return file;
  const response = await fetch(url);
  if (!response.ok) throw new Error(`${url} answered ${response.status}`);
  await writeFile(file, Buffer.from(await response.arrayBuffer()));
  return file;
}

const loadVector = async (name: string): Promise<FeatureCollection> => JSON.parse(await readFile(await cached(`${name}.json`, `${VECTOR_URL}/${name}.geojson`), "utf8")) as FeatureCollection;

async function rasterize(markup: string): Promise<Uint8Array> {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${WIDTH}" height="${HEIGHT}"><rect width="100%" height="100%" fill="#000"/>${markup}</svg>`;
  return new Uint8Array(await sharp(Buffer.from(svg), pixels).extractChannel(0).raw().toBuffer());
}

function orient(rings: Position[][]): Position[][] {
  return geoArea({ type: "Polygon", coordinates: rings }) > 2 * Math.PI ? rings.map((ring) => [...ring].reverse()) : rings;
}

async function landMask(): Promise<Uint8Array> {
  const topology = require("world-atlas/land-10m.json") as Topology;
  const collection = feature(topology, topology.objects.land as GeometryObject) as unknown as FeatureCollection<MultiPolygon | Polygon>;
  const polygons = collection.features.flatMap(({ geometry }) => (geometry.type === "Polygon" ? [geometry.coordinates] : geometry.coordinates));
  const land = polygons.map(orient).map((coordinates) => `<path d="${toPath({ type: "Polygon", coordinates })}" fill="#fff" fill-rule="evenodd"/>`);
  const lakes = await loadVector("ne_50m_lakes");
  const natural = lakes.features.filter((lake) => lake.properties?.featurecla !== "Reservoir");
  return rasterize(`${land.join("")}${natural.map((lake) => `<path d="${toPath(lake)}" fill="#000"/>`).join("")}`);
}

async function riverMask(): Promise<Uint8Array> {
  const rivers = await loadVector("ne_50m_rivers_lake_centerlines");
  const strokes = rivers.features.map((river) => {
    const rank = Number(river.properties?.scalerank ?? 6);
    return `<path d="${toPath(river)}" fill="none" stroke="#fff" stroke-linecap="round" stroke-linejoin="round" stroke-width="${Math.max(1.1, 3.6 - rank * 0.42).toFixed(2)}"/>`;
  });
  return rasterize(strokes.join(""));
}

async function main(): Promise<void> {
  await Promise.all([mkdir(cache, { recursive: true }), mkdir(output, { recursive: true })]);
  const archive = await cached(`${RASTER}.zip`, RASTER_URL);
  const tif = path.join(cache, `${RASTER}.tif`);
  if (!existsSync(tif)) execFileSync("unzip", ["-o", "-j", archive, "*.tif", "-d", cache]);

  const [land, rivers] = await Promise.all([landMask(), riverMask()]);
  const coastField = signedDistance(land, WIDTH, HEIGHT, COAST_RANGE);
  const riverField = signedDistance(rivers, WIDTH, HEIGHT, RIVER_RANGE);
  const fields = Buffer.alloc(WIDTH * HEIGHT * 3);
  for (let i = 0; i < coastField.length; i += 1) {
    fields[i * 3] = coastField[i] ?? 0;
    fields[i * 3 + 1] = riverField[i] ?? 0;
  }
  const packed = sharp(fields, { raw: { width: WIDTH, height: HEIGHT, channels: 3 }, ...pixels });
  const painted = sharp(tif, pixels).removeAlpha();

  await Promise.all([
    painted.clone().resize(WIDTH, HEIGHT, { kernel: "lanczos3" }).webp({ quality: 80, effort: 5 }).toFile(path.join(output, "earth-8k.webp")),
    painted.clone().resize(4096, 2048, { kernel: "lanczos3" }).webp({ quality: 82, effort: 5 }).toFile(path.join(output, "earth-4k.webp")),
    painted.clone().resize(1024, 512, { kernel: "lanczos3" }).webp({ quality: 70, effort: 5 }).toFile(path.join(output, "earth-1k.webp")),
    packed.clone().resize(4096, 2048, { kernel: "cubic" }).webp({ lossless: true, effort: 4 }).toFile(path.join(output, "earth-fields.webp")),
    packed.clone().resize(2048, 1024, { kernel: "cubic" }).webp({ quality: 92, effort: 6 }).toFile(path.join(output, "earth-fields-2k.webp")),
  ]);
}

await main();
