"use client";

import { useFrame } from "@react-three/fiber";
import { useCallback, useEffect, useMemo } from "react";
import { CatmullRomCurve3, Color, ShaderMaterial, TubeGeometry } from "three";
import { storyOf } from "@/data/story";
import { lonLatToVector3, sampleGreatCircle } from "@/geo/sphericalMath";
import { MarkerField, type MarkerItem } from "@/scene/MarkerField";
import trailFragment from "@/shaders/trail.frag";
import trailVertex from "@/shaders/trail.vert";
import { useChronosStore } from "@/store/useChronosStore";
import type { KeyFigure } from "@/types/story";

const SURFACE = 1.0035;
const DRAW_SECONDS = 3.2;
const NUMERALS = ["n1", "n2", "n3", "n4", "n5", "n6", "n7", "n8"] as const;
const TRAIL_COLOR = "#7a3fa0";

function trailCurve(figure: KeyFigure): CatmullRomCurve3 | null {
  const stops = figure.places.map((place) => place.coordinates).filter((point, index, all) => index === 0 || point[0] !== all[index - 1]?.[0] || point[1] !== all[index - 1]?.[1]);
  if (stops.length < 2) return null;
  const points = stops.flatMap((stop, index) => {
    const next = stops[index + 1];
    if (!next) return [stop];
    const hops = Math.max(1, Math.round(Math.hypot(next[0] - stop[0], next[1] - stop[1]) / 14));
    return sampleGreatCircle(stop, next, hops).slice(0, -1);
  });
  return new CatmullRomCurve3(points.map(([lon, lat]) => lonLatToVector3(lon, lat, SURFACE)), false, "centripetal");
}

function FigureTrail({ figure }: { readonly figure: KeyFigure }) {
  const geometry = useMemo(() => {
    const curve = trailCurve(figure);
    return curve ? new TubeGeometry(curve, Math.min(600, 60 * figure.places.length), 0.0021, 6, false) : null;
  }, [figure]);
  const length = useMemo(() => trailCurve(figure)?.getLength() ?? 1, [figure]);
  const material = useMemo(
    () =>
      new ShaderMaterial({
        vertexShader: trailVertex,
        fragmentShader: trailFragment,
        transparent: true,
        depthWrite: false,
        uniforms: { uColor: { value: new Color(TRAIL_COLOR) }, uPaper: { value: new Color("#fff3d8") }, uDrawn: { value: 0 }, uLength: { value: 1 } },
      }),
    [],
  );
  const items = useMemo<MarkerItem[]>(
    () => figure.places.map((place, index) => ({ id: `${figure.id}-${index}`, coordinates: place.coordinates, significance: 2, color: TRAIL_COLOR, glyph: NUMERALS[Math.min(index, NUMERALS.length - 1)] ?? "people" })),
    [figure],
  );

  useEffect(() => () => geometry?.dispose(), [geometry]);
  useEffect(() => () => material.dispose(), [material]);

  useFrame((_, delta) => {
    const { uDrawn, uLength } = material.uniforms;
    if (uDrawn) uDrawn.value = Math.min(1.02, (uDrawn.value as number) + delta / DRAW_SECONDS);
    if (uLength) uLength.value = length;
  });

  const presence = useCallback((index: number) => ((material.uniforms.uDrawn?.value as number) >= index / Math.max(1, items.length - 1) - 0.02 ? 1 : 0), [items, material]);
  const rank = useCallback(() => 1 as const, []);
  const onSelect = useCallback(
    (id: string) => {
      const place = figure.places[Number(id.split("-").pop())];
      if (!place) return;
      useChronosStore.getState().requestCamera({ id, year: place.year, title: place.place, caption: place.note, target: place.coordinates, altitude: 0.95, tilt: 18 });
    },
    [figure],
  );

  return (
    <group>
      {geometry ? <mesh geometry={geometry} material={material} renderOrder={8} /> : null}
      <MarkerField items={items} presence={presence} rank={rank} onSelect={onSelect} />
    </group>
  );
}

export function FigurePath() {
  const campaign = useChronosStore((state) => state.campaign);
  const figureId = useChronosStore((state) => state.figureId);
  const mode = useChronosStore((state) => state.mode);
  const figure = campaign && figureId && mode === "story" ? storyOf(campaign).figures.find((entry) => entry.id === figureId) : undefined;
  return figure ? <FigureTrail key={figure.id} figure={figure} /> : null;
}
