/** Shared motion vocabulary so every section moves with the same breath. */

export const MOTION_OK = "(prefers-reduced-motion: no-preference)";
export const MOTION_REDUCED = "(prefers-reduced-motion: reduce)";

export const ease = {
  epic: "expo.out",
  soft: "power3.out",
  drift: "sine.inOut",
} as const;

export const duration = {
  quick: 0.5,
  base: 1,
  slow: 1.6,
  cinematic: 2.4,
} as const;

/** The resting state for content revealed by `[data-reveal]`. */
export const shown = { autoAlpha: 1, y: 0, clipPath: "inset(0% 0% 0% 0%)" } as const;
