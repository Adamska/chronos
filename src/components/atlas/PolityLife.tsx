"use client";

import { useEffect, useState } from "react";
import { StoryRow } from "@/components/landing/StoryCard";
import { openStory } from "@/components/landing/openStory";
import { formatYear } from "@/data/campaigns/registry";
import { findCatalogEntry, localizedEntry } from "@/data/catalog";
import { type PolityProfile, areaPath, polityProfile } from "@/geo/polityProfile";
import { useLocale, useT } from "@/i18n/I18nProvider";
import { numberTag } from "@/i18n/dictionaries";
import { useChronosStore } from "@/store/useChronosStore";

const WIDTH = 260;
const HEIGHT = 46;
const PER_THOUSAND = 1000;

export function PolityLife({ name }: { readonly name: string }) {
  const t = useT();
  const locale = useLocale();
  const year = useChronosStore((state) => Math.round(state.year));
  const [found, setFound] = useState<{ readonly name: string; readonly profile: PolityProfile | null } | null>(null);
  useEffect(() => {
    let live = true;
    void polityProfile(name).then((profile) => {
      if (live) setFound({ name, profile });
    });
    return () => {
      live = false;
    };
  }, [name]);
  const profile = found?.name === name ? found.profile : null;
  if (!profile) return null;

  const { start, end, peak, points } = profile;
  const line = areaPath(profile, WIDTH, HEIGHT);
  const now = ((Math.min(end, Math.max(start, year)) - start) / Math.max(1, end - start)) * WIDTH;
  const area = new Intl.NumberFormat(numberTag(locale), { notation: "compact", maximumFractionDigits: 1 }).format(peak[1] * PER_THOUSAND);
  const stories = profile.stories.flatMap((id) => {
    const entry = findCatalogEntry(id);
    return entry ? [localizedEntry(entry, locale)] : [];
  });
  return (
    <div className="mt-1.5">
      <p className="text-[13px] tabular-nums text-ink-muted">{t("polity.life", { from: formatYear(start), to: formatYear(end), years: (end - start).toLocaleString(numberTag(locale)) })}</p>
      {points.length > 2 && peak[1] > 0 ? (
        <button type="button" onClick={() => useChronosStore.getState().setYear(peak[0])} className="group mt-2 block w-full text-left" aria-label={t("polity.peak", { area, year: formatYear(peak[0]) })}>
          <svg viewBox={`-1 -3 ${WIDTH + 2} ${HEIGHT + 5}`} preserveAspectRatio="none" className="h-12 w-full overflow-visible" aria-hidden>
            <path d={`${line}V${HEIGHT}H0Z`} className="fill-ochre/20" />
            <path d={line} fill="none" stroke="currentColor" strokeWidth="1.4" vectorEffect="non-scaling-stroke" className="text-ochre" />
            <path d={`M0 ${HEIGHT}H${WIDTH}`} stroke="currentColor" strokeWidth="1" vectorEffect="non-scaling-stroke" className="text-ink/30" />
            <path d={`M${now} -3V${HEIGHT}`} stroke="currentColor" strokeWidth="1.6" vectorEffect="non-scaling-stroke" className="text-ink" />
          </svg>
          <span className="mt-1 block text-[13.5px] text-ink underline-offset-4 group-hover:underline">{t("polity.peak", { area, year: formatYear(peak[0]) })}</span>
        </button>
      ) : null}
      {stories.length > 0 ? (
        <div className="mt-2">
          {stories.map((entry) => (
            <StoryRow key={entry.id} entry={entry} onOpen={(chosen) => void openStory(chosen.id)} />
          ))}
        </div>
      ) : null}
    </div>
  );
}
