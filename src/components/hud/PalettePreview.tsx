import type { PaletteItem } from "@/components/hud/usePaletteResults";
import { eraLabel, formatSpan, formatYear } from "@/data/campaigns/registry";
import { Locator } from "@/components/ui/Locator";
import { STORY_META } from "@/data/storyMeta";
import { useT } from "@/i18n/I18nProvider";
import { TIMELINE_MAX_YEAR, TIMELINE_MIN_YEAR } from "@/types/chronicle";

const PRESENT = 2000;
const fraction = (year: number) => (year - TIMELINE_MIN_YEAR) / (TIMELINE_MAX_YEAR - TIMELINE_MIN_YEAR);

export function PalettePreview({ item }: { readonly item: PaletteItem | undefined }) {
  const t = useT();
  if (!item) return null;
  if (item.kind === "year") {
    return (
      <div>
        <Locator year={item.year} />
        <div className="p-5">
        <p className="eyebrow">{eraLabel(item.year)}</p>
        <p className="mt-2 font-display text-[20px] leading-snug text-ink">{t("palette.year", { year: formatYear(item.year) })}</p>
        <p className="mt-3 text-[13.5px] leading-relaxed text-ink-muted">{t("preview.year")}</p>
        </div>
      </div>
    );
  }
  if (item.kind === "place") {
    return (
      <div>
        <Locator year={PRESENT} at={item.at} />
        <div className="p-5">
          <p className="font-display text-[20px] leading-snug text-ink">{item.title}</p>
          <p className="mt-3 text-[13.5px] leading-relaxed text-ink-muted">{t("preview.place")}</p>
        </div>
      </div>
    );
  }
  if (item.kind === "figure") {
    return (
      <div>
        <Locator year={item.figure.born + 30} at={STORY_META[item.entry.id]?.at} />
        <div className="p-5">
        <p className="eyebrow">{formatSpan(item.figure.born, item.figure.died)}</p>
        <p className="mt-1.5 font-display text-[20px] leading-snug text-ink">{item.figure.name}</p>
        <p className="mt-2 text-[14px] leading-relaxed text-ink/85">{item.figure.role}</p>
        <p className="mt-3 text-[13px] text-ink-faint">{t("preview.in", { title: item.entry.title })}</p>
        </div>
      </div>
    );
  }
  const { entry } = item;
  return (
    <div>
      <Locator year={item.kind === "event" ? item.event.year : (entry.startYear + entry.endYear) / 2} at={item.kind === "event" ? item.event.coordinates : STORY_META[entry.id]?.at} />
      <div className="p-5">
      {item.kind === "event" ? (
        <>
          <p className="eyebrow">
            {formatYear(item.event.year)} · {eraLabel(item.event.year)}
          </p>
          <p className="mt-1.5 font-display text-[19px] leading-snug text-ink">{item.event.title}</p>
          <p className="mt-1 tabular-nums text-[13px] text-ink-muted">{item.event.place}</p>
          <p className="mt-3 text-[14px] leading-relaxed text-ink/85">{item.event.summary}</p>
          <p className="mt-3 text-[13px] text-ink-faint">{t("preview.in", { title: entry.title })}</p>
        </>
      ) : (
        <>
          <p className="eyebrow">{formatSpan(entry.startYear, entry.endYear)}</p>
          <p className="mt-1.5 font-display text-[20px] leading-snug text-ink">{entry.title}</p>
          <p className="mt-2 text-[14px] leading-relaxed text-ink/85">{entry.subtitle}</p>
          <div className="relative mt-5 h-1.5 rounded-full bg-white/[0.06]" aria-hidden>
            <div
              className="absolute inset-y-0 rounded-full"
              style={{ left: `${fraction(entry.startYear) * 100}%`, width: `${Math.max(0.8, (fraction(entry.endYear) - fraction(entry.startYear)) * 100)}%`, background: entry.accent }}
            />
          </div>
          <div className="mt-1 flex justify-between tabular-nums text-[13px] text-ink-faint">
            <span>{formatYear(TIMELINE_MIN_YEAR)}</span>
            <span>{formatYear(TIMELINE_MAX_YEAR)}</span>
          </div>
          <div className="mt-4 flex flex-wrap gap-1">
            {entry.keywords.slice(0, 8).map((keyword) => (
              <span key={keyword} className="rounded-[3px] border border-hairline px-2 py-0.5 text-[13px] text-ink-muted">
                {keyword}
              </span>
            ))}
          </div>
        </>
      )}
      </div>
    </div>
  );
}
