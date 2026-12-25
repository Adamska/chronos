import { geoDistance, geoInterpolate } from "d3-geo";
import { CatmullRomCurve3, Curve, Vector3 } from "three";
import type { LonLat } from "@/types/chronicle";

export const GLOBE_RADIUS = 1;
export const DEG2RAD = Math.PI / 180;
export const RAD2DEG = 180 / Math.PI;

const scratchA = new Vector3();
const scratchB = new Vector3();
const scratchAxis = new Vector3();

export function lonLatToVector3(
  lon: number,
  lat: number,
  radius: number = GLOBE_RADIUS,
  target: Vector3 = new Vector3(),
): Vector3 {
  const phi = lat * DEG2RAD;
  const lambda = lon * DEG2RAD;
  const cosPhi = Math.cos(phi);
  return target.set(
    radius * cosPhi * Math.sin(lambda),
    radius * Math.sin(phi),
    radius * cosPhi * Math.cos(lambda),
  );
}

export function vector3ToLonLat(point: Vector3): LonLat {
  const radius = point.length() || 1;
  const lat = Math.asin(Math.min(1, Math.max(-1, point.y / radius))) * RAD2DEG;
  const lon = Math.atan2(point.x, point.z) * RAD2DEG;
  return [lon, lat];
}

export function angularDistance(from: LonLat, to: LonLat): number {
  return geoDistance([from[0], from[1]], [to[0], to[1]]);
}

export function slerpUnit(from: Vector3, to: Vector3, t: number, target: Vector3): Vector3 {
  const a = scratchA.copy(from).normalize();
  const b = scratchB.copy(to).normalize();
  const dot = Math.min(1, Math.max(-1, a.dot(b)));
  const omega = Math.acos(dot);

  if (omega < 1e-6) {
    return target.copy(a).lerp(b, t).normalize();
  }

  if (Math.PI - omega < 1e-4) {
    scratchAxis.set(0, 1, 0);
    if (Math.abs(a.dot(scratchAxis)) > 0.95) scratchAxis.set(1, 0, 0);
    const orthogonal = scratchAxis.cross(a).normalize();
    const angle = Math.PI * t;
    return target.copy(a).multiplyScalar(Math.cos(angle)).addScaledVector(orthogonal, Math.sin(angle));
  }

  const sinOmega = Math.sin(omega);
  const wa = Math.sin((1 - t) * omega) / sinOmega;
  const wb = Math.sin(t * omega) / sinOmega;
  return target.copy(a).multiplyScalar(wa).addScaledVector(b, wb);
}

const HOP_DEGREES = 12;

export class SurfaceCurve extends Curve<Vector3> {
  private readonly spline: CatmullRomCurve3;
  private readonly radius: number;

  constructor(path: readonly LonLat[], radius: number = GLOBE_RADIUS) {
    super();
    const stops = path.filter((point, index) => index === 0 || angularDistance(point, path[index - 1] ?? point) > 1e-4);
    const dense = stops.flatMap((stop, index) => {
      const next = stops[index + 1];
      return next ? sampleGreatCircle(stop, next, Math.max(1, Math.round((angularDistance(stop, next) * RAD2DEG) / HOP_DEGREES))).slice(0, -1) : [stop];
    });
    this.spline = new CatmullRomCurve3(dense.map(([lon, lat]) => lonLatToVector3(lon, lat)), false, "centripetal");
    this.radius = radius;
  }

  override getPoint(t: number, target: Vector3 = new Vector3()): Vector3 {
    return this.spline.getPoint(t, target).setLength(this.radius);
  }
}

export function sampleGreatCircle(from: LonLat, to: LonLat, segments: number): LonLat[] {
  const interpolate = geoInterpolate([from[0], from[1]], [to[0], to[1]]);
  const samples: LonLat[] = [];
  for (let i = 0; i <= segments; i += 1) {
    const [lon, lat] = interpolate(i / segments);
    samples.push([lon, lat]);
  }
  return samples;
}

export function surfaceNormalAt(lon: number, lat: number, target: Vector3 = new Vector3()): Vector3 {
  return lonLatToVector3(lon, lat, 1, target);
}

export function cameraPositionFor(
  target: LonLat,
  altitude: number,
  tiltDegrees: number,
  out: Vector3 = new Vector3(),
): Vector3 {
  const normal = surfaceNormalAt(target[0], target[1], scratchA);
  const north = scratchB.set(0, 1, 0).addScaledVector(normal, -normal.y);
  if (north.lengthSq() < 1e-6) north.set(0, 0, -1);
  north.normalize();
  const tilt = tiltDegrees * DEG2RAD;
  return out
    .copy(normal)
    .multiplyScalar(GLOBE_RADIUS + altitude * Math.cos(tilt))
    .addScaledVector(north, -altitude * Math.sin(tilt));
}

