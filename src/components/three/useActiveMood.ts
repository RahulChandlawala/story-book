"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { isMoodName, type MoodName } from "./moods";

/**
 * The mood of whichever `[data-mood]` section crosses the middle of the
 * screen, or null over sections without one (the light, bone pages).
 */
export function useActiveMood(): MoodName | null {
  const pathname = usePathname();
  const [mood, setMood] = useState<MoodName | null>(null);

  useEffect(() => {
    const live = new Set<HTMLElement>();
    const watched = new WeakSet<Element>();

    const pick = () => {
      let found: MoodName | null = null;
      for (const el of live) {
        if (!el.isConnected) live.delete(el);
        else if (isMoodName(el.dataset.mood)) found = el.dataset.mood;
      }
      setMood(found);
    };

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const el = entry.target as HTMLElement;
          if (entry.isIntersecting) live.add(el);
          else live.delete(el);
        }
        pick();
      },
      { rootMargin: "-48% 0px -48% 0px" },
    );

    // Pick up sections that stream in or mount after navigation.
    let queued = 0;
    const scan = () => {
      queued = 0;
      document.querySelectorAll("[data-mood]").forEach((el) => {
        if (watched.has(el)) return;
        watched.add(el);
        io.observe(el);
      });
    };
    const mo = new MutationObserver(() => {
      queued ||= requestAnimationFrame(scan);
    });
    scan();
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      cancelAnimationFrame(queued);
      mo.disconnect();
      io.disconnect();
    };
  }, [pathname]);

  return mood;
}
