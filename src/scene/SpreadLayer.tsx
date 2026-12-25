"use client";

import { useMemo } from "react";
import { LANGUAGE_SPREADS, RELIGION_SPREADS, type Spread } from "@/data/world/spreads";
import { routePresence } from "@/data/worldLayer";
import { ArcField } from "@/scene/ArcField";
import { type BaseMap, useAtlasStore } from "@/store/useAtlasStore";
import { useChronosStore } from "@/store/useChronosStore";

const nothing = () => -1;
const ignore = () => undefined;

function Spreads({ spreads, map }: { readonly spreads: readonly Spread[]; readonly map: BaseMap }) {
  const target = useMemo(
    () => (index: number) => {
      const spread = spreads[index];
      const shown = useAtlasStore.getState().baseMap === map && useChronosStore.getState().mode === "atlas";
      return spread && shown ? routePresence(spread, useChronosStore.getState().year) : 0;
    },
    [spreads, map],
  );
  return <ArcField arcs={spreads} target={target} selectedIndex={nothing} onSelect={ignore} />;
}

export function SpreadLayer() {
  const atlasMode = useChronosStore((state) => state.mode === "atlas");
  const map = useAtlasStore((state) => state.baseMap);
  if (!atlasMode) return null;
  if (map === "languages") return <Spreads key={map} spreads={LANGUAGE_SPREADS} map={map} />;
  if (map === "religions") return <Spreads key={map} spreads={RELIGION_SPREADS} map={map} />;
  return null;
}
