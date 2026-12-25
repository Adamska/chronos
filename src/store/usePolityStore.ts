import { create } from "zustand";
import type { PolityLabel } from "@/geo/borderRaster";

interface PolityState {
  labels: readonly PolityLabel[];
  past: readonly PolityLabel[];
  setLabels: (labels: readonly PolityLabel[]) => void;
  setPast: (past: readonly PolityLabel[]) => void;
}

export const usePolityStore = create<PolityState>()((set) => ({
  labels: [],
  past: [],
  setLabels: (labels) => set({ labels }),
  setPast: (past) => set({ past }),
}));
