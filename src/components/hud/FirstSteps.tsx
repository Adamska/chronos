"use client";

import { useEffect, useState } from "react";
import { Gesture, type GestureKind } from "@/components/hud/Gesture";
import { useCompact } from "@/components/ui/useMediaQuery";
import { useT } from "@/i18n/I18nProvider";
import type { MessageKey } from "@/i18n/dictionaries";
import { useAtlasStore } from "@/store/useAtlasStore";
import { useChronosStore } from "@/store/useChronosStore";

const KEY = "chronos.hint.seen";
const START_MS = 3600;
const EACH_MS = 5200;
const SEQUENCE: readonly GestureKind[] = ["turn", "zoom", "dive", "press"];

function wasSeen(): boolean {
  try {
    return window.localStorage.getItem(KEY) === "1";
  } catch {
    return true;
  }
}

function remember(): void {
  try {
    window.localStorage.setItem(KEY, "1");
  } catch {
    return;
  }
}

export function FirstSteps() {
  const t = useT();
  const compact = useCompact();
  const mode = useChronosStore((state) => state.mode);
  const loaded = useChronosStore((state) => state.campaign !== null);
  const busy = useAtlasStore((state) => state.panel !== "none");
  const selected = useChronosStore((state) => state.selection !== null || state.figureId !== null);
  const [position, setPosition] = useState(() => (wasSeen() ? SEQUENCE.length : -1));
  const running = position < SEQUENCE.length && loaded && !busy && !selected;

  useEffect(() => {
    if (!running) return;
    const advance = () => setPosition((current) => current + 1);
    const timer = window.setTimeout(advance, position < 0 ? START_MS : EACH_MS);
    const skip = (event: Event) => {
      if (position >= 0 && event.target instanceof HTMLCanvasElement) advance();
    };
    window.addEventListener("wheel", skip, { passive: true, once: true });
    window.addEventListener("pointerup", skip);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("wheel", skip);
      window.removeEventListener("pointerup", skip);
    };
  }, [running, position]);

  useEffect(() => {
    if (position >= SEQUENCE.length - 1) remember();
  }, [position]);

  const kind = SEQUENCE[position];
  if (!running || !kind) return null;
  const captions: Readonly<Record<GestureKind, MessageKey>> = {
    turn: "hint.turn",
    zoom: compact ? "hint.pinch" : "hint.wheel",
    dive: "hint.dive",
    press: mode === "atlas" ? "hint.atlas" : "hint.press",
  };
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-[calc(var(--sheet-height,0px)+48dvh)] top-16 z-10 flex items-end justify-center wide:bottom-28 wide:left-[29rem]">
      <div key={kind} role="status" className="fade-rise relative flex flex-col items-center">
        <div aria-hidden className="absolute -inset-x-24 -inset-y-10 bg-[radial-gradient(closest-side,rgba(11,10,8,0.82),rgba(11,10,8,0.55)_55%,transparent)]" />
        <Gesture kind={kind} />
        <p className="relative whitespace-nowrap font-display text-[21px] font-medium text-ink">{t(captions[kind])}</p>
        <div aria-hidden className="relative mt-3 flex gap-1.5">
          {SEQUENCE.map((entry, index) => (
            <span key={entry} className={`size-1.5 rounded-full ${index === position ? "bg-ochre-soft" : "bg-ink/35"}`} />
          ))}
        </div>
      </div>
    </div>
  );
}
