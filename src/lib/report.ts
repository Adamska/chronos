const ENDPOINT = "/api/errors";
const MAX_REPORTS = 5;
const STACK_LINES = 6;
const sent = new Set<string>();

export function reportError(source: string, error: unknown): void {
  if (process.env.NODE_ENV !== "production" || typeof navigator === "undefined") return;
  const message = error instanceof Error ? `${error.name}: ${error.message}` : String(error);
  const key = `${source}:${message}`;
  if (sent.has(key) || sent.size >= MAX_REPORTS) return;
  sent.add(key);
  const stack = error instanceof Error ? (error.stack ?? "").split("\n").slice(1, STACK_LINES + 1).join("\n") : "";
  navigator.sendBeacon?.(ENDPOINT, JSON.stringify({ source, message, stack, page: window.location.pathname }));
}

export function watchErrors(): () => void {
  const onError = (event: ErrorEvent) => reportError("window", event.error ?? event.message);
  const onRejection = (event: PromiseRejectionEvent) => reportError("promise", event.reason);
  window.addEventListener("error", onError);
  window.addEventListener("unhandledrejection", onRejection);
  return () => {
    window.removeEventListener("error", onError);
    window.removeEventListener("unhandledrejection", onRejection);
  };
}
