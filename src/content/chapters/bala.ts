import type { Chapter, Focus, Frame, Painting } from "@/types/content";
import { paintings } from "../paintings";
import { firstVerse } from "../verses";

/** Shorthand for a framed view of a painting. */
const at = (painting: Painting, x: number, y: number, zoom: number): Frame => ({
  painting,
  focus: { x, y } satisfies Focus,
  zoom,
});

/**
 * Bala Kanda, told in four illustrated chapters.
 *
 * Source: Valmiki Ramayana, Bala Kanda. Each sentence is an original
 * retelling, not a translation. Where later retellings differ, a note says so.
 */
export const balaChapters: Chapter[] = [
  {
    kanda: "bala",
    slug: "the-first-verse",
    title: "The First Verse",
    summary: "How grief became poetry, and the Ramayana began.",
    cover: at(paintings.naradaValmiki, 0.66, 0.52, 1.6),
    cast: ["Valmiki"],
    beats: [
      {
        kind: "scene",
        frame: at(paintings.naradaValmiki, 0.5, 0.5, 1),
        text: "In a hermitage by the river Tamasa lives the sage Valmiki.",
      },
      {
        kind: "scene",
        frame: at(paintings.naradaValmiki, 0.69, 0.5, 2.6),
        text: "He asks the wandering sage Narada: is there anyone alive who is truly good?",
      },
      {
        kind: "scene",
        frame: at(paintings.naradaValmiki, 0.74, 0.5, 4),
        text: "Narada answers with one name: Rama, prince of Ayodhya.",
      },
      {
        kind: "scene",
        frame: at(paintings.naradaValmiki, 0.45, 0.78, 2.2),
        text: "Later, by the river, a hunter's arrow kills one of a pair of krauncha birds. Its mate cries out.",
      },
      {
        kind: "verse",
        frame: at(paintings.naradaValmiki, 0.622, 0.5, 4.2),
        verse: firstVerse,
      },
      {
        kind: "scene",
        frame: at(paintings.naradaValmiki, 0.622, 0.5, 3),
        text: "His curse has come out in perfect metre. Brahma appears and asks him to tell Rama's whole story this way.",
      },
      {
        kind: "scene",
        frame: at(paintings.uttara, 0.56, 0.33, 3.2),
        text: "Valmiki teaches the finished poem to two young singers, Lava and Kusha.",
      },
    ],
  },
  {
    kanda: "bala",
    slug: "birth-of-the-princes",
    title: "Birth of the Princes",
    summary: "A king without an heir, and four sons at once.",
    cover: at(paintings.birthOfPrinces, 0.5, 0.5, 1.15),
    cast: ["Dasharatha", "Rama", "Bharata", "Lakshmana"],
    beats: [
      {
        kind: "scene",
        frame: at(paintings.ayodhyaCelebrates, 0.62, 0.2, 2.6),
        text: "King Dasharatha rules a rich and peaceful Ayodhya, but he has no son.",
      },
      {
        kind: "scene",
        frame: at(paintings.ayodhyaCelebrates, 0.66, 0.2, 3.4),
        text: "The sages lead a great fire sacrifice. From the flames comes a vessel of sacred payasa for his three queens.",
      },
      {
        kind: "scene",
        frame: at(paintings.birthOfPrinces, 0.25, 0.45, 2.2),
        text: "Queen Kausalya gives birth to Rama.",
      },
      {
        kind: "scene",
        frame: at(paintings.birthOfPrinces, 0.78, 0.55, 1.9),
        text: "Kaikeyi bears Bharata. Sumitra bears twins, Lakshmana and Shatrughna.",
      },
      {
        kind: "scene",
        frame: at(paintings.ayodhyaCelebrates, 0.74, 0.55, 2),
        text: "Ayodhya celebrates with music and gifts.",
      },
      {
        kind: "scene",
        frame: at(paintings.ayodhyaCelebrates, 0.43, 0.2, 2.6),
        text: "The royal priest Vasishtha names the four princes.",
      },
    ],
  },
  {
    kanda: "bala",
    slug: "journey-with-vishwamitra",
    title: "Journey with Vishwamitra",
    summary: "Two young princes leave home with a fierce sage.",
    cover: at(paintings.ramaTataka, 0.5, 0.4, 1.2),
    cast: ["Vishwamitra", "Rama", "Lakshmana", "Dasharatha"],
    beats: [
      {
        kind: "scene",
        frame: at(paintings.vishwamitraRequests, 0.46, 0.34, 2.2),
        text: "The sage Vishwamitra comes to court and asks for Rama, to guard his sacrifice from demons.",
      },
      {
        kind: "scene",
        frame: at(paintings.vishwamitraRequests, 0.39, 0.31, 3.6),
        text: "Dasharatha fears for his young son and refuses, until Vasishtha persuades him.",
      },
      {
        kind: "scene",
        frame: at(paintings.vishwamitraRequests, 0.88, 0.74, 3),
        text: "Rama and Lakshmana set out with the sage, bows in hand.",
      },
      {
        kind: "scene",
        frame: at(paintings.ramaTataka, 0.5, 0.5, 1),
        text: "In a ruined forest lives Tataka, who devours all who enter.",
      },
      {
        kind: "scene",
        frame: at(paintings.ramaTataka, 0.47, 0.3, 2.6),
        text: "Rama is reluctant to kill a woman. Vishwamitra tells him a protector must, and Rama lets fly.",
      },
      {
        kind: "scene",
        frame: at(paintings.ramaTataka, 0.75, 0.3, 2),
        text: "At the sacrifice, Rama drives the demon Maricha far out to sea and slays Subahu.",
      },
      {
        kind: "note",
        frame: at(paintings.ramaTataka, 0.646, 0.3, 3.2),
        note: {
          source: "Ahalya",
          note: "On the way to Mithila, Rama frees Ahalya from a long curse. In Valmiki she lives on, unseen, doing penance; turning to stone comes from later retellings.",
        },
      },
    ],
  },
  {
    kanda: "bala",
    slug: "the-bow-at-mithila",
    title: "The Bow at Mithila",
    summary: "A bow no one could string, a wedding, and a warning.",
    cover: at(paintings.bala, 0.3, 0.45, 1.3),
    cast: ["Rama", "Sita", "Vishwamitra", "Lakshmana"],
    beats: [
      {
        kind: "scene",
        frame: at(paintings.bala, 0.5, 0.45, 1),
        text: "In Mithila, King Janaka keeps the great bow of Shiva. No king has even been able to lift it.",
      },
      {
        kind: "scene",
        frame: at(paintings.bala, 0.13, 0.42, 2.4),
        text: "Rama raises it easily and draws the string.",
      },
      {
        kind: "scene",
        frame: at(paintings.bala, 0.36, 0.86, 2.2),
        text: "The bow breaks with a crack like thunder.",
      },
      {
        kind: "note",
        frame: at(paintings.bala, 0.6, 0.3, 2.2),
        note: {
          source: "Swayamvara",
          note: "Many retellings stage a contest of assembled kings, Ravana among them. In Valmiki there is no contest: Janaka has the bow brought out for Rama, and Rama lifts it.",
        },
      },
      {
        kind: "scene",
        frame: at(paintings.wedding, 0.49, 0.27, 2.4),
        text: "Rama and Sita are married before the sacred fire.",
      },
      {
        kind: "scene",
        frame: at(paintings.wedding, 0.5, 0.5, 1),
        text: "His brothers marry the same day: Lakshmana weds Urmila, Bharata weds Mandavi, Shatrughna weds Shrutakirti.",
      },
      {
        kind: "scene",
        frame: at(paintings.parashurama, 0.7, 0.32, 3),
        text: "On the road home, the warrior-sage Parashurama blocks their way with the bow of Vishnu.",
      },
      {
        kind: "scene",
        frame: at(paintings.parashurama, 0.6, 0.5, 2.6),
        text: "Rama strings that bow too. Parashurama bows to him and leaves.",
      },
    ],
  },
];
