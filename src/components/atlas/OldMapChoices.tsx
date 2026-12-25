"use client";

import { SwitchTrack } from "@/components/ui/Switch";
import { formatYear } from "@/data/campaigns/registry";
import { OLD_MAPS, type OldMap, oldMapUrl } from "@/data/oldMaps";
import { useLocale, useT } from "@/i18n/I18nProvider";
import { useAtlasStore } from "@/store/useAtlasStore";
import { useChronosStore } from "@/store/useChronosStore";

export function openOldMap(map: OldMap, withYear: boolean): void {
  useAtlasStore.getState().showOldMap(map.id);
  const store = useChronosStore.getState();
  if (withYear) store.setYear(map.year);
  store.requestCamera({ id: `oldmap-${map.id}`, year: map.year, title: "", caption: "", target: map.at, altitude: 2, tilt: 0, extent: map.reach });
}

export function OldMapControls({ map }: { readonly map: OldMap }) {
  const t = useT();
  const locale = useLocale();
  const opacity = useAtlasStore((state) => state.oldMapOpacity);
  const trace = useAtlasStore((state) => state.oldMapTrace);
  return (
    <div className="fade-rise space-y-3">
      <p className="font-serif text-[15px] leading-snug text-ink/90">{map.note[locale]}</p>
      <label className="flex items-center gap-3 text-[13px] text-ink-muted">
        {t("oldmap.today")}
        <input
          type="range"
          min={0}
          max={100}
          value={Math.round(opacity * 100)}
          aria-label={t("oldmap.blend")}
          onChange={(event) => useAtlasStore.setState({ oldMapOpacity: Number(event.target.value) / 100 })}
          className="min-w-0 flex-1 accent-ochre"
        />
        {map.year}
      </label>
      <button type="button" role="switch" aria-checked={trace} onClick={() => useAtlasStore.setState({ oldMapTrace: !trace })} className="flex min-h-11 w-full items-center justify-between gap-3 text-left text-[14.5px] text-ink">
        {t("oldmap.trace")}
        <SwitchTrack on={trace} />
      </button>
      <a href={map.page} target="_blank" rel="noreferrer" className="block text-[13px] text-ink-muted underline-offset-4 hover:underline">
        {t("oldmap.source")}
      </a>
    </div>
  );
}

export function OldMapChoices() {
  const t = useT();
  const locale = useLocale();
  const current = useAtlasStore((state) => state.oldMap);
  const chosen = OLD_MAPS.find((map) => map.id === current);
  return (
    <section>
      <h3 className="eyebrow">{t("oldmap.title")}</h3>
      <div className="-mx-5 mt-2 flex snap-x gap-2.5 overflow-x-auto px-5 pb-3 [scrollbar-width:thin]">
        {OLD_MAPS.map((map) => {
          const active = map.id === current;
          return (
            <button key={map.id} type="button" aria-pressed={active} onClick={() => (active ? useAtlasStore.getState().showOldMap(null) : openOldMap(map, true))} className="group w-32 shrink-0 snap-start text-left">
              <span className={`relative block aspect-[16/10] overflow-hidden rounded-[3px] ring-2 transition ${active ? "ring-ochre-soft" : "ring-transparent group-hover:ring-ink/35"}`}>
                <img src={oldMapUrl(`${map.id}-s`)} alt="" loading="lazy" className="absolute inset-0 size-full object-cover" />
                <span className="absolute bottom-1 left-1 rounded-[3px] bg-abyss/75 px-1.5 py-0.5 text-[13px] tabular-nums text-ink">{formatYear(map.year)}</span>
              </span>
              <span className={`mt-1.5 block text-[13px] leading-tight ${active ? "font-semibold text-ochre-soft" : "text-ink"}`}>{map.title[locale]}</span>
            </button>
          );
        })}
      </div>
      {chosen ? <OldMapControls key={chosen.id} map={chosen} /> : null}
    </section>
  );
}
