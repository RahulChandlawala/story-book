"use client";

import { gsap, ScrollTrigger, SplitText, useGSAP } from "@/lib/gsap";
import type { Shot } from "@/types/content";
import { MOTION_OK, MOTION_REDUCED, shown } from "./motion";

/**
 * One client component choreographs the whole page, so every section stays
 * a Server Component. Markup opts in through data attributes:
 *
 *   data-hero="…"          parts of the opening sequence (see `heroIntro`)
 *   data-anim="rise"       text that rises into place as it enters view
 *   data-anim="image"      a frame that unveils, its image settling inside
 *   data-anim="rule"       a hairline that draws itself across
 *   data-anim="drift"      drifts sideways with scroll (data-drift = % range)
 *   data-speed="0.2"       vertical parallax relative to scroll
 *   data-scene             a pinned painting the camera travels across (see `sceneCamera`)
 *   data-journey           the route map that draws itself (see `journeyMap`)
 *   data-split="words"     a title whose words (or "chars") rise out of a mask
 *   data-cover             a chapter's opening cover (see `chapterCover`)
 *   data-anim="arch"       a portrait whose arch opens upward (see `archReveal`)
 *
 * Render it as the last child of a page, so it hydrates with the content it
 * animates. Everything is reverted on unmount, so no tween or ScrollTrigger
 * outlives the page that created it.
 */
export function AnimationDirector() {
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(MOTION_REDUCED, () => {
        gsap.set("[data-reveal]", shown);
      });

      mm.add(MOTION_OK, () => {
        heroIntro();
        gsap.utils.toArray<HTMLElement>("[data-scene]").forEach(sceneCamera);
        gsap.utils.toArray<HTMLElement>("[data-journey]").forEach(journeyMap);
        gsap.utils.toArray<HTMLElement>("[data-cover]").forEach(chapterCover);
        gsap.utils.toArray<HTMLElement>("[data-split]").forEach(splitReveal);
        ScrollTrigger.batch("[data-anim=arch]", { start: "top 90%", once: true, onEnter: archReveal });

        ScrollTrigger.batch("[data-anim=rise]", {
          start: "top 88%",
          once: true,
          onEnter: (els) =>
            gsap.fromTo(
              els,
              { y: 36, opacity: 0 },
              { y: 0, opacity: 1, duration: 1.2, ease: "expo.out", stagger: 0.08 },
            ),
        });

        gsap.utils.toArray<HTMLElement>("[data-anim=image]").forEach((frame) => {
          const img = frame.querySelector("img");
          const tl = gsap.timeline({ scrollTrigger: { trigger: frame, start: "top 82%", once: true } });
          tl.fromTo(
            frame,
            { clipPath: "inset(12% 12% 12% 12%)", opacity: 0 },
            { clipPath: "inset(0% 0% 0% 0%)", opacity: 1, duration: 1.6, ease: "expo.inOut" },
          );
          if (img) tl.fromTo(img, { scale: 1.25 }, { scale: 1, duration: 2, ease: "expo.out" }, 0);
        });

        gsap.utils.toArray<HTMLElement>("[data-anim=rule]").forEach((rule) => {
          gsap.fromTo(
            rule,
            { scaleX: 0 },
            {
              scaleX: 1,
              duration: 1.6,
              ease: "expo.inOut",
              transformOrigin: rule.dataset.origin ?? "left center",
              scrollTrigger: { trigger: rule, start: "top 92%", once: true },
            },
          );
        });

        gsap.utils.toArray<HTMLElement>("[data-anim=drift]").forEach((el) => {
          const range = Number(el.dataset.drift ?? 8);
          gsap.fromTo(
            el,
            { xPercent: range },
            {
              xPercent: -range,
              ease: "none",
              scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.6 },
            },
          );
        });

        gsap.utils.toArray<HTMLElement>("[data-speed]").forEach((el) => {
          const speed = Number(el.dataset.speed);
          gsap.fromTo(
            el,
            { yPercent: speed * 50 },
            {
              yPercent: speed * -50,
              ease: "none",
              scrollTrigger: {
                trigger: el.parentElement ?? el,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.6,
              },
            },
          );
        });
      });

      return () => mm.revert();
    },
    { revertOnUpdate: true },
  );

  return null;
}

