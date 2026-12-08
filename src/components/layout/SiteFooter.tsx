import type { Painting } from "@/types/content";
import { library } from "@/i18n/server";

export async function SiteFooter() {
  const { ui, paintings } = await library();
  const t = ui.footer;
  const credits: Painting[] = Object.values(paintings);
  return (
    <footer id="sources" className="border-t border-bone/20 bg-night text-bone-soft">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <div className="grid gap-14 md:grid-cols-2">
          <div>
            <h2 className="font-display text-5xl">
              {t.sources}{" "}<span className="ml-2 label align-top text-[0.6rem] opacity-60">{t.credits}</span>
            </h2>
            <p className="mt-8 max-w-md text-sm leading-relaxed opacity-80">{t.about}</p>
          </div>
          <div>
            <p className="label opacity-60">{t.paintings}</p>
            <ul className="mt-5 space-y-2 text-sm">
              {credits.map((p) => (
                <li key={p.src} className="flex flex-wrap gap-x-2 border-b border-bone/10 pb-2">
                  <a href={p.source} className="font-display italic hover:opacity-60" rel="noopener noreferrer" target="_blank">
                    {p.title}
                  </a>
                  <span className="opacity-60">
                    {p.artist}
                    {p.date ? `, ${p.date}` : ""}
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs opacity-50">{t.licence}</p>
          </div>
        </div>
        <p lang="sa" className="mt-20 text-center font-sanskrit text-xl text-gold">
          ॥ श्री राम ॥
        </p>
      </div>
    </footer>
  );
}
