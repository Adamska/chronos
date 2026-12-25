import { storyOf } from "@/data/story";
import { type Region, regionOf } from "@/scene/miniatures/regions";
import { useAtlasStore } from "@/store/useAtlasStore";
import { useChronosStore } from "@/store/useChronosStore";
import type { LonLat } from "@/types/chronicle";

export interface Listening {
  readonly at: LonLat;
  readonly region: Region;
  readonly year: number;
}

const FALLBACK: LonLat = [15, 42];

export function listeningPoint(): Listening {
  const { campaign, mode, stepIndex, year } = useChronosStore.getState();
  const { place } = useAtlasStore.getState();
  const step = campaign && mode === "story" ? storyOf(campaign).steps[stepIndex] : undefined;
  const event = step ? campaign?.events.find((entry) => entry.id === step.events[0]) : undefined;
  const at = event?.coordinates ?? step?.target ?? place?.coordinates ?? FALLBACK;
  return { at, region: regionOf(at), year: step?.year ?? year };
}
