"use client";

import { useState } from "react";
import { useWikipediaSummary } from "@/components/dossier/useWikipediaSummary";
import type { KeyFigure } from "@/types/story";

export function Portrait({ figure, className }: { readonly figure: KeyFigure; readonly className: string }) {
  const state = useWikipediaSummary(figure.wikipediaSlug);
  const source = state.status === "ready" ? state.summary.thumbnail?.source : undefined;
  const [arrived, setArrived] = useState<string | null>(null);
  const shown = source !== undefined && arrived === source;
  return (
    <span className={`${className} relative grid shrink-0 place-items-center overflow-hidden bg-raised font-display text-ochre-soft`}>
      {shown ? null : figure.name.charAt(0)}
      {source ? (
        <img
          src={source}
          alt=""
          referrerPolicy="no-referrer"
          onLoad={() => setArrived(source)}
          className={`absolute inset-0 size-full object-cover object-[50%_18%] transition-opacity duration-300 ${shown ? "opacity-100" : "opacity-0"}`}
        />
      ) : null}
    </span>
  );
}
