export type GestureKind = "turn" | "zoom" | "press" | "dive";

const HAND = "M-3 14c-5-4-8-9-10-13-1-3 2-5 4-3l5 5V-15c0-4 6-4 6 0V-4c1-3 6-3 6 0v2c1-3 5-2 5 1v2c1-2 5-1 5 1v7c0 8-4 14-11 14-5 0-7-3-10-9Z";
const ZOOM_ARROWS = "M-34 0h-26m0 0 9-8m-9 8 9 8M34 0h26m0 0-9-8m9 8-9 8";

function Glyph({ kind }: { readonly kind: GestureKind }) {
  if (kind === "turn") {
    return (
      <>
        <path opacity={0.55} strokeDasharray="1 8" d="M-84-26Q0-52 84-26" />
        <path opacity={0.55} d="m-76-36-9 10 12 6" />
        <g className="gesture-drag">
          <path fill="rgb(28 20 10 / 0.85)" d={HAND} />
        </g>
      </>
    );
  }
  if (kind === "zoom") {
    return (
      <>
        <circle r={20} opacity={0.85} />
        <path d="M-8 0H8M0-8V8" />
        <path className="gesture-zoom" d={ZOOM_ARROWS} />
      </>
    );
  }
  if (kind === "dive") {
    return (
      <>
        <path opacity={0.55} d="M-84 34Q0 2 84 34" />
        <circle className="gesture-ring" r={30} cy={-17} cx={-4} />
        <circle className="gesture-ring gesture-ring-late" r={30} cy={-17} cx={-4} />
        <g className="gesture-press">
          <path fill="rgb(28 20 10 / 0.85)" d={HAND} />
        </g>
      </>
    );
  }
  return (
    <>
      <circle className="gesture-ring" r={30} cy={-17} cx={-4} />
      <g className="gesture-press">
        <path fill="rgb(28 20 10 / 0.85)" d={HAND} />
      </g>
    </>
  );
}

export function Gesture({ kind }: { readonly kind: GestureKind }) {
  return (
    <svg viewBox="-100 -60 200 120" aria-hidden className="gesture relative h-[120px] w-[200px]">
      <Glyph kind={kind} />
    </svg>
  );
}
