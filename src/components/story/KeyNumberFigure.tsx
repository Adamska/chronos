"use client";

import { useEffect, useRef } from "react";
import { KEY_NUMBERS } from "@/data/keyNumbers";
import { isSolemnStep } from "@/data/solemnStep";
import type { Locale } from "@/i18n/config";
import { useLocale } from "@/i18n/I18nProvider";
import { useAtlasStore } from "@/store/useAtlasStore";
import type { StoryStep } from "@/types/story";

const COUNT_MS = 1300;
const MILLION = 1_000_000;

export function formatKeyValue(value: number, locale: Locale): string {
  const digits = new Intl.NumberFormat(locale === "fr" ? "fr-FR" : "en-GB", { maximumFractionDigits: 1, useGrouping: value >= 10_000 });
  if (value < MILLION) return digits.format(value);
  const millions = value / MILLION;
  return `${digits.format(millions)} million${locale === "fr" && millions >= 2 ? "s" : ""}`;
}

const settled = (value: number, share: number): number => {
  if (share >= 1) return value;
  const reached = value * (1 - (1 - share) ** 3);
  const unit = value >= MILLION ? value / 100 : value >= 1000 ? value / 200 : 1;
  return Math.max(1, Math.round(reached / unit) * unit);
};

export function KeyNumberFigure({ step }: { readonly step: StoryStep }) {
  const locale = useLocale();
  const output = useRef<HTMLSpanElement>(null);
  const still = useAtlasStore((state) => state.reducedMotion) || isSolemnStep(step);
  const entry = KEY_NUMBERS[step.id];
  const value = entry?.value;

  useEffect(() => {
    const target = output.current;
    if (!target || value === undefined || still) return;
    const start = performance.now();
    const settle = value >= MILLION ? MILLION : 1;
    let frame = requestAnimationFrame(function tick(now) {
      const share = Math.min(1, (now - start) / COUNT_MS);
      target.textContent = formatKeyValue(Math.max(settle, settled(value, share)), locale);
      if (share < 1) frame = requestAnimationFrame(tick);
    });
    return () => {
      cancelAnimationFrame(frame);
      target.textContent = formatKeyValue(value, locale);
    };
  }, [value, locale, still]);

  if (!entry) return null;
  return (
    <p className="key-number flex items-baseline gap-3.5 border-l-2 border-ochre/60 py-0.5 pl-4">
      <span className="sr-only">{`${formatKeyValue(entry.value, locale)} ${entry.label[locale]}`}</span>
      <span aria-hidden className="grid shrink-0 font-display text-[38px] font-medium leading-none text-ochre-soft wide:text-[46px]">
        <span className="invisible col-start-1 row-start-1">{formatKeyValue(entry.value, locale)}</span>
        <span ref={output} className="col-start-1 row-start-1">
          {formatKeyValue(entry.value, locale)}
        </span>
      </span>
      <span aria-hidden className="text-balance text-[14px] leading-snug text-ink-muted">
        {entry.label[locale]}
      </span>
    </p>
  );
}
