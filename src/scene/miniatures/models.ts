export const MODEL_IDS = [
  "abusimbel", "aircraft", "altepetl", "altepetlb", "angkor", "apadana", "aqueduct", "archers", "armillary", "artisans", "assembly", "ayasofya", "barque",
  "basil", "battle", "bazaar", "bell", "berlinwall", "bison", "bombard", "borobudur", "boulevard", "boulevardb", "broadside", "bronzebattle", "builders", "burning", "cannon", "canoe",
  "caravan", "carrack", "carrier", "castle", "castrum", "castrumb", "cataphracts", "cathedral", "changan", "changanb", "chariot", "chart", "chateau",
  "cliffbuddha", "clipper", "codex", "cog", "coins", "colonia", "coloniab", "colosseum", "container", "continentals", "cothon", "crescent", "crossbows",
  "crown", "crystalpalace", "deathstrip", "dhow", "duomo", "eagles", "edo", "edob", "eiffel", "elephants", "elmina", "emperor", "factory", "farmers",
  "forbidden", "friars", "frigate", "furnace", "galley", "grenadiers", "gyeongbok", "hagiasophia", "hanging", "harbour", "harvest", "himeji", "horsemen",
  "huts", "impi", "incas", "infantry", "ironbridge", "ironclads", "ishtar", "jaguars", "janissaries", "junk", "kaaba", "kairouan", "keep", "khan", "knights",
  "kremlin", "ksour", "ksourb", "lalibela", "lancers", "legion", "liberty", "library", "lighthouse", "llacta", "llactab", "llamas", "lock", "locomotive",
  "longhouse", "longship", "loom", "macedon", "mandekalu", "marae", "market", "medina", "medinab", "memorial", "metropolis", "metropolisb", "millcity",
  "millcityb", "miners", "moai", "modern", "monastery", "monks", "mosque", "mound", "mudmosque", "musketeers", "nagara", "nagarab", "obelisk", "oracle",
  "paddler", "pagoda", "palace", "pantheon", "parliament", "partisans", "petra", "phalanx", "poilus", "polis", "polisb", "porters", "potala", "powder",
  "press", "pueblo", "punic", "pyramids", "radiodish", "ramming", "redcoats", "rifles", "rocket", "roundship", "saloon", "samurai", "sarissas", "scribes",
  "scroll", "serpent", "siege", "spearmen", "steamer", "stele", "steppe", "steppyramid", "stonetown", "stonetownb", "stupa", "sumer", "sumerb", "sungate",
  "tablet", "tajmahal", "tank", "telegraph", "temple", "tercio", "terracotta", "tipis", "todaiji", "tomb", "town", "triumph", "turtleship", "village",
  "wagon", "walkers", "wall", "warband", "warship", "waterwheel", "whale", "yurts", "ziggurat", "zimbabwe",
] as const;

export type ModelId = (typeof MODEL_IDS)[number];

const SCALE_CLASSES: readonly (readonly [scale: number, models: readonly ModelId[]])[] = [
  [0.62, ["cannon", "crown", "scroll", "stele", "memorial", "canoe", "press", "tablet", "codex", "chart", "coins", "loom", "bell", "harvest"]],
  [0.68, ["armillary", "huts", "yurts", "telegraph", "library", "tank", "market", "tipis"]],
  [0.78, ["village", "walkers", "porters", "wagon", "tomb", "chariot", "caravan", "serpent", "monks", "friars", "scribes", "miners", "artisans", "farmers", "assembly", "builders", "bison", "llamas", "berlinwall", "deathstrip", "saloon", "partisans", "rifles", "grenadiers", "continentals"]],
  [0.92, ["infantry", "musketeers", "redcoats", "samurai", "legion", "phalanx", "warband", "eagles", "battle", "bronzebattle", "powder", "town", "dhow", "junk", "bazaar", "waterwheel", "furnace"]],
  [1.1, ["ramming", "broadside", "ironclads", "turtleship", "macedon", "khan", "emperor", "punic", "crescent", "cathedral", "temple", "palace", "pagoda", "castle", "mosque", "mudmosque", "stupa", "steamer", "warship", "steppyramid", "lalibela", "petra", "triumph", "elmina", "gyeongbok"]],
  [1.2, ["pyramids", "ziggurat", "lighthouse", "rocket", "colosseum", "angkor", "borobudur", "hagiasophia", "ayasofya", "eiffel", "tajmahal", "forbidden", "siege", "bombard", "potala", "himeji", "basil", "cothon", "liberty", "kairouan"]],
];

export const MODEL_SCALE: Partial<Record<ModelId, number>> = Object.fromEntries(SCALE_CLASSES.flatMap(([scale, models]) => models.map((model) => [model, scale])));

const LIVING = /^(infantry|musketeers|redcoats|samurai|legion|phalanx|warband|eagles|battle|bronzebattle|powder|siege|bombard|burning|knights|lancers|horsemen|steppe|elephants|chariot|walkers|porters|caravan|wagon|cannon|tank|aircraft|locomotive|dhow|junk|canoe|carrack|galley|frigate|longship|steamer|warship|whale|serpent|monks|friars|farmers|rocket|poilus|tercio|sarissas|cataphracts|archers|janissaries|jaguars|incas|impi|mandekalu|grenadiers|continentals|rifles|partisans|spearmen|crossbows|bison|llamas|clipper|ramming|broadside|ironclads|turtleship|cog|barque|roundship|paddler|carrier|container|macedon|khan|emperor|punic|crescent)$/;

export const isBuilt = (model: ModelId): boolean => !LIVING.test(model);

const GROWTH_ALTITUDE = 1.1;

export const zoomGrowth = (altitude: number): number => Math.min(1.8, Math.max(0.78, (GROWTH_ALTITUDE / Math.max(altitude, 0.1)) ** 0.42));
