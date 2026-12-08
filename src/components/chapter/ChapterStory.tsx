"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Beat, Chapter, Frame, Painting } from "@/types/content";
import { MOTION_OK } from "@/lib/animation/motion";
import { cropStyle } from "@/lib/crop";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { markRead, setLastRead } from "@/lib/reading-progress";
import { getLenis } from "@/lib/smooth-scroll";
import { usePage, useUi } from "@/i18n/client";
import type { UI } from "@/i18n/ui";

const pad = (n: number) => String(n).padStart(2, "0");

/** The paintings a chapter uses, each once, in order of first appearance. */
function paintingsOf(beats: Beat[]): Painting[] {
  const seen = new Map<string, Painting>();
  for (const b of beats) if (!seen.has(b.frame.painting.src)) seen.set(b.frame.painting.src, b.frame.painting);
  return [...seen.values()];
}

/**
 * Where a painting's layer should be framed while another beat is showing:
 * at its next upcoming shot, so it fades in already in place.
 */
function frameFor(painting: Painting, beats: Beat[], active: number): Frame {
  const uses = (b: Beat) => b.frame.painting.src === painting.src;
  const ahead = beats.slice(active).find(uses);
  const behind = [...beats.slice(0, active)].reverse().find(uses);
  return (ahead ?? behind ?? beats[0]).frame;
}

function BeatText({ beat, t }: { beat: Beat; t: UI }) {
  switch (beat.kind) {
    case "scene":
      return (
        <p data-beat-split className="font-display text-[clamp(1.6rem,3.2vw,2.6rem)] leading-[1.2]">
          {beat.text}
        </p>
      );
    case "verse":
      return (
        <figure>
          <p data-beat-part className="label text-gold">{t.chapter.firstShloka}</p>
          <blockquote data-beat-part lang="sa" className="mt-4 font-sanskrit text-[clamp(1.4rem,2.6vw,2rem)] leading-relaxed whitespace-pre-line text-gold">
            {beat.verse.devanagari}
          </blockquote>
          <p data-beat-part className="mt-4 text-sm whitespace-pre-line italic opacity-70">{beat.verse.transliteration}</p>
          <p data-beat-part className="mt-4 font-display text-xl leading-snug">“{beat.verse.translation}”</p>
          <figcaption data-beat-part className="label mt-4 opacity-60">{beat.verse.citation} · {t.chapter.translationOurs}</figcaption>
        </figure>
      );
    case "note":
      return (
        <aside data-beat-part className="border-l-2 border-kumkum pl-5">
          <p className="label text-kumkum">{t.chapter.retellingsDiffer(beat.note.source)}</p>
          <p className="mt-3 text-base leading-relaxed sm:text-lg">{beat.note.note}</p>
        </aside>
      );
  }
}

/**
 * A chapter told as a scroll story. A sticky stage holds the paintings; as
 * each beat reaches the middle of the screen the camera glides to its shot,
 * crossfading when the painting changes. Reaching the last beat marks the
 * chapter as read.
 */
