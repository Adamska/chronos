import type { Voice } from "@/audio/modes";

const PLUCKS: Readonly<Record<Exclude<Voice, "flute">, { readonly seconds: number; readonly damping: number; readonly brightness: number }>> = {
  lute: { seconds: 1.8, damping: 0.994, brightness: 0.55 },
  harp: { seconds: 2.8, damping: 0.997, brightness: 0.32 },
  zither: { seconds: 3.4, damping: 0.9978, brightness: 0.75 },
  mallet: { seconds: 1.6, damping: 0.99, brightness: 0.12 },
};

export function pluckedString(context: AudioContext, voice: Exclude<Voice, "flute">, frequency: number): AudioBuffer {
  const { seconds, damping, brightness } = PLUCKS[voice];
  const rate = context.sampleRate;
  const buffer = context.createBuffer(1, Math.round(seconds * rate), rate);
  const data = buffer.getChannelData(0);
  const period = Math.max(2, Math.round(rate / frequency));
  let smooth = 0;
  for (let i = 0; i < period; i += 1) {
    smooth += (Math.random() * 2 - 1 - smooth) * brightness;
    data[i] = smooth;
  }
  for (let i = period; i < data.length; i += 1) data[i] = damping * 0.5 * ((data[i - period] ?? 0) + (data[i - period + 1] ?? 0));
  let peak = 0.001;
  for (let i = 0; i < data.length; i += 1) peak = Math.max(peak, Math.abs(data[i] ?? 0));
  for (let i = 0; i < data.length; i += 1) data[i] = ((data[i] ?? 0) / peak) * Math.min(1, (data.length - i) / (rate * 0.2));
  return buffer;
}

export function breath(context: AudioContext, output: AudioNode, frequency: number, start: number, seconds: number, loudness: number): void {
  const envelope = context.createGain();
  envelope.gain.setValueAtTime(0, start);
  envelope.gain.linearRampToValueAtTime(loudness, start + 0.09);
  envelope.gain.setTargetAtTime(0, start + seconds * 0.75, seconds * 0.16);
  const vibrato = context.createOscillator();
  const depth = context.createGain();
  vibrato.frequency.value = 4.6;
  depth.gain.value = frequency * 0.006;
  vibrato.connect(depth);
  for (const [multiple, level] of [[1, 1], [2, 0.16], [3, 0.05]] as const) {
    const oscillator = context.createOscillator();
    const share = context.createGain();
    oscillator.frequency.value = frequency * multiple;
    share.gain.value = level;
    depth.connect(oscillator.frequency);
    oscillator.connect(share).connect(envelope);
    oscillator.start(start);
    oscillator.stop(start + seconds * 1.6);
  }
  vibrato.start(start);
  vibrato.stop(start + seconds * 1.6);
  envelope.connect(output);
}

export function handDrum(context: AudioContext, output: AudioNode, start: number, loudness: number, deep: boolean): void {
  const oscillator = context.createOscillator();
  const envelope = context.createGain();
  oscillator.frequency.setValueAtTime(deep ? 118 : 210, start);
  oscillator.frequency.exponentialRampToValueAtTime(deep ? 62 : 150, start + 0.09);
  envelope.gain.setValueAtTime(loudness, start);
  envelope.gain.exponentialRampToValueAtTime(0.0001, start + (deep ? 0.34 : 0.14));
  oscillator.connect(envelope).connect(output);
  oscillator.start(start);
  oscillator.stop(start + 0.4);
}

export function hall(context: AudioContext): AudioBuffer {
  const length = Math.round(context.sampleRate * 2.6);
  const buffer = context.createBuffer(2, length, context.sampleRate);
  for (let channel = 0; channel < 2; channel += 1) {
    const data = buffer.getChannelData(channel);
    let smooth = 0;
    for (let i = 0; i < length; i += 1) {
      smooth += (Math.random() * 2 - 1 - smooth) * 0.35;
      data[i] = smooth * (1 - i / length) ** 3.2;
    }
  }
  return buffer;
}
