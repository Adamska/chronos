"use client";

import { CameraControls, type CameraControlsImpl } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import { type Flight, advanceFlight, planFlight } from "@/scene/flight";
import { DESKTOP_MIN_WIDTH, altitudeToFit, farthestAltitude, freeArea } from "@/scene/framing";
import { type Sweep, advanceSweep, footOf, planSweep, poseSweep } from "@/scene/sweep";
import { useQualityStore } from "@/scene/quality";
import { registerCamera } from "@/scene/cameraRef";
import { gripSurface, holdSurface, releaseSurface } from "@/scene/zoomGrip";
import { markArrival } from "@/scene/ripple";
import { useAtlasStore } from "@/store/useAtlasStore";
import { useEffect, useRef } from "react";
import { Vector3 } from "three";
import { GLOBE_RADIUS, cameraPositionFor, lonLatToVector3 } from "@/geo/sphericalMath";
import { useChronosStore } from "@/store/useChronosStore";

const USER_SMOOTH_TIME = 0.32;
const DRIFT = 0.0042;
const DRIFT_PERIOD = 46;
const position = new Vector3();
const focus = new Vector3();
const aim = new Vector3();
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
  const sweep = useRef<Sweep | null>(null);
  const rest = useRef(0);
  const flown = useRef(false);
  const camera = useThree((state) => state.camera);
  const gl = useThree((state) => state.gl);

  useEffect(() => {
    sizeRef.current = size;
  }, [size]);

  useEffect(() => {
    registerCamera(camera);
    return () => registerCamera(null);
  }, [camera]);

  useEffect(() => {
    const element = gl.domElement;
    const grip = (event: WheelEvent) => gripSurface(event, element, camera);
    element.addEventListener("wheel", grip, { passive: true });
    element.addEventListener("pointerdown", releaseSurface);
    return () => {
      element.removeEventListener("wheel", grip);
      element.removeEventListener("pointerdown", releaseSurface);
    };
  }, [gl, camera]);

  useEffect(() => {
    const rig = controls.current;
    if (!rig || !request) return;
    releaseSurface();
    const { target, altitude, tilt, extent } = request.keyframe;
    const { width, height } = sizeRef.current;
    const area = freeArea(width);
    const free = Math.min(width - Math.max(0, area.left) - area.right, height - area.bottom);
    const framing = Math.min(2.2, Math.max(1, (height * 0.78) / Math.max(180, free)));
    const reach = extent === undefined ? Math.min(altitude * framing, farthestAltitude(width, height, area)) : altitudeToFit(extent, width, height, area);
    cameraPositionFor(target, reach, stagedTilt(tilt, reach), position);
    footOf(position, lonLatToVector3(target[0], target[1], GLOBE_RADIUS, aim), focus);
    sweep.current = null;
    rest.current = 0;
    if (useAtlasStore.getState().reducedMotion || !flown.current) {
      flown.current = true;
      flight.current = null;
      void rig.setLookAt(position.x, position.y, position.z, focus.x, focus.y, focus.z, false);
      return;
    }
    const { campaign, mode } = useChronosStore.getState();
    sweep.current = campaign && mode === "story" ? planSweep(request.keyframe.id, campaign, narrow, position, focus) : null;
    if (sweep.current) poseSweep(sweep.current, position, focus);
    flight.current = planFlight(rig.getPosition(currentPosition), position, rig.getTarget(currentFocus), focus);
  }, [request, narrow]);

  useFrame((_, delta) => {
    const rig = controls.current;
    if (!rig) return;
    if (flight.current) {
      if (advanceFlight(flight.current, Math.min(delta, 1 / 30), position, focus)) {
        flight.current = null;
        markArrival(aim);
      }
      void rig.setLookAt(position.x, position.y, position.z, focus.x, focus.y, focus.z, false);
      return;
    }
    if (sweep.current && useChronosStore.getState().cameraMode === "free") sweep.current = null;
    if (sweep.current) {
      const arrival = advanceSweep(sweep.current, Math.min(delta, 1 / 30), position, focus);
      if (arrival) {
        flight.current = arrival;
        sweep.current = null;
      }
      void rig.setLookAt(position.x, position.y, position.z, focus.x, focus.y, focus.z, false);
      return;
    }
    holdSurface(rig, camera, delta);
    const { landingOpen, reducedMotion } = useAtlasStore.getState();
    if (reducedMotion) return;
    if (landingOpen) void rig.rotate(delta * 0.05, 0, false);
    else if (useChronosStore.getState().cameraMode === "directed") {
      rest.current += delta;
      void rig.rotate(delta * DRIFT * Math.min(1, rest.current / 3) * Math.cos((rest.current * 2 * Math.PI) / DRIFT_PERIOD), 0, false);
    }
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
    sweep.current = null;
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