/** The opening: painting unveils, title letters rise, details follow. */
function heroIntro() {
  if (!document.querySelector("[data-hero]")) return;

  gsap
    .timeline({ defaults: { ease: "expo.out" }, delay: 0.15 })
    .fromTo(
      "[data-hero=frame]",
      { clipPath: "inset(50% 50% 50% 50%)", opacity: 1 },
      { clipPath: "inset(0% 0% 0% 0%)", duration: 1.8, ease: "expo.inOut" },
    )
    .fromTo("[data-hero=frame] img", { scale: 1.4 }, { scale: 1, duration: 2.6 }, 0.2)
    .fromTo(
      "[data-hero=letter]",
      { yPercent: 105, opacity: 0 },
      { yPercent: 0, opacity: 1, duration: 1.4, stagger: 0.06 },
      0.9,
    )
    .fromTo("[data-hero=detail]", { y: 16, opacity: 0 }, { ...shown, duration: 1, stagger: 0.1 }, 1.5);

  // As the reader scrolls on, the title widens apart and the painting sinks.
  const scrub = { trigger: "[data-hero=section]", start: "top top", end: "bottom top", scrub: 0.5 };
  gsap.to("[data-hero=title]", { letterSpacing: "0.12em", opacity: 0.2, ease: "none", scrollTrigger: scrub });
  gsap.to("[data-hero=frame]", { yPercent: 18, ease: "none", scrollTrigger: scrub });
}

/**
 * Camera moves across a pinned painting. The painting box covers the stage;
 * each shot scales it about its centre and shifts it so the chosen point
 * lands mid-screen, clamped so no edge of the painting ever shows.
 */
function sceneCamera(scene: HTMLElement) {
  const camera = scene.querySelector<HTMLElement>("[data-scene-camera]");
  const stage = camera?.closest<HTMLElement>(".overflow-hidden");
  if (!camera || !stage) return;
  const shots = JSON.parse(scene.dataset.shots ?? "[]") as Shot[];
  const captions = gsap.utils.toArray<HTMLElement>("[data-scene-caption]", scene);
  const dots = gsap.utils.toArray<HTMLElement>("[data-scene-dot]", scene);
  const title = scene.querySelector("[data-scene-title]");
  const veil = scene.querySelector("[data-scene-veil]");
  const shade = scene.querySelector("[data-scene-shade]");
  const captionLayer = scene.querySelector("[data-scene-captions]");

  const offset = (shot: Shot, axis: "x" | "y") => {
    const size = axis === "x" ? camera.offsetWidth : camera.offsetHeight;
    const view = axis === "x" ? stage.clientWidth : stage.clientHeight;
    const focus = axis === "x" ? shot.x : shot.y;
    const wanted = -(focus - 0.5) * size * shot.zoom;
    const limit = Math.max(0, (size * shot.zoom - view) / 2);
    return gsap.utils.clamp(-limit, limit, wanted);
  };

  const tl = gsap.timeline({
    defaults: { ease: "power2.inOut" },
    scrollTrigger: { trigger: scene, start: "top top", end: "bottom bottom", scrub: 1.2, invalidateOnRefresh: true },
  });

  // Establishing view behind the title card.
  gsap.set(camera, { scale: 1.12, x: 0, y: 0 });
  tl.to(title, { opacity: 0, y: -40, duration: 0.6, ease: "power1.in" })
    .to(veil, { opacity: 0, duration: 0.6 }, "<");

  shots.forEach((shot, i) => {
    tl.to(camera, { x: () => offset(shot, "x"), y: () => offset(shot, "y"), scale: shot.zoom, duration: 1.2 }, i === 0 ? "<0.2" : ">");
    tl.fromTo(captions[i], { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.45, ease: "power2.out" }, "-=0.35");
    tl.to(dots[i] ?? {}, { backgroundColor: "#e6e1d8", scaleY: 1.6, duration: 0.3 }, "<");
    tl.to({}, { duration: 0.8 }); // hold the shot while the reader looks
    if (i < shots.length - 1) {
      tl.to(captions[i], { opacity: 0, y: -30, duration: 0.35, ease: "power1.in" });
      tl.to(dots[i] ?? {}, { backgroundColor: "rgba(230,225,216,0.3)", scaleY: 1, duration: 0.3 }, "<");
    }
  });

  // Exit: the stage lags, shrinks and darkens as the next panel slides over it.
  const exit = gsap.timeline({
    defaults: { ease: "none" },
    scrollTrigger: { trigger: scene, start: "bottom bottom", end: "bottom top", scrub: 0.6 },
  });
  exit
    .to([stage, captionLayer].filter((el) => el !== null), { yPercent: 45, scale: 0.9, transformOrigin: "50% 0%" }, 0)
    .fromTo(shade, { opacity: 0 }, { opacity: 0.75 }, 0);
}

/**
 * Titles rise word by word (or letter by letter) out of a mask. Word and
 * letter boxes reflow on their own, so no re-split is needed when fonts
 * arrive. Masks are padded in globals.css so descenders survive.
 */
