import { defaultLocale, localePath, locales, ogLocale, type Locale } from "./locales";
import { ui } from "./ui";

/** Canonical address plus hreflang links to every edition of the same page. */
export function alternates(lang: Locale, path: string): { canonical: string; languages: Record<string, string> } {
  return {
    canonical: localePath(lang, path),
    languages: {
      ...Object.fromEntries(locales.map((l) => [l, localePath(l, path)])),
      "x-default": localePath(defaultLocale, path),
    },
  };
}

/** Share-card size: the standard for Open Graph and large Twitter cards. */
export const SHARE = { width: 1200, height: 630 } as const;

/**
 * The share card for a page, made by `npm run share-cards` into public/share.
 * `name` is the card's file name, e.g. "chapter-bala-the-first-verse".
 */
export function shareImage(lang: Locale, name: string, alt: string) {
  return [{ url: `/share/${lang}/${name}.jpg`, ...SHARE, alt }];
}

/**
 * Open Graph fields every page needs. A page's own `openGraph` replaces the
 * layout's wholesale, so the site name and locale must be repeated there.
 */
export function openGraphBase(lang: Locale) {
  return {
    siteName: ui[lang].site.name,
    locale: ogLocale[lang],
    alternateLocale: locales.filter((l) => l !== lang).map((l) => ogLocale[l]),
  };
}
