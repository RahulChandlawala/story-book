/**
 * Renders a social share card (1200×630) for every page, in every language,
 * into public/share/. A real browser draws them, so Devanagari is shaped
 * correctly and the type matches the site.
 *
 * Needs a running production site and Microsoft Edge or Chrome:
 *
 *   npm run build && npm start        (in one terminal)
 *   npm run share-cards               (in another)
 *
 *   SITE=http://localhost:3000 npm run share-cards    to use another address
 *   ONLY=chapter npm run share-cards                  to make one kind only
 *                                                     (home, kanda, chapter, character, family)
 *
 * Re-run after changing a title, a summary or a painting's framing, then
 * commit public/share.
 */
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { chromium } from "playwright-core";

const SITE = process.env.SITE ?? "http://localhost:3000";
const ONLY = process.env.ONLY;
const OUT = path.resolve("public/share");
const W = 1200;
const H = 630;

/** Every address, from the sitemap. */
async function pages() {
  const xml = await (await fetch(`${SITE}/sitemap.xml`)).text();
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
}

/** "/hi/kandas/bala/x" → { lang: "hi", route: "/kandas/bala/x" } */
function split(pathname) {
  const hi = pathname === "/hi" || pathname.startsWith("/hi/");
  return { lang: hi ? "hi" : "en", route: (hi ? pathname.slice(3) : pathname) || "/" };
}

/** The file a page's card is saved as, and what kind of page it is. */
function describe(route) {
  const parts = route.split("/").filter(Boolean);
  if (parts.length === 0) return { kind: "home", name: "home" };
  if (parts[0] === "characters" && parts.length === 1) return { kind: "family", name: "family" };
  if (parts[0] === "characters") return { kind: "character", name: `character-${parts[1]}` };
  if (parts.length === 2) return { kind: "kanda", name: `kanda-${parts[1]}` };
  return { kind: "chapter", name: `chapter-${parts[1]}-${parts[2]}` };
}

