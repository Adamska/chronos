import CameraControlsImpl from "camera-controls";
import * as THREE from "three";
import { describe, expect, it, vi } from "vitest";
import { GLOBE_RADIUS, cameraPositionFor, lonLatToVector3 } from "@/geo/sphericalMath";
import { footOf } from "@/scene/sweep";
import { gripSurface, holdSurface, releaseSurface } from "@/scene/zoomGrip";
import type { LonLat } from "@/types/chronicle";

vi.stubGlobal("DOMRect", class {});
CameraControlsImpl.install({ THREE });

const SCREEN = { left: 0, top: 0, width: 1440, height: 900 };
const element = { getBoundingClientRect: () => SCREEN } as unknown as HTMLElement;

interface Zoom {
  readonly place: LonLat;
  readonly altitude: number;
  readonly tilt: number;
  readonly pointer: readonly [number, number];
  readonly fps: number;
}

function measure({ place, altitude, tilt, pointer, fps }: Zoom): { largest: number; reversals: number; drift: number } {
  releaseSurface();
  const camera = new THREE.PerspectiveCamera(34, SCREEN.width / SCREEN.height, 0.004, 100);
  const rig = new CameraControlsImpl(camera);
  rig.minDistance = 1.26;
  rig.maxDistance = 5.5;
  rig.smoothTime = 0.32;
  const position = new THREE.Vector3();
  const focus = new THREE.Vector3();
  cameraPositionFor(place, altitude, tilt, position);
  footOf(position, lonLatToVector3(place[0], place[1], GLOBE_RADIUS, new THREE.Vector3()), focus);
  void rig.setLookAt(position.x, position.y, position.z, focus.x, focus.y, focus.z, false);
  rig.update(1 / fps);
  camera.updateMatrixWorld();
  const last = camera.position.clone().normalize();
  const step = new THREE.Vector3();
  const before = new THREE.Vector3();
  const now = new THREE.Vector3();
  const result = { largest: 0, reversals: 0, drift: 0 };
  for (let frame = 0; frame < fps * 3; frame += 1) {
    if (frame < fps && frame % Math.ceil(fps / 15) === 0) {
      gripSurface({ deltaY: -100, clientX: pointer[0], clientY: pointer[1] } as WheelEvent, element, camera);
      void rig.dolly((rig.distance - 1.2) * 0.12, true);
    }
    rig.update(1 / fps);
    holdSurface(rig, camera, 1 / fps);
    camera.updateMatrixWorld();
    now.copy(camera.position).normalize();
    step.subVectors(now, last);
    result.largest = Math.max(result.largest, step.length() * fps);
    if (step.dot(before) < 0 && Math.min(step.length(), before.length()) > 5e-5) result.reversals += 1;
    if (frame > fps * 2.6) result.drift += step.length();
    before.copy(step);
    last.copy(now);
  }
  rig.dispose();
  return result;
}

const PLACES: readonly LonLat[] = [[110, 35], [60, 72], [-60, -20], [0, 84]];
const POINTERS = [[720, 450], [900, 350], [1080, 250], [500, 700]] as const;
const zooms = PLACES.flatMap((place) =>
  POINTERS.flatMap((pointer) => [[1.75, 0], [0.9, 40], [0.45, 45]].flatMap(([altitude = 1, tilt = 0]) => [60, 25].map((fps): Zoom => ({ place, altitude, tilt, pointer, fps })))),
);

describe("zooming towards the pointer", () => {
  it.each(zooms)("stays steady at $place, pointer $pointer, altitude $altitude, $fps fps", (zoom) => {
    const { largest, reversals, drift } = measure(zoom);
    expect(reversals).toBeLessThanOrEqual(1);
    expect(largest).toBeLessThan(2.6);
    expect(drift).toBeLessThan(0.002);
  });
});
