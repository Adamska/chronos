import { YEAR_THUMBS } from "@/data/yearThumbs";
import type { LonLat } from "@/types/chronicle";

const WEST = -172;
const NORTH = 78;
const { columns, rows, ratio, years } = YEAR_THUMBS;

export function yearThumbStyle(year: number): React.CSSProperties {
  const index = Math.max(0, years.findLastIndex((entry) => entry <= year));
  return {
    aspectRatio: ratio,
    backgroundImage: "url(/maps/years.webp)",
    backgroundSize: `${columns * 100}% ${rows * 100}%`,
    backgroundPosition: `${((index % columns) / (columns - 1)) * 100}% ${(Math.floor(index / columns) / (rows - 1)) * 100}%`,
  };
}

export function Locator({ year, at }: { readonly year: number; readonly at?: LonLat }) {
  const left = at ? (((at[0] - WEST + 360) % 360) / 360) * 100 : 0;
  const top = at ? ((NORTH - at[1]) / (360 / ratio)) * 100 : 0;
  return (
    <div aria-hidden className="relative w-full overflow-hidden bg-[#1f3340]" style={yearThumbStyle(year)}>
      {at ? (
        <span className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${left}%`, top: `${Math.min(96, top)}%` }}>
          <span className="block size-3 rounded-full border-2 border-[#fff6e2] bg-vermilion shadow-[0_0_0_2px_rgb(20_12_4/0.8)]" />
        </span>
      ) : null}
    </div>
  );
}
