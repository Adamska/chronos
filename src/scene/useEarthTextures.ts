"use client";

import { useThree } from "@react-three/fiber";
import { useEffect, useMemo, useState } from "react";
import {
  ClampToEdgeWrapping,
  type ColorSpace,
  ImageBitmapLoader,
  LinearFilter,
  LinearMipmapLinearFilter,
  NoColorSpace,
  RepeatWrapping,
  SRGBColorSpace,
  Texture,
  type WebGLRenderer,
} from "three";
import { createReliefTexture, loadReliefGrid } from "@/geo/relief";
import { useQualityStore } from "@/scene/quality";

export interface EarthTextures {
  readonly surface: Texture | null;
  readonly fields: Texture | null;
  readonly relief: Texture | null;
}

const EMPTY: EarthTextures = { surface: null, fields: null, relief: null };

async function loadMap(url: string, colorSpace: ColorSpace, renderer: WebGLRenderer): Promise<Texture> {
  const loader = new ImageBitmapLoader();
  loader.setOptions({ imageOrientation: "flipY", premultiplyAlpha: "none", colorSpaceConversion: "none" });
  const texture = new Texture(await loader.loadAsync(url));
  texture.flipY = false;
  texture.colorSpace = colorSpace;
  texture.wrapS = RepeatWrapping;
  texture.wrapT = ClampToEdgeWrapping;
  texture.magFilter = LinearFilter;
  texture.minFilter = LinearMipmapLinearFilter;
  texture.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  texture.needsUpdate = true;
  return texture;
}

export function useEarthTextures(): EarthTextures {
  const renderer = useThree((state) => state.gl);
  const tier = useQualityStore((state) => state.tier);
  const sharp = tier === "high" && renderer.capabilities.maxTextureSize >= 8192;
  const [textures, setTextures] = useState<EarthTextures>(EMPTY);
  const owned = useMemo(() => new Set<Texture>(), []);

  useEffect(() => {
    let live = true;
    const adopt = (key: keyof EarthTextures) => (texture: Texture) => {
      if (!live) {
        texture.dispose();
        return;
      }
      renderer.initTexture(texture);
      owned.add(texture);
      setTextures((current) => ({ ...current, [key]: texture }));
    };
    const report = (error: unknown) => console.error("Earth texture failed to load", error);
    void loadReliefGrid().then((grid) => grid && adopt("relief")(createReliefTexture(grid)));
    void loadMap("/textures/earth-fields.webp", NoColorSpace, renderer).then(adopt("fields")).catch(report);
    void loadMap("/textures/earth-1k.webp", SRGBColorSpace, renderer)
      .then(adopt("surface"))
      .then(() => loadMap(sharp ? "/textures/earth-8k.webp" : "/textures/earth-4k.webp", SRGBColorSpace, renderer))
      .then(adopt("surface"))
      .catch(report);
    return () => {
      live = false;
      owned.forEach((texture) => texture.dispose());
      owned.clear();
    };
  }, [renderer, sharp, owned]);

  return textures;
}
