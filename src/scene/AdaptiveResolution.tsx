"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo } from "react";
import { useQualityStore } from "@/scene/quality";

const WINDOW = 60;
const WINDOW_SECONDS = 3;
const CRAWL_SECONDS = 1 / 10;
const CRAWLING_WINDOWS = 2;
const BUDGET_SECONDS = 1 / 50;
const SLOW_SHARE = 0.35;
const STEP = 0.85;
const FLOOR = 0.75;
const CLEAN_WINDOWS = 10;
const RECOVERIES = 3;
const WARMUP_SECONDS = 4;
const LOW_CHARGE = 0.2;

interface Battery extends EventTarget {
  readonly level: number;
  readonly charging: boolean;
}

function watchBattery(): () => void {
  let battery: Battery | null = null;
  let closed = false;
  const check = () => {
    if (battery && !battery.charging && battery.level <= LOW_CHARGE) useQualityStore.getState().spare("low");
  };
  const source = navigator as Navigator & { getBattery?: () => Promise<Battery> };
  void source.getBattery?.().then((found) => {
    if (closed) return;
    battery = found;
    found.addEventListener("levelchange", check);
    found.addEventListener("chargingchange", check);
    check();
  }, () => undefined);
  return () => {
    closed = true;
    battery?.removeEventListener("levelchange", check);
    battery?.removeEventListener("chargingchange", check);
  };
}

function lowerDetail(): void {
  const { tier, spare } = useQualityStore.getState();
  spare(tier === "high" ? "balanced" : "low");
}

export function AdaptiveResolution() {
  const setDpr = useThree((state) => state.setDpr);
  const gl = useThree((state) => state.gl);
  const sample = useMemo(() => ({ frames: 0, slow: 0, span: 0, crawling: 0, stalled: false, elapsed: 0, clean: 0, recoveries: 0, full: 0 }), []);

  useEffect(watchBattery, []);

  useFrame(({ frameloop }, delta) => {
    sample.elapsed += delta;
    if (sample.elapsed < WARMUP_SECONDS || frameloop !== "always") return;
    const stalled = delta > 0.25;
    const hitch = stalled && !sample.stalled;
    sample.stalled = stalled;
    if (hitch) return;
    sample.span += delta;
    sample.frames += 1;
    if (delta > BUDGET_SECONDS) sample.slow += 1;
    if (sample.frames < WINDOW && sample.span < WINDOW_SECONDS) return;
    sample.crawling = sample.span / sample.frames > CRAWL_SECONDS ? sample.crawling + 1 : 0;
    const struggling = sample.slow / sample.frames > SLOW_SHARE;
    sample.clean = sample.slow > 1 ? 0 : sample.clean + 1;
    sample.frames = 0;
    sample.slow = 0;
    sample.span = 0;
    if (sample.crawling >= CRAWLING_WINDOWS) {
      sample.crawling = 0;
      window.setTimeout(useQualityStore.getState().strain, 0);
      return;
    }
    const current = gl.getPixelRatio();
    if (!struggling) {
      if (useQualityStore.getState().strained && sample.clean >= CLEAN_WINDOWS && sample.recoveries < RECOVERIES) {
        sample.clean = 0;
        sample.recoveries += 1;
        window.setTimeout(useQualityStore.getState().relax, 0);
        return;
      }
      if (current >= sample.full || sample.clean < CLEAN_WINDOWS || sample.recoveries >= RECOVERIES) return;
      sample.clean = 0;
      sample.recoveries += 1;
      setDpr(Math.min(sample.full, current / STEP));
      return;
    }
    sample.full = Math.max(sample.full, current);
    if (current <= FLOOR) {
      sample.elapsed = 0;
      window.setTimeout(lowerDetail, 0);
      return;
    }
    setDpr(Math.max(FLOOR, current * STEP));
    sample.elapsed = WARMUP_SECONDS - 1;
  });

  return null;
}
