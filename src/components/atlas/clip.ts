import { splitHook } from "@/components/story/narrative";
import { downloadBlob, fontFamily, wrap } from "@/components/atlas/poster";
import { actAt } from "@/components/story/acts";
import { formatYear } from "@/data/campaigns/registry";
import { storyOf } from "@/data/story";
import { translate } from "@/i18n/dictionaries";
import { useAtlasStore } from "@/store/useAtlasStore";
import { useChronosStore } from "@/store/useChronosStore";

const LONG_SIDE = 1280;
const SHORT_SIDE = 720;
const FRAME_RATE = 30;
const SCENES = 3;
const SCENE_SECONDS = 5;
const FADE_SECONDS = 0.7;
const BITS_PER_SECOND = 9_000_000;
const FORMATS = ["video/mp4;codecs=avc1.4d0028", "video/webm;codecs=vp9", "video/webm"] as const;

export interface Clip {
  readonly draw: () => void;
  readonly cancel: () => void;
}

export const clipFormat = (): string | undefined => (typeof MediaRecorder === "undefined" ? undefined : FORMATS.find((format) => MediaRecorder.isTypeSupported(format)));

function captionNow(): { readonly eyebrow: string; readonly title: string; readonly body: string } {
  const { campaign, mode, stepIndex, year } = useChronosStore.getState();
  const steps = campaign && mode === "story" ? storyOf(campaign).steps : [];
  const step = steps[stepIndex];
  if (!step || !campaign) return { eyebrow: "Chronos", title: formatYear(year), body: "" };
  const act = actAt(steps, stepIndex);
  return { eyebrow: `${formatYear(step.year)}  ·  ${act ? act.title : campaign.title}`, title: step.title, body: splitHook(step.narration)[0] ?? "" };
}

export function recordClip(source: HTMLCanvasElement, onDone: () => void): Clip | null {
  const format = clipFormat();
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("2d");
  if (!format || !context) return null;
  const upright = source.height > source.width;
  canvas.width = upright ? SHORT_SIDE : LONG_SIDE;
  canvas.height = upright ? LONG_SIDE : SHORT_SIDE;
  const serif = fontFamily("--font-cormorant", "Georgia, serif");
  const sans = fontFamily("--font-instrument", "sans-serif");
  const chunks: Blob[] = [];
  const recorder = new MediaRecorder(canvas.captureStream(FRAME_RATE), { mimeType: format, videoBitsPerSecond: BITS_PER_SECOND });
  let keep = true;
  let scene = 0;
  let sceneStart = performance.now();
  recorder.ondataavailable = (event) => event.data.size > 0 && chunks.push(event.data);
  recorder.onstop = () => {
    if (keep) downloadBlob(new Blob(chunks, { type: format.split(";")[0] }), `chronos-${useChronosStore.getState().campaign?.id ?? "atlas"}.${format.startsWith("video/mp4") ? "mp4" : "webm"}`);
    onDone();
  };
  recorder.start(500);

  const paint = (seconds: number) => {
    const { width, height } = canvas;
    const scale = Math.max(width / source.width, height / source.height);
    context.globalAlpha = 1;
    context.fillStyle = "#0b0a08";
    context.fillRect(0, 0, width, height);
    context.drawImage(source, (width - source.width * scale) / 2, (height - source.height * scale) / 2, source.width * scale, source.height * scale);
    const shade = context.createLinearGradient(0, height * 0.52, 0, height);
    shade.addColorStop(0, "rgba(11, 10, 8, 0)");
    shade.addColorStop(1, "rgba(11, 10, 8, 0.94)");
    context.fillStyle = shade;
    context.fillRect(0, 0, width, height);
    context.globalAlpha = Math.min(1, seconds / FADE_SECONDS, Math.max(0, (SCENE_SECONDS - seconds) / FADE_SECONDS));
    const { eyebrow, title, body } = captionNow();
    const left = 56;
    context.font = `400 23px ${sans}`;
    const lines = body ? wrap(context, body, Math.min(780, width - left * 2)).slice(0, 3) : [];
    const base = height - 52 - lines.length * 32;
    context.fillStyle = "#e2c591";
    context.font = `600 20px ${sans}`;
    context.fillText(eyebrow, left, base - 68);
    context.fillStyle = "#f4ead2";
    context.font = `500 56px ${serif}`;
    context.fillText(title, left, base - 12, width - left * 2);
    context.fillStyle = "#cfc4a9";
    context.font = `400 23px ${sans}`;
    lines.forEach((line, index) => context.fillText(line, left, base + 26 + index * 32));
    context.globalAlpha = 0.85;
    context.fillStyle = "#f4ead2";
    context.font = `500 28px ${serif}`;
    context.fillText("Chronos", width - left - context.measureText("Chronos").width, 58);
  };

  return {
    draw: () => {
      if (recorder.state !== "recording") return;
      const seconds = (performance.now() - sceneStart) / 1000;
      paint(seconds);
      if (seconds < SCENE_SECONDS) return;
      scene += 1;
      sceneStart = performance.now();
      const { campaign, mode, stepIndex, stepStory } = useChronosStore.getState();
      const more = campaign && mode === "story" && stepIndex < storyOf(campaign).steps.length - 1;
      if (scene >= SCENES || (mode === "story" && !more)) recorder.stop();
      else if (more) stepStory(1);
    },
    cancel: () => {
      keep = false;
      if (recorder.state !== "inactive") recorder.stop();
    },
  };
}

export function startClip(): void {
  if (!clipFormat()) {
    window.alert(translate("clip.unavailable"));
    return;
  }
  useAtlasStore.getState().setRecording(true);
}
