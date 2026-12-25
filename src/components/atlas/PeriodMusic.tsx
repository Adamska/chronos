"use client";

import { useEffect } from "react";
import { Minstrel } from "@/audio/minstrel";
import { modeFor } from "@/audio/modes";
import { listeningPoint } from "@/components/atlas/listening";
import { solemnStep } from "@/data/solemnStep";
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
    const settle = () => void (document.hidden || solemnStep() ? minstrel.pause() : minstrel.resume());
    settle();
    const unsubscribeAtlas = useAtlasStore.subscribe((state, previous) => {
      if (state.place !== previous.place) minstrel.tune(currentMode());
    });
    const unsubscribeChronos = useChronosStore.subscribe((state, previous) => {
      if (state.stepIndex !== previous.stepIndex || state.campaign !== previous.campaign || state.mode !== previous.mode) {
        minstrel.tune(currentMode());
        settle();
      }
    });
    document.addEventListener("visibilitychange", settle);
    return () => {
      document.removeEventListener("visibilitychange", settle);
      unsubscribeAtlas();
      unsubscribeChronos();
      minstrel.dispose();
    };
  }, [enabled]);

  return null;
}
