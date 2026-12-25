"use client";

import { useT } from "@/i18n/I18nProvider";
import { useAtlasStore } from "@/store/useAtlasStore";

const LABELS = { 0.5: "½×", 1: "1×", 2: "2×" } as const;

export function PaceButton() {
  const t = useT();
  const pace = useAtlasStore((state) => state.pace);
  const cycle = useAtlasStore((state) => state.cyclePace);
  const label = t("timeline.pace", { pace: LABELS[pace] });
  return (
    <button type="button" onClick={cycle} aria-label={label} title={label} className="icon-button -ml-1 text-[15px] font-semibold tabular-nums narrow:hidden wide:-mr-2">
      {LABELS[pace]}
    </button>
  );
}
