import type { Chapter, KandaSlug } from "@/types/content";
import { aranyaChapters } from "./aranya";
import { ayodhyaChapters } from "./ayodhya";
import { balaChapters } from "./bala";
import { kishkindhaChapters } from "./kishkindha";
import { sundaraChapters } from "./sundara";
import { uttaraChapters } from "./uttara";
import { yuddhaChapters } from "./yuddha";

/** Every written chapter, in reading order (English source). */
export const chapters: Chapter[] = [
  ...balaChapters,
  ...ayodhyaChapters,
  ...aranyaChapters,
  ...kishkindhaChapters,
  ...sundaraChapters,
  ...yuddhaChapters,
  ...uttaraChapters,
];

/** Stable id used for reading progress, e.g. "bala/the-first-verse". */
export function chapterId(kanda: KandaSlug | string, slug: string): string {
  return `${kanda}/${slug}`;
}
