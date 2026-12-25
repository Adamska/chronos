import type { ReactNode } from "react";

const CORNER = "M1.5 58V17C1.5 8 8 1.5 17 1.5H58M7.5 58V22C7.5 13 13 7.5 22 7.5H58M13 34c0-13 8-21 21-21M34 13c4 0 6 3 5 6-1 2.500-4.500 2.500-5 0M13 34c0 4 3 6 6 5 2.500-1 2.500-4.500 0-5M17 17c5 1 8 4 9 9-5-1-8-4-9-9Z";
const SCROLL = "M121 10H92c-9 0-11-7.500-5-8.500 5-.5 6.500 6 1 8.500-9 4-19 4-28 1.500-7-2-10-6-6-8.500 3.500-1.500 6 2.500 3 5C48 13 20 11.500 0 10.500";

export function Flourish({ className = "" }: { readonly className?: string }) {
  return (
    <svg viewBox="0 0 260 20" aria-hidden className={`engraved ${className}`}>
      <path pathLength={1} d={SCROLL} />
      <path pathLength={1} d={SCROLL} transform="matrix(-1 0 0 1 260 0)" />
      <path className="engraved-solid" d="m130 4 5 6-5 6-5-6Z" />
    </svg>
  );
}

function Corner({ className }: { readonly className: string }) {
  return (
    <svg viewBox="0 0 58 58" aria-hidden className={`engraved size-9 shrink-0 wide:size-[58px] ${className}`}>
      <path pathLength={1} d={CORNER} />
    </svg>
  );
}

function Edge({ children, foot }: { readonly children: ReactNode; readonly foot?: boolean }) {
  const line = `h-[4.7px] min-w-3 flex-1 border-y border-ochre-soft wide:h-[7px] ${foot ? "mb-[0.4px] wide:mb-px" : "mt-[0.4px] wide:mt-px"}`;
  return (
    <div className={`flex ${foot ? "items-end" : "items-start"}`}>
      <Corner className={foot ? "-scale-y-100" : ""} />
      <span aria-hidden className={line} />
      <div className={`shrink-0 px-3 wide:px-4 ${foot ? "translate-y-1/2" : "-translate-y-1/2"}`}>{children}</div>
      <span aria-hidden className={line} />
      <Corner className={foot ? "-scale-100" : "-scale-x-100"} />
    </div>
  );
}

export function Cartouche({ plaque, children }: { readonly plaque: ReactNode; readonly children: ReactNode }) {
  return (
    <div className="cartouche relative">
      <Edge>{plaque}</Edge>
      <div className="relative -my-4 px-6 wide:-my-7 wide:px-10">
        <span aria-hidden className="absolute -bottom-3 -top-3 left-[0.4px] w-[4.7px] border-x border-ochre-soft wide:left-px wide:w-[7px] wide:-bottom-1.5 wide:-top-1.5" />
        <span aria-hidden className="absolute -bottom-3 -top-3 right-[0.4px] w-[4.7px] border-x border-ochre-soft wide:right-px wide:w-[7px] wide:-bottom-1.5 wide:-top-1.5" />
        {children}
      </div>
      <Edge foot>
        <Flourish className="h-4 w-36 wide:h-5 wide:w-56 short:w-24" />
      </Edge>
    </div>
  );
}
