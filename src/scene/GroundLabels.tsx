"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useState } from "react";
import { type CanvasTexture, InstancedBufferAttribute, InstancedBufferGeometry, PlaneGeometry, ShaderMaterial } from "three";
import { storyOf } from "@/data/story";
import { DEG2RAD, lonLatToVector3 } from "@/geo/sphericalMath";
import { type GroundLabel, placeLabels, realmLabels, zoneLabels } from "@/scene/groundModel";
import { type AtlasCell, buildLabelAtlas } from "@/scene/labelAtlas";
import { easeToward } from "@/scene/temporal";
import groundFragment from "@/shaders/ground.frag";
import groundVertex from "@/shaders/ground.vert";
import { useAtlasStore } from "@/store/useAtlasStore";
import { useChronosStore } from "@/store/useChronosStore";
import { usePolityNames } from "@/i18n/polityNames";
import { usePolityStore } from "@/store/usePolityStore";

const RANGE: Record<GroundLabel["style"], readonly [number, number, number]> = { sea: [17, 76, 0.72], land: [16, 40, 0.86], realm: [17, 120, 0.96] };

interface Sheet {
  readonly texture: CanvasTexture;
  readonly geometry: InstancedBufferGeometry;
}

function buildGeometry(labels: readonly GroundLabel[], cells: readonly (AtlasCell | null)[]): InstancedBufferGeometry {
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
  geometry.setAttribute("aCenter", pack(3, ({ label }) => lonLatToVector3(label.at[0], label.at[1], 1).toArray()));
  geometry.setAttribute("aSize", pack(2, ({ label, cell }) => [label.span * DEG2RAD, (label.span * DEG2RAD) / cell.aspect]));
  geometry.setAttribute("aRect", pack(4, ({ cell }) => cell.rect));
  geometry.setAttribute("aStyle", pack(3, ({ label }) => RANGE[label.style]));
  geometry.instanceCount = placed.length;
  return geometry;
}

function LabelSheet({ labels, order }: { readonly labels: readonly GroundLabel[]; readonly order: number }) {
  const [sheet, setSheet] = useState<Sheet | null>(null);
  const material = useMemo(
    () =>
      new ShaderMaterial({
        vertexShader: groundVertex,
        fragmentShader: groundFragment,
        transparent: true,
        depthTest: false,
        depthWrite: false,
        uniforms: { uAtlas: { value: null }, uHeight: { value: 900 }, uTime: { value: 0 }, uOpacity: { value: 1 } },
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
      built = { texture, geometry: buildGeometry(labels, cells) };
      const { uAtlas, uTime } = material.uniforms;
      if (uAtlas) uAtlas.value = texture;
      if (uTime) uTime.value = 0;
      setSheet(built);
    });
    return () => {
      live = false;
      setSheet(null);
      built?.texture.dispose();
      built?.geometry.dispose();
    };
  }, [labels, material]);
  useEffect(() => () => material.dispose(), [material]);

  useFrame((_, delta) => {
    const { uHeight, uTime } = material.uniforms;
    if (uHeight) uHeight.value = height;
    if (uTime) uTime.value = easeToward(uTime.value as number, 1, delta, 4);
  });

  return sheet ? <mesh geometry={sheet.geometry} material={material} renderOrder={order} frustumCulled={false} /> : null;
}

const NONE: readonly GroundLabel[] = [];

export function GroundLabels() {
  const campaign = useChronosStore((state) => state.campaign);
  const stepIndex = useChronosStore((state) => state.stepIndex);
  const story = useChronosStore((state) => state.mode === "story");
  const polities = usePolityStore((state) => state.labels);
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
  if (landing) return null;
  return (
    <>
      <LabelSheet labels={places} order={5} />
      <LabelSheet labels={realms} order={6} />
      <LabelSheet labels={zones} order={7} />
    </>
  );
}
