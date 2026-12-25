import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import sharp from "sharp";
import { findCatalogEntry, loadChronicle, localizedEntry } from "@/data/catalog";
import { formatSpan, formatYear } from "@/data/campaigns/registry";
import { coverUrl } from "@/data/covers";
import { plateOf, plateUrl } from "@/data/illustrations";
import { storyOf } from "@/data/story";
import { DEFAULT_LOCALE, isLocale } from "@/i18n/config";
import { translate } from "@/i18n/dictionaries";

export const runtime = "nodejs";

const SIZE = { width: 1200, height: 630 } as const;

const typeface = readFile(join(process.cwd(), "src/app/api/og/cormorant.ttf"));

async function backdrop(url: URL): Promise<string | null> {
  try {
    const response = await fetch(url);
    if (!response.ok) return null;
    const jpeg = await sharp(Buffer.from(await response.arrayBuffer())).resize(SIZE.width, SIZE.height, { fit: "cover" }).jpeg({ quality: 82 }).toBuffer();
    return `data:image/jpeg;base64,${jpeg.toString("base64")}`;
  } catch {
    return null;
  }
}

export async function GET(request: Request): Promise<ImageResponse> {
  const { origin, searchParams } = new URL(request.url);
  const lang = searchParams.get("l") ?? "";
  const locale = isLocale(lang) ? lang : DEFAULT_LOCALE;
  const found = findCatalogEntry(searchParams.get("c") ?? "");
  const entry = found ? localizedEntry(found, locale) : null;
  const position = Number(searchParams.get("s"));
  const campaign = entry && position > 0 ? await loadChronicle(entry.id, locale) : null;
  const step = campaign ? storyOf(campaign).steps[position - 1] : undefined;
  const year = Number(searchParams.get("y"));
  const plate = entry && step ? plateOf(entry.id, step.id) : null;
  const image = await backdrop(new URL(plate ? plateUrl(plate) : entry ? coverUrl(entry.id) : "/maps/countries.webp", origin));
  const date = step ? formatYear(step.year, locale) : entry ? formatSpan(entry.startYear, entry.endYear, locale) : searchParams.has("y") && Number.isFinite(year) ? formatYear(year, locale) : "Chronos";

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#0b0a08", color: "#f2e8d3", fontFamily: "Cormorant", position: "relative" }}>
        {image ? <img src={image} alt="" width={SIZE.width} height={SIZE.height} style={{ position: "absolute", left: 0, top: 0 }} /> : null}
        <div style={{ position: "absolute", left: 0, top: 0, width: "100%", height: "100%", display: "flex", background: "linear-gradient(180deg, rgba(11,10,8,0.1) 20%, rgba(11,10,8,0.95) 82%)" }} />
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: "0 72px 60px", width: "100%" }}>
          <div style={{ display: "flex", fontSize: 38, color: "#e2c591" }}>{date}</div>
          <div style={{ display: "flex", fontSize: 88, lineHeight: 0.98, marginTop: 12, maxWidth: 1020 }}>{step?.title ?? entry?.title ?? translate("landing.headline", undefined, locale)}</div>
          <div style={{ display: "flex", fontSize: 34, color: "rgba(247,240,224,0.84)", marginTop: 20 }}>{step && entry ? `${entry.title} · Chronos` : (entry?.subtitle ?? "Chronos")}</div>
        </div>
      </div>
    ),
    { ...SIZE, fonts: [{ name: "Cormorant", data: await typeface, weight: 500, style: "normal" }] },
  );
}
