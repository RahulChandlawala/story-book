import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ChapterEnd, ChapterHero, ChapterRail, chapterHref } from "@/components/chapter/ChapterParts";
import { ChapterStory } from "@/components/chapter/ChapterStory";
import { ChapterKeys } from "@/components/chapter/ProgressMarks";
import { chapters, getChapter, getChapterNeighbours } from "@/content/chapters";
import { getKanda } from "@/content/kandas";
import { AnimationDirector } from "@/lib/animation/AnimationDirector";

/** Only written chapters are built; any other path renders the 404 page. */
export function generateStaticParams() {
  return chapters.map((c) => ({ slug: c.kanda, chapter: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/kandas/[slug]/[chapter]">): Promise<Metadata> {
  const { slug, chapter: chapterSlug } = await params;
  const chapter = getChapter(slug, chapterSlug);
  const kanda = getKanda(slug);
  if (!chapter || !kanda) return {};
  return {
    title: `${chapter.title} · ${kanda.name}`,
    description: chapter.summary,
    openGraph: { images: [{ url: chapter.cover.painting.src }] },
  };
}

/**
 * One chapter, told mostly in pictures: a cover, a scroll story of short
 * moments over the paintings, and a way on to the next chapter.
 */
export default function ChapterPage({ params }: PageProps<"/kandas/[slug]/[chapter]">) {
  return (
    <Suspense fallback={<div className="min-h-svh bg-night" />}>
      <ChapterContent params={params} />
    </Suspense>
  );
}

type Params = PageProps<"/kandas/[slug]/[chapter]">["params"];

async function ChapterContent({ params }: { params: Params }) {
  const { slug, chapter: chapterSlug } = await params;
  const chapter = getChapter(slug, chapterSlug);
  const kanda = getKanda(slug);
  if (!chapter || !kanda) notFound();

  const number = kanda.chapters.findIndex((c) => c.slug === chapter.slug) + 1;
  const { prev, next } = getChapterNeighbours(kanda.slug, chapter.slug);
  const href = chapterHref(kanda.slug, chapter.slug);

  return (
    <article>
      <ChapterHero chapter={chapter} kanda={kanda} number={number} />
      <ChapterRail kanda={kanda} current={chapter.slug} />
      <ChapterStory chapter={chapter} kandaName={kanda.name} href={href} />
      <ChapterEnd chapter={chapter} kanda={kanda} prev={prev} next={next} />
      <ChapterKeys
        prev={prev?.available ? chapterHref(prev.kanda, prev.slug) : undefined}
        next={next ? (next.available ? chapterHref(next.kanda, next.slug) : `/kandas/${next.kanda}`) : undefined}
      />
      <AnimationDirector />
    </article>
  );
}
