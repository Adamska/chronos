"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo } from "react";
import { Color, DynamicDrawUsage, InstancedBufferAttribute, InstancedBufferGeometry, NoColorSpace, PlaneGeometry, ShaderMaterial, TextureLoader, Vector2, Vector3 } from "three";
import { GLYPHS, GLYPH_COLUMNS, type GlyphId, glyphIndex } from "@/data/glyphs";
import { lonLatToVector3 } from "@/geo/sphericalMath";
import { facingAmount, hoveredMarker, registerMarkers } from "@/scene/markerRegistry";
import { stagedReach } from "@/scene/miniatures/actor";
import { easeToward } from "@/scene/temporal";
import markerFragment from "@/shaders/marker.frag";
import markerVertex from "@/shaders/marker.vert";
import type { LonLat } from "@/types/chronicle";

export type MarkerRank = 0 | 1 | 2;

export interface MarkerItem {
  readonly id: string;
  readonly coordinates: LonLat;
  readonly significance: number;
  readonly color: string;
  readonly glyph: GlyphId;
}

export interface MarkerFieldProps {
  readonly items: readonly MarkerItem[];
  readonly presence: (index: number) => number;
  readonly rank: (index: number) => MarkerRank;
  readonly onSelect: (id: string) => void;
}

const SPACING = 30;
const PULSE_SECONDS = 1.3;
const projected = new Vector3();

const radiusFor = (significance: number): number => (significance >= 5 ? 17 : significance >= 4 ? 14.5 : 12.5);

function buildGeometry(items: readonly MarkerItem[]) {
  const plane = new PlaneGeometry(1, 1);
  const geometry = new InstancedBufferGeometry();
  geometry.index = plane.index;
  geometry.setAttribute("position", plane.getAttribute("position"));
  const anchors = items.map((item) => lonLatToVector3(item.coordinates[0], item.coordinates[1], 1.002));
  const state = new InstancedBufferAttribute(new Float32Array(items.length * 4), 4).setUsage(DynamicDrawUsage);
  geometry.setAttribute("aAnchor", new InstancedBufferAttribute(new Float32Array(anchors.flatMap((anchor) => anchor.toArray())), 3));
  geometry.setAttribute("aColor", new InstancedBufferAttribute(new Float32Array(items.flatMap((item) => new Color(item.color).toArray())), 3));
  geometry.setAttribute("aGlyph", new InstancedBufferAttribute(new Float32Array(items.map((item) => glyphIndex(item.glyph))), 1));
  geometry.setAttribute("aRadius", new InstancedBufferAttribute(new Float32Array(items.map((item) => radiusFor(item.significance))), 1));
  geometry.setAttribute("aState", state);
  geometry.instanceCount = items.length;
  return { geometry, anchors, state };
}

export function MarkerField({ items, presence, rank, onSelect }: MarkerFieldProps) {
  const renderer = useThree((state) => state.gl);
  const { geometry, anchors, state } = useMemo(() => buildGeometry(items), [items]);
  const screen = useMemo(() => new Float32Array(items.length * 3), [items]);
  const waves = useMemo(() => new Float32Array(items.length), [items]);
  const order = useMemo(() => items.map((_, index) => index).sort((a, b) => (items[b]?.significance ?? 0) - (items[a]?.significance ?? 0)), [items]);
  const accepted = useMemo(() => new Float32Array(items.length * 2), [items]);
  const material = useMemo(
    () =>
      new ShaderMaterial({
        vertexShader: markerVertex,
        fragmentShader: markerFragment,
        transparent: true,
        depthTest: false,
        depthWrite: false,
        uniforms: {
          uGlyphs: { value: null },
          uRows: { value: Math.ceil(GLYPHS.length / GLYPH_COLUMNS) },
          uPaper: { value: new Color("#efe2c4") },
          uBrass: { value: new Color("#c39c5c") },
          uInk: { value: new Color("#120d08") },
          uViewport: { value: new Vector2(1, 1) },
          uPixelRatio: { value: 1 },
        },
      }),
    [],
  );

  useEffect(() => {
    const texture = new TextureLoader().load("/textures/glyphs.png");
    texture.colorSpace = NoColorSpace;
    if (material.uniforms.uGlyphs) material.uniforms.uGlyphs.value = texture;
    return () => {
      texture.dispose();
      material.dispose();
    };
  }, [material]);
  useEffect(() => () => geometry.dispose(), [geometry]);
  useEffect(() => registerMarkers({ ids: items.map((item) => item.id), screen, onSelect }), [items, screen, onSelect]);

  useFrame(({ camera, size }, delta) => {
    const values = state.array as Float32Array;
    const hover = hoveredMarker();
    let count = 0;
    for (const top of [2, 1, 0]) {
      for (const index of order) {
        const anchor = anchors[index];
        if (!anchor) continue;
        const wanted = items[index]?.id === hover ? 2 : rank(index);
        if (wanted !== top) continue;
        const slot = index * 4;
        const shown = easeToward(values[slot] ?? 0, presence(index), delta, 7);
        const visible = shown * Math.min(1, Math.max(0, facingAmount(anchor, camera.position)));
        projected.copy(anchor).project(camera);
        const x = ((projected.x + 1) / 2) * size.width;
        const y = ((1 - projected.y) / 2) * size.height;
        screen.set([x, y, visible], index * 3);
        const staged = stagedReach(items[index]?.id ?? "") > 1;
        let badge = wanted > 0 && !staged ? 1 : 0;
        if (badge && visible > 0.05) {
          for (let other = 0; badge && other < count; other += 1) {
            if (Math.hypot((accepted[other * 2] ?? 0) - x, (accepted[other * 2 + 1] ?? 0) - y) < SPACING) badge = 0;
          }
          if (badge) {
            accepted.set([x, y], count * 2);
            count += 1;
          }
        }
        const before = values[slot + 1] ?? 0;
        const wave = waves[index] ?? 0;
        if (badge && before < 0.05 && wave === 0 && visible > 0.05) waves[index] = 0.001;
        else if (wave > 0) waves[index] = Math.min(1, wave + delta / PULSE_SECONDS);
        if (!badge && before < 0.05) waves[index] = 0;
        values[slot] = shown;
        values[slot + 1] = easeToward(before, badge, delta, 9);
        values[slot + 2] = easeToward(values[slot + 2] ?? 0, wanted === 2 ? 1 : 0, delta, 10);
        values[slot + 3] = staged && before < 0.05 ? -1 : (waves[index] ?? 0);
      }
    }
    state.needsUpdate = true;
    const { uViewport, uPixelRatio } = material.uniforms;
    if (uViewport) (uViewport.value as Vector2).copy(renderer.getDrawingBufferSize(uViewport.value as Vector2));
    if (uPixelRatio) uPixelRatio.value = renderer.getPixelRatio();
  });

  return <mesh geometry={geometry} material={material} renderOrder={12} frustumCulled={false} />;
}
