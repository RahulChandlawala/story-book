import type { KandaSlug } from "@/types/content";

/**
 * The ambience, synthesised live with the Web Audio API: a tanpura-like
 * drone, wind, waves, temple bells, birds and distant drums. Nothing is
 * downloaded, so there are no audio files to license or to load.
 */

export type Mood = KandaSlug | "home";

interface MoodSpec {
  /** Drone root, in Hz. */
  root: number;
  drone: number;
  wind: number;
  waves: number;
  /** Chances per second-ish: how often a bell, a bird or a drum sounds. */
  bells: number;
  birds: number;
  drums: number;
}

const MOODS: Record<Mood, MoodSpec> = {
  home: { root: 136.1, drone: 0.5, wind: 0.05, waves: 0, bells: 0.12, birds: 0, drums: 0 },
  bala: { root: 146.8, drone: 0.45, wind: 0.06, waves: 0, bells: 0.3, birds: 0.1, drums: 0 },
  ayodhya: { root: 130.8, drone: 0.55, wind: 0, waves: 0, bells: 0.22, birds: 0, drums: 0 },
  aranya: { root: 123.5, drone: 0.35, wind: 0.22, waves: 0, bells: 0.04, birds: 0.35, drums: 0 },
  kishkindha: { root: 138.6, drone: 0.35, wind: 0.18, waves: 0, bells: 0.08, birds: 0.3, drums: 0 },
  sundara: { root: 146.8, drone: 0.4, wind: 0.04, waves: 0.3, bells: 0.15, birds: 0, drums: 0 },
  yuddha: { root: 98, drone: 0.6, wind: 0.1, waves: 0, bells: 0, birds: 0, drums: 0.5 },
  uttara: { root: 110, drone: 0.4, wind: 0, waves: 0.12, bells: 0.25, birds: 0, drums: 0 },
};

/** Pentatonic ratios above the root, so any bells sound together. */
const SCALE = [1, 9 / 8, 5 / 4, 3 / 2, 5 / 3, 2, 9 / 4, 5 / 2, 3];

const MASTER_LEVEL = 0.4;
/** Seconds the mood takes to settle. */
const GLIDE = 2.5;

interface Graph {
  ctx: AudioContext;
  master: GainNode;
  reverb: ConvolverNode;
  droneOscs: { osc: OscillatorNode; ratio: number }[];
  droneGain: GainNode;
  windGain: GainNode;
  waveGain: GainNode;
  timer: number;
}

let graph: Graph | undefined;
let mood: Mood = "home";

/** Whether the sound is currently audible. */
export function isRunning(): boolean {
  return graph !== undefined && graph.ctx.state === "running";
}

function noiseBuffer(ctx: AudioContext): AudioBuffer {
  const length = ctx.sampleRate * 3;
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  let last = 0;
  for (let i = 0; i < length; i++) {
    // Brown-ish noise: softer and lower than white, like wind and surf.
    last = (last + 0.02 * (Math.random() * 2 - 1)) / 1.02;
    data[i] = last * 3.5;
  }
  return buffer;
}

function impulse(ctx: AudioContext): AudioBuffer {
  const seconds = 3.2;
  const length = Math.floor(ctx.sampleRate * seconds);
  const buffer = ctx.createBuffer(2, length, ctx.sampleRate);
  for (let c = 0; c < 2; c++) {
    const data = buffer.getChannelData(c);
    for (let i = 0; i < length; i++) data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / length, 3);
  }
  return buffer;
}

function loopedNoise(ctx: AudioContext, buffer: AudioBuffer): AudioBufferSourceNode {
  const source = ctx.createBufferSource();
  source.buffer = buffer;
  source.loop = true;
  source.loopStart = Math.random() * 1.5;
  source.start();
  return source;
}

function slowLfo(ctx: AudioContext, rate: number, depth: number, target: AudioParam) {
  const lfo = ctx.createOscillator();
  const amount = ctx.createGain();
  lfo.frequency.value = rate;
  amount.gain.value = depth;
  lfo.connect(amount).connect(target);
  lfo.start();
}

function build(ctx: AudioContext): Graph {
  const master = ctx.createGain();
  master.gain.value = 0;
  master.connect(ctx.destination);

  const reverb = ctx.createConvolver();
  reverb.buffer = impulse(ctx);
  const wet = ctx.createGain();
  wet.gain.value = 0.35;
  reverb.connect(wet).connect(master);

  // Drone: root, fifth, and the octaves, slightly detuned so it breathes.
  const droneGain = ctx.createGain();
  droneGain.gain.value = 0;
  const droneFilter = ctx.createBiquadFilter();
  droneFilter.type = "lowpass";
  droneFilter.frequency.value = 900;
  droneGain.connect(droneFilter);
  droneFilter.connect(master);
  droneFilter.connect(reverb);
  const droneOscs = [
    { ratio: 0.5, type: "sine", detune: 0, level: 0.5 },
    { ratio: 1, type: "triangle", detune: -4, level: 0.35 },
    { ratio: 1.5, type: "sine", detune: 3, level: 0.25 },
    { ratio: 2, type: "sine", detune: 5, level: 0.18 },
  ].map(({ ratio, type, detune, level }) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type as OscillatorType;
    osc.detune.value = detune;
    osc.frequency.value = MOODS[mood].root * ratio;
    gain.gain.value = level;
    osc.connect(gain).connect(droneGain);
    osc.start();
    slowLfo(ctx, 0.07 + Math.random() * 0.08, level * 0.25, gain.gain);
    return { osc, ratio };
  });

  const noise = noiseBuffer(ctx);

  // Wind: band-passed noise that drifts up and down.
  const windFilter = ctx.createBiquadFilter();
  windFilter.type = "bandpass";
  windFilter.frequency.value = 420;
  windFilter.Q.value = 0.7;
  const windGain = ctx.createGain();
  windGain.gain.value = 0;
  loopedNoise(ctx, noise).connect(windFilter).connect(windGain).connect(master);
  slowLfo(ctx, 0.09, 180, windFilter.frequency);

  // Waves: low-passed noise that swells and recedes.
  const waveFilter = ctx.createBiquadFilter();
  waveFilter.type = "lowpass";
  waveFilter.frequency.value = 650;
  const swell = ctx.createGain();
  swell.gain.value = 0.55;
  const waveGain = ctx.createGain();
  waveGain.gain.value = 0;
  loopedNoise(ctx, noise).connect(waveFilter).connect(swell).connect(waveGain).connect(master);
  slowLfo(ctx, 0.11, 0.45, swell.gain);

  const g: Graph = { ctx, master, reverb, droneOscs, droneGain, windGain, waveGain, timer: 0 };
  g.timer = window.setInterval(() => tick(g), 700);
  return g;
}

