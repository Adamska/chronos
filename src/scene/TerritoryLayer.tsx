"use client";

import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import type { Group } from "three";
import { type BorderAtlas, loadStoryBorders } from "@/geo/territoryClient";
import { storyOf } from "@/data/story";
import { coastUniform } from "@/scene/sharedTextures";
import { storyFocus } from "@/scene/storyFocus";
import { easeToward } from "@/scene/temporal";
import { type TerritoryVisual, buildTerritory, morphTerritory, releaseTerritory } from "@/scene/territoryVisual";
import { revealFactor } from "@/scene/transition";
import { useAtlasStore } from "@/store/useAtlasStore";
import { useChronosStore } from "@/store/useChronosStore";

const UNTRACED: BorderAtlas = new Map();

export function TerritoryLayer() {
  const campaign = useChronosStore((state) => state.campaign);
  const group = useRef<Group>(null);
  const atlas = useRef<BorderAtlas | null>(null);
  const visuals = useMemo(() => new Map<string, TerritoryVisual>(), []);

  useEffect(() => {
    const root = group.current;
    let current = true;
    atlas.current = null;
    if (campaign && campaign.territories.length > 0) {
      const drawn = campaign.source === "thread" || campaign.source === "journey";
      void (drawn ? Promise.resolve(UNTRACED) : loadStoryBorders(campaign.id)).then((borders) => {
        if (current) atlas.current = borders;
      });
    }
    return () => {
      current = false;
      visuals.forEach((visual) => {
        root?.remove(visual.mesh);
        releaseTerritory(visual);
      });
      visuals.clear();
    };
  }, [campaign, visuals]);

  useFrame((_, delta) => {
    if (!campaign || !coastUniform.value || !atlas.current) return;
    const focus = storyFocus();
    const year = storyOf(campaign).steps[useChronosStore.getState().stepIndex]?.year ?? campaign.startYear;
    const muted = useAtlasStore.getState().storyBorders ? 0.45 : 1;
    for (const zone of campaign.territories) {
      const active = focus.territories.has(zone.id);
      let visual = visuals.get(zone.id);
      if (!visual) {
        if (!active) continue;
        visual = buildTerritory(zone, atlas.current.get(zone.id) ?? null, year);
        visuals.set(zone.id, visual);
        group.current?.add(visual.mesh);
      }
      const { uOpacity, uGrowth } = visual.mesh.material.uniforms;
      if (!uOpacity || !uGrowth) continue;
      const target = active ? revealFactor() : 0;
      uOpacity.value = easeToward(uOpacity.value as number, target * muted, delta, active ? 6 : 3);
      uGrowth.value = active ? easeToward(uGrowth.value as number, target, delta, 1.9) : (uOpacity.value as number) < 0.01 ? 0 : uGrowth.value;
      visual.mesh.visible = (uOpacity.value as number) > 0.005;
      if (active) morphTerritory(visual, year, delta);
    }
  });

  return <group ref={group} />;
}
