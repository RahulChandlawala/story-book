import type { CharacterSide, KandaSlug, TraditionNote } from "@/types/content";
import type { paintings } from "./paintings";

/**
 * The shape of a translation. A translation supplies only words: paintings,
 * crops, frames and order all come from the English source, so every edition
 * shows exactly the same pictures.
 */

export type PaintingKey = keyof typeof paintings;

export interface PaintingText {
  title: string;
  alt: string;
}

export interface KandaText {
  /** The name without "Kanda". */
  short: string;
  meaning: string;
  epithet: string;
  intro: string;
  setting: string;
  /** One per scene shot, in order. */
  captions: string[];
  /** One per key moment, in order. */
  moments: { title: string; summary: string }[];
  traditionNote?: TraditionNote;
}

export interface CharacterText {
  name: string;
  role: string;
  about: string;
}

/**
 * One per beat, in order: a sentence for a scene, a note for a note, and
 * `null` for a verse (verses are translated once, in `verses`).
 */
export type BeatText = string | TraditionNote | null;

export interface ChapterText {
  title: string;
  summary: string;
  beats: BeatText[];
}

export interface Translation {
  paintings: Record<PaintingKey, PaintingText>;
  /** Artist credits, keyed by the English credit. */
  artists: Record<string, string>;
  kandas: Record<KandaSlug, KandaText>;
  /** Keyed by the character's English name. */
  characters: Record<string, CharacterText>;
  sides: Record<CharacterSide, string>;
  /** Keyed by journey stop id. */
  journey: Record<string, { place: string; event: string }>;
  /** Keyed by chapter id, e.g. "bala/the-first-verse". */
  chapters: Record<string, ChapterText>;
  /** Verse translations, keyed by citation, e.g. "Valmiki Ramayana 1.2.15". */
  verses: Record<string, string>;
  /** A painting's date in this language, e.g. "c. 1775" or "19th century". */
  date: (date: string) => string;
}
