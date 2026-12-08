import { defaultLocale, localePath, locales, type Locale } from "./locales";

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
