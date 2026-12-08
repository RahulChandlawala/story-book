"use client";

import Lenis from "lenis";
import { useEffect } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { MOTION_OK } from "@/lib/animation/motion";

let lenis: Lenis | null = null;

/** The live smooth-scroll instance, or null when motion is reduced. */
export function getLenis(): Lenis | null {
  return lenis;
}

/**
 * Glide to an in-page anchor such as "/#journey" or "#kanda-bala".
 * Returns false when the target is not on this page, so the caller can let
 * the browser navigate normally.
 */
export function scrollToHash(href: string): boolean {
  const [path, hash] = href.split("#");
  if (!hash || (path && path !== window.location.pathname)) return false;
  const target = document.getElementById(hash);
  if (!target) return false;
  if (lenis) lenis.scrollTo(target, { duration: 1.6 });
  else target.scrollIntoView();
  history.replaceState(null, "", `#${hash}`);
  return true;
}

/**
 * Eased, inertial scrolling driven by GSAP's ticker, so every ScrollTrigger
 * scene moves in step with it. Native scrolling stays underneath, so CSS
 * sticky scenes keep working. Skipped entirely under reduced motion.
 */
export function SmoothScroll() {
  useEffect(() => {
    if (!window.matchMedia(MOTION_OK).matches) return;

    const instance = new Lenis({ lerp: 0.085, wheelMultiplier: 0.9, anchors: { duration: 1.6 } });
    lenis = instance;
    instance.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => instance.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      instance.destroy();
      lenis = null;
    };
  }, []);

  return null;
}
