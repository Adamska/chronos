"use client";

import { type ReactNode, useState } from "react";
import { BaseMapLegend } from "@/components/atlas/BaseMapLegend";
import { CitiesCard, CompareCard, EnvironmentCard, KnownCard, TravelCard } from "@/components/atlas/LensCards";
import { MapChoices, OverlayToggles } from "@/components/atlas/MapChoices";
import { OldMapChoices } from "@/components/atlas/OldMapChoices";
import { WorldNow } from "@/components/atlas/WorldNow";
import { LargestStates, StoriesNow } from "@/components/atlas/YearContext";
import { Icon } from "@/components/ui/Icon";
import { Sheet } from "@/components/ui/Sheet";
import { useT } from "@/i18n/I18nProvider";
import { useAtlasStore } from "@/store/useAtlasStore";

function Tool({ label, active, onClick, children }: { readonly label: string; readonly active: boolean; readonly onClick: () => void; readonly children: ReactNode }) {
  return (
    <div>
      <button type="button" aria-pressed={active} onClick={onClick} className={`flex min-h-11 w-full items-center justify-between text-left text-[14.5px] ${active ? "font-semibold text-ochre-soft" : "text-ink"}`}>
        {label}
        <Icon name={active ? "close" : "next"} className="size-4 text-ink-muted" />
      </button>
      {active ? children : null}
    </div>
  );
}

function Tools() {
  const t = useT();
  const atlas = useAtlasStore();
  const [open, setOpen] = useState(atlas.lens !== "none" || atlas.compareYear !== null);
  return (
    <section>
      <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} className="eyebrow flex min-h-11 w-full items-center justify-between">
        {t("atlas.advanced")}
        <Icon name="next" className={`size-4 transition-transform duration-200 ${open ? "rotate-90" : ""}`} />
      </button>
      {open ? (
        <div className="fade-rise">
          <Tool label={t("rail.travel.label")} active={atlas.lens === "travel"} onClick={() => atlas.setLens("travel")}>
            <TravelCard />
          </Tool>
          <Tool label={t("rail.known.label")} active={atlas.lens === "known"} onClick={() => atlas.setLens("known")}>
            <KnownCard />
          </Tool>
          <Tool label={t("rail.compare.label")} active={atlas.compareYear !== null} onClick={atlas.toggleCompare}>
            <CompareCard />
          </Tool>
        </div>
      ) : null}
    </section>
  );
}

export function AtlasPanel({ onDismiss }: { readonly onDismiss?: () => void }) {
  const t = useT();
  const baseMap = useAtlasStore((state) => state.baseMap);
  const overlays = useAtlasStore((state) => state.overlays);
  return (
    <Sheet
      label={t("atlas.layers")}
      peek={210}
      onDismiss={onDismiss}
      header={
        <header className="flex items-center justify-between px-5 pb-2 pt-1 wide:pt-4">
          <h2 className="font-display text-[19px] font-medium text-ink">{t("atlas.layers")}</h2>
          {onDismiss ? (
            <button type="button" onClick={onDismiss} aria-label={t("dossier.close")} className="icon-button -mr-3 wide:hidden">
              <Icon name="close" />
            </button>
          ) : null}
        </header>
      }
    >
      <div className="space-y-5 px-5 pb-6">
        <MapChoices />
        <div key={baseMap} className="fade-rise">
          <BaseMapLegend baseMap={baseMap} />
        </div>
        <section>
          <h3 className="eyebrow mb-1">{t("atlas.overlayTitle")}</h3>
          <OverlayToggles />
          {overlays.cities ? <CitiesCard /> : null}
          {overlays.physical ? <EnvironmentCard /> : null}
        </section>
        <OldMapChoices />
        {baseMap === "countries" ? <LargestStates /> : null}
        <WorldNow />
        <StoriesNow />
        <Tools />
        <p className="text-[13px] leading-snug text-ink-muted">{t("atlas.clickHint")}</p>
      </div>
    </Sheet>
  );
}
