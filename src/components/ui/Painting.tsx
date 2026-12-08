import Image from "next/image";
import type { Painting as PaintingData } from "@/types/content";

/**
 * A painting hung like a catalogue plate: the image in a clean frame and a
 * right-aligned caption of title and artist beneath it.
 */
export function Painting({
  painting,
  sizes,
  preload = false,
  className = "",
  frameClassName = "",
  captionAlign = "right",
  animate = true,
}: {
  painting: PaintingData;
  sizes: string;
  /** The page's main (LCP) image: preload it at high priority. */
  preload?: boolean;
  className?: string;
  /** Override the frame's aspect ratio or height (default: natural ratio). */
  frameClassName?: string;
  captionAlign?: "left" | "right";
  animate?: boolean;
}) {
  const natural = frameClassName === "";
  return (
    <figure className={className}>
      <div
        data-anim={animate ? "image" : undefined}
        data-reveal={animate ? "" : undefined}
        className={`relative overflow-hidden bg-night-soft ${frameClassName}`}
        style={natural ? { aspectRatio: `${painting.width} / ${painting.height}` } : undefined}
      >
        <Image
          src={painting.src}
          alt={painting.alt}
          fill
          sizes={sizes}
          preload={preload}
          fetchPriority={preload ? "high" : undefined}
          className="object-cover"
        />
      </div>
      <figcaption className={`mt-3 ${captionAlign === "right" ? "text-right" : "text-left"}`}>
        <span className="block font-display text-sm italic">{painting.title}</span>
        <span className="label block opacity-70">
          {painting.artist}
          {painting.date ? `, ${painting.date}` : ""}
        </span>
      </figcaption>
    </figure>
  );
}
