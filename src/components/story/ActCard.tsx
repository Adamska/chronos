"use client";

import { actAt } from "@/components/story/acts";
import { storyOf } from "@/data/story";
import { useT } from "@/i18n/I18nProvider";
import { useChronosStore } from "@/store/useChronosStore";

export function ActCard() {
  const t = useT();
  const campaign = useChronosStore((state) => state.campaign);
  const stepIndex = useChronosStore((state) => state.stepIndex);
  const act = campaign ? actAt(storyOf(campaign).steps, stepIndex) : null;
  if (!campaign || !act?.opens) return null;
  return (
    <div aria-hidden className="pointer-events-none absolute inset-x-0 top-[22%] flex justify-center px-6 md:left-[470px]">
      <div key={`${campaign.id}-${act.number}`} className="act-card relative text-center">
        <div className="absolute -inset-x-32 -inset-y-20 bg-[radial-gradient(closest-side,rgba(11,10,8,0.78),rgba(11,10,8,0.5)_55%,transparent)]" />
        <p className="relative font-display text-[17px] italic text-ochre-soft">{t("story.actNumber", { number: act.number })}</p>
        <p className="relative mt-1 text-balance font-display text-[34px] font-medium leading-[1.05] text-ink md:text-[54px]">{act.title}</p>
      </div>
    </div>
  );
}
