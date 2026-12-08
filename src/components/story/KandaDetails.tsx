import Image from "next/image";
import Link from "next/link";
import { chapterHref } from "@/components/chapter/ChapterParts";
import { library } from "@/i18n/server";
import type { Kanda } from "@/types/content";

/**
 * What follows each painted scene: the kanda's arc as four beats on a line,
 * and everything longer folded away behind "Read the full story".
 */
export async function KandaDetails({ kanda, roman }: { kanda: Kanda; roman: string }) {
  const { ui: t, href, getChapter, getAdjacentKandas } = await library();
  const { next } = getAdjacentKandas(kanda.slug);
  const [enterMain, enterRest] = t.kanda.enter(kanda.short);
  const written = kanda.chapters.filter((c) => getChapter(kanda.slug, c.slug));
  const first = written[0];

  return (
    <section aria-label={t.kanda.inBrief(kanda.name)} className="ground-bone relative z-10 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <p data-anim="rise" data-reveal className="label opacity-60">
          {t.kanda.inFourMoments(roman)}
        </p>

        {/* The arc: four beats along a drawn line */}
        <div className="relative mt-10">
        <div aria-hidden="true" data-anim="rule" className="absolute top-[0.45rem] right-0 left-0 hidden h-px bg-ink/40 md:block" />
        <ol className="relative grid grid-cols-2 gap-y-10 md:grid-cols-4">
          {kanda.moments.map((m, i) => (
            <li key={m.id} data-anim="rise" data-reveal className="relative pr-6">
              <span aria-hidden="true" className="relative block h-[0.95rem] w-[0.95rem] rounded-full border border-ink bg-bone" />
              <span className="label mt-4 block opacity-50">{String(i + 1).padStart(2, "0")}</span>
              <span className="mt-1 block font-display text-xl leading-tight sm:text-2xl">{m.title}</span>
            </li>
          ))}
        </ol>
        </div>


        {/* The way in: a large, unmissable panel rather than a small link. */}
        <div data-anim="rise" data-reveal className="group relative mt-14 overflow-hidden bg-night text-bone-soft">
          <div className="grid items-stretch md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
            <div className="relative aspect-[16/9] overflow-hidden md:aspect-auto md:min-h-[17rem]">
              <Image
                src={kanda.painting.src}
                alt=""
                fill
                sizes="(min-width: 768px) 440px, 100vw"
                className="object-cover transition-transform duration-[1.6s] ease-[var(--ease-gallery)] group-hover:scale-[1.06]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-night/70 to-transparent md:bg-gradient-to-r md:from-transparent md:to-night" />
            </div>

            <div className="flex flex-col justify-center gap-5 p-7 sm:p-10">
              <p className="label text-gold">
                {t.kanda.numbered(roman)} · {written.length > 0 ? t.kanda.illustratedChapters(written.length) : t.kanda.chapterCount(kanda.chapters.length)}
              </p>
              <p className="font-display text-[clamp(2.2rem,5vw,3.75rem)] leading-[0.95]">
                {enterMain}
                <span className="font-display italic opacity-60">{enterRest}</span>
              </p>
              <p className="max-w-md font-display text-lg italic opacity-75">
                {written.length > 0 ? t.kanda.readAsStory : t.kanda.seeOverview}
              </p>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
                {/* The whole panel is this link's target area. */}
                <Link
                  href={href(`/kandas/${kanda.slug}`)}
                  className="label inline-flex items-center gap-3 rounded-full bg-gold px-6 py-3.5 text-night transition-colors after:absolute after:inset-0 after:content-[''] hover:bg-bone"
                >
                  {t.kanda.enterKanda}
                  <span aria-hidden="true" className="inline-block transition-transform duration-500 ease-[var(--ease-gallery)] group-hover:translate-x-1.5">
                    →
                  </span>
                </Link>
                {first ? (
                  <Link
                    href={href(chapterHref(kanda.slug, first.slug))}
                    className="label relative z-10 border-b border-current pb-1 opacity-80 hover:text-gold hover:opacity-100"
                  >
                    {t.kanda.beginWith(first.title)}
                  </Link>
                ) : null}
              </div>
            </div>
          </div>

          {/* A gold edge that draws itself, to catch the eye. */}
          <span aria-hidden="true" data-anim="rule" className="absolute inset-x-0 top-0 h-0.5 bg-gold" />
          <span aria-hidden="true" className="pointer-events-none absolute inset-0 ring-1 ring-gold/0 transition-[box-shadow] duration-500 ring-inset group-hover:ring-gold/60" />
        </div>

        <details className="group/details mt-10 border-y border-ink/25">
          <summary className="flex cursor-pointer list-none items-center gap-4 py-4 [&::-webkit-details-marker]:hidden">
            <span className="label">{t.kanda.fullStory}</span>
            <span aria-hidden="true" className="ml-auto font-display text-2xl leading-none transition-transform duration-500 group-open/details:rotate-45">
              +
            </span>
          </summary>

          <div className="grid gap-12 pt-4 pb-10 md:grid-cols-12">
            <div className="text-sm leading-relaxed md:col-span-6">
              <p className="font-medium tracking-[0.06em] uppercase">{kanda.epithet}</p>
              <p className="mt-4">{kanda.intro}</p>
              <ol className="mt-8 space-y-5">
                {kanda.moments.map((m, i) => (
                  <li key={m.id} className="grid grid-cols-[2rem_1fr]">
                    <span className="label opacity-50">{i + 1}.</span>
                    <span>
                      <span className="label block">{m.title}</span>
                      {m.summary}
                    </span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="md:col-span-5 md:col-start-8">
              {kanda.verse ? (
                <figure className="mb-10">
                  <blockquote>
                    <p lang="sa" className="font-sanskrit text-xl leading-loose whitespace-pre-line">
                      {kanda.verse.devanagari}
                    </p>
                    <p className="mt-2 font-display text-sm italic whitespace-pre-line opacity-70">{kanda.verse.transliteration}</p>
                    <p className="mt-3 text-sm">
                      <span className="label mr-2 opacity-50">{t.kanda.translation}</span>
                      {kanda.verse.translation}
                    </p>
                  </blockquote>
                  <figcaption className="label mt-3 text-gold">{kanda.verse.citation}</figcaption>
                </figure>
              ) : null}

              {kanda.traditionNote ? (
                <div className="mb-10 border-l border-ink/30 pl-4 text-sm leading-relaxed">
                  <p className="label opacity-60">{t.kanda.acrossTraditions(kanda.traditionNote.source)}</p>
                  <p className="mt-2">{kanda.traditionNote.note}</p>
                </div>
              ) : null}

              <p className="label opacity-60">
                {kanda.setting} · {t.kanda.sargas(kanda.sargas)}
              </p>
            </div>
          </div>
        </details>

        <nav aria-label={t.kanda.links(kanda.name)} className="mt-8 flex flex-wrap items-end justify-between gap-6">
          <span />
          {next ? (
            <a href={`#kanda-${next.slug}`} className="text-right hover:opacity-60">
              <span className="label block opacity-50">{t.kanda.next}</span>
              <span className="font-display text-lg italic">{next.name}</span>
            </a>
          ) : null}
        </nav>
      </div>
    </section>
  );
}
