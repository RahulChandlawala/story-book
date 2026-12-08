"use client";

import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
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

        ScrollTrigger.batch("[data-anim=rise]", {
          start: "top 88%",
          once: true,
          onEnter: (els) =>
            gsap.fromTo(
              els,
              { y: 36, autoAlpha: 0 },
              { y: 0, autoAlpha: 1, duration: 1.2, ease: "expo.out", stagger: 0.08 },
            ),
        });

        gsap.utils.toArray<HTMLElement>("[data-anim=image]").forEach((frame) => {
          const img = frame.querySelector("img");
          const tl = gsap.timeline({ scrollTrigger: { trigger: frame, start: "top 82%", once: true } });
          tl.fromTo(
            frame,
            { clipPath: "inset(12% 12% 12% 12%)", autoAlpha: 0 },
            { clipPath: "inset(0% 0% 0% 0%)", autoAlpha: 1, duration: 1.6, ease: "expo.inOut" },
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
      { clipPath: "inset(50% 50% 50% 50%)", autoAlpha: 1 },
      { clipPath: "inset(0% 0% 0% 0%)", duration: 1.8, ease: "expo.inOut" },
    )
    .fromTo("[data-hero=frame] img", { scale: 1.4 }, { scale: 1, duration: 2.6 }, 0.2)
    .fromTo(
      "[data-hero=letter]",
      { yPercent: 105, autoAlpha: 0 },
      { yPercent: 0, autoAlpha: 1, duration: 1.4, stagger: 0.06 },
      0.9,
    )
    .fromTo("[data-hero=detail]", { y: 16, autoAlpha: 0 }, { ...shown, duration: 1, stagger: 0.1 }, 1.5);

  // As the reader scrolls on, the title widens apart and the painting sinks.
  const scrub = { trigger: "[data-hero=section]", start: "top top", end: "bottom top", scrub: 0.5 };
  gsap.to("[data-hero=title]", { letterSpacing: "0.12em", autoAlpha: 0.2, ease: "none", scrollTrigger: scrub });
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
  tl.to(title, { autoAlpha: 0, y: -40, duration: 0.6, ease: "power1.in" })
    .to(veil, { autoAlpha: 0, duration: 0.6 }, "<");

  shots.forEach((shot, i) => {
    tl.to(camera, { x: () => offset(shot, "x"), y: () => offset(shot, "y"), scale: shot.zoom, duration: 1.2 }, i === 0 ? "<0.2" : ">");
    tl.fromTo(captions[i], { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.45, ease: "power2.out" }, "-=0.35");
    tl.to(dots[i] ?? {}, { backgroundColor: "#e6e1d8", scaleY: 1.6, duration: 0.3 }, "<");
    tl.to({}, { duration: 0.8 }); // hold the shot while the reader looks
    if (i < shots.length - 1) {
      tl.to(captions[i], { autoAlpha: 0, y: -30, duration: 0.35, ease: "power1.in" });
      tl.to(dots[i] ?? {}, { backgroundColor: "rgba(230,225,216,0.3)", scaleY: 1, duration: 0.3 }, "<");
    }
  });
}

/** Draws the route step by step as the reader scrolls through the map. */
function journeyMap(section: HTMLElement) {
  const tl = gsap.timeline({
    defaults: { ease: "none" },
    scrollTrigger: { trigger: section, start: "top top", end: "bottom bottom", scrub: 1 },
  });

  gsap.utils.toArray<SVGGElement>("[data-journey-step]", section).forEach((step) => {
    gsap.utils.toArray<SVGPathElement>("[data-journey-path]", step).forEach((path) => {
      const length = path.getTotalLength();
      gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });
      tl.to(path, { strokeDashoffset: 0, duration: Math.max(0.4, length / 400) });
    });
    const stops = gsap.utils.toArray<SVGGElement>("[data-journey-stop]", step);
    gsap.set(stops, { autoAlpha: 0, scale: 0.6 });
    tl.to(stops, { autoAlpha: 1, scale: 1, duration: 0.35, ease: "back.out(2)" }, "-=0.1");
    tl.to({}, { duration: 0.35 });
  });
}
