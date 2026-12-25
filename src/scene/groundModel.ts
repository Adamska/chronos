import { geoCentroid } from "d3-geo";
import { PLACE_NAMES } from "@/data/placeNames";
import type { PolityLabel } from "@/geo/borderRaster";
import { getActiveLocale } from "@/i18n/config";
import type { GroundStyle } from "@/scene/labelAtlas";
import type { LonLat, TerritoryZone } from "@/types/chronicle";

export interface GroundLabel {
  readonly text: string;
  readonly style: GroundStyle;
  readonly at: LonLat;
  readonly span: number;
}

const DEGREE_KM = 111.2;

export const placeLabels = (): GroundLabel[] => {
  const locale = getActiveLocale();
  return PLACE_NAMES.map((place) => ({ text: locale === "fr" ? place.fr : place.en, style: place.kind, at: place.at, span: place.span }));
};

export function realmLabels(polities: readonly PolityLabel[]): GroundLabel[] {
  const kept: { readonly label: GroundLabel; readonly halfWidth: number; readonly halfHeight: number }[] = [];
  for (const polity of polities) {
    const extent = Math.sqrt(Math.max(polity.area, 2_000)) / DEGREE_KM;
    const span = Math.min(34, Math.max(1.1, extent * 0.95));
    const squeeze = Math.max(0.25, Math.cos((polity.lat * Math.PI) / 180));
    const halfWidth = (span * 0.85) / squeeze;
    const halfHeight = Math.max(0.35, (span / Math.max(5, polity.name.length)) * 0.8);
    const clash = kept.some(({ label, halfWidth: w, halfHeight: h }) => Math.abs(label.at[0] - polity.lon) < w + halfWidth && Math.abs(label.at[1] - polity.lat) < h + halfHeight);
    if (!clash) kept.push({ label: { text: polity.name, style: "realm", at: [polity.lon, polity.lat], span }, halfWidth, halfHeight });
  }
  return kept.map((entry) => entry.label);
}

export function zoneLabels(zones: readonly TerritoryZone[]): GroundLabel[] {
  return zones.map((zone) => {
    const lons = zone.polygon.map(([lon]) => lon);
    const lats = zone.polygon.map(([, lat]) => lat);
    const width = Math.max(...lons) - Math.min(...lons);
    const middle = (Math.max(...lats) + Math.min(...lats)) / 2;
    const [lon, lat] = geoCentroid({ type: "MultiPoint", coordinates: zone.polygon.map(([x, y]) => [x, y]) });
    return { text: zone.name, style: "realm", at: [lon, lat], span: Math.min(30, Math.max(3, width * Math.cos((middle * Math.PI) / 180) * 0.62)) };
  });
}
