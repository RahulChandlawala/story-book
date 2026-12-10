"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { Tie, TieKind } from "@/content/relations";
import { useUi } from "@/i18n/client";
import type { CharacterSide } from "@/types/content";

export interface MapNode {
  id: string;
  name: string;
  href: string;
  side: CharacterSide;
  src: string;
  crop: CSSProperties;
  x: number;
  y: number;
}

const RING: Record<CharacterSide, string> = {
  ayodhya: "ring-gold/70",
  allies: "ring-ash/70",
  lanka: "ring-kumkum/70",
};

/** Line styles per kind of tie; dashes stay crisp at any size. */
const STROKE: Record<TieKind, { color: string; dash?: string; width: number }> = {
  family: { color: "var(--color-gold)", width: 1.6 },
  bond: { color: "var(--color-bone-soft)", dash: "5 5", width: 1.2 },
  conflict: { color: "var(--color-kumkum)", dash: "1 6", width: 2 },
};

/** A tie's line: a gentle arc, so lines curve past the people between. */
function arc(a: MapNode, b: MapNode, bend = 0.12) {
  const cx = (a.x + b.x) / 2 - (b.y - a.y) * bend;
  const cy = (a.y + b.y) / 2 + (b.x - a.x) * bend;
  /** A point `t` of the way along, from `a`. */
  const at = (t: number) => ({
    x: (1 - t) ** 2 * a.x + 2 * (1 - t) * t * cx + t ** 2 * b.x,
    y: (1 - t) ** 2 * a.y + 2 * (1 - t) * t * cy + t ** 2 * b.y,
  });
  return { d: `M${a.x} ${a.y} Q${cx} ${cy} ${b.x} ${b.y}`, at };
}

export const DOT: Record<TieKind, string> = {
  family: "bg-gold",
  bond: "bg-bone-soft/80",
  conflict: "bg-kumkum",
};

/**
 * The characters as portraits, joined by their ties. Pointing at someone
 * previews their ties; choosing them keeps the view and lists the ties in
 * words below, which is also what screen readers get.
 */
