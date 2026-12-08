/**
 * Content model for the epic. Presentation components read these shapes;
 * they never hard-code story text, so new kandas or chapters can be added
 * by editing files in `src/content` only.
 */

export type KandaSlug =
  | "bala"
  | "ayodhya"
  | "aranya"
  | "kishkindha"
  | "sundara"
  | "yuddha"
  | "uttara";

/** A name in a second script, shown beneath the main one: Sanskrit on English pages, Latin on Hindi ones. */
export interface AltName {
  text: string;
  lang: "sa" | "en";
}

/** A public-domain painting shown with a museum-style caption. */
export interface Painting {
  src: string;
  width: number;
  height: number;
  title: string;
  artist: string;
  date?: string;
  alt: string;
  /** Where the image was obtained, for credits. */
  source: string;
}

/** A point of a painting, as fractions of its width and height (0–1). */
export interface Focus {
  x: number;
  y: number;
}

/** One camera stop in a scroll-driven scene: where to look, how close, and a few words. */
export interface Shot extends Focus {
  zoom: number;
  caption: string;
}

/** Where a character stands in the story: Rama's family, his allies, or Lanka. */
export type CharacterSide = "ayodhya" | "allies" | "lanka";

/** A character as written in src/content/characters.ts. */
export interface CharacterSource {
  /** The English name; it also identifies the character in chapter casts. */
  name: string;
  devanagari: string;
  /** One or two words. */
  role: string;
  /** One or two sentences on who they are in the story. */
  about: string;
  painting: Painting;
  /** The face within the painting. */
  focus: Focus;
  zoom: number;
  side: CharacterSide;
}

/** A character as pages show it, in the reader's language. */
export interface Character extends CharacterSource {
  /** The English name, used in chapter casts. */
  id: string;
  /** URL slug, e.g. "lava-kusha". */
  slug: string;
  alt: AltName;
}

export interface CharacterSideInfo {
  id: CharacterSide;
  title: string;
  alt: AltName;
}

export interface JourneyStop {
  id: string;
  place: string;
  /** Approximate coordinates of the traditional identification. */
  lat: number;
  lon: number;
  /** What happens here, in a few words. */
  event: string;
  labelSide: "left" | "right";
}

export interface KeyMoment {
  id: string;
  title: string;
  /** A short retelling in our own words, not a translation. */
  summary: string;
}

export interface ChapterRef {
  slug: string;
  title: string;
}

export interface TraditionNote {
  /** Where the note applies, e.g. "Scholarship" or "Ramcharitmanas". */
  source: string;
  note: string;
}

export interface ScriptureVerse {
  devanagari: string;
  transliteration: string;
  /** A plain-English rendering, clearly labelled as a translation. */
  translation: string;
  /** Kanda.sarga.verse in the Valmiki Ramayana. */
  citation: string;
}

/** A kanda as written in src/content/kandas.ts. */
export interface KandaSource {
  slug: KandaSlug;
  order: number;
  name: string;
  devanagari: string;
  /** What the name means. */
  meaning: string;
  /** A short evocative line shown under the title. */
  epithet: string;
  intro: string;
  /** Sarga count in the commonly printed Southern recension. */
  sargas: number;
  setting: string;
  painting: Painting;
  /** Camera stops across the painting, told in a few words each. */
  shots: Shot[];
  moments: KeyMoment[];
  chapters: ChapterRef[];
  traditionNote?: TraditionNote;
  verse?: ScriptureVerse;
}

/** A kanda as pages show it, in the reader's language. */
export interface Kanda extends KandaSource {
  /** The name without "Kanda", e.g. "Bala". */
  short: string;
  alt: AltName;
}

/** A framed view of a painting: which painting, where to look, how close. */
export interface Frame {
  painting: Painting;
  focus: Focus;
  zoom: number;
}

/**
 * One moment of a chapter. Most are a picture and a single sentence; a few
 * carry a verse from the text or a note on how retellings differ.
 */
export type Beat =
  | { kind: "scene"; frame: Frame; text: string }
  | { kind: "verse"; frame: Frame; verse: ScriptureVerse }
  | { kind: "note"; frame: Frame; note: TraditionNote };

export interface Chapter {
  kanda: KandaSlug;
  slug: string;
  title: string;
  /** One line under the title. */
  summary: string;
  cover: Frame;
  /** English names of characters (their ids), shown as "who's here". */
  cast: string[];
  beats: Beat[];
}

/** A chapter's place in the reading order across all seven kandas. */
export interface ReadingEntry {
  kanda: KandaSlug;
  kandaName: string;
  slug: string;
  title: string;
  /** False until the chapter is written; its page is then not yet built. */
  available: boolean;
}
