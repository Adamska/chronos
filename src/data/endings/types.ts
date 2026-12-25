import type { Locale } from "@/i18n/config";

export type Line = Readonly<Record<Locale, string>>;

export interface Ending {
  readonly answer: readonly Line[];
  readonly causes: readonly Line[];
  readonly effects: readonly Line[];
}

export type Pair = readonly [en: string, fr: string];

const lines = (pairs: readonly Pair[]): readonly Line[] => pairs.map(([en, fr]) => ({ en, fr }));

export const ending = (answer: readonly Pair[], causes: readonly Pair[], effects: readonly Pair[]): Ending => ({ answer: lines(answer), causes: lines(causes), effects: lines(effects) });
