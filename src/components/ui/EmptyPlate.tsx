import type { ReactNode } from "react";
import { Flourish } from "@/components/ui/Engraving";

const POINTS = Array.from({ length: 8 }, (_, index) => index * 45);

function BrokenCompass() {
  return (
    <svg viewBox="-60 -60 120 120" aria-hidden className="engraved size-24">
      <circle r={52} strokeDasharray="46 9 80 14 60 6 40 20" />
      <circle r={46} opacity={0.5} strokeDasharray="1 5" />
      {POINTS.map((angle) => (
        <path key={angle} pathLength={1} transform={`rotate(${angle})`} d={angle % 90 === 0 ? "M0-42 6-8 0 0-6-8ZM0-42V0" : "M0-28 4-7 0 0-4-7Z"} />
      ))}
    </svg>
  );
}

export function EmptyPlate({ title, body, children }: { readonly title: string; readonly body: string; readonly children?: ReactNode }) {
  return (
    <div role="status" className="mx-auto flex max-w-sm flex-col items-center px-6 py-10 text-center">
      <BrokenCompass />
      <p className="mt-5 text-balance font-display text-[25px] font-medium leading-tight text-ink">{title}</p>
      <Flourish className="mt-3 h-4 w-44" />
      <p className="mt-3 text-pretty font-serif text-[17px] leading-snug text-ink/85">{body}</p>
      {children}
    </div>
  );
}
