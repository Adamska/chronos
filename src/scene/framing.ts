import { create } from "zustand";
import { useAtlasStore } from "@/store/useAtlasStore";
import { useChronosStore } from "@/store/useChronosStore";

const SHORT_HEIGHT = 520;
const SHORT_SHARE = 0.46;

export const isShort = (width: number, height: number): boolean => width >= 640 && height <= SHORT_HEIGHT;
export const isWide = (width: number, height: number): boolean => width >= 1025 || (width >= 768 && width >= height) || isShort(width, height);

const STORY_COLUMN = 470;
const ATLAS_COLUMN = 340;
const SIDE_CARD = 390;
const DOSSIER = 440;
const TOP_BAR = 64;

interface SheetState {
  readonly height: number;
  readonly setHeight: (height: number) => void;
}

export const useSheetStore = create<SheetState>()((set) => ({ height: 0, setHeight: (height) => set({ height }) }));

const HALF_FOV_TAN = Math.tan((17 * Math.PI) / 180);
const FILL = 0.7;
const GLOBE_FILL = 0.94;
const MIN_ALTITUDE = 0.46;
const MAX_ALTITUDE = 4.4;
const POSTER_ALTITUDE = 6.8;

export function farthestAltitude(width: number, height: number, area: FreeArea): number {
  const free = Math.max(200, Math.min(width - area.left - area.right, height - area.bottom - area.top));
  const apparent = Math.atan(GLOBE_FILL * (free / height) * HALF_FOV_TAN);
  return Math.min(useAtlasStore.getState().landingOpen ? POSTER_ALTITUDE : MAX_ALTITUDE, 1 / Math.sin(apparent) - 1);
}

export function altitudeToFit(radiusDegrees: number, width: number, height: number, area: FreeArea): number {
  const free = Math.min(width - area.left - area.right, height - area.bottom - area.top);
  const reach = FILL * (Math.max(200, free) / height) * HALF_FOV_TAN;
  const angle = (radiusDegrees * Math.PI) / 180;
  return Math.min(farthestAltitude(width, height, area), Math.max(MIN_ALTITUDE, Math.cos(angle) + Math.sin(angle) / reach - 1));
}

export interface FreeArea {
  readonly top: number;
  readonly left: number;
  readonly right: number;
  readonly bottom: number;
}

export function freeArea(width: number, height = window.innerHeight): FreeArea {
  const wide = isWide(width, height);
  const short = isShort(width, height);
  const { landingOpen, introOpen, place, worldEventId, recording, presenting } = useAtlasStore.getState();
  if (recording) return { left: 0, right: 0, bottom: 0, top: 0 };
  if (presenting) return { left: 0, right: 0, bottom: 260, top: 0 };
  if (landingOpen) return { left: wide ? width * 0.42 : 0, right: 0, bottom: wide ? 0 : 330, top: 0 };
  if (introOpen) return { left: wide ? width * 0.44 : 0, right: 0, bottom: wide ? 0 : 300, top: 0 };
  if (!wide) return { left: 0, right: 0, bottom: useSheetStore.getState().height, top: TOP_BAR };
  const { mode, figureId, selection } = useChronosStore.getState();
  const card = mode === "story" ? figureId || selection : place || worldEventId;
  if (short) return { left: mode === "story" ? width * SHORT_SHARE : ATLAS_COLUMN, right: 0, bottom: mode === "story" ? 0 : 90, top: TOP_BAR };
  const dossier = mode === "story" && selection !== null;
  return { left: mode === "story" ? STORY_COLUMN : ATLAS_COLUMN, right: dossier ? DOSSIER : card ? SIDE_CARD : 0, bottom: 90, top: TOP_BAR };
}
