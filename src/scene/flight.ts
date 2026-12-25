import { Vector3 } from "three";
import { slerpUnit } from "@/geo/sphericalMath";

export interface Flight {
  readonly from: Vector3;
  readonly to: Vector3;
  readonly fromFocus: Vector3;
  readonly toFocus: Vector3;
  readonly duration: number;
  readonly lift: number;
  elapsed: number;
}

const direction = new Vector3();

const ease = (t: number): number => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);

export function planFlight(from: Vector3, to: Vector3, fromFocus: Vector3, toFocus: Vector3): Flight {
  const angle = from.angleTo(to);
  const dive = Math.abs(from.length() - to.length());
  const duration = Math.min(3.4, 1.1 + angle * 1.15 + dive * 0.45);
  const lift = Math.max(0, angle - 0.25) * 0.85;
  return { from: from.clone(), to: to.clone(), fromFocus: fromFocus.clone(), toFocus: toFocus.clone(), duration, lift, elapsed: 0 };
}

export function advanceFlight(flight: Flight, delta: number, position: Vector3, focus: Vector3): boolean {
  flight.elapsed = Math.min(flight.duration, flight.elapsed + delta);
  const t = ease(flight.elapsed / flight.duration);
  const start = flight.from.length();
  const end = flight.to.length();
  const ceiling = Math.max(start, end) + flight.lift;
  const cruise = Math.min(4.2, Math.max(ceiling, start, end));
  const arch = Math.sin(Math.PI * t);
  slerpUnit(flight.from, flight.to, t, direction);
  const base = start + (end - start) * t;
  position.copy(direction).multiplyScalar(base + Math.max(0, cruise - base) * arch * Math.min(1, flight.lift * 1.4));
  focus.lerpVectors(flight.fromFocus, flight.toFocus, t);
  return flight.elapsed >= flight.duration;
}
