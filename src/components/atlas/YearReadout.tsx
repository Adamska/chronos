"use client";

import { type FormEvent, useEffect, useRef, useState } from "react";
import { parseYear } from "@/components/hud/usePaletteResults";
import { eraLabel, formatYear } from "@/data/campaigns/registry";
import { useT } from "@/i18n/I18nProvider";
import { useChronosStore } from "@/store/useChronosStore";

export function YearReadout() {
  const t = useT();
  const [editing, setEditing] = useState(false);
  const yearNode = useRef<HTMLSpanElement>(null);
  const eraNode = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (editing) return;
    const render = (year: number) => {
      if (yearNode.current) yearNode.current.textContent = formatYear(year);
      if (eraNode.current) eraNode.current.textContent = eraLabel(year);
    };
    render(useChronosStore.getState().year);
    return useChronosStore.subscribe((state, previous) => {
      if (state.year !== previous.year) render(state.year);
    });
  }, [editing]);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const year = parseYear(String(new FormData(event.currentTarget).get("year") ?? ""));
    if (year !== null) useChronosStore.getState().setYear(year);
    setEditing(false);
  };

  if (editing) {
    return (
      <form onSubmit={submit} className="w-[8.5rem] shrink-0 md:w-[10rem]">
        <input name="year" autoFocus aria-label={t("atlas.goToYear")} placeholder={t("atlas.goToYear")} defaultValue={Math.round(useChronosStore.getState().year)} onFocus={(event) => event.target.select()} onBlur={() => setEditing(false)} className="w-full rounded-lg bg-ink/10 px-3 py-2 font-display text-[20px] tabular-nums text-ink outline-none ring-1 ring-ochre-soft" />
      </form>
    );
  }
  return (
    <button type="button" title={t("atlas.goToYear")} onClick={() => setEditing(true)} className="w-[8.5rem] shrink-0 rounded-lg text-left md:w-[10rem]">
      <span ref={yearNode} className="block whitespace-nowrap font-display text-[24px] font-medium leading-none tabular-nums text-ink md:text-[28px]" />
      <span ref={eraNode} className="mt-1 block whitespace-nowrap text-[12.5px] text-ink-muted" />
    </button>
  );
}
