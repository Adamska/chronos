"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useState } from "react";
import { type CanvasTexture, DynamicDrawUsage, InstancedBufferAttribute, InstancedBufferGeometry, type PerspectiveCamera, PlaneGeometry, ShaderMaterial } from "three";
import { storyOf } from "@/data/story";
import { DEG2RAD, lonLatToVector3 } from "@/geo/sphericalMath";
import { type GroundLabel, placeLabels, realmLabels, zoneLabels } from "@/scene/groundModel";
import { placeGroundLabels, registerSheet } from "@/scene/groundPlacement";
import { type AtlasCell, buildLabelAtlas } from "@/scene/labelAtlas";
import { useRegionLabels } from "@/scene/useRegionLabels";
import { easeToward } from "@/scene/temporal";
import groundFragment from "@/shaders/ground.frag";
import groundVertex from "@/shaders/ground.vert";
import { useAtlasStore } from "@/store/useAtlasStore";
import { useChronosStore } from "@/store/useChronosStore";
import { usePolityNames } from "@/i18n/polityNames";
import { usePolityStore } from "@/store/usePolityStore";

const RANGE: Record<GroundLabel["style"], readonly [number, number, number, number]> = {
  sea: [21, 40, 0.78, 0.42],
  land: [21, 34, 0.9, 0.16],
  river: [23, 28, 1, 0.1],
  realm: [25, 58, 1, 0.42],
  region: [22, 40, 1, 0.2],
};

type Side = -1 | 0 | 1;

interface Sheet {
  readonly texture: CanvasTexture;
  readonly geometry: InstancedBufferGeometry;
  readonly leave: () => void;
}

function buildGeometry(labels: readonly GroundLabel[], cells: readonly (AtlasCell | null)[], side: Side): Omit<Sheet, "texture"> {
  const plane = new PlaneGeometry(1, 1, 24, 1);
  const geometry = new InstancedBufferGeometry();
  geometry.index = plane.index;
  geometry.setAttribute("position", plane.getAttribute("position"));
  geometry.setAttribute("uv", plane.getAttribute("uv"));
  const placed = labels.flatMap((label, index) => {
    const cell = cells[index];
    return cell ? [{ label, cell }] : [];
  });
  const pack = (size: number, read: (entry: (typeof placed)[number]) => readonly number[]) => new InstancedBufferAttribute(new Float32Array(placed.flatMap((entry) => [...read(entry)])), size);
  const center = pack(3, ({ label }) => lonLatToVector3(label.at[0], label.at[1], 1).toArray());
  const shape = pack(4, ({ label, cell }) => [label.span * DEG2RAD, (label.span * DEG2RAD) / cell.aspect, label.angle, label.bend / DEG2RAD]);
  const style = pack(4, ({ label }) => RANGE[label.style]);
  const show = new InstancedBufferAttribute(new Float32Array(placed.length), 1);
  show.setUsage(DynamicDrawUsage);
  geometry.setAttribute("aCenter", center);
  geometry.setAttribute("aShape", shape);
  geometry.setAttribute("aRect", pack(4, ({ cell }) => cell.rect));
  geometry.setAttribute("aStyle", style);
  geometry.setAttribute("aShow", show);
  geometry.instanceCount = placed.length;
  const leave = registerSheet({
    count: placed.length,
    center: center.array as Float32Array,
    shape: shape.array as Float32Array,
    style: style.array as Float32Array,
    show: show.array as Float32Array,
    rank: placed.map(({ label }) => label.rank),
    wanted: new Uint8Array(placed.length),
    side,
    changed: () => {
      show.needsUpdate = true;
    },
  });
  return { geometry, leave };
}

function LabelSheet({ labels, order, side = 0 }: { readonly labels: readonly GroundLabel[]; readonly order: number; readonly side?: Side }) {
  const [sheet, setSheet] = useState<Sheet | null>(null);
  const material = useMemo(
    () =>
      new ShaderMaterial({
        vertexShader: groundVertex,
        fragmentShader: groundFragment,
        transparent: true,
        depthTest: false,
        depthWrite: false,
        uniforms: { uAtlas: { value: null }, uHeight: { value: 900 }, uOpacity: { value: 1 } },
      }),
    [],
  );
  const height = useThree((state) => state.size.height);

  useEffect(() => {
    if (labels.length === 0) return;
    let live = true;
    let built: Sheet | null = null;
    void buildLabelAtlas(labels).then(({ texture, cells }) => {
      if (!live) {
        texture.dispose();
        return;
      }
      built = { texture, ...buildGeometry(labels, cells, side) };
      const { uAtlas } = material.uniforms;
      if (uAtlas) uAtlas.value = texture;
      setSheet(built);
    });
    return () => {
      live = false;
      setSheet(null);
      built?.leave();
      built?.texture.dispose();
      built?.geometry.dispose();
    };
  }, [labels, material, side]);
  useEffect(() => () => material.dispose(), [material]);

  useFrame((_, delta) => {
    const { uHeight, uOpacity } = material.uniforms;
    const { oldMap, oldMapOpacity } = useAtlasStore.getState();
    if (uHeight) uHeight.value = height;
    if (uOpacity) uOpacity.value = easeToward(uOpacity.value as number, oldMap ? 1 - oldMapOpacity : 1, delta, 5);
  });

  return sheet ? <mesh geometry={sheet.geometry} material={material} renderOrder={order} frustumCulled={false} /> : null;
}

const NONE: readonly GroundLabel[] = [];

export function GroundLabels() {
  const campaign = useChronosStore((state) => state.campaign);
  const stepIndex = useChronosStore((state) => state.stepIndex);
  const story = useChronosStore((state) => state.mode === "story");
  const polities = usePolityStore((state) => state.labels);
  const past = usePolityStore((state) => state.past);
  const comparing = useAtlasStore((state) => state.compareYear !== null);
  const nameOf = usePolityNames();
  const landing = useAtlasStore((state) => state.landingOpen);
  const plain = useAtlasStore((state) => state.baseMap === "none" || state.baseMap === "population");
  const bordersOff = useAtlasStore((state) => !state.storyBorders);
  const physical = story ? bordersOff : plain;
  const places = useMemo(() => placeLabels().filter((label) => physical || label.style === "sea"), [physical]);
  const zones = useMemo(() => {
    if (!campaign || !story) return NONE;
    const active = new Set(storyOf(campaign).steps[stepIndex]?.territories ?? []);
    return active.size > 0 ? zoneLabels(campaign.territories.filter((zone) => active.has(zone.id))) : NONE;
  }, [campaign, story, stepIndex]);
  const realms = useMemo(() => (polities.length > 0 ? realmLabels(polities.map((polity) => ({ ...polity, name: nameOf(polity.name) }))) : NONE), [polities, nameOf]);
  const regions = useRegionLabels();
  const former = useMemo(() => (past.length > 0 ? realmLabels(past.map((polity) => ({ ...polity, name: nameOf(polity.name) }))) : NONE), [past, nameOf]);
  useFrame(({ camera, size }, delta) => placeGroundLabels(camera as PerspectiveCamera, size.width, size.height, delta));
  if (landing) return null;
  return (
    <>
      <LabelSheet labels={places} order={5} />
      <LabelSheet labels={realms} order={6} side={comparing ? 1 : 0} />
      <LabelSheet labels={regions} order={6} />
      <LabelSheet labels={former} order={6} side={-1} />
      <LabelSheet labels={comparing ? NONE : zones} order={7} />
    </>
  );
}
