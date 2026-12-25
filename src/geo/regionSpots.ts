export interface RegionSpot {
  readonly value: number;
  readonly lon: number;
  readonly lat: number;
  readonly span: number;
}

const SMALLEST = 2.1;
const APART = 30;
const MOST = 40;
const FILL = 0.74;
const DEG = Math.PI / 180;

function clearance(grid: Uint8Array, width: number, height: number): Float32Array {
  const room = new Float32Array(grid.length);
  const at = (x: number, y: number, value: number): number => {
    if (y < 0 || y >= height) return 0;
    const cell = y * width + ((x + width) % width);
    return grid[cell] === value ? (room[cell] ?? 0) : 0;
  };
  const near = (x: number, y: number, value: number, step: number): number =>
    Math.min(at(x - step, y, value), at(x, y - step, value), at(x - step, y - step, value), at(x + step, y - step, value));
  for (let cell = 0; cell < grid.length; cell += 1) {
    const value = grid[cell] ?? 0;
    if (value > 0) room[cell] = 1 + near(cell % width, Math.floor(cell / width), value, 1);
  }
  for (let cell = grid.length - 1; cell >= 0; cell -= 1) {
    const value = grid[cell] ?? 0;
    if (value > 0) room[cell] = Math.min(room[cell] ?? 0, 1 + near(cell % width, Math.floor(cell / width), value, -1));
  }
  return room;
}

function reach(grid: Uint8Array, width: number, cell: number): readonly [left: number, right: number] {
  const row = Math.floor(cell / width) * width;
  const column = cell - row;
  const value = grid[cell];
  let left = 0;
  let right = 0;
  while (left < width / 3 && grid[row + ((column - left - 1 + width) % width)] === value) left += 1;
  while (right < width / 3 && grid[row + ((column + right + 1) % width)] === value) right += 1;
  return [left, right];
}

const separation = (a: RegionSpot, lon: number, lat: number): number => {
  const turn = Math.abs(((a.lon - lon + 540) % 360) - 180) * Math.cos(((a.lat + lat) / 2) * DEG);
  return Math.hypot(turn, a.lat - lat);
};

export function regionSpots(grid: Uint8Array, width: number, height: number): readonly RegionSpot[] {
  const degree = 360 / width;
  const room = clearance(grid, width, height);
  const candidates: { readonly cell: number; readonly score: number }[] = [];
  room.forEach((value, cell) => {
    const score = value * degree * Math.max(0.35, Math.cos((90 - (Math.floor(cell / width) + 0.5) * degree) * DEG));
    if (score >= SMALLEST) candidates.push({ cell, score });
  });
  candidates.sort((a, b) => b.score - a.score || a.cell - b.cell);
  const spots: RegionSpot[] = [];
  for (const { cell } of candidates) {
    if (spots.length >= MOST) break;
    const value = grid[cell] ?? 0;
    const lat = 90 - (Math.floor(cell / width) + 0.5) * degree;
    const [left, right] = reach(grid, width, cell);
    const lon = ((cell % width) + 0.5 + (right - left) / 2) * degree - 180;
    if (spots.some((spot) => spot.value === value && separation(spot, lon, lat) < APART)) continue;
    spots.push({ value, lon, lat, span: (left + right + 1) * degree * Math.cos(lat * DEG) * FILL });
  }
  return spots;
}
