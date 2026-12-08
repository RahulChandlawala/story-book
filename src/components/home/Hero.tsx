import Image from "next/image";
import Link from "next/link";
import { paintings } from "@/content/paintings";

const TITLE = "RAMAYANA";

const COLUMNS = [
  "An epic of 24,000 verses, by the sage Valmiki.",
  "Duty, devotion, exile and return.",
  "Told through paintings. Scroll to begin.",
];

export function Hero() {
  const painting = paintings.hero;
  return (
    <section
      data-hero="section"
      data-mood="dawn"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-night pt-[var(--header-h)]"
    >
      {/* The painting, centred like a plate in a catalogue */}
      <div className="relative flex flex-1 items-center justify-center py-10">
        <div
          data-hero="frame"
          data-reveal
          className="relative h-[58svh] max-h-[720px] min-h-[340px] overflow-hidden"
          style={{ aspectRatio: `${painting.width} / ${painting.height}` }}
        >
          <Image
            src={painting.src}
            alt={painting.alt}
            fill
            preload
            fetchPriority="high"
            sizes="(min-width: 1024px) 34vw, 70vw"
            className="object-cover"
          />
        </div>

        {/* Title across the painting, inverted where it overlaps */}
        <h1
          id="hero-title"
          data-hero="title"
          className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 text-center font-display text-[clamp(3.4rem,15vw,15rem)] leading-[0.8] font-normal text-bone-soft mix-blend-difference"
        >
          <span className="sr-only">Ramayana</span>
          <span aria-hidden="true" className="inline-flex overflow-hidden pb-[0.06em]">
            {TITLE.split("").map((letter, i) => (
              <span key={i} data-hero="letter" data-reveal className="inline-block">
                {letter}
              </span>
            ))}
          </span>
        </h1>

        <p
          data-hero="detail"
          data-reveal
          className="absolute top-[calc(50%_-_clamp(3.4rem,15vw,15rem)*0.62)] left-[6vw] font-display text-[clamp(1rem,2vw,1.6rem)] italic text-bone-soft"
        >
          the
        </p>
        <p
          data-hero="detail"
          data-reveal
          className="absolute top-[calc(50%_+_clamp(3.4rem,15vw,15rem)*0.48)] right-[6vw] text-right font-display text-[clamp(1rem,2vw,1.6rem)] italic text-bone-soft"
        >
          of Valmiki
          <span lang="sa" className="ml-3 font-sanskrit not-italic text-gold">
            रामायणम्
          </span>
        </p>
      </div>

      {/* Catalogue footer: three short columns and the plate caption */}
      <div className="relative z-10 mx-auto grid w-full max-w-6xl gap-6 px-6 pb-10 text-[0.8rem] leading-relaxed text-bone-soft/80 md:grid-cols-4">
        {COLUMNS.map((text, i) => (
          <p key={i} data-hero="detail" data-reveal className={i > 0 ? "hidden md:block" : ""}>
            {text}
          </p>
        ))}
        <div data-hero="detail" data-reveal className="flex flex-col items-start gap-4 md:items-end md:text-right">
          <p>
            <span className="block font-display text-sm italic text-bone-soft">{painting.title}</span>
            <span className="label block opacity-70">{painting.artist}</span>
          </p>
          <Link href="#kandas" className="label border-b border-current pb-1 transition-opacity hover:opacity-60">
            Begin the journey
          </Link>
        </div>
      </div>
    </section>
  );
}
