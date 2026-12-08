import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { chapterId } from "@/content/chapters";
import { library } from "@/i18n/server";
import { cropStyle } from "@/lib/crop";
import type { Chapter, Frame, Kanda, ReadingEntry } from "@/types/content";
import { ReadMark } from "./ProgressMarks";

const pad = (n: number) => String(n).padStart(2, "0");

/** A chapter's language-free path; pass it through the library's `href` for a link. */
export const chapterHref = (kanda: string, slug: string) => `/kandas/${kanda}/${slug}`;

/** A full-bleed view of a frame, for covers of unknown proportions. */
export function coverStyle({ focus, zoom }: Frame): CSSProperties {
  const at = `${focus.x * 100}% ${focus.y * 100}%`;
  return { objectPosition: at, transformOrigin: at, scale: String(zoom) };
}

/** Opening screen: the cover painting, the title, and who appears. */
export async function ChapterHero({ chapter, kanda, number }: { chapter: Chapter; kanda: Kanda; number: number }) {
  const { ui: t, href, characterById } = await library();
  const cast = chapter.cast.map(characterById).filter((c) => c !== undefined);

  return (
    <header data-cover data-mood={chapter.kanda} className="relative isolate flex min-h-svh flex-col justify-end overflow-hidden bg-night">
      <div data-cover-image className="absolute inset-0 -z-10 overflow-hidden">
        <Image
          src={chapter.cover.painting.src}
          alt={chapter.cover.painting.alt}
          fill
          preload
          fetchPriority="high"
          sizes="100vw"
          className="object-cover"
          style={coverStyle(chapter.cover)}
        />
      </div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-night via-night/45 to-night/20" />
      <div className="absolute inset-x-0 top-0 -z-10 h-40 bg-gradient-to-b from-night/75 to-transparent" />
      <div data-cover-shade aria-hidden="true" className="opacity-0 absolute inset-0 -z-10 bg-night" />

      <div data-cover-content className="mx-auto w-full max-w-6xl px-5 pt-[calc(var(--header-h)+3rem)] pb-14 sm:px-6 sm:pb-20">
        <nav data-anim="rise" data-reveal aria-label={t.chapter.breadcrumb} className="label flex flex-wrap items-center gap-2 opacity-80">
          <Link href={href(`/kandas/${kanda.slug}`)} className="hover:text-gold">
            {kanda.name}
          </Link>
          <span aria-hidden="true">/</span>
          <span>{t.chapter.of(number, kanda.chapters.length)}</span>
        </nav>

        <h1 data-split="words" data-split-delay="0.2" data-reveal className="mt-6 font-display text-[clamp(3rem,10vw,8.5rem)] leading-[0.88]">
          {chapter.title}
        </h1>
        <p data-anim="rise" data-reveal className="mt-5 max-w-xl font-display text-xl italic opacity-80 sm:text-2xl">
          {chapter.summary}
        </p>

        <div data-anim="rise" data-reveal className="mt-10 flex flex-wrap items-end justify-between gap-8">
          {cast.length > 0 && (
            <div>
              <p className="label opacity-60">{t.chapter.whosHere}</p>
              <ul className="mt-3 flex -space-x-2">
                {cast.map((c) => (
                  <li key={c.id} className="relative transition-transform duration-300 hover:z-10 hover:-translate-y-1">
                    <Link
                      href={href(`/characters/${c.slug}`)}
                      title={c.name}
                      className="relative block h-12 w-12 overflow-hidden rounded-full bg-night-soft ring-2 ring-night"
                    >
                      <div style={cropStyle(c, 1)}>
                        <Image src={c.painting.src} alt={c.name} fill sizes="25vw" className="object-cover" />
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
          <p className="label flex items-center gap-3 opacity-70">
            <span aria-hidden="true" className="block h-8 w-px animate-pulse bg-current motion-reduce:animate-none" />
            {t.chapter.scrollToRead(chapter.beats.length)}
          </p>
        </div>
      </div>
    </header>
  );
}

/** The other chapters of this kanda, as numbered stops with read ticks. */
export async function ChapterRail({ kanda, current }: { kanda: Kanda; current: string }) {
  const { ui: t, href, getChapter } = await library();
  return (
    <nav aria-label={t.chapter.railLabel(kanda.name)} className="border-y border-bone/15 bg-night">
      <ol className="mx-auto flex max-w-6xl overflow-x-auto px-5 sm:px-6">
        {kanda.chapters.map((c, i) => {
          const written = getChapter(kanda.slug, c.slug) !== undefined;
          const here = c.slug === current;
          const body = (
            <>
              <span className="label opacity-50">{pad(i + 1)}</span>
              <span className={`font-display text-lg whitespace-nowrap ${here ? "text-gold" : ""}`}>{c.title}</span>
              <ReadMark id={chapterId(kanda.slug, c.slug)} />
            </>
          );
          return (
            <li key={c.slug} className="shrink-0">
              {written && !here ? (
                <Link
                  href={href(chapterHref(kanda.slug, c.slug))}
                  className="flex items-baseline gap-3 px-4 py-4 transition-opacity hover:opacity-70"
                >
                  {body}
                </Link>
              ) : (
                <span aria-current={here ? "page" : undefined} className={`flex items-baseline gap-3 px-4 py-4 ${written ? "" : "opacity-40"}`}>
                  {body}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

/** Closing screen: a quiet ending, then the way onward and back. */
export async function ChapterEnd({
  chapter,
  kanda,
  prev,
  next,
}: {
  chapter: Chapter;
  kanda: Kanda;
  prev?: ReadingEntry;
  next?: ReadingEntry;
}) {
  const { ui: t, href, getChapter } = await library();
  const nextChapter = next?.available ? getChapter(next.kanda, next.slug) : undefined;

  return (
    <footer className="ground-bone py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div data-anim="rise" data-reveal className="text-center">
          <p className="label opacity-60">{t.chapter.end}</p>
          <p className="mt-4 font-display text-4xl italic sm:text-5xl">{chapter.title}</p>
          <div className="mt-4 flex justify-center">
            <ReadMark id={chapterId(chapter.kanda, chapter.slug)} />
          </div>
        </div>

        {next && (
          <div data-anim="rise" data-reveal className="mt-16">
            {nextChapter ? (
              <Link
                href={href(chapterHref(next.kanda, next.slug))}
                className="group relative block aspect-[16/9] overflow-hidden bg-night text-bone-soft sm:aspect-[21/9]"
              >
                <Image
                  src={nextChapter.cover.painting.src}
                  alt=""
                  fill
                  sizes="(min-width: 1152px) 1104px, 100vw"
                  className="object-cover transition-transform duration-[1.6s] ease-[var(--ease-gallery)] group-hover:scale-[1.04]"
                  style={coverStyle(nextChapter.cover)}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-night/85 via-night/25 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-6 p-6 sm:p-10">
                  <div>
                    <p className="label text-gold">
                      {t.chapter.next}
                      {next.kanda !== chapter.kanda ? ` · ${next.kandaName}` : ""}
                    </p>
                    <p className="mt-2 font-display text-[clamp(2rem,5vw,4rem)] leading-none">{next.title}</p>
                    <p className="mt-2 font-display text-lg italic opacity-80">{nextChapter.summary}</p>
                  </div>
                  <span aria-hidden="true" className="font-display text-5xl transition-transform duration-500 group-hover:translate-x-2">
                    →
                  </span>
                </div>
              </Link>
            ) : (
              <Link
                href={href(`/kandas/${next.kanda}`)}
                className="group block border border-ink/20 p-8 text-center transition-colors hover:border-ink/50 sm:p-12"
              >
                <p className="label opacity-60">{t.chapter.nextIn(next.kandaName)}</p>
                <p className="mt-3 font-display text-4xl">{next.title}</p>
                <p className="label mt-4 text-gold">{t.chapter.inPreparation}</p>
              </Link>
            )}
          </div>
        )}

        <div className="mt-10 flex flex-wrap items-center justify-between gap-6">
          {prev?.available ? (
            <Link href={href(chapterHref(prev.kanda, prev.slug))} className="label border-b border-current pb-1 hover:opacity-60">
              ← {prev.title}
            </Link>
          ) : (
            <span />
          )}
          <Link href={href(`/kandas/${kanda.slug}`)} className="label border-b border-current pb-1 hover:opacity-60">
            {t.chapter.allOf(kanda.name)}
          </Link>
        </div>
        <p className="label mt-10 text-center opacity-40">{t.chapter.tip}</p>
      </div>
    </footer>
  );
}
