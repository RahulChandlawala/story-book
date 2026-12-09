"use client";

import { useEffect, useSyncExternalStore } from "react";
import { setMood, start, stop, type Mood as MoodName } from "./engine";

/**
 * The reader's sound choice. Off by default, and remembered. Browsers only
 * allow audio after a gesture, so a saved "on" starts at the first tap.
 */

const KEY = "ramayana:sound";
const EVENT = "ramayana:sound";

let blockedFallback = false;

function snapshot(): boolean {
  try {
    return window.localStorage.getItem(KEY) === "on";
  } catch {
    return blockedFallback;
  }
}

function subscribe(onChange: () => void) {
  window.addEventListener(EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

function save(on: boolean) {
  blockedFallback = on;
  try {
    window.localStorage.setItem(KEY, on ? "on" : "off");
  } catch {
    // Not remembered, but still honoured for this visit.
  }
  window.dispatchEvent(new Event(EVENT));
}

/** Whether the reader wants sound; false during server rendering. */
export function useSoundOn(): boolean {
  return useSyncExternalStore(subscribe, snapshot, () => false);
}

export function toggleSound() {
  const next = !snapshot();
  save(next);
  if (next) void start();
  else void stop();
}

interface SoundToggleProps {
  on: string;
  off: string;
  className?: string;
}

/** The speaker button for the header. */
export function SoundToggle({ on: onLabel, off: offLabel, className = "" }: SoundToggleProps) {
  const on = useSoundOn();

  // Sound saved as "on" begins at the first gesture on a new page load.
  useEffect(() => {
    if (!on) return;
    const begin = () => void start();
    window.addEventListener("pointerdown", begin, { once: true });
    window.addEventListener("keydown", begin, { once: true });
    return () => {
      window.removeEventListener("pointerdown", begin);
      window.removeEventListener("keydown", begin);
    };
  }, [on]);

  // Pause while the tab is in the background.
  useEffect(() => {
    if (!on) return;
    const onVisibility = () => void (document.hidden ? stop() : start());
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, [on]);

  return (
    <button
      type="button"
      onClick={toggleSound}
      aria-pressed={on}
      aria-label={on ? onLabel : offLabel}
      title={on ? onLabel : offLabel}
      className={`flex h-9 w-9 items-center justify-center rounded-full transition-colors hover:text-gold ${className}`}
    >
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5H4z" />
        {on ? (
          <>
            <path d="M15.5 9a4 4 0 0 1 0 6" />
            <path d="M18 6.5a7.5 7.5 0 0 1 0 11" />
          </>
        ) : (
          <path d="M16 9.5l4 5M20 9.5l-4 5" />
        )}
      </svg>
    </button>
  );
}

/** Sets the mood of the sound for as long as this page is shown. */
export function Mood({ name }: { name: MoodName }) {
  useEffect(() => {
    setMood(name);
    return () => setMood("home");
  }, [name]);
  return null;
}

/**
 * On the home page: follows whichever kanda scene crosses the middle of the
 * screen. Scenes declare their mood with `data-mood`.
 */
export function SceneMoods() {
  useEffect(() => {
    const scenes = document.querySelectorAll<HTMLElement>("[data-scene][data-mood]");
    let current: MoodName = "home";
    const observer = new IntersectionObserver(
      (entries) => {
        // Leaving scenes first, so an entering scene in the same batch has the last word.
        const sorted = [...entries].sort((a, b) => Number(a.isIntersecting) - Number(b.isIntersecting));
        for (const entry of sorted) {
          const slug = (entry.target as HTMLElement).dataset.mood as MoodName | undefined;
          if (!slug) continue;
          if (entry.isIntersecting) current = slug;
          else if (current === slug) current = "home";
        }
        setMood(current);
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    scenes.forEach((scene) => observer.observe(scene));
    return () => {
      observer.disconnect();
      setMood("home");
    };
  }, []);
  return null;
}
