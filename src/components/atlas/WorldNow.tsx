"use client";

import { useMemo } from "react";
import { formatYear } from "@/data/campaigns/registry";
import { meanwhile } from "@/data/meanwhile";
import { useT } from "@/i18n/I18nProvider";
import { useAtlasStore } from "@/store/useAtlasStore";
import { useChronosStore } from "@/store/useChronosStore";
import { useWorldStore } from "@/store/useWorldStore";
import type { WorldEvent } from "@/types/world";

const COUNT = 5;
const BUCKET = 5;

function visit(event: WorldEvent): void {
  const store = useChronosStore.getState();
  store.setYear(event.year);
  store.requestCamera({ id: `now-${event.id}`, year: event.year, title: event.title, caption: event.summary, target: event.coordinates, altitude: 1, tilt: 12 });
  useAtlasStore.getState().showWorldEvent(event.id);
}

export function WorldNow() {
  const t = useT();
  const year = useChronosStore((state) => Math.round(state.year / BUCKET) * BUCKET);
  const events = useWorldStore((state) => state.data?.events);
  const shown = useMemo(() => meanwhile(events ?? [], year, null, COUNT), [events, year]);
  if (shown.length === 0) return null;
  return (
    <section>
      <h3 className="eyebrow">{t("atlas.now", { year: formatYear(year) })}</h3>
      <ul className="mt-1.5">
        {shown.map((event) => (
          <li key={event.id}>
            <button type="button" onClick={() => visit(event)} className="-mx-2 flex min-h-11 w-[calc(100%+1rem)] items-baseline gap-3 rounded-[3px] px-2 py-1.5 text-left transition hover:bg-ink/5">
              <span className="w-[4.6rem] shrink-0 text-[13px] tabular-nums text-ochre-soft">{formatYear(event.year)}</span>
              <span className="min-w-0">
                <span className="block text-[14.5px] leading-snug text-ink">{event.title}</span>
                <span className="block text-[13px] text-ink-muted">{event.place}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
