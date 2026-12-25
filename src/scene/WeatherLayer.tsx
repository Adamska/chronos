"use client";

import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import { BufferGeometry, CircleGeometry, Color, Float32BufferAttribute, type Group, type Mesh, ShaderMaterial, Vector3 } from "three";
import { STEP_WEATHER, type Weather, type WeatherKind } from "@/data/weather";
import { lonLatToVector3 } from "@/geo/sphericalMath";
import { useQuality } from "@/scene/quality";
import { storyFocus } from "@/scene/storyFocus";
import { easeToward } from "@/scene/temporal";
import groundFragment from "@/shaders/weatherGround.frag";
import groundVertex from "@/shaders/weatherGround.vert";
import weatherFragment from "@/shaders/weather.frag";
import weatherVertex from "@/shaders/weather.vert";
import { useAtlasStore } from "@/store/useAtlasStore";

const DROPS = 520;
const up = new Vector3(0, 1, 0);
const axes = { centre: new Vector3(), east: new Vector3(), north: new Vector3() };

interface Climate {
  readonly color: Color;
  readonly edge: Color;
  readonly veil: Color;
  readonly depth: number;
  readonly fall: number;
  readonly wind: number;
  readonly size: number;
  readonly streak: number;
}

const climate = (color: string, edge: string, veil: string, numbers: readonly [depth: number, fall: number, wind: number, size: number, streak: number]): Climate => {
  const [depth, fall, wind, size, streak] = numbers;
  return { color: new Color(color), edge: new Color(edge), veil: new Color(veil), depth, fall, wind, size, streak };
};

const CLIMATES: Readonly<Record<WeatherKind, Climate>> = {
  snow: climate("#fffdf8", "#5a564c", "#fbf8f1", [0.86, 0.08, 0.012, 8.5, 0]),
  storm: climate("#c9d6d4", "#1b272d", "#2b3a42", [0.55, 0.62, 0.05, 15, 1]),
  sand: climate("#c98f45", "#6b451c", "#b87f3c", [0.6, 0.05, 0.2, 16, 2]),
};

function drops(): BufferGeometry {
  const geometry = new BufferGeometry();
  const seeds = new Float32Array(DROPS * 4);
  for (let index = 0; index < seeds.length; index += 1) seeds[index] = (Math.sin(index * 78.233 + 12.9898) * 43758.5453) % 1;
  geometry.setAttribute("position", new Float32BufferAttribute(new Float32Array(DROPS * 3), 3));
  geometry.setAttribute("aSeed", new Float32BufferAttribute(seeds.map(Math.abs), 4));
  return geometry;
}

const layer = (vertexShader: string, fragmentShader: string, uniforms: ShaderMaterial["uniforms"]): ShaderMaterial =>
  new ShaderMaterial({ vertexShader, fragmentShader, uniforms, transparent: true, depthTest: false, depthWrite: false });

function build() {
  const shared = { uReach: { value: 0.05 }, uPresence: { value: 0 } };
  const falling = {
    ...shared, uCentre: { value: axes.centre }, uEast: { value: axes.east }, uNorth: { value: axes.north }, uTime: { value: 0 }, uPixel: { value: 1 },
    uFall: { value: 0 }, uWind: { value: 0 }, uSize: { value: 0 }, uStreak: { value: 0 }, uColor: { value: new Color() }, uEdge: { value: new Color() },
  };
  const veil = { ...shared, uVeil: { value: new Color() }, uDepth: { value: 0 } };
  return { shared, falling, veil, drops: drops(), sheet: new CircleGeometry(1, 48), rain: layer(weatherVertex, weatherFragment, falling), ground: layer(groundVertex, groundFragment, veil) };
}

function settle({ shared, falling, veil }: ReturnType<typeof build>, sheet: Mesh, { kind, at, reach }: Weather): void {
  const { color, edge, veil: tint, depth, fall, wind, size, streak } = CLIMATES[kind];
  axes.centre.copy(lonLatToVector3(at[0], at[1], 1));
  axes.east.crossVectors(up, axes.centre).normalize();
  axes.north.crossVectors(axes.centre, axes.east);
  sheet.matrixAutoUpdate = false;
  sheet.matrix.makeBasis(axes.east, axes.north, axes.centre);
  shared.uReach.value = (reach * Math.PI) / 180;
  falling.uFall.value = fall;
  falling.uWind.value = wind;
  falling.uSize.value = size;
  falling.uStreak.value = streak;
  falling.uColor.value.copy(color);
  falling.uEdge.value.copy(edge);
  veil.uVeil.value.copy(tint);
  veil.uDepth.value = depth;
}

export function WeatherLayer() {
  const { life } = useQuality();
  const group = useRef<Group>(null);
  const sheet = useRef<Mesh>(null);
  const kit = useMemo(() => build(), []);
  const state = useMemo(() => ({ shown: null as Weather | null }), []);

  useEffect(() => kit.drops.setDrawRange(0, Math.round(DROPS * life)), [kit, life]);
  useEffect(
    () => () => {
      kit.drops.dispose();
      kit.sheet.dispose();
      kit.rain.dispose();
      kit.ground.dispose();
    },
    [kit],
  );

  useFrame(({ gl }, delta) => {
    if (!group.current || !sheet.current) return;
    const { reducedMotion, oldMap } = useAtlasStore.getState();
    const wanted = oldMap ? undefined : STEP_WEATHER[storyFocus().stepId ?? ""];
    const { uPresence } = kit.shared;
    if (wanted && wanted !== state.shown && uPresence.value < 0.02) {
      state.shown = wanted;
      settle(kit, sheet.current, wanted);
    }
    uPresence.value = easeToward(uPresence.value, wanted && wanted === state.shown ? 1 : 0, delta, wanted ? 1.1 : 3);
    group.current.visible = uPresence.value > 0.01;
    kit.falling.uPixel.value = gl.getPixelRatio();
    if (!reducedMotion) kit.falling.uTime.value = (kit.falling.uTime.value + Math.min(delta, 0.05)) % 3600;
  });

  return (
    <group ref={group} visible={false}>
      <mesh ref={sheet} geometry={kit.sheet} material={kit.ground} renderOrder={3} frustumCulled={false} raycast={() => null} />
      <points geometry={kit.drops} material={kit.rain} renderOrder={12} frustumCulled={false} raycast={() => null} />
    </group>
  );
}
