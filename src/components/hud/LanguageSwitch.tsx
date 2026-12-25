"use client";

import { LOCALES, LOCALE_COOKIE, type Locale } from "@/i18n/config";
import { useLocale, useT } from "@/i18n/I18nProvider";

export function switchLocale(target: Locale): void {
  document.cookie = `${LOCALE_COOKIE}=${target}; path=/; max-age=31536000; samesite=lax`;
  const [, , ...rest] = window.location.pathname.split("/");
  window.location.assign(new URL(`/${target}${rest.length ? `/${rest.join("/")}` : ""}${window.location.search}`, window.location.origin));
}

export function LanguageSwitch() {
  const locale = useLocale();
  const t = useT();
  return (
    <div role="group" aria-label={t("language.label")} className="panel-light pointer-events-auto flex rounded-[3px] p-1 text-[13px] font-medium">
      {LOCALES.map((option) => (
        <button
          key={option}
          type="button"
          lang={option}
          aria-pressed={option === locale}
          aria-label={t(option === "en" ? "language.en" : "language.fr")}
          onClick={() => option !== locale && switchLocale(option)}
          className={`min-h-9 rounded-[3px] px-3 uppercase transition ${option === locale ? "bg-ink/15 text-ink" : "text-ink-muted hover:text-ink"}`}
        >
          {option}
        </button>
      ))}
    </div>
  );
}
