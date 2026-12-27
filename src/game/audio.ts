// Every sound is made here: a slow plucked tune that never repeats, birds by
// day, crickets at dusk, the hearth, and the small sounds of painting.
import type { Kit } from '../platform/kit/types';
import type { VisitorId } from './sketches';
import { lerp } from './util';

export type SoundName = 'dab' | 'cloud' | 'knife' | 'dip' | 'wash' | 'take' | 'dry' | 'gather' | 'nibble' | 'log' | 'step' | 'deck' | 'idea' | 'hang' | 'hello' | 'sow' | 'pour' | 'open' | 'pick' | 'meet' | 'aim' | 'fall' | 'seed' | 'speak' | 'hung' | VisitorId;

export interface Bed {
  evening: number;
  /** 0 to 1: how near the hearth is, times how high it burns. */
  fire: number;
  /** 0 indoors, 1 out on the deck. */
  outside: number;
  /** 0 to 1: how full the valley is. The tune grows with it. */
  life: number;
  /** 0 to 1: how hard it rains. */
  rain: number;
}

export interface Sound {
  /** across is where it comes from, 0 at the left ear and 1 at the right. */
  play(name: SoundName, across?: number): void;
  /** A bell-like note as something appears in the valley. across is 0 to 1, left to right. */
  bloom(across: number, low: boolean): void;
  update(dt: number, bed: Bed): void;
}

const NOTE = (n: number): number => 196 * Math.pow(2, n / 12); // from G below middle C
const CHORDS: readonly number[][] = [[-12, 0, 4, 7, 12], [-15, -3, 4, 7, 12], [-7, 0, 5, 9, 12], [-5, 2, 7, 11, 14]];
const ORDER: readonly number[] = [0, 1, 2, 3, 0, 2, 1, 3];
const TUNE: readonly number[] = [12, 14, 16, 19, 21, 24, 26, 28];
const BEAT = 0.46;

