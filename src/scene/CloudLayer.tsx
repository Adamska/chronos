"use client";

import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import { Color, type Mesh, RepeatWrapping, ShaderMaterial, SphereGeometry, type Texture, TextureLoader } from "three";
import { figuresAwake } from "@/scene/reveal";
import { easeToward } from "@/scene/temporal";
import cloudFragment from "@/shaders/clouds.frag";
import globeVertex from "@/shaders/globe.vert";
import { useAtlasStore } from "@/store/useAtlasStore";

const CLOUD_RADIUS = 1.013;
const CLOUD_URL = "/textures/clouds.webp";
const NEAR = 4;
const FAR = 5.2;
const DRIFT_PER_SECOND = 0.0009;

export function CloudLayer() {
  const mesh = useRef<Mesh>(null);
  const geometry = useMemo(() => new SphereGeometry(CLOUD_RADIUS, 96, 64), []);
  const material = useMemo(
    () =>
      new ShaderMaterial({
        vertexShader: globeVertex,
        fragmentShader: cloudFragment,
        transparent: true,
        depthWrite: false,
        uniforms: { uClouds: { value: null }, uDrift: { value: 0 }, uStrength: { value: 0 }, uMist: { value: new Color("#e6d9bb") }, uShade: { value: new Color("#1a140c") } },
      }),
    [],
  );

  useEffect(() => {
    let texture: Texture | null = null;
    let live = true;
    void new TextureLoader().loadAsync(CLOUD_URL).then((loaded) => {
      if (!live) return loaded.dispose();
      loaded.wrapS = RepeatWrapping;
      texture = loaded;
      if (material.uniforms.uClouds) material.uniforms.uClouds.value = loaded;
    });
    return () => {
      live = false;
      texture?.dispose();
      geometry.dispose();
      material.dispose();
    };
  }, [geometry, material]);

  useFrame(({ camera }, delta) => {
    const { uClouds, uDrift, uStrength } = material.uniforms;
    if (!mesh.current || !uClouds || !uDrift || !uStrength) return;
    const { landingOpen, introOpen, reducedMotion, oldMap } = useAtlasStore.getState();
    const distance = Math.min(1, Math.max(0, (camera.position.length() - NEAR) / (FAR - NEAR)));
    const wanted = uClouds.value && !oldMap ? (landingOpen || introOpen ? 0.32 * figuresAwake() : distance * 0.4) : 0;
    uStrength.value = easeToward(uStrength.value as number, wanted, delta, 1.4);
    if (!reducedMotion) uDrift.value = ((uDrift.value as number) + delta * DRIFT_PER_SECOND) % 1;
    mesh.current.visible = (uStrength.value as number) > 0.01;
  });

  return <mesh ref={mesh} geometry={geometry} material={material} renderOrder={10} visible={false} raycast={() => null} />;
}
