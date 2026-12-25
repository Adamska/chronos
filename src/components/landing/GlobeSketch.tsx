"use client";

import { useEffect, useState } from "react";
import { useGlobeReveal } from "@/scene/reveal";

const FADE_MS = 1100;

export function GlobeSketch({ drawn }: { readonly drawn: boolean }) {
  const ready = useGlobeReveal((state) => state.ready);
  const [gone, setGone] = useState(false);
  useEffect(() => {
    if (!ready) return;
    const timer = window.setTimeout(() => setGone(true), FADE_MS);
    return () => window.clearTimeout(timer);
  }, [ready]);
  if (gone) return null;
  const pose = drawn ? "globe-sketch-drawn left-1/2 wide:left-[calc(50%+14rem)]" : "globe-sketch";
  return <img src="/generated/globe-lines.svg" alt="" fetchPriority="high" className={`${pose} pointer-events-none absolute transition-opacity duration-1000 ${ready ? "opacity-0" : "opacity-100"}`} />;
}
