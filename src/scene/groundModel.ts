import { PLACE_NAMES } from "@/data/placeNames";
import type { PolityLabel } from "@/geo/borderRaster";
import { labelShape } from "@/geo/labelShape";
import { getActiveLocale } from "@/i18n/config";
import type { GroundStyle } from "@/scene/labelAtlas";
import type { LonLat, TerritoryZone } from "@/types/chronicle";

export interface GroundLabel {
  readonly text: string;
  readonly style: GroundStyle;
  readonly at: LonLat;
  readonly span: number;
  readonly angle: number;
  readonly bend: number;
  readonly rank: number;
}

const BASE_RANK = { sea: 20, land: 26, river: 12 } as const;

export const placeLabels = (): GroundLabel[] => {
  const locale = getActiveLocale();
  return PLACE_NAMES.map((place) => ({ text: locale === "fr" ? place.fr : place.en, style: place.kind, at: place.at, span: place.span, angle: place.angle ?? 0, bend: place.bend ?? 0, rank: BASE_RANK[place.kind] + place.span / 4 }));
};

export function realmLabels(polities: readonly PolityLabel[]): GroundLabel[] {
  return polities.map((polity, index) => ({
    text: polity.name,
    style: "realm",
    at: [polity.lon, polity.lat],
    span: Math.min(44, Math.max(1.4, polity.span)),
    angle: polity.angle,
    bend: polity.bend,
    rank: 60 - index * 0.3,
  }));
}

export function zoneLabels(zones: readonly TerritoryZone[]): GroundLabel[] {
  return zones.map((zone) => {
    const { lon, lat, span, angle, bend } = labelShape(zone.polygon);
    return { text: zone.name, style: "realm", at: [lon, lat], span: Math.min(46, Math.max(4, span)), angle, bend, rank: 90 + Math.min(8, span / 6) };
  });
}
