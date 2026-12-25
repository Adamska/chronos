type Stored = readonly [end: number, sizes: readonly number[], stories?: readonly string[]];

export interface PolityProfile {
  readonly start: number;
  readonly end: number;
  readonly points: readonly (readonly [year: number, thousandsOfKm: number])[];
  readonly peak: readonly [year: number, thousandsOfKm: number];
  readonly stories: readonly string[];
}

const URL = "/data/polities.json";
let profiles: Promise<Readonly<Record<string, Stored>>> | null = null;

function load(): Promise<Readonly<Record<string, Stored>>> {
  profiles ??= fetch(URL)
    .then((response) => (response.ok ? (response.json() as Promise<Record<string, Stored>>) : {}))
    .catch(() => {
      profiles = null;
      return {};
    });
  return profiles;
}

export function expandProfile([end, sizes, stories]: Stored): PolityProfile {
  const points = Array.from({ length: sizes.length / 2 }, (_, index) => [sizes[index * 2] ?? 0, sizes[index * 2 + 1] ?? 0] as const);
  const peak = points.reduce((best, point) => (point[1] > best[1] ? point : best), points[0] ?? ([0, 0] as const));
  return { start: points[0]?.[0] ?? end, end, points, peak, stories: stories ?? [] };
}

export async function polityProfile(name: string): Promise<PolityProfile | null> {
  const stored = (await load())[name];
  return stored ? expandProfile(stored) : null;
}

export function areaPath({ start, end, points, peak }: PolityProfile, width: number, height: number): string {
  const x = (year: number) => (((year - start) / Math.max(1, end - start)) * width).toFixed(1);
  const y = (area: number) => (height - (area / Math.max(1, peak[1])) * height).toFixed(1);
  const steps = points.map(([year, area], index) => `${index === 0 ? `M${x(year)} ${y(area)}` : `H${x(year)}V${y(area)}`}`);
  return `${steps.join("")}H${width}`;
}
