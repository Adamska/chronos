export type Vision = "normal" | "deutan" | "protan";

type Triple = readonly [number, number, number];

const MATRICES: Readonly<Record<Exclude<Vision, "normal">, readonly [Triple, Triple, Triple]>> = {
  deutan: [
    [0.367322, 0.860646, -0.227968],
    [0.280085, 0.672501, 0.047413],
    [-0.01182, 0.04294, 0.968881],
  ],
  protan: [
    [0.152286, 1.052583, -0.204868],
    [0.114503, 0.786281, 0.099216],
    [-0.003882, -0.048116, 1.051998],
  ],
};

const linear = (value: number): number => (value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4);

export function toOklab(hex: string, vision: Vision = "normal"): Triple {
  const channel = (at: number) => linear(Number.parseInt(hex.slice(at, at + 2), 16) / 255);
  const source: Triple = [channel(1), channel(3), channel(5)];
  const mix = (row: Triple) => Math.min(1, Math.max(0, row[0] * source[0] + row[1] * source[1] + row[2] * source[2]));
  const matrix = vision === "normal" ? null : MATRICES[vision];
  const [r, g, b] = matrix ? [mix(matrix[0]), mix(matrix[1]), mix(matrix[2])] : source;
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  return [0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s, 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s, 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s];
}

export function colorDistance(a: string, b: string, vision: Vision = "normal"): number {
  const [first, second] = [toOklab(a, vision), toOklab(b, vision)];
  return Math.hypot(first[0] - second[0], first[1] - second[1], first[2] - second[2]) * 100;
}

export function closestPair(colors: readonly string[], vision: Vision): { readonly distance: number; readonly pair: readonly [string, string] } {
  let best = { distance: Number.POSITIVE_INFINITY, pair: ["", ""] as readonly [string, string] };
  colors.forEach((a, index) =>
    colors.slice(index + 1).forEach((b) => {
      const distance = colorDistance(a, b, vision);
      if (distance < best.distance) best = { distance, pair: [a, b] };
    }),
  );
  return best;
}
