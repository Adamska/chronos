"use client";

import { useEffect } from "react";
import { OldMapControls, openOldMap } from "@/components/atlas/OldMapChoices";
import { oldMapFor, oldMapUrl } from "@/data/oldMaps";
import { useLocale, useT } from "@/i18n/I18nProvider";
import { useAtlasStore } from "@/store/useAtlasStore";
import { useChronosStore } from "@/store/useChronosStore";

export function OldMapOffer({ stepId }: { readonly stepId: string }) {
  const t = useT();
  const locale = useLocale();
  const map = oldMapFor(stepId);
  const open = useAtlasStore((state) => state.oldMap !== null && state.oldMap === map?.id);
  useEffect(() => () => useAtlasStore.getState().showOldMap(null), [stepId]);
  if (!map) return null;
  const toggle = () => {
    if (!open) return openOldMap(map, false);
    useAtlasStore.getState().showOldMap(null);
    useChronosStore.getState().goToStep(useChronosStore.getState().stepIndex);
  };
  return (
    <section className="rounded-[3px] border border-hairline bg-raised/60 p-3">
      <button type="button" aria-pressed={open} onClick={toggle} className="flex w-full items-center gap-3.5 text-left">
        <img src={oldMapUrl(`${map.id}-s`)} alt="" className="h-14 w-[88px] shrink-0 rounded-[2px] object-cover" />
        <span>
          <span className="block text-[15px] leading-snug text-ochre-soft">{open ? t("oldmap.hide") : t("oldmap.show", { year: map.year })}</span>
          <span className="block text-[13px] text-ink-muted">{map.title[locale]}</span>
        </span>
      </button>
      {open ? (
        <div className="pt-3">
          <OldMapControls map={map} />
        </div>
      ) : null}
    </section>
  );
}
