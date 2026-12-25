import sharp from "sharp";
import type { Shape } from "./polities.mjs";

export interface Frame {
  readonly west: number;
  readonly south: number;
  readonly width: number;
  readonly height: number;
  readonly columns: number;
  readonly rows: number;
}

export function fill(shape: Shape, frame: Frame, target: Uint8Array, value: number): void {
  const { west, south, width, height, columns, rows } = frame;
  for (const polygon of shape) {
    let low = 90;
    let high = -90;
    for (const [, lat] of polygon[0] ?? []) {
      low = Math.min(low, lat!);
      high = Math.max(high, lat!);
    }
    const first = Math.max(0, Math.floor(((low - south) / height) * rows));
    const last = Math.min(rows - 1, Math.ceil(((high - south) / height) * rows));
    for (let row = first; row <= last; row += 1) {
      const lat = south + ((row + 0.5) / rows) * height;
      const crossings: number[] = [];
      for (const ring of polygon) {
        for (let i = 0, j = ring.length - 1; i < ring.length; j = i, i += 1) {
          const [ax, ay] = ring[i] as [number, number];
          const [bx, by] = ring[j] as [number, number];
          if (ay > lat !== by > lat) crossings.push(((bx - ax) * (lat - ay)) / (by - ay) + ax);
        }
      }
      crossings.sort((a, b) => a - b);
      for (const turn of [-360, 0, 360]) {
        for (let k = 0; k + 1 < crossings.length; k += 2) {
          const start = Math.max(0, Math.ceil(((crossings[k]! + turn - west) / width) * columns - 0.5));
          const end = Math.min(columns, ((crossings[k + 1]! + turn - west) / width) * columns - 0.5);
          for (let column = start; column < end; column += 1) target[row * columns + column] = value;
        }
      }
    }
  }
}

export interface LandGrid {
  readonly width: number;
  readonly height: number;
  readonly data: Uint8Array;
}

export async function loadLand(): Promise<LandGrid> {
  const { data, info } = await sharp("public/textures/earth-fields.webp", { limitInputPixels: false }).extractChannel(0).raw().toBuffer({ resolveWithObject: true });
  return { width: info.width, height: info.height, data: new Uint8Array(data) };
}

export function landMask(land: LandGrid, frame: Frame): Uint8Array {
  const mask = new Uint8Array(frame.columns * frame.rows);
  for (let row = 0; row < frame.rows; row += 1) {
    const lat = frame.south + ((row + 0.5) / frame.rows) * frame.height;
    const y = Math.min(land.height - 1, Math.max(0, Math.floor(((90 - lat) / 180) * land.height)));
    for (let column = 0; column < frame.columns; column += 1) {
      const lon = frame.west + ((column + 0.5) / frame.columns) * frame.width;
      const x = Math.floor(((((lon + 180) % 360) + 360) % 360) / 360 * land.width) % land.width;
      mask[row * frame.columns + column] = land.data[y * land.width + x]! >= 128 ? 1 : 0;
    }
  }
  return mask;
}

export function spread(labels: Uint8Array, frame: Frame, reach: number): void {
  const { columns, rows } = frame;
  let front: number[] = [];
  for (let i = 0; i < labels.length; i += 1) if (labels[i] !== 0) front.push(i);
  for (let step = 0; step < reach && front.length > 0; step += 1) {
    const next: number[] = [];
    for (const i of front) {
      const x = i % columns;
      const y = Math.floor(i / columns);
      for (const [nx, ny] of [[x - 1, y], [x + 1, y], [x, y - 1], [x, y + 1]] as const) {
        if (nx < 0 || ny < 0 || nx >= columns || ny >= rows) continue;
        const n = ny * columns + nx;
        if (labels[n] !== 0) continue;
        labels[n] = labels[i]!;
        next.push(n);
      }
    }
    front = next;
  }
}
