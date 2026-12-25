"use client";

import { CameraControls, type CameraControlsImpl } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import { type Flight, advanceFlight, planFlight } from "@/scene/flight";
import { DESKTOP_MIN_WIDTH, altitudeToFit, farthestAltitude, freeArea } from "@/scene/framing";
import { useQualityStore } from "@/scene/quality";
import { registerCamera } from "@/scene/cameraRef";
import { useAtlasStore } from "@/store/useAtlasStore";
import { useEffect, useRef } from "react";
import { Vector3 } from "three";
import { GLOBE_RADIUS, cameraPositionFor, lonLatToVector3 } from "@/geo/sphericalMath";
import { useChronosStore } from "@/store/useChronosStore";

const USER_SMOOTH_TIME = 0.32;
const position = new Vector3();
const focus = new Vector3();
const sight = new Vector3();
const currentPosition = new Vector3();
const currentFocus = new Vector3();

function stagedTilt(tilt: number, altitude: number): number {
  if (tilt === 0) return 0;
  const near = Math.min(1, Math.max(0, (2 - altitude) / 1.4));
  return tilt * 0.55 + near * 24;
}

export function CameraDirector() {
  const controls = useRef<CameraControlsImpl>(null);
  const request = useChronosStore((state) => state.cameraRequest);
  const yieldCamera = useChronosStore((state) => state.yieldCamera);
  const size = useThree((state) => state.size);
  const sharp = useQualityStore((state) => state.tier === "high");
  const narrow = size.width < DESKTOP_MIN_WIDTH;
  const sizeRef = useRef(size);
  const flight = useRef<Flight | null>(null);
  const flown = useRef(false);
  const camera = useThree((state) => state.camera);

  useEffect(() => {
    sizeRef.current = size;
  }, [size]);

  useEffect(() => {
    registerCamera(camera);
    return () => registerCamera(null);
  }, [camera]);

  useEffect(() => {
    const rig = controls.current;
    if (!rig || !request) return;
    const { target, altitude, tilt, extent } = request.keyframe;
    const { width, height } = sizeRef.current;
    const area = freeArea(width);
    const free = Math.min(width - Math.max(0, area.left) - area.right, height - area.bottom);
    const framing = Math.min(2.2, Math.max(1, (height * 0.78) / Math.max(180, free)));
    const reach = extent === undefined ? Math.min(altitude * framing, farthestAltitude(width, height, area)) : altitudeToFit(extent, width, height, area);
    cameraPositionFor(target, reach, stagedTilt(tilt, reach), position);
    lonLatToVector3(target[0], target[1], GLOBE_RADIUS, focus);
    sight.subVectors(focus, position).normalize();
    focus.copy(position).addScaledVector(sight, -position.dot(sight));
    if (useAtlasStore.getState().reducedMotion || !flown.current) {
      flown.current = true;
      flight.current = null;
      void rig.setLookAt(position.x, position.y, position.z, focus.x, focus.y, focus.z, false);
      return;
    }
    flight.current = planFlight(rig.getPosition(currentPosition), position, rig.getTarget(currentFocus), focus);
  }, [request, narrow]);

  useFrame((_, delta) => {
    const rig = controls.current;
    if (!rig) return;
    if (flight.current) {
      if (advanceFlight(flight.current, Math.min(delta, 1 / 30), position, focus)) flight.current = null;
      void rig.setLookAt(position.x, position.y, position.z, focus.x, focus.y, focus.z, false);
      return;
    }
    const { landingOpen, reducedMotion } = useAtlasStore.getState();
    if (landingOpen && !reducedMotion) void rig.rotate(delta * 0.05, 0, false);
  });

  useEffect(() => {
    const handle = (event: KeyboardEvent) => {
      const target = event.target;
      if (target instanceof HTMLElement && (target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName))) return;
      const rig = controls.current;
      if (!rig) return;
      const step = 0.18;
      const moves: Record<string, () => void> = {
        ArrowLeft: () => void rig.rotate(-step, 0, true),
        ArrowRight: () => void rig.rotate(step, 0, true),
        ArrowUp: () => void rig.rotate(0, -step, true),
        ArrowDown: () => void rig.rotate(0, step, true),
      };
      const move = event.shiftKey ? moves[event.key] : undefined;
      if (move) {
        event.preventDefault();
        yieldCamera();
        move();
      } else if (event.key === "+" || event.key === "=") {
        yieldCamera();
        void rig.dolly(0.35, true);
      } else if (event.key === "-" || event.key === "_") {
        yieldCamera();
        void rig.dolly(-0.35, true);
      }
    };
    window.addEventListener("keydown", handle);
    return () => window.removeEventListener("keydown", handle);
  }, [yieldCamera]);

  const handleControl = () => {
    const rig = controls.current;
    flight.current = null;
    if (!rig || useChronosStore.getState().cameraMode === "free") return;
    rig.stop();
    rig.smoothTime = USER_SMOOTH_TIME;
    yieldCamera();
  };

  return (
    <CameraControls
      ref={controls}
      makeDefault
      minDistance={sharp ? 1.26 : 1.34}
      maxDistance={narrow ? 7.9 : 5.5}
      smoothTime={USER_SMOOTH_TIME}
      draggingSmoothTime={0.12}
      dollySpeed={0.6}
      azimuthRotateSpeed={0.55}
      polarRotateSpeed={0.55}
      onControl={handleControl}
      onControlStart={() => document.documentElement.setAttribute("data-steering", "true")}
      onControlEnd={() => document.documentElement.removeAttribute("data-steering")}
    />
  );
}
