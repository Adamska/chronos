import { useEffect, useState } from "react";
import { BufferAttribute, BufferGeometry } from "three";
import type { ModelId } from "@/scene/miniatures/models";

interface ModelHeader {
  readonly vertices: number;
  readonly indices: number;
  readonly size: number;
  readonly levels: readonly number[];
}

export type ModelLevels = readonly BufferGeometry[];

const cache = new Map<ModelId, Promise<ModelLevels | null>>();

function decode(buffer: ArrayBuffer): ModelLevels {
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
  const positions = new Int16Array(buffer, take(count * 2), count);
  const normals = new Int8Array(buffer, take(count), count);
  const extra = new Int16Array(head.vertices * 2);
  for (let index = 0; index < head.vertices; index += 1) {
    extra[index * 2] = positions[index * 4 + 3] ?? 0;
    extra[index * 2 + 1] = normals[index * 4 + 3] ?? 0;
  }
  geometry.setAttribute("position", new BufferAttribute(positions, 4, true));
  geometry.setAttribute("normal", new BufferAttribute(normals, 4, true));
  geometry.setAttribute("aExtra", new BufferAttribute(extra, 2, false));
  geometry.setAttribute("aPaint", new BufferAttribute(new Uint8Array(buffer, take(count), count), 4, true));
  geometry.setAttribute("aPivot", new BufferAttribute(new Int16Array(buffer, take(count * 2), count), 4, true));
  geometry.setAttribute("aMotion", new BufferAttribute(new Uint8Array(buffer, take(count), count), 4, false));
  return head.levels.map((length) => {
    const level = new BufferGeometry();
    for (const [name, attribute] of Object.entries(geometry.attributes)) level.setAttribute(name, attribute);
    level.setIndex(new BufferAttribute(new Uint16Array(buffer, take(length * 2), length), 1));
    return level;
  });
}

async function unpack(response: Response): Promise<ArrayBuffer> {
  if (!response.ok || !response.body) throw new Error(`Model answered ${response.status}`);
  return new Response(response.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();
}

export function loadModel(id: ModelId): Promise<ModelLevels | null> {
  const known = cache.get(id);
  if (known) return known;
  const pending = fetch(`/models/${id}.bin`)
    .then(unpack)
    .then(decode)
    .catch((error: unknown) => {
      console.error("Miniature failed to load", error);
      cache.delete(id);
      return null;
    });
  cache.set(id, pending);
  return pending;
}

export function useModel(id: ModelId): ModelLevels | null {
  const [levels, setLevels] = useState<ModelLevels | null>(null);
  useEffect(() => {
    let live = true;
    void loadModel(id).then((loaded) => live && setLevels(loaded));
    return () => {
      live = false;
    };
  }, [id]);
  return levels;
}
