import { CATALOG, type CatalogEntry, findCatalogEntry, localizedEntry } from "@/data/catalog";
import { STORY_META } from "@/data/storyMeta";
import { angularDistance } from "@/geo/sphericalMath";
import type { Locale } from "@/i18n/config";

const YEARS_PER_RADIAN = 500;

export function relatedStories(id: string, locale: Locale, count = 3): readonly CatalogEntry[] {
  const origin = findCatalogEntry(id);
  const from = STORY_META[id];
  if (!origin) return [];
  const score = (entry: CatalogEntry): number => {
    const gap = Math.max(0, entry.startYear - origin.endYear, origin.startYear - entry.endYear);
    const past = entry.startYear < origin.startYear ? 180 : 0;
    const place = STORY_META[entry.id];
    return gap + past + (from && place ? angularDistance(from.at, place.at) * YEARS_PER_RADIAN : YEARS_PER_RADIAN);
  };
  return CATALOG.filter((entry) => entry.id !== id)
    .sort((a, b) => score(a) - score(b))
    .slice(0, count)
    .map((entry) => localizedEntry(entry, locale));
}

export function storiesAt(year: number, locale: Locale, count = 3): readonly CatalogEntry[] {
  return CATALOG.filter((entry) => year >= entry.startYear && year <= entry.endYear)
    .sort((a, b) => a.endYear - a.startYear - (b.endYear - b.startYear))
    .slice(0, count)
    .map((entry) => localizedEntry(entry, locale));
}
