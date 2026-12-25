import type { Vector3 } from "three";

export interface MarkerSource {
  readonly ids: readonly string[];
  readonly screen: Float32Array;
  readonly onSelect: (id: string) => void;
}

const HIT_RADIUS = 22;
const sources = new Set<MarkerSource>();
let hovered: string | null = null;

export function registerMarkers(source: MarkerSource): () => void {
  sources.add(source);
  return () => {
    sources.delete(source);
    hovered = null;
  };
}

export function markerAt(x: number, y: number): { readonly id: string; readonly select: () => void } | null {
  let best = HIT_RADIUS * HIT_RADIUS;
  let found: { id: string; select: () => void } | null = null;
  sources.forEach((source) => {
    source.ids.forEach((id, index) => {
      if ((source.screen[index * 3 + 2] ?? 0) < 0.3) return;
      const dx = (source.screen[index * 3] ?? 0) - x;
      const dy = (source.screen[index * 3 + 1] ?? 0) - y;
      const distance = dx * dx + dy * dy;
      if (distance >= best) return;
      best = distance;
      found = { id, select: () => source.onSelect(id) };
    });
  });
  return found;
}

export function setHoveredMarker(id: string | null): void {
  hovered = id;
}

export const hoveredMarker = (): string | null => hovered;

export function facingAmount(anchor: Vector3, camera: Vector3): number {
  const distance = camera.length() || 1;
  return (anchor.dot(camera) / (anchor.length() * distance) - 1 / distance) / 0.06;
}
