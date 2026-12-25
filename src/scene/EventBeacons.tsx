"use client";

import { useCallback, useMemo } from "react";
import { eventGlyph } from "@/data/glyphs";
import { MarkerField, type MarkerItem, type MarkerRank } from "@/scene/MarkerField";
import { stagedReach } from "@/scene/miniatures/actor";
import { storyFocus } from "@/scene/storyFocus";
import { LAYER_COLORS } from "@/scene/temporal";
import { revealFactor } from "@/scene/transition";
import { useChronosStore } from "@/store/useChronosStore";

export function EventBeacons() {
  const campaign = useChronosStore((state) => state.campaign);
  const select = useChronosStore((state) => state.select);
  const items = useMemo<MarkerItem[]>(
    () =>
      (campaign?.events ?? []).map((event) => ({
        id: event.id,
        coordinates: event.coordinates,
        significance: event.significance,
        color: LAYER_COLORS[event.layer],
        glyph: eventGlyph(event),
      })),
    [campaign],
  );
  const presence = useCallback((index: number) => (storyFocus().events.has(items[index]?.id ?? "") ? revealFactor() : 0), [items]);
  const rank = useCallback(
    (index: number): MarkerRank => {
      const id = items[index]?.id ?? "";
      const selection = useChronosStore.getState().selection;
      if (selection?.kind === "event" && selection.id === id) return 2;
      return (storyFocus().events.get(id) ?? 0) >= 1 && stagedReach(id) === 0 ? 1 : 0;
    },
    [items],
  );
  const onSelect = useCallback((id: string) => select({ kind: "event", id }), [select]);
  if (items.length === 0) return null;
  return <MarkerField key={campaign?.id} items={items} presence={presence} rank={rank} onSelect={onSelect} />;
}
