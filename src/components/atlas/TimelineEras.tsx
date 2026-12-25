"use client";

import { useMemo } from "react";
import { useEraRegion } from "@/components/atlas/useEraRegion";
import { type TimelineView, positionIn } from "@/components/atlas/timelineModel";
import { erasOf } from "@/data/regionalEras";
import { useLocale } from "@/i18n/I18nProvider";

const TINTS = ["#8a5a45", "#66798a", "#7d7a4a", "#6f8f82", "#8d6f8a", "#a07d45"] as const;
const WIDTH_PER_LETTER = 6.6;

export function TimelineEras({ view, width }: { readonly view: TimelineView; readonly width: number }) {
  const locale = useLocale();
  const region = useEraRegion();
  const bands = useMemo(
    () =>
      erasOf(region).flatMap((era, index) => {
        const left = Math.max(0, positionIn(view, era.start));
        const right = Math.min(1, positionIn(view, era.end));
        return right <= left ? [] : [{ name: era.name[locale], left, share: right - left, tint: TINTS[index % TINTS.length] }];
      }),
    [region, view, locale],
  );
  return (
    <div key={region} className="fade-rise absolute inset-x-0 top-5 h-[19px] overflow-hidden rounded-[2px]">
      {bands.map((band) => (
        <div key={band.name} title={band.name} className="absolute inset-y-0 truncate border-r border-panel px-1.5 text-center font-display text-[13.5px] font-medium leading-[18px] text-[#fff6e2]" style={{ left: `${band.left * 100}%`, width: `${band.share * 100}%`, background: band.tint }}>
          {band.share * width > band.name.length * WIDTH_PER_LETTER + 12 ? band.name : null}
        </div>
      ))}
    </div>
  );
}
