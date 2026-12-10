"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { getLenis, scrollToHash } from "@/lib/smooth-scroll";
import { ContinueReading } from "@/components/chapter/ProgressMarks";
import { usePage } from "@/i18n/client";
import { localePath } from "@/i18n/locales";
import { ui } from "@/i18n/ui";
import { SoundToggle } from "@/lib/audio/sound";
import type { AltName } from "@/types/content";

export interface NavItem {
  /** The home page section it scrolls to. */
  id: string;
  label: string;
  href: string;
}

export interface MenuKanda {
  slug: string;
  short: string;
  alt: AltName;
}

/** A drawn bow: the site's emblem. */
function BowMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={className}>
      <g stroke="currentColor" strokeWidth="1.3" strokeLinecap="round">
        <path d="M8 3 C 18 10, 18 22, 8 29" />
        <path d="M8 3 V 29" strokeWidth="0.7" />
        <path d="M3 16 H 29" />
        <path d="M25.5 12.5 L 29 16 L 25.5 19.5" />
      </g>
    </svg>
  );
}

/** Pages that open on the light bone ground rather than a dark painting. */
const LIGHT_TOP = /^\/(characters|kandas)\/[^/]+\/?$/;

/** Away from the home page, the nav marks the part of the site the page belongs to. */
function sectionOf(pathname: string): string | null {
  if (pathname === "/characters" || pathname.startsWith("/characters/")) return "epic";
  if (pathname.startsWith("/kandas/")) return "kandas";
  return null;
}

/**
 * Transparent over the opening painting; once the reader scrolls, it becomes
 * a floating glass bar with a gold progress line. It slips away while
 * scrolling down and returns on the way back up.
 */
