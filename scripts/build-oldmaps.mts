import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import sharp from "sharp";
import { OLD_MAP_SOURCES, type OldMapSource } from "./oldmaps/sources.mts";

const HEADERS = { "User-Agent": "atlas-asset-script/1.0" };
const CACHE = ".cache/oldmaps";
const OUT = "public/oldmaps";
const WIDTH = 3072;
const HEIGHT = WIDTH / 2;
const FEATHER_DEGREES = 3;
const FILTER = 3840;

mkdirSync(CACHE, { recursive: true });
mkdirSync(OUT, { recursive: true });

async function original(source: OldMapSource): Promise<string> {
  const path = join(CACHE, `${source.id}.jpg`);
  if (existsSync(path)) return path;
  const response = await fetch(`https://commons.wikimedia.org/w/thumb.php?${new URLSearchParams({ f: source.file, width: String(FILTER) })}`, { headers: HEADERS });
  if (!response.ok) throw new Error(`${source.id}: ${response.status}`);
  writeFileSync(path, Buffer.from(await response.arrayBuffer()));
  return path;
}

function inside(frame: readonly (readonly [number, number])[], x: number, y: number): boolean {
  let within = false;
  for (let index = 0, before = frame.length - 1; index < frame.length; before = index, index += 1) {
    const [ax, ay] = frame[index]!;
    const [bx, by] = frame[before]!;
    if (ay > y !== by > y && x < ((bx - ax) * (y - ay)) / (by - ay) + ax) within = !within;
  }
  return within;
}

function edge(source: OldMapSource, lon: number, lat: number): number {
  const [west, south, east, north] = source.bounds;
  const across = source.frame === "oval" ? 180 - Math.abs((((lon - source.centreLon! + 540) % 360) + 360) % 360 - 180) + FEATHER_DEGREES : Math.min(lon - west, east - lon);
  const margin = Math.min(across, lat - south + (source.frame === "oval" ? FEATHER_DEGREES : 0), north - lat + (source.frame === "oval" ? FEATHER_DEGREES : 0));
  return Math.max(0, Math.min(1, margin / FEATHER_DEGREES));
}

const only = process.argv.slice(2);
for (const source of OLD_MAP_SOURCES.filter(({ id }) => only.length === 0 || only.includes(id))) {
  const { data, info } = await sharp(await original(source)).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const pixels = Buffer.alloc(WIDTH * HEIGHT * 4);
  for (let row = 0; row < HEIGHT; row += 1) {
    const lat = 90 - ((row + 0.5) / HEIGHT) * 180;
    for (let column = 0; column < WIDTH; column += 1) {
      const lon = ((column + 0.5) / WIDTH) * 360 - 180;
      const strength = edge(source, lon, lat);
      if (strength === 0) continue;
      const [x, y] = source.place(lon, lat);
      if (x < 0 || y < 0 || x >= info.width - 1 || y >= info.height - 1 || (source.frame !== "oval" && !inside(source.frame, x, y))) continue;
      const left = Math.floor(x);
      const top = Math.floor(y);
      const shiftX = x - left;
      const shiftY = y - top;
      const at = (row * WIDTH + column) * 4;
      for (let channel = 0; channel < 3; channel += 1) {
        const pick = (dx: number, dy: number): number => data[((top + dy) * info.width + left + dx) * info.channels + channel]!;
        pixels[at + channel] = (pick(0, 0) * (1 - shiftX) + pick(1, 0) * shiftX) * (1 - shiftY) + (pick(0, 1) * (1 - shiftX) + pick(1, 1) * shiftX) * shiftY;
      }
      pixels[at + 3] = Math.round(strength * 255);
    }
  }
  const sheet = await sharp(pixels, { raw: { width: WIDTH, height: HEIGHT, channels: 4 } }).webp({ quality: 66, alphaQuality: 60, effort: 5 }).toBuffer();
  writeFileSync(join(OUT, `${source.id}.webp`), sheet);
  const [west, south, east, north] = source.frame === "oval" ? [-100, -50, 110, 70] : source.bounds;
  const region = { left: Math.round(((west + 180) / 360) * WIDTH), top: Math.round(((90 - north) / 180) * HEIGHT), width: Math.round(((east - west) / 360) * WIDTH), height: Math.round(((north - south) / 180) * HEIGHT) };
  await sharp(sheet).extract(region).resize(320, 200, { fit: "cover" }).flatten({ background: "#1b1711" }).webp({ quality: 70 }).toFile(join(OUT, `${source.id}-s.webp`));
  console.log(source.id, `${(sheet.length / 1024).toFixed(0)} KB`);
}
