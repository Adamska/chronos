import { useEffect, useState } from "react";
import { BufferAttribute, BufferGeometry } from "three";
import type { ModelId } from "@/scene/miniatures/models";

interface ModelHeader {
  readonly vertices: number;
  readonly indices: number;
  readonly size: number;
}

const cache = new Map<ModelId, Promise<BufferGeometry | null>>();

function decode(buffer: ArrayBuffer): BufferGeometry {
  const headLength = new DataView(buffer).getUint32(0, true);
  const head = JSON.parse(new TextDecoder().decode(new Uint8Array(buffer, 4, headLength))) as ModelHeader;
  let offset = 4 + headLength;
  const take = (bytes: number): number => {
    const start = offset;
    offset += bytes;
    return start;
  };
  const count = head.vertices * 4;
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new BufferAttribute(new Int16Array(buffer, take(count * 2), count), 4, true));
  geometry.setAttribute("normal", new BufferAttribute(new Int8Array(buffer, take(count), count), 4, true));
  geometry.setAttribute("aPaint", new BufferAttribute(new Uint8Array(buffer, take(count), count), 4, true));
  geometry.setAttribute("aPivot", new BufferAttribute(new Int16Array(buffer, take(count * 2), count), 4, true));
  geometry.setAttribute("aMotion", new BufferAttribute(new Uint8Array(buffer, take(count), count), 4, false));
  geometry.setIndex(new BufferAttribute(new Uint16Array(buffer, take(head.indices * 2), head.indices), 1));
  return geometry;
}

export function loadModel(id: ModelId): Promise<BufferGeometry | null> {
  const known = cache.get(id);
  if (known) return known;
  const pending = fetch(`/models/${id}.bin`)
    .then((response) => (response.ok ? response.arrayBuffer() : Promise.reject(new Error(`Model ${id} answered ${response.status}`))))
    .then(decode)
    .catch((error: unknown) => {
      console.error("Miniature failed to load", error);
      cache.delete(id);
      return null;
    });
  cache.set(id, pending);
  return pending;
}

export function useModel(id: ModelId): BufferGeometry | null {
  const [geometry, setGeometry] = useState<BufferGeometry | null>(null);
  useEffect(() => {
    let live = true;
    void loadModel(id).then((loaded) => live && setGeometry(loaded));
    return () => {
      live = false;
    };
  }, [id]);
  return geometry;
}
