import { createHash } from "node:crypto";
import { existsSync } from "node:fs";
import { mkdir, readFile, readdir, stat, unlink, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

interface Source {
  readonly step: string;
  readonly file: string;
  readonly url?: string;
  readonly page?: string;
  readonly licence: string;
  readonly author: string;
  readonly focus: number;
  readonly en: string;
  readonly fr: string;
}

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SOURCES = path.join(root, "scripts", "illustrations");
const CACHE = path.join(root, ".cache", "illustrations");
const IMAGES = path.join(root, "public", "steps");
const DATA = path.join(root, "src", "data", "illustrations");
const HEADERS = { "User-Agent": "atlas-asset-script/1.0" };
const WIDTH = 960;
const HEIGHT = 540;
const FETCH_WIDTH = 1280;
const PAUSE_MS = 250;
const QUALITY = 46;

const digest = (value: string): string => createHash("md5").update(value).digest("hex");
const wait = (ms: number): Promise<void> => new Promise((resolve) => setTimeout(resolve, ms));
const pageOf = (file: string): string => `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file.replaceAll(" ", "_"))}`;
const redirectOf = (file: string, width?: number): string => `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(file)}${width ? `?width=${width}` : ""}`;

function directOf(file: string): string {
  const name = file.replaceAll(" ", "_");
  const hash = digest(name);
  const encoded = encodeURIComponent(name);
  const rendition = /\.tiff?$/i.test(name) ? `lossy-page1-${FETCH_WIDTH}px-${encoded}.jpg` : `${FETCH_WIDTH}px-${encoded}`;
  return `https://upload.wikimedia.org/wikipedia/commons/thumb/${hash[0]}/${hash.slice(0, 2)}/${encoded}/${rendition}`;
}

async function download(url: string): Promise<Buffer | null> {
  for (let attempt = 0; attempt < 6; attempt += 1) {
    await wait(PAUSE_MS);
    const response = await fetch(url, { headers: HEADERS }).catch(() => null);
    if (response?.ok && response.headers.get("content-type")?.startsWith("image/")) return Buffer.from(await response.arrayBuffer());
    if (response && response.status !== 429 && response.status < 500) return null;
    await wait((Number(response?.headers.get("retry-after")) || 5) * 1000 + 500);
  }
  return null;
}

async function original({ file, url }: Source): Promise<Buffer> {
  const cached = path.join(CACHE, `${digest(file)}.img`);
  if (existsSync(cached)) return readFile(cached);
  const bytes = url ? await download(url) : (await download(directOf(file))) ?? (await download(redirectOf(file, FETCH_WIDTH))) ?? (await download(redirectOf(file)));
  if (!bytes) throw new Error(`cannot fetch ${file}`);
  await writeFile(cached, bytes);
  return bytes;
}

async function render(source: Source): Promise<string> {
  const name = digest(`${source.file}|${source.focus}|${QUALITY}`).slice(0, 10);
  const target = path.join(IMAGES, `${name}.avif`);
  if (existsSync(target)) return name;
  const image = sharp(await original(source), { limitInputPixels: false }).rotate().flatten({ background: "#efe6d2" });
  const { data, info } = await image.toColourspace("srgb").toBuffer({ resolveWithObject: true });
  const scale = Math.max(WIDTH / info.width, HEIGHT / info.height);
  const width = Math.max(WIDTH, Math.round(info.width * scale));
  const height = Math.max(HEIGHT, Math.round(info.height * scale));
  const top = Math.min(height - HEIGHT, Math.max(0, Math.round((height * source.focus) / 100 - HEIGHT / 2)));
  const left = Math.round((width - WIDTH) / 2);
  await sharp(data).resize(width, height, { fit: "fill", kernel: "lanczos3" }).extract({ left, top, width: WIDTH, height: HEIGHT }).avif({ quality: QUALITY, effort: 5 }).toFile(target);
  return name;
}

await Promise.all([CACHE, IMAGES, DATA].map((folder) => mkdir(folder, { recursive: true })));
const stories = (await readdir(SOURCES)).filter((file) => file.endsWith(".json")).map((file) => file.slice(0, -5));
const used = new Set<string>();
const failures: string[] = [];
for (const story of stories) {
  const sources: readonly Source[] = JSON.parse(await readFile(path.join(SOURCES, `${story}.json`), "utf8"));
  const plates: Record<string, object> = {};
  for (const source of sources) {
    try {
      const image = await render(source);
      used.add(`${image}.avif`);
      plates[source.step] = { image, en: source.en, fr: source.fr, page: source.page ?? pageOf(source.file), licence: source.licence, ...(source.url || /^cc by/i.test(source.licence) ? { author: source.author } : {}) };
    } catch (error) {
      failures.push(`${source.step}: ${error instanceof Error ? error.message : String(error)}`);
    }
  }
  await writeFile(path.join(DATA, `${story}.json`), `${JSON.stringify(plates, null, 1)}\n`);
}
const cases = stories.map((story) => `  ${/^[a-z]+$/.test(story) ? story : `"${story}"`}: () => import("@/data/illustrations/${story}.json"),`);
await writeFile(path.join(DATA, "loaders.ts"), `export const PLATE_LOADERS: Readonly<Record<string, () => Promise<{ readonly default: unknown }>>> = {\n${cases.join("\n")}\n};\n`);
for (const file of await readdir(IMAGES)) if (!used.has(file)) await unlink(path.join(IMAGES, file));
const sizes = await Promise.all([...used].map(async (file) => (await stat(path.join(IMAGES, file))).size));
console.log(`${used.size} images, ${(sizes.reduce((sum, size) => sum + size, 0) / 1e6).toFixed(1)} MB`);
if (failures.length > 0) console.log(failures.join("\n"));
