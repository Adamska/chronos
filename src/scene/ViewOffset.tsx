"use client";

import { useFrame } from "@react-three/fiber";
import { useMemo } from "react";
import type { PerspectiveCamera } from "three";
import { freeArea } from "@/scene/framing";
import { easeToward } from "@/scene/temporal";

const EPSILON = 0.05;

export function ViewOffset() {
  const offset = useMemo(() => ({ x: 0, y: 0, width: 0, height: 0 }), []);

  useFrame(({ camera, size }, delta) => {
    const area = freeArea(size.width, size.height);
    const goalX = -(area.left - area.right) / 2;
    const goalY = (area.bottom - area.top) / 2;
    const settled = Math.abs(goalX - offset.x) < EPSILON && Math.abs(goalY - offset.y) < EPSILON;
    if (settled && offset.width === size.width && offset.height === size.height) return;
    const instant = settled || offset.width === 0;
    offset.x = instant ? goalX : easeToward(offset.x, goalX, delta, 3.2);
    offset.y = instant ? goalY : easeToward(offset.y, goalY, delta, 3.2);
    offset.width = size.width;
    offset.height = size.height;
    (camera as PerspectiveCamera).setViewOffset(size.width, size.height, offset.x, offset.y, size.width, size.height);
  });

  return null;
}
