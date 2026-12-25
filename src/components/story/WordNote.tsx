"use client";

import { useId, useState } from "react";
import { createPortal } from "react-dom";

const WIDTH = 280;
const MARGIN = 12;

export function WordNote({ text, note }: { readonly text: string; readonly note: string }) {
  const id = useId();
  const [spot, setSpot] = useState<{ readonly left: number; readonly bottom: number } | null>(null);
  const show = (target: HTMLElement) => {
    const box = target.getBoundingClientRect();
    setSpot({ left: Math.min(window.innerWidth - WIDTH - MARGIN, Math.max(MARGIN, box.left - 14)), bottom: window.innerHeight - box.top + 8 });
  };
  const hide = () => setSpot(null);
  return (
    <>
      <button
        type="button"
        className="word-note inline cursor-help text-left"
        aria-describedby={spot ? id : undefined}
        onPointerEnter={(event) => show(event.currentTarget)}
        onPointerLeave={hide}
        onFocus={(event) => show(event.currentTarget)}
        onBlur={hide}
        onClick={(event) => show(event.currentTarget)}
        onKeyDown={(event) => event.key === "Escape" && hide()}
      >
        {text}
      </button>
      {spot
        ? createPortal(
            <span id={id} role="tooltip" className="panel fade-rise pointer-events-none fixed z-50 rounded-[3px] px-4 py-3 font-serif text-[15px] leading-snug text-ink" style={{ ...spot, width: WIDTH }}>
              {note}
            </span>,
            document.body,
          )
        : null}
    </>
  );
}
