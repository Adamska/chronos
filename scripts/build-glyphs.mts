import { existsSync } from "node:fs";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import { GLYPHS, GLYPH_COLUMNS } from "../src/data/glyphs";
import { signedDistance } from "./distance-field.mts";

const CELL = 96;
const SCALE = 6;
const RANGE = 10;
const LUCIDE = "https://unpkg.com/lucide-static@0.544.0/icons";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const cache = path.join(root, "node_modules", ".cache", "chronos", "lucide");

async function icon(name: string): Promise<string> {
  const digit = /^digit-(\d)$/.exec(name)?.[1];
  if (digit) return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><text x="12" y="19.2" font-family="Georgia, serif" font-weight="700" font-size="21" text-anchor="middle" fill="#fff">${digit}</text></svg>`;
  const file = path.join(cache, `${name}.svg`);
  if (existsSync(file)) return readFile(file, "utf8");
  const response = await fetch(`${LUCIDE}/${name}.svg`);
  if (!response.ok) throw new Error(`${name} answered ${response.status}`);
  const markup = await response.text();
  await writeFile(file, markup);
  return markup;
}

async function cell(name: string): Promise<Buffer> {
  const size = CELL * SCALE;
  const markup = (await icon(name)).replace("currentColor", "#fff").replace(/stroke-width="[\d.]+"/, 'stroke-width="2.3"').replace('viewBox="0 0 24 24"', 'viewBox="-1.5 -1.5 27 27"');
  const mask = await sharp(Buffer.from(markup), { density: 600 }).resize(size, size).flatten({ background: "#000" }).extractChannel(0).raw().toBuffer();
  const field = signedDistance(new Uint8Array(mask), size, size, RANGE * SCALE);
  return sharp(Buffer.from(field), { raw: { width: size, height: size, channels: 1 } }).resize(CELL, CELL).png().toBuffer();
}

await mkdir(cache, { recursive: true });
const rows = Math.ceil(GLYPHS.length / GLYPH_COLUMNS);
const cells = await Promise.all(GLYPHS.map((glyph) => cell(glyph.icon)));
await sharp({ create: { width: CELL * GLYPH_COLUMNS, height: CELL * rows, channels: 3, background: "#000" } })
  .composite(cells.map((input, index) => ({ input, left: (index % GLYPH_COLUMNS) * CELL, top: Math.floor(index / GLYPH_COLUMNS) * CELL })))
  .toColourspace("b-w")
  .png({ compressionLevel: 9 })
  .toFile(path.join(root, "public", "textures", "glyphs.png"));