function bell(g: Graph, root: number) {
  const { ctx } = g;
  const note = root * 2 * SCALE[Math.floor(Math.random() * SCALE.length)];
  const now = ctx.currentTime;
  const out = ctx.createGain();
  out.gain.setValueAtTime(0, now);
  out.gain.linearRampToValueAtTime(0.16, now + 0.01);
  out.gain.exponentialRampToValueAtTime(0.0001, now + 4.2);
  out.connect(g.master);
  out.connect(g.reverb);
  // A struck bell has inharmonic partials; these give it its shimmer.
  for (const [ratio, level] of [[1, 1], [2.76, 0.35], [5.4, 0.12]]) {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.frequency.value = note * ratio;
    gain.gain.value = level;
    osc.connect(gain).connect(out);
    osc.start(now);
    osc.stop(now + 4.4);
  }
}

function bird(g: Graph) {
  const { ctx } = g;
  const now = ctx.currentTime;
  const base = 2200 + Math.random() * 1600;
  const out = ctx.createGain();
  out.gain.value = 0.035;
  out.connect(g.master);
  out.connect(g.reverb);
  const calls = 2 + Math.floor(Math.random() * 3);
  for (let i = 0; i < calls; i++) {
    const t = now + i * 0.16;
    const osc = ctx.createOscillator();
    const env = ctx.createGain();
    osc.frequency.setValueAtTime(base, t);
    osc.frequency.exponentialRampToValueAtTime(base * 1.35, t + 0.09);
    env.gain.setValueAtTime(0, t);
    env.gain.linearRampToValueAtTime(1, t + 0.02);
    env.gain.exponentialRampToValueAtTime(0.001, t + 0.12);
    osc.connect(env).connect(out);
    osc.start(t);
    osc.stop(t + 0.14);
  }
}

function drum(g: Graph) {
  const { ctx } = g;
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const env = ctx.createGain();
  osc.frequency.setValueAtTime(95, now);
  osc.frequency.exponentialRampToValueAtTime(38, now + 0.5);
  env.gain.setValueAtTime(0.5, now);
  env.gain.exponentialRampToValueAtTime(0.001, now + 0.9);
  osc.connect(env);
  env.connect(g.master);
  env.connect(g.reverb);
  osc.start(now);
  osc.stop(now + 1);
}

/** Every 0.7 s, each sparse sound gets a chance to play. */
function tick(g: Graph) {
  if (g.ctx.state !== "running") return;
  const spec = MOODS[mood];
  if (Math.random() < spec.bells * 0.7) bell(g, spec.root);
  if (Math.random() < spec.birds * 0.7) bird(g);
  if (spec.drums > 0 && Math.random() < spec.drums * 0.9) {
    drum(g);
    if (Math.random() < 0.5) window.setTimeout(() => drum(g), 380);
  }
}

function apply(g: Graph) {
  const spec = MOODS[mood];
  const t = g.ctx.currentTime;
  for (const { osc, ratio } of g.droneOscs) osc.frequency.setTargetAtTime(spec.root * ratio, t, GLIDE / 3);
  g.droneGain.gain.setTargetAtTime(spec.drone, t, GLIDE / 3);
  g.windGain.gain.setTargetAtTime(spec.wind, t, GLIDE / 3);
  g.waveGain.gain.setTargetAtTime(spec.waves, t, GLIDE / 3);
}

/** Starts, or resumes, the sound. Must be called from a user gesture the first time. */
export async function start(): Promise<void> {
  if (!graph) {
    const Context = window.AudioContext;
    if (typeof Context === "undefined") return;
    graph = build(new Context());
  }
  const g = graph;
  if (g.ctx.state !== "running") await g.ctx.resume();
  apply(g);
  g.master.gain.cancelScheduledValues(g.ctx.currentTime);
  g.master.gain.setTargetAtTime(MASTER_LEVEL, g.ctx.currentTime, 0.8);
}

/** Fades out and suspends, so a muted page uses no audio processing at all. */
export async function stop(): Promise<void> {
  const g = graph;
  if (!g) return;
  g.master.gain.cancelScheduledValues(g.ctx.currentTime);
  g.master.gain.setTargetAtTime(0, g.ctx.currentTime, 0.25);
  await new Promise((resolve) => window.setTimeout(resolve, 1600));
  // A restart during the fade wins.
  if (g.master.gain.value < 0.01) await g.ctx.suspend();
}

/** Changes the mood; heard at once if the sound is on, otherwise when it next starts. */
export function setMood(next: Mood) {
  if (next === mood) return;
  mood = next;
  if (graph && graph.ctx.state === "running") {
    apply(graph);
    bell(graph, MOODS[next].root);
  }
}
