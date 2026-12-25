import type { GeoArc, LayerKind } from "@/types/chronicle";

export const ARC_KIND_COLORS: Record<GeoArc["kind"], string> = {
  trade: "#c9851f",
  migration: "#a8552a",
  military: "#c23a29",
  knowledge: "#2a8c82",
  communication: "#3f6fc0",
  exploration: "#e8eef2",
};

export const LAYER_COLORS: Record<LayerKind, string> = {
  borders: "#b7791f",
  trade: "#2f7f8f",
  conflict: "#b8382b",
  science: "#5b4fa0",
};

export function easeToward(current: number, target: number, delta: number, rate = 5): number {
  return current + (target - current) * (1 - Math.exp(-delta * rate));
}
