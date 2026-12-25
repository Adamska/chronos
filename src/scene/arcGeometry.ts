import { BufferGeometry, Color, Float32BufferAttribute, TubeGeometry, Vector3 } from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { FLOWN_ARCS } from "@/data/flownArcs";
import { SurfaceCurve } from "@/geo/sphericalMath";
import { ARC_KIND_COLORS } from "@/scene/temporal";
import type { ArcKind, GeoArc } from "@/types/chronicle";

export const MAX_ARCS = 64;
export const ARC_SURFACE_RADIUS = 1.0022;

const PICK_RADIUS = 0.011;
const LANES = 2;
const MEASURED = 2;
const FLOWN = 3;
const MEASURED_WIDTH = 0.0105;
const MEASURED_MIN = 0.0007;
const ARROW_KINDS: ReadonlySet<ArcKind> = new Set(["military", "migration"]);

export interface ArcBundle {
  readonly ribbons: BufferGeometry;
  readonly pick: BufferGeometry;
}

interface RibbonData {
  readonly position: number[];
  readonly side: number[];
  readonly along: number[];
  readonly style: number[];
  readonly color: number[];
  readonly index: number[];
}

const point = new Vector3();
const ahead = new Vector3();
const lateral = new Vector3();

function appendRibbon(data: RibbonData, curve: SurfaceCurve, arc: GeoArc, arcIndex: number): void {
  const length = curve.getLength();
  const segments = Math.round(Math.min(480, Math.max(64, length * 220)));
  const color = new Color(ARC_KIND_COLORS[arc.kind]);
  const solid = ARROW_KINDS.has(arc.kind) ? 1 : 0;
  const width = (solid ? 0.0033 : 0.0015) * (0.55 + arc.intensity * 0.75);
  const force = arc.strength;
  const style = force ? MEASURED : FLOWN_ARCS.has(arc.id) ? FLOWN : solid;
  const widthAt = (share: number): number => {
    if (!force) return width;
    const place = curve.getUtoTmapping(share, share * length) * (force.length - 1);
    const from = force[Math.floor(place)] ?? 0;
    const to = force[Math.ceil(place)] ?? from;
    return MEASURED_MIN + MEASURED_WIDTH * (from + (to - from) * (place % 1));
  };
  const base = data.position.length / 3;
  for (let i = 0; i <= segments; i += 1) {
    curve.getPointAt(i / segments, point);
    curve.getPointAt(Math.min(1, (i + 0.5) / segments), ahead);
    if (i === segments) ahead.copy(point).multiplyScalar(2).sub(curve.getPointAt(1 - 0.5 / segments, lateral));
    lateral.crossVectors(ahead.sub(point), point).normalize();
    const breadth = widthAt(i / segments);
    for (const lane of [-1, 1]) {
      data.position.push(point.x, point.y, point.z);
      data.side.push(lateral.x * lane, lateral.y * lane, lateral.z * lane);
      data.along.push((i / segments) * length, length, lane);
      data.style.push(arcIndex, breadth, style);
      data.color.push(color.r, color.g, color.b);
    }
    if (i === segments) continue;
    const corner = base + i * LANES;
    data.index.push(corner, corner + 1, corner + 2, corner + 1, corner + 3, corner + 2);
  }
}

export function buildArcBundle(arcs: readonly GeoArc[]): ArcBundle | null {
  const data: RibbonData = { position: [], side: [], along: [], style: [], color: [], index: [] };
  const pickParts: BufferGeometry[] = [];
  arcs.slice(0, MAX_ARCS).forEach((arc, index) => {
    if (arc.path.length < 2) return;
    const curve = new SurfaceCurve(arc.path, ARC_SURFACE_RADIUS);
    appendRibbon(data, curve, arc, index);
    const tube = new TubeGeometry(curve, Math.max(24, Math.round(curve.getLength() * 40)), PICK_RADIUS, 4, false);
    tube.setAttribute("aArc", new Float32BufferAttribute(new Float32Array(tube.getAttribute("position").count).fill(index), 1));
    pickParts.push(tube);
  });
  if (pickParts.length === 0) return null;
  const pick = mergeGeometries(pickParts, false);
  pickParts.forEach((part) => part.dispose());
  if (!pick) return null;
  const ribbons = new BufferGeometry();
  ribbons.setAttribute("position", new Float32BufferAttribute(data.position, 3));
  ribbons.setAttribute("aSide", new Float32BufferAttribute(data.side, 3));
  ribbons.setAttribute("aAlong", new Float32BufferAttribute(data.along, 3));
  ribbons.setAttribute("aStyle", new Float32BufferAttribute(data.style, 3));
  ribbons.setAttribute("aColor", new Float32BufferAttribute(data.color, 3));
  ribbons.setIndex(data.index);
  return { ribbons, pick };
}
