import { Vector3 } from "three";
import { lonLatToVector3, vector3ToLonLat } from "@/geo/sphericalMath";

export interface SharedUniform<T> {
  value: T;
}

export const sunDirectionUniform: SharedUniform<Vector3> = { value: new Vector3(0.6, 0.35, 0.72).normalize() };

const AXIAL_TILT = 23.44;
const LEADING_OFFSET = -24;
const FOLLOW_RATE = 2.4;
const CLOSEST_LAG = 0.8;
const target = new Vector3();

export function solarDeclination(year: number): number {
  const season = year - Math.floor(year);
  return AXIAL_TILT * Math.sin(2 * Math.PI * (season - 0.22));
}

export function eraDrift(year: number): number {
  return Math.sin(year * 0.0041) * 6;
}

export function advanceSun(cameraPosition: Vector3, year: number, delta: number): Vector3 {
  const [cameraLon, cameraLat] = vector3ToLonLat(cameraPosition);
  const subsolarLon = cameraLon + LEADING_OFFSET + eraDrift(year);
  const subsolarLat = solarDeclination(year) * 0.2 + cameraLat * 0.6 + 14;
  lonLatToVector3(subsolarLon, subsolarLat, 1, target);
  const sun = sunDirectionUniform.value;
  sun.lerp(target, 1 - Math.exp(-delta * FOLLOW_RATE)).normalize();
  const lag = sun.dot(target);
  if (lag < CLOSEST_LAG) sun.lerp(target, (CLOSEST_LAG - lag) / (1 - lag)).normalize();
  return sun;
}

