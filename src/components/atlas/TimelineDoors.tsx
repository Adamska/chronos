"use client";

import { useMemo, useRef, useState } from "react";
import { StoryRow } from "@/components/landing/StoryCard";
import { openStory } from "@/components/landing/openStory";
import { useOutsideClick } from "@/components/atlas/useOutsideClick";
import { type TimelineView, clusterDoors } from "@/components/atlas/timelineModel";
import { CATALOG, localizedEntry } from "@/data/catalog";
import { useLocale, useT } from "@/i18n/I18nProvider";

const side = (position: number): string => (position < 0.16 ? "left-0" : position > 0.84 ? "right-0" : "left-1/2 -translate-x-1/2");

export function TimelineDoors({ view, width }: { readonly view: TimelineView; readonly width: number }) {
  const t = useT();
  const locale = useLocale();
  const root = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState<string | null>(null);
  const doors = useMemo(() => clusterDoors(CATALOG.map((entry) => localizedEntry(entry, locale)), view, width), [view, width, locale]);
  useOutsideClick(root, () => setOpen(null), open !== null);
  return (
    <div ref={root} className="pointer-events-none absolute inset-x-0 -top-1 h-5 max-md:hidden">
      {doors.map(({ id, position, entries }) => (
        <div key={id} className="pointer-events-auto absolute top-0" style={{ left: `${position * 100}%` }} onPointerDown={(event) => event.stopPropagation()} onPointerMove={(event) => event.stopPropagation()}>
          <button
            type="button"
            aria-expanded={open === id}
            aria-label={t("timeline.stories", { titles: entries.map((entry) => entry.title).join(", ") })}
            title={entries.map((entry) => entry.title).join("\n")}
            onKeyDown={(event) => event.stopPropagation()}
            onClick={() => setOpen(open === id ? null : id)}
            className="group/door grid h-6 w-5 -translate-x-1/2 place-items-center"
          >
            <span className={`block rotate-45 border border-[#20160a] transition-transform duration-200 group-hover/door:scale-150 ${entries.length > 1 ? "size-[10px]" : "size-2"} ${open === id ? "scale-150 bg-ink" : "bg-ochre-soft"}`} />
          </button>
          {open === id ? (
            <div className={`fade-rise panel absolute bottom-full z-20 mb-2 max-h-[46dvh] w-[19rem] overflow-y-auto rounded-[3px] px-4 py-2.5 ${side(position)}`}>
              {entries.map((entry) => (
                <StoryRow key={entry.id} entry={entry} onOpen={(chosen) => void openStory(chosen.id)} />
              ))}
            </div>
          ) : null}
        </div>
      ))}
    </div>
  );
}
