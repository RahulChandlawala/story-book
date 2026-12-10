import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ChapterEnd, ChapterHero, ChapterRail, chapterHref } from "@/components/chapter/ChapterParts";
import { ChapterStory } from "@/components/chapter/ChapterStory";
import { JsonLd, absolute, ramayana } from "@/components/seo/JsonLd";
import { ChapterKeys } from "@/components/chapter/ProgressMarks";
import { chapters } from "@/content/chapters";
import { alternates, openGraphBase, shareImage } from "@/i18n/metadata";
import { library } from "@/i18n/server";
import { AnimationDirector } from "@/lib/animation/AnimationDirector";
import { Mood } from "@/lib/audio/sound";

/** Only written chapters are built; any other path renders the 404 page. */
export function generateStaticParams() {
  return chapters.map((c) => ({ slug: c.kanda, chapter: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/kandas/[slug]/[chapter]">): Promise<Metadata> {
  const { slug, chapter: chapterSlug } = await params;
  const { lang, ui: t, getChapter, getKanda } = await library();
  const chapter = getChapter(slug, chapterSlug);
  const kanda = getKanda(slug);
  if (!chapter || !kanda) return {};
  const path = chapterHref(kanda.slug, chapter.slug);
  const painting = chapter.cover.painting;
  const links = alternates(lang, path);
  return {
    title: t.chapter.metaTitle(chapter.title, kanda.name),
    description: chapter.summary,
    alternates: links,
    openGraph: {
      ...openGraphBase(lang),
      type: "article",
      url: links.canonical,
      title: t.chapter.ogTitle(chapter.title, kanda.name),
      description: chapter.summary,
      images: shareImage(lang, `chapter-${kanda.slug}-${chapter.slug}`, painting.alt),
    },
  };
}

/**
 * One chapter, told mostly in pictures: a cover, a scroll story of short
 * moments over the paintings, and a way on to the next chapter.
 */
export default function ChapterPage({ params }: PageProps<"/[lang]/kandas/[slug]/[chapter]">) {
  return (
    <Suspense fallback={<div className="min-h-svh bg-night" />}>
      <ChapterContent params={params} />
    </Suspense>
  );
}

type Params = PageProps<"/[lang]/kandas/[slug]/[chapter]">["params"];

async function ChapterContent({ params }: { params: Params }) {
  const { slug, chapter: chapterSlug } = await params;
  const { lang, href: to, getChapter, getKanda, getChapterNeighbours } = await library();
  const chapter = getChapter(slug, chapterSlug);
  const kanda = getKanda(slug);
  if (!chapter || !kanda) notFound();

  const number = kanda.chapters.findIndex((c) => c.slug === chapter.slug) + 1;
  const { prev, next } = getChapterNeighbours(kanda.slug, chapter.slug);
  const href = to(chapterHref(kanda.slug, chapter.slug));

  return (
    <article>
      <JsonLd
        data={{
          "@type": "Article",
          headline: chapter.title,
          description: chapter.summary,
          inLanguage: lang,
          url: absolute(href),
          image: absolute(chapter.cover.painting.src),
          isPartOf: { "@type": "CreativeWorkSeries", name: kanda.name, url: absolute(to(`/kandas/${kanda.slug}`)) },
          isBasedOn: ramayana,
          about: chapter.cast.map((name) => ({ "@type": "Person", name })),
        }}
      />
      <ChapterHero chapter={chapter} kanda={kanda} number={number} />
      <ChapterRail kanda={kanda} current={chapter.slug} />
      <ChapterStory chapter={chapter} kandaName={kanda.name} href={href} />
      <ChapterEnd chapter={chapter} kanda={kanda} prev={prev} next={next} />
      <ChapterKeys
        prev={prev?.available ? to(chapterHref(prev.kanda, prev.slug)) : undefined}
        next={next ? to(next.available ? chapterHref(next.kanda, next.slug) : `/kandas/${next.kanda}`) : undefined}
      />
      <AnimationDirector />
      <Mood name={kanda.slug} />
    </article>
  );
}
