/**
 * The site's languages. English lives at the root (/kandas/bala) and Hindi
 * under /hi (/hi/kandas/bala); internally every route sits under app/[lang].
 * Safe to import from both server and client code.
 */
export const locales = ["en", "hi"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

export const hasLocale = (value: string): value is Locale => (locales as readonly string[]).includes(value);

/** Open Graph locale for each language. */
export const ogLocale: Record<Locale, string> = { en: "en_IN", hi: "hi_IN" };

/** The public address of a page in a language. `path` starts with "/", e.g. "/kandas/bala" or "/#epic". */
export function localePath(lang: Locale, path: string): string {
  if (lang === defaultLocale) return path;
  if (path === "/") return `/${lang}`;
  if (path.startsWith("/#")) return `/${lang}${path.slice(1)}`;
  return `/${lang}${path}`;
}

/**
 * Splits a pathname into its language and the language-free path. It accepts
 * both the public form (/kandas/bala) and the internal one (/en/kandas/bala)
 * that prerendered pages see, so server and client agree.
 */
export function splitLocale(pathname: string): { lang: Locale; path: string } {
  for (const lang of locales) {
    if (pathname === `/${lang}`) return { lang, path: "/" };
    if (pathname.startsWith(`/${lang}/`)) return { lang, path: pathname.slice(lang.length + 1) };
  }
  return { lang: defaultLocale, path: pathname };
}
