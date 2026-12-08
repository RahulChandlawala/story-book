import { localePath, type Locale } from "@/i18n/locales";
import { ui, type UI } from "@/i18n/ui";
import type {
  Beat,
  Chapter,
  Character,
  CharacterSideInfo,
  Frame,
  JourneyStop,
  Kanda,
  KandaSlug,
  Painting,
  ReadingEntry,
  ScriptureVerse,
} from "@/types/content";
import { chapters as sourceChapters, chapterId } from "./chapters";
import { characterSides, characterSlug, characters as sourceCharacters } from "./characters";

import { hindi } from "./hi";
import { exileRoute, journeyStart, mithila } from "./journey";
import { kandas as sourceKandas } from "./kandas";
import { paintings as sourcePaintings } from "./paintings";
import type { BeatText, PaintingKey, Translation } from "./translation";

/** Everything a page needs, in one language. */
export interface Library {
  lang: Locale;
  ui: UI;
  paintings: Record<PaintingKey, Painting>;
  kandas: Kanda[];
  chapters: Chapter[];
  /** All chapters of the epic, in order. */
  readingOrder: ReadingEntry[];
  characters: Character[];
  sides: CharacterSideInfo[];
  journey: { start: JourneyStop; mithila: JourneyStop; route: JourneyStop[] };
  /** A path in this language, e.g. "/kandas/bala" → "/hi/kandas/bala". */
  href: (path: string) => string;
  getKanda: (slug: string) => Kanda | undefined;
  getAdjacentKandas: (slug: KandaSlug) => { previous?: Kanda; next?: Kanda };
  getChapter: (kanda: string, slug: string) => Chapter | undefined;
  getChapterNeighbours: (kanda: string, slug: string) => { prev?: ReadingEntry; next?: ReadingEntry };
  getCharacter: (slug: string) => Character | undefined;
  /** By English name, as chapter casts list them. */
  characterById: (id: string) => Character | undefined;
  /** The chapters a character appears in, in reading order. */
  appearancesOf: (id: string) => Chapter[];
}

const translations: Partial<Record<Locale, Translation>> = { hi: hindi };

/** A missing or misshapen translation stops the build rather than shipping a half-translated page. */
function need<T>(value: T | undefined, where: string): T {
  if (value === undefined) throw new Error(`Missing translation: ${where}`);
  return value;
}