export function ChapterStory({
  chapter,
  kandaName,
  href,
}: {
  chapter: Chapter;
  kandaName: string;
  href: string;
}) {
  const { beats } = chapter;
  const { lang } = usePage();
  const t = useUi();
  const id = `${chapter.kanda}/${chapter.slug}`;
  const [active, setActive] = useState(0);
  // Counts arrivals at a beat, so returning to the same beat replays its entrance.
  const [arrivals, setArrivals] = useState(0);
  const [aspect, setAspect] = useState(0.75);
  const stageRef = useRef<HTMLDivElement>(null);
  const beatRefs = useRef<(HTMLLIElement | null)[]>([]);
  const layers = paintingsOf(beats);
  const current = beats[active] ?? beats[0];

  // Frame the paintings to the stage's real shape.
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      if (width && height) setAspect(width / height);
    });
    observer.observe(stage);
    return () => observer.disconnect();
  }, []);

  // The beat crossing the middle of the screen is the active one.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          setActive(Number((entry.target as HTMLElement).dataset.index));
          setArrivals((n) => n + 1);
        }
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    beatRefs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, [beats.length]);

  // Remember the place; finishing the last beat counts as reading the chapter.
  useEffect(() => {
    setLastRead({ id, lang, href, title: chapter.title, kandaName });
    if (active === beats.length - 1) markRead(id);
  }, [active, beats.length, chapter.title, href, id, kandaName, lang]);

  // The arriving beat's words rise out of a mask; verses and notes fade up line by line.
  useGSAP(
    () => {
      const beat = beatRefs.current[active];
      if (!beat || arrivals === 0) return;
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const text = beat.querySelector<HTMLElement>("[data-beat-split]");
        if (text) {
          SplitText.create(text, {
            type: "words",
            mask: "words",
            wordsClass: "split-w",
            aria: "none",
            onSplit: (self) =>
              gsap.from(self.words, { yPercent: 115, duration: 1.1, ease: "expo.out", stagger: 0.035, delay: 0.1 }),
          });
        }
        gsap.from(beat.querySelectorAll("[data-beat-part], [data-beat-label]"), {
          y: 24,
          opacity: 0,
          duration: 1,
          ease: "expo.out",
          stagger: 0.1,
        });
      });
      return () => mm.revert();
    },
    { dependencies: [active, arrivals], revertOnUpdate: true },
  );

  const goTo = (i: number) => {
    const el = beatRefs.current[i];
    if (!el) return;
    const lenis = getLenis();
    if (lenis) lenis.scrollTo(el, { duration: 1.4 });
    else el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section aria-label={t.chapter.storyLabel(chapter.title, beats.length)} data-mood={chapter.kanda} className="relative bg-night md:grid md:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)]">
      <div ref={stageRef} className="sticky top-0 h-svh overflow-hidden bg-night md:self-start">
        {/* The paintings are decorative: every beat's text stands on its own. */}
        <div aria-hidden="true" className="absolute inset-0">
          {layers.map((painting, i) => {
            const visible = current.frame.painting.src === painting.src;
            return (
              <div
                key={painting.src}
                className="absolute inset-0 transition-opacity duration-[1200ms] ease-[var(--ease-gallery)]"
                style={{ opacity: visible ? 1 : 0 }}
              >
                <div
                  className="transition-[scale,translate] duration-[1600ms] ease-[var(--ease-gallery)]"
                  style={cropStyle(frameFor(painting, beats, active), aspect)}
                >
                  <Image src={painting.src} alt="" fill sizes="100vw" loading={i === 0 ? "eager" : "lazy"} className="object-cover" />
                </div>
              </div>
            );
          })}

          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-night/80 via-transparent to-night/40 md:bg-gradient-to-r md:from-transparent md:via-transparent md:to-night/70" />

          <p className="label absolute top-[calc(var(--header-h)+1.25rem)] left-5 bg-night/70 px-2.5 py-1 text-bone backdrop-blur-sm sm:left-8">
            {pad(active + 1)} <span className="opacity-50">/ {pad(beats.length)}</span>
          </p>

          <p className="absolute right-5 bottom-5 hidden max-w-[16rem] text-right md:block">
            <span className="block font-display text-sm italic">{current.frame.painting.title}</span>
            <span className="label opacity-60">{current.frame.painting.artist}</span>
          </p>

          <div className="absolute inset-x-0 bottom-0 h-px bg-bone/15">
            <div
              className="h-full origin-left bg-gold transition-transform duration-700 ease-[var(--ease-gallery)]"
              style={{ transform: `scaleX(${(active + 1) / beats.length})` }}
            />
          </div>
        </div>

        {/* Jump to any moment. */}
        <nav aria-label={t.chapter.momentsNav} className="absolute top-1/2 left-4 z-20 hidden -translate-y-1/2 md:block">
          <ol className="flex flex-col gap-2.5">
            {beats.map((_, i) => (
              <li key={i}>
                <button
                  type="button"
                  onClick={() => goTo(i)}
                  aria-label={t.chapter.moment(i + 1)}
                  aria-current={i === active ? "step" : undefined}
                  className={`block h-2 w-2 rounded-full border border-bone/70 transition-all duration-500 ${
                    i === active ? "scale-125 bg-gold" : i < active ? "bg-bone/70" : "bg-transparent"
                  }`}
                />
              </li>
            ))}
          </ol>
        </nav>
        </div>

      <ol className="relative z-10 -mt-[100svh] md:mt-0">
        {beats.map((beat, i) => (
          <li
            key={i}
            ref={(el) => {
              beatRefs.current[i] = el;
            }}
            data-index={i}
            className="flex min-h-svh items-end px-4 pb-[10svh] md:items-center md:px-12 md:pb-0 lg:px-16"
          >
            <div
              className={`w-full max-w-lg bg-night/75 p-5 backdrop-blur-sm transition-opacity duration-700 md:bg-transparent md:p-0 md:backdrop-blur-none ${
                i === active ? "opacity-100" : "in-[.js]:opacity-25"
              }`}
            >
              <p data-beat-label className="label mb-4 text-gold">
                {pad(i + 1)} / {pad(beats.length)}
              </p>
              <BeatText beat={beat} t={t} />
              {(i === 0 || beat.frame.painting.src !== beats[i - 1].frame.painting.src) && (
                <p className="sr-only">{t.chapter.illustration(beat.frame.painting.alt)}</p>
              )}
            </div>
          </li>
        ))}
      </ol>

    </section>
  );
}
