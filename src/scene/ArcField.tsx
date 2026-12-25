"use client";

import { type ThreeEvent, useFrame } from "@react-three/fiber";
import { useEffect, useMemo } from "react";
import { Color, DoubleSide, ShaderMaterial } from "three";
import { MAX_ARCS, buildArcBundle } from "@/scene/arcGeometry";
import { coastUniform } from "@/scene/sharedTextures";
import { easeToward } from "@/scene/temporal";
import arcFragment from "@/shaders/arc.frag";
import arcVertex from "@/shaders/arc.vert";
import type { GeoArc } from "@/types/chronicle";

export interface ArcFieldProps {
  readonly arcs: readonly GeoArc[];
  readonly target: (index: number) => number;
  readonly selectedIndex: () => number;
  readonly onSelect: (id: string) => void;
}

function setCursor(cursor: "pointer" | "auto"): void {
  document.body.style.cursor = cursor;
}

export function ArcField({ arcs: source, target, selectedIndex, onSelect }: ArcFieldProps) {
  const arcs = useMemo(() => source.slice(0, MAX_ARCS), [source]);
  const bundle = useMemo(() => buildArcBundle(arcs), [arcs]);
  const presence = useMemo(() => new Float32Array(MAX_ARCS), []);
  const material = useMemo(
    () =>
      new ShaderMaterial({
        vertexShader: arcVertex,
        fragmentShader: arcFragment,
        transparent: true,
        depthTest: false,
        depthWrite: false,
        side: DoubleSide,
        uniforms: { uPresence: { value: presence }, uSelected: { value: -1 }, uTime: { value: 0 }, uScale: { value: 1 }, uPaper: { value: new Color("#efdfb8") }, uCoast: coastUniform },
      }),
    [presence],
  );

  useEffect(
    () => () => {
      bundle?.ribbons.dispose();
      bundle?.pick.dispose();
    },
    [bundle],
  );
  useEffect(() => () => material.dispose(), [material]);

  useFrame(({ camera }, delta) => {
    arcs.forEach((_, index) => {
      presence[index] = easeToward(presence[index] ?? 0, target(index), delta, 1.5);
    });
    const { uTime, uSelected, uScale } = material.uniforms;
    if (uTime) uTime.value += delta;
    if (uSelected) uSelected.value = selectedIndex();
    if (uScale) uScale.value = Math.min(1.5, Math.max(0.24, (camera.position.length() - 1) / 1.2));
  });

  const resolveArc = (event: ThreeEvent<PointerEvent | MouseEvent>): GeoArc | null => {
    const vertex = event.face?.a;
    const attribute = bundle?.pick.getAttribute("aArc");
    if (vertex === undefined || !attribute) return null;
    const index = Math.round(attribute.getX(vertex));
    return (presence[index] ?? 0) > 0.2 ? (arcs[index] ?? null) : null;
  };

  if (!bundle) return null;

  return (
    <group>
      <mesh geometry={bundle.ribbons} material={material} renderOrder={4} frustumCulled={false} />
      <mesh
        geometry={bundle.pick}
        onPointerMove={(event) => {
          if (resolveArc(event)) {
            event.stopPropagation();
            setCursor("pointer");
          } else setCursor("auto");
        }}
        onPointerOut={() => setCursor("auto")}
        onClick={(event) => {
          const arc = resolveArc(event);
          if (!arc) return;
          event.stopPropagation();
          onSelect(arc.id);
        }}
      >
        <meshBasicMaterial transparent opacity={0} depthWrite={false} colorWrite={false} />
      </mesh>
    </group>
  );
}
