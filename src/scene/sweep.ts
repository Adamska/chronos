import { Vector3 } from "three";
import { SIGNATURE_SHOTS } from "@/data/signatureShots";
import { SurfaceCurve, cameraPositionFor, vector3ToLonLat } from "@/geo/sphericalMath";
import { type Flight, planFlight } from "@/scene/flight";
import type { ChronicleCampaign } from "@/types/chronicle";

const NARROW_LIFT = 1.25;
const ground = new Vector3();

export interface Sweep {
  readonly curve: SurfaceCurve;
  readonly altitude: number;
  readonly tilt: number;
  readonly seconds: number;
  readonly landing: Vector3;
  readonly landingFocus: Vector3;
  elapsed: number;
}

const glide = (t: number): number => t * t * t * (t * (t * 6 - 15) + 10);

export function planSweep(stepId: string, campaign: ChronicleCampaign, narrow: boolean, landing: Vector3, landingFocus: Vector3): Sweep | null {
  const shot = SIGNATURE_SHOTS[stepId];
  if (!shot) return null;
  const path = shot.path ?? (shot.arcs ?? []).flatMap((id) => campaign.arcs.find((arc) => arc.id === id)?.path ?? []);
  if (path.length < 2) return null;
  return { curve: new SurfaceCurve(path), altitude: shot.altitude * (narrow ? NARROW_LIFT : 1), tilt: shot.tilt, seconds: shot.seconds, landing: landing.clone(), landingFocus: landingFocus.clone(), elapsed: 0 };
}

export function footOf(position: Vector3, target: Vector3, focus: Vector3): void {
  focus.subVectors(target, position).normalize();
  const reach = -position.dot(focus);
  focus.multiplyScalar(reach).add(position);
}

export function poseSweep(sweep: Sweep, position: Vector3, focus: Vector3): void {
  sweep.curve.getPointAt(glide(sweep.elapsed / sweep.seconds), focus);
  cameraPositionFor(vector3ToLonLat(focus), sweep.altitude, sweep.tilt, position);
  footOf(position, ground.copy(focus), focus);
}

export function advanceSweep(sweep: Sweep, delta: number, position: Vector3, focus: Vector3): Flight | null {
  sweep.elapsed = Math.min(sweep.seconds, sweep.elapsed + delta);
  poseSweep(sweep, position, focus);
  return sweep.elapsed >= sweep.seconds ? planFlight(position, sweep.landing, focus, sweep.landingFocus) : null;
}
