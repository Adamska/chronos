"use client";

import { EmptyPlate } from "@/components/ui/EmptyPlate";
import { useT } from "@/i18n/I18nProvider";
import { useAtlasStore } from "@/store/useAtlasStore";

export function GraphicsNotice() {
  const lost = useAtlasStore((state) => state.contextLost);
  const t = useT();
  if (!lost) return null;
  return (
    <div role="alert" className="pointer-events-auto absolute inset-0 z-50 flex items-center justify-center bg-abyss/80 backdrop-blur-sm">
      <div className="panel rounded-[4px]">
        <EmptyPlate title={t("graphics.title")} body={t("graphics.body")}>
          <button type="button" onClick={() => window.location.reload()} className="button-primary mt-6">
            {t("graphics.reload")}
          </button>
        </EmptyPlate>
      </div>
    </div>
  );
}
