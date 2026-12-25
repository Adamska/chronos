"use client";

import { buildShareUrl } from "@/components/atlas/shareState";
import { Logo } from "@/components/hud/Logo";
import { useT } from "@/i18n/I18nProvider";

export function EmbedBar() {
  const t = useT();
  const open = () => window.open(buildShareUrl().replace("embed=1&", "").replace("&embed=1", ""), "_blank", "noopener");
  return (
    <div data-hud-zone className="pointer-events-none absolute inset-x-3 top-3 z-20 flex items-center justify-between wide:inset-x-5 wide:top-4">
      <Logo compact />
      <button type="button" onClick={open} className="panel-light pointer-events-auto min-h-10 rounded-[3px] px-4 text-[13.5px] text-ink">
        {t("embed.open")}
      </button>
    </div>
  );
}
