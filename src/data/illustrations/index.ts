import { PLATE_LOADERS } from "@/data/illustrations/loaders";
import type { Locale } from "@/i18n/config";

export interface StepPlate {
  readonly image: string;
  readonly en: string;
  readonly fr: string;
  readonly page: string;
  readonly licence: string;
  readonly author?: string;
}

type Plates = Readonly<Record<string, StepPlate>>;

const loaded = new Map<string, Plates>();

export async function loadPlates(storyId: string): Promise<void> {
  if (loaded.has(storyId)) return;
  const module = await PLATE_LOADERS[storyId]?.().catch(() => null);
  loaded.set(storyId, (module?.default ?? {}) as Plates);
}

export const plateOf = (storyId: string, stepId: string): StepPlate | undefined => loaded.get(storyId)?.[stepId];

export const plateUrl = (plate: StepPlate): string => `/steps/${plate.image}.avif`;

export const plateCredit = (plate: StepPlate, locale: Locale): string => [plate[locale], plate.author ? `${plate.author}, ${plate.licence}` : null].filter(Boolean).join(" · ");
