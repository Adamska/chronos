import { writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const SOURCE = "https://raw.githubusercontent.com/ofrohn/d3-celestial/master/data";
const MAGNITUDE_LIMIT = 5.6;
const CLOUD_WIDTH = 1024;
const CLOUD_HEIGHT = 512;
const publicFolder = path.join(path.resolve(path.dirname(fileURLToPath(import.meta.url)), ".."), "public");

interface StarFeature {
  readonly properties: { readonly mag: number; readonly bv: string };
  readonly geometry: { readonly coordinates: readonly [number, number] };
}

interface LineFeature {
  readonly geometry: { readonly coordinates: readonly (readonly (readonly [number, number])[])[] };
}

async function features<T>(file: string): Promise<readonly T[]> {
  const response = await fetch(`${SOURCE}/${file}`);
  if (!response.ok) throw new Error(`${file}: ${response.status}`);
  return ((await response.json()) as { features: readonly T[] }).features;
}

const degrees = (value: number): number => Math.round(value * 180);

async function buildStars(): Promise<void> {
  const stars = (await features<StarFeature>("stars.6.json")).filter((star) => star.properties.mag <= MAGNITUDE_LIMIT);
  const lines = await features<LineFeature>("constellations.lines.json");
  const segments = lines.flatMap(({ geometry }) => geometry.coordinates.flatMap((line) => line.slice(1).map((point, index) => [...(line[index] ?? point), ...point])));
  const values = new Int16Array(2 + stars.length * 4 + segments.length * 4);
  values.set([stars.length, segments.length]);
  stars.forEach(({ properties, geometry }, index) => values.set([degrees(geometry.coordinates[0]), degrees(geometry.coordinates[1]), Math.round(properties.mag * 100), Math.round((Number(properties.bv) || 0) * 100)], 2 + index * 4));
  segments.forEach((segment, index) => values.set(segment.map(degrees), 2 + stars.length * 4 + index * 4));
  await writeFile(path.join(publicFolder, "data", "sky.bin"), Buffer.from(values.buffer));
  console.log(`${stars.length} stars, ${segments.length} segments`);
}

const hash = (x: number, y: number, z: number): number => {
  const value = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453;
  return value - Math.floor(value);
};

function noise(x: number, y: number, z: number): number {
  const [ix, iy, iz] = [Math.floor(x), Math.floor(y), Math.floor(z)];
  const ease = (value: number) => value * value * (3 - 2 * value);
  const [u, v, w] = [ease(x - ix), ease(y - iy), ease(z - iz)];
  const mix = (a: number, b: number, t: number) => a + (b - a) * t;
  const plane = (dz: number) => mix(mix(hash(ix, iy, iz + dz), hash(ix + 1, iy, iz + dz), u), mix(hash(ix, iy + 1, iz + dz), hash(ix + 1, iy + 1, iz + dz), u), v);
  return mix(plane(0), plane(1), w);
}

function layered(x: number, y: number, z: number, octaves: number): number {
  let sum = 0;
  let weight = 0.5;
  let scale = 1;
  for (let octave = 0; octave < octaves; octave += 1) {
    sum += noise(x * scale, y * scale, z * scale) * weight;
    weight *= 0.55;
    scale *= 2.03;
  }
  return sum;
}

async function buildClouds(): Promise<void> {
  const pixels = Buffer.alloc(CLOUD_WIDTH * CLOUD_HEIGHT);
  for (let row = 0; row < CLOUD_HEIGHT; row += 1) {
    const latitude = Math.PI * (0.5 - (row + 0.5) / CLOUD_HEIGHT);
    const belt = 0.5 + 0.28 * Math.cos(latitude * 6) + 0.22 * Math.abs(Math.sin(latitude));
    for (let column = 0; column < CLOUD_WIDTH; column += 1) {
      const longitude = (column / CLOUD_WIDTH) * Math.PI * 2;
      const [x, y, z] = [Math.cos(latitude) * Math.sin(longitude) * 3 + 9, Math.sin(latitude) * 4.6 + 9, Math.cos(latitude) * Math.cos(longitude) * 3 + 9];
      const bend = layered(x * 0.9 + 4, y * 0.9, z * 0.9, 3) * 2.4;
      const density = layered(x + bend, y + bend * 0.35, z + bend * 0.7, 6);
      const cover = Math.min(1, Math.max(0, (density + belt * 0.12 - 0.6) / 0.26));
      pixels[row * CLOUD_WIDTH + column] = Math.round(cover * cover * (3 - 2 * cover) * 255);
    }
  }
  await sharp(pixels, { raw: { width: CLOUD_WIDTH, height: CLOUD_HEIGHT, channels: 1 } }).webp({ quality: 62 }).toFile(path.join(publicFolder, "textures", "clouds.webp"));
}

await Promise.all([buildStars(), buildClouds()]);
