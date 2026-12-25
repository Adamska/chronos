"use client";

import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useState } from "react";
import { Matrix4, type PerspectiveCamera } from "three";
import { type WorldData, loadWorldData } from "@/data/worldLayer";
import { loadLandMask } from "@/geo/landMask";
import { getActiveLocale } from "@/i18n/config";
import { hoveredMarker } from "@/scene/markerRegistry";
import { type Batch, ModelBatch, addToBatch, flushBatch, resetBatch } from "@/scene/miniatures/ModelBatch";
import { type Actor, conceal, resetStaging, stage } from "@/scene/miniatures/actor";
import { cityActors, creatureActors, trafficActors } from "@/scene/miniatures/ambientActors";
import { createMiniatureMaterials } from "@/scene/miniatures/materials";
import { MODEL_SCALE, type ModelId, zoomGrowth } from "@/scene/miniatures/models";
import { SETTLED_AGE, compose, createPose, locate } from "@/scene/miniatures/pose";
import { storyActors } from "@/scene/miniatures/storyActors";
import { createWakes } from "@/scene/miniatures/wake";
import { wandererActors } from "@/scene/miniatures/wanderers";
import { useQuality } from "@/scene/quality";
import { easeToward } from "@/scene/temporal";
import { useAtlasStore } from "@/store/useAtlasStore";
import { useChronosStore } from "@/store/useChronosStore";

const YEAR_BUCKET = 20;
const LANDING_YEAR = 1400;
const AMBIENT_REACH = 4;
const LANDING_REACH = 9;
const MAX_STAGED = 64;
const SKETCH_SIZE = 0.86;
const matrix = new Matrix4();
const pose = createPose();

function useCast(): readonly Actor[] {
  const campaign = useChronosStore((state) => state.campaign);
  const story = useChronosStore((state) => state.mode === "story");
  const stepIndex = useChronosStore((state) => state.stepIndex);
  const landing = useAtlasStore((state) => state.landingOpen);
  const present = useChronosStore((state) => Math.round(state.year / YEAR_BUCKET) * YEAR_BUCKET);
  const bucket = landing ? LANDING_YEAR : present;
  const { life } = useQuality();
  const [mask, setMask] = useState<Uint8Array | null>(null);
  const [world, setWorld] = useState<WorldData | null>(null);

  useEffect(() => {
    let live = true;
    void loadLandMask().then((loaded) => live && setMask(loaded));
    void loadWorldData(getActiveLocale()).then((loaded) => live && setWorld(loaded));
    return () => {
      live = false;
    };
  }, []);

  const main = useMemo(() => (campaign && story && !landing && mask ? storyActors(campaign, stepIndex, mask) : []), [campaign, story, landing, stepIndex, mask]);
  const ambient = useMemo(() => [...cityActors(bucket, life), ...creatureActors(bucket)], [bucket, life]);
  const traffic = useMemo(() => (world && mask ? trafficActors(world.arcs, bucket, mask, life) : []), [world, mask, bucket, life]);
  const wanderers = useMemo(() => (mask ? wandererActors(bucket, mask, life) : []), [mask, bucket, life]);
  return useMemo(() => [...main, ...ambient, ...traffic, ...wanderers].sort((a, b) => b.priority - a.priority), [main, ambient, traffic, wanderers]);
}

