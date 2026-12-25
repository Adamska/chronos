export interface LabelShape {
  readonly lon: number;
  readonly lat: number;
  readonly span: number;
  readonly angle: number;
  readonly bend: number;
}

type Ring = readonly (readonly number[])[];
type Flat = readonly (readonly [number, number])[];

const SLICES = 21;
const EDGE = 0.5;
const RADIANS = Math.PI / 180;
const ROUND_LIMIT = 1.45;
const MAX_ANGLE = 0.85;
const MAX_SAG = 0.16;

const wrap = (lon: number): number => ((((lon + 180) % 360) + 360) % 360) - 180;

function moments(points: Flat): { readonly x: number; readonly y: number; readonly angle: number; readonly ratio: number } {
  let area = 0;
  let mx = 0;
  let my = 0;
  let xx = 0;
  let yy = 0;
  let xy = 0;
  points.forEach(([ax, ay], index) => {
    const [bx, by] = points[(index + 1) % points.length] ?? [ax, ay];
    const cross = ax * by - bx * ay;
    area += cross / 2;
    mx += ((ax + bx) * cross) / 6;
    my += ((ay + by) * cross) / 6;
    xx += ((ax * ax + ax * bx + bx * bx) * cross) / 12;
    yy += ((ay * ay + ay * by + by * by) * cross) / 12;
    xy += ((ax * by + 2 * ax * ay + 2 * bx * by + bx * ay) * cross) / 24;
  });
  if (Math.abs(area) < 1e-6) return { x: points[0]?.[0] ?? 0, y: points[0]?.[1] ?? 0, angle: 0, ratio: 1 };
  const x = mx / area;
  const y = my / area;
  const sxx = xx / area - x * x;
  const syy = yy / area - y * y;
  const sxy = xy / area - x * y;
  const spread = Math.sqrt((sxx - syy) ** 2 / 4 + sxy * sxy);
  const middle = (sxx + syy) / 2;
  return { x, y, angle: 0.5 * Math.atan2(2 * sxy, sxx - syy), ratio: Math.sqrt((middle + spread) / Math.max(middle - spread, 1e-6)) };
}

function widestGap(points: Flat, x: number): readonly [number, number] | null {
  const crossings: number[] = [];
  points.forEach(([ax, ay], index) => {
    const [bx, by] = points[(index + 1) % points.length] ?? [ax, ay];
    if (ax > x !== bx > x) crossings.push(ay + ((x - ax) / (bx - ax)) * (by - ay));
  });
  crossings.sort((a, b) => a - b);
  let best: readonly [number, number] | null = null;
  for (let i = 0; i + 1 < crossings.length; i += 2) {
    const low = crossings[i] ?? 0;
    const high = crossings[i + 1] ?? 0;
    if (!best || high - low > best[1]) best = [(low + high) / 2, high - low];
  }
  return best;
}

function sag(samples: readonly (readonly [number, number, number])[]): number {
  let w = 0;
  let x2 = 0;
  let x4 = 0;
  let y = 0;
  let x2y = 0;
  for (const [px, py, weight] of samples) {
    w += weight;
    x2 += weight * px * px;
    x4 += weight * px ** 4;
    y += weight * py;
    x2y += weight * px * px * py;
  }
  const determinant = w * x4 - x2 * x2;
  return Math.abs(determinant) < 1e-9 ? 0 : (w * x2y - x2 * y) / determinant;
}

type Slice = readonly [x: number, y: number, thickness: number];

interface Fit {
  readonly angle: number;
  readonly run: readonly Slice[];
  readonly score: number;
}

function bestRun(slices: readonly (Slice | null)[], step: number): { readonly run: readonly Slice[]; readonly score: number } {
  let best: { run: readonly Slice[]; score: number } = { run: [], score: 0 };
  slices.forEach((start, first) => {
    if (!start) return;
    const run: Slice[] = [];
    let thinnest = Infinity;
    for (let index = first; index < slices.length; index += 1) {
      const slice = slices[index];
      const previous = run.at(-1);
      if (!slice || (previous && Math.abs(slice[1] - previous[1]) > step + 0.5 * Math.min(slice[2], previous[2]))) break;
      run.push(slice);
      thinnest = Math.min(thinnest, slice[2]);
      const score = run.length * step * Math.sqrt(thinnest);
      if (score > best.score) best = { run: [...run], score };
    }
  });
  return best;
}

function fitAlong(points: Flat, x: number, y: number, angle: number): Fit {
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  const turned = points.map(([px, py]) => [(px - x) * cos + (py - y) * sin, (py - y) * cos - (px - x) * sin] as const);
  const xs = turned.map(([px]) => px);
  const left = Math.min(...xs);
  const step = (Math.max(...xs) - left) / SLICES;
  const slices = Array.from({ length: SLICES }, (_, index): Slice | null => {
    const at = left + (index + EDGE) * step;
    const gap = widestGap(turned, at);
    return gap ? [at, gap[0], gap[1]] : null;
  });
  return { angle, ...bestRun(slices, step) };
}

export function labelShape(ring: Ring): LabelShape {
  const originLon = ring[0]?.[0] ?? 0;
  const lats = ring.map((point) => point[1] ?? 0);
  const middleLat = (Math.max(...lats) + Math.min(...lats)) / 2;
  const squeeze = Math.max(0.2, Math.cos(middleLat * RADIANS));
  const flat = ring.map(([lon = 0, lat = 0]) => [wrap(lon - originLon) * squeeze, lat - middleLat] as const);
  const shape = moments(flat);
  const main = shape.ratio < ROUND_LIMIT ? 0 : Math.min(MAX_ANGLE, Math.max(-MAX_ANGLE, shape.angle));
  const fits = [0, main * 0.5, main].map((angle) => fitAlong(flat, shape.x, shape.y, angle));
  const best = fits.reduce((kept, fit) => (fit.score > kept.score * 1.06 ? fit : kept));
  const { angle, run } = best;
  const from = run[0]?.[0] ?? 0;
  const to = run.at(-1)?.[0] ?? 0;
  const middle = (from + to) / 2;
  const nearest = run.reduce<Slice>((kept, slice) => (Math.abs(slice[0] - middle) < Math.abs(kept[0] - middle) ? slice : kept), run[0] ?? [0, 0, 1]);
  const span = Math.max(1, (to - from) * 0.9);
  const limit = (MAX_SAG * 4) / span;
  const bend = Math.min(limit, Math.max(-limit, sag(run.map(([px, py, weight]) => [px - middle, py, weight] as const))));
  const x = middle * Math.cos(angle) - nearest[1] * Math.sin(angle) + shape.x;
  const y = middle * Math.sin(angle) + nearest[1] * Math.cos(angle) + shape.y;
  return { lon: wrap(originLon + x / squeeze), lat: Math.max(-88, Math.min(88, y + middleLat)), span, angle, bend };
}
