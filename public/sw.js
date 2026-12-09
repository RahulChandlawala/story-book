/*
 * Offline reading. Pages and paintings the reader has opened are kept, so
 * they open again without a connection. Nothing is downloaded in advance.
 *
 * - Pages: network first (always fresh when online), the saved copy if the
 *   network fails or is very slow.
 * - Built scripts and styles (/_next/static): saved once, they never change.
 * - Paintings and optimised images: saved as they are viewed, capped.
 */

const VERSION = "v1";
const PAGES = `pages-${VERSION}`;
const STATIC = `static-${VERSION}`;
const IMAGES = `images-${VERSION}`;
const KEEP = [PAGES, STATIC, IMAGES];

const MAX_PAGES = 80;
const MAX_IMAGES = 160;
/** A page that takes longer than this on a weak connection falls back to its saved copy. */
const SLOW_MS = 6000;

self.addEventListener("install", () => self.skipWaiting());

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const names = await caches.keys();
      await Promise.all(names.filter((n) => !KEEP.includes(n)).map((n) => caches.delete(n)));
      await self.clients.claim();
    })(),
  );
});

/** Drops the oldest entries once a cache grows past its limit. */
async function trim(name, max) {
  const cache = await caches.open(name);
  const keys = await cache.keys();
  for (const key of keys.slice(0, Math.max(0, keys.length - max))) await cache.delete(key);
}

function fetchWithTimeout(request, ms) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error("slow")), ms);
    fetch(request).then(
      (response) => {
        clearTimeout(timer);
        resolve(response);
      },
      (error) => {
        clearTimeout(timer);
        reject(error);
      },
    );
  });
}

async function page(request, event) {
  const cache = await caches.open(PAGES);
  // Pages are keyed by address alone: the same page for any Accept header.
  const key = new URL(request.url).origin + new URL(request.url).pathname;
  try {
    const response = await fetchWithTimeout(request, SLOW_MS);
    // Only real pages: not errors, not redirects (a redirect cannot be replayed).
    if (response.ok && !response.redirected && response.type === "basic") {
      event.waitUntil(
        cache.put(key, response.clone()).then(() => trim(PAGES, MAX_PAGES)),
      );
    }
    return response;
  } catch {
    const saved = await cache.match(key);
    if (saved) return saved;
    return offlinePage(request);
  }
}

async function cacheFirst(request, name, max, event) {
  const cache = await caches.open(name);
  const saved = await cache.match(request);
  if (saved) return saved;
  const response = await fetch(request);
  if (response.ok) {
    event.waitUntil(
      cache.put(request, response.clone()).then(() => (max ? trim(name, max) : undefined)),
    );
  }
  return response;
}

/** Shown for a page that was never opened while online. */
function offlinePage(request) {
  const hindi = new URL(request.url).pathname.startsWith("/hi");
  const text = hindi
    ? { lang: "hi", title: "आप ऑफ़लाइन हैं", body: "यह पृष्ठ अभी सहेजा नहीं गया है। जो पृष्ठ आप पहले देख चुके हैं, वे बिना इंटरनेट के खुलेंगे।", home: "आरम्भ पर लौटें", href: "/hi" }
    : { lang: "en", title: "You are offline", body: "This page has not been saved yet. Pages you have already opened will open without a connection.", home: "Back to the start", href: "/" };
  const html = `<!doctype html><html lang="${text.lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${text.title}</title><style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#0a0908;color:#e6e1d8;font-family:Georgia,serif;text-align:center;padding:2rem}h1{font-weight:400;font-size:2.2rem;margin:0 0 1rem}p{max-width:26rem;margin:0 auto 2rem;opacity:.75;line-height:1.6;font-family:system-ui,sans-serif;font-size:.95rem}a{color:#c9a45c;font:600 .75rem system-ui,sans-serif;letter-spacing:.2em;text-transform:uppercase;border-bottom:1px solid currentColor;padding-bottom:.25rem;text-decoration:none}</style></head><body><main><h1>${text.title}</h1><p>${text.body}</p><a href="${text.href}">${text.home}</a></main></body></html>`;
  return new Response(html, { status: 503, headers: { "Content-Type": "text/html; charset=utf-8" } });
}

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // Client-side navigation data is fetched fresh; if it fails, Next.js falls
  // back to a full page load, which the rule below answers from the cache.
  if (request.headers.has("rsc") || url.searchParams.has("_rsc")) return;

  if (request.mode === "navigate") {
    event.respondWith(page(request, event));
    return;
  }
  if (url.pathname.startsWith("/_next/static/")) {
    event.respondWith(cacheFirst(request, STATIC, 0, event));
    return;
  }
  if (url.pathname.startsWith("/_next/image") || url.pathname.startsWith("/paintings/")) {
    event.respondWith(cacheFirst(request, IMAGES, MAX_IMAGES, event));
    return;
  }
  // Fonts self-hosted by next/font, and the icons, are static too.
  if (url.pathname.startsWith("/_next/") && /\.(woff2?|ttf)$/.test(url.pathname)) {
    event.respondWith(cacheFirst(request, STATIC, 0, event));
  }
});
