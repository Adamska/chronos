"use client";

import Link from "next/link";
import { useLocale, useT } from "@/i18n/I18nProvider";

export default function NotFound() {
  const t = useT();
  const locale = useLocale();
  return (
    <main className="relative grid min-h-dvh place-items-center overflow-hidden bg-abyss px-6 text-center">
      <img src="/generated/globe-lines.svg" alt="" className="pointer-events-none absolute left-1/2 top-1/2 w-[min(150vw,110vh)] max-w-none -translate-x-1/2 -translate-y-1/2 opacity-25" />
      <div className="relative max-w-xl">
        <p className="font-display text-[22px] italic text-ochre-soft">Terra incognita</p>
        <h1 className="mt-3 text-balance font-display text-[clamp(44px,7vw,84px)] font-medium leading-[0.98] text-ink">{t("missing.title")}</h1>
        <p className="mx-auto mt-5 max-w-md font-serif text-[19px] leading-snug text-ink/85">{t("missing.body")}</p>
        <Link href={`/${locale}`} className="button-primary mt-8 inline-flex">
          {t("missing.back")}
        </Link>
      </div>
    </main>
  );
}
