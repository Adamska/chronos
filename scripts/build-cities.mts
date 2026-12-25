import { mkdir, readFile, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";

type Point = readonly [year: number, thousands: number];

const SOURCES = { ancient: 5356132, chandler: 5407640, modern: 5407637 } as const;
const CACHE = ".cache/reba";
const REVISED: Readonly<Record<string, readonly Point[]>> = {
  carthage: [[-750, 5], [-500, 100], [-300, 300], [-149, 250], [-146, 1], [-44, 5], [100, 250], [300, 250], [439, 150], [600, 60], [698, 5]],
  tikal: [[-400, 5], [200, 25], [700, 60], [850, 20], [950, 1]],
  tula: [[750, 10], [900, 40], [1000, 60], [1150, 20], [1200, 2]],
  tiwanaku: [[300, 5], [600, 20], [800, 30], [1000, 10], [1100, 1]],
};
const TOLERANCE = 0.16;
const LAST_YEAR = 2000;

interface Row {
  readonly city: string;
  readonly country: string;
  readonly at: readonly [number, number];
  readonly points: Map<number, number>;
}

function parseLine(line: string): string[] {
  const cells: string[] = [];
  let cell = "";
  let quoted = false;
  for (const char of line) {
    if (char === '"') quoted = !quoted;
    else if (char === "," && !quoted) {
      cells.push(cell);
      cell = "";
    } else cell += char;
  }
  return [...cells, cell];
}

async function load(name: string, id: number): Promise<Row[]> {
  const path = `${CACHE}/${name}.csv`;
  if (!existsSync(path)) {
    await mkdir(CACHE, { recursive: true });
    const response = await fetch(`https://ndownloader.figshare.com/files/${id}`, { headers: { "User-Agent": "atlas-asset-script/1.0" } });
    if (!response.ok) throw new Error(`${name}: ${response.status}`);
    await writeFile(path, Buffer.from(await response.arrayBuffer()));
  }
  const [head = "", ...lines] = new TextDecoder("latin1").decode(await readFile(path)).split(/\r?\n/);
  const columns = parseLine(head);
  const years = columns.map((column) => (/^(BC|AD)_\d+$/.test(column) ? Number(column.slice(3)) * (column.startsWith("BC") ? -1 : 1) : Number.NaN));
  return lines.filter(Boolean).map((line) => {
    const cells = parseLine(line);
    const read = (column: string) => (cells[columns.indexOf(column)] ?? "").trim();
    const points = new Map<number, number>();
    cells.forEach((value, index) => {
      const year = years[index] ?? Number.NaN;
      const amount = Number(value.replaceAll(",", ""));
      if (Number.isFinite(year) && value.trim() && amount > 0) points.set(year, amount / 1000);
    });
    return { city: read("City"), country: read("Country"), at: [Number(read("Longitude")), Number(read("Latitude"))], points };
  });
}

function thin(points: readonly Point[]): Point[] {
  const first = points[0];
  const last = points[points.length - 1];
  if (!first || !last || points.length < 3) return [...points];
  let worst = 0;
  let split = 0;
  points.forEach(([year, value], index) => {
    if (index === 0 || index === points.length - 1) return;
    const line = first[1] + ((last[1] - first[1]) * (year - first[0])) / (last[0] - first[0]);
    const gap = Math.abs(Math.log(value / Math.max(line, 0.5)));
    if (gap > worst) {
      worst = gap;
      split = index;
    }
  });
  if (worst < TOLERANCE) return [first, last];
  return [...thin(points.slice(0, split + 1)).slice(0, -1), ...thin(points.slice(split))];
}

const round = (value: number): number => (value >= 100 ? Math.round(value / 5) * 5 : value >= 10 ? Math.round(value) : Math.round(value * 10) / 10);

const rows = (await Promise.all(Object.entries(SOURCES).map(([name, id]) => load(name, id)))).flat();
const list = (await readFile("scripts/city-list.txt", "utf8")).split("\n").filter(Boolean);
const names: string[] = [];
const cities = list.map((line) => {
  const [city = "", country = "", id = "", english = "", french = "", slug = ""] = line.split("|");
  const matches = rows.filter((row) => row.city === city && row.country.startsWith(country));
  const main = matches[0];
  if (!main) throw new Error(`Not in the data set: ${line}`);
  const merged = new Map<number, number>();
  for (const row of matches) for (const [year, value] of row.points) if (!merged.has(year)) merged.set(year, value);
  const series = [...merged].filter(([year]) => year <= LAST_YEAR).sort((a, b) => a[0] - b[0]);
  const population = REVISED[id] ?? thin(series.map(([year, value]): Point => [year, value])).map(([year, value]) => [year, round(value)]);
  if (french !== english) names.push(`  ${JSON.stringify(id)}: ${JSON.stringify(french)},`);
  return { id, name: english, coordinates: main.at.map((value) => Math.round(value * 100) / 100), wikipediaSlug: slug.replaceAll("_", " "), population };
});

await writeFile("src/data/cityRecords.json", `[\n${cities.map((city) => `  ${JSON.stringify(city)}`).join(",\n")}\n]\n`);
await writeFile("src/i18n/reference/fr/cityRecords.ts", `export const cityRecordNames: Readonly<Record<string, string>> = {\n${names.join("\n")}\n};\n`);
console.log(cities.length, "cities,", cities.reduce((sum, city) => sum + city.population.length, 0), "points");
