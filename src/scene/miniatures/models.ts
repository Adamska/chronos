export const MODEL_IDS = [
  "aircraft", "armillary", "battle", "burning", "cannon", "canoe", "caravan", "carrack", "castle",
  "cathedral", "chariot", "crown", "dhow", "eagles", "elephants", "factory", "frigate", "galley",
  "horsemen", "huts", "infantry", "junk", "knights", "lancers", "legion", "library", "lighthouse",
  "locomotive", "longship", "market", "moai", "modern", "mosque", "mudmosque", "musketeers", "pagoda",
  "palace", "phalanx", "porters", "press", "pyramids", "redcoats", "rocket", "samurai", "scroll",
  "serpent", "siege", "steamer", "stele", "steppe", "steppyramid", "stupa", "tank", "telegraph",
  "temple", "tomb", "town", "village", "wagon", "walkers", "wall", "warband", "warship",
  "whale", "yurts", "ziggurat",
] as const;

export type ModelId = (typeof MODEL_IDS)[number];

export const MODEL_SCALE: Partial<Record<ModelId, number>> = {
  armillary: 0.82,
  crown: 0.66,
  library: 0.68,
  lighthouse: 0.95,
  market: 0.8,
  press: 0.85,
  scroll: 0.72,
  stele: 0.8,
  tank: 0.72,
  tomb: 0.78,
  warship: 1.12,
  steamer: 1.1,
};
