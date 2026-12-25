"use client";

import { type ReactNode, useRef, useState } from "react";
import { AtlasPanel } from "@/components/atlas/AtlasPanel";
import { AtlasTimeline } from "@/components/atlas/AtlasTimeline";
import { CurtainHandle } from "@/components/atlas/CurtainHandle";
import { FollowedState } from "@/components/atlas/FollowState";
import { GlobeHover } from "@/components/atlas/GlobeHover";
import { PlaceCard } from "@/components/atlas/PlaceCard";
import { SettingsPanel } from "@/components/atlas/SettingsPanel";
import { TravelReadout } from "@/components/atlas/TravelReadout";
import { useOutsideClick } from "@/components/atlas/useOutsideClick";
import { EventDossier } from "@/components/dossier/EventDossier";
import { FirstSteps } from "@/components/hud/FirstSteps";
import { EmbedBar } from "@/components/hud/EmbedBar";
import { MapOutline } from "@/components/hud/MapOutline";
import { RecordingNotice } from "@/components/hud/RecordingNotice";
import { TopBar } from "@/components/hud/TopBar";
import { useHotkeys } from "@/components/hud/useHotkeys";
import { usePlayback } from "@/components/hud/usePlayback";
import { ActCard } from "@/components/story/ActCard";
import { FigureCard } from "@/components/story/FigureCard";
import { Presentation } from "@/components/story/Presentation";
import { StoryPanel } from "@/components/story/StoryPanel";
import { StoryTimeline } from "@/components/story/StoryTimeline";
import { usePreloadNext } from "@/components/story/usePreloadNext";
import { Icon } from "@/components/ui/Icon";
import { useCompact } from "@/components/ui/useMediaQuery";
import { useT } from "@/i18n/I18nProvider";
import { useAtlasStore } from "@/store/useAtlasStore";
import { useChronosStore } from "@/store/useChronosStore";

const closePanel = () => useAtlasStore.setState({ panel: "none" });

function Settings() {
  const open = useAtlasStore((state) => state.panel === "settings");
  const root = useRef<HTMLDivElement>(null);
  useOutsideClick(root, closePanel, open);
  if (!open) return null;
  return (
    <div ref={root} data-hud-zone className="pointer-events-auto absolute right-3 top-[68px] z-30 w-[min(21rem,calc(100vw-1.5rem))] wide:right-5 wide:top-[76px]">
      <SettingsPanel />
    </div>
  );
}

function StoryLayout() {
  return (
    <>
      <div className="absolute inset-x-0 bottom-0 flex flex-col wide:inset-x-auto wide:bottom-24 wide:left-5 wide:top-[76px] wide:w-[27rem] short:bottom-4 short:left-4 short:top-[68px] short:w-[44vw]">
        <StoryPanel />
      </div>
      <div className="absolute inset-x-0 bottom-0 z-20 flex flex-col wide:inset-x-auto wide:right-5 wide:top-[76px] wide:max-h-[calc(100%-11rem)] wide:w-[22rem]">
        <FigureCard />
      </div>
      <ActCard />
      <div className="absolute inset-x-5 bottom-5 narrow:hidden short:hidden">
        <StoryTimeline />
      </div>
    </>
  );
}

function AtlasLayout() {
  const t = useT();
  const compact = useCompact();
  const [open, setOpen] = useState(false);
  return (
    <>
      {compact ? null : (
        <div className="absolute bottom-[118px] left-5 top-[76px] flex w-[21rem] flex-col">
          <AtlasPanel />
        </div>
      )}
      <div className="absolute inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] wide:inset-x-5 wide:bottom-5">
        <button type="button" onClick={() => setOpen(true)} className="panel-light pointer-events-auto mb-2.5 flex min-h-11 items-center gap-2 rounded-[3px] px-4 text-[14px] font-medium text-ink wide:hidden">
          <Icon name="layers" className="size-[18px]" />
          {t("atlas.open")}
        </button>
        <FollowedState />
        <AtlasTimeline />
      </div>
      {compact && open ? (
        <div className="fade-rise absolute inset-x-0 bottom-0 z-20">
          <AtlasPanel onDismiss={() => setOpen(false)} />
        </div>
      ) : null}
      <div className="absolute inset-x-0 bottom-0 z-20 flex flex-col wide:inset-x-auto wide:bottom-auto wide:right-5 wide:top-[76px] wide:max-h-[calc(100%-13rem)] wide:w-[22rem]">
        <PlaceCard />
      </div>
      <TravelReadout />
      <GlobeHover />
    </>
  );
}

export function HudOverlay({ search }: { readonly search?: ReactNode }) {
  usePlayback();
  useHotkeys();
  usePreloadNext();
  const staged = useAtlasStore((state) => state.landingOpen || state.introOpen);
  const landingOpen = useAtlasStore((state) => state.landingOpen);
  const mode = useChronosStore((state) => state.mode);
  const recording = useAtlasStore((state) => state.recording);
  const presenting = useAtlasStore((state) => state.presenting);
  const embedded = useAtlasStore((state) => state.embedded);
  if (landingOpen) return null;
  if (recording) return <RecordingNotice />;
  if (presenting && mode === "story") return <Presentation />;

  return (
    <div className={`pointer-events-none absolute inset-0 ${staged ? "z-[35]" : "z-10"}`}>
      {embedded ? <EmbedBar /> : <TopBar search={search} />}
      <Settings />
      {staged ? null : <CurtainHandle />}
      {staged ? null : mode === "story" ? <StoryLayout /> : <AtlasLayout />}
      {staged || embedded ? null : <FirstSteps />}
      {staged ? null : <EventDossier />}
      {staged ? null : <MapOutline />}
    </div>
  );
}
