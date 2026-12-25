import { type StepPlate, plateCredit, plateUrl } from "@/data/illustrations";
import type { Locale } from "@/i18n/config";

export function PlateFigure({ plate, locale, side = "right", children }: { readonly plate: StepPlate; readonly locale: Locale; readonly side?: "left" | "right"; readonly children?: React.ReactNode }) {
  const credit = plateCredit(plate, locale);
  return (
    <figure className="group/plate relative aspect-[16/9] w-full shrink-0 overflow-hidden bg-raised">
      <img key={plate.image} src={plateUrl(plate)} alt={plate[locale]} decoding="async" className="image-settle absolute inset-0 size-full object-cover" />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#17130e] via-[#17130e]/5 to-transparent" />
      {children}
      <figcaption className={`absolute top-2.5 flex ${side === "right" ? "right-2.5 max-w-[calc(100%-20px)] justify-end" : "left-2.5 max-w-[calc(100%-76px)]"}`}>
        <a
          href={plate.page}
          target="_blank"
          rel="noreferrer"
          title={credit}
          className="truncate rounded-[3px] bg-abyss/75 px-2.5 py-1 font-display text-[13px] italic leading-snug text-ink/90 hover:whitespace-normal hover:text-ink focus-visible:whitespace-normal"
        >
          {credit}
        </a>
      </figcaption>
    </figure>
  );
}
