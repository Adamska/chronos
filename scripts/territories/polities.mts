import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import { mkdir, readdir, readFile, rename, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { SOURCE_ZIP } from "../borders-attribution.mjs";

export type Ring = readonly (readonly number[])[];
export type Shape = readonly (readonly Ring[])[];

export interface Polity {
  readonly name: string;
  readonly from: number;
  readonly to: number;
  readonly shape: Shape;
}

interface SourceFeature {
  readonly properties: { Name: string; FromYear: number; ToYear: number; Type: string; Components: string };
  readonly geometry: { type: string; coordinates: unknown } | null;
}

const CACHE = path.resolve(".cache");
const FILE = path.join(CACHE, "cliopatria.geojson");

async function download(): Promise<void> {
  const folder = path.join(CACHE, "cliopatria");
  await mkdir(folder, { recursive: true });
  const response = await fetch(SOURCE_ZIP);
  if (!response.ok) throw new Error(`Download failed: ${response.status}`);
  const archive = path.join(folder, "source.zip");
  await writeFile(archive, Buffer.from(await response.arrayBuffer()));
  execFileSync("unzip", ["-o", "-q", archive, "-d", folder]);
  const name = (await readdir(folder)).find((file) => file.endsWith(".geojson"));
  if (!name) throw new Error("The archive holds no GeoJSON file");
  await rename(path.join(folder, name), FILE);
  await rm(folder, { recursive: true, force: true });
}

export async function loadPolities(): Promise<readonly Polity[]> {
  if (!existsSync(FILE)) await download();
  const { features } = JSON.parse(await readFile(FILE, "utf8")) as { features: SourceFeature[] };
  return features.flatMap(({ properties, geometry }) => {
    if (properties.Type !== "POLITY" || properties.Components || !geometry) return [];
    const shape = (geometry.type === "Polygon" ? [geometry.coordinates] : geometry.coordinates) as Shape;
    return [{ name: properties.Name, from: properties.FromYear, to: properties.ToYear, shape }];
  });
}
