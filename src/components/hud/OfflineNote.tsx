"use client";

import { useSyncExternalStore } from "react";
import { useT } from "@/i18n/I18nProvider";

function subscribe(notify: () => void): () => void {
  window.addEventListener("online", notify);
  window.addEventListener("offline", notify);
  return () => {
    window.removeEventListener("online", notify);
    window.removeEventListener("offline", notify);
  };
}

export function OfflineNote() {
  const t = useT();
  const online = useSyncExternalStore(subscribe, () => navigator.onLine, () => true);
  if (online) return null;
  return (
    <p role="status" className="fade-rise panel pointer-events-none absolute left-1/2 top-[76px] z-40 w-max max-w-[calc(100vw-2rem)] -translate-x-1/2 rounded-[3px] px-5 py-2.5 text-center font-serif text-[15.5px] text-ink">
      {t("offline.body")}
    </p>
  );
}
