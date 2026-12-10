import type { ReactNode } from "react";
import { coverStyle } from "@/components/chapter/ChapterParts";
import { lankaOutline, mainlandOutline, stopChapters } from "@/content/journey";
import { library } from "@/i18n/server";
import type { JourneyStop } from "@/types/content";
import { JourneyStops, type PanelStop } from "./JourneyStops";

/* Equirectangular projection: 50 units per degree, framed on 72–88°E, 6–28°N. */
const W = 800;
const H = 1100;
const project = (lat: number, lon: number): [number, number] => [(lon - 72) * 50, (28 - lat) * 50];
const at = (s: JourneyStop) => project(s.lat, s.lon);
const outline = (points: [number, number][]) =>
  points.map(([lat, lon], i) => `${i ? "L" : "M"}${project(lat, lon).join(" ")}`).join(" ") + " Z";

function line(from: JourneyStop, to: JourneyStop, bend = 0): string {
  const [x1, y1] = at(from);
  const [x2, y2] = at(to);
  if (!bend) return `M${x1} ${y1} L${x2} ${y2}`;
  // Bend the segment sideways by `bend` units at its midpoint.
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  const len = Math.hypot(x2 - x1, y2 - y1) || 1;
  const cx = mx + ((y2 - y1) / len) * bend;
  const cy = my - ((x2 - x1) / len) * bend;
  return `M${x1} ${y1} Q${cx} ${cy} ${x2} ${y2}`;
}

/** A glowing marker at the head of a route line. */
function Traveller({ who, tone }: { who: "rama" | "sita"; tone: string }) {
  return (
    <g data-journey-traveller={who} style={{ visibility: "hidden" }}>
      <circle r="22" fill={tone} opacity="0.18" />
      <circle r="11" fill={tone} opacity="0.35" />
      <circle r="6" fill="#e6e1d8" />
    </g>
  );
}

function Stop({ stop, label, tone = "#e6e1d8" }: { stop: JourneyStop; label: string; tone?: string }) {
  const [x, y] = at(stop);
  const right = stop.labelSide === "right";
  const tx = right ? x + 24 : x - 24;
  const anchor = right ? "start" : "end";
  return (
    <g
      data-journey-stop
      data-journey-stop-id={stop.id}
      role="button"
      tabIndex={0}
      aria-pressed="false"
      aria-label={label}
      className="cursor-pointer"
      style={{ transformOrigin: `${x}px ${y}px` }}
    >
      {/* A generous, invisible target: the dot alone is too small to tap. */}
      <circle cx={x} cy={y} r="46" fill="transparent" />
      <circle data-stop-ring cx={x} cy={y} r="16" fill="none" stroke={tone} strokeOpacity="0.4" />
      <circle cx={x} cy={y} r="6" fill={tone} />
      <text x={tx} y={y - 4} textAnchor={anchor} className="fill-bone-soft font-display italic" fontSize="34">
        {stop.place}
      </text>
      <text x={tx} y={y + 24} textAnchor={anchor} className="fill-bone-soft/70 font-sans uppercase" fontSize="15" letterSpacing="3">
        {stop.event}
      </text>
    </g>
  );
}

function Step({ children }: { children: ReactNode }) {
  return <g data-journey-step>{children}</g>;
}

/**
 * Rama's route across the subcontinent, drawn as the reader scrolls:
 * Mithila first, then the long road of exile south to Lanka, Sita's
 * abduction in red, and the flight home in gold.
 */
