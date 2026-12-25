"use client";

import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import { BufferGeometry, Color, DataTexture, Float32BufferAttribute, type Group, LinearFilter, Mesh, RedFormat, ShaderMaterial, UnsignedByteType } from "three";
import { lonLatToVector3 } from "@/geo/sphericalMath";
import { type TerritoryField, buildTerritoryField } from "@/geo/territoryField";
import { coastUniform } from "@/scene/sharedTextures";
import { storyFocus } from "@/scene/storyFocus";
import { easeToward } from "@/scene/temporal";
import { revealFactor } from "@/scene/transition";
import territoryFragment from "@/shaders/territory.frag";
import territoryVertex from "@/shaders/territory.vert";
import { useAtlasStore } from "@/store/useAtlasStore";
import { useChronosStore } from "@/store/useChronosStore";
import type { TerritoryZone } from "@/types/chronicle";

const RADIUS = 1.0012;
const GRID = 48;

interface TerritoryVisual {
  readonly zone: TerritoryZone;
  readonly mesh: Mesh<BufferGeometry, ShaderMaterial>;
  readonly texture: DataTexture;
}

function patchGeometry(field: TerritoryField): BufferGeometry {
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];
  for (let row = 0; row <= GRID; row += 1) {
    for (let column = 0; column <= GRID; column += 1) {
      const point = lonLatToVector3(field.west + (column / GRID) * field.width, field.south + (row / GRID) * field.height, RADIUS);
      positions.push(point.x, point.y, point.z);
      uvs.push(column / GRID, row / GRID);
      if (row === GRID || column === GRID) continue;
      const corner = row * (GRID + 1) + column;
      indices.push(corner, corner + 1, corner + GRID + 1, corner + 1, corner + GRID + 2, corner + GRID + 1);
    }
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new Float32BufferAttribute(positions, 3));
  geometry.setAttribute("uv", new Float32BufferAttribute(uvs, 2));
  geometry.setIndex(indices);
  return geometry;
}

function borderFuzz(year: number): number {
  if (year < 0) return 0.9;
  if (year < 1000) return 0.6;
  if (year < 1600) return 0.3;
  return 0;
}

function buildVisual(zone: TerritoryZone): TerritoryVisual {
  const field = buildTerritoryField(zone.polygon);
  const texture = new DataTexture(field.data, field.size, field.size, RedFormat, UnsignedByteType);
  texture.magFilter = LinearFilter;
  texture.minFilter = LinearFilter;
  texture.needsUpdate = true;
  const material = new ShaderMaterial({
    vertexShader: territoryVertex,
    fragmentShader: territoryFragment,
    transparent: true,
    depthTest: false,
    depthWrite: false,
    uniforms: {
      uField: { value: texture },
      uCoast: coastUniform,
      uColor: { value: new Color(zone.color) },
      uOpacity: { value: 0 },
      uGrowth: { value: 0 },
      uDepth: { value: field.depth },
      uPattern: { value: 0 },
      uFuzz: { value: borderFuzz(zone.startYear) },
    },
  });
  const mesh = new Mesh(patchGeometry(field), material);
  mesh.renderOrder = 3;
  mesh.visible = false;
  return { zone, mesh, texture };
}

const release = ({ mesh, texture }: TerritoryVisual): void => {
  mesh.geometry.dispose();
  mesh.material.dispose();
  texture.dispose();
};

export function TerritoryLayer() {
  const campaign = useChronosStore((state) => state.campaign);
  const group = useRef<Group>(null);
  const visuals = useMemo(() => new Map<string, TerritoryVisual>(), []);

  useEffect(() => {
    const root = group.current;
    return () => {
      visuals.forEach((visual) => {
        root?.remove(visual.mesh);
        release(visual);
      });
      visuals.clear();
    };
  }, [campaign, visuals]);

  useFrame((_, delta) => {
    if (!campaign || !coastUniform.value) return;
    const focus = storyFocus();
    const muted = useAtlasStore.getState().storyBorders ? 0.45 : 1;
    for (const zone of campaign.territories) {
      const active = focus.territories.has(zone.id);
      let visual = visuals.get(zone.id);
      if (!visual) {
        if (!active) continue;
        visual = buildVisual(zone);
        visuals.set(zone.id, visual);
        group.current?.add(visual.mesh);
      }
      const { uOpacity, uGrowth } = visual.mesh.material.uniforms;
      if (!uOpacity || !uGrowth) continue;
      const target = active ? revealFactor() : 0;
      uOpacity.value = easeToward(uOpacity.value as number, target * muted, delta, active ? 6 : 3);
      uGrowth.value = active ? easeToward(uGrowth.value as number, target, delta, 1.9) : (uOpacity.value as number) < 0.01 ? 0 : uGrowth.value;
      visual.mesh.visible = (uOpacity.value as number) > 0.005;
    }
  });

  return <group ref={group} />;
}
