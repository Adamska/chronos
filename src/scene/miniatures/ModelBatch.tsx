"use client";

import { useEffect, useRef } from "react";
import { DynamicDrawUsage, type InstancedMesh, type ShaderMaterial } from "three";
import { useModel } from "@/scene/miniatures/modelLoader";
import type { ModelId } from "@/scene/miniatures/models";

export const BATCH_CAPACITY = 40;

export interface Batch {
  readonly body: InstancedMesh;
  readonly shadow: InstancedMesh;
  used: number;
}

interface ModelBatchProps {
  readonly model: ModelId;
  readonly body: ShaderMaterial;
  readonly shadow: ShaderMaterial;
  readonly batches: Map<ModelId, Batch>;
}

export function ModelBatch({ model, body, shadow, batches }: ModelBatchProps) {
  const geometry = useModel(model);
  const bodyMesh = useRef<InstancedMesh>(null);
  const shadowMesh = useRef<InstancedMesh>(null);

  useEffect(() => {
    if (!geometry || !bodyMesh.current || !shadowMesh.current) return;
    bodyMesh.current.instanceMatrix.setUsage(DynamicDrawUsage);
    shadowMesh.current.instanceMatrix = bodyMesh.current.instanceMatrix;
    batches.set(model, { body: bodyMesh.current, shadow: shadowMesh.current, used: 0 });
    return () => {
      batches.delete(model);
    };
  }, [geometry, model, batches]);

  if (!geometry) return null;
  return (
    <group dispose={null}>
      <instancedMesh ref={shadowMesh} args={[geometry, shadow, BATCH_CAPACITY]} count={0} renderOrder={8} frustumCulled={false} raycast={() => null} />
      <instancedMesh ref={bodyMesh} args={[geometry, body, BATCH_CAPACITY]} count={0} renderOrder={9} frustumCulled={false} raycast={() => null} />
    </group>
  );
}
