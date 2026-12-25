import { Matrix4, type PerspectiveCamera, Vector3 } from "three";
import type { Actor } from "@/scene/miniatures/actor";
import { sampleTrack } from "@/scene/miniatures/route";

const HALF_FOV_TAN = Math.tan((17 * Math.PI) / 180);
const VIEW_COSINE = 0.64;
const FADE = 0.07;
const LAP_SECONDS = 30;

export const SETTLED_AGE = 900;

const view = new Vector3();
const screenUp = new Vector3();
const lean = new Vector3();
const up = new Vector3();
const forward = new Vector3();
const side = new Vector3();
const tangent = new Vector3();
const north = new Vector3();
const pole = new Vector3(0, 1, 0);
const projected = new Vector3();

export interface Pose {
  readonly position: Vector3;
  x: number;
  y: number;
  facing: number;
  water: number;
  life: number;
}

export const createPose = (): Pose => ({ position: new Vector3(), x: 0, y: 0, facing: 0, water: 0, life: 1 });

export function locate(actor: Actor, camera: PerspectiveCamera, time: number, width: number, height: number, pose: Pose): void {
  if (actor.track) {
    const seconds = Math.min(64, Math.max(15, LAP_SECONDS * Math.sqrt(actor.track.length) * 1.7)) / (actor.pace ?? 1);
    const t = (time / seconds + (actor.offset ?? 0)) % 1;
    pose.water = sampleTrack(actor.track, t, pose.position, tangent);
    pose.life = Math.min(1, t / FADE, (1 - t) / FADE);
  } else {
    pose.position.copy(actor.anchor);
    pose.life = 1;
  }
  const distance = camera.position.length();
  pose.facing = Math.min(1, Math.max(0, (pose.position.dot(camera.position) / distance - 1 / distance) / 0.12));
  projected.copy(pose.position).project(camera);
  pose.x = ((projected.x + 1) / 2) * width;
  pose.y = ((1 - projected.y) / 2) * height;
}


export function compose(actor: Actor, pose: Pose, camera: PerspectiveCamera, pixels: number, height: number, time: number, age: number, etched: number, target: Matrix4): void {
  const { position } = pose;
  view.subVectors(camera.position, position);
  const distance = view.length();
  view.divideScalar(distance);
  screenUp.set(0, 1, 0).applyQuaternion(camera.quaternion);
  screenUp.addScaledVector(view, -screenUp.dot(view)).normalize();
  const steep = position.dot(view);
  lean.copy(position).addScaledVector(view, -steep).multiplyScalar(1.4).addScaledVector(screenUp, 0.8).normalize();
  const cosine = Math.min(steep, VIEW_COSINE);
  up.copy(view).multiplyScalar(cosine).addScaledVector(lean, Math.sqrt(1 - cosine * cosine));
  if (actor.track) forward.copy(tangent);
  else {
    north.copy(pole).addScaledVector(position, -position.y).normalize();
    side.crossVectors(pole, position).normalize();
    forward.copy(north).multiplyScalar(-0.8).addScaledVector(side, 0.6);
  }
  forward.addScaledVector(up, -forward.dot(up)).normalize();
  side.crossVectors(up, forward).normalize();
  if (pose.water > 0.5) {
    const roll = Math.sin(time * 1.3 + position.x * 40) * 0.055;
    up.addScaledVector(side, roll).normalize();
    side.crossVectors(up, forward).normalize();
    forward.addScaledVector(up, Math.sin(time * 0.9 + position.z * 40) * 0.04).normalize();
    up.crossVectors(forward, side).normalize();
  }
  const scale = (pixels * distance * 2 * HALF_FOV_TAN) / height;
  target.makeBasis(side.multiplyScalar(scale), up.multiplyScalar(scale), forward.multiplyScalar(scale)).setPosition(position);
  target.elements[3] = age;
  target.elements[11] = etched;
  target.elements[7] = age < SETTLED_AGE ? (actor.rise ?? 0) : 0;
}
