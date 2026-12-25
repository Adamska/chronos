import { eachVisibleMarker } from "@/scene/markerRegistry";
import { eachStagedBox } from "@/scene/miniatures/actor";

const MAX_VISIBLE = 14;
const MAX_ZONES = 12;
const MAX_MARKERS = 32;
const MARKER_RADIUS = 13;
const ZONE_REFRESH_FRAMES = 15;
const EDGE = 10;
const UNKNOWN = 2;

const occupied = new Float32Array((MAX_VISIBLE + MAX_ZONES + MAX_MARKERS) * 4);
let occupiedCount = 0;

export function eachOccupiedRect(visit: (left: number, top: number, right: number, bottom: number) => void): void {
  for (let slot = 0; slot < occupiedCount * 4; slot += 4) visit(occupied[slot] ?? 0, occupied[slot + 1] ?? 0, occupied[slot + 2] ?? 0, occupied[slot + 3] ?? 0);
}

export interface LabelLayout {
  readonly begin: () => void;
  readonly rank: (index: number, priority: number) => void;
  readonly ranked: () => readonly number[];
  readonly place: (index: number, node: HTMLElement, x: number, y: number, gap: number, size: { readonly width: number; readonly height: number }) => boolean;
  readonly commit: (nodeAt: (index: number) => HTMLElement | undefined) => void;
}

export function createLabelLayout(count: number): LabelLayout {
  const priority = new Float32Array(count);
  const widths = new Float32Array(count);
  const heights = new Float32Array(count);
  const side = new Int8Array(count).fill(-1);
  const shown = new Uint8Array(count).fill(UNKNOWN);
  const next = new Uint8Array(count);
  const rects = new Float32Array((MAX_VISIBLE + MAX_ZONES + MAX_MARKERS) * 4);
  const queue: number[] = [];
  let zones = 0;
  let frame = 0;
  let used = 0;
  let blocked = 0;
  const block = (x: number, y: number) => {
    if (blocked >= zones + MAX_MARKERS) return;
    rects.set([x - MARKER_RADIUS, y - MARKER_RADIUS, x + MARKER_RADIUS, y + MARKER_RADIUS], blocked * 4);
    blocked += 1;
  };

  const blockBox = (left: number, top: number, right: number, bottom: number) => {
    if (blocked >= zones + MAX_MARKERS) return;
    rects.set([left, top, right, bottom], blocked * 4);
    blocked += 1;
  };

  const refreshZones = () => {
    zones = 0;
    document.querySelectorAll<HTMLElement>("[data-hud-zone]").forEach((element) => {
      const bounds = element.getBoundingClientRect();
      if (zones >= MAX_ZONES || bounds.width === 0) return;
      rects.set([bounds.left - 6, bounds.top - 6, bounds.right + 6, bounds.bottom + 6], zones * 4);
      zones += 1;
    });
  };

  const free = (left: number, top: number, right: number, bottom: number): boolean => {
    for (let slot = 0; slot < used; slot += 1) {
      const o = slot * 4;
      if (left < (rects[o + 2] ?? 0) && right > (rects[o] ?? 0) && top < (rects[o + 3] ?? 0) && bottom > (rects[o + 1] ?? 0)) return false;
    }
    return true;
  };

  return {
    begin: () => {
      if (frame++ % ZONE_REFRESH_FRAMES === 0) refreshZones();
      blocked = zones;
      eachStagedBox(blockBox);
      eachVisibleMarker(block);
      used = blocked;
      queue.length = 0;
      next.fill(0);
    },
    rank: (index, value) => {
      priority[index] = value > 0 ? value + (shown[index] === 1 ? 6 : 0) : 0;
      if (value > 0) queue.push(index);
    },
    ranked: () => queue.sort((a, b) => (priority[b] ?? 0) - (priority[a] ?? 0)).slice(0, MAX_VISIBLE * 2),
    place: (index, node, x, y, gap, size) => {
      if (used >= MAX_VISIBLE + blocked) return false;
      if (!widths[index] || node.dataset.fresh) {
        delete node.dataset.fresh;
        widths[index] = node.offsetWidth;
        heights[index] = node.offsetHeight;
      }
      const width = widths[index] ?? 80;
      const height = heights[index] ?? 20;
      const candidates: readonly (readonly [number, number])[] = [
        [x + gap, y - height / 2],
        [x - gap - width, y - height / 2],
        [x - width / 2, y - gap * 1.35 - height],
        [x - width / 2, y + gap],
        [x + gap * 0.75, y - gap * 0.75 - height],
        [x - gap * 0.75 - width, y - gap * 0.75 - height],
      ];
      const preferred = side[index] ?? -1;
      for (let attempt = -1; attempt < candidates.length; attempt += 1) {
        const choice = attempt < 0 ? preferred : attempt;
        const spot = candidates[choice];
        if (!spot) continue;
        const [left, top] = spot;
        if (left < EDGE || top < EDGE || left + width > size.width - EDGE || top + height > size.height - EDGE) continue;
        if (!free(left - 3, top - 2, left + width + 3, top + height + 2)) continue;
        rects.set([left - 3, top - 2, left + width + 3, top + height + 2], used * 4);
        used += 1;
        side[index] = choice;
        next[index] = 1;
        node.style.transform = `translate3d(${left.toFixed(1)}px, ${top.toFixed(1)}px, 0)`;
        return true;
      }
      return false;
    },
    commit: (nodeAt) => {
      occupied.set(rects);
      occupiedCount = used;
      for (let index = 0; index < count; index += 1) {
        if (next[index] === shown[index]) continue;
        const node = nodeAt(index);
        if (!node) continue;
        shown[index] = next[index] ?? 0;
        node.dataset.shown = next[index] ? "true" : "false";
      }
    },
  };
}
