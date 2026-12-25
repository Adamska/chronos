"use client";

import { useEffect } from "react";
import { Ambience, type AmbienceMix } from "@/audio/ambience";
import { listeningPoint } from "@/components/atlas/listening";
import { solemnStep } from "@/data/solemnStep";
import { loadLandMask } from "@/geo/landMask";
import type { Region } from "@/scene/miniatures/regions";
import { isWater } from "@/scene/miniatures/route";
import { useAtlasStore } from "@/store/useAtlasStore";
import { useChronosStore } from "@/store/useChronosStore";
import type { LonLat } from "@/types/chronicle";

const BARE: ReadonlySet<Region> = new Set(["arabia", "steppe", "sahel", "persia", "egypt"]);
const RINGS = [1.5, 3.5, 6];
const BEARINGS = 12;

function waterShare(mask: Uint8Array, [lon, lat]: LonLat): number {
  let wet = 0;
  for (const ring of RINGS) {
    for (let bearing = 0; bearing < BEARINGS; bearing += 1) {
      const angle = (bearing / BEARINGS) * Math.PI * 2;
      if (isWater(mask, [lon + Math.cos(angle) * ring, lat + Math.sin(angle) * ring])) wet += 1;
    }
  }
  return wet / (RINGS.length * BEARINGS);
}

const SILENCE: AmbienceMix = { wind: 0.05, sea: 0, bells: 0, birds: 0 };

function currentMix(mask: Uint8Array | null): AmbienceMix {
  if (solemnStep()) return SILENCE;
  const atlas = useAtlasStore.getState();
  const chronos = useChronosStore.getState();
  const physical = chronos.mode === "atlas" && atlas.overlays.physical;
  const trade = chronos.mode === "atlas" ? atlas.overlays.trade : (chronos.campaign?.arcs.some((arc) => arc.layer === "trade") ?? false);
  const { at, region } = listeningPoint();
  const shore = mask ? waterShare(mask, at) : 0.4;
  const open = BARE.has(region) ? 0.16 : 0;
  return {
    wind: (physical ? 0.36 : 0.12) + open,
    sea: (physical ? 0.2 : 0.04) + shore * 0.3,
    bells: trade ? (chronos.isPlaying ? 0.85 : 0.45) : 0.08,
    birds: BARE.has(region) ? 0.05 : 0.5 * (1 - shore),
  };
}

export function AmbientSound() {
  const enabled = useAtlasStore((state) => state.ambientSound);

  useEffect(() => {
    if (!enabled || typeof AudioContext === "undefined") return;
    const ambience = new Ambience();
    void ambience.resume();
    let mask: Uint8Array | null = null;
    let live = true;
    const update = () => ambience.setMix(currentMix(mask));
    update();
    void loadLandMask().then((loaded) => {
      mask = loaded;
      if (live) update();
    });
    const unsubscribeAtlas = useAtlasStore.subscribe((state, previous) => {
      if (state.baseMap !== previous.baseMap || state.overlays !== previous.overlays) {
        update();
        ambience.cue("layer");
      }
    });
    const unsubscribeChronos = useChronosStore.subscribe((state, previous) => {
      if (state.mode !== previous.mode || state.isPlaying !== previous.isPlaying || state.campaign !== previous.campaign || state.stepIndex !== previous.stepIndex) update();
      if (solemnStep()) return;
      if (state.stepIndex !== previous.stepIndex) ambience.cue("step");
      else if (state.selection && state.selection !== previous.selection) ambience.cue("select");
    });
    return () => {
      live = false;
      unsubscribeAtlas();
      unsubscribeChronos();
      ambience.dispose();
    };
  }, [enabled]);

  return null;
}
