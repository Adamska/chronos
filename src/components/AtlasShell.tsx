"use client";

import dynamic from "next/dynamic";
import { useEffect } from "react";
import { AmbientSound } from "@/components/atlas/AmbientSound";
import { PeriodMusic } from "@/components/atlas/PeriodMusic";
import { GraphicsNotice } from "@/components/atlas/GraphicsNotice";
import { restoreSharedView, syncUrl } from "@/components/atlas/shareState";
import { CampaignPalette, SearchPill } from "@/components/hud/CampaignPalette";
import { HudOverlay } from "@/components/hud/HudOverlay";
import { LabelOverlay } from "@/components/hud/LabelOverlay";
import { Landing } from "@/components/landing/Landing";
import { ErrorBoundary } from "@/components/ui/ErrorBoundary";
import { StoryIntro } from "@/components/story/StoryIntro";
import { saveProgress } from "@/components/story/progress";
import { pushRecent } from "@/components/hud/recent";
import { DEFAULT_CHRONICLE_ID, findCatalogEntry, loadChronicle } from "@/data/catalog";
import { watchErrors } from "@/lib/report";
import { useT } from "@/i18n/I18nProvider";
import { useAtlasStore } from "@/store/useAtlasStore";
import { useChronosStore } from "@/store/useChronosStore";

function LoadingGlobe() {
  const t = useT();
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <p className="eyebrow animate-pulse">{t("shell.loading")}</p>
    </div>
  );
}

function GlobeUnavailable() {
  const t = useT();
  return (
    <div role="status" className="absolute inset-x-5 top-52 mx-auto max-w-sm text-center md:left-[29rem]">
      <p className="font-display text-[20px] text-ink">{t("webgl.title")}</p>
      <p className="mt-2 text-[15px] text-ink-muted">{t("webgl.body")}</p>
    </div>
  );
}

const AtlasCanvas = dynamic(() => import("@/scene/AtlasCanvas"), { ssr: false, loading: () => <LoadingGlobe /> });

export function AtlasShell() {
  useEffect(() => {
    if (!useChronosStore.getState().campaign) {
      void restoreSharedView().then(async (restored) => {
        if (restored) return;
        useAtlasStore.getState().setLandingOpen(true);
        const fallback = await loadChronicle(DEFAULT_CHRONICLE_ID);
        if (fallback && !useChronosStore.getState().campaign) useChronosStore.getState().loadCampaign(fallback);
      });
    }
    const releaseErrors = watchErrors();
    if (process.env.NODE_ENV === "production" && !useAtlasStore.getState().embedded) void navigator.serviceWorker?.register("/sw.js").catch(() => undefined);
    let timer = 0;
    const schedule = () => {
      window.clearTimeout(timer);
      const { landingOpen, introOpen } = useAtlasStore.getState();
      if (!landingOpen && !introOpen) timer = window.setTimeout(syncUrl, 600);
    };
    const unsubscribeChronos = useChronosStore.subscribe((state, previous) => {
      if (state.campaign && state.campaign !== previous.campaign && findCatalogEntry(state.campaign.id)) pushRecent(state.campaign.id);
      if (state.campaign && state.stepIndex !== previous.stepIndex) {
        saveProgress(state.campaign.id, state.stepIndex);
        if (navigator.userActivation?.hasBeenActive && window.matchMedia("(pointer: coarse)").matches) navigator.vibrate?.(8);
      }
      schedule();
    });
    const unsubscribeAtlas = useAtlasStore.subscribe(schedule);
    return () => {
      releaseErrors();
      window.clearTimeout(timer);
      unsubscribeChronos();
      unsubscribeAtlas();
    };
  }, []);

  return (
    <main className="relative h-dvh w-full overflow-hidden bg-abyss">
      <ErrorBoundary name="AtlasCanvas" fallback={<GlobeUnavailable />}>
        <AtlasCanvas />
      </ErrorBoundary>
      <LabelOverlay />
      <HudOverlay search={<SearchPill />} />
      <StoryIntro />
      <Landing />
      <CampaignPalette />
      <GraphicsNotice />
      <AmbientSound />
      <PeriodMusic />
    </main>
  );
}
