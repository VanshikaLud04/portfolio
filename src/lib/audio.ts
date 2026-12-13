/**
 * Tiny hand-made sound eggs. Everything is synthesised in the browser, so the
 * page ships no audio files. Audio is only created after a real click.
 */

let ctx: AudioContext | null = null;
let master: GainNode | null = null;
let fx: GainNode | null = null;
let jazzTimer: number | null = null;
let jazzStep = 0;
let jazzStart = 0;
let noiseBuffer: AudioBuffer | null = null;

const VOLUME = 0.16;

const getContext = () => {
  if (!ctx) {
    ctx = new AudioContext();
    master = ctx.createGain();
    master.gain.value = VOLUME;
    master.connect(ctx.destination);
    fx = ctx.createGain();
    fx.gain.value = VOLUME * 1.6;
    fx.connect(ctx.destination);
  }
  if (ctx.state === "suspended") void ctx.resume();
  return ctx;
};

const getNoise = (context: AudioContext) => {
  if (noiseBuffer) return noiseBuffer;
  const buffer = context.createBuffer(1, context.sampleRate, context.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i += 1) data[i] = Math.random() * 2 - 1;
  noiseBuffer = buffer;
  return buffer;
};

/** Water hitting the cup, then a few bubbles. */
export const playPour = () => {
  const context = getContext();
  const out = fx;
  if (!out) return;

  const now = context.currentTime;
  const source = context.createBufferSource();
  source.buffer = getNoise(context);

  const band = context.createBiquadFilter();
  band.type = "bandpass";
  band.Q.value = 1.1;
  band.frequency.setValueAtTime(1400, now);
  band.frequency.exponentialRampToValueAtTime(520, now + 1.5);

  const gain = context.createGain();
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(0.5, now + 0.06);
  gain.gain.exponentialRampToValueAtTime(0.22, now + 1.1);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.7);

  source.connect(band).connect(gain).connect(out);
  source.start(now);
  source.stop(now + 1.8);

  // bubbles rising in the cup
  for (let i = 0; i < 6; i += 1) {
    const at = now + 0.15 + Math.random() * 1.1;
    const osc = context.createOscillator();
    const bubble = context.createGain();
    const freq = 260 + Math.random() * 420;
    osc.frequency.setValueAtTime(freq, at);
    osc.frequency.exponentialRampToValueAtTime(freq * 2.2, at + 0.09);
    bubble.gain.setValueAtTime(0.0001, at);
    bubble.gain.exponentialRampToValueAtTime(0.16, at + 0.015);
    bubble.gain.exponentialRampToValueAtTime(0.0001, at + 0.12);
    osc.connect(bubble).connect(out);
    osc.start(at);
    osc.stop(at + 0.14);
  }
};

/** Burr grinder: a low rumble with a fast tremolo, plus a start and end knock. */
export const playGrind = () => {
  const context = getContext();
  const out = fx;
  if (!out) return;

  const now = context.currentTime;
  const dur = 1.8;

  const source = context.createBufferSource();
  source.buffer = getNoise(context);
  source.loop = true;

  const band = context.createBiquadFilter();
  band.type = "bandpass";
  band.frequency.value = 460;
  band.Q.value = 0.7;

  const low = context.createBiquadFilter();
  low.type = "lowpass";
  low.frequency.value = 1300;

  const tremolo = context.createGain();
  tremolo.gain.value = 0.55;

  const lfo = context.createOscillator();
  lfo.type = "square";
  lfo.frequency.value = 24;
  const lfoDepth = context.createGain();
  lfoDepth.gain.value = 0.32;
  lfo.connect(lfoDepth).connect(tremolo.gain);

  const gain = context.createGain();
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(0.55, now + 0.08);
  gain.gain.setValueAtTime(0.55, now + dur - 0.3);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);

  source.connect(band).connect(low).connect(tremolo).connect(gain).connect(out);
  source.start(now);
  source.stop(now + dur);
  lfo.start(now);
  lfo.stop(now + dur);

  // basket knock at the start, portafilter tap at the end
  [0, dur - 0.14].forEach((offset, index) => {
    const thud = context.createOscillator();
    const thudGain = context.createGain();
    const at = now + offset;
    thud.type = "triangle";
    thud.frequency.setValueAtTime(index === 0 ? 130 : 92, at);
    thud.frequency.exponentialRampToValueAtTime(58, at + 0.12);
    thudGain.gain.setValueAtTime(0.0001, at);
    thudGain.gain.exponentialRampToValueAtTime(0.24, at + 0.012);
    thudGain.gain.exponentialRampToValueAtTime(0.0001, at + 0.16);
    thud.connect(thudGain).connect(out);
    thud.start(at);
    thud.stop(at + 0.18);
  });
};

