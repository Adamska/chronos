"use client";

import { Portrait } from "@/components/story/Portrait";
import { storyOf } from "@/data/story";
import { useChronosStore } from "@/store/useChronosStore";
import type { KeyFigure } from "@/types/story";

export function FigureMedallion({ figure, stepId }: { readonly figure: KeyFigure; readonly stepId: string }) {
  const current = useChronosStore((state) => state.campaign !== null && storyOf(state.campaign).steps[state.stepIndex]?.id === stepId);
  return (
    <span className="group/medal relative block size-[52px]">
      {current ? <Portrait figure={figure} className="medallion size-[52px] text-[22px]" /> : null}
      <span className="map-tag absolute left-1/2 top-[calc(100%+3px)] -translate-x-1/2 whitespace-nowrap opacity-0 transition-opacity duration-150 group-hover/medal:opacity-100">{figure.name}</span>
    </span>
  );
}
