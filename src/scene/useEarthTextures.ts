"use client";

import { useThree } from "@react-three/fiber";
import { useEffect, useMemo, useState } from "react";
import {
  type Camera,
  ClampToEdgeWrapping,
  type ColorSpace,
  ImageBitmapLoader,
  LinearFilter,
  LinearMipmapLinearFilter,
  NoColorSpace,
  RepeatWrapping,
  SRGBColorSpace,
  type Texture,
  type WebGLRenderer,
} from "three";
import { createReliefTexture, loadReliefGrid } from "@/geo/relief";
import { useQualityStore } from "@/scene/quality";
import { uploadInSlices } from "@/scene/uploadInSlices";

export interface EarthTextures {
  readonly surface: Texture | null;
  readonly fields: Texture | null;
  readonly relief: Texture | null;
}

const EMPTY: EarthTextures = { surface: null, fields: null, relief: null };

async function loadMap(url: string, colorSpace: ColorSpace, renderer: WebGLRenderer, live: () => boolean): Promise<Texture> {
  const loader = new ImageBitmapLoader();
  loader.setOptions({ imageOrientation: "flipY", premultiplyAlpha: "none", colorSpaceConversion: "none" });
  const dress = (texture: Texture) => {
    texture.flipY = false;
    texture.wrapS = RepeatWrapping;
    texture.wrapT = ClampToEdgeWrapping;
    texture.magFilter = LinearFilter;
    texture.minFilter = LinearMipmapLinearFilter;
    texture.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  };
  return uploadInSlices(await loader.loadAsync(url), colorSpace, renderer, dress, live);
}

const SETTLE_MS = 1200;
const CLOSE_DISTANCE = 2.35;

const settled = (): Promise<void> =>
  new Promise((resolve) => {
    const later = () => window.setTimeout(resolve, SETTLE_MS);
    if (document.readyState === "complete") later();
    else window.addEventListener("load", later, { once: true });
  });

function whenClose(camera: Camera, live: () => boolean): Promise<void> {
  return new Promise((resolve) => {
    const timer = window.setInterval(() => {
      if (!live()) window.clearInterval(timer);
      else if (camera.position.length() < CLOSE_DISTANCE) {
        window.clearInterval(timer);
        resolve();
      }
    }, SETTLE_MS);
  });
}

export function useEarthTextures(): EarthTextures {
  const renderer = useThree((state) => state.gl);
  const camera = useThree((state) => state.camera);
  const tier = useQualityStore((state) => state.tier);
  const sharp = tier === "high" && renderer.capabilities.maxTextureSize >= 8192;
  const [textures, setTextures] = useState<EarthTextures>(EMPTY);
  const owned = useMemo(() => new Set<Texture>(), []);

  useEffect(() => {
    let live = true;
    const adopt = (key: keyof EarthTextures, texture: Texture) => {
      if (!live) {
        texture.dispose();
        return;
      }
      renderer.initTexture(texture);
      owned.add(texture);
      setTextures((current) => ({ ...current, [key]: texture }));
    };
    const bring = async (key: "surface" | "fields", file: string) => adopt(key, await loadMap(`/textures/${file}.webp`, key === "surface" ? SRGBColorSpace : NoColorSpace, renderer, () => live));
    const unroll = async () => {
      const relief = loadReliefGrid().then((grid) => grid && adopt("relief", createReliefTexture(grid)));
      await Promise.all([relief, bring("surface", "earth-1k"), bring("fields", "earth-fields-2k")]);
      await settled();
      if (live) await bring("surface", "earth-4k");
      if (live) await bring("fields", "earth-fields");
      if (!sharp) return;
      await whenClose(camera, () => live);
      if (live) await bring("surface", "earth-8k");
    };
    unroll().catch((error: unknown) => console.error("Earth texture failed to load", error));
    return () => {
      live = false;
      owned.forEach((texture) => texture.dispose());
      owned.clear();
    };
  }, [renderer, camera, sharp, owned]);

  return textures;
}
