"use client";

import { WikipediaFigure } from "@/components/dossier/WikipediaFigure";
import { PlateFigure } from "@/components/ui/PlateFigure";
import { plateOf } from "@/data/illustrations";
import { storyOf } from "@/data/story";
import { useLocale } from "@/i18n/I18nProvider";
import type { ChronicleCampaign, HistoricalEvent } from "@/types/chronicle";

export function EventFigure({ campaign, event }: { readonly campaign: ChronicleCampaign; readonly event: HistoricalEvent }) {
  const locale = useLocale();
  const step = storyOf(campaign).steps.find((candidate) => candidate.events[0] === event.id);
  const plate = step ? plateOf(campaign.id, step.id) : undefined;
  return plate ? <PlateFigure plate={plate} locale={locale} side="left" /> : <WikipediaFigure slug={event.wikipediaSlug} title={event.title} coordinates={event.coordinates} variant="hero" />;
}