function build(lang: Locale): Library {
  const t = translations[lang];
  const shortOf = (name: string) => name.replace(/ Kanda$/, "");

  // Paintings: shared objects, re-captioned.
  const keyOf = new Map<string, PaintingKey>(
    (Object.keys(sourcePaintings) as PaintingKey[]).map((key) => [sourcePaintings[key].src, key]),
  );
  const paintingCache = new Map<string, Painting>();
  const painting = (p: Painting): Painting => {
    if (!t) return p;
    const cached = paintingCache.get(p.src);
    if (cached) return cached;
    const key = need(keyOf.get(p.src), `painting ${p.src}`);
    const text = need(t.paintings[key], `painting ${key}`);
    const localized: Painting = {
      ...p,
      title: text.title,
      alt: text.alt,
      artist: need(t.artists[p.artist], `artist "${p.artist}"`),
      date: p.date ? t.date(p.date) : undefined,
    };
    paintingCache.set(p.src, localized);
    return localized;
  };
  const frame = (f: Frame): Frame => ({ ...f, painting: painting(f.painting) });
  const verse = (v: ScriptureVerse): ScriptureVerse =>
    t ? { ...v, translation: need(t.verses[v.citation], `verse ${v.citation}`) } : v;

  // Chapters.
  const chapters: Chapter[] = sourceChapters.map((c) => {
    const id = chapterId(c.kanda, c.slug);
    if (!t) return c;
    const text = need(t.chapters[id], `chapter ${id}`);
    if (text.beats.length !== c.beats.length) {
      throw new Error(`Chapter ${id}: ${c.beats.length} beats in English, ${text.beats.length} in ${lang}`);
    }
    const beats = c.beats.map((beat, i): Beat => localBeat(beat, text.beats[i], `${id} beat ${i + 1}`));
    return { ...c, title: text.title, summary: text.summary, cover: frame(c.cover), beats };
  });

  function localBeat(beat: Beat, text: BeatText, where: string): Beat {
    switch (beat.kind) {
      case "scene":
        if (typeof text !== "string") throw new Error(`${where}: expected a sentence`);
        return { ...beat, frame: frame(beat.frame), text };
      case "note":
        if (text === null || typeof text === "string") throw new Error(`${where}: expected a note`);
        return { ...beat, frame: frame(beat.frame), note: text };
      case "verse":
        if (text !== null) throw new Error(`${where}: expected null for a verse`);
        return { ...beat, frame: frame(beat.frame), verse: verse(beat.verse) };
    }
  }

  const chapterTitle = (kanda: string, slug: string, fallback: string) =>
    chapters.find((c) => c.kanda === kanda && c.slug === slug)?.title ?? fallback;

  // Kandas.
  const kandas: Kanda[] = sourceKandas.map((k) => {
    const refs = k.chapters.map((ref) => ({ ...ref, title: chapterTitle(k.slug, ref.slug, ref.title) }));
    if (!t) {
      return { ...k, chapters: refs, short: shortOf(k.name), alt: { text: k.devanagari, lang: "sa" } };
    }
    const text = need(t.kandas[k.slug], `kanda ${k.slug}`);
    if (text.captions.length !== k.shots.length || text.moments.length !== k.moments.length) {
      throw new Error(`Kanda ${k.slug}: shots or moments do not match the English`);
    }
    return {
      ...k,
      name: `${text.short}${ui[lang].kanda.word}`,
      short: text.short,
      alt: { text: k.name, lang: "en" },
      meaning: text.meaning,
      epithet: text.epithet,
      intro: text.intro,
      setting: text.setting,
      painting: painting(k.painting),
      shots: k.shots.map((shot, i) => ({ ...shot, caption: text.captions[i] })),
      moments: k.moments.map((m, i) => ({ ...m, ...text.moments[i] })),
      chapters: refs,
      traditionNote: k.traditionNote ? need(text.traditionNote, `kanda ${k.slug} note`) : undefined,
      verse: k.verse ? verse(k.verse) : undefined,
    };
  });

  const readingOrder: ReadingEntry[] = kandas.flatMap((k) =>
    k.chapters.map((c) => ({
      kanda: k.slug,
      kandaName: k.name,
      slug: c.slug,
      title: c.title,
      available: chapters.some((w) => w.kanda === k.slug && w.slug === c.slug),
    })),
  );

  // Characters.
  const characters: Character[] = sourceCharacters.map((c) => {
    const base = { ...c, id: c.name, slug: characterSlug(c.name) };
    if (!t) return { ...base, alt: { text: c.devanagari, lang: "sa" } };
    const text = need(t.characters[c.name], `character ${c.name}`);
    return { ...base, ...text, painting: painting(c.painting), alt: { text: c.name, lang: "en" } };
  });
  const sides: CharacterSideInfo[] = characterSides.map((s) =>
    t
      ? { id: s.id, title: need(t.sides[s.id], `side ${s.id}`), alt: { text: s.title, lang: "en" } }
      : { id: s.id, title: s.title, alt: { text: s.devanagari, lang: "sa" } },
  );

  // The journey map.
  const stop = (s: JourneyStop): JourneyStop => (t ? { ...s, ...need(t.journey[s.id], `journey ${s.id}`) } : s);

  const paintings = Object.fromEntries(
    (Object.keys(sourcePaintings) as PaintingKey[]).map((key) => [key, painting(sourcePaintings[key])]),
  ) as Record<PaintingKey, Painting>;

  return {
    lang,
    ui: ui[lang],
    paintings,
    kandas,
    chapters,
    readingOrder,
    characters,
    sides,
    journey: { start: stop(journeyStart), mithila: stop(mithila), route: exileRoute.map(stop) },
    href: (path) => localePath(lang, path),
    getKanda: (slug) => kandas.find((k) => k.slug === slug),
    getAdjacentKandas: (slug) => {
      const i = kandas.findIndex((k) => k.slug === slug);
      return { previous: kandas[i - 1], next: kandas[i + 1] };
    },
    getChapter: (kanda, slug) => chapters.find((c) => c.kanda === kanda && c.slug === slug),
    getChapterNeighbours: (kanda, slug) => {
      const i = readingOrder.findIndex((e) => e.kanda === kanda && e.slug === slug);
      return {
        prev: i > 0 ? readingOrder[i - 1] : undefined,
        next: i >= 0 && i < readingOrder.length - 1 ? readingOrder[i + 1] : undefined,
      };
    },
    getCharacter: (slug) => characters.find((c) => c.slug === slug),
    characterById: (id) => characters.find((c) => c.id === id),
    appearancesOf: (id) => chapters.filter((c) => c.cast.includes(id)),
  };
}

const libraries = new Map<Locale, Library>();

/** The whole story in one language, built once per language. */
export function getLibrary(lang: Locale): Library {
  let library = libraries.get(lang);
  if (!library) {
    library = build(lang);
    libraries.set(lang, library);
  }
  return library;
}
