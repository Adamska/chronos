"use client";

import { stepDwellSeconds } from "@/components/hud/usePlayback";
import { present } from "@/components/story/Presentation";
import { Icon, PlayIcon } from "@/components/ui/Icon";
import { useT } from "@/i18n/I18nProvider";
import { useAtlasStore } from "@/store/useAtlasStore";
import { useChronosStore } from "@/store/useChronosStore";
import type { StoryStep } from "@/types/story";

export function StoryControls({ steps, index }: { readonly steps: readonly StoryStep[]; readonly index: number }) {
  const t = useT();
  const isPlaying = useChronosStore((state) => state.isPlaying);
  const togglePlaying = useChronosStore((state) => state.togglePlaying);
  const stepStory = useChronosStore((state) => state.stepStory);
  const narrating = useAtlasStore((state) => state.narration);
  const setNarration = useAtlasStore((state) => state.setNarration);
  const speech = typeof window !== "undefined" && "speechSynthesis" in window;
  const step = steps[index];
  const following = steps[index + 1];
  return (
    <footer className="relative flex items-center gap-1 border-t border-hairline px-3 py-2.5">
      {isPlaying && !narrating && step ? (
        <span key={step.id} aria-hidden className="step-fill absolute inset-x-0 -top-px h-[2px] bg-ochre" style={{ "--dwell": `${stepDwellSeconds(step.narration)}s` } as React.CSSProperties} />
      ) : null}
      <button type="button" className="icon-button" disabled={index <= 0} onClick={() => stepStory(-1)} aria-label={t("story.previous")} title={t("story.previous")}>
        <Icon name="previous" />
      </button>
      <button type="button" className="icon-button" onClick={togglePlaying} aria-label={isPlaying ? t("story.pause") : t("story.play")} title={isPlaying ? t("story.pause") : t("story.play")}>
        <PlayIcon playing={isPlaying} />
      </button>
      {speech ? (
        <button type="button" className={`icon-button ${narrating ? "!text-ochre-soft" : ""}`} aria-pressed={narrating} onClick={() => setNarration(!narrating)} aria-label={t("settings.narration.label")} title={t("settings.narration.label")}>
          <Icon name={narrating ? "sound" : "muted"} />
        </button>
      ) : null}
      <button type="button" className="icon-button max-md:hidden" onClick={present} aria-label={t("story.present")} title={`${t("story.present")} (P)`}>
        <Icon name="present" />
      </button>
      {following ? (
        <button
          type="button"
          onClick={() => stepStory(1)}
          aria-label={t("story.next")}
          className="ml-auto flex min-h-11 min-w-0 max-w-[54%] items-center gap-2.5 rounded-[3px] bg-[linear-gradient(180deg,#e8d0a0,#c9a266)] py-1.5 pl-5 pr-3.5 text-left text-[14px] font-semibold text-[#20160a] transition hover:bg-[#f0d9ac] active:scale-[0.97]"
        >
          <span className="truncate">{following.title}</span>
          <Icon name="next" className="size-4 shrink-0" />
        </button>
      ) : null}
    </footer>
  );
}
