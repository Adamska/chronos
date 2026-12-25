import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "@playwright/test";
import sharp from "sharp";

const ORIGIN = process.env.ATLAS_URL ?? "http://localhost:3000";
const SETTLE_MS = 14_000;
const VIEW = { width: 1440, height: 900 };
const CROP = { left: 620, top: 210, width: 640, height: 400 };
const YEARS = { countries: 1300, religions: 1300, languages: 1300, population: 1500, none: 1300 } as const;
const folder = path.join(path.resolve(path.dirname(fileURLToPath(import.meta.url)), ".."), "public", "maps");

const browser = await chromium.launch({ channel: process.env.PLAYWRIGHT_CHANNEL, headless: true, args: ["--mute-audio", ...(process.platform === "darwin" ? ["--use-angle=metal"] : [])] });
async function capture(base: string, year: number): Promise<void> {
  const page = await browser.newPage({ viewport: VIEW });
  await page.addInitScript(() => window.localStorage.setItem("chronos.hint.seen", "1"));
  await page.goto(`${ORIGIN}/en?m=atlas&y=${year}&b=${base}&o=&cam=20,38,2.05`, { waitUntil: "domcontentloaded" });
  await page.waitForTimeout(SETTLE_MS);
  const shot = await page.screenshot();
  await page.close();
  const wide = base === "none";
  const crop = wide ? { left: 420, top: 300, width: 960, height: 240 } : CROP;
  await sharp(shot).extract(crop).resize(480, wide ? 120 : 300).webp({ quality: 78 }).toFile(path.join(folder, `${base}.webp`));
}

const views = Object.entries(YEARS);
for (let start = 0; start < views.length; start += 2) await Promise.all(views.slice(start, start + 2).map(([base, year]) => capture(base, year)));
await browser.close();
