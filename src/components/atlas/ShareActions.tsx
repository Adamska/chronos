"use client";

import Link from "next/link";
import { useState } from "react";
import { startClip } from "@/components/atlas/clip";
import { buildEmbedCode } from "@/components/atlas/shareState";
import { useShareLink } from "@/components/atlas/useShareLink";
import { useLocale, useT } from "@/i18n/I18nProvider";
import { useAtlasStore } from "@/store/useAtlasStore";

const COPIED_MS = 2200;
const BUTTON = "grid min-h-10 place-items-center rounded-[3px] border border-hairline px-4 text-ink-muted transition hover:border-ochre/50 hover:text-ink";

export function ShareActions() {
  const t = useT();
  const locale = useLocale();
  const share = useShareLink();
  const requestPoster = useAtlasStore((state) => state.requestPoster);
  const [embedCopied, setEmbedCopied] = useState(false);
  const copyEmbed = () => {
    void navigator.clipboard?.writeText(buildEmbedCode()).then(() => {
      setEmbedCopied(true);
      window.setTimeout(() => setEmbedCopied(false), COPIED_MS);
    });
  };
  return (
    <div className="mt-2 flex flex-wrap gap-2 border-t border-hairline pt-3 text-[13px]">
      <button type="button" onClick={share.copy} className={BUTTON}>
        {share.copied ? t("rail.share.copied") : t("rail.share.label")}
      </button>
      <button type="button" onClick={requestPoster} className={BUTTON}>
        {t("rail.poster.label")}
      </button>
      <button type="button" onClick={startClip} className={BUTTON}>
        {t("clip.label")}
      </button>
      <button type="button" onClick={copyEmbed} className={BUTTON}>
        {embedCopied ? t("rail.share.copied") : t("embed.label")}
      </button>
      <Link href={`/${locale}/about`} className={BUTTON}>
        {t("about.open")}
      </Link>
    </div>
  );
}
