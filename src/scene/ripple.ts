import { Vector3, Vector4 } from "three";
import { lonLatToVector3 } from "@/geo/sphericalMath";
import { storyFocus } from "@/scene/storyFocus";
import { useAtlasStore } from "@/store/useAtlasStore";
import { useChronosStore } from "@/store/useChronosStore";

const LENGTH = 2.4;

export const rippleUniform = { value: new Vector4(0, 1, 0, 1) };

const spot = new Vector3();

export function markArrival(fallback: Vector3): void {
  const { reducedMotion, landingOpen } = useAtlasStore.getState();
  if (reducedMotion || landingOpen) return;
  const { mode, campaign } = useChronosStore.getState();
  const lead = mode === "story" ? campaign?.events.find((event) => event.id === storyFocus().lead) : undefined;
  if (lead) lonLatToVector3(lead.coordinates[0], lead.coordinates[1], 1, spot);
  else spot.copy(fallback).normalize();
  rippleUniform.value.set(spot.x, spot.y, spot.z, 0);
}

export function advanceRipple(delta: number): void {
  if (rippleUniform.value.w < 1) rippleUniform.value.w = Math.min(1, rippleUniform.value.w + Math.min(delta, 0.05) / LENGTH);
}
