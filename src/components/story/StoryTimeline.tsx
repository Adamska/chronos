"use client";

import { useMemo, useState } from "react";
import { actNumeral } from "@/components/story/acts";
import { useWheelSteps } from "@/components/story/useWheelSteps";
import { stepPositions } from "@/components/story/stepScale";
import { plateOf, plateUrl } from "@/data/illustrations";
import { formatYear } from "@/data/campaigns/registry";
import { storyOf } from "@/data/story";
import { useT } from "@/i18n/I18nProvider";
import { useAtlasStore } from "@/store/useAtlasStore";
import { useChronosStore } from "@/store/useChronosStore";
import type { StoryStep } from "@/types/story";

const SHORT_ACT = 0.075;

const tooltipSide = (position: number): string => (position < 0.15 ? "left-0" : position > 0.85 ? "right-0" : "left-1/2 -translate-x-1/2");

interface ActSpan {
  readonly id: string;
  readonly number: string;
  readonly title: string;
  readonly from: number;
  readonly to: number;
  readonly current: boolean;
}

function actSpans(steps: readonly StoryStep[], positions: readonly number[], stepIndex: number): readonly ActSpan[] {
  const openings = steps.flatMap((step, index) => (step.act ? [{ id: step.id, title: step.act, index }] : []));
  return openings.map(({ id, title, index }, order) => {
    const next = openings[order + 1]?.index ?? steps.length;
    return { id, number: actNumeral(order), title, from: positions[index] ?? 0, to: positions[next] ?? 1, current: stepIndex >= index && stepIndex < next };
  });
}

function ActBands({ spans, onOpen }: { readonly spans: readonly ActSpan[]; readonly onOpen: (id: string) => void }) {
  return spans.map((span) => (
    <button
      key={span.id}
      type="button"
      tabIndex={-1}
      title={span.title}
      onClick={() => onOpen(span.id)}
      style={{ left: `${span.from * 100}%`, width: `${(span.to - span.from) * 100}%` }}
      className={`absolute top-0 h-5 truncate pr-3 text-left font-display text-[13.5px] italic leading-5 transition-colors duration-300 hover:text-ink ${span.current ? "text-ochre-soft" : "text-ink-muted/80"}`}
    >
      {span.to - span.from < SHORT_ACT ? span.number : span.title}
    </button>
  ));
}

export function StoryTimeline() {
  const t = useT();
  const campaign = useChronosStore((state) => state.campaign);
  const stepIndex = useChronosStore((state) => state.stepIndex);
  const goToStep = useChronosStore((state) => state.goToStep);
  const borders = useAtlasStore((state) => state.storyBorders);
  const toggleBorders = useAtlasStore((state) => state.toggleStoryBorders);
  const steps = campaign ? storyOf(campaign).steps : undefined;
  const positions = useMemo(() => stepPositions((steps ?? []).map((step) => step.year)), [steps]);
  const spans = useMemo(() => actSpans(steps ?? [], positions, stepIndex), [steps, positions, stepIndex]);
  const [hovered, setHovered] = useState<number | null>(null);
  const strip = useWheelSteps<HTMLDivElement>();
  const first = steps?.[0];
  const last = steps?.[steps.length - 1];
  if (!campaign || !steps || !first || !last) return null;

  return (
    <div data-hud-zone data-hud-fade className="panel-light pointer-events-auto flex items-center gap-5 rounded-[3px] py-1.5 pl-6 pr-2">
      <span className="shrink-0 text-[13px] tabular-nums text-ink-muted">{formatYear(first.year)}</span>
      <div ref={strip} className="relative h-[58px] min-w-0 flex-1">
        <ActBands spans={spans} onOpen={(id) => goToStep(steps.findIndex((step) => step.id === id))} />
        <div className="absolute inset-x-0 top-[37px] h-[3px] -translate-y-1/2 rounded-full bg-ink/15" />
        <div className="absolute left-0 top-[37px] h-[3px] -translate-y-1/2 rounded-full bg-ochre transition-[width] duration-[600ms]" style={{ width: `${(positions[stepIndex] ?? 0) * 100}%` }} />
        <ol aria-label={t("story.steps")}>
          {steps.map((step, index) => {
            const current = index === stepIndex;
            const position = positions[index] ?? 0;
            const plate = hovered === index ? plateOf(campaign.id, step.id) : undefined;
            return (
              <li key={step.id} className="absolute top-[37px] -translate-x-1/2 -translate-y-1/2" style={{ left: `${position * 100}%` }}>
                <button
                  type="button"
                  onClick={() => goToStep(index)}
                  onPointerEnter={() => setHovered(index)}
                  onFocus={() => setHovered(index)}
                  aria-current={current ? "step" : undefined}
                  aria-label={`${index + 1}. ${step.title} (${formatYear(step.year)})`}
                  className="group relative grid h-9 w-7 place-items-center"
                >
                  {step.act && index > 0 ? <span aria-hidden className="absolute right-full top-1/2 mr-0.5 h-3 w-px -translate-y-1/2 bg-ink/35" /> : null}
                  <span
                    className={`block rounded-full transition-all duration-300 ${current ? "size-[18px] border-[4px] border-panel bg-ochre-soft ring-2 ring-ochre-soft" : index < stepIndex ? "size-2.5 bg-ochre group-hover:scale-150" : "size-2.5 bg-[#8d8a7f] group-hover:scale-150 group-hover:bg-ink"}`}
                  />
                  <span className={`panel pointer-events-none absolute bottom-full mb-1.5 w-56 overflow-hidden rounded-[3px] text-left opacity-0 transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100 ${tooltipSide(position)}`}>
                    {plate ? <img src={plateUrl(plate)} alt="" className="aspect-[16/9] w-full object-cover" /> : null}
                    <span className="block px-3.5 pt-2 text-[13px] tabular-nums text-ochre-soft">{formatYear(step.year)}</span>
                    <span className="block px-3.5 pb-2.5 font-display text-[15px] leading-snug text-ink">{step.title}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>
      <span className="shrink-0 text-[13px] tabular-nums text-ink-muted">{formatYear(last.year)}</span>
      <button
        type="button"
        aria-pressed={borders}
        onClick={toggleBorders}
        className={`min-h-10 shrink-0 rounded-[3px] px-4 text-[13px] font-medium transition ${borders ? "bg-ochre-soft text-[#20160a]" : "bg-raised text-ink-muted hover:text-ink"}`}
      >
        {t("story.borders")}
      </button>
    </div>
  );
}
