import { describe, expect, it } from "vitest";
import { WHOLE_VIEW, followView, panView, positionIn, ticksFor, yearIn, zoomView } from "@/components/atlas/timelineModel";

describe("timeline view", () => {
  it("keeps the year under the pointer while zooming", () => {
    const anchor = 0.7;
    const year = yearIn(WHOLE_VIEW, anchor);
    const zoomed = zoomView(WHOLE_VIEW, anchor, 0.2);
    expect(yearIn(zoomed, anchor)).toBeCloseTo(year, 3);
    expect(zoomed.end - zoomed.start).toBeCloseTo(0.2, 6);
  });

  it("returns to the whole timeline and never leaves it", () => {
    expect(zoomView(zoomView(WHOLE_VIEW, 0.5, 0.3), 0.5, 10)).toBe(WHOLE_VIEW);
    const edge = panView(zoomView(WHOLE_VIEW, 0.9, 0.1), 50);
    expect(edge.end).toBeCloseTo(1, 6);
  });

  it("moves to keep the current year in sight", () => {
    const view = followView(zoomView(WHOLE_VIEW, 0.9, 0.1), -2000);
    expect(positionIn(view, -2000)).toBeGreaterThanOrEqual(0);
    expect(positionIn(view, -2000)).toBeLessThanOrEqual(1);
  });

  it("labels years without overlap at any zoom", () => {
    for (const factor of [1, 0.4, 0.1, 0.03]) {
      const view = zoomView(WHOLE_VIEW, 0.85, factor);
      const ticks = ticksFor(900, view);
      expect(ticks.length).toBeGreaterThanOrEqual(3);
      for (let index = 1; index < ticks.length; index += 1) {
        expect((positionIn(view, ticks[index] ?? 0) - positionIn(view, ticks[index - 1] ?? 0)) * 900).toBeGreaterThanOrEqual(84);
      }
    }
  });
});
