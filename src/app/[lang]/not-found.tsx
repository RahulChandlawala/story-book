import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { library } from "@/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const { ui: t } = await library();
  return { title: t.notFound.title, robots: { index: false } };
}

/** A lost reader gets a painting, one line, and two ways back. */
export default async function NotFound() {
  const { ui: t, href, paintings } = await library();
  const painting = paintings.woundedJatayu;
  return (
    <section className="relative isolate flex min-h-svh items-end overflow-hidden bg-night pt-[var(--header-h)] text-bone-soft">
      <Image
        src={painting.src}
        alt=""
        fill
        sizes="100vw"
        className="-z-10 object-cover opacity-45"
        style={{ objectPosition: "84% 72%" }}
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-night via-night/60 to-night/20" />
      <div className="mx-auto w-full max-w-6xl px-6 pb-20">
        <p className="label text-gold">404</p>
        <h1 className="mt-4 max-w-3xl font-display text-[clamp(2.6rem,7vw,5.5rem)] leading-[0.95]">{t.notFound.headline}</h1>
        <div className="mt-10 flex flex-wrap gap-6">
          <Link href={href("/")} className="label border-b border-current pb-1 hover:opacity-60">
            {t.notFound.home}
          </Link>
          <Link href={href("/#kandas")} className="label border-b border-current pb-1 hover:opacity-60">
            {t.notFound.kandas}
          </Link>
        </div>
        <p className="mt-16 max-w-xs text-xs opacity-60">
          <span className="block font-display italic">{painting.title}</span>
          {painting.artist}
        </p>
      </div>
    </section>
  );
}
