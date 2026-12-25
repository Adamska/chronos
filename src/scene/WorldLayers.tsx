"use client";

import { useEffect, useMemo } from "react";
import { CATEGORY_GLYPH } from "@/data/glyphs";
import { routePresence, worldEventPresence } from "@/data/worldLayer";
import { getActiveLocale } from "@/i18n/config";
import { ArcField } from "@/scene/ArcField";
import { MarkerField, type MarkerItem, type MarkerRank } from "@/scene/MarkerField";
import { overlayVisible, useAtlasStore } from "@/store/useAtlasStore";
import { useChronosStore } from "@/store/useChronosStore";
import { useWorldStore } from "@/store/useWorldStore";
import type { WorldEventCategory } from "@/types/world";

export const CATEGORY_COLORS: Record<WorldEventCategory, string> = {
  war: "#7c2a1e",
  politics: "#7a5a26",
  religion: "#54415f",
  science: "#2f5b52",
  culture: "#7a4450",
  exploration: "#33475e",
  economy: "#66602e",
};

function useWorldData(active: boolean) {
  const ensure = useWorldStore((state) => state.ensure);
  const data = useWorldStore((state) => state.data);
  useEffect(() => {
    if (active) ensure(getActiveLocale());
  }, [active, ensure]);
  return data;
}

export function WorldLayers() {
  const atlasMode = useChronosStore((state) => state.mode === "atlas");
  const eventsOn = useAtlasStore((state) => state.overlays.events);
  const tradeOn = useAtlasStore((state) => state.overlays.trade);
  const showWorldEvent = useAtlasStore((state) => state.showWorldEvent);
  const data = useWorldData(atlasMode && (eventsOn || tradeOn));
  const events = useMemo(() => data?.events ?? [], [data]);
  const arcs = useMemo(() => data?.arcs ?? [], [data]);
  const items = useMemo<MarkerItem[]>(
    () => events.map((event) => ({ id: event.id, coordinates: event.coordinates, significance: event.significance, color: CATEGORY_COLORS[event.category], glyph: CATEGORY_GLYPH[event.category] })),
    [events],
  );
  const eventTarget = useMemo(
    () => (index: number) => {
      const event = events[index];
      return event && overlayVisible("events") ? worldEventPresence(event, useChronosStore.getState().year) : 0;
    },
    [events],
  );
  const rank = useMemo(
    () =>
      (index: number): MarkerRank => {
        const event = events[index];
        if (!event) return 0;
        return useAtlasStore.getState().worldEventId === event.id ? 2 : event.significance >= 4 ? 1 : 0;
      },
    [events],
  );
  const routeTarget = useMemo(
    () => (index: number) => {
      const arc = arcs[index];
      return arc && overlayVisible("trade") ? routePresence(arc, useChronosStore.getState().year) * 0.85 : 0;
    },
    [arcs],
  );
  const selectedRoute = useMemo(() => () => arcs.findIndex((arc) => arc.id === useAtlasStore.getState().worldEventId), [arcs]);
  if (!data) return null;
  return (
    <>
      {items.length > 0 ? <MarkerField items={items} presence={eventTarget} rank={rank} onSelect={showWorldEvent} /> : null}
      {arcs.length > 0 ? <ArcField arcs={arcs} target={routeTarget} selectedIndex={selectedRoute} onSelect={showWorldEvent} /> : null}
    </>
  );
}
