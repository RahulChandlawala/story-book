import type { KandaSlug } from "@/types/content";

/** A named atmosphere. Sections opt in with `data-mood="…"`. */
export type MoodName = "dawn" | "night" | KandaSlug;

/**
 * Everything the atmosphere layer can blend between. All values are
 * numbers or colours so one mood can melt smoothly into the next.
 */
export interface Mood {
  /** Particle colours; each particle sits somewhere between the two. */
  colors: [string, string];
  /** Drift in world units per second (y up). */
  velocity: [number, number, number];
  /** Particle size in world units. */
  size: number;
  /** Share of the particle pool in use, 0–1. */
  density: number;
  /** Wandering, 0 (straight lines) to ~1.5 (restless). */
  turbulence: number;
  /** Flicker, 0–1. */
  twinkle: number;
  /** 0 is a round glow, 1 a falling streak (rain). */
  streak: number;
  opacity: number;
  /** Low-lying haze. */
  mist: number;
  mistColor: string;
  /** Shafts of light from above. */
  rays: number;
  rayColor: string;
}

/**
 * Each kanda's weather, taken from what happens in it. The layer only adds
 * air and light; the paintings carry the story.
 */
export const moods: Record<MoodName, Mood> = {
  // The opening: gold dust in morning light.
  dawn: {
    colors: ["#ffcf7a", "#fff0cf"],
    velocity: [0.05, 0.16, 0],
    size: 0.05,
    density: 0.55,
    turbulence: 0.35,
    twinkle: 0.35,
    streak: 0,
    opacity: 0.85,
    mist: 0.1,
    mistColor: "#c9a46a",
    rays: 0.45,
    rayColor: "#ffd59a",
  },
  // The map and the index: a quiet field of stars.
  night: {
    colors: ["#f2ecdf", "#b8c9ff"],
    velocity: [0.015, 0.005, 0],
    size: 0.03,
    density: 0.7,
    turbulence: 0.04,
    twinkle: 0.9,
    streak: 0,
    opacity: 0.75,
    mist: 0,
    mistColor: "#3a3f52",
    rays: 0,
    rayColor: "#ffffff",
  },
  // The fire sacrifice and the birth of the princes: warm sparks rising.
  bala: {
    colors: ["#ffd27a", "#ff9d4d"],
    velocity: [0, 0.28, 0],
    size: 0.05,
    density: 0.55,
    turbulence: 0.5,
    twinkle: 0.25,
    streak: 0,
    opacity: 0.8,
    mist: 0.08,
    mistColor: "#c9a060",
    rays: 0.3,
    rayColor: "#ffd9a0",
  },
  // Exile and a king's grief: pale ash drifting down.
  ayodhya: {
    colors: ["#dcd6cb", "#9a948a"],
    velocity: [0.05, -0.12, 0],
    size: 0.045,
    density: 0.5,
    turbulence: 0.4,
    twinkle: 0,
    streak: 0,
    opacity: 0.5,
    mist: 0.16,
    mistColor: "#8a8f9a",
    rays: 0,
    rayColor: "#ffffff",
  },
  // The forest: fireflies and green haze.
  aranya: {
    colors: ["#e4f58a", "#a6e07a"],
    velocity: [0.02, 0.03, 0],
    size: 0.08,
    density: 0.45,
    turbulence: 1,
    twinkle: 1,
    streak: 0,
    opacity: 0.95,
    mist: 0.18,
    mistColor: "#6f9a78",
    rays: 0.12,
    rayColor: "#d0f0a8",
  },
  // Rama waits out the monsoon at Kishkindha: rain.
  kishkindha: {
    colors: ["#b9c8d8", "#e6edf5"],
    velocity: [-0.5, -6, 0],
    size: 0.32,
    density: 0.9,
    turbulence: 0,
    twinkle: 0,
    streak: 1,
    opacity: 0.6,
    mist: 0.22,
    mistColor: "#8aa0b8",
    rays: 0,
    rayColor: "#ffffff",
  },
  // Hanuman sets Lanka alight: embers and smoke.
  sundara: {
    colors: ["#ff9a3c", "#ffd27a"],
    velocity: [0.15, 0.9, 0],
    size: 0.07,
    density: 0.7,
    turbulence: 0.8,
    twinkle: 0.5,
    streak: 0,
    opacity: 0.9,
    mist: 0.16,
    mistColor: "#a0502a",
    rays: 0,
    rayColor: "#ffffff",
  },
  // The war: red embers driven sideways through smoke.
  yuddha: {
    colors: ["#ff7a2e", "#ffb347"],
    velocity: [0.35, 0.6, 0],
    size: 0.075,
    density: 0.9,
    turbulence: 1.2,
    twinkle: 0.5,
    streak: 0,
    opacity: 0.85,
    mist: 0.26,
    mistColor: "#7a2a1a",
    rays: 0,
    rayColor: "#ffffff",
  },
  // The return and the last years: lamplight, soft and slow.
  uttara: {
    colors: ["#ffc46b", "#ffe2a8"],
    velocity: [0, 0.05, 0],
    size: 0.16,
    density: 0.16,
    turbulence: 0.2,
    twinkle: 0.4,
    streak: 0,
    opacity: 0.5,
    mist: 0.08,
    mistColor: "#c99a5a",
    rays: 0.2,
    rayColor: "#ffd9a0",
  },
};

export const isMoodName = (value: string | undefined): value is MoodName =>
  value !== undefined && Object.hasOwn(moods, value);
