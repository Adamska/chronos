"use client";

import { useFrame } from "@react-three/fiber";
import { useMemo } from "react";
import { Vector3 } from "three";
import { routePresence, worldEventPresence } from "@/data/worldLayer";
import { populationAt } from "@/scene/cityMetrics";
import { type LabelSpec, combineLabels, labelNodes, labelsFor, worldLabelsFor } from "@/scene/labelModel";
import { createLabelLayout } from "@/scene/labelLayout";
import { routeLabelsFor } from "@/scene/routeLabels";
import { facingAmount, hoveredMarker } from "@/scene/markerRegistry";
import { stagedReach } from "@/scene/miniatures/actor";
import { storyFocus } from "@/scene/storyFocus";
import { overlayVisible, useAtlasStore } from "@/store/useAtlasStore";
import { useChronosStore } from "@/store/useChronosStore";
import { useWorldStore } from "@/store/useWorldStore";

const REACHES = [22, 44] as const;
const ROUTE_BUDGET = 7;
const ROUTE_GAP = 9;
const projected = new Vector3();
const berths = new Map<string, number>();

export function useVisibleLabels(): readonly LabelSpec[] {
  const campaign = useChronosStore((state) => state.campaign);
  const atlasMode = useChronosStore((state) => state.mode === "atlas");
  const citiesOn = useAtlasStore((state) => state.overlays.cities);
  const tradeOn = useAtlasStore((state) => state.overlays.trade);
  const world = useWorldStore((state) => state.data);
  const base = combineLabels(labelsFor(campaign, citiesOn && atlasMode), worldLabelsFor(atlasMode ? world?.events : undefined));
  return combineLabels(base, routeLabelsFor(atlasMode && tradeOn ? world : null));
}

function priorityOf(label: LabelSpec, hovered: string | null, selected: string | null, distance: number): number {
  if (label.id === hovered) return 1000;
  const focus = storyFocus();
  if (label.event) {
    if ((focus.events.get(label.event.id) ?? 0) < 1) return 0;
    return 200 + label.priority + (label.id === focus.lead ? 100 : 0) + (label.id === selected ? 200 : 0);
  }
  if (label.figure) return label.stepId === focus.stepId ? 260 : 0;
  if (label.world) {
    if (label.id === useAtlasStore.getState().worldEventId) return 900;
    if (label.world.significance < 4 || !overlayVisible("events")) return 0;
    const presence = worldEventPresence(label.world, useChronosStore.getState().year);
    return presence > 0.35 ? label.priority + presence * 20 : 0;
  }
  if (label.route) {
    if (label.route.id === useAtlasStore.getState().worldEventId) return 890;
    return overlayVisible("trade") && routePresence(label.route, useChronosStore.getState().year) > 0.6 ? label.priority : 0;
  }
  if (label.city) {
    const population = populationAt(label.city, useChronosStore.getState().year);
    const priority = population > 0 ? 8 + Math.log10(population) * 9 : 0;
    return priority > (distance > 3.4 ? 34 : distance > 2 ? 27 : 18) ? priority : 0;
  }
  return distance < 1.75 ? label.priority : 0;
}

export function SmartLabels() {
  const labels = useVisibleLabels();
  const layout = useMemo(() => createLabelLayout(labels.length), [labels]);

  useFrame(({ camera, size }) => {
    const distance = camera.position.length();
    const hovered = hoveredMarker();
    const { selection } = useChronosStore.getState();
    const selected = selection?.kind === "event" ? selection.id : null;
    layout.begin();
    for (let index = 0; index < labels.length; index += 1) {
      const label = labels[index];
      layout.rank(index, label && (label.stops || facingAmount(label.anchor, camera.position) > 0.6) ? priorityOf(label, hovered, selected, distance) : 0);
    }
    let named = 0;
    for (const index of layout.ranked()) {
      const label = labels[index];
      const node = label ? labelNodes.get(label.id) : undefined;
      if (!label || !node) continue;
      if (label.stops) {
        if (named >= ROUTE_BUDGET) continue;
        const first = berths.get(label.id) ?? 0;
        for (let attempt = 0; attempt <= label.stops.length; attempt += 1) {
          const berth = attempt === 0 ? first : attempt - 1;
          const stop = label.stops[berth];
          if (!stop || facingAmount(stop, camera.position) < 0.6) continue;
          projected.copy(stop).project(camera);
          if (!layout.place(index, node, ((projected.x + 1) / 2) * size.width, ((1 - projected.y) / 2) * size.height, ROUTE_GAP, size)) continue;
          berths.set(label.id, berth);
          named += 1;
          break;
        }
        continue;
      }
      projected.copy(label.anchor).project(camera);
      const x = ((projected.x + 1) / 2) * size.width;
      const y = ((1 - projected.y) / 2) * size.height;
      const gap = Math.max(label.event || label.world || label.figure ? 21 : 18, stagedReach(label.id) * (label.city ? 0.98 : 0.8) + 4);
      if (!layout.place(index, node, x, y, gap, size) && label.figure) REACHES.some((extra) => layout.place(index, node, x, y, gap + extra, size));
    }
    layout.commit((index) => {
      const label = labels[index];
      return label ? labelNodes.get(label.id) : undefined;
    });
  });

  return null;
}