export function createSound(kit: Kit): Sound {
  const { ctx, out } = kit.audio;
  const dry = ctx.createGain();
  dry.gain.value = 0.9;
  // Everything meets in one gentle compressor, so that a busy moment is never harsh and a quiet one is still heard.
  const lift = ctx.createGain();
  lift.gain.value = 2.1;
  const glue = ctx.createDynamicsCompressor();
  glue.threshold.value = -16;
  glue.knee.value = 14;
  glue.ratio.value = 5;
  glue.attack.value = 0.006;
  glue.release.value = 0.28;
  lift.connect(glue).connect(out);
  dry.connect(lift);
  /** Where the sounds being made just now go: the middle, or a place to one side. */
  let spot: AudioNode = dry;
  const from = (across: number, make: () => void) => {
    const pan = ctx.createStereoPanner();
    pan.pan.value = Math.max(-0.85, Math.min(0.85, (across - 0.5) * 1.7));
    pan.connect(dry);
    spot = pan;
    make();
    spot = dry;
  };
  const seconds = 2.2;
  const impulse = ctx.createBuffer(2, Math.floor(ctx.sampleRate * seconds), ctx.sampleRate);
  for (let ch = 0; ch < 2; ch += 1) {
    const data = impulse.getChannelData(ch);
    let last = 0;
    for (let i = 0; i < data.length; i += 1) {
      last = lerp(last, Math.random() * 2 - 1, 0.45);
      data[i] = last * Math.pow(1 - i / data.length, 3);
    }
  }
  const room = ctx.createConvolver();
  room.buffer = impulse;
  const wet = ctx.createGain();
  wet.gain.value = 0.45;
  room.connect(wet).connect(lift);

  const noise = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
  const samples = noise.getChannelData(0);
  for (let i = 0; i < samples.length; i += 1) samples[i] = Math.random() * 2 - 1;

  const filtered = (type: BiquadFilterType, frequency: number, q: number, level: number): { filter: BiquadFilterNode; gain: GainNode } => {
    const filter = ctx.createBiquadFilter();
    filter.type = type;
    filter.frequency.value = frequency;
    filter.Q.value = q;
    const gain = ctx.createGain();
    gain.gain.value = level;
    filter.connect(gain).connect(dry);
    return { filter, gain };
  };
  const loop = (into: AudioNode) => {
    const node = ctx.createBufferSource();
    node.buffer = noise;
    node.loop = true;
    node.connect(into);
    node.start();
  };
  const breeze = filtered('bandpass', 380, 0.5, 0.03);
  loop(breeze.filter);
  const hearth = filtered('lowpass', 420, 0.6, 0);
  loop(hearth.filter);
  // Rain: a hiss in the open, and a low drumming on the roof.
  const shower = filtered('bandpass', 2600, 0.35, 0);
  loop(shower.filter);
  const roof = filtered('lowpass', 520, 0.4, 0);
  loop(roof.filter);
  // Small waves on the lake, heard from the deck.
  const lap = filtered('bandpass', 620, 0.8, 0);
  loop(lap.filter);
  // Crickets: one high tone, chopped quickly and then slowly.
  const cricket = ctx.createOscillator();
  cricket.frequency.value = 4350;
  const chop = ctx.createGain();
  chop.gain.value = 0;
  const fast = ctx.createOscillator();
  fast.type = 'square';
  fast.frequency.value = 27;
  const fastDepth = ctx.createGain();
  fastDepth.gain.value = 0.5;
  fast.connect(fastDepth).connect(chop.gain);
  const crickets = ctx.createGain();
  crickets.gain.value = 0;
  cricket.connect(chop).connect(crickets).connect(dry);
  crickets.connect(room);
  cricket.start();
  fast.start();

  /** One note with a quick start and a long fall. */
  const pluck = (frequency: number, level: number, length: number, when: number, bright: number) => {
    const tone = ctx.createOscillator();
    tone.type = 'triangle';
    tone.frequency.value = frequency;
    const over = ctx.createOscillator();
    over.frequency.value = frequency * 2.005;
    const overGain = ctx.createGain();
    overGain.gain.setValueAtTime(bright, when);
    overGain.gain.exponentialRampToValueAtTime(0.0001, when + length * 0.35);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, when);
    gain.gain.exponentialRampToValueAtTime(level, when + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, when + length);
    const soft = ctx.createBiquadFilter();
    soft.type = 'lowpass';
    soft.frequency.setValueAtTime(900 + frequency * 4, when);
    soft.frequency.exponentialRampToValueAtTime(300 + frequency, when + length * 0.6);
    tone.connect(gain);
    over.connect(overGain).connect(gain);
    gain.connect(soft);
    soft.connect(spot);
    soft.connect(room);
    tone.start(when);
    over.start(when);
    tone.stop(when + length + 0.05);
    over.stop(when + length + 0.05);
  };
  /** A long soft chord tone under the tune, like a harmonium two rooms away. */
  const swell = (frequency: number, level: number, length: number, when: number) => {
    const soft = ctx.createBiquadFilter();
    soft.type = 'lowpass';
    soft.frequency.value = 520 + frequency * 0.6;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0, when);
    gain.gain.linearRampToValueAtTime(level, when + length * 0.4);
    gain.gain.linearRampToValueAtTime(0, when + length);
    for (const detune of [-5, 6]) {
      const tone = ctx.createOscillator();
      tone.type = 'triangle';
      tone.frequency.value = frequency;
      tone.detune.value = detune;
      tone.connect(soft);
      tone.start(when);
      tone.stop(when + length + 0.05);
    }
    soft.connect(gain);
    gain.connect(dry);
    gain.connect(room);
  };
  /** A brush of noise that slides from one pitch to another. */
  const swish = (from: number, to: number, length: number, level: number, q: number, delay = 0) => {
    const t = ctx.currentTime + delay;
    const node = ctx.createBufferSource();
    node.buffer = noise;
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.Q.value = q;
    filter.frequency.setValueAtTime(from, t);
    filter.frequency.exponentialRampToValueAtTime(to, t + length);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(level, t + length * 0.25);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + length);
    node.connect(filter).connect(gain).connect(spot);
    node.start(t, Math.random() * 1.5, length + 0.05);
  };
  const blip = (from: number, to: number, length: number, level: number, delay = 0) => {
    const t = ctx.currentTime + delay;
    const tone = ctx.createOscillator();
    tone.frequency.setValueAtTime(from, t);
    tone.frequency.exponentialRampToValueAtTime(to, t + length);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(level, t + Math.min(0.01, length * 0.2));
    gain.gain.exponentialRampToValueAtTime(0.0001, t + length);
    tone.connect(gain);
    gain.connect(spot);
    gain.connect(room);
    tone.start(t);
    tone.stop(t + length + 0.02);
  };

  let nextBeat = 0;
  let beat = 0;
  let voice = 3;
  let birdIn = 1.5;
  let popIn = 0.5;
  let tickIn = 1;
  let tock = false;
  const sing = (name: SoundName) => {
    const t = ctx.currentTime;
    if (name === 'dab') { swish(1500 + Math.random() * 500, 700, 0.12, 0.3, 0.8); swish(2600, 1200, 0.08, 0.12, 1, 0.05); }
    else if (name === 'cloud') swish(700, 1300, 0.26, 0.24, 0.6);
    else if (name === 'knife') { swish(2600, 900, 0.3, 0.26, 2.4); blip(2100, 1500, 0.12, 0.012); }
    else if (name === 'dip') { blip(240, 130, 0.12, 0.2); swish(500, 260, 0.14, 0.24, 1.5); }
    else if (name === 'wash') {
      for (let i = 0; i < 5; i += 1) swish(500 + (i % 2) * 500, 900 - (i % 2) * 350, 0.17, 0.26, 2, i * 0.13);
      for (let i = 0; i < 4; i += 1) blip(900 + Math.random() * 900, 1700, 0.05, 0.035, 0.1 + i * 0.16);
      blip(2400, 2380, 0.4, 0.03, 0.66);
    } else if (name === 'take') { blip(1100, 820, 0.06, 0.09); swish(1800, 2400, 0.07, 0.1, 2); }
    else if (name === 'dry') swish(3200, 2400, 0.12, 0.08, 1.2);
    else if (name === 'gather') { blip(620, 940, 0.09, 0.12); pluck(NOTE(24), 0.07, 0.7, t + 0.05, 0.4); }
    else if (name === 'nibble') for (let i = 0; i < 14; i += 1) swish(3000 + Math.random() * 1200, 2200, 0.035, 0.12, 3, 0.25 + i * 0.085 + Math.random() * 0.02);
    else if (name === 'log') { blip(150, 70, 0.22, 0.32); swish(700, 260, 0.5, 0.26, 0.7, 0.08); }
    else if (name === 'step') { blip(105 + Math.random() * 18, 62, 0.07, 0.1); swish(420, 220, 0.05, 0.05, 1); }
    else if (name === 'deck') { blip(150 + Math.random() * 25, 90, 0.08, 0.1); swish(800, 400, 0.05, 0.05, 1); }
    else if (name === 'idea') [0, 4, 7, 12].forEach((n, i) => pluck(NOTE(12 + n), 0.09, 1.3, t + i * 0.09, 0.5));
    else if (name === 'sow') { blip(190, 95, 0.1, 0.18); swish(420, 210, 0.2, 0.26, 1.1); }
    else if (name === 'pour') {
      swish(900, 1700, 1.05, 0.16, 1.1, 0.45);
      for (let i = 0; i < 9; i += 1) blip(700 + Math.random() * 1200, 1500, 0.04, 0.03, 0.5 + i * 0.1 + Math.random() * 0.04);
      [7, 12].forEach((n, i) => pluck(NOTE(n), 0.07, 1.2, t + 0.62 + i * 0.1, 0.4));
    } else if (name === 'open') [12, 16, 19, 24, 28].forEach((n, i) => pluck(NOTE(n), 0.08, 1.8, t + i * 0.075, 0.45));
    else if (name === 'pick') { blip(520, 300, 0.06, 0.12); swish(2200, 1100, 0.2, 0.12, 1.4); [19, 26].forEach((n, i) => pluck(NOTE(n), 0.08, 1.1, t + 0.35 + i * 0.09, 0.4)); }
    else if (name === 'meet') { for (let i = 0; i < 4; i += 1) swish(3400, 2300, 0.07, 0.07, 1.6, i * 0.09); [7, 14, 19, 23].forEach((n, i) => pluck(NOTE(n), 0.08, 2, t + 0.1 + i * 0.12, 0.3)); }
    else if (name === 'aim') [0, 7, 12, 16, 19, 24].forEach((n, i) => pluck(NOTE(n), 0.11, 2.6, t + i * 0.1, 0.5));
    else if (name === 'fall') { blip(420, 210, 0.06, 0.07); blip(380, 220, 0.05, 0.04, 0.16); blip(360, 230, 0.04, 0.02, 0.27); }
    else if (name === 'seed') { blip(760, 1180, 0.08, 0.09); pluck(NOTE(19), 0.07, 0.8, t + 0.08, 0.4); }
    else if (name === 'hello') [7, 12].forEach((n, i) => pluck(NOTE(n), 0.08, 1, t + i * 0.12, 0.3));
    else if (name === 'speak') { blip(196, 185, 0.16, 0.05); blip(247, 233, 0.2, 0.045, 0.17); }
    else if (name === 'hung') [-12, 0, 4, 7, 11, 14, 19].forEach((n, i) => pluck(NOTE(n), 0.13, 4.5, t + i * 0.13, 0.5));
    // Each visitor is heard before it is seen.
    else if (name === 'deer') { for (let i = 0; i < 4; i += 1) swish(1400, 700, 0.13, 0.07, 0.9, i * 0.21); pluck(NOTE(0), 0.08, 1.6, t + 0.2, 0.2); }
    else if (name === 'birds') for (let i = 0; i < 9; i += 1) blip(2500 + (i % 3) * 420, 3100 + (i % 2) * 300, 0.07, 0.035, i * 0.085 + (i % 3) * 0.05);
    else if (name === 'swans') { for (let i = 0; i < 3; i += 1) { blip(430, 372, 0.2, 0.05, i * 0.34); blip(866, 742, 0.16, 0.018, i * 0.34); } swish(900, 1500, 0.8, 0.07, 1, 0.9); }
    else if (name === 'eagle') { blip(2500, 1750, 0.42, 0.04); blip(2300, 1600, 0.5, 0.032, 0.55); }
    else if (name === 'boat') { blip(210, 150, 0.08, 0.13); blip(190, 140, 0.08, 0.1, 0.5); swish(600, 1100, 0.6, 0.1, 1, 0.12); swish(600, 1000, 0.6, 0.08, 1, 0.75); }
    else if (name === 'butterflies') [24, 28, 31, 35].forEach((n, i) => pluck(NOTE(n), 0.03, 1, t + i * 0.09, 0.3));
    else blip(130, 85, 0.2, 0.3, 2.45);
  };
  return {
    bloom(across, low) {
      const n = TUNE[Math.min(TUNE.length - 1, Math.floor(across * TUNE.length))] - (low ? 12 : 0);
      const t = ctx.currentTime;
      from(across, () => {
        pluck(NOTE(n), 0.16, 1.8, t, 0.7);
        pluck(NOTE(n + 12), 0.05, 1.2, t + 0.07, 0.6);
      });
    },
    play(name, across = 0.5) { from(across, () => sing(name)); },
    update(dt, bed) {
      const t = ctx.currentTime;
      if (ctx.state !== 'running') return;
      breeze.gain.gain.setTargetAtTime(lerp(0.02, 0.1, bed.outside) * (0.75 + Math.sin(t * 0.31) * 0.35), t, 0.4);
      breeze.filter.frequency.setTargetAtTime(340 + Math.sin(t * 0.23) * 130, t, 0.5);
      hearth.gain.gain.setTargetAtTime(0.02 + bed.fire * 0.16, t, 0.3);
      shower.gain.gain.setTargetAtTime(bed.rain * lerp(0.045, 0.12, bed.outside), t, 0.5);
      lap.gain.gain.setTargetAtTime(bed.outside * 0.05 * Math.pow(0.5 + 0.5 * Math.sin(t * 0.8 + Math.sin(t * 0.23) * 2), 2), t, 0.3);
      roof.gain.gain.setTargetAtTime(bed.rain * lerp(0.2, 0.06, bed.outside) * (0.9 + Math.sin(t * 1.7) * 0.1), t, 0.5);
      crickets.gain.setTargetAtTime(bed.evening * lerp(0.012, 0.028, bed.outside) * (0.6 + Math.sin(t * 2.1) * 0.4), t, 0.1);
      popIn -= dt;
      if (popIn <= 0) {
        popIn = 0.12 + Math.random() * 0.9;
        swish(1500 + Math.random() * 2500, 900, 0.018 + Math.random() * 0.02, 0.05 + bed.fire * 0.22, 1.5);
      }
      tickIn -= dt;
      if (tickIn <= 0) {
        // The clock by the easel, one tick for each swing of its pendulum.
        tickIn = 1;
        tock = !tock;
        if (bed.outside < 0.5) from(0.7, () => blip(tock ? 1750 : 2150, tock ? 1300 : 1600, 0.022, 0.012));
      }
      birdIn -= dt;
      if (birdIn <= 0) {
        birdIn = 2.2 + Math.random() * 5 + bed.evening * 9 + bed.rain * 8;
        if (bed.evening > 0.6 && Math.random() < 0.6) {
          // An owl, a long way off.
          blip(392, 380, 0.22, 0.05); blip(330, 322, 0.5, 0.055, 0.38);
          birdIn += 3;
        } else {
          const base = 2300 + Math.random() * 1500;
          const level = lerp(0.016, 0.034, bed.outside);
          const kind = Math.random();
          const n = 2 + Math.floor(Math.random() * 4);
          from(Math.random(), () => {
            for (let i = 0; i < n; i += 1) blip(base * (kind > 0.5 ? 1 + (i % 2) * 0.22 : 1.25 - i * 0.05), base * (kind > 0.5 ? 1.18 : 0.96), 0.09 + kind * 0.07, level, i * (0.13 + kind * 0.07));
          });
        }
      }
      if (nextBeat < t) nextBeat = t + 0.05;
      while (nextBeat < t + 0.25) {
        const bar = Math.floor(beat / 8);
        const step = beat % 8;
        const chord = CHORDS[ORDER[bar % 8]];
        const slow = nextBeat + Math.random() * 0.018;
        if (step === 0) for (const n of chord.slice(1, 4)) swell(NOTE(n), 0.012 + bed.life * 0.008 + bed.evening * 0.006, BEAT * 11, slow);
        if (step === 0) pluck(NOTE(chord[0]), 0.13, 3.4, slow, 0.12);
        if ([2, 3, 5, 6].includes(step) && Math.random() < 0.72) pluck(NOTE(chord[1 + ((step + bar) % 4)]), 0.05, 1.9, slow, 0.25);
        // Every fourth bar the tune rests, so the room can be heard.
        if (bar % 4 !== 3 && Math.random() < 0.2 + bed.life * 0.28 - bed.evening * 0.08) {
          voice = Math.max(0, Math.min(TUNE.length - 1, voice + Math.round((Math.random() - 0.5) * 4)));
          pluck(NOTE(TUNE[voice]), 0.055 + bed.life * 0.02, 2.2, slow, 0.35);
        }
        nextBeat += BEAT * (1 + bed.evening * 0.16);
        beat += 1;
      }
    },
  };
}
