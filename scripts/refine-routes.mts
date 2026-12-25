import { readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { geoDistance, geoInterpolate } from "d3-geo";
import { CATALOG, loadChronicle } from "../src/data/catalog";
import type { GeoArc, LonLat } from "../src/types/chronicle";
import { coastDistance, findRoute, type Medium } from "./routes/pathfinding.mjs";

const RAD = 180 / Math.PI;
const ON_FOOT = new Set(
  "ww2-arc-italy greek-arc-rome ww2-arc-shanghai-nanjing egypt-arc-kadesh greek-arc-xerxes persia-arc-xerxes persia-arc-retreat egypt-arc-cambyses persia-arc-cambyses ww1-arc-allenby rome-arc-rubicon crusade-arc-mamluk rome-arc-egnatia rome-arc-hannibal-alps crusade-arc-jerusalem rome-arc-via-appia rival-arc-agincourt ww2-arc-alamein greek-arc-alex-egypt greek-arc-alex-anatolia japan-arc-imjin japan-arc-basho crusade-arc-hattin byz-arc-mehmed rival-arc-crecy rome-arc-greece ww1-arc-race-to-sea byz-arc-maslama rome-arc-alaric bantu-arc-coast-south ww1-arc-arab-revolt rome-arc-hannibal-italy amer-arc-road-south journey-ibn-battuta-leg-1 thread-paper-leg-6 silk-arc-paper iga-arc-paper".split(" "),
);
const UNTOUCHED =
  /telstar|hotline|airlift|apollo|polar|kissinger|round-table|bandung|accra|mandela|paperclip|road-of-life|dew-line|decol-arc-canal-route|persia-arc-canal|egypt-arc-canal|cable|eastern-extension|china-arc-canal|mississippi|viking-arc-(dnieper|volga|seine)|varangians|calais-staple|cham-fleet|silk-arc-plague|ibn-battuta-leg-1$|paper-leg-6/;
const TOLERATED = 0.035;

function violation(from: LonLat, to: LonLat, medium: Medium): { share: number; land: number } {
  const degrees = geoDistance([...from], [...to]) * RAD;
  const between = geoInterpolate([...from], [...to]);
  const count = Math.max(8, Math.ceil(degrees / 0.08));
  let wrong = 0;
  let land = 0;
  for (let i = 0; i <= count; i += 1) {
    const [lon, lat] = between(i / count) as [number, number];
    const depth = coastDistance(lon, lat);
    if (depth > 0) land += 1;
    const near = Math.min(i, count - i) * (degrees / count) < 0.35;
    if (!near && (medium === "sea" ? depth > 0.06 : depth < -0.06)) wrong += 1;
  }
  return { share: wrong / count, land: land / count };
}

function refine(arc: GeoArc): LonLat[] | null {
  if (arc.strength || UNTOUCHED.test(arc.id)) return null;
  let changed = false;
  const result: LonLat[] = [arc.path[0]!];
  for (let i = 1; i < arc.path.length; i += 1) {
    const from = arc.path[i - 1]!;
    const to = arc.path[i]!;
    const medium: Medium = ON_FOOT.has(arc.id) || violation(from, to, "sea").land > 0.55 ? "land" : "sea";
    const found = violation(from, to, medium).share > TOLERATED ? findRoute(from, to, medium) : null;
    if (found) {
      changed = true;
      result.push(...found);
    }
    result.push(to);
  }
  return changed ? result : null;
}

function rewrite(source: string, id: string, route: readonly LonLat[]): string | null {
  const start = source.indexOf(`"${id}"`);
  if (start < 0) return null;
  const opening = source.slice(start).search(/\[\s*\[\s*-?\d/);
  if (opening < 0) return null;
  const from = start + opening;
  let depth = 0;
  let end = from;
  do {
    if (source[end] === "[") depth += 1;
    if (source[end] === "]") depth -= 1;
    end += 1;
  } while (depth > 0);
  return `${source.slice(0, from)}[${route.map(([lon, lat]) => `[${lon}, ${lat}]`).join(", ")}]${source.slice(end)}`;
}

function rewriteLeg(source: string, stopId: string, route: readonly LonLat[]): string | null {
  const start = source.indexOf(`"${stopId}"`);
  if (start < 0) return null;
  const line = `via: [${route.slice(1, -1).map(([lon, lat]) => `[${lon}, ${lat}]`).join(", ")}],`;
  const rest = source.slice(start).replace(/(coordinates: \[[^\]]*\],\n)(\s*via: \[\[.*\]\],\n)?/, (_, coordinates: string) => `${coordinates}      ${line}\n`);
  return source.slice(0, start) + rest;
}

const dry = process.argv.includes("--dry");
const root = "src/data/campaigns";
const files = await Promise.all((await readdir(root, { withFileTypes: true })).filter((entry) => entry.isDirectory()).map((entry) => path.join(root, entry.name, "routes.ts")));
const trails = (await readdir("src/data/trails")).filter((name) => /(Thread|Journey)\.ts$/.test(name)).map((name) => path.join("src/data/trails", name));
const texts = new Map<string, string>();
for (const file of [...files, ...trails]) texts.set(file, await readFile(file, "utf8").catch(() => ""));

for (const entry of CATALOG) {
  const campaign = await loadChronicle(entry.id, "en");
  const folder = entry.id.replace(/-(\w)/g, (_, letter: string) => letter.toUpperCase());
  for (const arc of campaign?.arcs ?? []) {
    const route = refine(arc);
    if (!route) continue;
    const leg = /-leg-\d+$/.test(arc.id);
    const key = leg ? arc.eventId! : arc.id;
    const owner = (leg ? trails : files.filter((file) => file.includes(`/${folder}/`))).find((file) => texts.get(file)?.includes(`"${key}"`));
    const next = owner ? (leg ? rewriteLeg : rewrite)(texts.get(owner) ?? "", key, route) : null;
    console.log(`${arc.id.padEnd(36)} ${arc.path.length} -> ${route.length}${next ? "" : "  (no source)"}`);
    if (owner && next) texts.set(owner, next);
  }
}
if (!dry) for (const [file, text] of texts) if (text) await writeFile(file, text);
