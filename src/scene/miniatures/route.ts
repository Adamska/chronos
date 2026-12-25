import { Vector3 } from "three";
import { MASK_HEIGHT, MASK_WIDTH } from "@/geo/landMask";
import { SurfaceCurve, vector3ToLonLat } from "@/geo/sphericalMath";
import type { LonLat } from "@/types/chronicle";

const SAMPLES = 161;
const SMOOTHING = 3;

export interface RouteTrack {
  readonly points: Float32Array;
  readonly water: Float32Array;
  readonly length: number;
}

export function isWater(mask: Uint8Array, [lon, lat]: LonLat): boolean {
  const column = Math.min(MASK_WIDTH - 1, Math.max(0, Math.floor(((lon + 180) / 360) * MASK_WIDTH)));
  const row = Math.min(MASK_HEIGHT - 1, Math.max(0, Math.floor(((90 - lat) / 180) * MASK_HEIGHT)));
  return (mask[row * MASK_WIDTH + column] ?? 0) < 128;
}

export function buildTrack(path: readonly LonLat[], mask: Uint8Array): RouteTrack {
  const curve = new SurfaceCurve(path);
  const points = new Float32Array(SAMPLES * 3);
  const raw = new Float32Array(SAMPLES);
  curve.getSpacedPoints(SAMPLES - 1).forEach((point, index) => {
    point.toArray(points, index * 3);
    raw[index] = isWater(mask, vector3ToLonLat(point)) ? 1 : 0;
  });
  const water = raw.map((_, index) => {
    let sum = 0;
    let count = 0;
    for (let other = Math.max(0, index - SMOOTHING); other <= Math.min(SAMPLES - 1, index + SMOOTHING); other += 1) {
      sum += raw[other] ?? 0;
      count += 1;
    }
    return sum / count > 0.5 ? 1 : 0;
  });
  return { points, water, length: curve.getLength() };
}

export function sampleTrack(track: RouteTrack, t: number, position: Vector3, tangent: Vector3): number {
  const at = Math.min(1, Math.max(0, t)) * (SAMPLES - 1);
  const low = Math.min(SAMPLES - 2, Math.floor(at));
  const blend = at - low;
  position.fromArray(track.points, low * 3);
  tangent.fromArray(track.points, (low + 1) * 3);
  const before = Math.max(0, low - 2) * 3;
  const after = Math.min(SAMPLES - 1, low + 3) * 3;
  position.lerp(tangent, blend).normalize();
  tangent.set((track.points[after] ?? 0) - (track.points[before] ?? 0), (track.points[after + 1] ?? 0) - (track.points[before + 1] ?? 0), (track.points[after + 2] ?? 0) - (track.points[before + 2] ?? 0)).normalize();
  return track.water[Math.round(at)] ?? 0;
}
