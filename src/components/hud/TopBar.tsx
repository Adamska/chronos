"use client";

import type { ReactNode } from "react";
import { LanguageSwitch } from "@/components/hud/LanguageSwitch";
import { Logo } from "@/components/hud/Logo";
import { Icon } from "@/components/ui/Icon";
import { useT } from "@/i18n/I18nProvider";
import { useAtlasStore } from "@/store/useAtlasStore";
import { type AppMode, useChronosStore } from "@/store/useChronosStore";

const MODES: readonly AppMode[] = ["story", "atlas"];

function switchMode(mode: AppMode): void {
  if (mode === "atlas") useAtlasStore.getState().setIntroOpen(false);
  useChronosStore.getState().setMode(mode);
}

function ModeSwitch() {
  const t = useT();
  const mode = useChronosStore((state) => state.mode);
  return (
    <div role="tablist" aria-label={t("mode.label")} className="panel-light pointer-events-auto flex rounded-[3px] p-1 text-[14px] font-medium">
      {MODES.map((entry) => (
        <button
          key={entry}
          type="button"
          role="tab"
          aria-selected={mode === entry}
          onClick={() => switchMode(entry)}
          className={`min-h-9 rounded-[3px] px-4 transition ${mode === entry ? "bg-ochre-soft text-[#20160a]" : "text-ink-muted hover:text-ink"}`}
        >
          {t(entry === "story" ? "mode.story" : "mode.atlas")}
        </button>
      ))}
    </div>
  );
}

function SettingsButton() {
  const t = useT();
  const open = useAtlasStore((state) => state.panel === "settings");
  const togglePanel = useAtlasStore((state) => state.togglePanel);
  return (
    <button type="button" data-outside-ignore aria-label={t("rail.settings.label")} title={t("rail.settings.label")} aria-expanded={open} onClick={() => togglePanel("settings")} className={`icon-button pointer-events-auto panel-light ${open ? "!text-ochre-soft" : ""}`}>
      <Icon name="settings" />
    </button>
  );
}

function SoundButton() {
  const t = useT();
  const active = useAtlasStore((state) => state.ambientSound);
  const setAmbientSound = useAtlasStore((state) => state.setAmbientSound);
  return (
    <button type="button" aria-label={t("settings.sound.label")} title={t("settings.sound.label")} aria-pressed={active} onClick={() => setAmbientSound(!active)} className={`icon-button panel-light pointer-events-auto narrow:hidden ${active ? "!text-ochre-soft" : ""}`}>
      <Icon name="note" />
    </button>
  );
}

function RecenterButton() {
  const t = useT();
  const adrift = useChronosStore((state) => state.mode === "story" && state.cameraMode === "free");
  if (!adrift) return null;
  const recenter = () => {
    const store = useChronosStore.getState();
    store.goToStep(store.stepIndex);
  };
  return (
    <button type="button" onClick={recenter} className="fade-rise panel-light pointer-events-auto flex min-h-11 items-center gap-2 rounded-[3px] px-4 text-[13.5px] text-ink transition hover:border-ochre/50 narrow:hidden">
      <Icon name="target" className="size-4" />
      {t("camera.recenter")}
    </button>
  );
}

export function TopBar({ search }: { readonly search?: ReactNode }) {
  const t = useT();
  return (
    <div data-hud-zone className="pointer-events-none absolute inset-x-3 top-3 z-20 flex items-center justify-between gap-2 wide:inset-x-5 wide:top-4">
      <div className="flex items-center gap-3 wide:gap-5">
        <button type="button" onClick={() => useAtlasStore.getState().setLandingOpen(true)} className="pointer-events-auto rounded-full" aria-label={t("header.home")}>
          <Logo compact />
        </button>
        <ModeSwitch />
      </div>
      <div className="flex shrink-0 items-center gap-2">
        <RecenterButton />
        {search}
        <SoundButton />
        <SettingsButton />
        <div className="narrow:hidden">
          <LanguageSwitch />
        </div>
      </div>
    </div>
  );
}
