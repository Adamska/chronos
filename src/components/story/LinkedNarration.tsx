"use client";

import { useMemo } from "react";
import { type LinkTerm, linkTerms, linkText, splitHook } from "@/components/story/narrative";
import { WordNote } from "@/components/story/WordNote";
import { glossaryHits } from "@/data/glossary";
import { useLocale } from "@/i18n/I18nProvider";
import { setHoveredMarker, useHoveredMarker } from "@/scene/markerRegistry";
import { useChronosStore } from "@/store/useChronosStore";
import type { ChronicleCampaign } from "@/types/chronicle";
import type { StoryLayer, StoryStep } from "@/types/story";

function TermLink({ term, text }: { readonly term: LinkTerm; readonly text: string }) {
  const hovered = useHoveredMarker();
  const open = () => {
    const store = useChronosStore.getState();
    if (term.kind === "figure") store.showFigure(term.id);
    else store.select({ kind: "event", id: term.id });
  };
  return (
    <button
      type="button"
      className="story-link inline text-left"
      data-lit={hovered === term.id}
      onClick={open}
      onPointerEnter={() => term.kind === "event" && setHoveredMarker(term.id)}
      onPointerLeave={() => setHoveredMarker(null)}
      onFocus={() => term.kind === "event" && setHoveredMarker(term.id)}
      onBlur={() => setHoveredMarker(null)}
    >
      {text}
    </button>
  );
}

export function LinkedNarration({ campaign, story, step }: { readonly campaign: ChronicleCampaign; readonly story: StoryLayer; readonly step: StoryStep }) {
  const locale = useLocale();
  const [hook, rest] = useMemo(() => {
    const words = glossaryHits(step.narration, locale).map(({ text, note }): LinkTerm => ({ text, kind: "word", id: `word-${text}`, note }));
    const terms = [...linkTerms(campaign, step, story.figures), ...words];
    const used = new Set<string>();
    return splitHook(step.narration).map((text) => linkText(text, terms, used));
  }, [campaign, story, step, locale]);
  const render = (parts: typeof hook) =>
    (parts ?? []).map((part, index) => (part.term?.note ? <WordNote key={index} text={part.text} note={part.term.note} /> : part.term ? <TermLink key={index} term={part.term} text={part.text} /> : <span key={index}>{part.text}</span>));
  return (
    <>
      <p data-narration className="font-display text-[18.5px] font-normal leading-[1.42] text-ink">{render(hook)}</p>
      {rest && rest.length > 0 ? <p data-narration className="font-serif text-[17px] leading-[1.6] text-ink/85">{render(rest)}</p> : null}
    </>
  );
}
