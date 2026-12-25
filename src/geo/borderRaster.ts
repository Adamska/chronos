import { geoArea, geoEquirectangular, geoPath } from "d3-geo";
import { labelShape } from "@/geo/labelShape";
import type { Feature, MultiPolygon, Polygon } from "geojson";
import { feature } from "topojson-client";
import type { GeometryCollection, Topology } from "topojson-specification";

export interface PolityProperties {
  readonly name: string;
  readonly from: number;
  readonly to: number;
  readonly area: number;
}

export interface PolityLabel {
  readonly name: string;
  readonly lon: number;
  readonly lat: number;
  readonly area: number;
  readonly span: number;
  readonly angle: number;
  readonly bend: number;
}

export interface BorderRaster {
  readonly key: string;
  readonly width: number;
  readonly height: number;
  readonly pixels: Uint8ClampedArray;
  readonly labels: readonly PolityLabel[];
}

type PolityFeature = Feature<Polygon | MultiPolygon, PolityProperties>;
type Context2D = OffscreenCanvasRenderingContext2D | CanvasRenderingContext2D;

const PALETTE = ["#9c4a34", "#4f7267", "#7d3d45", "#4d6480", "#8a7d3e", "#6a5570", "#5c7350", "#b0833f", "#557785", "#8c5a6c", "#71783f", "#a86a4a", "#5d6586", "#8a6a45", "#4c7a66", "#94503f"];
const LABEL_COUNT = 90;

export function colorFor(name: string): string {
  let hash = 0;
  for (let i = 0; i < name.length; i += 1) hash = (hash * 31 + name.charCodeAt(i)) | 0;
  return PALETTE[Math.abs(hash) % PALETTE.length] ?? "#a07d55";
}

export function activePolities(topology: Topology, year: number): PolityFeature[] {
  const object = topology.objects.polities as GeometryCollection<PolityProperties> | undefined;
  if (!object) return [];
  const collection = feature(topology, object) as unknown as { features: PolityFeature[] };
  return collection.features.filter((entry) => entry.properties.from <= year && entry.properties.to >= year);
}

export function activeKey(polities: readonly PolityFeature[]): string {
  return polities
    .map((entry) => `${entry.properties.name}:${entry.properties.from}`)
    .sort()
    .join("|");
}

function mainland(polity: PolityFeature): PolityFeature | Polygon {
  if (polity.geometry.type === "Polygon") return polity;
  const parts = polity.geometry.coordinates.map((coordinates): Polygon => ({ type: "Polygon", coordinates }));
  return parts.reduce((best, part) => (geoArea(part) > geoArea(best) ? part : best), parts[0] ?? { type: "Polygon", coordinates: [] });
}

export type BorderStyle = "fill" | "outline";

export function rasterizeBorders(polities: readonly PolityFeature[], context: Context2D, width: number, height: number, style: BorderStyle = "fill", followed = ""): BorderRaster {
  const following = polities.some((polity) => polity.properties.name === followed);
  const projection = geoEquirectangular()
    .scale(width / (2 * Math.PI))
    .translate([width / 2, height / 2]);
  const path = geoPath(projection, context);
  context.clearRect(0, 0, width, height);
  const ordered = [...polities].sort((a, b) => b.properties.area - a.properties.area);

  const unit = width / 2048;
  for (const polity of ordered) {
    context.beginPath();
    path(polity);
    if (style === "outline") {
      context.globalAlpha = 1;
      context.lineWidth = unit * 2.2;
      context.strokeStyle = "rgba(126, 214, 236, 0.95)";
      context.stroke();
      continue;
    }
    const color = colorFor(polity.properties.name);
    const weight = following && polity.properties.name !== followed ? 0.22 : 1;
    context.save();
    context.clip();
    context.fillStyle = color;
    context.strokeStyle = color;
    context.globalAlpha = (following && weight === 1 ? 0.6 : 0.4) * weight;
    context.fill();
    context.globalAlpha = 0.17 * weight;
    for (const spread of [16, 10, 5]) {
      context.lineWidth = unit * spread;
      context.stroke();
    }
    context.restore();
    context.globalAlpha = 0.85 * Math.sqrt(weight);
    context.lineWidth = unit * 0.9;
    context.strokeStyle = "#2b1d12";
    context.stroke();
  }
  context.globalAlpha = 1;

  const labels = (style === "fill" ? ordered.slice(0, LABEL_COUNT) : []).map((polity) => {
    const body = mainland(polity);
    const shape = body.type === "Feature" ? body.geometry : body;
    const ring = (shape.type === "Polygon" ? shape.coordinates[0] : shape.coordinates[0]?.[0]) ?? [];
    return { name: polity.properties.name, ...labelShape(ring), area: polity.properties.area || geoArea(polity) * 40_589_641 };
  });
  return { key: activeKey(polities), width, height, pixels: context.getImageData(0, 0, width, height).data, labels };
}
