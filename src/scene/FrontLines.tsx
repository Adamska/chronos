"use client";

import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo } from "react";
import { BufferGeometry, Color, DynamicDrawUsage, Float32BufferAttribute, ShaderMaterial, Vector3 } from "three";
import { FRONTS, type FrontLine } from "@/data/fronts";
import { storyOf } from "@/data/story";
import { SurfaceCurve } from "@/geo/sphericalMath";
import { easeToward } from "@/scene/temporal";
import frontFragment from "@/shaders/front.frag";
import frontVertex from "@/shaders/front.vert";
import { useAtlasStore } from "@/store/useAtlasStore";
import { useChronosStore } from "@/store/useChronosStore";

const SAMPLES = 160;
const SURFACE = 1.0026;
const MOVE_RATE = 1.1;

const here = new Vector3();
const ahead = new Vector3();
const lateral = new Vector3();

function sampled(front: FrontLine): ReadonlyMap<string, Float32Array> {
  return new Map(
    front.frames.map(({ step, line }) => {
      const points = new Float32Array(SAMPLES * 3);
      new SurfaceCurve(line, SURFACE).getSpacedPoints(SAMPLES - 1).forEach((point, index) => point.toArray(points, index * 3));
      return [step, points];
    }),
  );
}

function ribbon(): BufferGeometry {
  const geometry = new BufferGeometry();
  const index: number[] = [];
  for (let corner = 0; corner < (SAMPLES - 1) * 2; corner += 2) index.push(corner, corner + 1, corner + 2, corner + 1, corner + 3, corner + 2);
  geometry.setIndex(index);
  for (const [name, size] of [["position", 3], ["aSide", 3], ["aLane", 2]] as const) {
    geometry.setAttribute(name, new Float32BufferAttribute(new Float32Array(SAMPLES * 2 * size), size).setUsage(DynamicDrawUsage));
  }
  return geometry;
}

function trace(geometry: BufferGeometry, line: Float32Array, advance: number): void {
  const position = geometry.getAttribute("position");
  const side = geometry.getAttribute("aSide");
  const lane = geometry.getAttribute("aLane");
  let along = 0;
  for (let i = 0; i < SAMPLES; i += 1) {
    const from = Math.max(0, i - 1) * 3;
    const to = Math.min(SAMPLES - 1, i + 1) * 3;
    here.fromArray(line, i * 3);
    ahead.fromArray(line, to).sub(lateral.fromArray(line, from));
    if (i > 0) along += lateral.fromArray(line, (i - 1) * 3).distanceTo(here);
    lateral.crossVectors(ahead, here).normalize().multiplyScalar(advance);
    for (let edge = 0; edge < 2; edge += 1) {
      const vertex = i * 2 + edge;
      position.setXYZ(vertex, here.x, here.y, here.z);
      side.setXYZ(vertex, lateral.x, lateral.y, lateral.z);
      lane.setXY(vertex, along, edge * 2 - 1);
    }
  }
  position.needsUpdate = true;
  side.needsUpdate = true;
  lane.needsUpdate = true;
}

function Front({ front }: { readonly front: FrontLine }) {
  const frames = useMemo(() => sampled(front), [front]);
  const geometry = useMemo(() => ribbon(), []);
  const line = useMemo(() => new Float32Array(SAMPLES * 3), []);
  const material = useMemo(
    () =>
      new ShaderMaterial({
        vertexShader: frontVertex,
        fragmentShader: frontFragment,
        transparent: true,
        depthTest: false,
        depthWrite: false,
        side: 2,
        uniforms: { uInk: { value: new Color(front.color) }, uPaper: { value: new Color("#efdfb8") }, uEmber: { value: new Color("#b4441f") }, uPresence: { value: 0 }, uTime: { value: 0 }, uScale: { value: 1 }, uStir: { value: 0 } },
      }),
    [front],
  );

  useEffect(
    () => () => {
      geometry.dispose();
      material.dispose();
    },
    [geometry, material],
  );

  useFrame(({ camera }, delta) => {
    const { uPresence, uTime, uScale, uStir } = material.uniforms;
    if (!uPresence || !uTime || !uScale || !uStir) return;
    const { campaign, mode, stepIndex } = useChronosStore.getState();
    const { landingOpen, introOpen, reducedMotion } = useAtlasStore.getState();
    const step = campaign && mode === "story" && !landingOpen && !introOpen ? storyOf(campaign).steps[stepIndex] : undefined;
    const target = step ? frames.get(step.id) : undefined;
    const presence = uPresence.value as number;
    uPresence.value = easeToward(presence, target ? 1 : 0, delta, 2.6);
    uTime.value = reducedMotion ? 0 : ((uTime.value as number) + delta) % 600;
    uScale.value = Math.min(1.5, Math.max(0.42, (camera.position.length() - 1) / 1.1));
    if (!target) return;
    const share = presence < 0.02 || reducedMotion ? 1 : 1 - Math.exp(-delta * MOVE_RATE);
    let travel = 0;
    for (let i = 0; i < line.length; i += 1) {
      const gap = (target[i] ?? 0) - (line[i] ?? 0);
      travel = Math.max(travel, Math.abs(gap));
      line[i] = (line[i] ?? 0) + gap * share;
    }
    uStir.value = Math.min(1, travel * 30);
    if (travel > 0.00002) trace(geometry, line, front.advance);
  });

  return <mesh geometry={geometry} material={material} frustumCulled={false} renderOrder={7} raycast={() => null} />;
}

export function FrontLines() {
  const campaign = useChronosStore((state) => state.campaign);
  const fronts = useMemo(() => {
    const ids = new Set(campaign ? storyOf(campaign).steps.map((step) => step.id) : []);
    return FRONTS.filter((front) => front.frames.some((frame) => ids.has(frame.step)));
  }, [campaign]);
  return fronts.map((front) => <Front key={front.id} front={front} />);
}
