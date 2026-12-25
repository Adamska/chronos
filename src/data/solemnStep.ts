import { isSolemn } from "@/data/solemn";
import { storyOf } from "@/data/story";
import { useChronosStore } from "@/store/useChronosStore";
import type { StoryStep } from "@/types/story";

export const isSolemnStep = (step: StoryStep): boolean => step.events.some(isSolemn);

export function solemnStep(): boolean {
  const { mode, campaign, stepIndex } = useChronosStore.getState();
  const step = mode === "story" && campaign !== null ? storyOf(campaign).steps[stepIndex] : undefined;
  return step !== undefined && isSolemnStep(step);
}
