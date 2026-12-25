"use client";

import { useEffect, useState } from "react";
import { useCompact } from "@/components/ui/useMediaQuery";
import { useT } from "@/i18n/I18nProvider";
import { useAtlasStore } from "@/store/useAtlasStore";
import { useChronosStore } from "@/store/useChronosStore";

const SETTLE_MS = 2500;
const KEY = "chronos.hint.seen";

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
  const panelOpen = useAtlasStore((state) => state.panel !== "none");
  const [open, setOpen] = useState(() => !wasSeen());

  useEffect(() => {
    if (!open) return;
    const mounted = performance.now();
    const finish = () => {
      if (performance.now() - mounted < SETTLE_MS) return;
      remember();
      setOpen(false);
    };
    const unsubscribeStory = useChronosStore.subscribe((state, previous) => {
      if (state.stepIndex !== previous.stepIndex || state.selection !== previous.selection || state.figureId !== previous.figureId) finish();
    });
    const unsubscribeAtlas = useAtlasStore.subscribe((state, previous) => {
      if (state.place !== previous.place || state.worldEventId !== previous.worldEventId) finish();
    });
    return () => {
      unsubscribeStory();
      unsubscribeAtlas();
    };
  }, [open]);

  if (!open || !loaded || panelOpen) return null;
  const last = mode === "atlas" ? "hint.atlas" : compact ? "hint.swipe" : "hint.arrows";
  const dismiss = () => {
    remember();
    setOpen(false);
  };
  return (
    <div className="pointer-events-none absolute inset-x-3 top-[72px] z-10 flex justify-center md:left-[29rem] md:right-5 md:top-[84px]">
      <div className="fade-rise panel pointer-events-auto flex max-w-xl items-center gap-4 rounded-2xl py-2 pl-5 pr-2 text-[14px] leading-snug text-ink">
        <p className="flex-1 text-pretty">
          {t(compact ? "hint.touch" : "hint.mouse")} {t(last)}
        </p>
        <button type="button" onClick={dismiss} className="min-h-11 shrink-0 rounded-[3px] px-4 font-semibold text-ochre-soft transition hover:bg-ink/10">
          {t("hint.done")}
        </button>
      </div>
    </div>
  );
}
