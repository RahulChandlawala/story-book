"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import { MOTION_REDUCED } from "@/lib/animation/motion";
import { gsap } from "@/lib/gsap";

type Navigate = (href: string) => void;

/** Set while the curtain is mounted, so code outside a link can use it too. */
let withCurtain: Navigate | null = null;

/** Navigates behind the curtain when it is available, otherwise directly. */
export function curtainNavigate(href: string, fallback: Navigate) {
  (withCurtain ?? fallback)(href);
}

/** How long to wait for a page before lifting the curtain regardless. */
const SAFETY_MS = 5000;

/** The one curtain on the page and whether it is down. */
const state = {
  panel: null as HTMLDivElement | null,
  mark: null as HTMLDivElement | null,
  covered: false,
  safety: 0,
};

function lift() {
  const { panel, mark } = state;
  if (!panel || !state.covered) return;
  state.covered = false;
  window.clearTimeout(state.safety);
  gsap
    .timeline()
    .to(mark, { autoAlpha: 0, y: -16, duration: 0.35, ease: "power2.in" })
    .to(panel, { clipPath: "inset(0% 0% 100% 0%)", duration: 0.85, ease: "expo.inOut" }, 0.15)
    .set(panel, { visibility: "hidden" });
}

/**
 * A page turn between routes. Clicking an internal link draws an ink panel up
 * over the page, navigates beneath it, and lifts it once the new page is in.
 * Back and forward, same-page links, modified clicks and reduced motion all
 * skip it and navigate as usual.
 */
export function PageCurtain() {
  const router = useRouter();
  const pathname = usePathname();
  const panel = useRef<HTMLDivElement>(null);
  const mark = useRef<HTMLDivElement>(null);

  // Lift the curtain once the new route has rendered.
  useEffect(() => {
    if (!state.covered) return;
    const frame = requestAnimationFrame(lift);
    return () => cancelAnimationFrame(frame);
  }, [pathname]);

  useEffect(() => {
    state.panel = panel.current;
    state.mark = mark.current;

    const cover: Navigate = (href) => {
      const el = state.panel;
      if (!el || state.covered || window.matchMedia(MOTION_REDUCED).matches) {
        router.push(href);
        return;
      }
      state.covered = true;
      window.clearTimeout(state.safety);
      state.safety = window.setTimeout(lift, SAFETY_MS);
      gsap
        .timeline()
        .set(el, { visibility: "visible", clipPath: "inset(100% 0% 0% 0%)" })
        .to(el, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.75, ease: "expo.inOut" })
        .fromTo(state.mark, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.6, ease: "expo.out" }, 0.4)
        .add(() => router.push(href), 0.75);
    };

    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = e.target instanceof Element ? e.target.closest("a") : null;
      if (!(link instanceof HTMLAnchorElement)) return;
      if ((link.target && link.target !== "_self") || link.hasAttribute("download")) return;
      // The language switch is a full page load into another root layout.
      if (link.hasAttribute("hreflang")) return;
      const url = new URL(link.href, window.location.href);
      if (url.origin !== window.location.origin || url.pathname === window.location.pathname) return;
      if (window.matchMedia(MOTION_REDUCED).matches) return;
      // Runs before Next's Link handler, which then sees the click as handled.
      e.preventDefault();
      cover(url.pathname + url.search + url.hash);
    };

    withCurtain = cover;
    document.addEventListener("click", onClick, true);
    return () => {
      withCurtain = null;
      document.removeEventListener("click", onClick, true);
    };
  }, [router]);

  return (
    <div
      ref={panel}
      aria-hidden="true"
      className="invisible fixed inset-0 z-[60] flex items-center justify-center bg-night"
      style={{ clipPath: "inset(100% 0% 0% 0%)" }}
    >
      <div className="absolute inset-x-0 top-0 h-px bg-gold/60" />
      <div ref={mark} className="invisible flex flex-col items-center gap-4">
        <span lang="sa" className="font-sanskrit text-4xl text-gold">
          रामायण
        </span>
        <span className="h-px w-16 bg-gold/50" />
      </div>
    </div>
  );
}
