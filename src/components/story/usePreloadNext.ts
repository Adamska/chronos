"use client";

import { useEffect } from "react";
import { preloadSummary } from "@/components/dossier/useWikipediaSummary";
import { plateOf, plateUrl } from "@/data/illustrations";
import { storyOf } from "@/data/story";
import { useAtlasStore } from "@/store/useAtlasStore";
import { useChronosStore } from "@/store/useChronosStore";

const SETTLE_MS = 2500;

export function usePreloadNext(): void {
  const campaign = useChronosStore((state) => state.campaign);
  const stepIndex = useChronosStore((state) => state.stepIndex);
  const story = useChronosStore((state) => state.mode === "story");
  const staged = useAtlasStore((state) => state.landingOpen);

  useEffect(() => {
    const next = campaign && story && !staged ? storyOf(campaign).steps[stepIndex + 1] : undefined;
    if (!campaign || !next) return;
    const controller = new AbortController();
    const timer = window.setTimeout(() => {
      const plate = plateOf(campaign.id, next.id);
      if (plate) {
        new Image().src = plateUrl(plate);
        return;
      }
      const slug = campaign.events.find((event) => event.id === next.events[0])?.wikipediaSlug;
      if (slug) preloadSummary(slug, controller.signal).catch(() => undefined);
    }, SETTLE_MS);
    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [campaign, story, staged, stepIndex]);
}