/** Reads what a card needs from the live page. */
function extract(kind) {
  const meta = (p) => document.querySelector(`meta[property="${p}"]`)?.content ?? "";
  const ld = JSON.parse(document.querySelector('script[type="application/ld+json"]')?.textContent ?? "{}");
  const data = { site: meta("og:site_name") || document.title.split(" · ").pop(), title: "", sub: "", kicker: "", painting: "", crop: null, arch: null };
  const fileOf = (img) => new URL(img.src).searchParams.get("url") ?? img.src;

  if (kind === "chapter") {
    const img = document.querySelector("[data-cover-image] img");
    data.title = ld.headline;
    data.sub = ld.description;
    data.kicker = ld.isPartOf?.name ?? "";
    data.painting = fileOf(img);
    data.crop = { position: img.style.objectPosition, origin: img.style.transformOrigin, scale: img.style.scale || "1" };
  } else if (kind === "kanda") {
    data.title = ld.name;
    data.sub = meta("og:title").split(": ").slice(1).join(": ");
    data.kicker = data.site;
    data.painting = new URL(meta("og:image")).pathname;
    data.crop = { position: "50% 38%", origin: "50% 38%", scale: "1" };
  } else if (kind === "character") {
    const inner = document.querySelector("[data-arch-image] > div");
    data.title = ld.mainEntity?.name;
    // The role alone ("His wife") means little out of context: use the first sentence.
    data.sub = meta("og:description").split(/(?<=[.।])\s/)[0];
    data.kicker = data.site;
    data.painting = fileOf(inner.querySelector("img"));
    data.arch = inner.getAttribute("style");
  } else if (kind === "family") {
    data.title = document.querySelector("h1")?.textContent ?? "";
    data.sub = meta("og:description").split(/(?<=[.।])\s/)[0];
    data.kicker = data.site;
    data.painting = document.querySelector("[data-share-painting]")?.getAttribute("data-share-painting") ?? "";
    data.crop = { position: "50% 30%", origin: "50% 30%", scale: "1" };
  } else {
    data.title = data.site;
    data.sub = meta("og:title").split(": ").slice(1).join(": ");
    data.kicker = "";
    data.painting = new URL(meta("og:image")).pathname;
    data.crop = { position: "50% 50%", origin: "50% 50%", scale: "1" };
  }
  return data;
}

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function card(d, lang, kind) {
  const hi = lang === "hi";
  const titleSize = d.title.length > 24 ? 62 : d.title.length > 16 ? 76 : 92;
  const painting = `${SITE}${d.painting}`;
  const art = d.arch
    ? `<div class="arch"><div style="${d.arch}"><img src="${painting}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover"></div></div>`
    : `<img class="bg" src="${painting}" style="object-position:${d.crop.position};transform-origin:${d.crop.origin};scale:${d.crop.scale}">`;
  return `<!doctype html><html lang="${lang}"><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,opsz,wght@0,6..96,400;1,6..96,400&family=Montserrat:wght@500&family=Tiro+Devanagari+Hindi:ital@0;1&family=Mukta:wght@400;500&display=block" rel="stylesheet">
<style>
*{box-sizing:border-box;margin:0}
body{width:${W}px;height:${H}px;overflow:hidden;background:#0a0908;color:#e6e1d8;position:relative;font-family:${hi ? "'Mukta'" : "'Montserrat'"},sans-serif}
.bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.shade{position:absolute;inset:0;background:${d.arch ? "linear-gradient(90deg,#0a0908 0%,#0a0908 38%,rgba(10,9,8,.85) 100%)" : "linear-gradient(to top,rgba(10,9,8,.97) 0%,rgba(10,9,8,.8) 34%,rgba(10,9,8,.25) 66%,rgba(10,9,8,.55) 100%)"}}
.arch{position:absolute;left:96px;top:104px;width:330px;height:440px;border-radius:999px 999px 0 0;overflow:hidden;outline:1px solid #a88449;outline-offset:10px;background:#151311}
.arch>div{position:absolute;inset:0}
.arch>div>div{position:absolute}
.brand{position:absolute;top:44px;left:64px;display:flex;align-items:center;gap:14px;color:#c9a45c}
.brand svg{width:34px;height:34px}
.brand b{font:500 15px 'Montserrat';letter-spacing:.34em;text-transform:uppercase;color:#e6e1d8}
.text{position:absolute;left:${d.arch ? "500px" : "64px"};right:64px;bottom:60px}
.kicker{color:#c9a45c;font:500 ${hi ? 24 : 17}px ${hi ? "'Mukta'" : "'Montserrat'"};letter-spacing:${hi ? 0 : ".3em"};text-transform:uppercase;margin-bottom:18px}
h1{font:400 ${titleSize}px/${hi ? 1.3 : 1.02} ${hi ? "'Tiro Devanagari Hindi'" : "'Bodoni Moda'"},serif;color:#e6e1d8;${d.arch ? "" : "max-width:1000px"}}
p{margin-top:20px;font:${hi ? "400 30px/1.5 'Tiro Devanagari Hindi'" : "italic 400 30px/1.4 'Bodoni Moda'"},serif;color:rgba(230,225,216,.82);max-width:${d.arch ? "620px" : "880px"}}
.rule{position:absolute;left:0;right:0;bottom:0;height:6px;background:linear-gradient(90deg,transparent,#a88449,#db5640)}
</style></head><body>
${d.arch ? `<div class="shade"></div>${art}` : `${art}<div class="shade"></div>`}
<div class="brand"><svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M8 3 C 18 10, 18 22, 8 29"/><path d="M8 3 V 29" stroke-width=".9"/><path d="M3 16 H 29"/><path d="M25.5 12.5 L 29 16 L 25.5 19.5"/></svg><b>${hi ? "" : esc(d.site)}</b></div>
<div class="text">${d.kicker && kind !== "home" ? `<div class="kicker">${esc(d.kicker)}</div>` : ""}<h1>${esc(d.title)}</h1>${d.sub ? `<p>${esc(d.sub)}</p>` : ""}</div>
<div class="rule"></div></body></html>`;
}

const browser = await chromium.launch({ channel: process.env.BROWSER ?? "msedge", headless: true });
const context = await browser.newContext({ viewport: { width: W, height: H }, serviceWorkers: "block" });
const page = await context.newPage();
let count = 0;

for (const pathname of await pages()) {
  const { lang, route } = split(pathname);
  const { kind, name } = describe(route);
  if (ONLY && ONLY !== kind) continue;

  await page.goto(`${SITE}${pathname}`, { waitUntil: "networkidle" });
  const data = await page.evaluate(`(${extract})(${JSON.stringify(kind)})`);

  await page.setContent(card(data, lang, kind), { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  const jpg = await page.screenshot({ type: "jpeg", quality: 76 });

  await mkdir(path.join(OUT, lang), { recursive: true });
  await writeFile(path.join(OUT, lang, `${name}.jpg`), jpg);
  count++;
  console.log(`${lang}/${name}.jpg`);
}

await browser.close();
console.log(`\n${count} cards in public/share`);
