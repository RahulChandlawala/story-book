# Ramayana: An Illustrated Journey

An immersive, scroll-driven retelling of Valmiki's Ramayana, told through real paintings. Readers move through the seven kandas the way they would walk through a gallery: each moment is a painting, framed and zoomed to the part that matters, with a single sentence beneath it. The aim is that people understand the story mostly from what they see and read very little.

- **7 kandas**, each with its own scroll-driven scene, key moments, setting and a verse from the text
- **28 chapters** (four per kanda), each a sequence of illustrated "beats"
- **18 characters**, each with a portrait cropped from a painting and a list of every chapter they appear in
- **50 paintings**, from Raja Ravi Varma to the Mewar Ramayana and Pahari schools, every one credited

## Tech stack

| Area | What it uses |
| --- | --- |
| Framework | [Next.js 16](https://nextjs.org) (App Router, Cache Components, Turbopack, React Compiler) and React 19 |
| Language | TypeScript, in strict mode with no `any` |
| Styling | Tailwind CSS v4, with design tokens in `src/app/globals.css` |
| Motion | GSAP with ScrollTrigger and SplitText, plus Lenis for smooth scrolling |
| 3D | Three.js through React Three Fiber and Drei (an ambient background that changes mood with each kanda) |
| Icons | Lucide |
| Fonts | Bodoni Moda (display), Montserrat (text) and Tiro Devanagari Sanskrit, loaded with `next/font` |

> This project runs on Next.js 16, which differs from older versions in several APIs. Before changing framework code, read the bundled docs in `node_modules/next/dist/docs/` (see `AGENTS.md`).

## Getting started

You need Node.js 20 or newer.

```bash
npm install
npm run dev
```

Then open <http://localhost:3000>.

### Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the development server |
| `npm run build` | Creates a production build; every page is prerendered |
| `npm run start` | Serves the production build |
| `npm run lint` | Runs ESLint |
| `npm run share-cards` | Regenerates the share images in `public/share` (see below) |
| `npx tsc --noEmit` | Type-checks the project |

### Environment

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | The public address of the site (for example `https://ramayana.example`). It is used for canonical links, the sitemap, `robots.txt`, social cards and structured data. On Vercel the production domain is detected automatically; otherwise it defaults to `http://localhost:3000`. |

## Project structure

```
src/
├─ app/                       Routes
│  ├─ page.tsx                Home: hero, characters, journey map, the seven kandas
│  ├─ kandas/[slug]/          One kanda
│  ├─ kandas/[slug]/[chapter] One chapter, told in beats
│  ├─ characters/[slug]/      One character and where they appear
│  ├─ not-found.tsx           404 page
│  ├─ sitemap.ts, robots.ts   SEO
│  └─ globals.css             Tailwind theme, colour tokens, base styles
├─ components/
│  ├─ home/                   Hero and kandas section
│  ├─ story/                  Characters, journey map, kanda scene and details
│  ├─ chapter/                Chapter cover, beat-by-beat story, reading progress
│  ├─ layout/                 Header, footer, page transition curtain
│  ├─ three/                  The ambient WebGL background (loaded lazily)
│  ├─ seo/                    JSON-LD structured data
│  └─ ui/                     Shared pieces such as the captioned painting
├─ content/                   All story text and painting data (see below)
├─ lib/                       Animation director, smooth scroll, image cropping, reading progress
├─ types/content.ts           The content model
└─ proxy.ts                   Returns a real 404 for unknown kanda, chapter or character URLs
public/paintings/             The painting files
```

## Content

Components never hard-code story text: everything lives in `src/content`, typed by `src/types/content.ts`.

| File | Contents |
| --- | --- |
| `paintings.ts` | Every painting: file, size, title, artist, alt text and source URL |
| `kandas.ts` | The seven kandas: intro, setting, scene "shots", key moments and chapter list |
| `chapters/*.ts` | The chapters of each kanda, put into reading order by `chapters/index.ts` |
| `characters.ts` | The characters, their side (Ayodhya, allies or Lanka) and their portrait crop |
| `journey.ts` | Stops on Rama's journey for the map |
| `verses.ts` | Sanskrit verses, with transliteration, translation and citation |
| `site.ts` | Site name, description, URL and navigation |

### Framing a painting

Every image view is a **frame**: a painting, a focus point (`x` and `y` as fractions from 0 to 1 of its width and height) and a zoom. Use the `at()` helper:

```ts
import { at } from "./frame";

at(paintings.lankaDahan, 0.5, 0.04, 1); // whole width, near the top
at(paintings.meghanada, 0.426, 0.357, 3); // a close-up on one figure
```

`src/lib/crop.ts` keeps the view inside the painting, so a frame never shows past its edges. Check new frames at both a wide desktop size and a narrow phone size: chapter covers fill the whole screen, so a tall painting shows only a horizontal band of itself on desktop.

### Adding a chapter

1. Add the painting file to `public/paintings/` and an entry to `src/content/paintings.ts`, including its `source` URL.
2. Add a `Chapter` to the right file in `src/content/chapters/`. It has a cover frame, a `cast` (character names) and a list of beats:
   - `scene`: a frame and one sentence
   - `verse`: a frame and a `ScriptureVerse`
   - `note`: a frame and a `TraditionNote`, for where retellings differ
3. Add the matching `{ slug, title }` to that kanda's `chapters` in `src/content/kandas.ts`.

Pages, the sitemap, the character "Appears in" lists and the 404 proxy all pick up the new chapter automatically.

### Writing rules

- **Valmiki is the source.** Every sentence is an original retelling of the Valmiki Ramayana, not a translation and not invented.
- **Other traditions are labelled.** Where later retellings differ (the Ramcharitmanas, folk traditions, scholarship), the difference goes in a `note` beat that names its source, never into the main story.
- **No made-up scripture.** Verses are quoted with a `kanda.sarga.verse` citation, and the English is marked as a translation.
- **Show, don't tell.** One short sentence per beat, so the painting carries the moment.

## Accessibility and performance

- **Motion:** all animation respects `prefers-reduced-motion`, and content hidden for reveal animations stays reachable by screen readers.
- **Contrast:** colour tokens meet WCAG AA contrast on both the dark and the light (bone) backgrounds.
- **Navigation:** every page has a skip link, visible focus outlines, a labelled navigation and correct heading order. Devanagari text is marked `lang="sa"`.
- **Images:** they are served as AVIF or WebP through `next/image`, and only each page's main image is preloaded.
- **Loading:** the Three.js background is split into its own bundle. It loads only on the client once the page is idle, and only when the device supports WebGL and the reader hasn't asked for reduced motion or data saving.
- **Sound:** optional ambient sound, off by default and remembered per browser. It is synthesised live with the Web Audio API (a drone, wind, waves, bells, birds and drums, mixed differently for each kanda), so there are no audio files. It starts only after a tap, pauses in background tabs, and muting suspends the audio engine completely. The code is in `src/lib/audio/`.
- **Offline reading:** a small hand-written service worker (`public/sw.js`, registered in production only) keeps the pages and paintings a reader has opened, so they open again without a connection. Pages are fetched fresh when online and served from the saved copy when the network fails or is slow; a page never opened shows a short offline page in the reader's language. Nothing is downloaded in advance, and the saved copies are capped. When the site changes, bump `VERSION` in `sw.js` to clear old copies.
- **Share cards:** every page has a 1200×630 preview image for social links, in both languages (110 in all, in `public/share`). They are drawn in a real browser by `scripts/share-cards.mjs`, so Devanagari is shaped correctly and the type matches the site. With the production site running (`npm run build && npm start`), run `npm run share-cards` (needs Microsoft Edge or Chrome; `SITE=` sets the address, `ONLY=home|kanda|chapter|character|family` limits the run). Re-run it after changing a title, a summary or a painting's framing, then commit `public/share`.
- **SEO:** canonical URLs, Open Graph cards, a sitemap with images, and schema.org data (WebSite, CreativeWorkSeries, Article and ProfilePage).

## Deployment

The site builds to static, prerendered pages plus a small proxy, and deploys to any host that runs Next.js 16. On [Vercel](https://vercel.com), import the repository; no configuration is needed. Elsewhere, set `NEXT_PUBLIC_SITE_URL`, then run `npm run build` and `npm run start`.

## Credits

**Text.** All retellings are original, based on the Valmiki Ramayana.

**Paintings.** The paintings come from [Wikimedia Commons](https://commons.wikimedia.org) and museum open-access collections, including the Los Angeles County Museum of Art, the Cleveland Museum of Art, the Metropolitan Museum of Art and the British Library. They are public domain, with one exception: the photograph of the Malwa-school *Rama with Lakshmana, Hanuman, Vibhishana and Jambavan* is by Sailko and licensed under [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/).

Every painting's title, artist and source link appears in `src/content/paintings.ts` and in the site's **Sources and credits** footer.
