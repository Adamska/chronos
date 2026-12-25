"use client";

import type { CSSProperties } from "react";
import { actAt } from "@/components/story/acts";
import { Flourish } from "@/components/ui/Engraving";
import { storyOf } from "@/data/story";
import { useT } from "@/i18n/I18nProvider";
import { useChronosStore } from "@/store/useChronosStore";

const BASE_SECONDS = 2.8;
const SECONDS_PER_WORD = 0.32;

export function ActCard() {
  const t = useT();
  const campaign = useChronosStore((state) => state.campaign);
  const stepIndex = useChronosStore((state) => state.stepIndex);
  const act = campaign ? actAt(storyOf(campaign).steps, stepIndex) : null;
  if (!campaign || !act?.opens) return null;
  const time = BASE_SECONDS + act.title.split(/\s+/).length * SECONDS_PER_WORD;
  return (
    <div aria-hidden className="pointer-events-none absolute inset-x-0 top-[20%] flex justify-center px-6 wide:left-[470px]">
      <div key={`${campaign.id}-${act.number}`} className="act-card relative flex flex-col items-center text-center" style={{ "--act-time": `${time}s` } as CSSProperties}>
        <div className="absolute -inset-x-32 -inset-y-16 bg-[radial-gradient(closest-side,rgba(11,10,8,0.84),rgba(11,10,8,0.58)_55%,transparent)]" />
        <p className="relative font-display text-[19px] italic text-ochre-soft">{t("story.actNumber", { number: act.number })}</p>
        <p className="act-title relative mt-1 text-balance font-display text-[36px] font-medium leading-[1.05] text-ink wide:text-[58px]">{act.title}</p>
        <Flourish className="relative mt-4 h-5 w-64" />
      </div>
    </div>
  );
}
