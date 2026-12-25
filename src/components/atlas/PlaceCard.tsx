"use client";

import { useEffect, useRef, useState } from "react";
import { FollowButton } from "@/components/atlas/FollowState";
import { Fact } from "@/components/atlas/Fact";
import { PlaceExtras } from "@/components/atlas/PlaceExtras";
import { WorldEventCard } from "@/components/atlas/WorldEventCard";
import { useOutsideClick } from "@/components/atlas/useOutsideClick";
import { Icon } from "@/components/ui/Icon";
import { Sheet } from "@/components/ui/Sheet";
import { formatKm } from "@/components/dossier/geoInsights";
import { formatYear } from "@/data/campaigns/registry";
import type { PolityProperties } from "@/geo/borderRaster";
import { nearestCity, polityAt } from "@/geo/placeLookup";
import { localCityName } from "@/i18n/reference";
import { useT } from "@/i18n/I18nProvider";
import { formatCoordinates } from "@/scene/globeInteraction";
import { formatPopulation } from "@/scene/cityMetrics";
import { usePolityNames } from "@/i18n/polityNames";
import { useAtlasStore } from "@/store/useAtlasStore";
import { useChronosStore } from "@/store/useChronosStore";
import type { LonLat } from "@/types/chronicle";

function usePolity(point: LonLat, year: number): { readonly key: string; readonly polity: PolityProperties | null } | null {
  const [result, setResult] = useState<{ readonly key: string; readonly polity: PolityProperties | null } | null>(null);
  const key = `${point[0]},${point[1]}:${year}`;
  useEffect(() => {
    let live = true;
    void polityAt(year, point).then((polity) => {
      if (live) setResult({ key, polity });
    });
    return () => {
      live = false;
    };
  }, [key, point, year]);
  return result?.key === key ? result : null;
}

function PlaceFacts({ point }: { readonly point: LonLat }) {
  const t = useT();
  const year = useChronosStore((state) => Math.round(state.year / 5) * 5);
  const polity = usePolity(point, year);
  const city = nearestCity(year, point);
  const nameOf = usePolityNames();
  return (
    <>
      <Fact label={t("place.state")}>
        {polity === null ? (
          <span className="text-ink-muted">…</span>
        ) : polity.polity ? (
          <>
            {nameOf(polity.polity.name)}
            <span className="ml-1.5 tabular-nums text-[12.5px] text-ink-muted">
              {formatYear(polity.polity.from)} – {formatYear(polity.polity.to)}
            </span>
            <FollowButton name={polity.polity.name} />
          </>
        ) : (
          <span className="text-ink-muted">{t("place.noState")}</span>
        )}
      </Fact>
      <PlaceExtras point={point} year={year} />
      {city ? (
        <Fact label={t("place.city")}>
          {localCityName(city.city.id, city.city.name)}
          <span className="ml-1.5 tabular-nums text-[12.5px] text-ink-muted">
            ~{formatPopulation(city.population)} · {formatKm(city.distanceKm)}
          </span>
        </Fact>
      ) : null}
    </>
  );
}

export function PlaceCard() {
  const t = useT();
  const place = useAtlasStore((state) => state.place);
  const worldEventId = useAtlasStore((state) => state.worldEventId);
  const queryPlace = useAtlasStore((state) => state.queryPlace);
  const year = useChronosStore((state) => Math.round(state.year));
  const root = useRef<HTMLDivElement>(null);
  const open = Boolean(place || worldEventId);
  useOutsideClick(root, () => queryPlace(null), open);
  if (!open) return null;

  const close = () => queryPlace(null);
  return (
    <div ref={root} className="fade-rise flex min-h-0 max-h-full flex-col">
      <Sheet
        label={worldEventId ? t("place.event") : t("place.title")}
        live
        peek={170}
        onDismiss={close}
        header={
          <header className="flex items-start justify-between gap-3 px-5 pb-2 pt-1 md:pt-4">
            <div>
              <h2 className="font-display text-[19px] font-medium text-ink">{worldEventId ? t("place.event") : t("place.title")}</h2>
              {place ? (
                <p className="mt-0.5 text-[13px] tabular-nums text-ink-muted">
                  {formatYear(year)} · {formatCoordinates(place.coordinates)}
                </p>
              ) : null}
            </div>
            <button type="button" onClick={close} aria-label={t("dossier.close")} className="icon-button -mr-3 -mt-1.5">
              <Icon name="close" />
            </button>
          </header>
        }
      >
        <div className="px-5 pb-5">{worldEventId ? <WorldEventCard id={worldEventId} /> : place ? <PlaceFacts key={place.nonce} point={place.coordinates} /> : null}</div>
      </Sheet>
    </div>
  );
}
