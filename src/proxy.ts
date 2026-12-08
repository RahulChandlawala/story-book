import { NextResponse, type NextRequest } from "next/server";
import { chapters } from "@/content/chapters";
import { characterSlug, characters } from "@/content/characters";
import { kandas } from "@/content/kandas";

/** Every story page that exists. */
const KNOWN = new Set([
  ...kandas.map((k) => `/kandas/${k.slug}`),
  ...chapters.map((c) => `/kandas/${c.kanda}/${c.slug}`),
  ...characters.map((c) => `/characters/${characterSlug(c.name)}`),
]);

/**
 * With Cache Components a page's own notFound() runs after the shell has
 * streamed, so the status is already 200. Checking the slug here first lets an
 * unknown kanda, chapter or character answer with a true 404.
 */
export function proxy(request: NextRequest) {
  const path = request.nextUrl.pathname.replace(/\/$/, "");
  if (KNOWN.has(path)) return NextResponse.next();
  // An unmatched route renders the site's not-found page with a 404 status.
  return NextResponse.rewrite(new URL("/not-found", request.url));
}

export const config = {
  matcher: ["/kandas/:path+", "/characters/:path+"],
};
