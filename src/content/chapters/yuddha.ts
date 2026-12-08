import type { Chapter } from "@/types/content";
import { paintings } from "../paintings";
import { at } from "./frame";

/**
 * Yuddha Kanda, told in four illustrated chapters.
 *
 * Source: Valmiki Ramayana, Yuddha Kanda. Each sentence is an original
 * retelling, not a translation. Where later retellings differ, a note says so.
 */
export const yuddhaChapters: Chapter[] = [
  {
    kanda: "yuddha",
    slug: "vibhishanas-refuge",
    title: "Vibhishana's Refuge",
    summary: "A brother leaves Lanka, and the ocean is asked for a way across.",
    cover: at(paintings.vibhishana, 0.6, 0.35, 1.2),
    cast: ["Vibhishana", "Ravana", "Sugriva", "Rama"],
    beats: [
      {
        kind: "scene",
        frame: at(paintings.hanumanBeforeRavana, 0.2, 0.6, 2.2),
        text: "In Lanka, Ravana's council calls for war. Only his brother Vibhishana tells him to give Sita back.",
      },
      {
        kind: "scene",
        frame: at(paintings.vibhishana, 0.661, 0.232, 3.4),
        text: "Ravana insults him. Vibhishana leaves Lanka and crosses the sea to Rama.",
      },
      {
        kind: "scene",
        frame: at(paintings.sugriva, 0.44, 0.44, 2.4),
        text: "Sugriva does not trust him: a rakshasa, and Ravana's own brother.",
      },
      {
        kind: "scene",
        frame: at(paintings.panchayatan, 0.493, 0.303, 3.4),
        text: "Rama answers that whoever comes to him for refuge, he will protect. Even if it were Ravana himself.",
      },
      {
        kind: "scene",
        frame: at(paintings.vibhishana, 0.5, 0.5, 1),
        text: "There on the shore, Rama has Vibhishana anointed as the future king of Lanka.",
      },
      {
        kind: "scene",
        frame: at(paintings.hero, 0.5, 0.5, 1),
        text: "Rama asks the ocean for a way across and waits three days. The ocean does not answer.",
      },
      {
        kind: "scene",
        frame: at(paintings.hero, 0.5, 0.6, 1.5),
        text: "Rama raises his bow in anger. The sea god rises from the waves: let Nala build a bridge, he says, and I will hold it up.",
      },
    ],
  },
  {
    kanda: "yuddha",
    slug: "building-the-setu",
    title: "Building the Setu",
    summary: "An army of vanaras bridges the sea.",
    cover: at(paintings.setu, 0.4, 0.5, 1.15),
    cast: ["Rama", "Lakshmana", "Sugriva", "Hanuman"],
    beats: [
      {
        kind: "scene",
        frame: at(paintings.setu, 0.5, 0.5, 1),
        text: "Led by Nala, the vanaras tear up trees and boulders and drag them to the shore.",
      },
      {
        kind: "scene",
        frame: at(paintings.setu, 0.2, 0.55, 2.2),
        text: "Load after load goes into the sea.",
      },
      {
        kind: "scene",
        frame: at(paintings.setu, 0.12, 0.6, 3),
        text: "In five days the bridge reaches Lanka.",
      },
      {
        kind: "scene",
        frame: at(paintings.setu, 0.73, 0.4, 2.4),
        text: "Rama and Lakshmana watch from the shore with Sugriva and his captains.",
      },
      {
        kind: "note",
        frame: at(paintings.setu, 0.35, 0.45, 2.4),
        note: {
          source: "Stones and a squirrel",
          note: "Stones that float because Rama's name is written on them, and the little squirrel who helps carry sand, come from later and regional tellings. In Valmiki, the sea god promises to bear the bridge up.",
        },
      },
      {
        kind: "scene",
        frame: at(paintings.yuddha, 0.5, 0.5, 1),
        text: "The army crosses and camps before Lanka's golden walls.",
      },
    ],
  },
  {
    kanda: "yuddha",
    slug: "the-war-for-lanka",
    title: "The War for Lanka",
    summary: "Giants, serpent arrows and a mountain of herbs.",
    cover: at(paintings.yuddha, 0.45, 0.45, 1.2),
    cast: ["Indrajit", "Kumbhakarna", "Hanuman", "Lakshmana", "Rama"],
    beats: [
      {
        kind: "scene",
        frame: at(paintings.yuddha, 0.14, 0.22, 3),
        text: "Angada carries a last offer of peace into Lanka. Ravana refuses it, and the war begins.",
      },
      {
        kind: "scene",
        frame: at(paintings.meghanada, 0.426, 0.357, 3),
        text: "Ravana's son Indrajit fights unseen from the clouds, and binds Rama and Lakshmana with arrows that turn into serpents.",
      },
      {
        kind: "scene",
        frame: at(paintings.meghanada, 0.5, 0.5, 1),
        text: "Garuda, king of the birds, swoops down, and the serpents flee from him.",
      },
      {
        kind: "scene",
        frame: at(paintings.kumbhakarna, 0.477, 0.285, 2.4),
        text: "Ravana wakes his giant brother Kumbhakarna, who eats vanaras by the handful until Rama cuts him down.",
      },
      {
        kind: "scene",
        frame: at(paintings.herbs, 0.5, 0.5, 1),
        text: "Again and again the brothers fall. When Lakshmana is struck down, the army's healer names herbs that grow only in the Himalaya.",
      },
      {
        kind: "scene",
        frame: at(paintings.herbs, 0.42, 0.42, 2.6),
        text: "Hanuman flies north. Unable to tell which herbs are which, he brings back the whole mountain peak.",
      },
      {
        kind: "scene",
        frame: at(paintings.herbs, 0.35, 0.47, 2.4),
        text: "The herbs revive Lakshmana, whole again.",
      },
      {
        kind: "scene",
        frame: at(paintings.meghanada, 0.426, 0.4, 2),
        text: "Lakshmana finds Indrajit before he can finish a sacrifice that would make him unbeatable, and kills him.",
      },
    ],
  },
  {
    kanda: "yuddha",
    slug: "the-return-to-ayodhya",
    title: "The Return to Ayodhya",
    summary: "Ravana falls, Sita is freed, and fourteen years end.",
    cover: at(paintings.coronation, 0.5, 0.45, 1.15),
    cast: ["Rama", "Ravana", "Sita", "Vibhishana", "Bharata"],
    beats: [
      {
        kind: "scene",
        frame: at(paintings.killingOfRavana, 0.35, 0.45, 1.1),
        text: "At last Ravana rides out himself. The god Indra sends Rama his own chariot, driven by Matali.",
      },
      {
        kind: "scene",
        frame: at(paintings.killingOfRavana, 0.2, 0.35, 2.4),
        text: "Rama cuts off Ravana's heads, and each one grows back.",
      },
      {
        kind: "scene",
        frame: at(paintings.killingOfRavana, 0.5, 0.6, 1.6),
        text: "Matali reminds him of the weapon of Brahma. Rama looses it, and it strikes Ravana in the heart.",
      },
      {
        kind: "scene",
        frame: at(paintings.yuddha, 0.3, 0.55, 2.2),
        text: "Ravana falls. Rama tells Vibhishana to give his brother a king's funeral: enmity ends with death.",
      },
      {
        kind: "scene",
        frame: at(paintings.sundara, 0.76, 0.3, 2.6),
        text: "Sita is brought before Rama. He speaks to her harshly. She enters a fire, and the fire god returns her to him unharmed.",
      },
      {
        kind: "note",
        frame: at(paintings.sundara, 0.5, 0.5, 1),
        note: {
          source: "A shadow Sita",
          note: "Some later tellings, such as the Adhyatma Ramayana and Tulsidas's Ramcharitmanas, say the real Sita waited safe within the fire all along, and only a shadow of her was taken to Lanka.",
        },
      },
      {
        kind: "scene",
        frame: at(paintings.ayodhya, 0.46, 0.22, 2.4),
        text: "They fly home in the chariot Pushpaka. Bharata, who kept his vow, runs to meet them.",
      },
      {
        kind: "scene",
        frame: at(paintings.coronation, 0.45, 0.35, 2.4),
        text: "Vasishtha crowns Rama king at last, with Sita beside him.",
      },
      {
        kind: "scene",
        frame: at(paintings.coronation, 0.5, 0.5, 1),
        text: "Ayodhya rejoices.",
      },
    ],
  },
];
