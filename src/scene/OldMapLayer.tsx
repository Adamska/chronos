"use client";

import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import { LinearMipmapLinearFilter, type Mesh, NoColorSpace, RepeatWrapping, ShaderMaterial, SphereGeometry, type Texture, TextureLoader } from "three";
import { oldMapUrl } from "@/data/oldMaps";
import { coastUniform } from "@/scene/sharedTextures";
import { easeToward } from "@/scene/temporal";
import globeVertex from "@/shaders/globe.vert";
import oldMapFragment from "@/shaders/oldmap.frag";
import { useAtlasStore } from "@/store/useAtlasStore";

const RADIUS = 1.0014;

export function OldMapLayer() {
  const wanted = useAtlasStore((state) => state.oldMap);
  const mesh = useRef<Mesh>(null);
  const loaded = useMemo<{ id: string | null; texture: Texture | null }>(() => ({ id: null, texture: null }), []);
  const [used, setUsed] = useState(false);
  const geometry = useMemo(() => (used ? new SphereGeometry(RADIUS, 192, 128) : null), [used]);
  const material = useMemo(
    () =>
      new ShaderMaterial({
        vertexShader: globeVertex,
        fragmentShader: oldMapFragment,
        transparent: true,
        depthTest: false,
        depthWrite: false,
        uniforms: { uMap: { value: null }, uCoast: coastUniform, uOpacity: { value: 0 }, uTrace: { value: 0 } },
      }),
    [],
  );

  useEffect(() => {
    if (!wanted) return;
    let live = true;
    const texture = new TextureLoader().load(oldMapUrl(wanted), () => {
      if (!live) return;
      loaded.texture?.dispose();
      loaded.texture = texture;
      loaded.id = wanted;
      if (material.uniforms.uMap) material.uniforms.uMap.value = texture;
      if (material.uniforms.uOpacity) material.uniforms.uOpacity.value = 0;
      setUsed(true);
    });
    texture.flipY = false;
    texture.colorSpace = NoColorSpace;
    texture.wrapS = RepeatWrapping;
    texture.minFilter = LinearMipmapLinearFilter;
    texture.anisotropy = 4;
    return () => {
      live = false;
      if (loaded.texture !== texture) texture.dispose();
    };
  }, [wanted, loaded, material]);

  useEffect(() => () => geometry?.dispose(), [geometry]);
  useEffect(
    () => () => {
      material.dispose();
      loaded.texture?.dispose();
    },
    [material, loaded],
  );

  useFrame((_, delta) => {
    const sheet = mesh.current;
    const { uOpacity, uTrace } = material.uniforms;
    if (!sheet || !uOpacity || !uTrace) return;
    const { oldMapOpacity, oldMapTrace } = useAtlasStore.getState();
    const shown = wanted !== null && loaded.id === wanted;
    uOpacity.value = easeToward(uOpacity.value as number, shown ? oldMapOpacity : 0, delta, shown ? 2.4 : 5);
    uTrace.value = easeToward(uTrace.value as number, oldMapTrace ? 0.85 : 0, delta, 5);
    sheet.visible = (uOpacity.value as number) > 0.004;
  });

  return geometry ? <mesh ref={mesh} geometry={geometry} material={material} renderOrder={4} visible={false} /> : null;
}
