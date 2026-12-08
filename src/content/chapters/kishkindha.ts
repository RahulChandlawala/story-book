import type { Chapter } from "@/types/content";
import { paintings } from "../paintings";
import { at } from "./frame";

/**
 * Kishkindha Kanda, told in four illustrated chapters.
 *
 * Source: Valmiki Ramayana, Kishkindha Kanda. Each sentence is an original
 * retelling, not a translation. Where later retellings differ, a note says so.
 */
export const kishkindhaChapters: Chapter[] = [
  {
    kanda: "kishkindha",
    slug: "at-pampa",
    title: "At Pampa",
    summary: "Two grieving princes, and the first meeting with Hanuman.",
    cover: at(paintings.kishkindha, 0.45, 0.5, 1.15),
    cast: ["Rama", "Lakshmana", "Hanuman", "Sugriva"],
    beats: [
      {
        kind: "scene",
        frame: at(paintings.kishkindha, 0.5, 0.5, 1),
        text: "The brothers come to Pampa, a lake of lotuses in the hills.",
      },
      {
        kind: "scene",
        frame: at(paintings.kishkindha, 0.38, 0.58, 2.6),
        text: "It is spring. Every flower reminds Rama of Sita, and Lakshmana keeps him going.",
      },
      {
        kind: "scene",
        frame: at(paintings.kishkindha, 0.85, 0.22, 2.8),
        text: "From the hill of Rishyamuka, the vanara Sugriva watches two armed strangers. He fears his brother Vali has sent them to kill him.",
      },
      {
        kind: "scene",
        frame: at(paintings.sugriva, 0.44, 0.44, 2.2),
        text: "He sends his minister Hanuman down to find out who they are.",
      },
      {
        kind: "scene",
        frame: at(paintings.panchayatan, 0.186, 0.438, 3.4),
        text: "Hanuman comes disguised as a wandering ascetic. Rama marvels at how he speaks: not one word wrong or wasted.",
      },
      {
        kind: "scene",
        frame: at(paintings.hanumanCarries, 0.5, 0.28, 1.3),
        text: "Hanuman takes his true form and carries the brothers on his shoulders up to Sugriva.",
      },
    ],
  },
  {
    kanda: "kishkindha",
    slug: "friendship-before-fire",
    title: "Friendship Before Fire",
    summary: "Two exiles become allies, and Sita's jewels come to light.",
    cover: at(paintings.ramaKillsVali, 0.48, 0.18, 1.6),
    cast: ["Rama", "Sugriva", "Hanuman", "Lakshmana"],
    beats: [
      {
        kind: "scene",
        frame: at(paintings.ramaKillsVali, 0.48, 0.15, 2.6),
        text: "Hanuman lights a fire. Rama and Sugriva walk around it and swear to be friends.",
      },
      {
        kind: "scene",
        frame: at(paintings.sugriva, 0.5, 0.5, 1.1),
        text: "Sugriva shows Rama a bundle: a cloth and jewels that a weeping woman dropped as she was carried south through the sky.",
      },
      {
        kind: "scene",
        frame: at(paintings.panchayatan, 0.8, 0.313, 3.6),
        text: "Lakshmana does not know the bracelets or the earrings. But he knows the anklets: he saw them each day as he bowed at Sita's feet.",
      },
      {
        kind: "scene",
        frame: at(paintings.sugriva, 0.44, 0.44, 2.6),
        text: "Sugriva tells his own story. His brother Vali drove him from Kishkindha and took his wife, Ruma.",
      },
      {
        kind: "scene",
        frame: at(paintings.ramaKillsVali, 0.48, 0.2, 1.8),
        text: "Rama promises to kill Vali. Sugriva promises to find Sita.",
      },
      {
        kind: "scene",
        frame: at(paintings.kishkindha, 0.5, 0.5, 1.15),
        text: "To prove his strength, Rama sends one arrow through seven great sal trees.",
      },
    ],
  },
  {
    kanda: "kishkindha",
    slug: "vali-and-sugriva",
    title: "Vali and Sugriva",
    summary: "Two brothers fight, and an arrow from the trees ends it.",
    cover: at(paintings.valiDying, 0.5, 0.55, 1.15),
    cast: ["Sugriva", "Rama", "Lakshmana", "Hanuman"],
    beats: [
      {
        kind: "scene",
        frame: at(paintings.ramaKillsVali, 0.5, 0.75, 1.2),
        text: "Sugriva roars a challenge at the gates of Kishkindha, and Vali storms out.",
      },
      {
        kind: "scene",
        frame: at(paintings.ramaKillsVali, 0.25, 0.55, 2.6),
        text: "The brothers look so alike that Rama cannot tell them apart. He holds his arrow, and Sugriva flees, beaten.",
      },
      {
        kind: "scene",
        frame: at(paintings.ramaKillsVali, 0.2, 0.85, 2.6),
        text: "Lakshmana hangs a flowering vine around Sugriva's neck, and he challenges Vali again.",
      },
      {
        kind: "scene",
        frame: at(paintings.valiDying, 0.68, 0.55, 2.8),
        text: "Vali's wife Tara begs him not to go: Sugriva would not come back unless he had found a powerful friend.",
      },
      {
        kind: "scene",
        frame: at(paintings.ramaKillsVali, 0.25, 0.55, 3.2),
        text: "As the brothers fight, Rama shoots Vali from behind a tree.",
      },
      {
        kind: "scene",
        frame: at(paintings.ramaKillsVali, 0.75, 0.72, 2.6),
        text: "Vali falls.",
      },
      {
        kind: "scene",
        frame: at(paintings.valiDying, 0.55, 0.65, 2.2),
        text: "Dying, he accuses Rama of striking from hiding. Rama answers him, and Vali accepts his answer.",
      },
      {
        kind: "note",
        frame: at(paintings.valiDying, 0.15, 0.45, 2.6),
        note: {
          source: "A long debate",
          note: "Whether Rama was right to shoot from concealment has been argued for centuries. Valmiki gives both Vali's charge and Rama's reply in full, and commentators read them differently.",
        },
      },
      {
        kind: "scene",
        frame: at(paintings.valiDying, 0.3, 0.75, 2.8),
        text: "Vali places his son Angada in Sugriva's care, and dies in Tara's arms.",
      },
    ],
  },
  {
    kanda: "kishkindha",
    slug: "the-southern-search",
    title: "The Southern Search",
    summary: "A monsoon of waiting, an angry brother, and an army sent south.",
    cover: at(paintings.lakshmanaTara, 0.3, 0.45, 1.15),
    cast: ["Lakshmana", "Sugriva", "Hanuman", "Jambavan", "Rama"],
    beats: [
      {
        kind: "scene",
        frame: at(paintings.kishkindha, 0.5, 0.5, 1),
        text: "Sugriva is crowned. Then the monsoon breaks, and no search can begin until it ends.",
      },
      {
        kind: "scene",
        frame: at(paintings.kishkindha, 0.38, 0.58, 2.6),
        text: "Rama waits out the rains in a cave on Mount Prasravana, aching for Sita.",
      },
      {
        kind: "scene",
        frame: at(paintings.lakshmanaTara, 0.5, 0.5, 1),
        text: "Autumn comes, but Sugriva has lost himself in pleasure. Rama sends Lakshmana to remind him of his promise.",
      },
      {
        kind: "scene",
        frame: at(paintings.lakshmanaTara, 0.33, 0.4, 2.6),
        text: "Lakshmana storms into the palace, bow in hand.",
      },
      {
        kind: "scene",
        frame: at(paintings.lakshmanaTara, 0.12, 0.5, 2.8),
        text: "Wise Tara meets him first, and calms his anger.",
      },
      {
        kind: "scene",
        frame: at(paintings.lakshmanaTara, 0.75, 0.55, 2),
        text: "Ashamed, Sugriva calls vanaras and bears from every mountain and forest, in numbers beyond counting.",
      },
      {
        kind: "scene",
        frame: at(paintings.hanumanCarries, 0.42, 0.17, 3),
        text: "Search parties set out in all four directions. Rama gives Hanuman his ring, a sign for Sita that he comes from Rama.",
      },
      {
        kind: "scene",
        frame: at(paintings.vibhishana, 0.797, 0.2, 3.4),
        text: "The southern party reaches the ocean. Sampati, Jatayu's brother, tells them Sita is in Lanka, and the old bear Jambavan reminds Hanuman that he can leap the sea.",
      },
    ],
  },
];
