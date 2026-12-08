import Image from "next/image";
import type { CSSProperties } from "react";
import { library } from "@/i18n/server";
import type { Kanda } from "@/types/content";

/**
 * A kanda told through its painting. The stage stays pinned (CSS sticky)
 * while scrolling moves a camera from detail to detail, each with a caption
 * of a few words. The camera choreography lives in AnimationDirector; this
 * markup only declares the shots.
 *
 * Without motion the stage unpins and the captions sit as a list below.
 */
export async function KandaScene({ kanda, roman }: { kanda: Kanda; roman: string }) {
  const { ui: t } = await library();
  const { painting, shots } = kanda;
  const ratio = painting.width / painting.height;
  const stageVars = { "--scene-h": `${(shots.length + 1.2) * 100}svh` } as CSSProperties;
  // A box with the painting's proportions that always covers the viewport.
  const cover: CSSProperties = {
    width: `max(100vw, calc(100svh * ${ratio}))`,
    height: `max(100svh, calc(100vw / ${ratio}))`,
  };

  return (
    <section
      id={`kanda-${kanda.slug}`}
      aria-label={`${kanda.name}: ${kanda.meaning}`}
      data-scene
      data-mood={kanda.slug}
      data-shots={JSON.stringify(shots)}
      style={stageVars}
      className="relative bg-night text-bone-soft motion-safe:h-[var(--scene-h)]"
    >
      <div className="overflow-hidden motion-safe:sticky motion-safe:top-0 motion-safe:h-svh motion-reduce:h-[80svh] motion-reduce:relative">
        {/* Camera */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" style={cover}>
          <div data-scene-camera className="relative h-full w-full will-change-transform">
            <Image src={painting.src} alt={painting.alt} fill sizes="100vw" className="object-cover" />
          </div>
        </div>

        {/* Shading so captions read on any painting */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-night/85 via-night/10 to-night/40" />
        <div data-scene-veil aria-hidden="true" className="pointer-events-none absolute inset-0 bg-night/55" />

        {/* Title card */}
        <div data-scene-title className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <p className="label opacity-80">{t.kanda.numbered(roman)}</p>
          <h3 className="mt-4 font-display text-[clamp(4rem,14vw,12rem)] leading-[0.85]">
            {kanda.short}
          </h3>
          <p className="mt-4 font-display text-[clamp(1.1rem,2vw,1.6rem)] italic opacity-90">{kanda.meaning}</p>
          <p lang={kanda.alt.lang} className="mt-3 font-sanskrit text-xl text-gold">
            {kanda.alt.text}
          </p>
          <p aria-hidden="true" className="label absolute bottom-8 opacity-60 motion-reduce:hidden">
            {t.kanda.scroll}
          </p>
        </div>

        {/* Shot progress */}
        <ol aria-hidden="true" className="absolute top-1/2 right-5 flex -translate-y-1/2 flex-col gap-3 motion-reduce:hidden sm:right-8">
          {shots.map((_, i) => (
            <li key={i} data-scene-dot className="h-6 w-px bg-bone-soft/30" />
          ))}
        </ol>

        {/* Darkens as the scene leaves, under the panel that follows */}
        <div data-scene-shade aria-hidden="true" className="pointer-events-none opacity-0 absolute inset-0 z-10 bg-night" />

        {/* Plate caption */}
        <p className="label absolute right-5 bottom-5 max-w-[60vw] text-right opacity-60 sm:right-8">
          <span className="font-display text-xs normal-case italic tracking-normal">{painting.title}</span>
          <br />
          {painting.artist}
          {painting.date ? `, ${painting.date}` : ""}
        </p>
      </div>

      {/* Captions: overlaid one at a time, or listed when motion is reduced */}
      <ol data-scene-captions className="motion-safe:pointer-events-none motion-safe:sticky motion-safe:top-0 motion-safe:-mt-[100svh] motion-safe:h-svh motion-reduce:space-y-4 motion-reduce:px-6 motion-reduce:py-10">
        {shots.map((shot, i) => (
          <li
            key={i}
            data-scene-caption
            className="motion-safe:opacity-0 motion-safe:absolute motion-safe:bottom-[12svh] motion-safe:left-5 motion-safe:max-w-[min(40rem,85vw)] sm:motion-safe:left-10"
          >
            <span className="label block opacity-70">
              {String(i + 1).padStart(2, "0")} / {String(shots.length).padStart(2, "0")}
            </span>
            <span className="mt-3 block font-display text-[clamp(1.7rem,4vw,3.4rem)] leading-[1.08] [text-shadow:0_2px_24px_rgb(0_0_0/0.6)]">
              {shot.caption}
            </span>
          </li>
        ))}
      </ol>
    </section>
  );
}
