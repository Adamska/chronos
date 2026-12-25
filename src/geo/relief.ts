import { ClampToEdgeWrapping, DataTexture, LinearFilter, RedFormat, RepeatWrapping, UnsignedByteType } from "three";

export const RELIEF_URL = "/data/elevation.bin";
export const RELIEF_WIDTH = 720;
export const RELIEF_HEIGHT = 360;

let pending: Promise<Uint8Array | null> | null = null;

export function loadReliefGrid(): Promise<Uint8Array | null> {
  pending ??= fetch(RELIEF_URL)
    .then((response) => (response.ok ? response.arrayBuffer() : null))
    .then((buffer) => (buffer && buffer.byteLength === RELIEF_WIDTH * RELIEF_HEIGHT ? new Uint8Array(buffer) : null))
    .catch(() => null);
  return pending;
}

export function createReliefTexture(grid: Uint8Array): DataTexture {
  const texture = new DataTexture(grid, RELIEF_WIDTH, RELIEF_HEIGHT, RedFormat, UnsignedByteType);
  texture.wrapS = RepeatWrapping;
  texture.wrapT = ClampToEdgeWrapping;
  texture.minFilter = LinearFilter;
  texture.magFilter = LinearFilter;
  texture.generateMipmaps = false;
  texture.needsUpdate = true;
  return texture;
}

