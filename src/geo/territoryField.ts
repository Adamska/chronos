import type { LonLat } from "@/types/chronicle";

export interface TerritoryField {
  readonly west: number;
  readonly south: number;
  readonly width: number;
  readonly height: number;
  readonly size: number;
  readonly depth: number;
  readonly data: Uint8Array<ArrayBuffer>;
}

const SIZE = 192;
const MARGIN = 3;
export const FIELD_RANGE = 12;

function unwrap(polygon: readonly LonLat[]): [number, number][] {
  const origin = polygon[0]?.[0] ?? 0;
  return polygon.map(([lon, lat]) => [origin + ((((lon - origin + 180) % 360) + 360) % 360) - 180, lat]);
}

export function smoothRing(ring: readonly (readonly [number, number])[], passes = 2): [number, number][] {
  let points = ring.map(([x, y]) => [x, y] as [number, number]);
  for (let pass = 0; pass < passes; pass += 1) {
    points = points.flatMap(([x, y], index) => {
      const [nx, ny] = points[(index + 1) % points.length] ?? [x, y];
      return [
        [x * 0.75 + nx * 0.25, y * 0.75 + ny * 0.25],
        [x * 0.25 + nx * 0.75, y * 0.25 + ny * 0.75],
      ] as [number, number][];
    });
  }
  return points;
}

const wobble = (lon: number, lat: number): number =>
  Math.sin(lon * 1.9 + lat * 0.7) * 0.5 + Math.sin(lat * 2.7 - lon * 1.1) * 0.32 + Math.sin(lon * 5.3 + lat * 4.1) * 0.18;

export function buildTerritoryField(polygon: readonly LonLat[]): TerritoryField {
  const ring = smoothRing(unwrap(polygon));
  const lons = ring.map(([lon]) => lon);
  const lats = ring.map(([, lat]) => lat);
  const west = Math.min(...lons) - MARGIN;
  const south = Math.max(-89, Math.min(...lats) - MARGIN);
  const width = Math.max(...lons) + MARGIN - west;
  const height = Math.min(89, Math.max(...lats) + MARGIN) - south;
  const data = new Uint8Array(SIZE * SIZE);
  const roughness = Math.min(0.45, Math.min(width, height) * 0.025);
  let deepest = 0;
  for (let row = 0; row < SIZE; row += 1) {
    const lat = south + (row / (SIZE - 1)) * height;
    const squeeze = Math.max(0.15, Math.cos((lat * Math.PI) / 180));
    for (let column = 0; column < SIZE; column += 1) {
      const lon = west + (column / (SIZE - 1)) * width;
      let inside = false;
      let nearest = Infinity;
      for (let i = 0, j = ring.length - 1; i < ring.length; j = i, i += 1) {
        const [ax, ay] = ring[i] ?? [0, 0];
        const [bx, by] = ring[j] ?? [0, 0];
        if (ay > lat !== by > lat && lon < ((bx - ax) * (lat - ay)) / (by - ay) + ax) inside = !inside;
        const ex = (bx - ax) * squeeze;
        const ey = by - ay;
        const px = (lon - ax) * squeeze;
        const py = lat - ay;
        const t = Math.min(1, Math.max(0, (px * ex + py * ey) / (ex * ex + ey * ey || 1)));
        nearest = Math.min(nearest, (px - ex * t) ** 2 + (py - ey * t) ** 2);
      }
      const distance = Math.sqrt(nearest) * (inside ? 1 : -1) + wobble(lon, lat) * roughness;
      deepest = Math.max(deepest, distance);
      data[row * SIZE + column] = Math.round(Math.min(1, Math.max(0, distance / FIELD_RANGE + 0.25)) * 255);
    }
  }
  return { west, south, width, height, size: SIZE, depth: Math.min(deepest, FIELD_RANGE * 0.75), data };
}
