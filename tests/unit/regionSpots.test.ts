import { describe, expect, it } from "vitest";
import { regionSpots } from "@/geo/regionSpots";

const WIDTH = 72;
const HEIGHT = 36;
const paint = (zones: readonly (readonly [value: number, left: number, top: number, right: number, bottom: number])[]): Uint8Array => {
  const grid = new Uint8Array(WIDTH * HEIGHT);
  for (const [value, left, top, right, bottom] of zones) for (let y = top; y < bottom; y += 1) for (let x = left; x < right; x += 1) grid[y * WIDTH + x] = value;
  return grid;
};

describe("regionSpots", () => {
  it("names a region once, inside its own cells", () => {
    const [spot, ...others] = regionSpots(paint([[3, 30, 14, 38, 20]]), WIDTH, HEIGHT);
    expect(others).toHaveLength(0);
    expect(spot?.value).toBe(3);
    expect(spot!.lon).toBeGreaterThan(-30);
    expect(spot!.lon).toBeLessThan(10);
    expect(spot!.lat).toBeGreaterThan(-10);
    expect(spot!.lat).toBeLessThan(20);
  });

  it("repeats the name of a region that spans far apart lands", () => {
    const spots = regionSpots(paint([[1, 4, 14, 12, 20], [1, 44, 14, 52, 20], [2, 24, 14, 32, 20]]), WIDTH, HEIGHT);
    expect(spots.map((spot) => spot.value).sort()).toEqual([1, 1, 2]);
  });

  it("stays silent on an empty map", () => {
    expect(regionSpots(new Uint8Array(WIDTH * HEIGHT), WIDTH, HEIGHT)).toHaveLength(0);
  });
});
