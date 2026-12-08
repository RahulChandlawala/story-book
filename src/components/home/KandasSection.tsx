import { library } from "@/i18n/server";
import { KandaDetails } from "@/components/story/KandaDetails";
import { KandaScene } from "@/components/story/KandaScene";
import { Fragment } from "react";

const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII"] as const;

export async function KandasSection() {
  const { ui: t, kandas } = await library();
  return (
    <div id="kandas" className="scroll-mt-[var(--header-h)]">
      <section aria-labelledby="kandas-title" data-mood="night" className="bg-night py-28 sm:py-36">
        <div className="mx-auto max-w-6xl px-6">
          <h2 id="kandas-title" className="text-center font-display leading-none">
            <span className="block font-display text-2xl italic">{t.kandasSection.before}</span>{" "}
            <span data-anim="drift" data-drift="4" data-split="chars" data-reveal className="block text-[clamp(3.5rem,13vw,11rem)] uppercase">
              {t.kandasSection.title}
            </span>{" "}
            <span className="label mt-2 block opacity-60">{t.kandasSection.after}</span>
          </h2>

          <nav aria-label={t.kandasSection.index} className="mx-auto mt-20 max-w-3xl">
            <ol className="border-t border-bone/25">
              {kandas.map((k, i) => (
                <li key={k.slug} data-anim="rise" data-reveal className="border-b border-bone/25">
                  <a
                    href={`#kanda-${k.slug}`}
                    className="group grid grid-cols-[3rem_1fr_auto] items-baseline gap-4 py-4 transition-colors hover:text-bone"
                  >
                    <span className="label opacity-50">{ROMAN[i]}</span>
                    <span className="font-display text-2xl transition-transform duration-500 ease-[var(--ease-gallery)] group-hover:translate-x-2 sm:text-3xl">
                      {k.name}
                      <span className="ml-4 hidden font-display text-base italic opacity-60 sm:inline">{k.meaning}</span>
                    </span>
                    <span lang={k.alt.lang} className="font-sanskrit text-gold">
                      {k.alt.text}
                    </span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </div>
      </section>

      {kandas.map((kanda, i) => (
        <Fragment key={kanda.slug}>
          <KandaScene kanda={kanda} roman={ROMAN[i]} />
          <KandaDetails kanda={kanda} roman={ROMAN[i]} />
        </Fragment>
      ))}
    </div>
  );
}
