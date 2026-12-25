"use client";

import { useThree } from "@react-three/fiber";
import { useEffect } from "react";

const MIN_REST_MS = 60;
const MAX_REST_MS = 800;
const REST_SHARE = 1.5;

export function SoftwarePacer() {
  const setFrameloop = useThree((state) => state.setFrameloop);
  const advance = useThree((state) => state.advance);

  useEffect(() => {
    const origin = performance.now();
    let timer = 0;
    let request = 0;
    const draw = () => {
      const start = performance.now();
      advance((start - origin) / 1000);
      request = requestAnimationFrame(() => {
        request = requestAnimationFrame(() => {
          request = requestAnimationFrame(() => {
            const cost = performance.now() - start;
            timer = window.setTimeout(draw, Math.min(MAX_REST_MS, Math.max(MIN_REST_MS, cost * REST_SHARE)));
          });
        });
      });
    };
    setFrameloop("never");
    draw();
    return () => {
      window.clearTimeout(timer);
      cancelAnimationFrame(request);
      setFrameloop("always");
    };
  }, [setFrameloop, advance]);

  return null;
}
