"use client";

import { useCallback } from "react";
import { renderBorders } from "@/geo/borderClient";
import type { BorderRaster } from "@/geo/borderRaster";
import { type RasterFrame, RasterOverlay } from "@/scene/RasterOverlay";
import { useAtlasStore } from "@/store/useAtlasStore";
import { usePolityStore } from "@/store/usePolityStore";

const showLabels = (frame: RasterFrame) => usePolityStore.getState().setPast((frame as BorderRaster).labels ?? []);
const clearLabels = () => usePolityStore.getState().setPast([]);

export function CompareLayer() {
  const compareYear = useAtlasStore((state) => state.compareYear);
  const produce = useCallback((_: number, width: number) => (compareYear === null ? Promise.resolve(null) : renderBorders(compareYear, Math.min(2048, width), Math.min(2048, width) / 2, "", "")), [compareYear]);
  return <RasterOverlay visible={compareYear !== null} produce={produce} side={-1} onFrame={showLabels} onHide={clearLabels} />;
}
