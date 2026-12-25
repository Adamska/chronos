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

function ancientTown(region: Region, year: number): ModelId | null {
  if (region === "egypt" && year < 350) return year < -300 ? "pyramids" : "temple";
  if (region === "mesopotamia" && year < 640) return year < -300 ? "ziggurat" : "palace";
  if (region === "persia" && year < 660) return "palace";
  if (region === "mediterranean" && year < 500) return year < -750 ? "village" : "temple";
  if ((region === "americas" || region === "northAmerica") && year < 1530) return region === "americas" ? "steppyramid" : "huts";
  return null;
}

export function settlementModel(point: LonLat, year: number, thousands = 0): ModelId {
  const region = regionOf(point);
  if (year >= 1920 && thousands > 900) return "modern";
  if (year >= 1830 && thousands > 250 && (WESTERN.has(region) || (region === "japan" && year > 1890))) return "factory";
  const ancient = ancientTown(region, year);
  if (ancient) return ancient;
  if (ISLAMIC.has(region)) return year >= 680 ? "mosque" : "village";
  if (region === "sahel") return year >= 1000 ? "mudmosque" : "huts";
  if (region === "africa" || region === "pacific") return "huts";
  if (region === "steppe") return year < 1750 && point[1] > 43 ? "yurts" : "mosque";
  if (region === "india") return year < 1200 ? "stupa" : "mosque";
  if (region === "southeast") return "stupa";
  if (region === "china" || region === "japan") return year < 400 ? "village" : "pagoda";
  if (region === "europe" && year < 900) return "huts";
  return "town";
}

export function sanctuaryModel(point: LonLat, year: number, text: string): ModelId {
  if (/buddh|stupa|bodh|ashoka/.test(text)) return "stupa";
  if (/mosque|islam|hijra|mecca|medina|caliph|hajj|sufi/.test(text)) return year < 640 ? "village" : regionOf(point) === "sahel" ? "mudmosque" : "mosque";
  if (/christian|church|cathedral|pope|papal|council|monast|abbey|reformation|luther|bible/.test(text)) return year < 500 ? "temple" : "cathedral";
  return settlementModel(point, year);
}
