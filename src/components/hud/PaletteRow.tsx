import type { PaletteItem } from "@/components/hud/usePaletteResults";
import { Icon } from "@/components/ui/Icon";
import { formatSpan, formatYear } from "@/data/campaigns/registry";
import { useT } from "@/i18n/I18nProvider";

export function PaletteRow({ item, active }: { readonly item: PaletteItem; readonly active: boolean }) {
  const t = useT();
  if (item.kind === "year") {
    return (
      <>
        <span className="size-2.5 shrink-0 rounded-full border border-ochre" />
        <span className="min-w-0 flex-1 truncate text-[15px] text-ink/90">{t("palette.year", { year: formatYear(item.year) })}</span>
        <span className="shrink-0 tabular-nums text-[13px] text-ochre/80">{t("mode.atlas")}</span>
      </>
    );
  }
  if (item.kind === "place") {
    return (
      <>
        <Icon name="target" className="size-[18px] shrink-0 text-ochre" />
        <span className={`min-w-0 flex-1 truncate text-[15px] ${active ? "text-ink" : "text-ink/90"}`}>{item.title}</span>
        <span className="shrink-0 text-[13px] text-ink-faint">{t("mode.atlas")}</span>
      </>
    );
  }
  if (item.kind === "figure") {
    return (
      <>
        <span className="grid size-5 shrink-0 place-items-center rounded-full bg-white/[0.06] font-serif text-[13px] text-ink">{item.figure.name.charAt(0)}</span>
        <span className="min-w-0 flex-1">
          <span className={`block truncate text-[15px] ${active ? "text-ink" : "text-ink/90"}`}>{item.figure.name}</span>
          <span className="block truncate text-[13px] text-ink-muted">{item.figure.role}</span>
        </span>
        <span className="shrink-0 tabular-nums text-[13px] text-ink-faint">{formatSpan(item.figure.born, item.figure.died)}</span>
      </>
    );
  }
  const title = item.kind === "event" ? item.event.title : item.entry.title;
  const subtitle = item.kind === "event" ? `${item.entry.title} · ${item.event.place.split(",")[0]}` : item.entry.subtitle;
  const date = item.kind === "event" ? formatYear(item.event.year) : formatSpan(item.entry.startYear, item.entry.endYear);
  return (
    <>
      <span className={`size-2.5 shrink-0 ${item.kind === "event" ? "rotate-45 rounded-[2px]" : "rounded-full"}`} style={{ background: item.entry.accent }} />
      <span className="min-w-0 flex-1">
        <span className={`block truncate text-[15px] ${active ? "text-ink" : "text-ink/90"}`}>{title}</span>
        <span className="block truncate text-[13px] text-ink-muted">{subtitle}</span>
      </span>
      <span className="shrink-0 tabular-nums text-[13px] text-ink-faint">{date}</span>
    </>
  );
}
