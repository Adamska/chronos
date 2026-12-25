import { type Mode, type Voice, frequencyOf } from "@/audio/modes";
import { breath, hall, handDrum, pluckedString } from "@/audio/voices";

const LOOKAHEAD_SECONDS = 0.6;
const TICK_MS = 250;
const PHRASE_BEATS = 8;
const VOLUME = 0.2;

interface Note {
  readonly beat: number;
  readonly degree: number;
  readonly length: number;
}

function composePhrase(size: number, home: number): readonly Note[] {
  const notes: Note[] = [];
  let degree = home + Math.floor(Math.random() * 3);
  let beat = 0;
  while (beat < PHRASE_BEATS - 1) {
    const length = Math.random() < 0.3 ? 0.5 : Math.random() < 0.7 ? 1 : 2;
    if (Math.random() > 0.2) notes.push({ beat, degree, length });
    beat += length;
    degree += Math.random() < 0.8 ? (Math.random() < 0.5 ? -1 : 1) : Math.random() < 0.5 ? -2 : 3;
    degree = Math.min(home + size, Math.max(home - 2, degree));
  }
  notes.push({ beat: PHRASE_BEATS - 1, degree: home, length: 2 });
  return notes;
}

export class Minstrel {
  private readonly context = new AudioContext();
  private readonly master = this.context.createGain();
  private readonly dry = this.context.createGain();
  private readonly strings = new Map<string, AudioBuffer>();
  private readonly timer: number;
  private mode: Mode;
  private pending: Mode | null = null;
  private refrain: readonly Note[] = [];
  private phrase = 0;
  private next = 0;
  private quiet = false;

  constructor(mode: Mode) {
    this.mode = mode;
    this.refrain = composePhrase(mode.steps.length, mode.steps.length);
    const reverb = this.context.createConvolver();
    const wet = this.context.createGain();
    reverb.buffer = hall(this.context);
    wet.gain.value = 0.55;
    this.dry.connect(this.master);
    this.dry.connect(reverb).connect(wet).connect(this.master);
    this.master.gain.value = 0;
    this.master.connect(this.context.destination);
    this.next = this.context.currentTime + 0.4;
    this.settle();
    this.timer = window.setInterval(() => this.schedule(), TICK_MS);
  }

  private settle(): void {
    this.master.gain.setTargetAtTime(this.quiet ? VOLUME * 0.35 : VOLUME, this.context.currentTime, 0.9);
  }

  private schedule(): void {
    if (this.context.state !== "running" || this.next > this.context.currentTime + LOOKAHEAD_SECONDS) return;
    this.next = Math.max(this.next, this.context.currentTime + 0.1);
    if (this.pending) {
      this.mode = this.pending;
      this.pending = null;
      this.phrase = 0;
      this.refrain = composePhrase(this.mode.steps.length, this.mode.steps.length);
    }
    this.play(this.phrase % 4 === 2 ? composePhrase(this.mode.steps.length, this.mode.steps.length) : this.refrain, this.phrase % 4 === 3 ? this.mode.answer : this.mode.voice);
    this.next += this.mode.beat * (PHRASE_BEATS + (this.phrase % 4 === 3 ? 4 : 1));
    this.phrase += 1;
  }

  private play(notes: readonly Note[], voice: Voice): void {
    const { beat, pulse } = this.mode;
    this.sound("lute", 0, this.next, beat * 4, 0.3);
    this.sound("lute", 0, this.next + beat * 4, beat * 4, 0.22);
    notes.forEach((note) => {
      const drift = (Math.random() - 0.5) * 0.03;
      this.sound(voice, note.degree, Math.max(this.context.currentTime, this.next + note.beat * beat + drift), note.length * beat, 0.42 + Math.random() * 0.2);
    });
    if (pulse === 0) return;
    for (let step = 0; step < PHRASE_BEATS; step += 1) {
      if (step % 4 === 0 || Math.random() < pulse) handDrum(this.context, this.dry, this.next + step * beat, step % 4 === 0 ? 0.24 : 0.1, step % 4 === 0);
    }
  }

  private sound(voice: Voice, degree: number, start: number, seconds: number, loudness: number): void {
    const frequency = frequencyOf(this.mode, degree);
    if (voice === "flute") {
      breath(this.context, this.dry, frequency * 2, start, Math.max(0.35, seconds), loudness * 0.34);
      return;
    }
    const key = `${voice}:${frequency.toFixed(1)}`;
    const buffer = this.strings.get(key) ?? pluckedString(this.context, voice, frequency);
    this.strings.set(key, buffer);
    const source = this.context.createBufferSource();
    const gain = this.context.createGain();
    source.buffer = buffer;
    gain.gain.value = loudness;
    source.connect(gain).connect(this.dry);
    source.start(start);
  }

  tune(mode: Mode): void {
    this.pending = mode.id === this.mode.id ? null : mode;
  }

  duck(quiet: boolean): void {
    this.quiet = quiet;
    this.settle();
  }

  resume(): Promise<void> {
    return this.context.resume();
  }

  pause(): Promise<void> {
    return this.context.suspend();
  }

  dispose(): void {
    window.clearInterval(this.timer);
    this.master.gain.setTargetAtTime(0, this.context.currentTime, 0.3);
    window.setTimeout(() => void this.context.close(), 1200);
  }
}
