"use client";

import type { CSSProperties } from "react";
import { actAt } from "@/components/story/acts";
import { BeforeAfter } from "@/components/story/BeforeAfter";
import { JourneyScale } from "@/components/story/JourneyScale";
import { KeyNumberFigure } from "@/components/story/KeyNumberFigure";
import { LinkedNarration } from "@/components/story/LinkedNarration";
import { Meanwhile } from "@/components/story/Meanwhile";
import { OldMapOffer } from "@/components/story/OldMapOffer";
import { Portrait } from "@/components/story/Portrait";
import { ReportLink } from "@/components/story/ReportLink";
import { StepDoubt } from "@/components/story/StepDoubt";
import { StepImage } from "@/components/story/StepImage";
import { StoryControls } from "@/components/story/StoryControls";
import { StoryEnding } from "@/components/story/StoryEnding";
import { useHeldStep } from "@/components/story/useHeldStep";
import { Sheet } from "@/components/ui/Sheet";
import { formatYear } from "@/data/campaigns/registry";
import { storyOf } from "@/data/story";
import { pluralForm } from "@/i18n/dictionaries";
import { useT } from "@/i18n/I18nProvider";
import { useAtlasStore } from "@/store/useAtlasStore";
import { useChronosStore } from "@/store/useChronosStore";
import type { StoryStep } from "@/types/story";

function Segments({ steps, index }: { readonly steps: readonly StoryStep[]; readonly index: number }) {
  return (
    <div className="flex gap-1 px-4 wide:hidden" aria-hidden>
      {steps.map((step, position) => (
        <span key={step.id} className={`h-[3px] flex-1 rounded-full transition-colors duration-500 ${position <= index ? "bg-ochre" : "bg-ink/20"}`} />
      ))}
    </div>
  );
}

export function StoryPanel() {
  const t = useT();
  const campaign = useChronosStore((state) => state.campaign);
  const stepIndex = useChronosStore((state) => state.stepIndex);
  const figureId = useChronosStore((state) => state.figureId);
  const showFigure = useChronosStore((state) => state.showFigure);
  const select = useChronosStore((state) => state.select);
  const stepStory = useChronosStore((state) => state.stepStory);
  const held = useHeldStep(campaign?.id ?? "", stepIndex);
  if (!campaign) return null;
  const story = storyOf(campaign);
  const step = story.steps[held.index];
  if (!step) return null;
  const figures = story.figures.filter((figure) => step.figures.includes(figure.id));
  const lead = step.events[0];
  const act = actAt(story.steps, held.index);
  const closesAct = story.steps[held.index + 1]?.act !== undefined;
  const last = held.index >= story.steps.length - 1;
  const elapsed = step.year - (story.steps[held.index - 1]?.year ?? step.year);

  return (
    <Sheet
      label={campaign.title}
      live
      peek={186}
      onSwipe={stepStory}
      header={
        <>
          <Segments steps={story.steps} index={stepIndex} />
          <header className="flex items-center gap-3 px-5 pb-2 pt-2.5 wide:border-b wide:border-hairline wide:py-3.5">
            <div className="min-w-0 flex-1">
              <h1 className="font-display text-[15px] font-medium leading-tight text-ink wide:text-[16.5px]">{campaign.title}</h1>
              <p className="mt-0.5 text-[13px] text-ink-muted">{t("story.stepOf", { index: stepIndex + 1, total: story.steps.length })}</p>
            </div>
            <button type="button" onClick={() => useAtlasStore.getState().setLandingOpen(true)} className="min-h-11 shrink-0 rounded-[3px] px-3 text-[13px] text-ink-muted transition hover:bg-ink/10 hover:text-ink">
              {t("story.change")}
            </button>
          </header>
        </>
      }
      footer={<StoryControls steps={story.steps} index={stepIndex} />}
    >
      <article key={step.id} data-leaving={held.leaving} className="step-hold" style={{ "--turn": held.turn } as CSSProperties}>
        <div className="narrow:hidden short:hidden">
          <StepImage campaign={campaign} step={step} />
        </div>
        <div className="step-turn relative space-y-4 px-5 pb-6 pt-1 wide:-mt-8 wide:px-6 short:mt-0 short:pt-3">
          <div>
            {act ? <p className="mb-1.5 text-[13px] text-ink-muted">{t("story.act", { number: act.number, title: act.title })}</p> : null}
            <p className="text-[14px] font-semibold tabular-nums text-ochre-soft">
              {formatYear(step.year)}
              {elapsed > 0 ? <span className="font-normal text-ink-muted"> · {t(`story.later.${pluralForm(elapsed)}`, { count: elapsed })}</span> : null}
            </p>
            <h2 className="mt-1 text-balance font-display text-[27px] font-medium leading-[1.08] text-ink wide:text-[32px]">{step.title}</h2>
          </div>
          <KeyNumberFigure step={step} />
          <JourneyScale campaign={campaign} stepId={step.id} />
          <LinkedNarration campaign={campaign} story={story} step={step} />
          <StepDoubt step={step} />
          <BeforeAfter step={step} />
          <OldMapOffer stepId={step.id} />
          {figures.length > 0 ? (
            <div className="flex flex-wrap gap-2 pt-1">
              {figures.map((figure) => (
                <button
                  key={figure.id}
                  type="button"
                  aria-pressed={figureId === figure.id}
                  onClick={() => showFigure(figure.id)}
                  className={`flex min-h-11 items-center gap-2.5 rounded-[3px] border py-1 pl-1 pr-4 text-[14px] transition ${figureId === figure.id ? "border-ochre-soft bg-ochre/15 text-ochre-soft" : "border-hairline bg-raised text-ink hover:border-ochre/50"}`}
                >
                  <Portrait figure={figure} className="size-9 rounded-full text-[16px]" />
                  {figure.name}
                </button>
              ))}
            </div>
          ) : null}
          <div className="wide:hidden">
            <div className="overflow-hidden rounded-2xl">
              <StepImage campaign={campaign} step={step} />
            </div>
          </div>
          {lead ? (
            <button type="button" onClick={() => select({ kind: "event", id: lead })} className="min-h-11 text-[14px] text-teal-chart underline-offset-4 hover:underline">
              {t("story.more")}
            </button>
          ) : null}
          <ReportLink stepId={step.id} title={step.title} />
          {closesAct ? <Meanwhile step={step} /> : null}
          {last ? <StoryEnding id={campaign.id} /> : null}
        </div>
      </article>
    </Sheet>
  );
}
