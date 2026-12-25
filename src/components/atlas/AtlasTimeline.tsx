"use client";

import { type KeyboardEvent, useEffect, useMemo, useRef, useState } from "react";
import { YearReadout } from "@/components/atlas/YearReadout";
import { PaceButton } from "@/components/atlas/PaceButton";
import { TimelineDoors } from "@/components/atlas/TimelineDoors";
import { TimelineEras } from "@/components/atlas/TimelineEras";
import { type PreviewHandle, TimelinePreview } from "@/components/atlas/TimelinePreview";
import { WHOLE_VIEW, densityPath, eventDensity, followView, panView, positionIn, snapYear, ticksFor, yearIn, zoomView } from "@/components/atlas/timelineModel";
import { Icon, PlayIcon } from "@/components/ui/Icon";
import { formatYear } from "@/data/campaigns/registry";
import { useLocale, useT } from "@/i18n/I18nProvider";
import { useChronosStore } from "@/store/useChronosStore";
import { useWorldStore } from "@/store/useWorldStore";
import { TIMELINE_MAX_YEAR, TIMELINE_MIN_YEAR } from "@/types/chronicle";
import type { WorldEvent } from "@/types/world";

const HEIGHT = 20;
const LANDMARK = 5;
const NO_EVENTS: readonly WorldEvent[] = [];

function handleKeys(event: KeyboardEvent): void {
  const store = useChronosStore.getState();
  const year = Math.round(store.year);
  const step = event.altKey ? 100 : event.shiftKey ? 1 : 10;
  const targets: Readonly<Record<string, number>> = { ArrowRight: year + step, ArrowUp: year + step, ArrowLeft: year - step, ArrowDown: year - step, Home: TIMELINE_MIN_YEAR, End: TIMELINE_MAX_YEAR };
  const next = targets[event.key];
  if (next === undefined) return;
  store.setYear(next);
  event.preventDefault();
  event.stopPropagation();
}

