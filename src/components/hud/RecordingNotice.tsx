"use client";

import { useT } from "@/i18n/I18nProvider";
import { useAtlasStore } from "@/store/useAtlasStore";

export function RecordingNotice() {
  const t = useT();
  return (
    <div role="status" className="pointer-events-auto absolute left-1/2 top-4 z-20 flex -translate-x-1/2 items-center gap-3 rounded-[3px] py-1.5 pl-5 pr-1.5 text-[14px] text-ink panel">
      <span aria-hidden className="size-2.5 animate-pulse rounded-full bg-[#c4452c]" />
      {t("clip.recording")}
      <button type="button" onClick={() => useAtlasStore.getState().setRecording(false)} className="min-h-10 rounded-[3px] px-4 font-semibold text-ochre-soft hover:bg-ink/10">
        {t("clip.stop")}
      </button>
    </div>
  );
}
