import { eventGlyph } from "@/data/glyphs";
import type { ModelId } from "@/scene/miniatures/models";
import { regionOf, sanctuaryModel, settlementModel } from "@/scene/miniatures/regions";
import type { ArcKind, HistoricalEvent, LonLat } from "@/types/chronicle";

type Rule = readonly [pattern: RegExp, model: ModelId, from?: number, to?: number];

const LANDMARKS: readonly Rule[] = [
  [/destroyed|destruction|sack[_ -]of|great[_ -]fire/, "burning", undefined, 1914],
  [/hannibal|zama/, "elephants"],
  [/romulus[_ -]augustulus|brumaire/, "crown"],
  [/columb(?:us|ian)|guanahani/, "carrack"],
  [/long[_ -]march|trail[_ -]of[_ -]tears|exodus|great[_ -]trek/, "walkers"],
  [/pyramids?[_ -](?:of[_ -])?(?:giza|egypt)|giza|imhotep|djoser|sphinx/, "pyramids"],
  [/great[_ -]wall|hadrian|limes|berlin[_ -]wall|theodosian/, "wall"],
  [/hammurabi|rosetta|behistun|stele|edicts[_ -]of/, "stele"],
  [/pharos|lighthouse/, "lighthouse"],
  [/rapa|easter[_ -]island|moai/, "moai"],
  [/gutenberg|printing|woodblock|movable[_ -]type/, "press"],
  [/telegraph|cable|marconi|telephone/, "telegraph"],
  [/missile|sputnik|vostok|apollo|gagarin|baikonur|rocket|v-2|voskhod|laika|soyuz|saturn/, "rocket"],
  [/railway|locomotive|steam[_ -]engine|stephenson/, "locomotive"],
  [/factory|spinning|cotton[_ -]mill|manchester|iron[_ -]?bridge|coal/, "factory", 1700],
  [/tenochtitlan|teotihuac|tikal|chich|palenque|cahokia|templo|chav|moche|caral|olmec|cusco|cuzco|machu/, "steppyramid", undefined, 1540],
  [/djenn|timbuktu|sankor|mansa/, "mudmosque"],
  [/karakorum|kurultai|genghis|temujin|temüjin/, "yurts"],
  [/persepolis|susa|pasargad/, "palace"],
  [/ziggurat|uruk|babylon|\bur\b/, "ziggurat", undefined, 0],
  [/buddh|kanishka|ashoka|bodh|sanchi|borobudur/, "stupa"],
  [/observatory|astrolabe|astronom|copernic|galile|telescope|celestial|al-khwarizmi|algebra|zero|numeral/, "armillary"],
];

const NAVAL = /salamis|actium|lepanto|trafalgar|midway|naval|armada|sea[_ -]battle|jutland|diu|arginus|battle[_ -]of[_ -]the[_ -](?:atlantic|nile)|pearl[_ -]harbor|tsushima|leyte/;
const AIR = /blitz|air[_ -]raid|bomber|battle[_ -]of[_ -]britain|airlift|flight|aviation/;

export function shipFor(point: LonLat, year: number, military: boolean, text = ""): ModelId {
  const region = regionOf(point);
  if (year >= 1890 && military) return "warship";
  if (year >= 1840) return "steamer";
  if (region === "pacific" && year < 1750) return "canoe";
  if (/viking|norse|varang|longship|vinland|greenland/.test(text) || (region === "europe" && year > 500 && year < 1100)) return "longship";
  if (/portug|spanish|spain|dutch|columbus|gama|magellan|manila|galleon|cabral|english|french|slave|middle passage/.test(text) && year > 1300) return year < 1640 ? "carrack" : "frigate";
  if ((region === "china" || region === "japan" || region === "southeast") && year > 200) return "junk";
  if (["arabia", "india", "persia", "africa"].includes(region) && point[0] > 32) return year < -300 ? "galley" : "dhow";
  if (year < 1250 || (region === "mediterranean" && military && year < 1600)) return "galley";
  return year < 1640 ? "carrack" : "frigate";
}

