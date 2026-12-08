import type { CSSProperties } from "react";
import type { Frame } from "@/types/content";

/**
 * Style for a layer holding a whole painting, so that a frame of the given
 * shape (width / height) shows `focus` centred at `zoom`.
 *
 * The painting is laid out at its own proportions, covering the frame, then
 * zoomed about the focus and slid so the focus sits in the middle. Working
 * on the full painting, rather than an object-cover crop, keeps points near
 * the edges of wide or tall paintings reachable.
 */
export function cropStyle({ painting, focus, zoom }: Frame, frameAspect: number): CSSProperties {
  const ratio = painting.width / painting.height;
  const w = ratio > frameAspect ? ratio / frameAspect : 1;
  const h = ratio > frameAspect ? 1 : frameAspect / ratio;
  const left = (1 - w) / 2;
  const top = (1 - h) / 2;
  // Keep the camera inside the painting: near an edge, the focus slides
  // inward just enough that the frame never shows past the canvas.
  const x = keepInside(focus.x, 0.5 / (w * zoom));
  const y = keepInside(focus.y, 0.5 / (h * zoom));
  // Scale from the layer's top-left corner, then move the focus to the
  // frame's centre. A fixed origin lets the camera glide between frames by
  // transitioning only scale and translate.
  const dx = 0.5 - left - x * w * zoom;
  const dy = 0.5 - top - y * h * zoom;
  return {
    position: "absolute",
    width: `${w * 100}%`,
    height: `${h * 100}%`,
    left: `${left * 100}%`,
    top: `${top * 100}%`,
    transformOrigin: "0 0",
    scale: String(zoom),
    translate: `${(dx / w) * 100}% ${(dy / h) * 100}%`,
  };
}

/** Clamp a focus coordinate so a view `half` wide on each side stays within 0–1. */
function keepInside(value: number, half: number): number {
  if (half >= 0.5) return 0.5;
  return Math.min(1 - half, Math.max(half, value));
}
