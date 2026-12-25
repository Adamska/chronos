import { useSyncExternalStore } from "react";
import { isWide } from "@/scene/framing";

const onResize = (notify: () => void) => {
  window.addEventListener("resize", notify);
  return () => window.removeEventListener("resize", notify);
};

export const useCompact = (): boolean =>
  useSyncExternalStore(
    onResize,
    () => !isWide(window.innerWidth, window.innerHeight),
    () => false,
  );
