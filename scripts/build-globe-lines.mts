import { readFileSync, writeFileSync } from "node:fs";
import { feature } from "topojson-client";
import type { GeometryCollection, Topology } from "topojson-specification";

const HOME = [28, 24] as const;
const DISTANCE = 3.6;
const SIZE = 1000;
const RAD = Math.PI / 180;

type Vector = readonly [number, number, number];
const unit = (lon: number, lat: number): Vector => [Math.cos(lat * RAD) * Math.sin(lon * RAD), Math.sin(lat * RAD), Math.cos(lat * RAD) * Math.cos(lon * RAD)];
const dot = (a: Vector, b: Vector): number => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a: Vector, b: Vector): Vector => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const normalised = (v: Vector): Vector => {
  const length = Math.hypot(...v);
  return [v[0] / length, v[1] / length, v[2] / length];
};

const sight = unit(...HOME);
const right = normalised(cross([0, 1, 0], sight));
const up = cross(sight, right);
const rim = Math.sqrt(1 - 1 / DISTANCE ** 2) / (DISTANCE - 1 / DISTANCE);

function project(lon: number, lat: number): string | null {
  const point = unit(lon, lat);
  const depth = dot(point, sight);
  if (depth < 1 / DISTANCE + 0.01) return null;
  const scale = SIZE / 2 / rim / (DISTANCE - depth);
  return `${(SIZE / 2 + dot(point, right) * scale).toFixed(1)} ${(SIZE / 2 - dot(point, up) * scale).toFixed(1)}`;
}

function trace(ring: readonly (readonly number[])[]): string[] {
  const runs: string[][] = [[]];
  for (const [lon = 0, lat = 0] of ring) {
    const spot = project(lon, lat);
    if (spot) runs[runs.length - 1]!.push(spot);
    else if (runs[runs.length - 1]!.length > 0) runs.push([]);
  }
  return runs.filter((run) => run.length > 3).map((run) => `M${run.join("L")}`);
}

const topology = JSON.parse(readFileSync("node_modules/world-atlas/land-110m.json", "utf8")) as Topology<{ land: GeometryCollection }>;
const land = feature(topology, topology.objects.land);
const coasts = land.features.flatMap(({ geometry }) => (geometry.type === "Polygon" ? [geometry.coordinates] : geometry.type === "MultiPolygon" ? geometry.coordinates : [])).flatMap((polygon) => polygon.flatMap(trace));
const span = (from: number, to: number, step: number) => Array.from({ length: Math.floor((to - from) / step) + 1 }, (_, index) => from + index * step);
const lattice = [...span(-180, 165, 15).map((lon) => span(-75, 75, 3).map((lat) => [lon, lat])), ...span(-60, 75, 15).map((lat) => span(-180, 180, 3).map((lon) => [lon, lat]))].flatMap(trace);

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${SIZE} ${SIZE}" fill="none" stroke-linejoin="round" stroke-linecap="round"><style>path{stroke-dasharray:1;stroke-dashoffset:1;animation:t 2.2s cubic-bezier(.45,.05,.2,1) forwards}.g{animation-delay:.1s;animation-duration:1.6s}@keyframes t{to{stroke-dashoffset:0}}@media(prefers-reduced-motion:reduce){path{animation:none;stroke-dashoffset:0}}</style><circle cx="500" cy="500" r="499" fill="#0a0e10"/><g stroke="#cdbf98" stroke-opacity=".13" stroke-width="1">${lattice.map((d) => `<path class="g" pathLength="1" d="${d}"/>`).join("")}</g><g stroke="#cdbf98" stroke-opacity=".72" stroke-width="1.5">${coasts.map((d) => `<path pathLength="1" d="${d}"/>`).join("")}</g></svg>`;
writeFileSync("public/generated/globe-lines.svg", svg);
console.log(`${(svg.length / 1024).toFixed(0)} KB, ${coasts.length} coasts`);
