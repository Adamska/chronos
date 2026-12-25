const PENTATONIC = [392, 440, 523.25, 587.33, 659.25, 783.99];

export type Cue = "step" | "select" | "layer";

const CUES: Readonly<Record<Cue, readonly number[]>> = { step: [392, 587.33], select: [659.25], layer: [523.25, 440] };

export interface AmbienceMix {
  readonly wind: number;
  readonly sea: number;
  readonly bells: number;
  readonly birds: number;
}

function noiseBuffer(context: AudioContext): AudioBuffer {
  const buffer = context.createBuffer(1, context.sampleRate * 3, context.sampleRate);
  const data = buffer.getChannelData(0);
  let previous = 0;
  for (let i = 0; i < data.length; i += 1) {
    previous = previous * 0.96 + (Math.random() * 2 - 1) * 0.04;
    data[i] = previous * 6;
  }
  return buffer;
}

function modulated(context: AudioContext, target: AudioParam, rate: number, depth: number): OscillatorNode {
  const lfo = context.createOscillator();
  const amount = context.createGain();
  lfo.frequency.value = rate;
  amount.gain.value = depth;
  lfo.connect(amount).connect(target);
  lfo.start();
  return lfo;
}

export class Ambience {
  private readonly context = new AudioContext();
  private readonly master = this.context.createGain();
  private readonly wind = this.context.createGain();
  private readonly sea = this.context.createGain();
  private readonly nodes: AudioScheduledSourceNode[] = [];
  private bells = 0;
  private birds = 0;
  private bellTimer = 0;

  constructor() {
    this.master.gain.value = 0;
    this.master.connect(this.context.destination);
    const noise = noiseBuffer(this.context);
    this.layer(noise, "bandpass", 420, this.wind, 0.07, 260);
    this.layer(noise, "lowpass", 520, this.sea, 0.11, 0);
    this.nodes.push(modulated(this.context, this.sea.gain, 0.12, 0.08));
    this.master.gain.setTargetAtTime(0.32, this.context.currentTime, 1.5);
    this.scheduleBell();
  }

  private layer(buffer: AudioBuffer, type: BiquadFilterType, frequency: number, output: GainNode, sweepRate: number, sweepDepth: number): void {
    const source = this.context.createBufferSource();
    source.buffer = buffer;
    source.loop = true;
    const filter = this.context.createBiquadFilter();
    filter.type = type;
    filter.frequency.value = frequency;
    filter.Q.value = 0.8;
    source.connect(filter).connect(output).connect(this.master);
    source.start();
    this.nodes.push(source);
    if (sweepDepth > 0) this.nodes.push(modulated(this.context, filter.frequency, sweepRate, sweepDepth));
  }

  private scheduleBell(): void {
    const delay = 3500 + Math.random() * 6000;
    this.bellTimer = window.setTimeout(() => {
      if (Math.random() < this.bells) this.ring();
      if (Math.random() < this.birds) this.chirp();
      this.scheduleBell();
    }, delay);
  }

  private ring(): void {
    const now = this.context.currentTime;
    const oscillator = this.context.createOscillator();
    const envelope = this.context.createGain();
    const pan = this.context.createStereoPanner();
    oscillator.type = "sine";
    oscillator.frequency.value = PENTATONIC[Math.floor(Math.random() * PENTATONIC.length)] ?? 440;
    pan.pan.value = Math.random() * 1.2 - 0.6;
    envelope.gain.setValueAtTime(0, now);
    envelope.gain.linearRampToValueAtTime(0.12, now + 0.02);
    envelope.gain.exponentialRampToValueAtTime(0.0001, now + 2.8);
    oscillator.connect(envelope).connect(pan).connect(this.master);
    oscillator.start(now);
    oscillator.stop(now + 3);
  }

  private chirp(): void {
    const start = this.context.currentTime + Math.random();
    const pitch = 2100 + Math.random() * 1500;
    const pan = this.context.createStereoPanner();
    pan.pan.value = Math.random() * 1.6 - 0.8;
    pan.connect(this.master);
    const notes = 2 + Math.floor(Math.random() * 4);
    for (let note = 0; note < notes; note += 1) {
      const at = start + note * (0.11 + Math.random() * 0.04);
      const oscillator = this.context.createOscillator();
      const envelope = this.context.createGain();
      oscillator.frequency.setValueAtTime(pitch * (1 + Math.random() * 0.2), at);
      oscillator.frequency.exponentialRampToValueAtTime(pitch * (0.8 + Math.random() * 0.5), at + 0.08);
      envelope.gain.setValueAtTime(0, at);
      envelope.gain.linearRampToValueAtTime(0.035, at + 0.02);
      envelope.gain.exponentialRampToValueAtTime(0.0001, at + 0.1);
      oscillator.connect(envelope).connect(pan);
      oscillator.start(at);
      oscillator.stop(at + 0.12);
    }
  }

  setMix(mix: AmbienceMix): void {
    const now = this.context.currentTime;
    this.wind.gain.setTargetAtTime(mix.wind, now, 1.2);
    this.sea.gain.setTargetAtTime(mix.sea, now, 1.2);
    this.bells = mix.bells;
    this.birds = mix.birds;
  }

  cue(kind: Cue): void {
    const now = this.context.currentTime;
    CUES[kind].forEach((frequency, index) => {
      const oscillator = this.context.createOscillator();
      const envelope = this.context.createGain();
      const start = now + index * 0.07;
      oscillator.type = "triangle";
      oscillator.frequency.value = frequency;
      envelope.gain.setValueAtTime(0, start);
      envelope.gain.linearRampToValueAtTime(0.16, start + 0.008);
      envelope.gain.exponentialRampToValueAtTime(0.0001, start + 0.32);
      oscillator.connect(envelope).connect(this.master);
      oscillator.start(start);
      oscillator.stop(start + 0.35);
    });
  }

  duck(quiet: boolean): void {
    this.master.gain.setTargetAtTime(quiet ? 0.09 : 0.32, this.context.currentTime, 0.6);
  }

  resume(): Promise<void> {
    return this.context.resume();
  }

  dispose(): void {
    window.clearTimeout(this.bellTimer);
    this.master.gain.setTargetAtTime(0, this.context.currentTime, 0.3);
    window.setTimeout(() => {
      this.nodes.forEach((node) => node.stop());
      void this.context.close();
    }, 900);
  }
}
