import type { StoryStep } from "@/types/story";

export interface Act {
  readonly number: string;
  readonly title: string;
  readonly opens: boolean;
}

const NUMERALS = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII"] as const;

export const actNumeral = (order: number): string => NUMERALS[order] ?? String(order + 1);

export function actAt(steps: readonly StoryStep[], index: number): Act | null {
  const openings = steps.slice(0, index + 1).filter((step) => step.act);
  const current = openings[openings.length - 1];
  if (!current?.act) return null;
  return { number: actNumeral(openings.length - 1), title: current.act, opens: steps[index] === current };
}
