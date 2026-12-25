"use client";

import { rasterizeRegions } from "@/geo/regionRaster";
import { RasterOverlay } from "@/scene/RasterOverlay";
import { useAtlasStore } from "@/store/useAtlasStore";
import { useChronosStore } from "@/store/useChronosStore";

const produceReligions = (year: number, width: number, previousKey: string) => rasterizeRegions("religion", year, width, previousKey);
const produceLanguages = (year: number, width: number, previousKey: string) => rasterizeRegions("language", year, width, previousKey);

export function RegionLayer() {
  const atlasMode = useChronosStore((state) => state.mode === "atlas");
  const baseMap = useAtlasStore((state) => state.baseMap);
  return (
    <>
      <RasterOverlay visible={atlasMode && baseMap === "religions"} produce={produceReligions} />
      <RasterOverlay visible={atlasMode && baseMap === "languages"} produce={produceLanguages} />
    </>
  );
}
