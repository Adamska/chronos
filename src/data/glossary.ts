import { EN } from "@/data/glossary/en";
import { FR } from "@/data/glossary/fr";
import type { GlossaryEntry } from "@/data/glossary/types";
import type { Locale } from "@/i18n/config";

const compile = (entries: readonly GlossaryEntry[]) => entries.map(({ match, note }) => ({ note, pattern: new RegExp(`(?<![\\p{L}\\p{N}-])(?:${match})(?![\\p{L}\\p{N}-])`, "u") }));
const PATTERNS = { en: compile(EN), fr: compile(FR) } as const;

export interface GlossaryHit {
  readonly text: string;
  readonly note: string;
}

export function glossaryHits(text: string, locale: Locale): readonly GlossaryHit[] {
  return PATTERNS[locale].flatMap(({ note, pattern }) => {
    const found = pattern.exec(text)?.[0];
    return found ? [{ text: found, note }] : [];
  });
}
