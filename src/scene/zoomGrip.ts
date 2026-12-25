import type { CameraControlsImpl } from "@react-three/drei";
import { type Camera, Raycaster, Sphere, Vector2, Vector3 } from "three";
import { GLOBE_RADIUS } from "@/geo/sphericalMath";

const HOLD_SECONDS = 1.3;
const GAIN = 0.7;
const DAMPING = 0.03;
const TOP_SPEED = 2.4;
const SETTLED = 1e-5;

const globe = new Sphere(new Vector3(), GLOBE_RADIUS);
const ray = new Raycaster();
const pointer = new Vector2();
const held = new Vector3();
const under = new Vector3();
const gap = new Vector3();
const yaw = new Vector3();
const pitch = new Vector3();
const pole = new Vector3(0, 1, 0);
let remaining = 0;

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
  camera.updateMatrixWorld();
  if (!surfaceUnder(camera, under)) return;
  gap.subVectors(held, under);
  if (gap.length() < SETTLED) return;
  yaw.crossVectors(pole, under);
  pitch.setFromMatrixColumn(camera.matrixWorld, 0).cross(under);
  const yawPower = yaw.lengthSq() + DAMPING;
  const pitchPower = pitch.lengthSq() + DAMPING;
  const shared = yaw.dot(pitch);
  const scale = yawPower * pitchPower - shared * shared;
  const turn = (yaw.dot(gap) * pitchPower - pitch.dot(gap) * shared) / scale;
  const climb = (pitch.dot(gap) * yawPower - yaw.dot(gap) * shared) / scale;
  const slow = Math.min(GAIN, (TOP_SPEED * Math.min(delta, 0.05)) / Math.hypot(turn, climb));
  void rig.rotate(turn * slow, climb * slow, false);
}
