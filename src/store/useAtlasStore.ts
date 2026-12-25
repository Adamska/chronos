import { create } from "zustand";
import type { Season } from "@/data/environment";
import { type AppMode, useChronosStore } from "@/store/useChronosStore";
import type { LonLat } from "@/types/chronicle";

export type Lens = "none" | "travel" | "known";
export type Panel = "none" | "settings";
export type BaseMap = "countries" | "religions" | "languages" | "population" | "none";
export type Overlay = "events" | "trade" | "cities" | "physical";

export const BASE_MAPS: readonly BaseMap[] = ["countries", "religions", "languages", "population", "none"];
export const OVERLAYS: readonly Overlay[] = ["events", "trade", "cities", "physical"];

export interface TravelOrigin {
  readonly coordinates: LonLat;
  readonly label: string;
}

export interface HoverPoint {
  readonly coordinates: LonLat;
  readonly clientX: number;
  readonly clientY: number;
}

export interface PlaceQuery {
  readonly coordinates: LonLat;
  readonly nonce: number;
}

const prefersReducedMotion = (): boolean =>
  typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;

interface AtlasState {
  baseMap: BaseMap;
  overlays: Record<Overlay, boolean>;
  storyBorders: boolean;
  lens: Lens;
  panel: Panel;
  place: PlaceQuery | null;
  worldEventId: string | null;
  travelOrigin: TravelOrigin | null;
  knownPerspective: string;
  season: Season;
  hover: HoverPoint | null;
  followed: string | null;
  reducedMotion: boolean;
  stillFigures: boolean;
  contextLost: boolean;
  landingOpen: boolean;
  introOpen: boolean;
  compareYear: number | null;
  posterNonce: number;
  recording: boolean;
  presenting: boolean;
  oldMap: string | null;
  oldMapOpacity: number;
  oldMapTrace: boolean;
  embedded: boolean;
  ambientSound: boolean;
  pace: Pace;
  music: boolean;
  setBaseMap: (baseMap: BaseMap) => void;
  toggleOverlay: (overlay: Overlay) => void;
  toggleStoryBorders: () => void;
  setLens: (lens: Lens) => void;
  togglePanel: (panel: Panel) => void;
  queryPlace: (coordinates: LonLat | null) => void;
  showWorldEvent: (id: string | null) => void;
  setTravelOrigin: (origin: TravelOrigin | null) => void;
  setKnownPerspective: (id: string) => void;
  setSeason: (season: Season) => void;
  setHover: (hover: HoverPoint | null) => void;
  follow: (name: string | null) => void;
  setReducedMotion: (value: boolean) => void;
  setContextLost: (value: boolean) => void;
  setLandingOpen: (value: boolean) => void;
  setIntroOpen: (value: boolean) => void;
  toggleCompare: () => void;
  setCompareYear: (year: number | null) => void;
  requestPoster: () => void;
  setAmbientSound: (value: boolean) => void;
  cyclePace: () => void;
  setMusic: (value: boolean) => void;
  setRecording: (value: boolean) => void;
  setPresenting: (presenting: boolean) => void;
  showOldMap: (id: string | null) => void;
}

const PACES = [1, 2, 0.5] as const;
export type Pace = (typeof PACES)[number];

let placeNonce = 0;

export const useAtlasStore = create<AtlasState>()((set, get) => ({
  baseMap: "countries",
  overlays: { events: true, trade: false, cities: false, physical: false },
  storyBorders: false,
  lens: "none",
  panel: "none",
  place: null,
  worldEventId: null,
  travelOrigin: null,
  knownPerspective: "latin-europe",
  season: "summer",
  hover: null,
  followed: null,
  reducedMotion: prefersReducedMotion(),
  stillFigures: false,
  contextLost: false,
  landingOpen: false,
  introOpen: false,
  compareYear: null,
  posterNonce: 0,
  recording: false,
  presenting: false,
  oldMap: null,
  oldMapOpacity: 1,
  oldMapTrace: false,
  embedded: false,
  ambientSound: false,
  pace: 1,
  music: false,
  setBaseMap: (baseMap) => set({ baseMap, oldMap: null }),
  showOldMap: (oldMap) => set({ oldMap, oldMapOpacity: 1 }),
  toggleOverlay: (overlay) => set({ overlays: { ...get().overlays, [overlay]: !get().overlays[overlay] } }),
  toggleStoryBorders: () => set({ storyBorders: !get().storyBorders }),
  setLens: (lens) => set({ lens: get().lens === lens ? "none" : lens }),
  togglePanel: (panel) => set({ panel: get().panel === panel ? "none" : panel }),
  queryPlace: (coordinates) => {
    placeNonce += 1;
    set({ place: coordinates ? { coordinates, nonce: placeNonce } : null, worldEventId: null });
  },
  showWorldEvent: (worldEventId) => set({ worldEventId, place: null }),
  setTravelOrigin: (travelOrigin) => set({ travelOrigin }),
  setKnownPerspective: (knownPerspective) => set({ knownPerspective }),
  setSeason: (season) => set({ season }),
  setHover: (hover) => set({ hover }),
  follow: (name) => set({ followed: name === get().followed ? null : name, ...(name ? { baseMap: "countries" as const } : {}) }),
  setReducedMotion: (reducedMotion) => set({ reducedMotion }),
  setContextLost: (contextLost) => set({ contextLost }),
  setLandingOpen: (landingOpen) => set({ landingOpen }),
  setIntroOpen: (introOpen) => set({ introOpen }),
  toggleCompare: () => {
    if (get().compareYear !== null) {
      set({ compareYear: null });
      return;
    }
    set({ compareYear: Math.round(useChronosStore.getState().year - 200) });
  },
  setCompareYear: (compareYear) => set({ compareYear }),
  requestPoster: () => set({ posterNonce: get().posterNonce + 1 }),
  setAmbientSound: (ambientSound) => set({ ambientSound }),
  cyclePace: () => set({ pace: PACES[(PACES.indexOf(get().pace) + 1) % PACES.length] ?? 1 }),
  setMusic: (music) => set({ music }),
  setPresenting: (presenting) => set({ presenting, panel: "none" }),
  setRecording: (recording) => set({ recording, panel: "none" }),
}));

export function politicalVisible(mode: AppMode, state: Pick<AtlasState, "baseMap" | "storyBorders" | "compareYear"> = useAtlasStore.getState()): boolean {
  return mode === "atlas" ? state.baseMap === "countries" : state.storyBorders || state.compareYear !== null;
}

export function overlayVisible(overlay: Overlay): boolean {
  return useChronosStore.getState().mode === "atlas" && useAtlasStore.getState().overlays[overlay];
}
