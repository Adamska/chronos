"use client";

import { uncertaintyFor } from "@/data/uncertainty";
import { useLocale, useT } from "@/i18n/I18nProvider";
import { localUncertainty } from "@/i18n/reference";
import type { StoryStep } from "@/types/story";

export function StepDoubt({ step }: { readonly step: StoryStep }) {
  const t = useT();
  const locale = useLocale();
  const doubted = step.events.map((id) => ({ id, entry: uncertaintyFor(id) })).find(({ entry }) => entry !== null);
  if (!doubted?.entry) return null;
  return (
    <aside className="border-l border-dashed border-ochre-soft/70 pl-4">
      <h3 className="font-display text-[15px] italic text-ochre-soft">{t(doubted.entry.level === "debated" ? "story.doubt.debated" : "story.doubt.approximate")}</h3>
      <p className="mt-1 text-pretty font-serif text-[16px] leading-[1.45] text-ink/80">{localUncertainty(doubted.id, doubted.entry.note, locale)}</p>
    </aside>
  );
}
