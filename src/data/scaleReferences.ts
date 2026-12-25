import type { Locale } from "@/i18n/config";

interface Span {
  readonly km: number;
  readonly name: Readonly<Record<Locale, string>>;
}

const span = (km: number, en: string, fr: string): Span => ({ km, name: { en, fr } });

const SPANS: readonly Span[] = [
  span(344, "London to Paris", "Londres – Paris"),
  span(661, "Paris to Marseille", "Paris – Marseille"),
  span(1106, "Paris to Rome", "Paris – Rome"),
  span(1465, "London to Rome", "Londres – Rome"),
  span(2235, "Paris to Istanbul", "Paris – Istanbul"),
  span(2486, "Paris to Moscow", "Paris – Moscou"),
  span(3936, "New York to Los Angeles", "New York – Los Angeles"),
  span(5837, "Paris to New York", "Paris – New York"),
  span(8211, "Paris to Beijing", "Paris – Pékin"),
  span(9712, "Paris to Tokyo", "Paris – Tokyo"),
  span(16950, "Paris to Sydney", "Paris – Sydney"),
  span(40075, "once around the Earth", "le tour de la Terre"),
];
const TOLERANCE = 0.14;
const MOST = 4;

export interface Comparison {
  readonly times: number;
  readonly name: string;
}

export function comparable(km: number, locale: Locale): Comparison | null {
  let best: { readonly error: number; readonly times: number; readonly span: Span } | null = null;
  for (const entry of SPANS) {
    const times = Math.round(km / entry.km);
    if (times < 1 || times > MOST) continue;
    const error = Math.abs(km / (entry.km * times) - 1) + (times - 1) * 0.02;
    if (error <= TOLERANCE && (!best || error < best.error)) best = { error, times, span: entry };
  }
  return best ? { times: best.times, name: best.span.name[locale] } : null;
}
