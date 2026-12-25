"use client";

import { useT } from "@/i18n/I18nProvider";

const ISSUES = "https://github.com/Adamska/chronos/issues/new";

export function ReportLink({ stepId, title }: { readonly stepId: string; readonly title: string }) {
  const t = useT();
  const query = new URLSearchParams({ title: `[${stepId}] ${title}`, labels: "content" });
  return (
    <a href={`${ISSUES}?${query}`} target="_blank" rel="noreferrer" className="block w-fit text-[13px] text-ink-faint underline-offset-4 hover:text-ink hover:underline">
      {t("story.report")}
    </a>
  );
}
