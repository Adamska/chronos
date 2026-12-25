"use client";

import { type CSSProperties, type PointerEvent, type ReactNode, type TouchEvent, useEffect, useRef, useState } from "react";
import { useOverscrollSteps } from "@/components/story/useWheelSteps";
import { useCompact } from "@/components/ui/useMediaQuery";
import { useT } from "@/i18n/I18nProvider";
import { useSheetStore } from "@/scene/framing";

export type Detent = "peek" | "half" | "full";

const ORDER: readonly Detent[] = ["peek", "half", "full"];
const SWIPE_PX = 56;
const FLICK = 0.5;

function heightOf(detent: Detent, peek: number): number {
  const viewport = typeof window === "undefined" ? 800 : window.innerHeight;
  if (detent === "peek") return Math.min(peek, viewport * 0.4);
  return Math.round(viewport * (detent === "half" ? 0.44 : 0.86));
}

interface SheetProps {
  readonly label: string;
  readonly peek?: number;
  readonly initial?: Detent;
  readonly header?: ReactNode;
  readonly footer?: ReactNode;
  readonly children: ReactNode;
  readonly onSwipe?: (direction: 1 | -1) => void;
  readonly onDismiss?: () => void;
  readonly live?: boolean;
}

export function Sheet({ label, peek = 190, initial = "half", header, footer, children, onSwipe, onDismiss, live }: SheetProps) {
  const t = useT();
  const compact = useCompact();
  const [detent, setDetent] = useState<Detent>(initial);
  const root = useRef<HTMLElement>(null);
  const body = useOverscrollSteps(onSwipe);
  const drag = useRef({ y: 0, height: 0, time: 0, moved: false });
  const touch = useRef({ x: 0, y: 0 });
  const setHeight = useSheetStore((state) => state.setHeight);

  useEffect(() => {
    if (!compact) return;
    setHeight(heightOf(detent === "full" ? "half" : detent, peek));
    return () => setHeight(0);
  }, [compact, detent, peek, setHeight]);

  const start = (event: PointerEvent<HTMLElement>) => {
    if (!compact) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    drag.current = { y: event.clientY, height: heightOf(detent, peek), time: performance.now(), moved: false };
    root.current?.setAttribute("data-dragging", "true");
  };
  const move = (event: PointerEvent<HTMLElement>) => {
    if (!compact || !event.currentTarget.hasPointerCapture(event.pointerId)) return;
    const travel = drag.current.y - event.clientY;
    if (Math.abs(travel) > 5) drag.current.moved = true;
    root.current?.style.setProperty("--sheet-height", `${Math.max(90, drag.current.height + travel)}px`);
  };
  const settle = (next: Detent) => {
    root.current?.removeAttribute("data-dragging");
    root.current?.style.setProperty("--sheet-height", `${heightOf(next, peek)}px`);
    setDetent(next);
  };
  const end = (event: PointerEvent<HTMLElement>) => {
    if (!compact || !root.current?.hasAttribute("data-dragging")) return;
    const index = ORDER.indexOf(detent);
    if (!drag.current.moved) {
      settle(detent === "half" ? "full" : "half");
      return;
    }
    const travel = drag.current.y - event.clientY;
    const speed = travel / Math.max(1, performance.now() - drag.current.time);
    if (speed < -FLICK && index === 0 && onDismiss) {
      onDismiss();
      return;
    }
    if (Math.abs(speed) > FLICK) {
      settle(ORDER[Math.min(2, Math.max(0, index + Math.sign(speed)))] ?? detent);
      return;
    }
    const height = drag.current.height + travel;
    settle(ORDER.reduce((best, entry) => (Math.abs(heightOf(entry, peek) - height) < Math.abs(heightOf(best, peek) - height) ? entry : best), detent));
  };
  const touchStart = (event: TouchEvent) => {
    const point = event.touches[0];
    if (point) touch.current = { x: point.clientX, y: point.clientY };
  };
  const touchEnd = (event: TouchEvent) => {
    const point = event.changedTouches[0];
    if (!point || !onSwipe) return;
    const dx = point.clientX - touch.current.x;
    const dy = point.clientY - touch.current.y;
    if (Math.abs(dx) > SWIPE_PX && Math.abs(dx) > Math.abs(dy) * 2) onSwipe(dx < 0 ? 1 : -1);
  };

  return (
    <section
      ref={root}
      data-hud-zone
      data-hud-fade
      data-detent={detent}
      aria-label={label}
      aria-live={live ? "polite" : undefined}
      style={{ "--sheet-height": compact ? `${heightOf(detent, peek)}px` : "auto" } as CSSProperties}
      className="sheet panel pointer-events-auto flex min-h-0 max-h-full w-full flex-col overflow-hidden rounded-t-[6px] narrow:border-x-0 narrow:border-b-0 wide:rounded-[4px]"
    >
      <button
        type="button"
        aria-label={t("sheet.resize")}
        aria-expanded={detent !== "peek"}
        onPointerDown={start}
        onPointerMove={move}
        onPointerUp={end}
        onPointerCancel={() => settle(detent)}
        onKeyDown={(event) => event.key === "Enter" && settle(detent === "full" ? "half" : "full")}
        className="grid h-6 w-full shrink-0 touch-none place-items-center wide:hidden"
      >
        <span className="h-1 w-10 rounded-full bg-ink/30" />
      </button>
      {header}
      <div ref={body} className="scrollbar-quiet min-h-0 flex-1 overflow-y-auto overscroll-contain" onTouchStart={touchStart} onTouchEnd={touchEnd}>
        {children}
      </div>
      {footer}
    </section>
  );
}
