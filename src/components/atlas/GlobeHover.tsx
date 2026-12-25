"use client";

import { useEffect, useState } from "react";
import { formatYear } from "@/data/campaigns/registry";
import { LANGUAGE_STYLES, RELIGION_STYLES } from "@/data/world/regionStyles";
import { colorFor } from "@/geo/borderRaster";
import { polityAt } from "@/geo/placeLookup";
import { polityProfile } from "@/geo/polityProfile";
import { minorValue, regionAt, regionValue } from "@/geo/regionRaster";
import type { Locale } from "@/i18n/config";
import { translate } from "@/i18n/dictionaries";
import { useLocale } from "@/i18n/I18nProvider";
import { usePolityNames } from "@/i18n/polityNames";
import { type BaseMap, useAtlasStore } from "@/store/useAtlasStore";
import { useChronosStore } from "@/store/useChronosStore";
import type { LonLat } from "@/types/chronicle";

interface Answer {
  readonly title: string;
  readonly detail?: string;
  readonly color: string;
}

async function describe(map: BaseMap, point: LonLat, year: number, locale: Locale): Promise<Answer | null> {
  if (map === "countries") {
    const polity = await polityAt(year, point);
    if (!polity) return null;
    const life = await polityProfile(polity.name);
    return { title: polity.name, detail: `${formatYear(life?.start ?? polity.from)} – ${formatYear(life?.end ?? polity.to)}`, color: colorFor(polity.name) };
  }
  if (map !== "religions" && map !== "languages") return null;
  const region = await regionAt(point);
  const value = region ? regionValue(region, map === "religions" ? "religion" : "language", year) : null;
  const styles: Readonly<Record<string, { readonly en: string; readonly fr: string; readonly color: string } | undefined>> = map === "religions" ? RELIGION_STYLES : LANGUAGE_STYLES;
  const style = value ? styles[value] : undefined;
  const minor = region ? minorValue(region, map === "religions" ? "religion" : "language", year) : null;
  const other = minor ? styles[minor] : undefined;
  const place = region ? (locale === "fr" ? region.nameFr : undefined) ?? region.name : "";
  return style ? { title: style[locale], detail: other ? `${place} · ${translate("region.also", { name: other[locale] }, locale)}` : place, color: style.color } : null;
}

export function GlobeHover() {
  const locale = useLocale();
  const hover = useAtlasStore((state) => state.hover);
  const map = useAtlasStore((state) => state.baseMap);
  const idle = useAtlasStore((state) => state.lens === "none");
  const nameOf = usePolityNames();
  const [answer, setAnswer] = useState<Answer | null>(null);

  useEffect(() => {
    if (!hover || !idle) return;
    let live = true;
    void describe(map, hover.coordinates, Math.round(useChronosStore.getState().year), locale).then((next) => {
      if (live) setAnswer((previous) => (previous?.title === next?.title && previous?.detail === next?.detail ? previous : next));
    });
    return () => {
      live = false;
    };
  }, [hover, map, idle, locale]);

  if (!hover || !idle || !answer) return null;
  return (
    <div role="status" className="panel pointer-events-none fixed left-0 top-0 z-30 max-w-64 rounded-xl px-3.5 py-2" style={{ transform: `translate(${hover.clientX + 18}px, ${hover.clientY + 18}px)` }}>
      <span className="flex items-baseline gap-2">
        <span className="size-2.5 shrink-0 rounded-[3px]" style={{ background: answer.color }} />
        <span className="font-display text-[15.5px] leading-tight text-ink">{map === "countries" ? nameOf(answer.title) : answer.title}</span>
      </span>
      {answer.detail ? <span className="mt-0.5 block pl-[18px] text-[13px] tabular-nums text-ink-muted">{answer.detail}</span> : null}
    </div>
  );
}
