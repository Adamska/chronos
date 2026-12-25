import { create } from "zustand";

export type QualityTier = "high" | "balanced" | "low";

export interface QualitySettings {
  readonly dpr: readonly [number, number];
  readonly stars: number;
  readonly life: number;
  readonly detail: number;
}

export const QUALITY_SETTINGS: Record<QualityTier, QualitySettings> = {
  high: { dpr: [1, 2], stars: 2600, life: 1, detail: 1 },
  balanced: { dpr: [1, 1.6], stars: 1500, life: 0.75, detail: 0.6 },
  low: { dpr: [0.85, 1.25], stars: 700, life: 0.4, detail: 0.35 },
};

const STRAINED: QualitySettings = { dpr: [0.5, 0.5], stars: 300, life: 0.2, detail: 0.35 };

const RANK: Record<QualityTier, number> = { low: 0, balanced: 1, high: 2 };

function detectInitialTier(): QualityTier {
  if (typeof navigator === "undefined") return "balanced";
  const cores = navigator.hardwareConcurrency || 4;
  const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8;
  const coarsePointer = typeof matchMedia !== "undefined" && matchMedia("(pointer: coarse)").matches;
  if (coarsePointer || cores <= 4 || memory <= 4) return "balanced";
  return "high";
}

interface QualityState {
  tier: QualityTier;
  pinned: boolean;
  strained: boolean;
  software: boolean;
  pin: (tier: QualityTier | null) => void;
  spare: (tier: QualityTier) => void;
  strain: () => void;
  emulate: () => void;
  relax: () => void;
}

export const useQualityStore = create<QualityState>()((set) => ({
  tier: detectInitialTier(),
  pinned: false,
  strained: false,
  software: false,
  emulate: () => set((state) => (state.pinned ? { software: true } : { software: true, tier: "low", strained: true })),
  strain: () => set((state) => (state.pinned || state.strained ? {} : { tier: "low", strained: true })),
  relax: () => set({ strained: false }),
  spare: (tier) => set((state) => (state.pinned || RANK[tier] >= RANK[state.tier] ? {} : { tier })),
  pin: (tier) =>
    set(({ software }) => {
      if (tier) return { tier, pinned: true, strained: false };
      return { tier: software ? "low" : detectInitialTier(), pinned: false, strained: software };
    }),
}));

export const useQuality = (): QualitySettings => useQualityStore((state) => (state.strained ? STRAINED : QUALITY_SETTINGS[state.tier]));

const SOFTWARE_RENDERER = /swiftshader|llvmpipe|softpipe|software|basic render/i;

export function isSoftwareRenderer(gl: WebGLRenderingContext | WebGL2RenderingContext): boolean {
  const info = gl.getExtension("WEBGL_debug_renderer_info");
  return SOFTWARE_RENDERER.test(String(gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER)));
}
