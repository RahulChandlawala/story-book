import Image from "next/image";
import Link from "next/link";
import { library } from "@/i18n/server";
import { cropStyle } from "@/lib/crop";
import type { Character, CharacterSide } from "@/types/content";

/** Each camp has its own accent, so the sides read at a glance. */
export const SIDE_ACCENT: Record<CharacterSide, { text: string; ring: string }> = {
  ayodhya: { text: "text-gold", ring: "ring-gold/60" },
  allies: { text: "text-ash", ring: "ring-ash/60" },
  lanka: { text: "text-kumkum", ring: "ring-kumkum/60" },
};

/** The arch frame's width / height. */
export const FRAME = 3 / 4;

function Portrait({ c, href }: { c: Character; href: string }) {
  const accent = SIDE_ACCENT[c.side];
  return (
    <li data-anim="arch" data-reveal className="group w-[calc(50%-0.625rem)] text-center sm:w-40 lg:w-[8.5rem]">
      <Link href={href} className="block outline-offset-8">
        <div
          data-arch-frame
          className={`relative mx-auto aspect-[3/4] w-full overflow-hidden bg-night-soft ring-1 ring-offset-4 ring-offset-bone ${accent.ring}`}
          style={{ borderRadius: "999px 999px 0 0" }}
        >
          <div data-arch-image className="absolute inset-0">
            <div className="absolute inset-0 transition-transform duration-[1.2s] ease-[var(--ease-gallery)] group-hover:scale-[1.08]">
              <div style={cropStyle(c, FRAME)}>
                {/* The name below labels the link; the crop itself is decorative. */}
                <Image
                  src={c.painting.src}
                  alt=""
                  fill
                  // Zoomed crops need a far larger source than the card itself.
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
        <div data-arch-text>
          <p className="mt-4 font-display text-xl transition-opacity group-hover:opacity-70 sm:text-2xl">{c.name}</p>
          <p lang={c.alt.lang} className={`font-sanskrit ${accent.text}`}>
            {c.alt.text}
          </p>
          <p className="label mt-1 opacity-60">{c.role}</p>
        </div>
      </Link>
    </li>
  );
}

/**
 * Who's who, cropped straight from the paintings and sorted into the three
 * camps of the story: Rama's family, his allies, and Lanka.
 */
export async function Characters() {
  const { ui: t, href, characters, sides } = await library();
  return (
    <section id="epic" aria-labelledby="characters-title" className="ground-bone py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <h2 id="characters-title" className="text-center font-display leading-none">
          <span className="block text-2xl italic">{t.characters.before}</span>{" "}
          <span data-anim="drift" data-drift="3" data-split="chars" data-reveal className="block text-[clamp(3rem,10vw,8rem)] uppercase">
            {t.characters.title}
          </span>
        </h2>

        {sides.map((side) => {
          const cast = characters.filter((c) => c.side === side.id);
          return (
            <section key={side.id} aria-labelledby={`side-${side.id}`} className="mt-20 first-of-type:mt-16">
              <div className="flex items-center gap-5">
                <h3 id={`side-${side.id}`} className="shrink-0 font-display text-3xl italic sm:text-4xl">
                  {side.title}
                </h3>
                <span lang={side.alt.lang} className={`shrink-0 font-sanskrit text-xl ${SIDE_ACCENT[side.id].text}`}>
                  {side.alt.text}
                </span>
                <div aria-hidden="true" data-anim="rule" className="h-px flex-1 bg-ink/30" />
                <span className="label shrink-0 opacity-50">{String(cast.length).padStart(2, "0")}</span>
              </div>
              <ul className="mt-10 flex flex-wrap justify-center gap-x-5 gap-y-12">
                {cast.map((c) => (
                  <Portrait key={c.id} c={c} href={href(`/characters/${c.slug}`)} />
                ))}
              </ul>
            </section>
          );
        })}

        <p className="mt-20 text-center">
          <Link href={href("/characters")} className="label border-b border-current pb-1 hover:opacity-60">
            {t.family.see} →
          </Link>
        </p>
      </div>
    </section>
  );
}
