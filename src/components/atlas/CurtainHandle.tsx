"use client";

import { type KeyboardEvent, type PointerEvent, useEffect, useRef } from "react";
import { formatYear } from "@/data/campaigns/registry";
import { useT } from "@/i18n/I18nProvider";
import { centreCurtain, curtain } from "@/scene/curtain";
import { freeArea } from "@/scene/framing";
import { useAtlasStore } from "@/store/useAtlasStore";
import { useChronosStore } from "@/store/useChronosStore";

const MARGIN = 0.03;
const STEP = 0.02;

function Curtain({ year }: { readonly year: number }) {
  const t = useT();
  const root = useRef<HTMLDivElement>(null);
  const now = useChronosStore((state) => Math.round(state.year));

  const move = (fraction: number) => {
    const { left, right } = freeArea(window.innerWidth);
    curtain.fraction = Math.min(1 - right / window.innerWidth - MARGIN, Math.max(left / window.innerWidth + MARGIN, fraction));
    const node = root.current;
    if (!node) return;
    node.style.left = `${curtain.fraction * 100}%`;
    node.querySelector("[role=slider]")?.setAttribute("aria-valuenow", String(Math.round(curtain.fraction * 100)));
  };

  useEffect(() => {
    const settle = () => {
      centreCurtain();
      move(curtain.fraction);
    };
    settle();
    window.addEventListener("resize", settle);
    return () => window.removeEventListener("resize", settle);
  }, []);

  const drag = (event: PointerEvent<HTMLDivElement>) => {
    if (event.currentTarget.hasPointerCapture(event.pointerId)) move(event.clientX / window.innerWidth);
  };
  const nudge = (event: KeyboardEvent) => {
    const direction = event.key === "ArrowLeft" ? -1 : event.key === "ArrowRight" ? 1 : 0;
    if (!direction) return;
    event.preventDefault();
    event.stopPropagation();
    move(curtain.fraction + direction * STEP);
  };

  return (
    <div ref={root} className="fade-rise pointer-events-none absolute bottom-[102px] top-[72px] z-[6] w-0">
      <div aria-hidden className="absolute inset-y-0 -left-px w-[2px] bg-[linear-gradient(180deg,transparent,#e8d0a0_18%,#e8d0a0_82%,transparent)] shadow-[0_0_14px_rgb(0_0_0/0.6)]" />
      <span data-hud-zone className="map-tag absolute right-3.5 top-3 whitespace-nowrap text-[17px] tabular-nums">{formatYear(year)}</span>
      <span data-hud-zone className="map-tag absolute left-3.5 top-3 whitespace-nowrap text-[17px] tabular-nums">{formatYear(now)}</span>
      <div
        role="slider"
        tabIndex={0}
        aria-label={t("curtain.label")}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={50}
        onKeyDown={nudge}
        onPointerDown={(event) => event.currentTarget.setPointerCapture(event.pointerId)}
        onPointerMove={drag}
        className="pointer-events-auto absolute left-0 top-1/2 grid size-12 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize touch-none place-items-center rounded-full border border-[#8a6a35] bg-[linear-gradient(180deg,#ecd7ab,#c39a5c)] text-[#20160a] shadow-[0_4px_16px_rgb(0_0_0/0.5)]"
      >
        <svg viewBox="0 0 24 24" className="size-6 fill-none stroke-current [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:1.8]" aria-hidden>
          <path d="M9 7l-5 5 5 5M15 7l5 5-5 5" />
        </svg>
      </div>
    </div>
  );
}

export function CurtainHandle() {
  const year = useAtlasStore((state) => state.compareYear);
  return year === null ? null : <Curtain year={year} />;
}
