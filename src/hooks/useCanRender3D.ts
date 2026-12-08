"use client";

import { useSyncExternalStore } from "react";
import { MOTION_REDUCED } from "@/lib/animation/motion";

function detectWebGL(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("webgl2") ?? canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

let cachedWebGL: boolean | null = null;

function getSnapshot(): boolean {
  if (window.matchMedia(MOTION_REDUCED).matches) return false;
  // Skip 3D on very low-memory devices (Chrome exposes deviceMemory in GB).
  const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
  if (nav.deviceMemory !== undefined && nav.deviceMemory < 4) return false;
  // Respect data saver: three.js is a sizeable download.
  if (nav.connection?.saveData) return false;
  cachedWebGL ??= detectWebGL();
  return cachedWebGL;
}

function subscribe(onChange: () => void): () => void {
  const query = window.matchMedia(MOTION_REDUCED);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

/**
 * True only when the browser can render WebGL, the device isn't obviously
 * underpowered, and the user hasn't asked for reduced motion or less data. Always false
 * during server rendering, so 3D is purely a client-side enhancement.
 */
export function useCanRender3D(): boolean {
  return useSyncExternalStore(subscribe, getSnapshot, () => false);
}
