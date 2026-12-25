import { useEffect, useState } from "react";
import { regionGrid, type RegionKind } from "@/geo/regionRaster";
import { regionSpots } from "@/geo/regionSpots";
import { useLocale } from "@/i18n/I18nProvider";
import type { GroundLabel } from "@/scene/groundModel";
import { useAtlasStore } from "@/store/useAtlasStore";
import { useChronosStore } from "@/store/useChronosStore";

const NONE: readonly GroundLabel[] = [];
const WIDEST = 30;
const GENEROUS = 1.2;
const LETTER = 0.72;

export function useRegionLabels(): readonly GroundLabel[] {
  const locale = useLocale();
  const kind = useAtlasStore((state): RegionKind | null => (state.baseMap === "religions" ? "religion" : state.baseMap === "languages" ? "language" : null));
  const atlas = useChronosStore((state) => state.mode === "atlas");
  const year = useChronosStore((state) => Math.round(state.year / 10) * 10);
  const [drawn, setDrawn] = useState<{ readonly key: string; readonly kind: RegionKind; readonly labels: readonly GroundLabel[] } | null>(null);
  const wanted = atlas ? kind : null;

  useEffect(() => {
    if (!wanted) return;
    let live = true;
    void regionGrid(wanted, year, locale).then((map) => {
      if (!live || !map) return;
      setDrawn((current) => {
        if (current?.key === map.key) return current;
        const labels = regionSpots(map.cells, map.width, map.height).map(({ value, lon, lat, span }, index): GroundLabel => {
          const text = map.names[value - 1] ?? "";
          return { text, style: "region", at: [lon, lat], span: Math.min(WIDEST, Math.max(text.length * LETTER, span * GENEROUS)), angle: 0, bend: 0, rank: 60 - index * 0.3 };
        });
        return { key: map.key, kind: wanted, labels };
      });
    });
    return () => {
      live = false;
    };
  }, [wanted, year, locale]);

  return wanted && drawn?.kind === wanted ? drawn.labels : NONE;
}
