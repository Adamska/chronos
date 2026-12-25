"use client";

import { useEffect } from "react";
import { Ambience, type AmbienceMix } from "@/audio/ambience";
import { useAtlasStore } from "@/store/useAtlasStore";
import { useChronosStore } from "@/store/useChronosStore";

function currentMix(): AmbienceMix {
  const atlas = useAtlasStore.getState();
  const chronos = useChronosStore.getState();
  const physical = chronos.mode === "atlas" && atlas.overlays.physical;
  const trade = chronos.mode === "atlas" ? atlas.overlays.trade : (chronos.campaign?.arcs.some((arc) => arc.layer === "trade") ?? false);
  return {
    wind: physical ? 0.38 : 0.16,
    sea: physical ? 0.3 : 0.14,
    bells: trade ? (chronos.isPlaying ? 0.85 : 0.45) : 0.08,
  };
}

export function AmbientSound() {
  const enabled = useAtlasStore((state) => state.ambientSound);

  useEffect(() => {
    if (!enabled || typeof AudioContext === "undefined") return;
    const ambience = new Ambience();
    void ambience.resume();
    ambience.setMix(currentMix());
    const update = () => ambience.setMix(currentMix());
    ambience.duck(useAtlasStore.getState().narration);
    const unsubscribeAtlas = useAtlasStore.subscribe((state, previous) => {
      if (state.narration !== previous.narration) ambience.duck(state.narration);
      if (state.baseMap !== previous.baseMap || state.overlays !== previous.overlays) {
        update();
        ambience.cue("layer");
      }
    });
    const unsubscribeChronos = useChronosStore.subscribe((state, previous) => {
      if (state.mode !== previous.mode || state.isPlaying !== previous.isPlaying || state.campaign !== previous.campaign) update();
      if (state.stepIndex !== previous.stepIndex) ambience.cue("step");
      else if (state.selection && state.selection !== previous.selection) ambience.cue("select");
    });
    return () => {
      unsubscribeAtlas();
      unsubscribeChronos();
      ambience.dispose();
    };
  }, [enabled]);

  return null;
}
