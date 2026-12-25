import { create } from "zustand";
import { storyOf } from "@/data/story";
import { figureExtent, stepExtent } from "@/data/storyExtent";
import type { CameraKeyframe, ChronicleCampaign } from "@/types/chronicle";
import { TIMELINE_MAX_YEAR, TIMELINE_MIN_YEAR } from "@/types/chronicle";

export type Selection =
  | { readonly kind: "event"; readonly id: string }
  | { readonly kind: "arc"; readonly id: string };

export interface CameraRequest {
  readonly keyframe: CameraKeyframe;
  readonly nonce: number;
}

export type CameraMode = "directed" | "free";
export type AppMode = "story" | "atlas";

interface ChronosState {
  mode: AppMode;
  stepIndex: number;
  figureId: string | null;
  campaign: ChronicleCampaign | null;
  campaignNonce: number;
  year: number;
  isPlaying: boolean;
  yearsPerSecond: number;
  selection: Selection | null;
  cameraRequest: CameraRequest | null;
  cameraMode: CameraMode;
  paletteOpen: boolean;
}

interface ChronosActions {
  loadCampaign: (campaign: ChronicleCampaign) => void;
  setYear: (year: number) => void;
  setPlaying: (playing: boolean) => void;
  togglePlaying: () => void;
  select: (selection: Selection | null) => void;
  focusEvent: (eventId: string) => void;
  requestCamera: (keyframe: CameraKeyframe) => void;
  yieldCamera: () => void;
  setPaletteOpen: (open: boolean) => void;
  setMode: (mode: AppMode) => void;
  goToStep: (index: number) => void;
  stepStory: (direction: 1 | -1) => void;
  showFigure: (figureId: string | null) => void;
}

export type ChronosStore = ChronosState & ChronosActions;

const clampYear = (year: number): number => Math.min(TIMELINE_MAX_YEAR, Math.max(TIMELINE_MIN_YEAR, year));

const playbackSpeedFor = (campaign: ChronicleCampaign): number =>
  Math.max(2, (campaign.endYear - campaign.startYear) / 75);

let cameraNonce = 0;

function stepKeyframe(campaign: ChronicleCampaign, index: number): CameraKeyframe | null {
  const step = storyOf(campaign).steps[index];
  if (!step) return null;
  const extent = stepExtent(campaign, step);
  return { id: step.id, year: step.year, title: step.title, caption: step.narration, target: extent?.center ?? step.target, altitude: step.altitude, tilt: Math.min(16, step.tilt), extent: extent?.radius };
}

export const useChronosStore = create<ChronosStore>()((set, get) => ({
  mode: "story",
  stepIndex: 0,
  figureId: null,
  campaign: null,
  campaignNonce: 0,
  year: 1000,
  isPlaying: false,
  yearsPerSecond: 12,
  selection: null,
  cameraRequest: null,
  cameraMode: "directed",
  paletteOpen: false,

  loadCampaign: (campaign) => {
    const opening = stepKeyframe(campaign, 0) ?? campaign.chapters[0];
    cameraNonce += 1;
    set((state) => ({
      campaign,
      mode: "story",
      stepIndex: 0,
      figureId: null,
      campaignNonce: state.campaignNonce + 1,
      year: opening?.year ?? campaign.startYear,
      isPlaying: false,
      yearsPerSecond: playbackSpeedFor(campaign),
      selection: null,
      cameraMode: "directed",
      cameraRequest: opening ? { keyframe: opening, nonce: cameraNonce } : null,
      paletteOpen: false,
    }));
  },

  setYear: (year) => set({ year: clampYear(year) }),

  setPlaying: (playing) => {
    const { campaign, year, mode, stepIndex } = get();
    if (playing && mode === "story" && campaign && stepIndex >= storyOf(campaign).steps.length - 1) get().goToStep(0);
    if (playing && mode === "atlas" && year >= TIMELINE_MAX_YEAR - 1) set({ year: TIMELINE_MIN_YEAR });
    set(playing ? { isPlaying: true, cameraMode: "directed" } : { isPlaying: false });
  },

  togglePlaying: () => get().setPlaying(!get().isPlaying),

  select: (selection) => set({ selection }),

  focusEvent: (eventId) => {
    const event = get().campaign?.events.find((entry) => entry.id === eventId);
    if (!event) return;
    cameraNonce += 1;
    const keyframe: CameraKeyframe = {
      id: `focus-${event.id}`,
      year: event.year,
      title: event.title,
      caption: event.summary,
      target: event.coordinates,
      altitude: 1.05,
      tilt: 24,
      eventId: event.id,
    };
    set({ year: event.year, selection: { kind: "event", id: event.id }, cameraMode: "directed", cameraRequest: { keyframe, nonce: cameraNonce } });
  },

  requestCamera: (keyframe) => {
    cameraNonce += 1;
    set({ cameraMode: "directed", cameraRequest: { keyframe, nonce: cameraNonce } });
  },

  yieldCamera: () => {
    if (get().cameraMode !== "free") set({ cameraMode: "free" });
  },

  setPaletteOpen: (open) => set({ paletteOpen: open }),

  setMode: (mode) => {
    if (get().mode === mode) return;
    set({ mode, isPlaying: false, selection: null, figureId: null, yearsPerSecond: mode === "atlas" ? 40 : get().yearsPerSecond });
    if (mode === "story") {
      get().goToStep(get().stepIndex);
      return;
    }
    const { campaign, stepIndex, year } = get();
    const view = campaign ? stepKeyframe(campaign, stepIndex) : null;
    if (view) get().requestCamera({ id: "atlas", year, title: "", caption: "", target: view.target, altitude: 1.75, tilt: 0 });
  },

  goToStep: (index) => {
    const campaign = get().campaign;
    const steps = campaign ? storyOf(campaign).steps : [];
    const clamped = Math.min(steps.length - 1, Math.max(0, index));
    const keyframe = campaign ? stepKeyframe(campaign, clamped) : null;
    if (!keyframe) return;
    cameraNonce += 1;
    set({
      mode: "story",
      stepIndex: clamped,
      selection: null,
      cameraMode: "directed",
      cameraRequest: { keyframe, nonce: cameraNonce },
    });
  },

  stepStory: (direction) => get().goToStep(get().stepIndex + direction),

  showFigure: (figureId) => {
    const { campaign, figureId: previous, stepIndex, cameraMode } = get();
    const next = previous === figureId ? null : figureId;
    set({ figureId: next });
    const figure = campaign && next ? storyOf(campaign).figures.find((entry) => entry.id === next) : undefined;
    const extent = figure ? figureExtent(figure) : null;
    if (figure && extent) {
      get().requestCamera({ id: `life-${figure.id}`, year: get().year, title: figure.name, caption: figure.role, target: extent.center, altitude: 1.4, tilt: 6, extent: extent.radius });
    } else if (previous && !next && cameraMode === "directed") {
      const keyframe = campaign ? stepKeyframe(campaign, stepIndex) : null;
      if (keyframe) get().requestCamera(keyframe);
    }
  },
}));
