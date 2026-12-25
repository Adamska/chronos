import type { LonLat } from "../../src/types/chronicle";
import { loadLand } from "../territories/raster.mjs";

export type Medium = "sea" | "land";

const land = await loadLand();
const TEXEL_RANGE = 80 * 0.04395;
const LONG_SIDE = 420;
const WRONG = 9;
const HUG = 1.7;

export function coastDistance(lon: number, lat: number): number {
  const x = Math.floor((((((lon + 180) % 360) + 360) % 360) / 360) * land.width) % land.width;
  const y = Math.min(land.height - 1, Math.max(0, Math.floor(((90 - lat) / 180) * land.height)));
  return (land.data[y * land.width + x]! / 255 - 0.5) * TEXEL_RANGE;
}

class Queue {
  private readonly keys: number[] = [];
  private readonly items: number[] = [];

  get size(): number {
    return this.items.length;
  }

  push(item: number, key: number): void {
    let i = this.items.length;
    while (i > 0) {
      const parent = (i - 1) >> 1;
      if (this.keys[parent]! <= key) break;
      this.keys[i] = this.keys[parent]!;
      this.items[i] = this.items[parent]!;
      i = parent;
    }
    this.keys[i] = key;
    this.items[i] = item;
  }

  pop(): number {
    const top = this.items[0]!;
    const key = this.keys.pop()!;
    const item = this.items.pop()!;
    const length = this.items.length;
    let i = 0;
    while (length > 0) {
      let child = i * 2 + 1;
      if (child >= length) break;
      if (child + 1 < length && this.keys[child + 1]! < this.keys[child]!) child += 1;
      if (this.keys[child]! >= key) break;
      this.keys[i] = this.keys[child]!;
      this.items[i] = this.items[child]!;
      i = child;
    }
    if (length > 0) {
      this.keys[i] = key;
      this.items[i] = item;
    }
    return top;
  }
}

function simplify(points: readonly LonLat[], squeeze: number, tolerance: number): LonLat[] {
  if (points.length < 3) return [...points];
  const [ax, ay] = points[0]!;
  const [bx, by] = points.at(-1)!;
  const dx = (bx - ax) * squeeze;
  const dy = by - ay;
  const length = Math.hypot(dx, dy) || 1;
  let worst = 0;
  let at = 0;
  points.forEach(([x, y], i) => {
    const gap = Math.abs((x - ax) * squeeze * dy - (y - ay) * dx) / length;
    if (gap > worst) [worst, at] = [gap, i];
  });
  if (worst <= tolerance) return [points[0]!, points.at(-1)!];
  return [...simplify(points.slice(0, at + 1), squeeze, tolerance).slice(0, -1), ...simplify(points.slice(at), squeeze, tolerance)];
}

export function findRoute(from: LonLat, target: LonLat, medium: Medium): LonLat[] | null {
  const to: LonLat = [from[0] + ((((target[0] - from[0] + 180) % 360) + 360) % 360) - 180, target[1]];
  const span = Math.max(Math.abs(to[0] - from[0]), Math.abs(to[1] - from[1]));
  const pad = Math.max(2.5, span * 0.55);
  const west = Math.min(from[0], to[0]) - pad;
  const south = Math.max(-75, Math.min(from[1], to[1]) - pad);
  const width = Math.max(from[0], to[0]) + pad - west;
  const height = Math.min(82, Math.max(from[1], to[1]) + pad) - south;
  const cell = Math.max(0.05, Math.max(width, height) / LONG_SIDE);
  const columns = Math.ceil(width / cell);
  const rows = Math.ceil(height / cell);
  const squeeze = Math.max(0.2, Math.cos(((from[1] + to[1]) / 2) * (Math.PI / 180)));
  const weight = new Float32Array(columns * rows);
  for (let i = 0; i < weight.length; i += 1) {
    const depth = coastDistance(west + ((i % columns) + 0.5) * cell, south + (Math.floor(i / columns) + 0.5) * cell) * (medium === "sea" ? -1 : 1);
    weight[i] = depth < 0 ? WRONG : depth < cell * 1.4 ? HUG : 1;
  }
  const index = ([lon, lat]: LonLat): number => Math.min(rows - 1, Math.floor((lat - south) / cell)) * columns + Math.min(columns - 1, Math.floor((lon - west) / cell));
  const start = index(from);
  const goal = index(to);
  const cost = new Float64Array(weight.length).fill(Infinity);
  const origin = new Int32Array(weight.length).fill(-1);
  const done = new Uint8Array(weight.length);
  const queue = new Queue();
  cost[start] = 0;
  queue.push(start, 0);
  while (queue.size > 0) {
    const here = queue.pop();
    if (here === goal) break;
    if (done[here]) continue;
    done[here] = 1;
    const x = here % columns;
    const y = Math.floor(here / columns);
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1], [2, 1], [2, -1], [-2, 1], [-2, -1], [1, 2], [-1, 2], [1, -2], [-1, -2]] as const) {
      const nx = x + dx;
      const ny = y + dy;
      if (nx < 0 || ny < 0 || nx >= columns || ny >= rows) continue;
      const next = ny * columns + nx;
      const total = cost[here]! + Math.hypot(dx * squeeze, dy) * (weight[here]! + weight[next]!) * 0.5;
      if (total >= cost[next]!) continue;
      cost[next] = total;
      origin[next] = here;
      queue.push(next, total);
    }
  }
  if (!Number.isFinite(cost[goal]!)) return null;
  const cells: LonLat[] = [];
  for (let at = goal; at !== -1; at = origin[at]!) cells.unshift([west + ((at % columns) + 0.5) * cell, south + (Math.floor(at / columns) + 0.5) * cell]);
  cells[0] = from;
  cells[cells.length - 1] = to;
  const route = simplify(cells, squeeze, Math.max(0.08, cell * 1.1));
  const wrap = (lon: number): number => ((((lon + 180) % 360) + 360) % 360) - 180;
  return route.slice(1, -1).map(([lon, lat]) => [Number(wrap(lon).toFixed(2)), Number(lat.toFixed(2))] as LonLat);
}
