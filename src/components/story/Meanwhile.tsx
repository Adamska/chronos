"use client";

import { useEffect, useMemo } from "react";
import { formatYear } from "@/data/campaigns/registry";
import { meanwhile } from "@/data/meanwhile";
import { useLocale, useT } from "@/i18n/I18nProvider";
import { useChronosStore } from "@/store/useChronosStore";
import { useWorldStore } from "@/store/useWorldStore";
import type { StoryStep } from "@/types/story";

const LOOK_ALTITUDE = 1.1;

export function Meanwhile({ step }: { readonly step: StoryStep }) {
  const t = useT();
  const locale = useLocale();
  const world = useWorldStore((state) => state.data);
  const ensure = useWorldStore((state) => state.ensure);
  const requestCamera = useChronosStore((state) => state.requestCamera);
  useEffect(() => ensure(locale), [ensure, locale]);
  const events = useMemo(() => (world ? meanwhile(world.events, step.year, step.target) : []), [world, step]);
  if (events.length === 0) return null;
  return (
    <section className="border-t border-hairline pt-4">
      <h3 className="font-display text-[19px] text-ink">{t("meanwhile.title")}</h3>
      <ul className="mt-2">
        {events.map((event) => (
          <li key={event.id}>
            <button
              type="button"
              title={t("meanwhile.look", { place: event.place })}
              onClick={() => requestCamera({ id: `meanwhile-${event.id}`, year: event.year, title: event.title, caption: event.summary, target: event.coordinates, altitude: LOOK_ALTITUDE, tilt: 10 })}
              className="-mx-2 grid min-h-11 w-[calc(100%+1rem)] grid-cols-[5.6rem_1fr] items-baseline gap-3 rounded-[3px] px-2 py-1.5 text-left transition hover:bg-ink/5"
            >
              <span className="text-[13px] tabular-nums text-ochre-soft">{formatYear(event.year)}</span>
              <span>
                <span className="block text-[15px] leading-snug text-ink">{event.title}</span>
                <span className="block text-[13px] text-ink-muted">{event.place}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
