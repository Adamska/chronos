"use client";

import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useState } from "react";
import { DataTexture, LinearFilter, LinearMipmapLinearFilter, RGBAFormat, RepeatWrapping, ShaderMaterial, SphereGeometry, UnsignedByteType } from "three";
import { curtain, curtainUniform } from "@/scene/curtain";
import { useQualityStore } from "@/scene/quality";
import { coastUniform } from "@/scene/sharedTextures";
import { easeToward } from "@/scene/temporal";
import globeVertex from "@/shaders/globe.vert";
import politicalFragment from "@/shaders/political.frag";
import { useChronosStore } from "@/store/useChronosStore";

export interface RasterFrame {
  readonly key: string;
  readonly width: number;
  readonly height: number;
  readonly pixels: Uint8Array | Uint8ClampedArray;
}

export type RasterProducer = (year: number, width: number, previousKey: string) => Promise<RasterFrame | "unchanged" | null>;

interface RasterOverlayProps {
  readonly visible: boolean;
  readonly produce: RasterProducer;
  readonly radius?: number;
  readonly side?: -1 | 0 | 1;
  readonly onFrame?: (frame: RasterFrame) => void;
  readonly onHide?: () => void;
}

const REST_MS = 180;
const PLAYING_MS = 520;
const PLAYING_WIDTH = 2048;
const REST_RATE = 0.75;
const PLAYING_RATE = 2.1;
const RASTER_WIDTH = { high: 4096, balanced: 2048, low: 1024 } as const;

export function RasterOverlay({ visible, produce, radius = 1.0008, side = 0, onFrame, onHide }: RasterOverlayProps) {
  const tier = useQualityStore((state) => state.tier);
  const [ready, setReady] = useState(false);
  const textures = useMemo<{ current: DataTexture | null; previous: DataTexture | null }>(() => ({ current: null, previous: null }), []);
  const geometry = useMemo(() => new SphereGeometry(radius, 192, 128), [radius]);
  const material = useMemo(
    () =>
      new ShaderMaterial({
        vertexShader: globeVertex,
        fragmentShader: politicalFragment,
        transparent: true,
        depthTest: false,
        depthWrite: false,
        uniforms: { uBorders: { value: null }, uPrevious: { value: null }, uMix: { value: 1 }, uCoast: coastUniform, uCurtain: curtainUniform, uSide: { value: 0 }, uOpacity: { value: 0 } },
      }),
    [],
  );

  useEffect(() => {
    if (!visible) return;
    const width = RASTER_WIDTH[tier];
    let lastKey = "";
    let timer = 0;
    let busy = false;
    let queued = false;
    let live = true;

    const run = async () => {
      if (busy) {
        queued = true;
        return;
      }
      busy = true;
      const result = await produce(Math.round(useChronosStore.getState().year), useChronosStore.getState().isPlaying ? Math.min(width, PLAYING_WIDTH) : width, lastKey);
      busy = false;
      if (live && result && result !== "unchanged") {
        lastKey = result.key;
        const next = new DataTexture(new Uint8Array(result.pixels.buffer), result.width, result.height, RGBAFormat, UnsignedByteType);
        next.wrapS = RepeatWrapping;
        next.magFilter = LinearFilter;
        next.minFilter = LinearMipmapLinearFilter;
        next.generateMipmaps = true;
        next.needsUpdate = true;
        textures.previous?.dispose();
        textures.previous = textures.current;
        textures.current = next;
        const { uBorders, uPrevious, uMix } = material.uniforms;
        if (uBorders) uBorders.value = next;
        if (uPrevious) uPrevious.value = textures.previous ?? next;
        if (uMix) uMix.value = textures.previous ? 0 : 1;
        setReady(true);
        onFrame?.(result);
      }
      if (live && queued) {
        queued = false;
        void run();
      }
    };

    const schedule = () => {
      const playing = useChronosStore.getState().isPlaying;
      if (playing && timer) return;
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        timer = 0;
        void run();
      }, playing ? PLAYING_MS : REST_MS);
    };
    void run();
    const unsubscribe = useChronosStore.subscribe((state, previous) => {
      if (previous.isPlaying && !state.isPlaying) lastKey = "";
      if (Math.round(state.year) !== Math.round(previous.year) || previous.isPlaying !== state.isPlaying) schedule();
    });
    return () => {
      live = false;
      window.clearTimeout(timer);
      unsubscribe();
    };
  }, [visible, tier, material, textures, produce, onFrame]);

  useEffect(() => {
    if (visible) return () => onHide?.();
  }, [visible, onHide]);

  useEffect(
    () => () => {
      geometry.dispose();
      material.dispose();
      textures.current?.dispose();
      textures.previous?.dispose();
    },
    [geometry, material, textures],
  );

  useFrame(({ gl }, delta) => {
    const { uOpacity, uMix, uSide } = material.uniforms;
    if (uSide) uSide.value = side;
    if (side !== 0) curtainUniform.value = curtain.fraction * gl.domElement.width;
    if (uMix) uMix.value = Math.min(1, (uMix.value as number) + delta * (useChronosStore.getState().isPlaying ? PLAYING_RATE : REST_RATE));
    if (uOpacity) uOpacity.value = easeToward(uOpacity.value as number, visible && ready ? 1 : 0, delta);
  });

  if (!ready) return null;
  return <mesh geometry={geometry} material={material} renderOrder={2} visible={visible} />;
}
