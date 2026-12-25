"use client";

import { useEffect } from "react";
import { Minstrel } from "@/audio/minstrel";
import { modeFor } from "@/audio/modes";
import { listeningPoint } from "@/components/atlas/listening";
import { useAtlasStore } from "@/store/useAtlasStore";
import { useChronosStore } from "@/store/useChronosStore";

const currentMode = () => {
  const { region, year } = listeningPoint();
  return modeFor(region, year);
};

export function PeriodMusic() {
  const enabled = useAtlasStore((state) => state.music);

  useEffect(() => {
    if (!enabled || typeof AudioContext === "undefined") return;
    const minstrel = new Minstrel(currentMode());
    void minstrel.resume();
    minstrel.duck(useAtlasStore.getState().narration);
    const unsubscribeAtlas = useAtlasStore.subscribe((state, previous) => {
      if (state.narration !== previous.narration) minstrel.duck(state.narration);
      if (state.place !== previous.place) minstrel.tune(currentMode());
    });
    const unsubscribeChronos = useChronosStore.subscribe((state, previous) => {
      if (state.stepIndex !== previous.stepIndex || state.campaign !== previous.campaign || state.mode !== previous.mode) minstrel.tune(currentMode());
    });
    const hush = () => void (document.hidden ? minstrel.pause() : minstrel.resume());
    document.addEventListener("visibilitychange", hush);
    return () => {
      document.removeEventListener("visibilitychange", hush);
      unsubscribeAtlas();
      unsubscribeChronos();
      minstrel.dispose();
    };
  }, [enabled]);

  return null;
}