/** Two mechanical clicks and a soft knock: a tape being flipped. */
export const playTapeClick = () => {
  const context = getContext();
  const out = fx;
  if (!out) return;

  const now = context.currentTime;
  [0, 0.11].forEach((offset, index) => {
    const at = now + offset;
    const source = context.createBufferSource();
    source.buffer = getNoise(context);
    const filter = context.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.value = index === 0 ? 2600 : 1900;
    filter.Q.value = 1.4;
    const gain = context.createGain();
    gain.gain.setValueAtTime(0.0001, at);
    gain.gain.exponentialRampToValueAtTime(0.34, at + 0.006);
    gain.gain.exponentialRampToValueAtTime(0.0001, at + 0.05);
    source.connect(filter).connect(gain).connect(out);
    source.start(at);
    source.stop(at + 0.06);
  });

  const thud = context.createOscillator();
  const thudGain = context.createGain();
  const at = now + 0.13;
  thud.type = "sine";
  thud.frequency.setValueAtTime(120, at);
  thud.frequency.exponentialRampToValueAtTime(62, at + 0.1);
  thudGain.gain.setValueAtTime(0.0001, at);
  thudGain.gain.exponentialRampToValueAtTime(0.22, at + 0.01);
  thudGain.gain.exponentialRampToValueAtTime(0.0001, at + 0.14);
  thud.connect(thudGain).connect(out);
  thud.start(at);
  thud.stop(at + 0.15);
};

/* ——— the jazz loop: ii-V-I in C, 92 BPM, brushed ——— */

const STEP = 60 / 92 / 2; // one swung eighth
const CHORDS = [
  { bass: 65.41, notes: [261.63, 329.63, 392.0, 493.88] }, // Cmaj7
  { bass: 55.0, notes: [220.0, 261.63, 329.63, 392.0] }, // Am7
  { bass: 73.42, notes: [293.66, 349.23, 440.0, 523.25] }, // Dm7
  { bass: 49.0, notes: [196.0, 246.94, 293.66, 349.23] }, // G7
];

const piano = (at: number, freq: number, dur: number, level: number) => {
  if (!ctx || !master) return;
  const osc = ctx.createOscillator();
  const bell = ctx.createOscillator();
  const gain = ctx.createGain();
  const filter = ctx.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.value = 2200;
  osc.type = "sine";
  osc.frequency.value = freq;
  bell.type = "triangle";
  bell.frequency.value = freq * 2;
  const bellGain = ctx.createGain();
  bellGain.gain.value = 0.25;
  gain.gain.setValueAtTime(0.0001, at);
  gain.gain.exponentialRampToValueAtTime(level, at + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, at + dur);
  osc.connect(gain);
  bell.connect(bellGain).connect(gain);
  gain.connect(filter).connect(master);
  osc.start(at);
  bell.start(at);
  osc.stop(at + dur + 0.05);
  bell.stop(at + dur + 0.05);
};

const bass = (at: number, freq: number, dur: number) => {
  if (!ctx || !master) return;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = "sine";
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(0.0001, at);
  gain.gain.exponentialRampToValueAtTime(0.34, at + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, at + dur);
  osc.connect(gain).connect(master);
  osc.start(at);
  osc.stop(at + dur + 0.05);
};

