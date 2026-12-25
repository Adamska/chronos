import type { ThreeEvent } from "@react-three/fiber";
import { vector3ToLonLat } from "@/geo/sphericalMath";
import { markerAt, setHoveredMarker } from "@/scene/markerRegistry";
import { useAtlasStore } from "@/store/useAtlasStore";
import { useChronosStore } from "@/store/useChronosStore";
import type { LonLat } from "@/types/chronicle";

const DIVE = "dive";
const DIORAMA = { altitude: 0.36, tilt: 58, extent: 2.6 } as const;
const SURFACED = { altitude: 1.5, tilt: 0 } as const;

let lastHover = 0;

export function formatCoordinates([lon, lat]: LonLat): string {
  return `${Math.abs(lat).toFixed(1)}°${lat >= 0 ? "N" : "S"} ${Math.abs(lon).toFixed(1)}°${lon >= 0 ? "E" : "W"}`;
}

export function handleGlobeClick(event: ThreeEvent<MouseEvent>): void {
  event.stopPropagation();
  if (event.delta > 6) return;
  const marker = markerAt(event.nativeEvent.offsetX, event.nativeEvent.offsetY);
  if (marker) {
    marker.select();
    return;
  }
  const point = vector3ToLonLat(event.point);
  const atlas = useAtlasStore.getState();
  if (useChronosStore.getState().mode !== "atlas") return;
  if (atlas.lens === "travel") {
    atlas.setTravelOrigin({ coordinates: point, label: formatCoordinates(point) });
    return;
  }
  atlas.queryPlace(point);
}

export function handleGlobeDive(event: ThreeEvent<MouseEvent>): void {
  event.stopPropagation();
  if (useAtlasStore.getState().landingOpen) return;
  const { mode, year, stepIndex, cameraMode, cameraRequest, goToStep, requestCamera } = useChronosStore.getState();
  const low = cameraMode === "directed" && cameraRequest?.keyframe.id === DIVE;
  if (low && mode === "story") {
    goToStep(stepIndex);
    return;
  }
  const target = vector3ToLonLat(event.point);
  requestCamera({ id: low ? "surface" : DIVE, year, title: "", caption: "", target, ...(low ? SURFACED : DIORAMA) });
}

export function handleGlobeHover(event: ThreeEvent<PointerEvent>): void {
  event.stopPropagation();
  const marker = event.nativeEvent.buttons === 0 ? markerAt(event.nativeEvent.offsetX, event.nativeEvent.offsetY) : null;
  setHoveredMarker(marker?.id ?? null);
  document.body.style.cursor = marker ? "pointer" : "";
  const atlas = useAtlasStore.getState();
  const inspecting = useChronosStore.getState().mode === "atlas" && !atlas.landingOpen && event.pointerType !== "touch" && event.nativeEvent.buttons === 0 && !marker;
  if (!inspecting) {
    if (atlas.hover) atlas.setHover(null);
    return;
  }
  const now = performance.now();
  if (now - lastHover < 60) return;
  lastHover = now;
  atlas.setHover({ coordinates: vector3ToLonLat(event.point), clientX: event.clientX, clientY: event.clientY });
}

export function handleGlobeLeave(): void {
  setHoveredMarker(null);
  document.body.style.cursor = "";
  if (useAtlasStore.getState().hover) useAtlasStore.getState().setHover(null);
}
