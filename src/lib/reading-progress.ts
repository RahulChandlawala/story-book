"use client";

import { useSyncExternalStore } from "react";
import type { Locale } from "@/i18n/locales";

/** Where the reader left off, enough to link back without loading content. */
export interface LastRead {
  id: string;
  /** The edition it was read in; entries saved before Hindi existed are English. */
  lang?: Locale;
  href: string;
  title: string;
  kandaName: string;
}

export interface ReadingProgress {
  /** Chapter ids ("kanda/slug") the reader has finished. */
  read: string[];
  last?: LastRead;
}

const KEY = "ramayana:progress";
const EVENT = "ramayana:progress";
const EMPTY: ReadingProgress = { read: [] };

let cachedRaw: string | null = null;
let cachedValue: ReadingProgress = EMPTY;

function load(): ReadingProgress {
  let raw: string | null = null;
  try {
    raw = window.localStorage.getItem(KEY);
  } catch {
    return EMPTY; // Storage blocked (private mode, policies): progress is optional.
  }
  if (raw === cachedRaw) return cachedValue;
  cachedRaw = raw;
  try {
    const parsed: unknown = raw ? JSON.parse(raw) : null;
    cachedValue = isProgress(parsed) ? parsed : EMPTY;
  } catch {
    cachedValue = EMPTY;
  }
  return cachedValue;
}

function isProgress(value: unknown): value is ReadingProgress {
  if (typeof value !== "object" || value === null) return false;
  const read = (value as { read?: unknown }).read;
  return Array.isArray(read) && read.every((r) => typeof r === "string");
}

function save(next: ReadingProgress) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    return;
  }
  window.dispatchEvent(new Event(EVENT));
}

function subscribe(onChange: () => void) {
  window.addEventListener(EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

/** The reader's progress; empty during server rendering and hydration. */
export function useReadingProgress(): ReadingProgress {
  return useSyncExternalStore(subscribe, load, () => EMPTY);
}

export function markRead(id: string) {
  const current = load();
  if (current.read.includes(id)) return;
  save({ ...current, read: [...current.read, id] });
}

export function setLastRead(last: LastRead) {
  const current = load();
  if (current.last?.id === last.id && current.last.lang === last.lang) return;
  save({ ...current, last });
}
