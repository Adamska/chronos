import { create } from "zustand";

const OPENING_SECONDS = 5.6;
const ARRIVAL_SECONDS = 2.4;
const HASTE = 5;

interface GlobeReveal {
  readonly ready: boolean;
}

export const useGlobeReveal = create<GlobeReveal>()(() => ({ ready: false }));

let progress = 0;
let hurried = false;

const hurry = (): void => {
  hurried = true;
};

export const globeReveal = (): number => progress;

export const figuresAwake = (): number => {
  const share = Math.min(1, Math.max(0, (progress - 0.62) / 0.38));
  return share * share * (3 - 2 * share);
};

export function advanceReveal(delta: number, opening: boolean, still: boolean): number {
  if (!useGlobeReveal.getState().ready) {
    useGlobeReveal.setState({ ready: true });
    (["pointerdown", "wheel", "keydown"] as const).forEach((type) => window.addEventListener(type, hurry, { once: true, passive: true }));
  }
  const pace = (hurried ? HASTE : 1) / (opening ? OPENING_SECONDS : ARRIVAL_SECONDS);
  progress = still ? 1 : Math.min(1, progress + Math.min(delta, 0.05) * pace);
  return progress;
}
