"use client";

import { ShareActions } from "@/components/atlas/ShareActions";
import { LanguageSwitch } from "@/components/hud/LanguageSwitch";
import { SwitchTrack } from "@/components/ui/Switch";
import { useT } from "@/i18n/I18nProvider";
import { type QualityTier, useQualityStore } from "@/scene/quality";
import { useAtlasStore } from "@/store/useAtlasStore";

const TIERS: readonly (QualityTier | "auto")[] = ["auto", "high", "balanced", "low"];

function Toggle({ label, hint, checked, onChange }: { label: string; hint: string; checked: boolean; onChange: (value: boolean) => void }) {
  return (
    <button type="button" role="switch" aria-checked={checked} onClick={() => onChange(!checked)} className="flex w-full items-center justify-between gap-4 py-2.5 text-left">
      <span>
        <span className="block text-[14px] text-ink">{label}</span>
        <span className="block text-[12.5px] leading-snug text-ink-muted">{hint}</span>
      </span>
      <SwitchTrack on={checked} />
    </button>
  );
}

export function SettingsPanel() {
  const tier = useQualityStore((state) => state.tier);
  const pinned = useQualityStore((state) => state.pinned);
  const pin = useQualityStore((state) => state.pin);
  const reducedMotion = useAtlasStore((state) => state.reducedMotion);
  const setReducedMotion = useAtlasStore((state) => state.setReducedMotion);
  const narration = useAtlasStore((state) => state.narration);
  const setNarration = useAtlasStore((state) => state.setNarration);
  const speechAvailable = typeof window !== "undefined" && "speechSynthesis" in window;
  const ambientSound = useAtlasStore((state) => state.ambientSound);
  const setAmbientSound = useAtlasStore((state) => state.setAmbientSound);
  const music = useAtlasStore((state) => state.music);
  const setMusic = useAtlasStore((state) => state.setMusic);
  const t = useT();

  return (
    <section aria-label={t("rail.settings.label")} className="glass-panel pointer-events-auto rounded-2xl p-5">
      <h2 className="mb-3 font-display text-[19px] font-medium text-ink">{t("rail.settings.label")}</h2>
      <p className="text-[14px] text-ink">{t("settings.quality")}</p>
      <div className="mt-1.5 grid grid-cols-4 gap-1 rounded-[3px] bg-white/[0.04] p-0.5 text-[12.5px]">
        {TIERS.map((option) => {
          const active = option === "auto" ? !pinned : pinned && tier === option;
          return (
            <button
              key={option}
              type="button"
              aria-pressed={active}
              onClick={() => pin(option === "auto" ? null : option)}
              className={`min-h-9 rounded-[3px] px-2 transition ${active ? "bg-white/10 text-ink" : "text-ink-muted hover:text-ink"}`}
            >
              {t(`settings.tier.${option}`)}
            </button>
          );
        })}
      </div>
      <p className="mt-1.5 text-[12.5px] text-ink-muted">
        {t(`settings.current.${tier}`)}
        {pinned ? "" : t("settings.adaptive")}.
      </p>
      <div className="mt-2 divide-y divide-white/[0.06] border-t border-hairline">
        <Toggle label={t("settings.motion.label")} hint={t("settings.motion.hint")} checked={reducedMotion} onChange={setReducedMotion} />
        <Toggle label={t("settings.sound.label")} hint={t("settings.sound.hint")} checked={ambientSound} onChange={setAmbientSound} />
        <Toggle label={t("settings.music.label")} hint={t("settings.music.hint")} checked={music} onChange={setMusic} />
        {speechAvailable ? (
          <Toggle label={t("settings.narration.label")} hint={t("settings.narration.hint")} checked={narration} onChange={setNarration} />
        ) : null}
      </div>
      <div className="flex justify-center border-t border-hairline pt-3 md:hidden">
        <LanguageSwitch />
      </div>
      <ShareActions />
    </section>
  );
}
