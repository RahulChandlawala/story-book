import Link from "next/link";
import { getAdjacentKandas } from "@/content/kandas";
import type { Kanda } from "@/types/content";

/**
 * What follows each painted scene: the kanda's arc as four beats on a line,
 * and everything longer folded away behind "Read the full story".
 */
export function KandaDetails({ kanda, roman }: { kanda: Kanda; roman: string }) {
  const { next } = getAdjacentKandas(kanda.slug);

  return (
    <section aria-label={`${kanda.name}, in brief`} className="ground-bone py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <p data-anim="rise" data-reveal className="label opacity-60">
          Kanda {roman} · in four moments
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

        <details className="group mt-14 border-y border-ink/25">
          <summary className="flex cursor-pointer list-none items-center gap-4 py-4 [&::-webkit-details-marker]:hidden">
            <span className="label">Read the full story</span>
            <span aria-hidden="true" className="ml-auto font-display text-2xl leading-none transition-transform duration-500 group-open:rotate-45">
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
                      <span className="label mr-2 opacity-50">Translation</span>
                      {kanda.verse.translation}
                    </p>
                  </blockquote>
                  <figcaption className="label mt-3 text-gold">{kanda.verse.citation}</figcaption>
                </figure>
              ) : null}

              {kanda.traditionNote ? (
                <div className="mb-10 border-l border-ink/30 pl-4 text-sm leading-relaxed">
                  <p className="label opacity-60">Across traditions · {kanda.traditionNote.source}</p>
                  <p className="mt-2">{kanda.traditionNote.note}</p>
                </div>
              ) : null}

              <p className="label opacity-60">
                {kanda.setting} · {kanda.sargas} sargas
              </p>
            </div>
          </div>
        </details>

        <nav aria-label={`${kanda.name} links`} className="mt-8 flex flex-wrap items-end justify-between gap-6">
          <Link href={`/kandas/${kanda.slug}`} className="label border-b border-current pb-1 hover:opacity-60">
            Enter {kanda.name}
          </Link>
          {next ? (
            <a href={`#kanda-${next.slug}`} className="text-right hover:opacity-60">
              <span className="label block opacity-50">Next</span>
              <span className="font-display text-lg italic">{next.name}</span>
            </a>
          ) : null}
        </nav>
      </div>
    </section>
  );
}
