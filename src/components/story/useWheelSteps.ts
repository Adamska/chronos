import { useEffect, useRef } from "react";
import { useChronosStore } from "@/store/useChronosStore";

const STRIP_TRAVEL = 60;
const PANEL_TRAVEL = 320;
const PAUSE_MS = 650;
const REST_MS = 260;

type Step = (direction: 1 | -1) => void;

function listen(node: HTMLElement, travel: number, step: Step, free: (event: WheelEvent) => boolean): () => void {
  let total = 0;
  let last = 0;
  let blockedUntil = 0;
  const turn = (event: WheelEvent) => {
    const now = performance.now();
    const rested = now - last > REST_MS;
    last = now;
    if (!free(event) || now < blockedUntil) {
      total = 0;
      if (!free(event)) blockedUntil = now + REST_MS;
      return;
    }
    if (rested) total = 0;
    const amount = Math.abs(event.deltaY) > Math.abs(event.deltaX) ? event.deltaY : event.deltaX;
    total += amount;
    if (Math.abs(total) < travel) return;
    step(total > 0 ? 1 : -1);
    total = 0;
    blockedUntil = now + PAUSE_MS;
  };
  node.addEventListener("wheel", turn, { passive: true });
  return () => node.removeEventListener("wheel", turn);
}

export function useWheelSteps<T extends HTMLElement>(): React.RefObject<T | null> {
  const node = useRef<T>(null);
  useEffect(() => (node.current ? listen(node.current, STRIP_TRAVEL, useChronosStore.getState().stepStory, () => true) : undefined), []);
  return node;
}

export function useOverscrollSteps(step: Step | undefined): React.RefObject<HTMLDivElement | null> {
  const node = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const body = node.current;
    if (!body || !step) return;
    const atEdge = (event: WheelEvent): boolean => (event.deltaY > 0 ? body.scrollTop + body.clientHeight >= body.scrollHeight - 2 : body.scrollTop <= 1);
    return listen(body, PANEL_TRAVEL, step, atEdge);
  }, [step]);
  return node;
}
