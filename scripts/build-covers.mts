import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import sharp from "sharp";
import { LIBRARY } from "../src/data/library";
import { storyOf } from "../src/data/story";
import { COVER_SOURCES, CREDIT_OVERRIDES } from "./cover-sources.mts";

const HEADERS = { "User-Agent": "atlas-asset-script/1.0" };
const API = "https://commons.wikimedia.org/w/api.php?";
const CACHE = "node_modules/.cache/chronos/covers";
const OUT = "public/covers";
const FREE = /^(public domain|cc0|cc by \d)/i;
const WORDS_PER_MINUTE = 170;
const SECONDS_PER_STEP = 6;
const SIZES = [
  { suffix: "", width: 1200, height: 800, quality: 70 },
  { suffix: "-s", width: 600, height: 400, quality: 68 },
] as const;

interface ImageInfo {
  readonly thumburl: string;
  readonly descriptionurl: string;
  readonly extmetadata: Readonly<Record<string, { readonly value: string } | undefined>>;
}

const pause = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

async function request(url: string): Promise<Response> {
  for (let attempt = 0; attempt < 5; attempt += 1) {
    const response = await fetch(url, { headers: HEADERS });
    if (response.ok) return response;
    if (response.status !== 429 && response.status !== 503) throw new Error(`${response.status} ${url}`);
    await pause(Math.max(5, Number(response.headers.get("retry-after")) || 0) * 1000);
  }
  throw new Error(`Rate limited: ${url}`);
}

const plain = (html: string | undefined): string =>
  (html ?? "").replace(/<[^>]+>/g, " ").replace(/&amp;/g, "&").replace(/&#0?39;/g, "'").replace(/&[a-z]+;|&#\d+;/gi, " ").split("\n")[0]?.replace(/\s+/g, " ").trim() ?? "";

function creditedAuthor(value: string | undefined): string {
  const author = plain(value).replace(/^photo by /i, "").replace(/(Unknown author)+/i, "").replace(/ from .*$/, "").trim();
  return /^(unknown|unidentified|anonymous)/i.test(author) ? "" : author.slice(0, 60);
}

mkdirSync(CACHE, { recursive: true });
mkdirSync(OUT, { recursive: true });
const infoPath = join(CACHE, "info.json");
const known: Record<string, ImageInfo> = existsSync(infoPath) ? (JSON.parse(readFileSync(infoPath, "utf8")) as Record<string, ImageInfo>) : {};
const wanted = Object.values(COVER_SOURCES).map((source) => `File:${source.file}`).filter((title) => !known[title]);
if (wanted.length > 0) {
  const params = new URLSearchParams({ action: "query", format: "json", prop: "imageinfo", iiprop: "url|size|extmetadata", iiurlwidth: "1280", iiextmetadatafilter: "LicenseShortName|LicenseUrl|Artist", titles: wanted.join("|") });
  const body = (await (await request(API + params)).json()) as { query: { pages: Record<string, { title: string; imageinfo?: ImageInfo[] }> } };
  for (const page of Object.values(body.query.pages)) if (page.imageinfo?.[0]) known[page.title] = page.imageinfo[0];
  writeFileSync(infoPath, JSON.stringify(known));
}

const entries: string[] = [];
let bytes = 0;
for (const campaign of LIBRARY) {
  const source = COVER_SOURCES[campaign.id];
  const info = source ? known[`File:${source.file}`] : undefined;
  if (!source || !info) throw new Error(`No cover for ${campaign.id}`);
  const license = info.extmetadata.LicenseShortName?.value ?? "";
  if (!FREE.test(license)) throw new Error(`${campaign.id}: licence "${license}" is not accepted`);
  const cached = join(CACHE, campaign.id);
  if (!existsSync(cached)) {
    writeFileSync(cached, Buffer.from(await (await request(info.thumburl)).arrayBuffer()));
    await pause(300);
  }
  const { width = 0, height = 0 } = await sharp(cached).metadata();
  const [x, y] = source.focus ?? [0.5, 0.5];
  const cropWidth = Math.min(width, Math.round(height * 1.5));
  const cropHeight = Math.min(height, Math.round(cropWidth / 1.5));
  const region = { left: Math.round((width - cropWidth) * x), top: Math.round((height - cropHeight) * y), width: cropWidth, height: cropHeight };
  for (const size of SIZES) {
    const image = await sharp(cached).extract(region).resize(size.width, size.height).flatten({ background: "#f0e6d0" }).webp({ quality: size.quality, effort: 5 }).toBuffer();
    writeFileSync(join(OUT, `${campaign.id}${size.suffix}.webp`), image);
    bytes += image.length;
  }
  const steps = storyOf(campaign).steps;
  const words = steps.reduce((total, step) => total + step.narration.split(/\s+/).length, 0);
  const minutes = Math.max(2, Math.round(words / WORDS_PER_MINUTE + (steps.length * SECONDS_PER_STEP) / 60));
  const record = { title: source.title, author: CREDIT_OVERRIDES[campaign.id] ?? creditedAuthor(info.extmetadata.Artist?.value), license, page: info.descriptionurl, steps: steps.length, minutes };
  entries.push(`  ${JSON.stringify(campaign.id)}: ${JSON.stringify(record)},`);
}

writeFileSync(
  "src/data/covers.ts",
  `export interface Cover {
  readonly title: { readonly en: string; readonly fr: string };
  readonly author: string;
  readonly license: string;
  readonly page: string;
  readonly steps: number;
  readonly minutes: number;
}

export const coverUrl = (id: string, small = false): string => \`/covers/\${id}\${small ? "-s" : ""}.webp\`;

export const COVERS: Readonly<Record<string, Cover>> = {
${entries.join("\n")}
};
`,
);
console.log(`${entries.length} covers, ${(bytes / 1024 / 1024).toFixed(1)} MB`);
