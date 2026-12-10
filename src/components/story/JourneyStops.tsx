"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, type CSSProperties } from "react";
import { useUi } from "@/i18n/client";

export interface StopChapter {
  href: string;
  title: string;
  kandaName: string;
  cover: { src: string; style: CSSProperties };
}

export interface PanelStop {
  id: string;
  place: string;
  event: string;
  chapters: StopChapter[];
}

/**
 * Makes the places on the journey map selectable. The map itself is drawn
 * on the server; its stops carry `data-journey-stop-id`. Choosing one opens
 * a panel listing the chapters that happen there.
 */
export function JourneyStops({ stops }: { stops: PanelStop[] }) {
  const t = useUi();
  const [selected, setSelected] = useState<string | null>(null);
  const stop = stops.find((s) => s.id === selected);

  useEffect(() => {
    const section = document.getElementById("journey");
    if (!section) return;
    const pick = (target: EventTarget | null, byKeyboard: boolean) => {
      const el = target instanceof Element ? target.closest<SVGGElement>("[data-journey-stop-id]") : null;
      if (!el) return false;
      // A stop the scroll has not drawn yet cannot be tapped, only reached by keyboard.
      if (!byKeyboard && Number(getComputedStyle(el).opacity) < 0.5) return false;
      const id = el.dataset.journeyStopId ?? null;
      setSelected((s) => (s === id ? null : id));
      return true;
    };
    const onClick = (e: MouseEvent) => pick(e.target, false);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return setSelected(null);
      if ((e.key === "Enter" || e.key === " ") && pick(e.target, true)) e.preventDefault();
    };
    section.addEventListener("click", onClick);
    section.addEventListener("keydown", onKey);
    return () => {
      section.removeEventListener("click", onClick);
      section.removeEventListener("keydown", onKey);
    };
  }, []);

  // Mark the chosen stop on the map, and let the column make room for the panel.
  useEffect(() => {
    const section = document.getElementById("journey");
    section?.querySelectorAll<SVGGElement>("[data-journey-stop-id]").forEach((el) => {
      const on = el.dataset.journeyStopId === selected;
      el.toggleAttribute("data-selected", on);
      el.setAttribute("aria-pressed", String(on));
    });
    section?.toggleAttribute("data-journey-open", selected !== null);
  }, [selected]);

  return (
    <div
      aria-live="polite"
      className="absolute inset-x-3 bottom-3 z-20 md:static md:mt-8 md:max-w-sm"
    >
      {stop ? (
        <div className="rounded-2xl border border-gold/25 bg-night/92 p-5 text-left shadow-[0_20px_60px_-20px_rgb(0_0_0/0.8)] backdrop-blur-xl md:bg-night-soft/80">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="label text-gold">{stop.event}</p>
              <h3 className="mt-1 font-display text-3xl">{t.journey.at(stop.place)}</h3>
            </div>
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label={t.journey.close}
              className="-mt-1 -mr-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-bone-soft/20 hover:border-gold hover:text-gold"
            >
              <svg viewBox="0 0 12 12" className="h-3 w-3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" aria-hidden="true">
                <path d="M2 2l8 8M10 2l-8 8" />
              </svg>
            </button>
          </div>
          <ol className="mt-4 max-h-[38svh] space-y-2 overflow-y-auto overscroll-contain pr-1 md:max-h-[42svh]">
            {stop.chapters.map((c) => (
              <li key={c.href}>
                <Link href={c.href} className="group flex items-center gap-4 rounded-xl p-1.5 transition-colors hover:bg-bone-soft/5">
                  <span className="relative block h-12 w-16 shrink-0 overflow-hidden rounded-lg bg-night">
                    <Image src={c.cover.src} alt="" fill sizes="128px" className="object-cover" style={c.cover.style} />
                  </span>
                  <span className="min-w-0">
                    <span className="label block truncate opacity-60">{c.kandaName}</span>
                    <span className="block truncate font-display text-lg leading-snug transition-colors group-hover:text-gold">{c.title}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      ) : (
        <p className="label mx-auto w-max max-w-full rounded-full border border-bone-soft/15 bg-night/80 px-4 py-2 text-center opacity-80 backdrop-blur md:mx-0 md:border-0 md:bg-transparent md:p-0 md:text-left md:opacity-60">
          {t.journey.hint}
        </p>
      )}
    </div>
  );
}
