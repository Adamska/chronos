"use client";

import { useImperativeHandle, useMemo, useRef, useState } from "react";
import { Locator } from "@/components/ui/Locator";
import { formatYear } from "@/data/campaigns/registry";
import type { WorldEvent } from "@/types/world";

const WIDTH = 288;

export interface PreviewHandle {
  readonly show: (year: number, position: number, width: number) => void;
}

function headline(events: readonly WorldEvent[], year: number): WorldEvent | undefined {
  const reach = year < -500 ? 220 : year < 1500 ? 60 : year < 1900 ? 25 : 10;
  const score = (event: WorldEvent): number => Math.abs(event.year - year) / reach - event.significance * 0.35;
  return events.filter((event) => Math.abs(event.year - year) <= reach).reduce<WorldEvent | undefined>((best, event) => (!best || score(event) < score(best) ? event : best), undefined);
}

export function TimelinePreview({ handle, events }: { readonly handle: React.Ref<PreviewHandle>; readonly events: readonly WorldEvent[] }) {
  const root = useRef<HTMLDivElement>(null);
  const [year, setYear] = useState<number | null>(null);
  useImperativeHandle(handle, () => ({
    show: (next, position, width) => {
      const node = root.current;
      if (!node) return;
      const half = WIDTH / 2;
      node.style.left = `${Math.min(width - half + 24, Math.max(half - 24, position * width))}px`;
      setYear(next);
    },
  }), []);
  const event = useMemo(() => (year === null ? undefined : headline(events, year)), [events, year]);
  return (
    <div ref={root} aria-hidden className="panel pointer-events-none absolute bottom-full mb-3 -translate-x-1/2 overflow-hidden rounded-[3px] opacity-0 transition-opacity duration-150 group-hover:opacity-100 max-md:hidden" style={{ width: WIDTH }}>
      {year === null ? null : (
        <>
          <Locator year={year} at={event?.coordinates} />
          <div className="px-3.5 pb-2.5 pt-2">
            <p className="font-display text-[21px] font-medium leading-none tabular-nums text-ink">{formatYear(year)}</p>
            {event ? <p className="mt-1.5 truncate text-[13px] text-ink-muted">{`${formatYear(event.year)} · ${event.title}`}</p> : null}
          </div>
        </>
      )}
    </div>
  );
}
