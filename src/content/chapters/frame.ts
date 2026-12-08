import type { Focus, Frame, Painting } from "@/types/content";

/** Shorthand for a framed view of a painting: where to look, how close. */
export const at = (painting: Painting, x: number, y: number, zoom: number): Frame => ({
  painting,
  focus: { x, y } satisfies Focus,
  zoom,
});
