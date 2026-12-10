import { NextResponse, type NextRequest } from "next/server";
import { chapters } from "@/content/chapters";
import { characterSlug, characters } from "@/content/characters";
import { kandas } from "@/content/kandas";
import { defaultLocale, splitLocale } from "@/i18n/locales";

/** Every page that exists, without its language prefix. */
const PAGES = new Set([
  "/",
  "/characters",
  ...kandas.map((k) => `/kandas/${k.slug}`),
  ...chapters.map((c) => `/kandas/${c.kanda}/${c.slug}`),
  ...characters.map((c) => `/characters/${characterSlug(c.name)}`),
]);

/**
 * Routes live under app/[lang]. English is served at the root, so /kandas/bala
 * is rendered from /en/kandas/bala; Hindi keeps its /hi prefix.
 *
 * Unknown pages are sent to a not-found route here, before rendering starts:
 * with Cache Components a page's own notFound() runs after the shell has
 * streamed, when the status is already 200.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const { lang, path } = splitLocale(pathname);
  const url = request.nextUrl.clone();

  // The default language has no prefix: /en/kandas/bala moves to /kandas/bala.
  if (pathname === `/${defaultLocale}` || pathname.startsWith(`/${defaultLocale}/`)) {
    url.pathname = path;
    return NextResponse.redirect(url, 308);
  }

  if (!PAGES.has(path)) {
    url.pathname = `/${lang}/missing`;
    return NextResponse.rewrite(url);
  }
  if (lang !== defaultLocale) return NextResponse.next();
  url.pathname = path === "/" ? `/${lang}` : `/${lang}${path}`;
  return NextResponse.rewrite(url);
}

export const config = {
  // Pages only: not Next's own files, the paintings, or files such as sitemap.xml.
  matcher: ["/((?!_next/|paintings/|.*\\.[a-zA-Z0-9]+$).*)"],
};
