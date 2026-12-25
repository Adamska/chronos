import type { Vector3 } from "three";
import type { ModelId } from "@/scene/miniatures/models";
import type { RouteTrack } from "@/scene/miniatures/route";

export interface Puppet {
  readonly model: ModelId;
  readonly medium: "land" | "water" | "any";
}

export interface Actor {
  readonly id: string;
  readonly puppets: readonly Puppet[];
  readonly reach: number;
  readonly priority: number;
  readonly anchor: Vector3;
  readonly track?: RouteTrack;
  readonly offset?: number;
  readonly pace?: number;
  readonly ambient?: boolean;
  readonly rise?: number;
  readonly presence: () => number;
}

interface Box {
  readonly left: number;
  readonly top: number;
  readonly right: number;
  readonly bottom: number;
}

const boxes: Box[] = [];
const reaches = new Map<string, number>();

export function resetStaging(): void {
  boxes.length = 0;
  reaches.clear();
}

export function stage(id: string, x: number, y: number, reach: number): void {
  boxes.push({ left: x - reach * 0.8, top: y - reach * 1.15, right: x + reach * 0.8, bottom: y + reach * 0.45 });
  reaches.set(id, reach);
}

export function conceal(id: string): void {
  reaches.set(id, 0.01);
}

export function eachStagedBox(visit: (left: number, top: number, right: number, bottom: number) => void): void {
  for (const box of boxes) visit(box.left, box.top, box.right, box.bottom);
}

export const stagedReach = (id: string): number => reaches.get(id) ?? 0;
