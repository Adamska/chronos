import { isSolemn } from "@/data/solemn";
import { storyOf } from "@/data/story";
import { useChronosStore } from "@/store/useChronosStore";

export function solemnStep(): boolean {
  const { mode, campaign, stepIndex } = useChronosStore.getState();
  return mode === "story" && campaign !== null && (storyOf(campaign).steps[stepIndex]?.events.some(isSolemn) ?? false);
}
