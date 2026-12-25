"use client";

import { useEffect } from "react";
import { actAt } from "@/components/story/acts";
import { splitHook } from "@/components/story/narrative";
import { formatYear } from "@/data/campaigns/registry";
import { storyOf } from "@/data/story";
import { useT } from "@/i18n/I18nProvider";
import { useAtlasStore } from "@/store/useAtlasStore";
import { useChronosStore } from "@/store/useChronosStore";

export function present(): void {
  useAtlasStore.getState().setPresenting(true);
  void document.documentElement.requestFullscreen?.().catch(() => undefined);
}

export function stopPresenting(): void {
  useAtlasStore.getState().setPresenting(false);
  if (document.fullscreenElement) void document.exitFullscreen().catch(() => undefined);
}

export function Presentation() {
  const t = useT();
  const campaign = useChronosStore((state) => state.campaign);
  const stepIndex = useChronosStore((state) => state.stepIndex);
  const steps = campaign ? storyOf(campaign).steps : [];
  const step = steps[stepIndex];

  useEffect(() => {
    const leave = () => !document.fullscreenElement && useAtlasStore.getState().setPresenting(false);
    document.addEventListener("fullscreenchange", leave);
    return () => document.removeEventListener("fullscreenchange", leave);
  }, []);

  if (!campaign || !step) return null;
  const act = actAt(steps, stepIndex);
  return (
    <div className="pointer-events-none absolute inset-0 z-10 flex flex-col justify-end bg-[linear-gradient(0deg,rgba(11,10,8,0.94),rgba(11,10,8,0.6)_22%,transparent_46%)] p-6 md:p-14">
      <button type="button" onClick={stopPresenting} className="panel-light pointer-events-auto absolute right-5 top-5 min-h-11 rounded-[3px] px-4 text-[14px] text-ink-muted opacity-60 transition hover:text-ink hover:opacity-100 focus-visible:opacity-100">
        {t("story.present.stop")}
      </button>
      <div key={step.id} aria-live="polite" className="cascade max-w-[62rem]">
        <p className="text-[clamp(16px,1.5vw,24px)] font-semibold text-ochre-soft">
          {formatYear(step.year)}
          {act ? <span className="font-normal text-ink-muted"> · {act.title}</span> : null}
        </p>
        <h1 className="mt-2 text-balance font-display text-[clamp(38px,5.4vw,96px)] font-medium leading-[1] text-ink">{step.title}</h1>
        <p className="mt-4 text-pretty font-serif text-[clamp(18px,1.9vw,32px)] leading-[1.4] text-ink/90">{splitHook(step.narration)[0]}</p>
      </div>
      <div aria-hidden className="mt-8 flex gap-1.5">
        {steps.map((entry, position) => (
          <span key={entry.id} className={`h-[3px] flex-1 ${position <= stepIndex ? "bg-ochre" : "bg-ink/20"}`} />
        ))}
      </div>
    </div>
  );
}
