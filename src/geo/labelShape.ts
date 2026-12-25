export interface LabelShape {
  readonly lon: number;
  readonly lat: number;
  readonly span: number;
  readonly angle: number;
  readonly bend: number;
}

type Ring = readonly (readonly number[])[];
type Flat = readonly (readonly [number, number])[];

const SLICES = 13;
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

export function labelShape(ring: Ring): LabelShape {
  const originLon = ring[0]?.[0] ?? 0;
  const lats = ring.map((point) => point[1] ?? 0);
  const middleLat = (Math.max(...lats) + Math.min(...lats)) / 2;
  const squeeze = Math.max(0.2, Math.cos(middleLat * RADIANS));
  const flat = ring.map(([lon = 0, lat = 0]) => [wrap(lon - originLon) * squeeze, lat - middleLat] as const);
  const shape = moments(flat);
  const angle = shape.ratio < ROUND_LIMIT ? 0 : Math.min(MAX_ANGLE, Math.max(-MAX_ANGLE, shape.angle));
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  const turned = flat.map(([x, y]) => [(x - shape.x) * cos + (y - shape.y) * sin, (y - shape.y) * cos - (x - shape.x) * sin] as const);
  const xs = turned.map(([x]) => x);
  const left = Math.min(...xs);
  const right = Math.max(...xs);
  const samples = Array.from({ length: SLICES }, (_, index) => {
    const x = left + ((index + 0.5) / SLICES) * (right - left);
    const gap = widestGap(turned, x);
    return gap ? ([x, gap[0], gap[1]] as const) : null;
  }).filter((sample) => sample !== null);
  const thickest = samples.reduce((best, sample) => Math.max(best, sample[2]), 0);
  const roomy = samples.filter((sample) => sample[2] > thickest * 0.32);
  const from = Math.min(...roomy.map(([x]) => x), 0);
  const to = Math.max(...roomy.map(([x]) => x), 0);
  const middle = (from + to) / 2;
  const nearest = roomy.reduce((best, sample) => (Math.abs(sample[0] - middle) < Math.abs(best[0] - middle) ? sample : best), roomy[0] ?? ([0, 0, 1] as const));
  const span = Math.max(1, (to - from) * 0.86);
  const limit = (MAX_SAG * 4) / span;
  const bend = angle === 0 && shape.ratio < ROUND_LIMIT ? 0 : Math.min(limit, Math.max(-limit, sag(roomy.map(([x, y, weight]) => [x - middle, y, weight] as const))));
  const x = middle * cos - nearest[1] * sin + shape.x;
  const y = middle * sin + nearest[1] * cos + shape.y;
  return { lon: wrap(originLon + x / squeeze), lat: Math.max(-88, Math.min(88, y + middleLat)), span, angle, bend };
}
