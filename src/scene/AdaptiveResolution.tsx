"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { useMemo } from "react";

const WINDOW = 60;
const BUDGET_SECONDS = 1 / 50;
const SLOW_SHARE = 0.35;
const STEP = 0.85;
const FLOOR = 0.75;
const WARMUP_SECONDS = 4;

export function AdaptiveResolution() {
  const setDpr = useThree((state) => state.setDpr);
  const gl = useThree((state) => state.gl);
  const sample = useMemo(() => ({ frames: 0, slow: 0, elapsed: 0 }), []);

  useFrame(({ frameloop }, delta) => {
    sample.elapsed += delta;
    if (sample.elapsed < WARMUP_SECONDS || frameloop !== "always" || delta > 0.25) return;
    sample.frames += 1;
    if (delta > BUDGET_SECONDS) sample.slow += 1;
    if (sample.frames < WINDOW) return;
    const struggling = sample.slow / sample.frames > SLOW_SHARE;
    sample.frames = 0;
    sample.slow = 0;
    const current = gl.getPixelRatio();
    if (!struggling || current <= FLOOR) return;
    setDpr(Math.max(FLOOR, current * STEP));
    sample.elapsed = WARMUP_SECONDS - 1;
  });

  return null;
}
