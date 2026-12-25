"use client";

import { useEffect, useRef } from "react";
import { DynamicDrawUsage, type InstancedMesh, type Matrix4 } from "three";
import type { MiniatureMaterials } from "@/scene/miniatures/materials";
import { useModel } from "@/scene/miniatures/modelLoader";
import type { ModelId } from "@/scene/miniatures/models";

const CAPACITY = 40;
const LEVEL_SIZES = [84, 30] as const;

export interface Batch {
  readonly levels: readonly InstancedMesh[];
  readonly shadow: InstancedMesh;
}

interface ModelBatchProps {
  readonly model: ModelId;
  readonly materials: MiniatureMaterials;
  readonly batches: Map<ModelId, Batch>;
}

export function resetBatch({ levels, shadow }: Batch): void {
  for (const level of levels) level.count = 0;
  shadow.count = 0;
}

export function flushBatch({ levels, shadow }: Batch): void {
  for (const level of levels) if (level.count > 0) level.instanceMatrix.needsUpdate = true;
  if (shadow.count > 0) shadow.instanceMatrix.needsUpdate = true;
}

export function addToBatch({ levels, shadow }: Batch, matrix: Matrix4, pixels: number): void {
  if (shadow.count >= CAPACITY) return;
  shadow.setMatrixAt(shadow.count, matrix);
  shadow.count += 1;
  const slot = LEVEL_SIZES.findIndex((size) => pixels >= size);
  const level = levels[slot < 0 ? 2 : slot];
  if (!level) return;
  const copies = level === levels[2] ? 1 : 2;
  for (let copy = 0; copy < copies; copy += 1) {
    level.setMatrixAt(level.count, matrix);
    level.count += 1;
  }
}

export function ModelBatch({ model, materials, batches }: ModelBatchProps) {
  const geometries = useModel(model);
  const meshes = useRef<(InstancedMesh | null)[]>([]);
  const shadow = useRef<InstancedMesh>(null);

  useEffect(() => {
    const levels = meshes.current.filter((mesh) => mesh !== null);
    if (!geometries || !shadow.current || levels.length < geometries.length) return;
    for (const mesh of [...levels, shadow.current]) mesh.instanceMatrix.setUsage(DynamicDrawUsage);
    batches.set(model, { levels, shadow: shadow.current });
    return () => {
      batches.delete(model);
    };
  }, [geometries, model, batches]);

  if (!geometries) return null;
  return (
    <group dispose={null}>
      <instancedMesh ref={shadow} args={[geometries[2], materials.shadow, CAPACITY]} count={0} renderOrder={8} frustumCulled={false} raycast={() => null} />
      {geometries.map((geometry, index) => (
        <instancedMesh
          key={index}
          ref={(node) => {
            meshes.current[index] = node;
          }}
          args={[geometry, index === 2 ? materials.plain : materials.inked, CAPACITY * 2]}
          count={0}
          renderOrder={9}
          frustumCulled={false}
          raycast={() => null}
        />
      ))}
    </group>
  );
}
