export interface TerritoryStage {
  readonly years: readonly number[];
  readonly depth: number;
  readonly data: Uint8Array<ArrayBuffer>;
}

export interface TerritoryBorders {
  readonly id: string;
  readonly west: number;
  readonly south: number;
  readonly width: number;
  readonly height: number;
  readonly columns: number;
  readonly rows: number;
  readonly range: number;
  readonly stages: readonly TerritoryStage[];
}

interface ZoneHead {
  readonly id: string;
  readonly frame: readonly [number, number, number, number];
  readonly size: readonly [number, number];
  readonly range: number;
  readonly stages: readonly { readonly years: readonly number[]; readonly depth: number }[];
}

export type BorderAtlas = ReadonlyMap<string, TerritoryBorders>;

const EMPTY: BorderAtlas = new Map();
const cache = new Map<string, Promise<BorderAtlas>>();

function decode(buffer: ArrayBuffer): BorderAtlas {
  const length = new DataView(buffer).getUint32(0, true);
  const zones = JSON.parse(new TextDecoder().decode(new Uint8Array(buffer, 4, length))) as readonly ZoneHead[];
  let offset = 4 + length;
  return new Map(
    zones.map(({ id, frame, size, range, stages }) => {
      const [columns, rows] = size;
      const decoded = stages.map(({ years, depth }) => {
        const data = new Uint8Array(buffer, offset, columns * rows);
        offset += columns * rows;
        for (let index = 0; index < data.length; index += 1) if (index % columns > 0) data[index] = ((data[index] ?? 0) + (data[index - 1] ?? 0)) & 255;
        return { years, depth, data };
      });
      return [id, { id, west: frame[0], south: frame[1], width: frame[2], height: frame[3], columns, rows, range, stages: decoded }];
    }),
  );
}

async function fetchBorders(campaignId: string): Promise<BorderAtlas> {
  const response = await fetch(`/data/territories/${campaignId}.bin`);
  if (response.status === 404) return EMPTY;
  if (!response.ok || !response.body) throw new Error(`Borders answered ${response.status}`);
  return decode(await new Response(response.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());
}

export function loadStoryBorders(campaignId: string): Promise<BorderAtlas> {
  const known = cache.get(campaignId);
  if (known) return known;
  const pending = fetchBorders(campaignId).catch((error: unknown) => {
    console.error("Story borders failed to load", error);
    cache.delete(campaignId);
    return EMPTY;
  });
  cache.set(campaignId, pending);
  return pending;
}

export function stageAt(borders: TerritoryBorders, year: number): number {
  const rounded = Math.round(year);
  let best = 0;
  borders.stages.forEach((stage, index) => {
    if ((stage.years[0] ?? Infinity) <= rounded) best = index;
  });
  return best;
}
