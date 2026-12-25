export const MODEL_IDS = [
  "abusimbel", "aircraft", "altepetl", "altepetlb", "angkor", "apadana", "aqueduct", "archers", "armillary", "artisans", "assembly", "ayasofya",
  "battle", "bazaar", "bell", "bombard", "borobudur", "bronzebattle", "builders", "burning", "cannon", "canoe", "caravan", "carrack", "castle",
  "castrum", "castrumb", "cataphracts", "cathedral", "changan", "changanb", "chariot", "chart", "chateau", "cliffbuddha", "codex", "coins",
  "colonia", "coloniab", "colosseum", "continentals", "crossbows", "crown", "crystalpalace", "dhow", "duomo", "eagles", "edo", "edob", "eiffel",
  "elephants", "factory", "farmers", "forbidden", "friars", "frigate", "furnace", "galley", "grenadiers", "hagiasophia", "hanging", "harbour",
  "harvest", "horsemen", "huts", "impi", "incas", "infantry", "ironbridge", "ishtar", "jaguars", "janissaries", "junk", "kaaba", "keep", "knights",
  "kremlin", "ksour", "ksourb", "lancers", "legion", "library", "lighthouse", "llacta", "llactab", "lock", "locomotive", "longhouse", "longship",
  "loom", "mandekalu", "marae", "market", "medina", "medinab", "memorial", "metropolis", "metropolisb", "millcity", "millcityb", "miners", "moai", "modern",
  "monastery", "monks", "mosque", "mound", "mudmosque", "musketeers", "nagara", "nagarab", "obelisk", "oracle", "pagoda", "palace", "pantheon",
  "parliament", "partisans", "phalanx", "poilus", "polis", "polisb", "porters", "powder", "press", "pueblo", "pyramids", "radiodish", "redcoats",
  "rifles", "rocket", "samurai", "sarissas", "scribes", "scroll", "serpent", "siege", "spearmen", "steamer", "stele", "steppe", "steppyramid",
  "stonetown", "stonetownb", "stupa", "sumer", "sumerb", "sungate", "tablet", "tajmahal", "tank", "telegraph", "temple", "tercio", "terracotta",
  "todaiji", "tomb", "town", "village", "wagon", "walkers", "wall", "warband", "warship", "waterwheel", "whale", "yurts", "ziggurat", "zimbabwe",
] as const;

export type ModelId = (typeof MODEL_IDS)[number];

const SCALE_CLASSES: readonly (readonly [scale: number, models: readonly ModelId[]])[] = [
  [0.62, ["cannon", "crown", "scroll", "stele", "memorial", "canoe", "press", "tablet", "codex", "chart", "coins", "loom", "bell", "harvest"]],
  [0.68, ["armillary", "huts", "yurts", "telegraph", "library", "tank", "market"]],
  [0.78, ["village", "walkers", "porters", "wagon", "tomb", "chariot", "caravan", "serpent", "monks", "friars", "scribes", "miners", "artisans", "farmers", "assembly", "builders", "partisans", "rifles", "grenadiers", "continentals"]],
  [0.92, ["infantry", "musketeers", "redcoats", "samurai", "legion", "phalanx", "warband", "eagles", "battle", "bronzebattle", "powder", "town", "dhow", "junk", "bazaar", "waterwheel", "furnace"]],
  [1.1, ["cathedral", "temple", "palace", "pagoda", "castle", "mosque", "mudmosque", "stupa", "steamer", "warship", "steppyramid"]],
  [1.2, ["pyramids", "ziggurat", "lighthouse", "rocket", "colosseum", "angkor", "borobudur", "hagiasophia", "ayasofya", "eiffel", "tajmahal", "forbidden", "siege", "bombard"]],
];

export const MODEL_SCALE: Partial<Record<ModelId, number>> = Object.fromEntries(SCALE_CLASSES.flatMap(([scale, models]) => models.map((model) => [model, scale])));

const LIVING = /^(infantry|musketeers|redcoats|samurai|legion|phalanx|warband|eagles|battle|bronzebattle|powder|siege|bombard|burning|knights|lancers|horsemen|steppe|elephants|chariot|walkers|porters|caravan|wagon|cannon|tank|aircraft|locomotive|dhow|junk|canoe|carrack|galley|frigate|longship|steamer|warship|whale|serpent|monks|friars|farmers|rocket|poilus|tercio|sarissas|cataphracts|archers|janissaries|jaguars|incas|impi|mandekalu|grenadiers|continentals|rifles|partisans|spearmen|crossbows)$/;

export const isBuilt = (model: ModelId): boolean => !LIVING.test(model);

const GROWTH_ALTITUDE = 1.1;

export const zoomGrowth = (altitude: number): number => Math.min(1.8, Math.max(0.78, (GROWTH_ALTITUDE / Math.max(altitude, 0.1)) ** 0.42));
