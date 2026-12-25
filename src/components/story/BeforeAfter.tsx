"use client";

import { useEffect } from "react";
import { Icon } from "@/components/ui/Icon";
import { formatYear } from "@/data/campaigns/registry";
import { TURNING_POINTS } from "@/data/turningPoints";
import { useT } from "@/i18n/I18nProvider";
import { useAtlasStore } from "@/store/useAtlasStore";
import { useChronosStore } from "@/store/useChronosStore";
import type { StoryStep } from "@/types/story";

export function BeforeAfter({ step }: { readonly step: StoryStep }) {
  const t = useT();
  const open = useAtlasStore((state) => state.compareYear !== null);
  useEffect(() => () => useAtlasStore.getState().setCompareYear(null), [step.id]);
  const turn = TURNING_POINTS[step.id];
  if (!turn) return null;
  const toggle = () => {
    useAtlasStore.getState().setCompareYear(open ? null : turn.before);
    useChronosStore.getState().setYear(open ? step.year : turn.after);
  };
  return (
    <button type="button" aria-pressed={open} onClick={toggle} className={`flex min-h-14 w-full items-center gap-3.5 rounded-[3px] border px-3.5 py-2.5 text-left transition ${open ? "border-ochre-soft bg-ochre/15" : "border-hairline bg-raised/60 hover:border-ochre/50"}`}>
      <Icon name="curtain" className="size-6 shrink-0 text-ochre-soft" />
      <span>
        <span className="block text-[15px] leading-snug text-ochre-soft">{t(open ? "story.beforeAfter.close" : "story.beforeAfter")}</span>
        <span className="block text-[13px] tabular-nums text-ink-muted">{t("story.beforeAfter.years", { before: formatYear(turn.before), after: formatYear(turn.after) })}</span>
      </span>
    </button>
  );
}
