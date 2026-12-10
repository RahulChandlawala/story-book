import type { JourneyStop } from "@/types/content";

/**
 * Rama's journey, as places are traditionally identified today. Lanka's
 * identification in particular is debated; the map is schematic.
 */
export const journeyStart: JourneyStop = {
  id: "ayodhya",
  place: "Ayodhya",
  lat: 26.8,
  lon: 82.2,
  event: "Rama’s home",
  labelSide: "left",
};

/** Before the exile: to Mithila and back. */
export const mithila: JourneyStop = {
  id: "mithila",
  place: "Mithila",
  lat: 26.73,
  lon: 85.92,
  event: "He wins Sita",
  labelSide: "left",
};

/** The road of exile, in order. */
export const exileRoute: JourneyStop[] = [
  { id: "shringaverapura", place: "Ganga", lat: 25.58, lon: 81.64, event: "Exile begins", labelSide: "right" },
  { id: "chitrakuta", place: "Chitrakuta", lat: 25.18, lon: 80.88, event: "Bharata takes the sandals", labelSide: "left" },
  { id: "panchavati", place: "Panchavati", lat: 20.0, lon: 73.79, event: "Sita is taken", labelSide: "right" },
  { id: "kishkindha", place: "Kishkindha", lat: 15.33, lon: 76.46, event: "Hanuman joins", labelSide: "right" },
  { id: "rameswaram", place: "Rameswaram", lat: 9.29, lon: 79.31, event: "A bridge is built", labelSide: "left" },
  { id: "lanka", place: "Lanka", lat: 7.6, lon: 80.7, event: "Ravana falls", labelSide: "right" },
];

/** Schematic coastline (lat, lon), clipped to the map frame. */
export const mainlandOutline: [number, number][] = [
  [28, 72], [22.3, 72], [21.0, 72.7], [19.0, 72.8], [17.0, 73.3], [15.4, 73.8], [12.9, 74.8],
  [11.2, 75.8], [10.0, 76.2], [8.9, 76.6], [8.08, 77.5], [8.8, 78.1], [9.3, 79.0], [10.3, 79.85],
  [11.8, 79.8], [13.1, 80.3], [15.0, 80.1], [16.2, 81.2], [17.7, 83.3], [18.9, 84.6], [19.8, 85.8],
  [20.8, 86.9], [21.6, 88], [28, 88],
];

export const lankaOutline: [number, number][] = [
  [9.8, 80.2], [9.3, 80.6], [8.6, 81.2], [7.6, 81.7], [7.0, 81.9], [6.2, 81.5], [5.92, 80.6],
  [6.05, 80.2], [6.9, 79.85], [8.0, 79.8], [9.0, 79.9],
];

/**
 * The chapters that happen at each stop, in reading order, as chapter ids
 * ("kanda/slug"). A chapter that moves between places is listed where most
 * of it happens; a few belong to two. Chapters set elsewhere (Valmiki's
 * hermitage by the Tamasa, the road to Mithila) have no stop on the map.
 */
export const stopChapters: Record<string, string[]> = {
  ayodhya: [
    "bala/birth-of-the-princes",
    "ayodhya/the-coronation-eve",
    "ayodhya/kaikeyis-boons",
    "yuddha/the-return-to-ayodhya",
    "uttara/the-reign-of-rama",
    "uttara/sitas-exile",
    "uttara/the-final-departure",
  ],
  mithila: ["bala/journey-with-vishwamitra", "bala/the-bow-at-mithila"],
  shringaverapura: ["ayodhya/into-exile"],
  chitrakuta: ["ayodhya/bharata-at-chitrakuta"],
  panchavati: ["aranya/panchavati", "aranya/shurpanakha", "aranya/the-golden-deer", "aranya/jatayu"],
  kishkindha: [
    "kishkindha/at-pampa",
    "kishkindha/friendship-before-fire",
    "kishkindha/vali-and-sugriva",
    "kishkindha/the-southern-search",
  ],
  rameswaram: ["yuddha/vibhishanas-refuge", "yuddha/building-the-setu"],
  lanka: [
    "sundara/the-great-leap",
    "sundara/the-city-of-gold",
    "sundara/sita-in-the-ashoka-grove",
    "sundara/the-burning-of-lanka",
    "yuddha/the-war-for-lanka",
    "yuddha/the-return-to-ayodhya",
  ],
};
