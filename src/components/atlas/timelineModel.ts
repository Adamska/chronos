import { fractionToYear, yearToFraction } from "@/components/atlas/atlasScale";
import type { WorldEvent } from "@/types/world";

const CANDIDATES: readonly number[] = [
  -3500, 2000, -500, 500, 1500, 1000, -1500, 1800, 1, 1900, -2500, 1250, 750, 1650, 250, -1000, -250, -2000, -3000, 1950, 1850, 1750, 1600, 1400, 1100, 900, 600, 1700, 1300, 1200,
];
const BINS = 140;

const STEPS: readonly number[] = [500, 100, 50, 25, 10, 5, 1];

export interface TimelineView {
  readonly start: number;
  readonly end: number;
}

export const WHOLE_VIEW: TimelineView = { start: 0, end: 1 };
const MIN_SPAN = 0.03;

export const positionIn = (view: TimelineView, year: number): number => (yearToFraction(year) - view.start) / (view.end - view.start);

export const yearIn = (view: TimelineView, position: number): number => fractionToYear(view.start + Math.min(1, Math.max(0, position)) * (view.end - view.start));

export function zoomView(view: TimelineView, anchor: number, factor: number): TimelineView {
  const span = Math.min(1, Math.max(MIN_SPAN, (view.end - view.start) * factor));
  const pinned = view.start + anchor * (view.end - view.start);
  const start = Math.min(1 - span, Math.max(0, pinned - anchor * span));
  return span > 0.985 ? WHOLE_VIEW : { start, end: start + span };
}

export function panView(view: TimelineView, shift: number): TimelineView {
  const span = view.end - view.start;
  const start = Math.min(1 - span, Math.max(0, view.start + shift * span));
  return start === view.start ? view : { start, end: start + span };
}

export function followView(view: TimelineView, year: number): TimelineView {
  const position = positionIn(view, year);
  if (position >= 0 && position <= 1) return view;
  return panView(view, position < 0 ? position - 0.1 : position - 0.9);
}

function candidatesIn(view: TimelineView): readonly number[] {
  if (view.end - view.start > 0.9) return CANDIDATES;
  const from = Math.ceil(fractionToYear(view.start));
  const to = Math.floor(fractionToYear(view.end));
  const step = STEPS.find((size) => (to - from) / size >= 3) ?? 1;
  return STEPS.filter((size) => size >= step || size >= step / 2.5).flatMap((size) => {
    const first = Math.ceil(from / size) * size;
    return Array.from({ length: Math.max(0, Math.floor((to - first) / size) + 1) }, (_, index) => first + index * size || 1);
  });
}

export function ticksFor(width: number, view: TimelineView = WHOLE_VIEW, spacing = 84): readonly number[] {
  const kept: number[] = [];
  for (const year of candidatesIn(view)) {
    const position = positionIn(view, year) * width;
    if (position < 0 || position > width || kept.includes(year)) continue;
    const flush = position < width * 0.02 ? spacing * 0.5 : 0;
    if (kept.every((other) => Math.abs(positionIn(view, other) * width - position) >= spacing + Math.max(flush, positionIn(view, other) < 0.02 ? spacing * 0.5 : 0))) kept.push(year);
  }
  return kept.sort((a, b) => a - b);
}

export function eventDensity(events: readonly WorldEvent[]): readonly number[] {
  const bins = new Array<number>(BINS).fill(0);
  for (const event of events) {
    const center = yearToFraction(event.year) * (BINS - 1);
    for (let offset = -3; offset <= 3; offset += 1) {
      const index = Math.round(center) + offset;
      if (index >= 0 && index < BINS) bins[index] = (bins[index] ?? 0) + event.significance * Math.exp(-(offset * offset) / 3);
    }
  }
  const top = Math.max(1, ...bins);
  return bins.map((value) => Math.sqrt(value / top));
}

export function densityPath(density: readonly number[], height: number): string {
  if (density.length === 0) return "";
  const points = density.map((value, index) => `${index},${(height - value * height).toFixed(2)}`);
  return `M0,${height}L${points.join("L")}L${density.length - 1},${height}Z`;
}

export interface StoryDoor<T> {
  readonly id: string;
  readonly position: number;
  readonly entries: readonly T[];
}

export function clusterDoors<T extends { readonly id: string; readonly startYear: number }>(stories: readonly T[], view: TimelineView, width: number, spacing = 27): readonly StoryDoor<T>[] {
  const placed = stories.map((entry) => ({ entry, position: positionIn(view, entry.startYear) })).filter(({ position }) => position >= 0 && position <= 1);
  placed.sort((a, b) => a.position - b.position);
  const doors: { id: string; position: number; entries: T[] }[] = [];
  for (const { entry, position } of placed) {
    const last = doors.at(-1);
    if (last && (position - last.position) * width < spacing) last.entries.push(entry);
    else doors.push({ id: entry.id, position, entries: [entry] });
  }
  return doors;
}

const SNAP_PX = 6;

export function snapYear(year: number, landmarks: readonly number[], view: TimelineView, width: number): number {
  const at = positionIn(view, year) * width;
  let nearest = year;
  let gap = SNAP_PX;
  for (const landmark of landmarks) {
    const distance = Math.abs(positionIn(view, landmark) * width - at);
    if (distance >= gap) continue;
    gap = distance;
    nearest = landmark;
  }
  return nearest;
}

export function crowding(density: readonly number[], year: number): number {
  return density[Math.round(yearToFraction(year) * (density.length - 1))] ?? 0;
}
