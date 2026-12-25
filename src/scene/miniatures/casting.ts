import { isSolemn } from "@/data/solemn";
import { eventGlyph } from "@/data/glyphs";
import { landmarkFor } from "@/scene/miniatures/landmarks";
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
  [/persepolis|susa|pasargad/, "apadana"],
  [/ziggurat|uruk|babylon|\bur\b/, "ziggurat", undefined, 0],
  [/buddh|kanishka|ashoka|bodh|sanchi|borobudur/, "stupa"],
  [/observatory|astrolabe|astronom|copernic|galile|telescope|celestial|al-khwarizmi|algebra|zero|numeral/, "armillary"],
];

const NAVAL = /salamis|actium|lepanto|trafalgar|naval|armada|sea[_ -]battle|jutland|\bdiu\b|arginus|aegates|alalia|midway|battle[_ -]of[_ -]the[_ -](?:atlantic|nile)|pearl[_ -]harbor|tsushima|leyte/;
const AIR = /blitz|air[_ -]raid|bomber|battle[_ -]of[_ -]britain|airlift|flight|aviation/;

export function shipFor(point: LonLat, year: number, military: boolean, text = ""): ModelId {
  const region = regionOf(point);
  if (year >= 1890 && military) return "warship";
  if (!military && year >= 1960) return "container";
  if (year >= 1840 && year < 1865 && (military || /steam|packet|mail/.test(text))) return "paddler";
  if (!military && year >= 1835 && year < 1872) return "clipper";
  if (year >= 1840) return "steamer";
  if (region === "pacific" && year < 1750) return "canoe";
  if (/viking|norse|varang|longship|vinland|greenland/.test(text) || (region === "europe" && year > 500 && year < 1100)) return "longship";
  if (/portug|spanish|spain|dutch|columbus|gama|magellan|manila|galleon|cabral|english|french|slave|middle passage/.test(text) && year > 1300) return year < 1640 ? "carrack" : "frigate";
  if (region === "egypt" && year < -700) return "barque";
  if (["mediterranean", "mesopotamia"].includes(region) && !military && year < 600) return "roundship";
  if (["europe", "mediterranean"].includes(region) && !military && year >= 1100 && year < 1400) return "cog";
  if ((region === "china" || region === "japan" || region === "southeast") && year > 200) return "junk";
  if (["arabia", "india", "persia", "africa"].includes(region) && point[0] > 32) return year < -300 ? "galley" : "dhow";
  if (year < 1250 || (region === "mediterranean" && military && year < 1600)) return "galley";
  return year < 1640 ? "carrack" : "frigate";
}

const SEA_FIGHTS: readonly (readonly [until: number, model: ModelId])[] = [[1575, "ramming"], [1865, "broadside"], [1941, "ironclads"], [2100, "carrier"]];

function seaFight(event: HistoricalEvent, text: string): ModelId {
  const region = regionOf(event.coordinates);
  if (["china", "japan", "southeast"].includes(region) && event.year < 1840) return "junk";
  if (/atlantic|surrender/.test(text) && event.year > 1914) return "warship";
  return SEA_FIGHTS.find(([until]) => event.year < until)?.[1] ?? "carrier";
}

const LEADERS: readonly (readonly [who: RegExp, from: number, to: number, model: ModelId])[] = [
  [/alexander|arc-alex-|gedrosia/, -336, -323, "macedon"],
  [/hannibal|punic-arc-(?:alps|italy|return)/, -219, -200, "punic"],
  [/genghis|khwarazm|batu|hulagu|mongol-advance|timur|akhmat/, 1200, 1490, "khan"],
  [/saladin|hattin|suleiman|danube|mehmed|babur/, 1160, 1570, "crescent"],
  [/napoleon|napo-arc-(?!valmy|leclerc|trafalgar|wellington)/, 1796, 1815, "emperor"],
];

export const leaderFor = (year: number, text: string): ModelId | undefined => LEADERS.find(([who, from, to]) => year >= from && year <= to && who.test(text))?.[3];

