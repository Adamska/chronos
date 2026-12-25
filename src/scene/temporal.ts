import type { GeoArc, LayerKind } from "@/types/chronicle";

export const ARC_KIND_COLORS: Record<GeoArc["kind"], string> = {
  trade: "#8a5a1c",
  migration: "#4a3524",
  military: "#8a2a1c",
  knowledge: "#2f5b52",
  communication: "#33475e",
  exploration: "#d9c9a0",
};

export const LAYER_COLORS: Record<LayerKind, string> = {
  borders: "#7a5a26",
  trade: "#2f5558",
  conflict: "#7c2a1e",
  science: "#3f3a5c",
};

export const onDark = (color: string): string => `color-mix(in oklab, ${color} 48%, #f3dfb4)`;

export function easeToward(current: number, target: number, delta: number, rate = 5): number {
  return current + (target - current) * (1 - Math.exp(-delta * rate));
}
