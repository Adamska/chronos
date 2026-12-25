"use client";

import dynamic from "next/dynamic";
import { StoryRow } from "@/components/landing/StoryCard";
import { openStory } from "@/components/landing/openStory";
import { relatedStories } from "@/data/relatedStories";
import { useLocale, useT } from "@/i18n/I18nProvider";
import { useChronosStore } from "@/store/useChronosStore";

const StoryAnswer = dynamic(() => import("@/components/story/StoryAnswer"), { ssr: false });

export function StoryEnding({ id }: { readonly id: string }) {
  const t = useT();
  const locale = useLocale();
  const setMode = useChronosStore((state) => state.setMode);
  return (
    <div className="space-y-5">
      <StoryAnswer id={id} />
      <div className="border-t border-hairline pt-4">
        <h3 className="font-display text-[19px] text-ink">{t("story.whatNext")}</h3>
        <div className="mt-2 space-y-1">
          {relatedStories(id, locale).map((entry) => (
            <StoryRow key={entry.id} entry={entry} onOpen={(chosen) => void openStory(chosen.id)} />
          ))}
        </div>
        <button type="button" onClick={() => setMode("atlas")} className="mt-2 min-h-11 text-[14px] text-ochre-soft underline-offset-4 hover:underline">
          {t("story.exploreEra")}
        </button>
      </div>
    </div>
  );
}
