"use client";

import { formatKm, routeLegs } from "@/components/dossier/geoInsights";
import { comparable } from "@/data/scaleReferences";
import { SIGNATURE_SHOTS } from "@/data/signatureShots";
import { useLocale, useT } from "@/i18n/I18nProvider";
import type { ChronicleCampaign, LonLat } from "@/types/chronicle";

const lengthOf = (path: readonly LonLat[]): number => routeLegs(path).reduce((sum, leg) => sum + leg, 0);

export function useScale(km: number): string | null {
  const t = useT();
  const match = comparable(km, useLocale());
  return match ? t(match.times === 1 ? "scale.once" : "scale.times", { name: match.name, count: match.times }) : null;
}

export function JourneyScale({ campaign, stepId }: { readonly campaign: ChronicleCampaign; readonly stepId: string }) {
  const shot = SIGNATURE_SHOTS[stepId];
  const km = shot?.path ? lengthOf(shot.path) : (shot?.arcs ?? []).reduce((sum, id) => sum + lengthOf(campaign.arcs.find((arc) => arc.id === id)?.path ?? []), 0);
  const scale = useScale(km);
  if (!shot || !scale) return null;
  return (
    <p className="border-l-2 border-ochre/50 pl-3.5 text-[14.5px] leading-snug text-ink-muted">
      <span className="tabular-nums text-ink">{formatKm(Math.round(km / 50) * 50)}</span> · {scale}
    </p>
  );
}