export function AtlasTimeline() {
  const t = useT();
  const locale = useLocale();
  const slider = useRef<HTMLDivElement>(null);
  const marker = useRef<HTMLDivElement>(null);
  const preview = useRef<PreviewHandle>(null);
  const snapped = useRef<number | null>(null);
  const [width, setWidth] = useState(0);
  const [view, setView] = useState(WHOLE_VIEW);
  const zoomed = view !== WHOLE_VIEW;
  const isPlaying = useChronosStore((state) => state.isPlaying);
  const togglePlaying = useChronosStore((state) => state.togglePlaying);
  const events = useWorldStore((state) => state.data?.events) ?? NO_EVENTS;
  const ensure = useWorldStore((state) => state.ensure);
  useEffect(() => ensure(locale), [ensure, locale]);
  const density = useMemo(() => eventDensity(events), [events]);
  const landmarks = useMemo(() => events.filter((event) => event.significance >= LANDMARK).map((event) => event.year), [events]);
  const path = useMemo(() => densityPath(density, HEIGHT), [density]);
  const ticks = useMemo(() => (width > 0 ? ticksFor(width, view) : []), [width, view]);

  useEffect(() => {
    const node = slider.current;
    if (!node) return;
    const observer = new ResizeObserver(([entry]) => entry && setWidth(entry.contentRect.width));
    observer.observe(node);
    const zoom = (event: WheelEvent) => {
      event.preventDefault();
      const bounds = node.getBoundingClientRect();
      const sideways = Math.abs(event.deltaX) > Math.abs(event.deltaY);
      setView((current) => (sideways ? panView(current, event.deltaX / bounds.width) : zoomView(current, (event.clientX - bounds.left) / bounds.width, Math.exp(event.deltaY * 0.004))));
    };
    node.addEventListener("wheel", zoom, { passive: false });
    return () => {
      observer.disconnect();
      node.removeEventListener("wheel", zoom);
    };
  }, []);

  useEffect(() => {
    const render = (year: number) => {
      if (marker.current) marker.current.style.left = `${positionIn(view, year) * 100}%`;
      slider.current?.setAttribute("aria-valuenow", String(Math.round(year)));
      slider.current?.setAttribute("aria-valuetext", formatYear(year));
    };
    render(useChronosStore.getState().year);
    return useChronosStore.subscribe((state, previous) => {
      if (state.year === previous.year) return;
      setView((current) => followView(current, state.year));
      render(state.year);
    });
  }, [view]);

  const yearAt = (clientX: number): number => {
    const bounds = slider.current?.getBoundingClientRect();
    return bounds ? Math.round(yearIn(view, (clientX - bounds.left) / bounds.width)) : 0;
  };
  const scrub = (clientX: number) => {
    const raw = yearAt(clientX);
    const year = snapYear(raw, landmarks, view, width);
    const caught = landmarks.includes(year) ? year : null;
    if (caught !== null && caught !== snapped.current && window.matchMedia("(pointer: coarse)").matches) navigator.vibrate?.(6);
    snapped.current = caught;
    useChronosStore.getState().setYear(year);
  };

  return (
    <div data-hud-zone data-hud-fade className="panel pointer-events-auto flex items-center gap-3 rounded-[4px] py-3 pl-3 pr-5 wide:gap-5 wide:pr-7">
      <button type="button" onClick={togglePlaying} aria-label={isPlaying ? t("timeline.pause") : t("timeline.play")} className="grid size-12 shrink-0 place-items-center rounded-full bg-ochre-soft text-[#20160a] transition hover:bg-[#f0d9ac] active:scale-95">
        <PlayIcon playing={isPlaying} />
      </button>
      <PaceButton />
      <YearReadout />
      <div className="relative min-w-0 flex-1">
        <div
          ref={slider}
          role="slider"
          tabIndex={0}
          aria-label={t("timeline.slider")}
          aria-valuemin={TIMELINE_MIN_YEAR}
          aria-valuemax={TIMELINE_MAX_YEAR}
          aria-valuenow={0}
          className="group relative h-[60px] cursor-pointer touch-none select-none"
          onPointerDown={(event) => {
            event.currentTarget.setPointerCapture(event.pointerId);
            useChronosStore.getState().setPlaying(false);
            scrub(event.clientX);
          }}
          onPointerMove={(event) => {
            const year = yearAt(event.clientX);
            preview.current?.show(year, positionIn(view, year), width);
            if (event.currentTarget.hasPointerCapture(event.pointerId)) scrub(event.clientX);
          }}
          onKeyDown={handleKeys}
        >
          <svg viewBox={`${view.start * (density.length - 1)} 0 ${(view.end - view.start) * (density.length - 1)} ${HEIGHT}`} preserveAspectRatio="none" className="absolute inset-x-0 top-0 h-5 w-full fill-ochre-soft/45" aria-hidden>
            <path d={path} />
          </svg>
          <TimelineEras view={view} width={width} />
          {ticks.map((year) => (
            <span key={year} className={`pointer-events-none absolute top-[42px] whitespace-nowrap text-[13px] tabular-nums text-ink-muted ${positionIn(view, year) < 0.02 ? "" : positionIn(view, year) > 0.97 ? "-translate-x-full" : "-translate-x-1/2"}`} style={{ left: `${positionIn(view, year) * 100}%` }}>
              {formatYear(year)}
            </span>
          ))}
          <TimelinePreview handle={preview} events={events} />
          <div ref={marker} className="pointer-events-none absolute -top-0.5 h-[42px] w-[3px] -translate-x-1/2 rounded-full bg-ink ring-2 ring-panel" />
        </div>
        <TimelineDoors view={view} width={width} />
      </div>
      {zoomed ? (
        <button type="button" onClick={() => setView(WHOLE_VIEW)} title={t("timeline.whole")} aria-label={t("timeline.whole")} className="icon-button fade-rise narrow:hidden">
          <Icon name="shrink" />
        </button>
      ) : null}
    </div>
  );
}
