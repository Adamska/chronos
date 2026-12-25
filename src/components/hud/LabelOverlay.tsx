"use client";

import { type LabelKind, labelNodes } from "@/scene/labelModel";
import { useVisibleLabels } from "@/scene/SmartLabels";
import { useAtlasStore } from "@/store/useAtlasStore";
import { useChronosStore } from "@/store/useChronosStore";

const KIND_CLASS: Record<LabelKind, string> = {
  event: "map-tag map-tag-event",
  world: "map-tag map-tag-event",
  chokepoint: "map-tag-strait",
  city: "map-tag-city",
};

export function LabelOverlay() {
  const select = useChronosStore((state) => state.select);
  const labels = useVisibleLabels();

  return (
    <div className="pointer-events-none absolute inset-0 z-[5] overflow-hidden" aria-hidden>
      {labels.map((label) => (
        <div
          key={label.id}
          ref={(node) => {
            if (node) labelNodes.set(label.id, node);
            else labelNodes.delete(label.id);
          }}
          className={`map-label ${KIND_CLASS[label.kind]}`}
          onClick={() => {
            if (label.event) select({ kind: "event", id: label.event.id });
            else if (label.world) useAtlasStore.getState().showWorldEvent(label.world.id);
          }}
        >
          {label.text}
        </div>
      ))}
    </div>
  );
}
