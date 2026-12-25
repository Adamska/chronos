"use client";

import { useMemo } from "react";
import { formatYear } from "@/data/campaigns/registry";
import { storyOf } from "@/data/story";
import { numberTag } from "@/i18n/dictionaries";
import { useLocale, useT } from "@/i18n/I18nProvider";
import { usePolityNames } from "@/i18n/polityNames";
import { useAtlasStore } from "@/store/useAtlasStore";
import { useChronosStore } from "@/store/useChronosStore";
import { usePolityStore } from "@/store/usePolityStore";

interface Entry {
  readonly id: string;
  readonly label: string;
  readonly open: () => void;
}

const TOP_STATES = 12;

function useStoryEntries(): readonly Entry[] {
  const campaign = useChronosStore((state) => state.campaign);
  const stepIndex = useChronosStore((state) => state.stepIndex);
  return useMemo(() => {
    const step = campaign ? storyOf(campaign).steps[stepIndex] : undefined;
    if (!campaign || !step) return [];
    const { select, showFigure } = useChronosStore.getState();
    const events = campaign.events.filter((event) => step.events.includes(event.id));
    const arcs = campaign.arcs.filter((arc) => step.arcs.includes(arc.id));
    const figures = storyOf(campaign).figures.filter((figure) => step.figures.includes(figure.id));
    return [
      ...events.map((event) => ({ id: event.id, label: `${event.title}, ${event.place}, ${formatYear(event.year)}`, open: () => select({ kind: "event", id: event.id }) })),
      ...arcs.map((arc) => ({ id: arc.id, label: arc.label, open: () => select({ kind: "arc", id: arc.id }) })),
      ...figures.map((figure) => ({ id: figure.id, label: `${figure.name}, ${figure.role}`, open: () => showFigure(figure.id) })),
    ];
  }, [campaign, stepIndex]);
}

function useAtlasEntries(): readonly Entry[] {
  const labels = usePolityStore((state) => state.labels);
  const locale = useLocale();
  const nameOf = usePolityNames();
  return useMemo(() => {
    const format = new Intl.NumberFormat(numberTag(locale), { notation: "compact", maximumFractionDigits: 1 });
    return [...labels]
      .sort((a, b) => b.area - a.area)
      .slice(0, TOP_STATES)
      .map((polity) => ({ id: polity.name, label: `${nameOf(polity.name)}, ${format.format(polity.area)} km²`, open: () => useAtlasStore.getState().queryPlace([polity.lon, polity.lat]) }));
  }, [labels, locale, nameOf]);
}

export function MapOutline() {
  const t = useT();
  const mode = useChronosStore((state) => state.mode);
  const campaign = useChronosStore((state) => state.campaign);
  const stepIndex = useChronosStore((state) => state.stepIndex);
  const year = useChronosStore((state) => Math.round(state.year));
  const story = useStoryEntries();
  const atlas = useAtlasEntries();
  const entries = mode === "story" ? story : atlas;
  const step = campaign && mode === "story" ? storyOf(campaign).steps[stepIndex] : undefined;
  const lands = step ? (campaign?.territories ?? []).filter((territory) => step.territories.includes(territory.id)).map((territory) => territory.name) : [];
  if (entries.length === 0) return null;
  return (
    <nav aria-label={t("outline.label")} className="panel pointer-events-auto absolute bottom-24 right-5 z-40 max-h-[50vh] w-80 overflow-y-auto rounded-[3px] p-4 [&:not(:focus-within)]:sr-only">
      <p className="text-[13.5px] leading-snug text-ink-muted">
        {t(mode === "story" ? "outline.story" : "outline.atlas", { year: formatYear(step?.year ?? year) })}
        {lands.length > 0 ? ` ${t("outline.lands", { names: lands.join(", ") })}` : ""}
      </p>
      <ul className="mt-2">
        {entries.map((entry) => (
          <li key={entry.id}>
            <button type="button" onClick={entry.open} className="min-h-10 w-full rounded-[3px] px-2 text-left text-[14px] text-ink hover:bg-ink/10">
              {entry.label}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}
