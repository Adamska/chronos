const FAR = 1e12;

function transform(source: Float64Array, length: number, result: Float64Array, hull: Int32Array, bounds: Float64Array): void {
  let last = 0;
  hull[0] = 0;
  bounds[0] = -FAR;
  bounds[1] = FAR;
  for (let q = 1; q < length; q += 1) {
    let crossing = 0;
    do {
      const v = hull[last]!;
      crossing = (source[q]! + q * q - (source[v]! + v * v)) / (2 * q - 2 * v);
    } while (crossing <= bounds[last]! && --last > -1);
    last += 1;
    hull[last] = q;
    bounds[last] = crossing;
    bounds[last + 1] = FAR;
  }
  last = 0;
  for (let q = 0; q < length; q += 1) {
    while (bounds[last + 1]! < q) last += 1;
    const offset = q - hull[last]!;
    result[q] = offset * offset + source[hull[last]!]!;
  }
}

function squaredDistance(grid: Float32Array, width: number, height: number): void {
  const size = Math.max(width, height);
  const line = new Float64Array(size);
  const result = new Float64Array(size);
  const hull = new Int32Array(size);
  const bounds = new Float64Array(size + 1);
  for (let x = 0; x < width; x += 1) {
    for (let y = 0; y < height; y += 1) line[y] = grid[y * width + x]!;
    transform(line, height, result, hull, bounds);
    for (let y = 0; y < height; y += 1) grid[y * width + x] = result[y]!;
  }
  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) line[x] = grid[y * width + x]!;
    transform(line, width, result, hull, bounds);
    for (let x = 0; x < width; x += 1) grid[y * width + x] = result[x]!;
  }
}

export function signedDistance(mask: Uint8Array, width: number, height: number, range: number): Uint8Array {
  const outside = new Float32Array(mask.length);
  const inside = new Float32Array(mask.length);
  for (let i = 0; i < mask.length; i += 1) {
    const coverage = mask[i]! / 255;
    outside[i] = coverage === 1 ? 0 : coverage === 0 ? 1e9 : Math.max(0, 0.5 - coverage) ** 2;
    inside[i] = coverage === 0 ? 0 : coverage === 1 ? 1e9 : Math.max(0, coverage - 0.5) ** 2;
  }
  squaredDistance(outside, width, height);
  squaredDistance(inside, width, height);
  const field = new Uint8Array(mask.length);
  for (let i = 0; i < mask.length; i += 1) {
    const distance = Math.sqrt(inside[i]!) - Math.sqrt(outside[i]!);
    field[i] = Math.round(Math.min(1, Math.max(0, distance / (2 * range) + 0.5)) * 255);
  }
  return field;
}
