import type { CameraControlsImpl } from "@react-three/drei";
import { type Camera, Raycaster, Sphere, Vector2, Vector3 } from "three";
import { GLOBE_RADIUS } from "@/geo/sphericalMath";

const HOLD_SECONDS = 1.3;
const GAIN = 0.85;
const LARGEST_TURN = 0.2;

const globe = new Sphere(new Vector3(), GLOBE_RADIUS);
const ray = new Raycaster();
const pointer = new Vector2();
const held = new Vector3();
const under = new Vector3();
let remaining = 0;

const wrap = (angle: number): number => Math.atan2(Math.sin(angle), Math.cos(angle));
const limit = (angle: number): number => Math.min(LARGEST_TURN, Math.max(-LARGEST_TURN, angle));

function surfaceUnder(camera: Camera, out: Vector3): boolean {
  ray.setFromCamera(pointer, camera);
  return ray.ray.intersectSphere(globe, out) !== null;
}

export function gripSurface(event: WheelEvent, element: HTMLElement, camera: Camera): void {
  if (event.deltaY >= 0) {
    remaining = 0;
    return;
  }
  const { left, top, width, height } = element.getBoundingClientRect();
  const x = ((event.clientX - left) / width) * 2 - 1;
  const y = 1 - ((event.clientY - top) / height) * 2;
  if (remaining <= 0 || Math.hypot(x - pointer.x, y - pointer.y) > 0.01) {
    pointer.set(x, y);
    if (!surfaceUnder(camera, held)) return;
  }
  remaining = HOLD_SECONDS;
}

export function releaseSurface(): void {
  remaining = 0;
}

export function holdSurface(rig: CameraControlsImpl, camera: Camera, delta: number): void {
  if (remaining <= 0) return;
  remaining -= Math.min(delta, 0.05);
  if (!surfaceUnder(camera, under)) return;
  const turn = wrap(Math.atan2(held.x, held.z) - Math.atan2(under.x, under.z));
  const climb = Math.asin(Math.min(1, Math.max(-1, under.y))) - Math.asin(Math.min(1, Math.max(-1, held.y)));
  if (Math.abs(turn) + Math.abs(climb) < 1e-5) return;
  void rig.rotate(limit(turn * GAIN), limit(climb * GAIN), false);
}
