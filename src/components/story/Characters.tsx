import Image from "next/image";
import type { CSSProperties } from "react";
import { characterSides, characters } from "@/content/characters";
import type { Character, CharacterSide } from "@/types/content";

/** Each camp has its own accent, so the sides read at a glance. */
const ACCENT: Record<CharacterSide, { text: string; ring: string }> = {
  ayodhya: { text: "text-gold", ring: "ring-gold/60" },
  allies: { text: "text-ash", ring: "ring-ash/60" },
  lanka: { text: "text-kumkum", ring: "ring-kumkum/60" },
};

/** The arch frame's width / height. */
const FRAME = 3 / 4;

/**
 * Lay the whole painting out at its own shape, covering the frame, then zoom
 * about the face and slide that face to the centre of the arch. Working on
 * the full painting (rather than an object-cover crop) keeps faces near the
 * edges of wide paintings reachable.
 */
function cropStyle({ painting, focus, zoom }: Character): CSSProperties {
  const ratio = painting.width / painting.height;
  const w = ratio > FRAME ? ratio / FRAME : 1;
  const h = ratio > FRAME ? 1 : FRAME / ratio;
  // The face, in frame units, before any transform.
  const fx = (1 - w) / 2 + focus.x * w;
  const fy = (1 - h) / 2 + focus.y * h;
  return {
    position: "absolute",
    width: `${w * 100}%`,
    height: `${h * 100}%`,
    left: `${((1 - w) / 2) * 100}%`,
    top: `${((1 - h) / 2) * 100}%`,
    transformOrigin: `${focus.x * 100}% ${focus.y * 100}%`,
    scale: String(zoom),
    translate: `${((0.5 - fx) / w) * 100}% ${((0.5 - fy) / h) * 100}%`,
  };
}

function Portrait({ c }: { c: Character }) {
  const accent = ACCENT[c.side];
  return (
    <li data-anim="rise" data-reveal className="group w-[calc(50%-0.625rem)] text-center sm:w-40 lg:w-[8.5rem]">
      <div
        className={`relative mx-auto aspect-[3/4] w-full overflow-hidden bg-night-soft ring-1 ring-offset-4 ring-offset-bone ${accent.ring}`}
        style={{ borderRadius: "999px 999px 0 0" }}
      >
        <div className="absolute inset-0 transition-transform duration-[1.2s] ease-[var(--ease-gallery)] group-hover:scale-[1.08]">
          <div style={cropStyle(c)}>
            <Image
              src={c.painting.src}
              alt={`${c.name}, from ${c.painting.title} by ${c.painting.artist}`}
              fill
              // Zoomed crops need a far larger source than the card itself.
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
      <p className="mt-4 font-display text-xl sm:text-2xl">{c.name}</p>
      <p lang="sa" className={`font-sanskrit ${accent.text}`}>
        {c.devanagari}
      </p>
      <p className="label mt-1 opacity-60">{c.role}</p>
    </li>
  );
}

/**
 * Who's who, cropped straight from the paintings and sorted into the three
 * camps of the story: Rama's family, his allies, and Lanka.
 */
export function Characters() {
  return (
    <section id="epic" aria-labelledby="characters-title" className="ground-bone py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <h2 id="characters-title" className="text-center font-display leading-none">
          <span className="block text-2xl italic">the</span>
          <span data-anim="drift" data-drift="3" className="block text-[clamp(3rem,10vw,8rem)] uppercase">
            Characters
          </span>
        </h2>

        {characterSides.map((side) => {
          const cast = characters.filter((c) => c.side === side.id);
          return (
            <section key={side.id} aria-labelledby={`side-${side.id}`} className="mt-20 first-of-type:mt-16">
              <div className="flex items-center gap-5">
                <h3 id={`side-${side.id}`} className="shrink-0 font-display text-3xl italic sm:text-4xl">
                  {side.title}
                </h3>
                <span lang="sa" className={`shrink-0 font-sanskrit text-xl ${ACCENT[side.id].text}`}>
                  {side.devanagari}
                </span>
                <div aria-hidden="true" data-anim="rule" className="h-px flex-1 bg-ink/30" />
                <span className="label shrink-0 opacity-50">{String(cast.length).padStart(2, "0")}</span>
              </div>
              <ul className="mt-10 flex flex-wrap justify-center gap-x-5 gap-y-12">
                {cast.map((c) => (
                  <Portrait key={c.name} c={c} />
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </section>
  );
}
