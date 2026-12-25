import { geoEquirectangular, geoPath } from "d3-geo";
import { feature } from "topojson-client";
import type { GeometryCollection, Topology } from "topojson-specification";

export const MASK_WIDTH = 720;
export const MASK_HEIGHT = 360;
export const CELL_DEGREES = 360 / MASK_WIDTH;

let pending: Promise<Uint8Array> | null = null;

async function rasterize(): Promise<Uint8Array> {
  const atlas = await import("world-atlas/land-110m.json");
  const topology = atlas.default as unknown as Topology;
  const canvas = document.createElement("canvas");
  canvas.width = MASK_WIDTH;
  canvas.height = MASK_HEIGHT;
  const context = canvas.getContext("2d", { willReadFrequently: true });
  const mask = new Uint8Array(MASK_WIDTH * MASK_HEIGHT);
  const land = topology.objects.land as GeometryCollection | undefined;
  if (!context || !land) return mask;
  const projection = geoEquirectangular()
    .scale(MASK_WIDTH / (2 * Math.PI))
    .translate([MASK_WIDTH / 2, MASK_HEIGHT / 2]);
  context.fillStyle = "#ffffff";
  context.beginPath();
  geoPath(projection, context)(feature(topology, land));
  context.fill();
  const pixels = context.getImageData(0, 0, MASK_WIDTH, MASK_HEIGHT).data;
  for (let index = 0; index < mask.length; index += 1) mask[index] = pixels[index * 4] ?? 0;
  return mask;
}

export function loadLandMask(): Promise<Uint8Array> {
  pending ??= rasterize();
  return pending;
}
