import { ImageResponse } from "next/og";
import sharp from "sharp";
import { findCatalogEntry, loadChronicle, localizedEntry } from "@/data/catalog";
import { formatSpan, formatYear } from "@/data/campaigns/registry";
import { coverUrl } from "@/data/covers";
import { storyOf } from "@/data/story";
import { DEFAULT_LOCALE, isLocale } from "@/i18n/config";
import { translate } from "@/i18n/dictionaries";

export const runtime = "nodejs";

const SIZE = { width: 1200, height: 630 } as const;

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
  const image = await backdrop(new URL(entry ? coverUrl(entry.id) : "/maps/countries.webp", origin));
  const date = step ? formatYear(step.year, locale) : entry ? formatSpan(entry.startYear, entry.endYear, locale) : searchParams.has("y") && Number.isFinite(year) ? formatYear(year, locale) : "Chronos";

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#04070b", color: "#f7f0e0", fontFamily: "serif", position: "relative" }}>
        {image ? <img src={image} alt="" width={SIZE.width} height={SIZE.height} style={{ position: "absolute", left: 0, top: 0 }} /> : null}
        <div style={{ position: "absolute", left: 0, top: 0, width: "100%", height: "100%", display: "flex", background: "linear-gradient(180deg, rgba(4,7,11,0.1) 20%, rgba(4,7,11,0.94) 82%)" }} />
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: "0 72px 60px", width: "100%" }}>
          <div style={{ display: "flex", fontSize: 32, color: "#f3cf8c" }}>{date}</div>
          <div style={{ display: "flex", fontSize: 76, lineHeight: 1.02, marginTop: 12, maxWidth: 1020 }}>{step?.title ?? entry?.title ?? translate("landing.headline", undefined, locale)}</div>
          <div style={{ display: "flex", fontSize: 30, color: "rgba(247,240,224,0.84)", marginTop: 20 }}>{step && entry ? `${entry.title} · Chronos` : (entry?.subtitle ?? "Chronos")}</div>
        </div>
      </div>
    ),
    SIZE,
  );
}
