"use client";

import { StoryRow } from "@/components/landing/StoryCard";
import { openStory } from "@/components/landing/openStory";
import { formatYear } from "@/data/campaigns/registry";
import { storiesAt } from "@/data/relatedStories";
import { colorFor } from "@/geo/borderRaster";
import { numberTag } from "@/i18n/dictionaries";
import { useLocale, useT } from "@/i18n/I18nProvider";
import { usePolityNames } from "@/i18n/polityNames";
import { useAtlasStore } from "@/store/useAtlasStore";
import { useChronosStore } from "@/store/useChronosStore";
import { usePolityStore } from "@/store/usePolityStore";

const TOP = 5;

export function LargestStates() {
  const t = useT();
  const locale = useLocale();
  const nameOf = usePolityNames();
  const labels = usePolityStore((state) => state.labels);
  const year = useChronosStore((state) => Math.round(state.year));
  const requestCamera = useChronosStore((state) => state.requestCamera);
  const largest = [...labels].sort((a, b) => b.area - a.area).slice(0, TOP);
  if (largest.length === 0) return null;
  const format = new Intl.NumberFormat(numberTag(locale), { notation: "compact", maximumFractionDigits: 1 });
  return (
    <section>
      <h3 className="eyebrow">{t("atlas.largest", { year: formatYear(year) })}</h3>
      <ol className="mt-1.5">
        {largest.map((polity) => (
          <li key={polity.name}>
            <button
              type="button"
              onClick={() => {
                requestCamera({ id: `polity-${polity.name}`, year, title: nameOf(polity.name), caption: "", target: [polity.lon, polity.lat], altitude: Math.min(1.9, 0.55 + Math.sqrt(polity.area) / 3200), tilt: 12 });
                if (useAtlasStore.getState().followed !== polity.name) useAtlasStore.getState().follow(polity.name);
              }}
              className="-mx-2 flex min-h-10 w-[calc(100%+1rem)] items-center gap-3 rounded-lg px-2 text-left text-[14px] text-ink transition hover:bg-ink/5"
            >
              <span className="size-3 shrink-0 rounded-[3px] ring-1 ring-black/40" style={{ background: colorFor(polity.name) }} />
              <span className="min-w-0 flex-1 truncate">{nameOf(polity.name)}</span>
              <span className="shrink-0 text-[12.5px] tabular-nums text-ink-muted">{format.format(polity.area)} km²</span>
            </button>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function StoriesNow() {
  const t = useT();
  const locale = useLocale();
  const year = useChronosStore((state) => Math.round(state.year / 10) * 10);
  const stories = storiesAt(year, locale, 2);
  if (stories.length === 0) return null;
  return (
    <section>
      <h3 className="eyebrow">{t("atlas.stories")}</h3>
      <div className="mt-1">
        {stories.map((entry) => (
          <StoryRow key={entry.id} entry={entry} onOpen={(chosen) => void openStory(chosen.id)} />
        ))}
      </div>
    </section>
  );
}