export function SiteHeader({ nav, kandas }: { nav: NavItem[]; kandas: MenuKanda[] }) {
  const { lang, path } = usePage();
  const t = ui[lang];
  const other = t.switcher.lang;
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const progressRef = useRef<HTMLSpanElement>(null);

  // Scroll state: solid bar, hide-on-scroll-down, and reading progress.
  useEffect(() => {
    let last = window.scrollY;
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrolled(y > 40);
      if (Math.abs(y - last) > 6) {
        setHidden(y > last && y > 400);
        last = y;
      }
      progressRef.current?.style.setProperty("--progress", String(max > 0 ? y / max : 0));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  // Which section is on screen, for the active link marker.
  useEffect(() => {
    const sections = nav.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null,
    );
    if (!sections.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [path, nav]);

  // Menu open: freeze the page and listen for Escape.
  useEffect(() => {
    if (!open) return;
    const lenis = getLenis();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    if (lenis) lenis.stop();
    else document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      if (lenis) lenis.start();
      else document.body.style.overflow = "";
    };
  }, [open]);

  const go = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    setOpen(false);
    // Let the menu release the scroll lock before gliding to the section.
    if (href.includes("#") && document.getElementById(href.split("#")[1] ?? "")) {
      e.preventDefault();
      requestAnimationFrame(() => scrollToHash(href));
    }
  };

  const solid = scrolled || open;
  // Transparent over a light page: dark text, so the bar stays readable.
  const overLight = !solid && LIGHT_TOP.test(path);
  const current = path === "/" ? active : sectionOf(path);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 px-3 pt-3 transition-transform duration-700 ease-[var(--ease-gallery)] sm:px-5 ${
          hidden && !open ? "-translate-y-[130%]" : "translate-y-0"
        }`}
      >
        <nav
          aria-label="Primary"
          className={`relative mx-auto flex h-14 max-w-6xl items-center gap-6 rounded-full px-4 transition-[color,background-color,border-color,box-shadow,backdrop-filter] duration-500 sm:px-6 ${overLight ? "text-ink" : "text-bone-soft"} ${
            solid
              ? "border border-gold/25 bg-night/85 shadow-[0_10px_40px_-10px_rgb(0_0_0/0.6)] backdrop-blur-xl"
              : "border border-transparent bg-transparent"
          }`}
        >
          <Link
            href={localePath(lang, "/")}
            onClick={(e) => go(e, localePath(lang, "/#main"))}
            aria-label={t.homeLabel}
            className="group flex items-center gap-3"
          >
            <BowMark className="h-7 w-7 text-gold transition-transform duration-700 ease-[var(--ease-gallery)] group-hover:rotate-[-12deg]" />
            <span className="flex flex-col leading-none">
              <span className={`font-display text-lg uppercase ${lang === "en" ? "tracking-[0.28em]" : ""}`}>{t.site.name}</span>
              <span lang={t.brandAlt.lang} className="font-sanskrit text-xs text-gold/80">
                {t.brandAlt.text}
              </span>
            </span>
          </Link>

          <ul className="ml-auto hidden items-center gap-1 lg:flex">
            {nav.map((item) => {
              const isActive = current === item.id;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={(e) => go(e, item.href)}
                    aria-current={isActive ? "location" : undefined}
                    className={`group relative block rounded-full px-4 py-2 label whitespace-nowrap transition-colors duration-300 ${
                      overLight
                        ? isActive
                          ? "text-ink"
                          : "text-ink/60 hover:text-ink"
                        : isActive
                          ? "text-bone"
                          : "text-bone-soft/70 hover:text-bone"
                    }`}
                  >
                    {item.label}
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-4 bottom-1 h-px origin-left bg-gold transition-transform duration-500 ease-[var(--ease-gallery)] ${
                        isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                      }`}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* A full page load: the other language has its own root layout. */}
          <a
            href={localePath(other, path)}
            hrefLang={other}
            lang={other}
            title={t.switcher.title}
            className={`ml-auto rounded-full px-3 py-2 transition-colors hover:text-gold lg:ml-1 ${
              other === "hi" ? "font-sans text-sm" : "label"
            } ${overLight ? "text-ink/70" : "text-bone-soft/80"}`}
          >
            {t.switcher.label}
          </a>

          <SoundToggle on={t.sound.on} off={t.sound.off} className={overLight ? "text-ink/70" : "text-bone-soft/80"} />

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="site-menu"
            className={`flex items-center gap-3 rounded-full border py-2 pr-3 pl-4 transition-colors hover:border-gold hover:text-gold ${
              overLight ? "border-ink/25" : "border-bone-soft/25"
            }`}
          >
            <span className="label">{open ? t.menu.close : t.menu.open}</span>
            <span aria-hidden="true" className="relative block h-3 w-5">
              <span
                className={`absolute left-0 h-px w-full bg-current transition-all duration-500 ease-[var(--ease-gallery)] ${
                  open ? "top-1.5 rotate-45" : "top-0.5"
                }`}
              />
              <span
                className={`absolute left-0 h-px bg-current transition-all duration-500 ease-[var(--ease-gallery)] ${
                  open ? "top-1.5 w-full -rotate-45" : "top-2.5 w-3/5"
                }`}
              />
            </span>
          </button>

          {/* Reading progress along the lower edge of the bar. */}
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute inset-x-6 -bottom-px h-px overflow-hidden transition-opacity duration-500 ${
              scrolled && !open ? "opacity-100" : "opacity-0"
            }`}
          >
            <span
              ref={progressRef}
              className="block h-full origin-left scale-x-[var(--progress,0)] bg-gradient-to-r from-gold/0 via-gold to-kumkum"
            />
          </span>
        </nav>
      </header>

      <div
        id="site-menu"
        inert={!open}
        aria-hidden={!open}
        data-lenis-prevent
        className={`fixed inset-0 z-40 overflow-y-auto bg-night text-bone-soft transition-[clip-path] duration-[900ms] ease-[var(--ease-gallery)] ${
          open ? "[clip-path:inset(0_0_0_0)]" : "[clip-path:inset(0_0_100%_0)]"
        }`}
      >
        <div className="mx-auto grid min-h-full max-w-6xl content-center gap-12 px-6 pt-28 pb-14 md:grid-cols-[1fr_2fr]">
          <div>
            <p className="label text-gold">{t.menu.explore}</p>
            <ul className="mt-6 space-y-4">
              {nav.map((item, i) => (
                <li
                  key={item.href}
                  className={`transition-all duration-700 ease-[var(--ease-gallery)] ${
                    open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
                  }`}
                  style={{ transitionDelay: open ? `${250 + i * 60}ms` : "0ms" }}
                >
                  <Link href={item.href} onClick={(e) => go(e, item.href)} className="font-display text-2xl italic hover:text-gold">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <ContinueReading className="mt-12" onNavigate={() => setOpen(false)} />
          </div>
          <ol className="border-t border-bone/20">
            {kandas.map((k, i) => (
              <li
                key={k.slug}
                className={`border-b border-bone/20 transition-all duration-700 ease-[var(--ease-gallery)] ${
                  open ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
                }`}
                style={{ transitionDelay: open ? `${300 + i * 60}ms` : "0ms" }}
              >
                <Link
                  href={localePath(lang, `/#kanda-${k.slug}`)}
                  onClick={(e) => go(e, localePath(lang, `/#kanda-${k.slug}`))}
                  className="group flex items-baseline gap-6 py-4 transition-colors hover:text-gold"
                >
                  <span className="label w-8 opacity-50">{String(i + 1).padStart(2, "0")}</span>
                  <span className="font-display text-2xl uppercase transition-transform duration-500 ease-[var(--ease-gallery)] group-hover:translate-x-3 sm:text-4xl">
                    {k.short}
                  </span>
                  <span lang={k.alt.lang} className="ml-auto hidden font-sanskrit text-lg text-gold sm:inline">
                    {k.alt.text}
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </>
  );
}
