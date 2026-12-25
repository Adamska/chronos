const KEY = "chronos.progress";

type Progress = Readonly<Record<string, number>>;

export function readProgress(): Progress {
  try {
    const parsed: unknown = JSON.parse(window.localStorage.getItem(KEY) ?? "{}");
    if (typeof parsed !== "object" || parsed === null) return {};
    return Object.fromEntries(Object.entries(parsed).filter((entry): entry is [string, number] => typeof entry[1] === "number"));
  } catch {
    return {};
  }
}

export function saveProgress(id: string, stepIndex: number): void {
  try {
    window.localStorage.setItem(KEY, JSON.stringify({ ...readProgress(), [id]: stepIndex }));
  } catch {
    return;
  }
}
