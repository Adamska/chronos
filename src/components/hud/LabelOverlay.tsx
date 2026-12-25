"use client";

import { useEffect } from "react";
import { FigureMedallion } from "@/components/hud/FigureMedallion";
import { cityTitle } from "@/data/cityTitles";
import { type LabelKind, labelNodes } from "@/scene/labelModel";
import { cargoLine } from "@/scene/routeLabels";
import { useVisibleLabels } from "@/scene/SmartLabels";
import { useAtlasStore } from "@/store/useAtlasStore";
import { useChronosStore } from "@/store/useChronosStore";
import type { CityRecord } from "@/types/atlas";

const KIND_CLASS: Record<LabelKind, string> = {
  event: "map-tag map-tag-event",
  world: "map-tag map-tag-event",
  chokepoint: "map-tag-strait",
  city: "map-tag-city",
  figure: "map-medal",
  route: "map-tag-route",
};

const LINE_LIMIT = 24;

export function balanced(text: string): string {
  if (text.length <= LINE_LIMIT) return text;
  const words = text.split(" ");
  let best = text;
  let shortest = text.length;
  for (let cut = 1; cut < words.length; cut += 1) {
    const first = words.slice(0, cut).join(" ");
    const second = words.slice(cut).join(" ");
    const width = Math.max(first.length, second.length);
    if (width < shortest) {
      shortest = width;
      best = `${first}\n${second}`;
    }
  }
  return best;
}

function CityName({ city }: { readonly city: CityRecord }) {
  const title = useChronosStore((state) => cityTitle(city, state.year));
  useEffect(() => {
    const node = labelNodes.get(`city-${city.id}`);
    if (node) node.dataset.fresh = "true";
  }, [title, city.id]);
  return balanced(title);
}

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
            else if (label.figure) useChronosStore.getState().showFigure(label.figure.id);
            else if (label.world) useAtlasStore.getState().showWorldEvent(label.world.id);
            else if (label.route) useAtlasStore.getState().showWorldEvent(label.route.id);
          }}
        >
          {label.figure && label.stepId ? <FigureMedallion figure={label.figure} stepId={label.stepId} /> : label.route ? (
            <>
              {label.text}
              <small>{cargoLine(label.route.goods)}</small>
            </>
          ) : label.city ? <CityName city={label.city} /> : balanced(label.text)}
        </div>
      ))}
    </div>
  );
}
