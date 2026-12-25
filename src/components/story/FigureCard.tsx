"use client";

import { useRef, useState } from "react";
import { useOutsideClick } from "@/components/atlas/useOutsideClick";
import { Portrait } from "@/components/story/Portrait";
import { Icon } from "@/components/ui/Icon";
import { Sheet } from "@/components/ui/Sheet";
import { formatSpan, formatYear } from "@/data/campaigns/registry";
import { storyOf } from "@/data/story";
import { useT } from "@/i18n/I18nProvider";
import { useChronosStore } from "@/store/useChronosStore";
import type { KeyFigure } from "@/types/story";

function LifeStops({ figure }: { readonly figure: KeyFigure }) {
  const requestCamera = useChronosStore((state) => state.requestCamera);
  const [active, setActive] = useState<number | null>(null);
  return (
    <ol className="relative px-3 pb-5">
      <span aria-hidden className="absolute bottom-10 left-[33px] top-6 w-px bg-[#9a8568]/50" />
      {figure.places.map((place, index) => (
        <li key={`${place.year}-${index}`}>
          <button
            type="button"
            onClick={() => {
              setActive(index);
              requestCamera({ id: `${figure.id}-${index}`, year: place.year, title: place.place, caption: place.note, target: place.coordinates, altitude: 0.95, tilt: 18 });
            }}
            className={`relative flex w-full gap-3.5 rounded-xl px-2 py-2.5 text-left transition ${active === index ? "bg-ink/10" : "hover:bg-ink/5"}`}
          >
            <span className="z-[1] grid size-7 shrink-0 place-items-center rounded-full bg-[#5b4a3a] text-[13px] font-semibold tabular-nums text-ink">{index + 1}</span>
            <span className="min-w-0 pt-0.5">
              <span className="block text-[14.5px] font-medium text-ink">
                {place.place} <span className="ml-1 text-[13px] font-normal tabular-nums text-ochre-soft">{formatYear(place.year)}</span>
              </span>
              <span className="mt-0.5 block text-[13.5px] leading-snug text-ink-muted">{place.note}</span>
            </span>
          </button>
        </li>
      ))}
    </ol>
  );
}

export function FigureCard() {
  const t = useT();
  const campaign = useChronosStore((state) => state.campaign);
  const figureId = useChronosStore((state) => state.figureId);
  const showFigure = useChronosStore((state) => state.showFigure);
  const root = useRef<HTMLDivElement>(null);
  const figure = campaign && figureId ? storyOf(campaign).figures.find((entry) => entry.id === figureId) : undefined;
  useOutsideClick(root, () => showFigure(null), Boolean(figure));
  if (!figure) return null;
  const close = () => showFigure(null);

  return (
    <div ref={root} className="fade-rise flex min-h-0 max-h-full w-full flex-col">
      <Sheet
        label={figure.name}
        peek={150}
        onDismiss={close}
        header={
          <header className="flex items-center gap-4 px-5 pb-3 pt-1 wide:pt-4">
            <Portrait figure={figure} className="h-[92px] w-[76px] rounded-2xl text-[34px]" />
            <div className="min-w-0 flex-1">
              <h2 className="font-display text-[22px] font-medium leading-tight text-ink">{figure.name}</h2>
              <p className="mt-0.5 text-[13px] tabular-nums text-ochre-soft">{formatSpan(figure.born, figure.died)}</p>
              <p className="mt-1 text-[13.5px] leading-snug text-ink-muted">{figure.role}</p>
            </div>
            <button type="button" onClick={close} aria-label={t("dossier.close")} className="icon-button -mr-2 self-start">
              <Icon name="close" />
            </button>
          </header>
        }
      >
        <p className="eyebrow border-t border-hairline px-5 pb-1 pt-3.5">{t("figure.life")}</p>
        <LifeStops key={figure.id} figure={figure} />
      </Sheet>
    </div>
  );
}