export function armyFor(point: LonLat, year: number, text = ""): ModelId {
  const region = regionOf(point);
  if (/elephant|hannibal/.test(text) && year < 1600) return "elephants";
  if (/plague|smallpox|epidemic|influenza/.test(text)) return "walkers";
  if (AIR.test(text) && year > 1910) return "aircraft";
  if (/mongol|hun\b|huns|xiongnu|genghis|timur|scyth|batu|hulagu|golden horde/.test(text)) return "steppe";
  if (/inca[_ -]civil/.test(text)) return "incas";
  if (/guerrilla|partisan|resistance|viet|algeri|mau|maquis/.test(text) && year >= 1900) return "partisans";
  if (year >= 1935) return "tank";
  if (year >= 1914 && year < 1920 && ["europe", "mediterranean"].includes(region)) return "poilus";
  if (year >= 1900) return "infantry";
  if ((region === "americas" || region === "northAmerica" || region === "pacific") && year < 1534) return point[0] > -83 && point[1] < 5 ? "incas" : "jaguars";
  if (year < -900) return /hyksos|kadesh|chariot|ramess|assyr/.test(text) || year < -1200 ? "chariot" : "spearmen";
  if (/alexander|macedon|philip|granicus|issus|gaugamela|diadoch/.test(text) && year < 0) return "sarissas";
  if (/roman|rome|caesar|legion|trajan|scipio|punic/.test(text) && year < 480) return "legion";
  if (/greek|greece|spart|athen|phalanx|persian[_ -]wars/.test(text) && year < 0) return "phalanx";
  if (region === "japan" && year < 1870) return "samurai";
  if (region === "steppe" && year < 1750) return "steppe";
  if (region === "china" || region === "southeast") return year < 1750 ? "crossbows" : "rifles";
  if (year < 500) return region === "mediterranean" && year > -300 ? "legion" : year < -200 && ["persia", "mesopotamia"].includes(region) ? "archers" : ["persia", "mesopotamia", "arabia"].includes(region) ? "cataphracts" : region === "india" ? "elephants" : "warband";
  if (region === "sahel" || (region === "africa" && point[0] < 20 && year < 1600)) return "mandekalu";
  if (region === "africa" && year < 1900) return "impi";
  if (/ottoman|janiss|suleiman|mehmed/.test(text) && year >= 1380) return "janissaries";
  if (/arab|caliph|mamluk|seljuk|saladin|almorav|berber|islam/.test(text) || ["arabia", "persia", "mesopotamia", "egypt"].includes(region)) return year < 640 ? "cataphracts" : "horsemen";
  if (year < 1500) return year < 1050 ? "warband" : "knights";
  if (year < 1650) return "tercio";
  if (region === "northAmerica" && year < 1800) return "continentals";
  if (year >= 1845) return "rifles";
  if (/british|english|wellington|redcoat/.test(text)) return "redcoats";
  return year >= 1800 ? "grenadiers" : "musketeers";
}

export function travellerFor(kind: ArcKind, point: LonLat, year: number, text = ""): ModelId {
  if (kind === "military") return armyFor(point, year, text);
  const region = regionOf(point);
  if (/telegraph|cable/.test(text)) return "telegraph";
  if (/space|orbit|rocket/.test(text)) return "aircraft";
  if (kind === "migration") return region === "steppe" ? "wagon" : year >= 1900 ? "locomotive" : region === "europe" && year < 700 ? "wagon" : "walkers";
  if (year >= 1920 && /flight|air/.test(text)) return "aircraft";
  if (kind === "knowledge" && /buddh|xuanzang|monk|faxian/.test(text)) return "monks";
  if (year >= 1845 && ["europe", "mediterranean", "northAmerica", "india", "steppe", "japan", "china"].includes(region)) return "locomotive";
  if (kind === "exploration" && ["americas", "northAmerica"].includes(region)) return "porters";
  if (region === "africa" || region === "americas" || region === "northAmerica" || region === "southeast") return "porters";
  if (kind === "knowledge") return ["europe", "mediterranean"].includes(region) && year > 500 ? "friars" : region === "india" || region === "japan" ? "monks" : "caravan";
  if (region === "europe" || (region === "mediterranean" && point[1] > 37)) return "wagon";
  return "caravan";
}

export function sceneFor(event: HistoricalEvent): ModelId {
  const text = `${event.wikipediaSlug} ${event.id}`.toLowerCase();
  const { coordinates: at, year } = event;
  if (isSolemn(event.id)) return "memorial";
  const placed = landmarkFor(event.id);
  if (placed) return placed;
  if (/holocaust|auschwitz|genocide|hiroshima|nagasaki|massacre|slave/.test(text)) return "tomb";
  const landmark = LANDMARKS.find(([pattern, , from = -9999, to = 9999]) => pattern.test(text) && year >= from && year <= to);
  if (landmark) return landmark[1];
  if (NAVAL.test(text)) return seaFight(event, text);
  const glyph = eventGlyph(event);
  if (glyph === "battle") return year >= 1900 || AIR.test(text) ? armyFor(at, year, text) : year >= 1600 ? "powder" : year < 400 ? "bronzebattle" : "battle";
  if (glyph === "siege") return year >= 1900 ? "tank" : year >= 1450 ? "bombard" : /sack|burn/.test(text) ? "burning" : "siege";
  if (glyph === "disaster") return /fire|burn|eruption/.test(text) ? "burning" : "tomb";
  if (glyph === "death") return "tomb";
  if (glyph === "revolt") return /bastille|saint-domingue|haitian/.test(text) ? "burning" : armyFor(at, year, text);
  if (glyph === "treaty") return year < -500 ? "stele" : "scroll";
  if (glyph === "crown") return "crown";
  if (glyph === "faith") return sanctuaryModel(at, year, text);
  if (glyph === "book") return year < -500 ? "tablet" : "codex";
  if (glyph === "idea" || glyph === "discovery") return year < -1000 ? "artisans" : "scribes";
  if (glyph === "trade") return year >= 1850 ? "factory" : "bazaar";
  if (glyph === "voyage") return event.layer === "conflict" ? armyFor(at, year, text) : shipFor(at, year, false, text);
  if (glyph === "space") return "rocket";
  if (glyph === "people") return "walkers";
  return settlementModel(at, year, 200);
}
