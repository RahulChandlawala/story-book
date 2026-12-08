import type { Chapter } from "@/types/content";
import { paintings } from "../paintings";
import { at } from "./frame";

/**
 * Ayodhya Kanda, told in four illustrated chapters.
 *
 * Source: Valmiki Ramayana, Ayodhya Kanda. Each sentence is an original
 * retelling, not a translation. Where later retellings differ, a note says so.
 */
export const ayodhyaChapters: Chapter[] = [
  {
    kanda: "ayodhya",
    slug: "the-coronation-eve",
    title: "The Coronation Eve",
    summary: "A city dressed for a crowning, and one voice against it.",
    cover: at(paintings.ayodhyaCelebrates, 0.6, 0.45, 1.2),
    cast: ["Dasharatha", "Rama", "Sita", "Kaikeyi"],
    beats: [
      {
        kind: "scene",
        frame: at(paintings.ayodhyaCelebrates, 0.43, 0.2, 2.6),
        text: "King Dasharatha has grown old. He asks his council whether Rama should be crowned as his heir, and they answer with one voice: yes.",
      },
      {
        kind: "scene",
        frame: at(paintings.ayodhyaCelebrates, 0.74, 0.55, 2),
        text: "Ayodhya hangs out banners and garlands. Music fills the streets.",
      },
      {
        kind: "scene",
        frame: at(paintings.wedding, 0.49, 0.27, 2.4),
        text: "The priest Vasishtha tells Rama and Sita to fast and keep vigil through the night before the crowning.",
      },
      {
        kind: "scene",
        frame: at(paintings.exile, 0.88, 0.47, 3),
        text: "From a rooftop, Manthara, the old maid of Queen Kaikeyi, sees the celebrations and asks what they are for.",
      },
      {
        kind: "scene",
        frame: at(paintings.kaikeyi, 0.715, 0.69, 2.4),
        text: "Kaikeyi is delighted at the news. Manthara works on her: once Rama is king, she says, Bharata will be nothing.",
      },
      {
        kind: "scene",
        frame: at(paintings.kaikeyi, 0.6, 0.72, 1.5),
        text: "By evening Kaikeyi has thrown off her jewels and lies on the floor of the chamber of anger.",
      },
      {
        kind: "scene",
        frame: at(paintings.kaikeyi, 0.664, 0.19, 3.2),
        text: "The king comes to share his joy with her, and finds her there.",
      },
    ],
  },
  {
    kanda: "ayodhya",
    slug: "kaikeyis-boons",
    title: "Kaikeyi's Boons",
    summary: "Two old promises, called in on the worst night.",
    cover: at(paintings.kaikeyi, 0.66, 0.45, 1.2),
    cast: ["Kaikeyi", "Dasharatha", "Rama", "Lakshmana", "Sita"],
    beats: [
      {
        kind: "scene",
        frame: at(paintings.kaikeyi, 0.5, 0.5, 1),
        text: "Long ago, Kaikeyi carried the wounded king out of a battle and saved his life. He promised her two boons, to claim whenever she liked.",
      },
      {
        kind: "scene",
        frame: at(paintings.kaikeyi, 0.715, 0.69, 2.8),
        text: "She claims them now: crown Bharata, and send Rama to the forest for fourteen years.",
      },
      {
        kind: "scene",
        frame: at(paintings.kaikeyi, 0.664, 0.19, 3.6),
        text: "The king pleads with her all night. But he gave his word, and he cannot take it back.",
      },
      {
        kind: "scene",
        frame: at(paintings.panchayatan, 0.493, 0.303, 3.4),
        text: "At dawn Rama is summoned, and Kaikeyi tells him herself. He agrees at once, without anger.",
      },
      {
        kind: "scene",
        frame: at(paintings.panchayatan, 0.8, 0.313, 3.6),
        text: "Lakshmana is furious. Rama calms him: a father's promise must be kept.",
      },
      {
        kind: "scene",
        frame: at(paintings.panchayatan, 0.67, 0.382, 3.6),
        text: "Sita will not stay behind. Her place, she says, is with her husband, in the palace or the forest.",
      },
      {
        kind: "scene",
        frame: at(paintings.panchayatan, 0.5, 0.4, 1.2),
        text: "Lakshmana will go too. The three give away their wealth and put on clothes of bark.",
      },
    ],
  },
  {
    kanda: "ayodhya",
    slug: "into-exile",
    title: "Into Exile",
    summary: "A chariot leaves the city, and a king's heart breaks.",
    cover: at(paintings.exile, 0.45, 0.5, 1.15),
    cast: ["Rama", "Sita", "Lakshmana", "Dasharatha"],
    beats: [
      {
        kind: "scene",
        frame: at(paintings.exile, 0.36, 0.52, 2.4),
        text: "The charioteer Sumantra drives Rama, Sita and Lakshmana out of Ayodhya.",
      },
      {
        kind: "scene",
        frame: at(paintings.exile, 0.69, 0.47, 2.8),
        text: "The old king stretches out his arms after them until the chariot's dust settles.",
      },
      {
        kind: "scene",
        frame: at(paintings.exile, 0.3, 0.25, 2.2),
        text: "The people follow, refusing to go home. By the river Tamasa, Rama slips away while they sleep.",
      },
      {
        kind: "scene",
        frame: at(paintings.bharadvaja, 0.17, 0.22, 3),
        text: "At the Ganga, Guha, chief of the Nishadas and Rama's friend, has them ferried across.",
      },
      {
        kind: "scene",
        frame: at(paintings.bharadvaja, 0.45, 0.58, 1.8),
        text: "Where the Ganga meets the Yamuna, the sage Bharadvaja welcomes them and sends them on to the hill of Chitrakuta.",
      },
      {
        kind: "scene",
        frame: at(paintings.deathOfDasharatha, 0.55, 0.6, 1.5),
        text: "In Ayodhya, Dasharatha remembers a sin of his youth. Hunting by night, he shot a young ascetic who was fetching water for his blind parents.",
      },
      {
        kind: "note",
        frame: at(paintings.deathOfDasharatha, 0.38, 0.6, 2.6),
        note: {
          source: "Shravana",
          note: "Valmiki does not name the young ascetic. The name Shravana Kumar, and the picture of him carrying his parents in two baskets, come from later and folk tellings.",
        },
      },
      {
        kind: "scene",
        frame: at(paintings.deathOfDasharatha, 0.63, 0.62, 3),
        text: "The grieving father cursed him to die of grief for a son. On the sixth night after Rama leaves, the king dies calling his name.",
      },
    ],
  },
  {
    kanda: "ayodhya",
    slug: "bharata-at-chitrakuta",
    title: "Bharata at Chitrakuta",
    summary: "A brother who refuses a crown, and a pair of sandals on the throne.",
    cover: at(paintings.bharataSetsOut, 0.5, 0.5, 1.8),
    cast: ["Bharata", "Rama", "Kaikeyi", "Lakshmana"],
    beats: [
      {
        kind: "scene",
        frame: at(paintings.bharataSetsOut, 0.3, 0.5, 1.5),
        text: "Messengers bring Bharata home from his uncle's kingdom. He finds his father dead and his brother gone.",
      },
      {
        kind: "scene",
        frame: at(paintings.kaikeyi, 0.715, 0.69, 2.4),
        text: "He turns on his mother in fury, and refuses the crown she won for him.",
      },
      {
        kind: "scene",
        frame: at(paintings.bharataSetsOut, 0.52, 0.53, 2.6),
        text: "With Shatrughna, the queens and an army, he sets out to bring Rama home.",
      },
      {
        kind: "scene",
        frame: at(paintings.ayodhya, 0.68, 0.35, 2),
        text: "At Chitrakuta, Lakshmana sees the army coming and fears an attack. Rama trusts his brother.",
      },
      {
        kind: "scene",
        frame: at(paintings.ayodhya, 0.46, 0.22, 2.6),
        text: "Bharata falls at Rama's feet and begs him to come back and rule. Rama will not break their father's word.",
      },
      {
        kind: "scene",
        frame: at(paintings.ayodhya, 0.17, 0.86, 2.6),
        text: "So Bharata takes Rama's sandals. He sets them on the throne and rules in their name from the village of Nandigrama.",
      },
      {
        kind: "scene",
        frame: at(paintings.ayodhya, 0.405, 0.205, 4),
        text: "He makes one vow: if Rama is not back the day the fourteen years end, he will walk into fire.",
      },
    ],
  },
];
