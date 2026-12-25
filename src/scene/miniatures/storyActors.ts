import { isSolemn } from "@/data/solemn";
import { storyOf } from "@/data/story";
import { lonLatToVector3 } from "@/geo/sphericalMath";
import type { Actor, Puppet } from "@/scene/miniatures/actor";
import { siegeHeld } from "@/scene/miniatures/landmarks";
import { leaderFor, sceneFor, shipFor, travellerFor } from "@/scene/miniatures/casting";
import { entourage } from "@/scene/miniatures/entourage";
import { type ModelId, isBuilt } from "@/scene/miniatures/models";
import { buildTrack } from "@/scene/miniatures/route";
import { storyFocus } from "@/scene/storyFocus";
import { revealFactor } from "@/scene/transition";
import type { ChronicleCampaign, GeoArc, HistoricalEvent } from "@/types/chronicle";

const PLACE_REACH = 60;
const UNIT_REACH = 46;
const RUIN_REACH = 34;
const EMBERS = 3;
const QUICK_RISE = 1.5;
const BUILD_RISE = 7;
const HELD_SIEGE = -1;
const BUILDING_SITE = /found|built|build|construct|canal|cathedral|taj|hagia|dome|wall|pyramid|parthenon|colosseum|apadana|angkor|borobudur|pont|bridge|library|house-of|temple|gate/;

const riseOf = (event: HistoricalEvent, model: ModelId): number => (siegeHeld(event.id) ? HELD_SIEGE : !isBuilt(model) ? 0 : event.layer !== "conflict" && BUILDING_SITE.test(`${event.id} ${event.wikipediaSlug}`.toLowerCase()) ? BUILD_RISE : QUICK_RISE);

function ruinsBefore(campaign: ChronicleCampaign, stepIndex: number): readonly Actor[] {
  const { steps } = storyOf(campaign);
  const past = new Set(steps.slice(Math.max(0, stepIndex - 3), stepIndex).flatMap((step) => step.events));
  const now = new Set(steps[stepIndex]?.events);
  const year = steps[stepIndex]?.year ?? 0;
  return campaign.events
    .filter((event) => past.has(event.id) && !now.has(event.id) && year - event.year <= EMBERS && sceneFor(event) === "burning")
    .map((event): Actor => ({
      id: `ruin-${event.id}`,
      puppets: [{ model: "burning", medium: "any" }],
      reach: RUIN_REACH,
      priority: 60,
      anchor: lonLatToVector3(event.coordinates[0], event.coordinates[1]),
      presence: revealFactor,
    }));
}

function describe(campaign: ChronicleCampaign, arc: GeoArc): string {
  return `${campaign.id} ${arc.id} ${arc.eventId ?? ""} ${(arc.cargo ?? []).join(" ")}`.toLowerCase();
}

function puppetsFor(campaign: ChronicleCampaign, arc: GeoArc): readonly Puppet[] {
  const from = arc.path[0] ?? [0, 0];
  const text = describe(campaign, arc);
  const year = Math.round((arc.startYear + Math.min(arc.endYear, arc.startYear + 60)) / 2);
  const land = travellerFor(arc.kind, from, year, text);
  if (land === "aircraft") return [{ model: land, medium: "any" }];
  return [
    { model: land, medium: "land" },
    { model: shipFor(from, year, arc.kind === "military", text), medium: "water" },
  ];
}

export function storyActors(campaign: ChronicleCampaign, stepIndex: number, mask: Uint8Array): readonly Actor[] {
  const steps = storyOf(campaign).steps.slice(Math.max(0, stepIndex - 1), stepIndex + 2);
  const hushed = new Set(steps.filter((step) => step.events.some(isSolemn)).flatMap((step) => step.arcs));
  const eventIds = new Set(steps.flatMap((step) => step.events));
  const arcIds = new Set(steps.flatMap((step) => step.arcs));
  const places = campaign.events
    .filter((event) => eventIds.has(event.id))
    .map((event): Actor => {
      const model = sceneFor(event);
      return {
        id: event.id,
        rise: riseOf(event, model),
        puppets: [{ model, medium: "any" }],
        reach: PLACE_REACH,
        priority: 100 + event.significance,
        anchor: lonLatToVector3(event.coordinates[0], event.coordinates[1]),
        presence: () => ((storyFocus().events.get(event.id) ?? 0) >= 1 ? revealFactor() * (storyFocus().lead === event.id ? 1.12 : 0.92) : 0),
      };
    });
  const units = campaign.arcs
    .filter((arc) => arcIds.has(arc.id) && !hushed.has(arc.id) && arc.path.length > 1)
    .flatMap((arc): Actor[] => {
      const track = buildTrack(arc.path, mask);
      const puppets = puppetsFor(campaign, arc);
      const leader = arc.kind === "military" ? leaderFor(arc.startYear, `${arc.id} ${arc.label}`.toLowerCase()) : undefined;
      const count = track.length > 0.7 ? 4 : track.length > 0.28 ? 3 : 2;
      return Array.from({ length: count }, (_, index) => ({
        id: `${arc.id}~${index}`,
        puppets: index === 0 && leader ? [{ model: leader, medium: "land" }, ...puppets.slice(1)] : puppets,
        reach: UNIT_REACH * (0.85 + arc.intensity * 0.25) * (index === 0 && leader ? 1.2 : 1),
        priority: 90 - index,
        anchor: lonLatToVector3(arc.path[0]?.[0] ?? 0, arc.path[0]?.[1] ?? 0),
        track,
        offset: index / count,
        pace: arc.kind === "military" ? 1 : 0.75,
        presence: () => (storyFocus().arcs.has(arc.id) ? revealFactor() : 0),
      }));
    });
  const around = campaign.events.filter((event) => steps.some((step) => step.events.includes(event.id))).flatMap((event) => entourage(event, mask));
  return [...units, ...places, ...around, ...ruinsBefore(campaign, stepIndex)];
}
