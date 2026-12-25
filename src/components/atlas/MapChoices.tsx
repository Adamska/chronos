"use client";

import { useT } from "@/i18n/I18nProvider";
import type { MessageKey } from "@/i18n/dictionaries";
import { BASE_MAPS, type BaseMap, OVERLAYS, type Overlay, useAtlasStore } from "@/store/useAtlasStore";

const BASE_LABELS: Record<BaseMap, MessageKey> = {
  countries: "atlas.base.countries",
  religions: "atlas.base.religions",
  languages: "atlas.base.languages",
  population: "atlas.base.population",
  none: "atlas.base.none",
};

const OVERLAY_LABELS: Record<Overlay, MessageKey> = {
  events: "atlas.overlay.events",
  trade: "atlas.overlay.trade",
  cities: "atlas.overlay.cities",
  physical: "atlas.overlay.physical",
};

const APPROXIMATE = new Set<BaseMap>(["religions", "languages"]);

export function MapChoices() {
  const t = useT();
  const baseMap = useAtlasStore((state) => state.baseMap);
  const setBaseMap = useAtlasStore((state) => state.setBaseMap);
  return (
    <div role="radiogroup" aria-label={t("atlas.baseTitle")} className="grid grid-cols-2 gap-2.5">
      {BASE_MAPS.map((base) => {
        const active = baseMap === base;
        return (
          <button key={base} type="button" role="radio" aria-checked={active} onClick={() => setBaseMap(base)} className="group text-left last:col-span-2">
            <span className={`relative block overflow-hidden rounded-xl ring-2 transition ${base === "none" ? "aspect-[4/1]" : "aspect-[16/10]"} ${active ? "ring-ochre-soft" : "ring-transparent group-hover:ring-ink/35"}`}>
              <img src={`/maps/${base}.webp`} alt="" className="absolute inset-0 size-full object-cover" />
              {APPROXIMATE.has(base) ? <span className="absolute left-1.5 top-1.5 rounded-full bg-abyss/75 px-2 py-0.5 text-[11px] text-ink">{t("atlas.approximate")}</span> : null}
            </span>
            <span className={`mt-1.5 block text-[13.5px] leading-tight ${active ? "font-semibold text-ochre-soft" : "text-ink"}`}>{t(BASE_LABELS[base])}</span>
          </button>
        );
      })}
    </div>
  );
}

export function OverlayToggles() {
  const t = useT();
  const overlays = useAtlasStore((state) => state.overlays);
  const toggle = useAtlasStore((state) => state.toggleOverlay);
  return (
    <div>
      {OVERLAYS.map((overlay) => (
        <button key={overlay} type="button" role="switch" aria-checked={overlays[overlay]} onClick={() => toggle(overlay)} className="flex min-h-11 w-full items-center justify-between gap-3 text-left text-[14.5px] text-ink">
          {t(OVERLAY_LABELS[overlay])}
          <span className={`flex h-6 w-10 shrink-0 items-center rounded-full p-0.5 transition-colors duration-200 ${overlays[overlay] ? "bg-ochre" : "bg-ink/25"}`}>
            <span className={`size-5 rounded-full bg-ink shadow transition-transform duration-200 ease-settle ${overlays[overlay] ? "translate-x-4" : ""}`} />
          </span>
        </button>
      ))}
    </div>
  );
}