export async function JourneyMap() {
  const { ui, journey, getChapter, getKanda, href } = await library();
  const t = ui.journey;
  const { start: journeyStart, mithila, route: exileRoute } = journey;
  const stops = [journeyStart, ...exileRoute];
  const lanka = exileRoute.find((s) => s.id === "lanka");

  const panelStops: PanelStop[] = [journeyStart, mithila, ...exileRoute].map((stop) => ({
    id: stop.id,
    place: stop.place,
    event: stop.event,
    chapters: (stopChapters[stop.id] ?? []).map((id) => {
      const [kandaSlug, slug] = id.split("/");
      const chapter = getChapter(kandaSlug, slug);
      const kanda = getKanda(kandaSlug);
      // A typo in stopChapters should fail the build, not show an empty row.
      if (!chapter || !kanda) throw new Error(`Journey stop "${stop.id}" lists an unknown chapter: ${id}`);
      return {
        href: href(`/kandas/${kanda.slug}/${chapter.slug}`),
        title: chapter.title,
        kandaName: kanda.name,
        cover: { src: chapter.cover.painting.src, style: coverStyle(chapter.cover) },
      };
    }),
  }));
  const stopLabel = (stop: JourneyStop) =>
    t.stopLabel(stop.place, stop.event, panelStops.find((s) => s.id === stop.id)?.chapters.length ?? 0);

  return (
    <section
      id="journey"
      aria-labelledby="journey-title"
      data-journey
      data-mood="night"
      className="relative bg-night text-bone-soft motion-safe:h-[520svh]"
    >
      <div className="overflow-hidden motion-safe:sticky motion-safe:top-0 motion-safe:h-svh">
        <div className="mx-auto grid h-full max-w-6xl items-center gap-6 px-6 pt-[var(--header-h)] md:grid-cols-[1fr_1.2fr]">
          <div className="pt-6 md:pt-0">
            <h2 id="journey-title" className="font-display leading-none">
              <span className="block text-2xl italic">{t.before}</span>{" "}
              <span data-split="chars" data-reveal className="block whitespace-nowrap text-[clamp(3rem,7vw,5.75rem)] uppercase">
                {t.title}
              </span>
            </h2>
            <p className="label mt-4 opacity-70">{t.subtitle}</p>
            <ul data-journey-aside className="mt-8 hidden space-y-2 md:block" aria-label={t.legend}>
              <li className="label flex items-center gap-3 opacity-80">
                <span className="h-px w-8 bg-bone-soft" /> {t.ramasRoad}
              </li>
              <li className="label flex items-center gap-3 opacity-80">
                <span className="h-px w-8 bg-kumkum" /> {t.sitaTaken}
              </li>
              <li className="label flex items-center gap-3 opacity-80">
                <span className="h-px w-8 bg-gold" /> {t.flightHome}
              </li>
            </ul>
            <p data-journey-aside className="mt-10 hidden max-w-xs text-xs opacity-50 md:block">
              {t.note}
            </p>
            <JourneyStops stops={panelStops} />
          </div>

          <svg
            viewBox={`0 0 ${W} ${H}`}
            className="mx-auto h-[min(78svh,100%)] w-auto max-w-full"
            role="group"
            aria-label={t.mapLabel(stops.map((s) => `${s.place}, ${s.event}`).join("; "))}
          >
            {/* Land */}
            <g aria-hidden="true" fill="#1c1916" stroke="#e6e1d8" strokeOpacity="0.25" strokeWidth="1.5">
              <path d={outline(mainlandOutline)} />
              <path d={outline(lankaOutline)} />
            </g>
            <g aria-hidden="true" stroke="#e6e1d8" strokeOpacity="0.06">
              {[10, 15, 20, 25].map((lat) => (
                <path key={lat} d={`M0 ${(28 - lat) * 50} H${W}`} />
              ))}
              {[75, 80, 85].map((lon) => (
                <path key={lon} d={`M${(lon - 72) * 50} 0 V${H}`} />
              ))}
            </g>

            <g fill="none" strokeLinecap="round">
              <Step>
                <Stop stop={journeyStart} label={stopLabel(journeyStart)} />
              </Step>
              <Step>
                <path data-journey-path d={line(journeyStart, mithila, 40)} stroke="#e6e1d8" strokeWidth="2.5" strokeOpacity="0.6" />
                <Stop stop={mithila} label={stopLabel(mithila)} />
              </Step>
              {exileRoute.map((stop, i) => (
                <Step key={stop.id}>
                  <path
                    data-journey-path
                    d={line(i === 0 ? journeyStart : exileRoute[i - 1], stop, stop.id === "lanka" ? 20 : 0)}
                    stroke="#e6e1d8"
                    strokeWidth="3"
                  />
                  <Stop stop={stop} label={stopLabel(stop)} />
                  {stop.id === "panchavati" && lanka ? (
                    <path data-journey-path data-traveller="sita" d={line(stop, lanka, -160)} stroke="#c2412b" strokeWidth="2.5" />
                  ) : null}
                </Step>
              ))}
              {lanka ? (
                <Step>
                  <path data-journey-path data-journey-home d={line(lanka, journeyStart, -260)} stroke="#a88449" strokeWidth="3" />
                  <g data-journey-stop>
                    <text x="628" y="530" textAnchor="start" className="fill-gold font-display italic" fontSize="32">
                      {t.home}
                    </text>
                    <text x="628" y="558" textAnchor="start" className="fill-gold/80 font-sans uppercase" fontSize="15" letterSpacing="3">
                      {t.homeSub}
                    </text>
                  </g>
                </Step>
              ) : null}
            </g>

            {/* Travellers, moved along the routes by AnimationDirector. */}
            <g aria-hidden="true" className="motion-reduce:hidden">
              <Traveller who="sita" tone="#c2412b" />
              <Traveller who="rama" tone="#a88449" />
            </g>
          </svg>
        </div>
      </div>
    </section>
  );
}