export function FamilyMap({ nodes, ties }: { nodes: MapNode[]; ties: Tie[] }) {
  const t = useUi();
  const [selected, setSelected] = useState<string | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);
  const [shown, setShown] = useState(false);
  // True only while the map first draws itself in: the stagger is for that alone.
  const [intro, setIntro] = useState(true);
  const mapRef = useRef<HTMLDivElement>(null);
  const byId = new Map(nodes.map((n) => [n.id, n]));
  const active = hovered ?? selected;

  // Draw the map in when it comes into view.
  useEffect(() => {
    const el = mapRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setShown(true);
        window.setTimeout(() => setIntro(false), 2000);
        observer.disconnect();
      }
    }, { threshold: 0.2 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setSelected(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const touching = (tie: Tie) => tie.a === active || tie.b === active;
  const neighbours = new Set(ties.filter(touching).flatMap((tie) => [tie.a, tie.b]));
  const chosen = selected ? byId.get(selected) : undefined;
  const chosenTies = selected
    ? ties
        .filter((tie) => tie.a === selected || tie.b === selected)
        .map((tie) => {
          const other = tie.a === selected ? tie.b : tie.a;
          return { tie, other: byId.get(other), label: t.family.relations[tie.a === selected ? tie.bIs : tie.aIs] };
        })
    : [];

  return (
    <div>
      <ul className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3" aria-hidden="true">
        {(["family", "bond", "conflict"] as const).map((kind) => (
          <li key={kind} className="label flex items-center gap-3 opacity-80">
            <svg width="36" height="6" className="overflow-visible">
              <line
                x1="0"
                y1="3"
                x2="36"
                y2="3"
                stroke={STROKE[kind].color}
                strokeWidth={STROKE[kind].width + 0.4}
                strokeDasharray={STROKE[kind].dash}
                strokeLinecap="round"
              />
            </svg>
            {t.family.legend[kind]}
          </li>
        ))}
      </ul>

      <div
        ref={mapRef}
        role="group"
        aria-label={t.family.mapLabel}
        onClick={(e) => e.target === e.currentTarget && setSelected(null)}
        className="relative mx-auto mt-10 aspect-[4/5] w-full max-w-6xl sm:aspect-[10/7]"
        style={{ "--node": "clamp(2.75rem, 7vw, 5.5rem)" } as CSSProperties}
      >
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full overflow-visible">
          {ties.map((tie, i) => {
            const a = byId.get(tie.a);
            const b = byId.get(tie.b);
            if (!a || !b) return null;
            const style = STROKE[tie.kind];
            const on = active !== null && touching(tie);
            const opacity = !shown ? 0 : active === null ? (tie.kind === "bond" ? 0.4 : 0.55) : on ? 1 : 0.06;
            return (
              <path
                key={`${tie.a}-${tie.b}`}
                d={arc(a, b, tie.bend).d}
                fill="none"
                stroke={style.color}
                strokeWidth={on ? style.width + 1 : style.width}
                strokeDasharray={style.dash}
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
                style={{ opacity, transition: "opacity .6s ease, stroke-width .3s", transitionDelay: intro ? `${300 + i * 25}ms` : "0ms" }}
              />
            );
          })}
        </svg>

        {/* The other person's relation, placed along each active line. */}
        {active &&
          ties.filter(touching).map((tie) => {
            const a = byId.get(tie.a);
            const b = byId.get(tie.b);
            if (!a || !b) return null;
            const label = t.family.relations[tie.a === active ? tie.bIs : tie.aIs];
            // Most of the way towards the other person, so labels do not pile up.
            const { x, y } = arc(a, b, tie.bend).at(tie.a === active ? 0.6 : 0.4);
            return (
              <span
                key={`label-${tie.a}-${tie.b}`}
                aria-hidden="true"
                className="pointer-events-none absolute z-20 -translate-x-1/2 -translate-y-1/2 rounded-full border border-gold/30 bg-night/90 px-2.5 py-1 text-[0.7rem] whitespace-nowrap text-bone-soft shadow-lg sm:text-xs"
                style={{ left: `${x}%`, top: `${y}%` }}
              >
                {label}
              </span>
            );
          })}

        {nodes.map((n, i) => {
          const dim = active !== null && !neighbours.has(n.id) && n.id !== active;
          const isActive = n.id === active;
          return (
            <button
              key={n.id}
              type="button"
              aria-pressed={selected === n.id}
              onClick={() => setSelected((s) => (s === n.id ? null : n.id))}
              onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(n.id)}
              onPointerLeave={() => setHovered(null)}
              onFocus={() => setHovered(n.id)}
              onBlur={() => setHovered(null)}
              className={`group absolute z-10 flex w-[var(--node)] -translate-x-1/2 -translate-y-1/2 flex-col items-center outline-offset-4 transition-[opacity,scale] duration-500 ease-[var(--ease-gallery)] ${
                shown ? "scale-100 opacity-100" : "scale-75 opacity-0"
              } ${dim ? "!opacity-25" : ""}`}
              style={{ left: `${n.x}%`, top: `${n.y}%`, transitionDelay: intro ? `${i * 35}ms` : "0ms" }}
            >
              <span
                className={`relative block aspect-square w-full overflow-hidden rounded-full bg-night-soft ring-1 ring-offset-2 ring-offset-night transition-[box-shadow,scale] duration-300 ${RING[n.side]} ${
                  isActive ? "scale-110 ring-2 !ring-gold" : "group-hover:scale-105"
                }`}
              >
                <span className="block" style={n.crop}>
                  <Image src={n.src} alt="" fill sizes="(min-width: 1024px) 40vw, 80vw" className="object-cover" />
                </span>
              </span>
              <span
                className={`mt-2 block text-center font-display text-xs leading-tight whitespace-nowrap transition-colors sm:text-base ${
                  isActive ? "text-gold" : "text-bone-soft"
                }`}
              >
                {n.name}
              </span>
            </button>
          );
        })}
      </div>

      <div aria-live="polite" className="mx-auto mt-12 max-w-2xl text-center">
        {chosen ? (
          <div>
            <h2 className="font-display text-3xl italic sm:text-4xl">{t.family.ties(chosen.name)}</h2>
            <ul className="mt-8 grid gap-x-8 gap-y-3 text-left sm:grid-cols-2">
              {chosenTies.map(({ tie, other, label }) =>
                other ? (
                  <li key={`${tie.a}-${tie.b}`} className="flex items-baseline gap-3 border-b border-bone-soft/10 pb-3">
                    <span aria-hidden="true" className={`h-2 w-2 shrink-0 translate-y-[-1px] rounded-full ${DOT[tie.kind]}`} />
                    <Link href={other.href} className="font-display text-lg hover:text-gold">
                      {other.name}
                    </Link>
                    <span className="label ml-auto text-right opacity-60">{label}</span>
                  </li>
                ) : null,
              )}
            </ul>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-6">
              <Link href={chosen.href} className="label border-b border-current pb-1 text-gold hover:opacity-70">
                {t.family.open(chosen.name)}
              </Link>
              <button type="button" onClick={() => setSelected(null)} className="label border-b border-current pb-1 opacity-70 hover:opacity-100">
                {t.family.clear}
              </button>
            </div>
          </div>
        ) : (
          <p className="label opacity-60">{t.family.choose}</p>
        )}
      </div>
    </div>
  );
}
