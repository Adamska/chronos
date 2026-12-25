"use client";

import { formatSpan } from "@/data/campaigns/registry";
import type { CatalogEntry } from "@/data/catalog";
import { COVERS, coverUrl } from "@/data/covers";
import { useT } from "@/i18n/I18nProvider";

interface StoryCardProps {
  readonly entry: CatalogEntry;
  readonly onOpen: (entry: CatalogEntry) => void;
  readonly onPreview?: (entry: CatalogEntry) => void;
  readonly saved?: number;
  readonly large?: boolean;
}

export function StoryCard({ entry, onOpen, onPreview, saved = 0, large = false }: StoryCardProps) {
  const t = useT();
  const cover = COVERS[entry.id];
  return (
    <button
      type="button"
      onClick={() => onOpen(entry)}
      onPointerEnter={() => onPreview?.(entry)}
      onFocus={() => onPreview?.(entry)}
      className={`group relative flex aspect-[3/2] w-full flex-col justify-end overflow-hidden rounded-2xl bg-raised text-left ring-1 ring-hairline transition duration-300 hover:ring-ochre-soft/70 active:scale-[0.985] ${large ? "md:aspect-[16/10]" : ""}`}
    >
      <img src={coverUrl(entry.id, !large)} alt="" loading="lazy" decoding="async" className="absolute inset-0 size-full object-cover transition-transform duration-[900ms] ease-settle group-hover:scale-[1.05]" />
      <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-abyss via-abyss/60 to-transparent" />
      <span className="relative block p-4">
        <span className="block text-[13px] tabular-nums text-ochre-soft">{formatSpan(entry.startYear, entry.endYear)}</span>
        <span className={`mt-0.5 block text-balance font-display font-medium leading-[1.12] text-ink ${large ? "text-[24px]" : "text-[19px]"}`}>{entry.title}</span>
        {large ? <span className="mt-1.5 line-clamp-2 block text-[14px] leading-snug text-ink/85">{entry.subtitle}</span> : null}
        {cover ? (
          <span className="mt-1.5 block text-[12.5px] text-ink-muted">
            {saved > 0 ? t("landing.progress", { step: saved + 1, total: cover.steps }) : t("landing.meta", { steps: cover.steps, minutes: cover.minutes })}
          </span>
        ) : null}
      </span>
      {saved > 0 && cover ? (
        <span aria-hidden className="absolute inset-x-0 bottom-0 h-1 bg-ink/20">
          <span className="block h-full bg-ochre" style={{ width: `${((saved + 1) / cover.steps) * 100}%` }} />
        </span>
      ) : null}
    </button>
  );
}

export function StoryRow({ entry, onOpen }: { readonly entry: CatalogEntry; readonly onOpen: (entry: CatalogEntry) => void }) {
  return (
    <button type="button" onClick={() => onOpen(entry)} className="group -mx-2 flex w-[calc(100%+1rem)] items-center gap-3.5 rounded-xl p-2 text-left transition hover:bg-ink/5">
      <img src={coverUrl(entry.id, true)} alt="" loading="lazy" className="h-14 w-[84px] shrink-0 rounded-lg object-cover" />
      <span className="min-w-0">
        <span className="block font-display text-[15.5px] leading-tight text-ink group-hover:text-ochre-soft">{entry.title}</span>
        <span className="mt-0.5 block text-[12.5px] tabular-nums text-ink-muted">{formatSpan(entry.startYear, entry.endYear)}</span>
      </span>
    </button>
  );
}