export function MiniatureStage() {
  const actors = useCast();
  const models = useMemo(() => [...new Set(actors.flatMap((actor) => actor.puppets.map((puppet) => puppet.model)))].sort(), [actors]);
  const materials = useMemo(() => createMiniatureMaterials(), []);
  const wakes = useMemo(() => createWakes(materials.clock), [materials]);
  const { detail } = useQuality();
  const batches = useMemo(() => new Map<ModelId, Batch>(), []);
  const shown = useMemo(() => new Map<string, number>(), []);
  const raised = useMemo(() => new Map<string, number>(), []);
  const entered = useMemo(() => new Map<string, number>(), []);
  const occupied = useMemo(() => new Float32Array(MAX_STAGED * 4), []);

  useEffect(
    () => () => {
      materials.inked.dispose();
      materials.plain.dispose();
      materials.shadow.dispose();
    },
    [materials],
  );
  useEffect(() => () => wakes.dispose(), [wakes]);

  useFrame(({ camera, size, gl }, delta) => {
    const { reducedMotion, stillFigures, landingOpen, compareYear } = useAtlasStore.getState();
    const still = reducedMotion || stillFigures;
    if (!still) materials.clock.value += Math.min(delta, 0.1);
    const time = materials.clock.value;
    const { ratio, resolution } = materials;
    ratio.value = gl.getPixelRatio();
    gl.getDrawingBufferSize(resolution.value);
    const distance = camera.position.length();
    const compact = (size.width < 640 ? 0.82 : 1) * zoomGrowth(distance - 1);
    const hovered = hoveredMarker();
    let taken = 0;
    resetStaging();
    batches.forEach(resetBatch);
    wakes.reset();
    for (const actor of actors) {
      locate(actor, camera as PerspectiveCamera, still ? 11 : time, size.width, size.height, pose);
      const reach = actor.reach * compact;
      let wanted = pose.facing > 0.02 && compareYear === null ? actor.presence() : 0;
      if (actor.ambient && distance > (landingOpen ? LANDING_REACH : AMBIENT_REACH)) wanted = 0;
      const called = wanted > 0;
      if (called) {
        for (let slot = 0; slot < taken; slot += 1) {
          const gap = ((occupied[slot * 4 + 2] ?? 0) + reach) * (actor.ambient ? 0.9 : (occupied[slot * 4 + 3] ?? 0) === (actor.track ? 1 : 0) ? 0.72 : 0.12);
          if (Math.hypot((occupied[slot * 4] ?? 0) - pose.x, (occupied[slot * 4 + 1] ?? 0) - pose.y) < gap) wanted = 0;
        }
      }
      if (wanted > 0 && taken < MAX_STAGED) {
        occupied.set([pose.x, pose.y, reach, actor.track ? 1 : 0], taken * 4);
        taken += 1;
      }
      if (wanted > 0 && (shown.get(actor.id) ?? 0) < 0.03) entered.set(actor.id, time);
      const presence = easeToward(shown.get(actor.id) ?? 0, wanted, delta, wanted > 0 ? 2.4 : 4);
      shown.set(actor.id, presence);
      if (called && wanted === 0 && !actor.track && !actor.ambient) conceal(actor.id);
      const etched = Math.min(1, presence) * pose.life;
      const grown = Math.max(1, presence) * (SKETCH_SIZE + (1 - SKETCH_SIZE) * etched) * pose.facing;
      if (grown < 0.02 || etched < 0.03) continue;
      const puppet = actor.puppets.find(({ medium }) => medium === "any" || (medium === "water") === pose.water > 0.5);
      if (!actor.track && wanted > 0) stage(actor.id, pose.x, pose.y, reach * ((puppet && MODEL_SCALE[puppet.model]) ?? 1));
      const batch = puppet && batches.get(puppet.model);
      if (!batch) continue;
      const age = still || actor.ambient || actor.track ? SETTLED_AGE : time - (entered.get(actor.id) ?? 0);
      const lifted = easeToward(raised.get(actor.id) ?? 0, actor.id === hovered ? 1 : 0, delta, 9);
      raised.set(actor.id, lifted);
      const pixels = reach * grown * (MODEL_SCALE[puppet.model] ?? 1) * (1 + lifted * 0.14);
      compose(actor, pose, camera as PerspectiveCamera, pixels, size.height, time, age, still ? 1 : etched, matrix);
      addToBatch(batch, matrix, pixels * detail);
      if (actor.track && !still) wakes.add(matrix, pose.water, grown * etched);
    }
    batches.forEach(flushBatch);
    wakes.flush();
  });

  return (
    <>
      <primitive object={wakes.mesh} dispose={null} />
      {models.map((model) => (
        <ModelBatch key={model} model={model} materials={materials} batches={batches} />
      ))}
    </>
  );
}
