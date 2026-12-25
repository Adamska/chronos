"use client";

import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo } from "react";
import { AdditiveBlending, BackSide, Color, ShaderMaterial, SphereGeometry, Vector3 } from "three";
import { type EraUniforms, applyEraTone } from "@/scene/eraTone";
import { handleGlobeClick, handleGlobeDive, handleGlobeHover, handleGlobeLeave } from "@/scene/globeInteraction";
import { advanceReveal } from "@/scene/reveal";
import { advanceRipple, rippleUniform } from "@/scene/ripple";
import { coastUniform } from "@/scene/sharedTextures";
import { advanceSun, sunDirectionUniform } from "@/scene/solar";
import { useEarthTextures } from "@/scene/useEarthTextures";
import atmosphereFragment from "@/shaders/atmosphere.frag";
import atmosphereVertex from "@/shaders/atmosphere.vert";
import cartography from "@/shaders/cartography.glsl";
import earthFragment from "@/shaders/earth.frag";
import globeVertex from "@/shaders/globe.vert";
import { useAtlasStore } from "@/store/useAtlasStore";
import { useChronosStore } from "@/store/useChronosStore";

const SHELL_RADIUS = 1.12;

const createEarthMaterial = () =>
  new ShaderMaterial({
    vertexShader: globeVertex,
    fragmentShader: `${cartography}\n${earthFragment}`,
    uniforms: {
      uSunDirection: sunDirectionUniform,
      uSurface: { value: null },
      uFields: { value: null },
      uRelief: { value: null },
      uReveal: { value: 0 },
      uTime: { value: 0 },
      uRatio: { value: 1 },
      uDeep: { value: new Color("#112a35") },
      uShelf: { value: new Color("#223a3f") },
      uFoam: { value: new Color("#cdbf98") },
      uInk: { value: new Color("#1b130b") },
      uRiver: { value: new Color("#3c4f50") },
      uVellum: { value: new Color("#c4b08a") },
      uVerdure: { value: new Color("#93926c") },
      uEra: { value: new Vector3(1, 1, 1) },
      uDots: { value: 0 },
      uRipple: rippleUniform,
      uHaze: { value: new Color("#a59b84") },
    },
  });

const createAtmosphereMaterial = () =>
  new ShaderMaterial({
    vertexShader: atmosphereVertex,
    fragmentShader: atmosphereFragment,
    side: BackSide,
    transparent: true,
    depthWrite: false,
    blending: AdditiveBlending,
    uniforms: {
      uSunDirection: sunDirectionUniform,
      uRayleigh: { value: new Color("#8a7f68") },
      uShellRadius: { value: SHELL_RADIUS },
      uScaleHeight: { value: 0.014 },
    },
  });

export function EarthGlobe() {
  const textures = useEarthTextures();
  const earthGeometry = useMemo(() => new SphereGeometry(1, 144, 96), []);
  const shellGeometry = useMemo(() => new SphereGeometry(SHELL_RADIUS, 72, 48), []);
  const pickGeometry = useMemo(() => new SphereGeometry(1.002, 48, 32), []);
  const earthMaterial = useMemo(() => createEarthMaterial(), []);
  const atmosphereMaterial = useMemo(() => createAtmosphereMaterial(), []);
  const ready = textures.surface !== null && textures.fields !== null && textures.relief !== null;

  useEffect(() => {
    const { uSurface, uFields, uRelief } = earthMaterial.uniforms;
    if (uSurface) uSurface.value = textures.surface;
    if (uFields) uFields.value = textures.fields;
    coastUniform.value = textures.fields;
    if (uRelief) uRelief.value = textures.relief;
  }, [textures, earthMaterial]);

  useEffect(
    () => () => {
      earthGeometry.dispose();
      shellGeometry.dispose();
      pickGeometry.dispose();
      earthMaterial.dispose();
      atmosphereMaterial.dispose();
    },
    [earthGeometry, shellGeometry, pickGeometry, earthMaterial, atmosphereMaterial],
  );

  useFrame(({ camera, gl }, delta) => {
    const { year } = useChronosStore.getState();
    advanceSun(camera.position, year, delta);
    applyEraTone(earthMaterial.uniforms as unknown as EraUniforms, year, delta);
    advanceRipple(delta);
    const { uReveal: reveal, uTime: time, uRatio } = earthMaterial.uniforms;
    if (uRatio) uRatio.value = gl.getPixelRatio();
    if (time && !useAtlasStore.getState().reducedMotion) time.value = (time.value as number) + Math.min(delta, 0.05);
    if (reveal && ready && (reveal.value as number) < 1) {
      const { landingOpen, reducedMotion } = useAtlasStore.getState();
      reveal.value = advanceReveal(delta, landingOpen, reducedMotion);
    }
  });

  return (
    <group>
      <mesh geometry={earthGeometry} material={earthMaterial} renderOrder={0} />
      <mesh geometry={shellGeometry} material={atmosphereMaterial} renderOrder={10} />
      <mesh geometry={pickGeometry} onClick={handleGlobeClick} onDoubleClick={handleGlobeDive} onPointerMove={handleGlobeHover} onPointerOut={handleGlobeLeave}>
        <meshBasicMaterial colorWrite={false} depthWrite={false} />
      </mesh>
    </group>
  );
}
