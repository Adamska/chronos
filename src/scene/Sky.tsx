"use client";

import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useState } from "react";
import { AdditiveBlending, BufferGeometry, Color, Float32BufferAttribute, ShaderMaterial } from "three";
import { lonLatToVector3 } from "@/geo/sphericalMath";
import { useQuality } from "@/scene/quality";
import figureFragment from "@/shaders/figure.frag";
import figureVertex from "@/shaders/figure.vert";
import starFragment from "@/shaders/star.frag";
import starVertex from "@/shaders/star.vert";

const SKY_URL = "/data/sky.bin";
const UNIT = 180;
const MAX_STARS = 3200;
const WARM = new Color("#f0c890");
const COOL = new Color("#d3dcea");
const tint = new Color();

interface SkyGeometry {
  readonly stars: BufferGeometry;
  readonly figures: BufferGeometry;
}

function decode(values: Int16Array, share: number): SkyGeometry {
  const starCount = values[0] ?? 0;
  const segmentCount = values[1] ?? 0;
  const at = (index: number): number => values[index] ?? 0;
  const direction = (index: number) => lonLatToVector3(at(index) / UNIT, at(index + 1) / UNIT).toArray();
  const limit = 200 + 380 * share;
  const position: number[] = [];
  const magnitude: number[] = [];
  const colors: number[] = [];
  for (let star = 0; star < starCount; star += 1) {
    const base = 2 + star * 4;
    if (at(base + 2) > limit) continue;
    position.push(...direction(base));
    magnitude.push(at(base + 2) / 100);
    tint.lerpColors(COOL, WARM, Math.min(1, Math.max(0, (at(base + 3) / 100 + 0.1) / 1.6)));
    colors.push(tint.r, tint.g, tint.b);
  }
  const lines: number[] = [];
  for (let segment = 0; segment < segmentCount; segment += 1) {
    const base = 2 + starCount * 4 + segment * 4;
    lines.push(...direction(base), ...direction(base + 2));
  }
  const stars = new BufferGeometry();
  stars.setAttribute("position", new Float32BufferAttribute(position, 3));
  stars.setAttribute("aMagnitude", new Float32BufferAttribute(magnitude, 1));
  stars.setAttribute("aTint", new Float32BufferAttribute(colors, 3));
  const figures = new BufferGeometry();
  figures.setAttribute("position", new Float32BufferAttribute(lines, 3));
  return { stars, figures };
}

export function Sky() {
  const { stars } = useQuality();
  const share = Math.min(1, stars / MAX_STARS);
  const [geometry, setGeometry] = useState<SkyGeometry | null>(null);
  const materials = useMemo(() => {
    const shared = { transparent: true, depthWrite: false, blending: AdditiveBlending };
    return {
      star: new ShaderMaterial({ ...shared, vertexShader: starVertex, fragmentShader: starFragment, uniforms: { uPixelRatio: { value: 1 }, uTime: { value: 0 } } }),
      figure: new ShaderMaterial({ ...shared, vertexShader: figureVertex, fragmentShader: figureFragment, uniforms: { uGold: { value: new Color("#b08d55") }, uStrength: { value: 0.2 } } }),
    };
  }, []);

  useEffect(() => {
    let live = true;
    void fetch(SKY_URL)
      .then((response) => response.arrayBuffer())
      .then((buffer) => live && setGeometry(decode(new Int16Array(buffer), share)))
      .catch(() => undefined);
    return () => {
      live = false;
    };
  }, [share]);

  useEffect(
    () => () => {
      geometry?.stars.dispose();
      geometry?.figures.dispose();
    },
    [geometry],
  );

  useEffect(
    () => () => {
      materials.star.dispose();
      materials.figure.dispose();
    },
    [materials],
  );

  useFrame(({ gl }, delta) => {
    const { uPixelRatio, uTime } = materials.star.uniforms;
    if (uPixelRatio) uPixelRatio.value = gl.getPixelRatio();
    if (uTime) uTime.value = ((uTime.value as number) + delta) % 1000;
  });

  if (!geometry) return null;
  return (
    <>
      <lineSegments geometry={geometry.figures} material={materials.figure} frustumCulled={false} renderOrder={-2} raycast={() => null} />
      <points geometry={geometry.stars} material={materials.star} frustumCulled={false} renderOrder={-1} raycast={() => null} />
    </>
  );
}
