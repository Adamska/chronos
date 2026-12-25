import type { ModelId } from "@/scene/miniatures/models";
import type { LonLat } from "@/types/chronicle";

export type Region = "europe" | "mediterranean" | "egypt" | "mesopotamia" | "persia" | "arabia" | "steppe" | "india" | "southeast" | "china" | "japan" | "sahel" | "africa" | "americas" | "northAmerica" | "pacific";

const inside = ([lon, lat]: LonLat, west: number, east: number, south: number, north: number): boolean => lon >= west && lon <= east && lat >= south && lat <= north;

const BOXES: readonly (readonly [Region, number, number, number, number])[] = [
  ["pacific", 150, 180, -50, 40],
  ["pacific", -180, -130, -50, 28],
  ["pacific", -130, -100, -50, 5],
  ["northAmerica", -170, -30, 32, 84],
  ["americas", -120, -30, -56, 32],
  ["japan", 129, 146, 30, 46],
  ["egypt", 28, 35, 21, 31.8],
  ["mesopotamia", 38, 48.5, 29, 38.5],
  ["persia", 48.5, 64, 25, 40],
  ["arabia", 34, 60, 11, 31],
  ["sahel", -18, 25, 8, 19],
  ["mediterranean", -10, 38, 29, 46],
  ["steppe", 44, 122, 41, 60],
  ["india", 64, 91, 5, 36],
  ["southeast", 91, 142, -12, 22],
  ["china", 91, 129, 22, 46],
  ["europe", -25, 60, 46, 75],
  ["africa", -20, 52, -36, 29],
];

export function regionOf(point: LonLat): Region {
  return BOXES.find(([, west, east, south, north]) => inside(point, west, east, south, north))?.[0] ?? "europe";
}

const ISLAMIC: ReadonlySet<Region> = new Set(["egypt", "mesopotamia", "persia", "arabia"]);
const WESTERN: ReadonlySet<Region> = new Set(["europe", "mediterranean", "northAmerica"]);
const FAMILIES: ReadonlySet<string> = new Set(["sumer", "polis", "castrum", "medina", "changan", "edo", "stonetown", "altepetl", "llacta", "colonia", "boulevard", "millcity", "metropolis", "nagara", "ksour"]);

const WORKSHOPS: readonly (readonly [west: number, east: number, south: number, north: number])[] = [
  [-6, 0.6, 52.2, 56.5],
  [6, 8.4, 50.8, 52],
  [2.6, 5.8, 50.2, 51.1],
  [17, 20, 50, 52],
  [-90, -74.5, 39.6, 43.6],
  [134, 136, 34, 35.4],
];

const industrial = (point: LonLat): boolean => WORKSHOPS.some(([west, east, south, north]) => inside(point, west, east, south, north));

function ancientTown(region: Region, year: number, [lon, lat]: LonLat): ModelId | null {
  if (region === "egypt" && year < 350) return year < -2670 ? "village" : year < -300 ? "pyramids" : "temple";
  if (region === "mesopotamia" && year < 640) return "sumer";
  if (region === "persia" && year < 660) return "apadana";
  if (region === "mediterranean" && year < 500) return year < -750 ? "village" : lon > 19 && (year < -30 || lon > 26) ? "polis" : year < -400 ? "village" : "castrum";
  if ((region === "americas" || region === "northAmerica") && year < 1530) return region === "northAmerica" ? "mound" : lon > -83 && lat < 5 ? "llacta" : "altepetl";
  return null;
}

function family(point: LonLat, year: number, thousands: number): ModelId {
  const region = regionOf(point);
  if (year >= 1920 && thousands > 900) return "metropolis";
  if (year >= 1830 && thousands > 250 && (WESTERN.has(region) || (region === "japan" && year > 1890))) return industrial(point) ? "millcity" : region === "japan" ? "edo" : "boulevard";
  const ancient = ancientTown(region, year, point);
  if (ancient) return ancient;
  if (ISLAMIC.has(region)) return year >= 680 ? "medina" : "village";
  if (region === "sahel") return year >= 800 ? "ksour" : "huts";
  if (region === "americas" || region === "northAmerica") return "colonia";
  if (region === "africa") return point[0] > 36 && year > 900 ? "stonetown" : year > 1750 ? "colonia" : "huts";
  if (region === "pacific") return "huts";
  if (region === "steppe") return year < 1750 && point[1] > 43 ? "yurts" : "medina";
  if (region === "india") return "nagara";
  if (region === "southeast") return year > 1650 ? "colonia" : year < 800 ? "huts" : "angkor";
  if (region === "china") return year < -300 ? "village" : "changan";
  if (region === "japan") return year < 600 ? "village" : "edo";
  if (region === "mediterranean" && point[0] > 26 && year > 1453) return "medina";
  if (region === "mediterranean" && point[1] < 37.2 && point[0] < 15 && year > 700) return "medina";
  if (region === "europe" && year < 900) return "huts";
  return "town";
}

export function settlementModel(point: LonLat, year: number, thousands = 0): ModelId {
  const model = family(point, year, thousands);
  return FAMILIES.has(model) && Math.floor(Math.abs(point[0] * 7 + point[1] * 13)) % 2 === 1 ? (`${model}b` as ModelId) : model;
}

export function sanctuaryModel(point: LonLat, year: number, text: string): ModelId {
  if (/buddh|stupa|bodh|ashoka/.test(text)) return "stupa";
  if (/mosque|islam|hijra|mecca|medina|caliph|hajj|sufi/.test(text)) return year < 640 ? "village" : regionOf(point) === "sahel" ? "mudmosque" : "mosque";
  if (/christian|church|cathedral|pope|papal|council|monast|abbey|reformation|luther|bible/.test(text)) return year < 500 ? "temple" : "cathedral";
  return settlementModel(point, year);
}
