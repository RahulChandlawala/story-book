import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Painting } from "@/components/ui/Painting";
import { getKanda, kandas } from "@/content/kandas";
import { AnimationDirector } from "@/lib/animation/AnimationDirector";

export function generateStaticParams() {
  return kandas.map((k) => ({ slug: k.slug }));
}

export async function generateMetadata({ params }: PageProps<"/kandas/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const kanda = getKanda(slug);
  if (!kanda) return {};
  return {
    title: kanda.name,
    description: kanda.intro,
    openGraph: { images: [{ url: kanda.painting.src }] },
  };
}

/**
 * Kanda overview. The full chapter-by-chapter reading experience arrives in
 * Phase 3; for now this lists the chapters so links from the homepage land.
 */
export default async function KandaPage({ params }: PageProps<"/kandas/[slug]">) {
  const { slug } = await params;
  const kanda = getKanda(slug);
  if (!kanda) notFound();

  return (
    <article className="ground-bone min-h-dvh pt-[calc(var(--header-h)+4rem)] pb-28">
      <div className="mx-auto max-w-6xl px-6">
        <Link href={`/#kanda-${kanda.slug}`} className="label border-b border-current pb-1 hover:opacity-60">
          Back to the journey
        </Link>

        <header className="mt-16 text-center">
          <p className="label opacity-60">
            Kanda {kanda.order} of {kandas.length}
          </p>
          <h1 className="mt-6 font-display text-[clamp(3.5rem,11vw,9rem)] leading-[0.85]">
            {kanda.name.replace(" Kanda", "")}
            <span className="label ml-3 align-top opacity-70">Kanda</span>
          </h1>
          <p className="mt-4 font-display text-xl italic opacity-70">{kanda.meaning}</p>
          <p lang="sa" className="mt-3 font-sanskrit text-2xl text-gold">
            {kanda.devanagari}
          </p>
        </header>

        <div className="mx-auto mt-16 max-w-2xl">
          <Painting painting={kanda.painting} sizes="(min-width: 768px) 672px, 90vw" priority />
        </div>

        <p className="mx-auto mt-16 max-w-xl text-center text-sm leading-relaxed">{kanda.intro}</p>

        <ol className="mx-auto mt-16 max-w-xl border-t border-current/20">
          {kanda.chapters.map((c, i) => (
            <li key={c.slug} id={c.slug} className="flex scroll-mt-32 items-baseline gap-5 border-b border-current/20 py-4">
              <span className="label opacity-50">{String(i + 1).padStart(2, "0")}</span>
              <span className="font-display text-xl">{c.title}</span>
              <span className="label ml-auto opacity-40">Soon</span>
            </li>
          ))}
        </ol>
        <p className="mt-8 text-center font-display italic opacity-60">
          The chapter-by-chapter reading experience arrives in the next phase.
        </p>
      </div>
      <AnimationDirector />
    </article>
  );
}