export function armyFor(point: LonLat, year: number, text = ""): ModelId {
  const region = regionOf(point);
  if (/elephant|hannibal/.test(text) && year < 1600) return "elephants";
  if (/plague|smallpox|epidemic|influenza/.test(text)) return "walkers";
  if (AIR.test(text) && year > 1910) return "aircraft";
  if (/mongol|hun\b|huns|xiongnu|genghis|timur|scyth|batu|hulagu|golden horde/.test(text)) return "steppe";
  if (/inca[_ -]civil/.test(text)) return "eagles";
  if (year >= 1935) return "tank";
  if (year >= 1900) return "infantry";
  if ((region === "americas" || region === "northAmerica" || region === "pacific") && year < 1519) return "eagles";
  if (year < -900) return "chariot";
  if (/roman|rome|caesar|legion|trajan|scipio|punic/.test(text) && year < 480) return "legion";
  if (/alexander|greek|greece|spart|athen|macedon|phalanx|persian[_ -]wars/.test(text) && year < 0) return "phalanx";
  if (region === "japan" && year < 1870) return "samurai";
  if (region === "steppe" && year < 1750) return "steppe";
  if (year < 500) return region === "mediterranean" && year > -300 ? "legion" : ["persia", "mesopotamia", "arabia"].includes(region) ? "horsemen" : "warband";
  if (/arab|caliph|ottoman|mamluk|seljuk|saladin|almorav|berber|islam|songhai|mali/.test(text) || ["arabia", "persia", "mesopotamia", "egypt", "sahel"].includes(region)) return "horsemen";
  if (year < 1500) return year < 1050 ? "warband" : "knights";
  if (/british|english|wellington|redcoat/.test(text) && year > 1680) return "redcoats";
  return year < 1650 ? "knights" : "musketeers";
}

export function travellerFor(kind: ArcKind, point: LonLat, year: number, text = ""): ModelId {
  if (kind === "military") return armyFor(point, year, text);
  const region = regionOf(point);
  if (/telegraph|cable/.test(text)) return "telegraph";
  if (/space|orbit|rocket/.test(text)) return "aircraft";
  if (kind === "migration") return region === "steppe" ? "wagon" : year >= 1900 ? "locomotive" : region === "europe" && year < 700 ? "wagon" : "walkers";
  if (year >= 1920 && /flight|air/.test(text)) return "aircraft";
  if (year >= 1845 && ["europe", "mediterranean", "northAmerica", "india", "steppe", "japan", "china"].includes(region)) return "locomotive";
  if (kind === "exploration" && ["americas", "northAmerica"].includes(region)) return "porters";
  if (region === "africa" || region === "americas" || region === "northAmerica" || region === "southeast") return "porters";
  if (kind === "knowledge") return region === "europe" ? "walkers" : "caravan";
  if (region === "europe" || (region === "mediterranean" && point[1] > 37)) return "wagon";
  return "caravan";
}

export function sceneFor(event: HistoricalEvent): ModelId {
  const text = `${event.wikipediaSlug} ${event.id}`.toLowerCase();
  const { coordinates: at, year } = event;
  if (/holocaust|auschwitz|genocide|hiroshima|nagasaki|massacre|slave/.test(text)) return "tomb";
  const landmark = LANDMARKS.find(([pattern, , from = -9999, to = 9999]) => pattern.test(text) && year >= from && year <= to);
  if (landmark) return landmark[1];
  if (NAVAL.test(text)) return shipFor(at, year, true, text);
  const glyph = eventGlyph(event);
  if (glyph === "battle") return year >= 1900 || AIR.test(text) ? armyFor(at, year, text) : year >= 1500 ? "cannon" : "battle";
  if (glyph === "siege") return year >= 1900 ? "tank" : year >= 1450 ? "cannon" : /sack|burn/.test(text) ? "burning" : "siege";
  if (glyph === "disaster") return /fire|burn|eruption/.test(text) ? "burning" : "tomb";
  if (glyph === "death") return "tomb";
  if (glyph === "revolt") return /bastille|saint-domingue|haitian/.test(text) ? "burning" : armyFor(at, year, text);
  if (glyph === "treaty") return year < -500 ? "stele" : "scroll";
  if (glyph === "crown") return "crown";
  if (glyph === "faith") return sanctuaryModel(at, year, text);
  if (glyph === "book") return year < -500 ? "stele" : "library";
  if (glyph === "idea" || glyph === "discovery") return "armillary";
  if (glyph === "trade") return year >= 1850 ? "factory" : "market";
  if (glyph === "voyage") return event.layer === "conflict" ? armyFor(at, year, text) : shipFor(at, year, false, text);
  if (glyph === "space") return "rocket";
  if (glyph === "people") return "walkers";
  return settlementModel(at, year, 200);
}
