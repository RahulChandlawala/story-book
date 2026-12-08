import { paintings } from "@/content/paintings";
import type { Painting } from "@/types/content";

export function SiteFooter() {
  const credits: Painting[] = Object.values(paintings);
  return (
    <footer id="sources" className="border-t border-bone/20 bg-night text-bone-soft">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <div className="grid gap-14 md:grid-cols-2">
          <div>
            <h2 className="font-display text-5xl">
              Sources{" "}<span className="ml-2 label align-top text-[0.6rem] opacity-60">and credits</span>
            </h2>
            <p className="mt-8 max-w-md text-sm leading-relaxed opacity-80">
              This telling follows the Valmiki Ramayana. The summaries are our own retellings, not
              translations; verses quoted in Sanskrit carry their kanda, sarga and verse number. Where
              later or regional traditions such as the Ramcharitmanas or the Kamba Ramayanam tell an
              episode differently, we say so in a separate note.
            </p>
          </div>
          <div>
            <p className="label opacity-60">Paintings</p>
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
            <p className="mt-4 text-xs opacity-50">All paintings are in the public domain, via Wikimedia Commons.</p>
          </div>
        </div>
        <p lang="sa" className="mt-20 text-center font-sanskrit text-xl text-gold">
          ॥ श्री राम ॥
        </p>
      </div>
    </footer>
  );
}
