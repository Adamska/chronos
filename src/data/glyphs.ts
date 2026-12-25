import type { HistoricalEvent, LayerKind } from "@/types/chronicle";
import type { WorldEventCategory } from "@/types/world";

export const GLYPH_COLUMNS = 4;

export const GLYPHS = [
  { id: "battle", icon: "swords" },
  { id: "siege", icon: "castle" },
  { id: "city", icon: "landmark" },
  { id: "treaty", icon: "scroll-text" },
  { id: "crown", icon: "crown" },
  { id: "discovery", icon: "compass" },
  { id: "voyage", icon: "ship" },
  { id: "disaster", icon: "flame" },
  { id: "revolt", icon: "flag" },
  { id: "death", icon: "skull" },
  { id: "faith", icon: "sparkles" },
  { id: "idea", icon: "lightbulb" },
  { id: "trade", icon: "coins" },
  { id: "book", icon: "book-open" },
  { id: "space", icon: "rocket" },
  { id: "people", icon: "footprints" },
  { id: "n1", icon: "digit-1" },
  { id: "n2", icon: "digit-2" },
  { id: "n3", icon: "digit-3" },
  { id: "n4", icon: "digit-4" },
  { id: "n5", icon: "digit-5" },
  { id: "n6", icon: "digit-6" },
  { id: "n7", icon: "digit-7" },
  { id: "n8", icon: "digit-8" },
] as const;

export type GlyphId = (typeof GLYPHS)[number]["id"];

const RULES: readonly (readonly [GlyphId, RegExp])[] = [
  ["space", /sputnik|apollo|vostok|gagarin|soyuz|spacecraft|lunar|space[_ -](?:race|station|shuttle)|laika|voskhod|baikonur/],
  ["death", /holocaust|genocide|massacre|assassination|execution|death[_ -]of|auschwitz|hiroshima|nagasaki|killing|martyrdom/],
  ["disaster", /plague|black[_ -]death|eruption|earthquake|famine|epidemic|smallpox|fire[_ -]of|burning|flood/],
  ["siege", /siege|fall[_ -]of|sack[_ -]of|capture[_ -]of|conquest[_ -]of|walls?[_ -]of|great[_ -]wall|berlin[_ -]wall/],
  ["treaty", /treaty|peace[_ -]of|congress|charter|magna[_ -]carta|edict|armistice|accords?|constitution|declaration|code[_ -](?:of|napol)|conference|concordat|partition/],
  ["revolt", /revolt|revolution|rebellion|uprising|mutiny|independence|bastille|civil[_ -]war|secession|salt[_ -]march|coup/],
  ["battle", /battle|war\b|wars\b|_war|invasion|campaign|crusade|operation|landings?|raid|blitz|conquest/],
  ["crown", /coronation|emperor|empress|(?:^|[_ -])king\b|queen|caliph|sultan|pharaoh|reign|dynasty|consul|unification|accession|enthron/],
  ["voyage", /voyage|expedition|fleet|navigation|circumnavigation|crossing|canoe|settlement[_ -]of|landfall|ship/],
  ["faith", /church|mosque|temple|council[_ -]of|christian|islam|buddh|hijra|monastery|pilgrim|hajj|bible|cathedral|reformation/],
  ["book", /library|university|house[_ -]of[_ -]wisdom|printing|paper|writing|alphabet|epic|encyclop|school|translation|book|rosetta/],
  ["city", /founding|foundation|city|colosseum|pyramid|palace|aqueduct|canal|tomb|ziggurat|forum|acropolis|parthenon/],
  ["people", /migration|expansion|exile|slave|refugee|diaspora|trail/],
  ["trade", /trade|silver|gold|bank|market|company|fair|coin|port[_ -]of|silk|spice/],
  ["discovery", /discovery|observatory|astronom|map\b|atlas/],
];

const LAYER_GLYPH: Record<LayerKind, GlyphId> = { borders: "city", trade: "trade", conflict: "battle", science: "idea" };

export const CATEGORY_GLYPH: Record<WorldEventCategory, GlyphId> = {
  war: "battle",
  politics: "crown",
  religion: "faith",
  science: "idea",
  culture: "book",
  exploration: "discovery",
  economy: "trade",
};

export const glyphIndex = (id: GlyphId): number => GLYPHS.findIndex((glyph) => glyph.id === id);

export function matchGlyph(text: string): GlyphId | null {
  const key = text.toLowerCase();
  return RULES.find(([, pattern]) => pattern.test(key))?.[0] ?? null;
}

export function eventGlyph(event: HistoricalEvent): GlyphId {
  return matchGlyph(event.wikipediaSlug) ?? matchGlyph(event.id) ?? LAYER_GLYPH[event.layer];
}
