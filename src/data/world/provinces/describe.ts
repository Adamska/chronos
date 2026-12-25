import type { LanguageId, Minority, RegionHistory, ReligionId, Timeline } from "@/types/world";

const timeline = <T extends string>(text: string): Timeline<T> =>
  text.split("|").map((entry) => {
    const [year = "0", value = ""] = entry.trim().split(" ");
    return [Number(year), value as T] as const;
  });

export interface ProvinceText {
  readonly religion: string;
  readonly language: string;
  readonly faiths?: string;
  readonly tongues?: string;
}

export function province(id: string, name: string, nameFr: string, text: ProvinceText): RegionHistory {
  return {
    id,
    name,
    nameFr,
    religion: timeline<ReligionId>(text.religion),
    language: timeline<LanguageId>(text.language),
    ...(text.faiths ? { minorReligion: timeline<Minority<ReligionId>>(text.faiths) } : {}),
    ...(text.tongues ? { minorLanguage: timeline<Minority<LanguageId>>(text.tongues) } : {}),
  };
}
