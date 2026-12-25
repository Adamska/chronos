import { type PerspectiveCamera, Vector3 } from "three";
import { curtain } from "@/scene/curtain";
import { eachOccupiedRect } from "@/scene/labelLayout";
import { easeToward } from "@/scene/temporal";

export interface GroundSheet {
  readonly count: number;
  readonly center: Float32Array;
  readonly shape: Float32Array;
  readonly style: Float32Array;
  readonly show: Float32Array;
  readonly rank: readonly number[];
  readonly wanted: Uint8Array;
  readonly side: -1 | 0 | 1;
  readonly changed: () => void;
}

const sheets = new Set<GroundSheet>();
const PROBES = 5;
const REFRESH = 6;
const CAPACITY = 900;
const STRETCH = 1.9;
const EDGE = 12;

const center = new Vector3();
const up = new Vector3();
const east = new Vector3();
const north = new Vector3();
const along = new Vector3();
const across = new Vector3();
const point = new Vector3();
const world = new Vector3(0, 1, 0);
const rects = new Float32Array(CAPACITY * 4);
const boxes = new Float32Array(PROBES * 4);
let used = 0;
let frame = 0;
let queue: { readonly sheet: GroundSheet; readonly index: number }[] = [];

export function registerSheet(sheet: GroundSheet): () => void {
  sheets.add(sheet);
  requeue();
  return () => {
    sheets.delete(sheet);
    requeue();
  };
}

function requeue(): void {
  queue = [...sheets].flatMap((sheet) => Array.from({ length: sheet.count }, (_, index) => ({ sheet, index })));
  queue.sort((a, b) => (b.sheet.rank[b.index] ?? 0) - (a.sheet.rank[a.index] ?? 0));
  frame = 0;
}

const smooth = (from: number, to: number, value: number): number => {
  const t = Math.min(1, Math.max(0, (value - from) / (to - from)));
  return t * t * (3 - 2 * t);
};

function occupy(left: number, top: number, right: number, bottom: number): void {
  if (used >= CAPACITY) return;
  rects.set([left, top, right, bottom], used * 4);
  used += 1;
}

function blocked(left: number, top: number, right: number, bottom: number): boolean {
  for (let slot = 0; slot < used * 4; slot += 4) {
    if (left < (rects[slot + 2] ?? 0) && right > (rects[slot] ?? 0) && top < (rects[slot + 3] ?? 0) && bottom > (rects[slot + 1] ?? 0)) return true;
  }
  return false;
}

function fits(sheet: GroundSheet, index: number, camera: PerspectiveCamera, width: number, height: number): boolean {
  center.fromArray(sheet.center, index * 3);
  const distance = camera.position.distanceTo(center);
  if (center.dot(camera.position) / camera.position.length() < 0.38) return false;
  const spanX = sheet.shape[index * 4] ?? 0;
  const spanY = sheet.shape[index * 4 + 1] ?? 0;
  const angle = sheet.shape[index * 4 + 2] ?? 0;
  const bend = sheet.shape[index * 4 + 3] ?? 0;
  const pixels = (spanY * (camera.projectionMatrix.elements[5] ?? 1) * 0.5 * height) / distance;
  const size = Math.min(sheet.style[index * 4 + 1] ?? 60, Math.max(sheet.style[index * 4] ?? 20, pixels));
  const factor = size / pixels;
  const known = sheet.wanted[index] === 1;
  const smallest = sheet.style[index * 4 + 3] ?? 0.42;
  if (factor > (known ? STRETCH * 1.12 : STRETCH) || factor < (known ? smallest * 0.9 : smallest)) return false;
  up.set(0, 1, 0).applyQuaternion(camera.quaternion);
  up.lerpVectors(world, up, smooth(0.86, 0.95, Math.abs(center.y))).normalize();
  east.crossVectors(up, center).normalize();
  north.crossVectors(center, east);
  along.copy(east).multiplyScalar(Math.cos(angle)).addScaledVector(north, Math.sin(angle));
  across.copy(north).multiplyScalar(Math.cos(angle)).addScaledVector(east, -Math.sin(angle));
  const reach = (spanX * factor * size) / Math.max(spanY * factor, 1e-6) / PROBES / 2;
  const slack = known ? -5 : 1;
  for (let probe = 0; probe < PROBES; probe += 1) {
    const x = ((probe + 0.5) / PROBES - 0.5) * spanX * factor;
    const y = bend * x * x;
    point.copy(center).multiplyScalar(Math.cos(x)).addScaledVector(along, Math.sin(x)).multiplyScalar(Math.cos(y)).addScaledVector(across, Math.sin(y)).project(camera);
    const sx = ((point.x + 1) / 2) * width;
    const sy = ((1 - point.y) / 2) * height;
    const halfX = reach + slack;
    const halfY = size * 0.32 + Math.abs(Math.sin(angle)) * reach * 0.6 + slack;
    if (sheet.side !== 0 && (sx - curtain.fraction * width) * sheet.side < halfX) return false;
    if (sx - halfX < EDGE || sx + halfX > width - EDGE || sy - halfY < EDGE || sy + halfY > height - EDGE) return false;
    if (blocked(sx - halfX, sy - halfY, sx + halfX, sy + halfY)) return false;
    boxes.set([sx - halfX, sy - halfY, sx + halfX, sy + halfY], probe * 4);
  }
  for (let probe = 0; probe < PROBES * 4; probe += 4) occupy(boxes[probe] ?? 0, boxes[probe + 1] ?? 0, boxes[probe + 2] ?? 0, boxes[probe + 3] ?? 0);
  return true;
}

export function placeGroundLabels(camera: PerspectiveCamera, width: number, height: number, delta: number): void {
  if (frame++ % REFRESH === 0) {
    used = 0;
    eachOccupiedRect(occupy);
    for (const { sheet, index } of queue) sheet.wanted[index] = fits(sheet, index, camera, width, height) ? 1 : 0;
  }
  sheets.forEach((sheet) => {
    let moved = false;
    for (let index = 0; index < sheet.count; index += 1) {
      const goal = sheet.wanted[index] ?? 0;
      const current = sheet.show[index] ?? 0;
      if (current === goal) continue;
      const next = easeToward(current, goal, delta, goal ? 3.5 : 7);
      sheet.show[index] = Math.abs(next - goal) < 0.01 ? goal : next;
      moved = true;
    }
    if (moved) sheet.changed();
  });
}