const brush = (at: number, level: number) => {
  if (!ctx || !master) return;
  const source = ctx.createBufferSource();
  source.buffer = getNoise(ctx);
  const filter = ctx.createBiquadFilter();
  filter.type = "highpass";
  filter.frequency.value = 5200;
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(level, at);
  gain.gain.exponentialRampToValueAtTime(0.0001, at + 0.09);
  source.connect(filter).connect(gain).connect(master);
  source.start(at);
  source.stop(at + 0.1);
};

const scheduleBar = (at: number, bar: number) => {
  const chord = CHORDS[bar % CHORDS.length];
  bass(at, chord.bass, STEP * 3.4);
  bass(at + STEP * 4, chord.bass * 1.5, STEP * 3.2);

  // comping: beat 1, the "and" of 2, beat 3
  piano(at, chord.notes[1], 0.9, 0.12);
  piano(at, chord.notes[2], 0.9, 0.1);
  piano(at + STEP * 3, chord.notes[0], 0.7, 0.075);
  piano(at + STEP * 3, chord.notes[3], 0.7, 0.06);
  piano(at + STEP * 4, chord.notes[2], 0.8, 0.1);
  piano(at + STEP * 4, chord.notes[3], 0.8, 0.07);

  for (let i = 0; i < 8; i += 1) brush(at + i * STEP, i % 2 === 0 ? 0.05 : 0.09);
};

const loop = () => {
  if (!ctx) return;
  const horizon = ctx.currentTime + 0.35;
  while (jazzStart + jazzStep * STEP < horizon) {
    if (jazzStep % 8 === 0) scheduleBar(jazzStart + jazzStep * STEP, jazzStep / 8);
    jazzStep += 1;
  }
};

export const isJazzPlaying = () => jazzTimer !== null;

/** True once a visitor has tapped something and sound is allowed. */
export const isAudioAwake = () => ctx !== null && ctx.state === "running";

/** A cup set down on a saucer: a short bright clink and a soft knock. */
export const playOrderReady = () => {
  if (!isAudioAwake()) return;
  const context = getContext();
  const out = fx;
  if (!out) return;
  const now = context.currentTime;

  const clink = context.createOscillator();
  const clinkGain = context.createGain();
  clink.type = "sine";
  clink.frequency.setValueAtTime(1760, now);
  clink.frequency.exponentialRampToValueAtTime(1320, now + 0.16);
  clinkGain.gain.setValueAtTime(0.0001, now);
  clinkGain.gain.exponentialRampToValueAtTime(0.16, now + 0.008);
  clinkGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.3);
  clink.connect(clinkGain).connect(out);
  clink.start(now);
  clink.stop(now + 0.32);

  const knock = context.createOscillator();
  const knockGain = context.createGain();
  knock.type = "sine";
  knock.frequency.setValueAtTime(210, now + 0.02);
  knock.frequency.exponentialRampToValueAtTime(120, now + 0.12);
  knockGain.gain.setValueAtTime(0.0001, now + 0.02);
  knockGain.gain.exponentialRampToValueAtTime(0.14, now + 0.03);
  knockGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);
  knock.connect(knockGain).connect(out);
  knock.start(now + 0.02);
  knock.stop(now + 0.2);
};

export const startJazz = () => {
  const context = getContext();
  if (jazzTimer !== null) return;
  if (!master) return;
  master.gain.cancelScheduledValues(context.currentTime);
  master.gain.setTargetAtTime(VOLUME, context.currentTime, 0.4);
  jazzStart = context.currentTime + 0.1;
  jazzStep = 0;
  loop();
  jazzTimer = window.setInterval(loop, 120);
};

export const stopJazz = () => {
  if (jazzTimer !== null) {
    window.clearInterval(jazzTimer);
    jazzTimer = null;
  }
  if (ctx && master) {
    master.gain.cancelScheduledValues(ctx.currentTime);
    master.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.25);
  }
};
