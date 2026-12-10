import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import Image from "next/image";
import { chapterHref, coverStyle } from "@/components/chapter/ChapterParts";
import { ContinueReading, ReadMark } from "@/components/chapter/ProgressMarks";
import { Painting } from "@/components/ui/Painting";
import { JsonLd, absolute, ramayana } from "@/components/seo/JsonLd";
import { chapterId } from "@/content/chapters";
import { kandas as sourceKandas } from "@/content/kandas";
import { alternates, openGraphBase, shareImage } from "@/i18n/metadata";
import { library } from "@/i18n/server";
import { AnimationDirector } from "@/lib/animation/AnimationDirector";
import { Mood } from "@/lib/audio/sound";

export function generateStaticParams() {
  return sourceKandas.map((k) => ({ slug: k.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/kandas/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const { lang, getKanda } = await library();
  const kanda = getKanda(slug);
  if (!kanda) return {};
  const links = alternates(lang, `/kandas/${kanda.slug}`);
  return {
    title: kanda.name,
    description: kanda.intro,
    alternates: links,
    openGraph: {
      ...openGraphBase(lang),
      url: links.canonical,
      title: `${kanda.name}: ${kanda.meaning}`,
      description: kanda.epithet,
      images: shareImage(lang, `kanda-${kanda.slug}`, kanda.painting.alt),
    },
  };
}

/** Kanda overview: the painting, a short introduction, and its chapters. */
export default function KandaPage({ params }: PageProps<"/[lang]/kandas/[slug]">) {
  return (
    <Suspense fallback={<div className="ground-bone min-h-dvh" />}>
      <KandaContent params={params} />
    </Suspense>
  );
}

type Params = PageProps<"/[lang]/kandas/[slug]">["params"];

async function KandaContent({ params }: { params: Params }) {
  const { slug } = await params;
  const { lang, ui: t, href, kandas, getKanda, getChapter } = await library();
  const kanda = getKanda(slug);
  if (!kanda) notFound();

  return (
    <article className="ground-bone min-h-dvh pt-[calc(var(--header-h)+4rem)] pb-28">
      <JsonLd
        data={{
          "@type": "CreativeWorkSeries",
          name: kanda.name,
          alternateName: kanda.alt.text,
          description: kanda.intro,
          inLanguage: lang,
          url: absolute(href(`/kandas/${kanda.slug}`)),
          image: absolute(kanda.painting.src),
          isBasedOn: ramayana,
        }}
      />
      <div className="mx-auto max-w-6xl px-6">
        <Link href={href(`/#kanda-${kanda.slug}`)} className="label border-b border-current pb-1 hover:opacity-60">
          {t.kanda.backToJourney}
        </Link>

        <header className="mt-16 text-center">
          <p className="label opacity-60">{t.kanda.of(kanda.order, kandas.length)}</p>
          <h1 className="mt-6 font-display text-[clamp(3.5rem,11vw,9rem)] leading-[0.85]">
            <span data-split="chars" data-reveal className="inline-block">
              {kanda.short}
            </span>{" "}
            <span className="label ml-1 align-top opacity-70">{t.kanda.word}</span>
          </h1>
          <p className="mt-4 font-display text-xl italic opacity-70">{kanda.meaning}</p>
          <p lang={kanda.alt.lang} className="mt-3 font-sanskrit text-2xl text-gold">
            {kanda.alt.text}
          </p>
        </header>

        <div className="mx-auto mt-16 max-w-2xl">
          <Painting painting={kanda.painting} sizes="(min-width: 768px) 672px, 90vw" preload />
        </div>

        <p className="mx-auto mt-16 max-w-xl text-center text-sm leading-relaxed">{kanda.intro}</p>

        <section aria-labelledby="chapters-title" className="mx-auto mt-24 max-w-5xl">
          <div className="flex items-end justify-between gap-6 border-b border-current/20 pb-4">
            <h2 id="chapters-title" data-split="words" data-reveal className="font-display text-4xl italic">
              {t.kanda.chapters}
            </h2>
            <ContinueReading className="text-right" />
          </div>
          <ol className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2">
            {kanda.chapters.map((ref, i) => {
              const chapter = getChapter(kanda.slug, ref.slug);
              const number = String(i + 1).padStart(2, "0");
              if (!chapter) {
                return (
                  <li key={ref.slug} id={ref.slug} className="flex aspect-[16/10] flex-col justify-end border border-current/15 p-6">
                    <span className="label opacity-50">{number}</span>
                    <span className="mt-2 font-display text-3xl opacity-60">{ref.title}</span>
                    <span className="label mt-3 opacity-40">{t.kanda.inPreparation}</span>
                  </li>
                );
              }
              return (
                <li key={ref.slug} id={ref.slug} data-anim="rise" data-reveal>
                  <Link href={href(chapterHref(kanda.slug, ref.slug))} className="group block">
                    <div className="relative aspect-[16/10] overflow-hidden bg-night">
                      <Image
                        src={chapter.cover.painting.src}
                        alt=""
                        fill
                        sizes="(min-width: 640px) 496px, 100vw"
                        className="object-cover transition-transform duration-[1.4s] ease-[var(--ease-gallery)] group-hover:scale-[1.05]"
                        style={coverStyle(chapter.cover)}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-night/70 via-transparent to-transparent" />
                      <span className="label absolute top-4 left-4 text-bone">{number}</span>
                      <span className="label absolute right-4 bottom-4 text-bone opacity-80">{t.kanda.moments(chapter.beats.length)}</span>
                    </div>
                    <div className="mt-4 flex items-baseline justify-between gap-4">
                      <h3 className="font-display text-3xl transition-transform duration-500 ease-[var(--ease-gallery)] group-hover:translate-x-2">
                        {chapter.title}
                      </h3>
                      <ReadMark id={chapterId(kanda.slug, ref.slug)} className="shrink-0" />
                    </div>
                    <p className="mt-1 font-display text-lg italic opacity-70">{chapter.summary}</p>
                  </Link>
                </li>
              );
            })}
          </ol>
        </section>
      </div>
      <AnimationDirector />
      <Mood name={kanda.slug} />
    </article>
  );
}
