import { useEffect, useState } from "react";

const LEAVE_MS = 130;

export interface HeldStep {
  readonly index: number;
  readonly leaving: boolean;
  readonly turn: "18px" | "-18px";
}

export function useHeldStep(story: string, index: number): HeldStep {
  const [held, setHeld] = useState({ story, index, forward: true });
  if (held.story !== story) setHeld({ story, index, forward: true });
  const leaving = held.story === story && held.index !== index;
  useEffect(() => {
    if (!leaving) return;
    const timer = window.setTimeout(() => setHeld((current) => ({ story, index, forward: index > current.index })), LEAVE_MS);
    return () => window.clearTimeout(timer);
  }, [leaving, story, index]);
  const forward = leaving ? index > held.index : held.forward;
  return { index: held.story === story ? held.index : index, leaving, turn: forward ? "18px" : "-18px" };
}