function splitReveal(el: HTMLElement) {
  // Letter by letter only in Latin script: Devanagari letters join into
  // clusters, and splitting them apart would break the words.
  const chars = el.dataset.split === "chars" && el.closest(":lang(hi)") === null;
  const split = SplitText.create(el, {
    type: chars ? "words,chars" : "words",
    mask: chars ? "chars" : "words",
    wordsClass: "split-w",
    charsClass: "split-c",
    aria: "none",
  });
  const pieces = chars ? split.chars : split.words;
  // Hide below the mask now; rise once the title scrolls into view.
  gsap.set(pieces, { yPercent: 115 });
  gsap.set(el, { opacity: 1 });
  ScrollTrigger.create({
    trigger: el,
    start: "top 90%",
    once: true,
    onEnter: () =>
      gsap.to(pieces, {
        yPercent: 0,
        duration: chars ? 1.3 : 1.2,
        ease: "expo.out",
        stagger: chars ? 0.04 : 0.07,
        delay: Number(el.dataset.splitDelay ?? 0),
      }),
  });
}

/**
 * A chapter's cover: the painting settles in a slow push, then as the reader
 * scrolls into the story it sinks and darkens while the title lifts away.
 */
function chapterCover(cover: HTMLElement) {
  const image = cover.querySelector("[data-cover-image]");
  const content = cover.querySelector("[data-cover-content]");
  const shade = cover.querySelector("[data-cover-shade]");
  gsap.fromTo(image, { scale: 1.18 }, { scale: 1, duration: 3.2, ease: "expo.out" });

  const scrub = { trigger: cover, start: "top top", end: "bottom top", scrub: 0.5 };
  gsap.to(image, { yPercent: 22, ease: "none", scrollTrigger: scrub });
  gsap.to(content, { y: -120, opacity: 0, ease: "power1.in", scrollTrigger: scrub });
  gsap.fromTo(shade, { opacity: 0 }, { opacity: 1, ease: "none", scrollTrigger: scrub });
}

/** Character arches open from the ground up, the portrait settling inside. */
function archReveal(cards: Element[]) {
  const pick = (selector: string) => cards.map((card) => card.querySelector(selector)).filter((el) => el !== null);
  gsap
    .timeline()
    .set(cards, { opacity: 1 })
    .fromTo(
      pick("[data-arch-frame]"),
      { clipPath: "inset(100% 0% 0% 0%)" },
      { clipPath: "inset(0% 0% 0% 0%)", duration: 1.5, ease: "expo.inOut", stagger: 0.09 },
      0,
    )
    .fromTo(pick("[data-arch-image]"), { scale: 1.35 }, { scale: 1, duration: 2.2, ease: "expo.out", stagger: 0.09 }, 0.2)
    .fromTo(pick("[data-arch-text]"), { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 1, stagger: 0.09 }, 0.7);
}

/**
 * Draws the route step by step as the reader scrolls through the map. A
 * marker travels the head of each line: Rama on his road, and a second one
 * for Sita, carried to Lanka, who stays there until the flight home.
 */
function journeyMap(section: HTMLElement) {
  const tl = gsap.timeline({
    defaults: { ease: "none" },
    scrollTrigger: { trigger: section, start: "top top", end: "bottom bottom", scrub: 1 },
  });
  const travellers = gsap.utils.toArray<SVGGElement>("[data-journey-traveller]", section);
  const traveller = (who: string) => travellers.find((t) => t.dataset.journeyTraveller === who);
  gsap.set(travellers, { autoAlpha: 0 });
  let lastEnd: DOMPoint | undefined;

  gsap.utils.toArray<SVGGElement>("[data-journey-step]", section).forEach((step) => {
    gsap.utils.toArray<SVGPathElement>("[data-journey-path]", step).forEach((path) => {
      const length = path.getTotalLength();
      const duration = Math.max(0.4, length / 400);
      const who = path.dataset.traveller ?? "rama";
      const marker = traveller(who);
      gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });

      if (marker) {
        // Rama does not teleport: fade out and back in when a new line starts elsewhere.
        const from = path.getPointAtLength(0);
        const jumps = who === "rama" && lastEnd && Math.hypot(lastEnd.x - from.x, lastEnd.y - from.y) > 1;
        if (jumps) tl.to(marker, { autoAlpha: 0, duration: 0.1 });
        if (path.dataset.journeyHome !== undefined) tl.to(traveller("sita") ?? {}, { autoAlpha: 0, duration: 0.2 });
        tl.to(marker, { autoAlpha: 1, duration: 0.1 });
        tl.to(marker, { motionPath: { path, align: path, alignOrigin: [0.5, 0.5] }, duration }, "<");
        tl.to(path, { strokeDashoffset: 0, duration }, "<");
        if (who === "rama") lastEnd = path.getPointAtLength(length);
      } else {
        tl.to(path, { strokeDashoffset: 0, duration });
      }
    });
    const stops = gsap.utils.toArray<SVGGElement>("[data-journey-stop]", step);
    gsap.set(stops, { opacity: 0, scale: 0.6 });
    tl.to(stops, { opacity: 1, scale: 1, duration: 0.35, ease: "back.out(2)" }, "-=0.1");
    tl.to({}, { duration: 0.35 });
  });
}
