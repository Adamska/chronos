import { EN } from "@/data/glossary/en";
import { FR } from "@/data/glossary/fr";
import type { GlossaryEntry } from "@/data/glossary/types";
import type { Locale } from "@/i18n/config";

const ENTRIES: Record<Locale, readonly GlossaryEntry[]> = { en: EN, fr: FR };
const compiled = new Map<Locale, RegExp>();

function patternOf(locale: Locale): RegExp {
  const known = compiled.get(locale);
  if (known) return known;
  const words = ENTRIES[locale].map(({ match }, index) => `(?<w${index}>${match})`).join("|");
  const pattern = new RegExp(`(?<![\\p{L}\\p{N}-])(?:${words})(?![\\p{L}\\p{N}-])`, "gu");
  compiled.set(locale, pattern);
  return pattern;
}

export interface GlossaryHit {
  readonly text: string;
  readonly note: string;
}

export function glossaryHits(text: string, locale: Locale): readonly GlossaryHit[] {
  const hits = new Map<number, GlossaryHit>();
  for (const found of text.matchAll(patternOf(locale))) {
    const group = Object.entries(found.groups ?? {}).find(([, value]) => value !== undefined)?.[0];
    const index = Number(group?.slice(1));
    const entry = ENTRIES[locale][index];
    if (entry && !hits.has(index)) hits.set(index, { text: found[0], note: entry.note });
  }
  return [...hits.values()];
}
