import { useCallback, useEffect } from "react";
import { create } from "zustand";
import { getActiveLocale } from "@/i18n/config";

const NAMES_URL = "/data/names/polities-fr.json";

interface PolityNames {
  readonly names: Readonly<Record<string, string>>;
}

const useNames = create<PolityNames>()(() => ({ names: {} }));
let requested = false;

export function loadPolityNames(): void {
  if (requested || getActiveLocale() !== "fr") return;
  requested = true;
  void fetch(NAMES_URL)
    .then((response) => response.json() as Promise<Record<string, string>>)
    .then((names) => useNames.setState({ names }))
    .catch(() => {
      requested = false;
    });
}

export function usePolityNames(): (name: string) => string {
  const names = useNames((state) => state.names);
  useEffect(loadPolityNames, []);
  return useCallback((name) => (getActiveLocale() === "fr" ? (names[name] ?? name) : name), [names]);
}
