import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { chapterHref, coverStyle } from "@/components/chapter/ChapterParts";
import { FRAME, SIDE_ACCENT } from "@/components/story/Characters";
import { JsonLd, absolute, ramayana } from "@/components/seo/JsonLd";
import { appearancesOf } from "@/content/chapters";
import { characterSides, characterSlug, characters, getCharacter } from "@/content/characters";
import { kandas } from "@/content/kandas";
import { cropStyle } from "@/lib/crop";
import { AnimationDirector } from "@/lib/animation/AnimationDirector";

export function generateStaticParams() {
  return characters.map((c) => ({ slug: characterSlug(c.name) }));
}

export async function generateMetadata({ params }: PageProps<"/characters/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const character = getCharacter(slug);
  if (!character) return {};
  return {
    title: character.name,
    description: character.about,
    alternates: { canonical: `/characters/${slug}` },
    openGraph: {
      type: "profile",
      url: `/characters/${slug}`,
      title: `${character.name}: ${character.role}`,
      description: character.about,
      images: [
        { url: character.painting.src, width: character.painting.width, height: character.painting.height, alt: character.painting.alt },
      ],
    },
  };
}

/** One character: their portrait, who they are, and every chapter they appear in. */
export default function CharacterPage({ params }: PageProps<"/characters/[slug]">) {
  return (
    <Suspense fallback={<div className="ground-bone min-h-dvh" />}>
      <CharacterContent params={params} />
    </Suspense>
  );
}

type Params = PageProps<"/characters/[slug]">["params"];

async function CharacterContent({ params }: { params: Params }) {
  const { slug } = await params;
  const character = getCharacter(slug);
  if (!character) notFound();

  const accent = SIDE_ACCENT[character.side];
  const side = characterSides.find((s) => s.id === character.side);
  const appearances = appearancesOf(character.name);
  // Group by kanda, keeping the reading order.
  const byKanda = kandas
    .map((k) => ({ kanda: k, chapters: appearances.filter((c) => c.kanda === k.slug) }))
    .filter((g) => g.chapters.length > 0);

  const i = characters.indexOf(character);
  const prev = characters[(i - 1 + characters.length) % characters.length];
  const next = characters[(i + 1) % characters.length];

  return (
    <article className="ground-bone min-h-dvh pt-[calc(var(--header-h)+4rem)] pb-28">
      <JsonLd
        data={{
          "@type": "ProfilePage",
          url: absolute(`/characters/${slug}`),
          mainEntity: {
            "@type": "Person",
            name: character.name,
            alternateName: character.devanagari,
            description: character.about,
            image: absolute(character.painting.src),
            subjectOf: ramayana,
          },
        }}
      />
      <div className="mx-auto max-w-6xl px-6">
        <Link href="/#epic" className="label border-b border-current pb-1 hover:opacity-60">
          All characters
        </Link>

        <header className="mt-14 grid items-center gap-12 md:grid-cols-[minmax(0,20rem)_1fr] md:gap-16">
          <div data-anim="arch" data-reveal className="mx-auto w-56 sm:w-64 md:w-full">
            <div
              data-arch-frame
              className={`relative aspect-[3/4] w-full overflow-hidden bg-night-soft ring-1 ring-offset-8 ring-offset-bone ${accent.ring}`}
              style={{ borderRadius: "999px 999px 0 0" }}
            >
              <div data-arch-image className="absolute inset-0">
                <div style={cropStyle(character, FRAME)}>
                  <Image
                    src={character.painting.src}
                    alt={`${character.name}, from ${character.painting.title}`}
                    fill
                    preload
                    fetchPriority="high"
                    sizes="(min-width: 768px) 80vw, 160vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
            <p className="label mt-4 text-center opacity-60">
              From <span className="italic normal-case">{character.painting.title}</span>
            </p>
          </div>

          <div className="text-center md:text-left">
            <p className={`label ${accent.text}`}>{side?.title}</p>
            <h1 className="mt-4 font-display text-[clamp(3.5rem,10vw,8rem)] leading-[0.85]">
              <span data-split="chars" data-reveal className="inline-block">
                {character.name}
              </span>
            </h1>
            <p lang="sa" className={`mt-4 font-sanskrit text-3xl ${accent.text}`}>
              {character.devanagari}
            </p>
            <p className="mt-2 font-display text-xl italic opacity-70">{character.role}</p>
            <p className="mx-auto mt-8 max-w-md text-sm leading-relaxed md:mx-0">{character.about}</p>
          </div>
        </header>

        <section aria-labelledby="appears-title" className="mt-28">
          <div className="flex items-end justify-between gap-6 border-b border-current/20 pb-4">
            <h2 id="appears-title" data-split="words" data-reveal className="font-display text-4xl italic">
              Appears in
            </h2>
            <span className="label opacity-60">
              {appearances.length} {appearances.length === 1 ? "chapter" : "chapters"}
            </span>
          </div>

          {byKanda.map(({ kanda, chapters }) => (
            <div key={kanda.slug} className="mt-12">
              <Link href={`/kandas/${kanda.slug}`} className="label inline-flex items-baseline gap-3 hover:opacity-60">
                <span className="opacity-50">{String(kanda.order).padStart(2, "0")}</span>
                {kanda.name}
              </Link>
              <ol className="mt-5 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
                {chapters.map((chapter) => (
                  <li key={chapter.slug} data-anim="rise" data-reveal>
                    <Link href={chapterHref(chapter.kanda, chapter.slug)} className="group block">
                      <div className="relative aspect-[16/10] overflow-hidden bg-night">
                        <Image
                          src={chapter.cover.painting.src}
                          alt=""
                          fill
                          sizes="(min-width: 1024px) 352px, (min-width: 640px) 50vw, 100vw"
                          className="object-cover transition-transform duration-[1.4s] ease-[var(--ease-gallery)] group-hover:scale-[1.05]"
                          style={coverStyle(chapter.cover)}
                        />
                      </div>
                      <h3 className="mt-4 font-display text-2xl transition-transform duration-500 ease-[var(--ease-gallery)] group-hover:translate-x-2">
                        {chapter.title}
                      </h3>
                      <p className="mt-1 font-display text-base italic opacity-70">{chapter.summary}</p>
                    </Link>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </section>

        <nav aria-label="More characters" className="mt-28 flex items-center justify-between gap-6 border-t border-current/20 pt-6">
          <Link href={`/characters/${characterSlug(prev.name)}`} className="label border-b border-current pb-1 hover:opacity-60">
            ← {prev.name}
          </Link>
          <Link href={`/characters/${characterSlug(next.name)}`} className="label border-b border-current pb-1 hover:opacity-60">
            {next.name} →
          </Link>
        </nav>
      </div>
      <AnimationDirector />
    </article>
  );
}
