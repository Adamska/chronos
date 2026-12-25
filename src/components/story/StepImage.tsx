"use client";

import { useState } from "react";
import { type WikipediaState, useWikipediaSummary } from "@/components/dossier/useWikipediaSummary";
import { PlateFigure } from "@/components/ui/PlateFigure";
import { coverUrl } from "@/data/covers";
import { plateOf } from "@/data/illustrations";
import { useLocale, useT } from "@/i18n/I18nProvider";
import type { ChronicleCampaign } from "@/types/chronicle";
import type { StoryStep } from "@/types/story";

const DIAGRAM = /(?:map|carte|locat|plan_|flag|coat_of|route|road_system|red_line|_front_|satrap|empire_(?:at|\d)|sultanate_|caliphate_\d|387_BC|Xe_si|_1274|\.svg|\.gif|\.png|\.pdf|\.tiff?)/i;

const pictorial = (state: WikipediaState): boolean => state.status === "ready" && state.summary.image !== undefined && !DIAGRAM.test(state.summary.image.source);

function WikipediaImage({ campaign, step }: { readonly campaign: ChronicleCampaign; readonly step: StoryStep }) {
  const t = useT();
  const [first, second] = step.events.map((id) => campaign.events.find((event) => event.id === id));
  const lead = useWikipediaSummary(first?.wikipediaSlug);
  const backup = useWikipediaSummary(lead.status !== "loading" && !pictorial(lead) ? second?.wikipediaSlug : undefined);
  const [broken, setBroken] = useState<string | null>(null);
  const source = [lead, backup].flatMap((state) => (state.status === "ready" && pictorial(state) && state.summary.image?.source !== broken ? [state.summary] : []))[0];
  const waiting = lead.status === "loading" || backup.status === "loading";
  const image = source?.image;
  const portrait = image ? image.height > image.width : false;

  return (
    <figure className="relative aspect-[16/9] w-full shrink-0 overflow-hidden bg-raised">
      {waiting ? null : (
        <img
          key={image?.source ?? "cover"}
          src={image?.source ?? coverUrl(campaign.id)}
          alt=""
          referrerPolicy="no-referrer"
          onError={() => image && setBroken(image.source)}
          className="image-settle absolute inset-0 size-full object-cover"
          style={{ objectPosition: portrait ? "50% 22%" : "50% 40%" }}
        />
      )}
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#17130e] via-[#17130e]/10 to-transparent" />
      {source ? (
        <figcaption className="absolute right-2.5 top-2.5">
          <a href={source.pageUrl} target="_blank" rel="noreferrer" className="rounded-[3px] bg-abyss/70 px-2.5 py-1 text-[13px] text-ink/85 hover:text-ink">
            {t("story.imageCredit")}
          </a>
        </figcaption>
      ) : null}
    </figure>
  );
}

export function StepImage({ campaign, step }: { readonly campaign: ChronicleCampaign; readonly step: StoryStep }) {
  const locale = useLocale();
  const plate = plateOf(campaign.id, step.id);
  return plate ? <PlateFigure plate={plate} locale={locale} /> : <WikipediaImage campaign={campaign} step={step} />;
}
