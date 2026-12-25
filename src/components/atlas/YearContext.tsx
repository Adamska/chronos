"use client";

import { Ranking } from "@/components/atlas/Ranking";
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

const TOP = 6;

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
      <Ranking
        items={largest.map((polity) => ({
          id: polity.name,
          label: nameOf(polity.name),
          value: polity.area,
          text: `${format.format(polity.area)} km²`,
          color: colorFor(polity.name),
          onSelect: () => {
            requestCamera({ id: `polity-${polity.name}`, year, title: nameOf(polity.name), caption: "", target: [polity.lon, polity.lat], altitude: Math.min(1.9, 0.55 + Math.sqrt(polity.area) / 3200), tilt: 12 });
            if (useAtlasStore.getState().followed !== polity.name) useAtlasStore.getState().follow(polity.name);
          },
        }))}
      />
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
