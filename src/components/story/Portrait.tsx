"use client";

import { useWikipediaSummary } from "@/components/dossier/useWikipediaSummary";
import type { KeyFigure } from "@/types/story";

export function Portrait({ figure, className }: { readonly figure: KeyFigure; readonly className: string }) {
  const state = useWikipediaSummary(figure.wikipediaSlug);
  const thumbnail = state.status === "ready" ? state.summary.thumbnail : undefined;
  if (thumbnail) {
     
    return <img src={thumbnail.source} alt="" referrerPolicy="no-referrer" className={`${className} shrink-0 object-cover object-[50%_18%]`} />;
  }
  return <span className={`${className} grid shrink-0 place-items-center bg-raised font-display text-ochre-soft`}>{figure.name.charAt(0)}</span>;
}
