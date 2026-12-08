"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { curtainNavigate } from "@/components/layout/PageCurtain";
import { usePage, useUi } from "@/i18n/client";
import { localePath } from "@/i18n/locales";
import { useReadingProgress } from "@/lib/reading-progress";

/** A small "Read" tick for a chapter the reader has finished. */
export function ReadMark({ id, className = "" }: { id: string; className?: string }) {
  const { read } = useReadingProgress();
  const t = useUi();
  if (!read.includes(id)) return null;
  return (
    <span className={`label inline-flex items-center gap-1.5 text-gold ${className}`}>
      <svg viewBox="0 0 12 12" aria-hidden="true" className="h-3 w-3">
        <path d="M2 6.5 5 9l5-6" fill="none" stroke="currentColor" strokeWidth="1.5" />
      </svg>
      {t.progress.read}
    </span>
  );
}

/** "Continue reading" link to the last chapter the reader opened, if any. */
export function ContinueReading({ className = "", onNavigate }: { className?: string; onNavigate?: () => void }) {
  const { last } = useReadingProgress();
  const { lang, path } = usePage();
  const t = useUi();
  // Only the last chapter read in this edition, and not the one already open.
  if (!last || (last.lang ?? "en") !== lang || last.href === localePath(lang, path)) return null;
  return (
    <Link href={last.href} onClick={onNavigate} className={`group block ${className}`}>
      <span className="label text-gold">{t.progress.continue}</span>
      <span className="mt-1 block font-display text-2xl italic transition-transform duration-500 ease-[var(--ease-gallery)] group-hover:translate-x-2">
        {last.title}
      </span>
      <span className="label opacity-60">{last.kandaName}</span>
    </Link>
  );
}

/** Left and right arrow keys step to the previous and next chapter. */
export function ChapterKeys({ prev, next }: { prev?: string; next?: string }) {
  const router = useRouter();
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      const target = e.target as HTMLElement | null;
      if (target?.closest("input, textarea, select, [contenteditable=true]")) return;
      const href = e.key === "ArrowLeft" ? prev : e.key === "ArrowRight" ? next : undefined;
      if (href) curtainNavigate(href, router.push);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [prev, next, router]);
  return null;
}
