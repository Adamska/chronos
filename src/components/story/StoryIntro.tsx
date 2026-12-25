"use client";

import { useEffect, useRef } from "react";
import { beginStory } from "@/components/landing/openStory";
import { readProgress } from "@/components/story/progress";
import { Cartouche } from "@/components/ui/Engraving";
import { Icon, PlayIcon } from "@/components/ui/Icon";
import { useFocusTrap } from "@/components/useFocusTrap";
import { formatSpan } from "@/data/campaigns/registry";
import { COVERS, coverUrl } from "@/data/covers";
import { storyOf } from "@/data/story";
import { STORY_META } from "@/data/storyMeta";
import { useLocale, useT } from "@/i18n/I18nProvider";
import { useAtlasStore } from "@/store/useAtlasStore";
import { useChronosStore } from "@/store/useChronosStore";

export function StoryIntro() {
  const t = useT();
  const locale = useLocale();
  const open = useAtlasStore((state) => state.introOpen);
  const landing = useAtlasStore((state) => state.landingOpen);
  const palette = useChronosStore((state) => state.paletteOpen);
  const campaign = useChronosStore((state) => state.campaign);
  const root = useRef<HTMLDivElement>(null);
  const visible = open && !landing && campaign !== null;
  useFocusTrap(root, visible && !palette);

  useEffect(() => {
    if (!visible) return;
    const handle = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !useChronosStore.getState().paletteOpen) beginStory();
    };
    window.addEventListener("keydown", handle);
    return () => window.removeEventListener("keydown", handle);
  }, [visible]);

  if (!visible) return null;
  const steps = storyOf(campaign).steps;
  const cover = COVERS[campaign.id];
  const saved = readProgress()[campaign.id] ?? 0;
  const resumable = saved > 0 && saved < steps.length - 1;
  const question = STORY_META[campaign.id]?.question[locale];

  return (
    <div ref={root} role="dialog" aria-label={campaign.title} className="pointer-events-auto absolute inset-0 z-30 overflow-hidden outline-none">
      <div aria-hidden className="absolute inset-0 wide:w-[58%] [mask-image:linear-gradient(180deg,#000_30%,transparent_68%)] wide:[mask-image:linear-gradient(90deg,#000_46%,transparent)]">
        <img key={campaign.id} src={coverUrl(campaign.id)} alt="" className="image-settle size-full object-cover" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(11_10_8/0.35),rgb(11_10_8/0.55)_40%,rgb(11_10_8/0.92))]" />
      </div>
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-3/4 bg-gradient-to-t from-abyss via-abyss/85 to-transparent wide:hidden" />
      <div className="cascade absolute inset-x-0 bottom-0 max-h-full overflow-y-auto px-6 pb-[max(1.75rem,env(safe-area-inset-bottom))] pt-24 wide:inset-y-0 wide:right-auto wide:flex wide:w-[46%] wide:max-w-[680px] wide:flex-col wide:justify-end wide:pb-16 wide:pl-14 short:pb-5 short:pl-8">
        <Cartouche plaque={<p className="font-display text-[17px] font-medium leading-none tabular-nums text-ochre-soft wide:text-[21px]">{formatSpan(campaign.startYear, campaign.endYear)}</p>}>
          <h1 className="text-balance font-display text-[36px] font-medium leading-[0.98] tracking-[-0.015em] text-ink wide:text-[58px] short:text-[30px]">{campaign.title}</h1>
          {question ? <p className="mt-4 text-pretty font-display text-[19px] italic leading-snug text-ink wide:text-[24px] short:mt-2 short:text-[15.5px]">{question}</p> : null}
        </Cartouche>
        <p className="mt-6 text-[14.5px] text-ink-muted short:mt-3">
          {t("intro.meta", { steps: steps.length, minutes: cover?.minutes ?? Math.round(steps.length * 0.5) })}
        </p>
        <div className="mt-6 flex flex-wrap gap-3 short:mt-3">
          {resumable ? (
            <>
              <button type="button" autoFocus className="button-primary" onClick={() => beginStory({ step: saved })}>
                {t("intro.resume", { step: saved + 1 })}
                <Icon name="arrow" className="size-[18px]" />
              </button>
              <button type="button" className="button-quiet" onClick={() => beginStory()}>
                {t("intro.restart")}
              </button>
            </>
          ) : (
            <>
              <button type="button" autoFocus className="button-primary" onClick={() => beginStory()}>
                {t("intro.begin")}
                <Icon name="arrow" className="size-[18px]" />
              </button>
              <button type="button" className="button-quiet" onClick={() => beginStory({ play: true })}>
                <PlayIcon playing={false} className="size-3.5" />
                {t("intro.watch")}
              </button>
            </>
          )}
        </div>
        {cover ? (
          <p className="mt-6 text-[13px] leading-snug text-ink-faint short:hidden">
            {cover.title[locale]}
            {cover.author ? ` · ${cover.author}` : ""}
          </p>
        ) : null}
      </div>
    </div>
  );
}
