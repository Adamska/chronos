import { readFile, writeFile } from "node:fs/promises";
import { geoEquirectangular, geoPath } from "d3-geo";
import sharp from "sharp";
import { feature } from "topojson-client";
import type { GeometryCollection, Topology } from "topojson-specification";
import { activePolities, colorFor } from "../src/geo/borderRaster";

const CELL = { width: 480, height: 190 } as const;
const COLUMNS = 7;
const WEST = -172;
const NORTH = 78;
const SPAN = 360;

const range = (from: number, to: number, step: number): number[] => Array.from({ length: Math.floor((to - from) / step) + 1 }, (_, index) => from + index * step);
const years = [...range(-3400, -1000, 400), ...range(-800, 1400, 100), ...range(1450, 1900, 50), 1925, 1950, 1975, 2000];

const world = JSON.parse(await readFile("node_modules/world-atlas/land-110m.json", "utf8")) as Topology;
const land = feature(world, world.objects.land as GeometryCollection);
const index = JSON.parse(await readFile("public/data/borders/index.json", "utf8")) as { bins: { bin: number; file: string }[] };
const scale = CELL.width / ((SPAN * Math.PI) / 180);
const projection = geoEquirectangular()
  .rotate([-(WEST + SPAN / 2), 0])
  .scale(scale)
  .translate([CELL.width / 2, (NORTH * Math.PI * scale) / 180])
  .precision(0.4);
const path = geoPath(projection).digits(1);
const ground = path(land) ?? "";

async function cell(year: number): Promise<Buffer> {
  const bin = index.bins.filter((entry) => entry.bin <= year).at(-1) ?? index.bins[0]!;
  const topology = JSON.parse(await readFile(`public/data/borders/${bin.file}`, "utf8")) as Topology;
  const states = [...activePolities(topology, year)].sort((a, b) => b.properties.area - a.properties.area);
  const shapes = states.map((state) => `<path d="${path(state) ?? ""}" fill="${colorFor(state.properties.name)}" fill-opacity="0.72" stroke="#2b1d12" stroke-width="0.7"/>`).join("");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${CELL.width}" height="${CELL.height}"><rect width="100%" height="100%" fill="#1f3340"/><path d="${ground}" fill="#dcc894" stroke="#3a2a18" stroke-width="0.8"/><g>${shapes}</g></svg>`;
  return sharp(Buffer.from(svg)).png().toBuffer();
}

const rows = Math.ceil(years.length / COLUMNS);
const cells = await Promise.all(years.map(cell));
const sheet = await sharp({ create: { width: CELL.width * COLUMNS, height: CELL.height * rows, channels: 3, background: "#1f3340" } })
  .composite(cells.map((input, position) => ({ input, left: (position % COLUMNS) * CELL.width, top: Math.floor(position / COLUMNS) * CELL.height })))
  .webp({ quality: 62, effort: 6 })
  .toFile("public/maps/years.webp");
await writeFile("src/data/yearThumbs.ts", `export const YEAR_THUMBS = {\n  columns: ${COLUMNS},\n  rows: ${rows},\n  ratio: ${CELL.width} / ${CELL.height},\n  years: ${JSON.stringify(years)},\n} as const;\n`);
console.log(`${years.length} years, ${(sheet.size / 1024).toFixed(0)} KB`);
