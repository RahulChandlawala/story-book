import type { Chapter, KandaSlug, ReadingEntry } from "@/types/content";
import { kandas } from "../kandas";
import { aranyaChapters } from "./aranya";
import { ayodhyaChapters } from "./ayodhya";
import { balaChapters } from "./bala";
import { kishkindhaChapters } from "./kishkindha";
import { sundaraChapters } from "./sundara";
import { uttaraChapters } from "./uttara";
import { yuddhaChapters } from "./yuddha";

/** Every written chapter, in reading order. */
export const chapters: Chapter[] = [
  ...balaChapters,
  ...ayodhyaChapters,
  ...aranyaChapters,
  ...kishkindhaChapters,
  ...sundaraChapters,
  ...yuddhaChapters,
  ...uttaraChapters,
];

export function getChapter(kanda: string, slug: string): Chapter | undefined {
  return chapters.find((c) => c.kanda === kanda && c.slug === slug);
}

/** All chapters of the epic, in order, whether written yet or not. */
export const readingOrder: ReadingEntry[] = kandas.flatMap((k) =>
  k.chapters.map((c) => ({
    kanda: k.slug,
    kandaName: k.name,
    slug: c.slug,
    title: c.title,
    available: chapters.some((w) => w.kanda === k.slug && w.slug === c.slug),
  })),
);

/** Stable id used for reading progress, e.g. "bala/the-first-verse". */
export function chapterId(kanda: KandaSlug | string, slug: string): string {
  return `${kanda}/${slug}`;
}

export function getChapterNeighbours(kanda: string, slug: string) {
  const i = readingOrder.findIndex((e) => e.kanda === kanda && e.slug === slug);
  return {
    prev: i > 0 ? readingOrder[i - 1] : undefined,
    next: i >= 0 && i < readingOrder.length - 1 ? readingOrder[i + 1] : undefined,
  };
}

/** The chapters a character appears in, in reading order. */
export function appearancesOf(name: string): Chapter[] {
  return chapters.filter((c) => c.cast.includes(name));
}
