import type { ChronicleCampaign } from "@/types/chronicle";
import type { KeyFigure, StoryStep } from "@/types/story";

const ABBREVIATION = /(?:^|[\s(])(?:av|c|ca|v|St|Mt|Dr|Mr|M|No|Jr|J\.-C)\.$/;
const MIN_HOOK = 32;

export function splitHook(narration: string): readonly [hook: string, rest: string] {
  const boundary = /[.!?…]["”»]?\s+(?=["“«]?\s?[\p{Lu}\d])/gu;
  for (const match of narration.matchAll(boundary)) {
    const end = match.index + match[0].trimEnd().length;
    const head = narration.slice(0, end);
    if (head.length < MIN_HOOK || ABBREVIATION.test(head)) continue;
    return [head, narration.slice(match.index + match[0].length)];
  }
  return [narration, ""];
}

export interface LinkTerm {
  readonly text: string;
  readonly kind: "event" | "figure" | "word";
  readonly id: string;
  readonly note?: string;
}

export interface TextPart {
  readonly text: string;
  readonly term?: LinkTerm;
}

const headOf = (place: string): string => (place.split(/[,(/]/)[0] ?? "").trim();

export function linkTerms(campaign: ChronicleCampaign, step: StoryStep, figures: readonly KeyFigure[]): readonly LinkTerm[] {
  const terms: LinkTerm[] = [];
  for (const figure of figures.filter((entry) => step.figures.includes(entry.id))) {
    terms.push({ text: figure.name, kind: "figure", id: figure.id });
    const words = figure.name.split(/\s+/).filter((word) => word.length >= 5 && /^\p{Lu}/u.test(word));
    words.forEach((text) => terms.push({ text, kind: "figure", id: figure.id }));
  }
  for (const id of step.events) {
    const event = campaign.events.find((entry) => entry.id === id);
    const place = event ? headOf(event.place) : "";
    if (place.length >= 3) terms.push({ text: place, kind: "event", id });
  }
  return terms.sort((a, b) => b.text.length - a.text.length);
}

const escape = (value: string): string => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

export function linkText(text: string, terms: readonly LinkTerm[], used: Set<string>): readonly TextPart[] {
  if (terms.length === 0) return [{ text }];
  const pattern = new RegExp(`(?<![\\p{L}\\p{N}])(${terms.map((term) => escape(term.text)).join("|")})(?![\\p{L}\\p{N}])`, "gu");
  const parts: TextPart[] = [];
  let cursor = 0;
  for (const match of text.matchAll(pattern)) {
    const term = terms.find((entry) => entry.text === match[1]);
    if (!term || used.has(term.id)) continue;
    used.add(term.id);
    if (match.index > cursor) parts.push({ text: text.slice(cursor, match.index) });
    parts.push({ text: match[0], term });
    cursor = match.index + match[0].length;
  }
  if (cursor < text.length) parts.push({ text: text.slice(cursor) });
  return parts;
}
