import type { Chapter } from "@/types/content";
import { paintings } from "../paintings";
import { at } from "./frame";

/**
 * Aranya Kanda, told in four illustrated chapters.
 *
 * Source: Valmiki Ramayana, Aranya Kanda. Each sentence is an original
 * retelling, not a translation. Where later retellings differ, a note says so.
 */
export const aranyaChapters: Chapter[] = [
  {
    kanda: "aranya",
    slug: "panchavati",
    title: "Panchavati",
    summary: "A hut by the Godavari, and the last quiet days.",
    cover: at(paintings.panchavati, 0.5, 0.45, 1.1),
    cast: ["Rama", "Sita", "Lakshmana", "Jatayu"],
    beats: [
      {
        kind: "scene",
        frame: at(paintings.panchavati, 0.5, 0.5, 1),
        text: "For ten years the three wander the Dandaka forest, from one sage’s hermitage to the next.",
      },
      {
        kind: "scene",
        frame: at(paintings.panchavati, 0.47, 0.3, 2.6),
        text: "The great sage Agastya gives Rama divine weapons and sends him to Panchavati, on the river Godavari.",
      },
      {
        kind: "scene",
        frame: at(paintings.aranya, 0.55, 0.2, 4),
        text: "On the way they meet Jatayu, the old king of the vultures and a friend of their father. He promises to watch over Sita.",
      },
      {
        kind: "scene",
        frame: at(paintings.panchavati, 0.92, 0.4, 2.6),
        text: "Lakshmana builds a hut of leaves and bamboo.",
      },
      {
        kind: "scene",
        frame: at(paintings.panchavati, 0.2, 0.47, 2.2),
        text: "He keeps the fire and cooks.",
      },
      {
        kind: "scene",
        frame: at(paintings.panchavati, 0.8, 0.5, 2.2),
        text: "Sita threads forest flowers into garlands.",
      },
      {
        kind: "scene",
        frame: at(paintings.panchavati, 0.5, 0.45, 1.6),
        text: "Winter mist settles on the river. Lakshmana talks of home, and of Bharata keeping the same hard vows in Ayodhya.",
      },
    ],
  },
  {
    kanda: "aranya",
    slug: "shurpanakha",
    title: "Shurpanakha",
    summary: "A visitor is mocked and maimed, and Lanka hears of it.",
    cover: at(paintings.eventsAtPanchavati, 0.68, 0.6, 1.8),
    cast: ["Shurpanakha", "Rama", "Lakshmana", "Sita", "Ravana"],
    beats: [
      {
        kind: "scene",
        frame: at(paintings.eventsAtPanchavati, 0.5, 0.5, 1),
        text: "One day a rakshasi comes into the clearing: Shurpanakha, sister of Ravana, king of Lanka.",
      },
      {
        kind: "scene",
        frame: at(paintings.eventsAtPanchavati, 0.37, 0.3, 2.6),
        text: "She wants Rama for herself. Rama, joking, sends her to Lakshmana, who sends her straight back.",
      },
      {
        kind: "scene",
        frame: at(paintings.eventsAtPanchavati, 0.2, 0.3, 2.8),
        text: "Mocked, she rushes at Sita to devour her.",
      },
      {
        kind: "scene",
        frame: at(paintings.eventsAtPanchavati, 0.68, 0.62, 2.8),
        text: "Lakshmana cuts off her nose and ears.",
      },
      {
        kind: "scene",
        frame: at(paintings.eventsAtPanchavati, 0.5, 0.68, 2.2),
        text: "She runs to her brother Khara, who comes with fourteen thousand rakshasas. Rama alone destroys them all.",
      },
      {
        kind: "scene",
        frame: at(paintings.shurpanakha, 0.5, 0.5, 1),
        text: "Shurpanakha flies to Lanka and shames Ravana before his court.",
      },
      {
        kind: "scene",
        frame: at(paintings.shurpanakha, 0.48, 0.47, 2.6),
        text: "Then she tells him of Sita, the most beautiful woman she has ever seen.",
      },
    ],
  },
  {
    kanda: "aranya",
    slug: "the-golden-deer",
    title: "The Golden Deer",
    summary: "A shining deer draws the brothers away, and Sita is taken.",
    cover: at(paintings.ravanaDisguised, 0.45, 0.35, 1.2),
    cast: ["Ravana", "Sita", "Rama", "Lakshmana"],
    beats: [
      {
        kind: "scene",
        frame: at(paintings.marichi, 0.5, 0.5, 1),
        text: "Ravana goes to Maricha, the demon Rama once hurled far out to sea, and orders him to help.",
      },
      {
        kind: "scene",
        frame: at(paintings.marichi, 0.32, 0.4, 2.6),
        text: "Maricha begs him to leave Rama alone. Ravana threatens to kill him, and Maricha gives in.",
      },
      {
        kind: "scene",
        frame: at(paintings.eventsAtPanchavati, 0.65, 0.12, 3),
        text: "He becomes a golden deer, flecked with silver, and grazes beside the hut.",
      },
      {
        kind: "scene",
        frame: at(paintings.eventsAtPanchavati, 0.48, 0.22, 2.8),
        text: "Sita longs for it. Lakshmana warns it is a demon, but Rama chases it deep into the forest.",
      },
      {
        kind: "scene",
        frame: at(paintings.eventsAtPanchavati, 0.6, 0.18, 2.2),
        text: "Rama’s arrow strikes it. Dying, Maricha cries out in Rama’s voice for Sita and Lakshmana.",
      },
      {
        kind: "scene",
        frame: at(paintings.eventsAtPanchavati, 0.3, 0.3, 2.4),
        text: "Sita begs Lakshmana to go. When he will not, she accuses him bitterly, and he leaves her.",
      },
      {
        kind: "note",
        frame: at(paintings.ravanaDisguised, 0.8, 0.45, 2.4),
        note: {
          source: "Lakshmana Rekha",
          note: "The protective line Lakshmana draws around the hut is not in Valmiki. It comes from later retellings and is now one of the best-known images of the story.",
        },
      },
      {
        kind: "scene",
        frame: at(paintings.ravanaDisguised, 0.28, 0.25, 2.6),
        text: "Ravana arrives dressed as a wandering holy man.",
      },
      {
        kind: "scene",
        frame: at(paintings.ravanaDisguised, 0.55, 0.32, 2.6),
        text: "Sita welcomes him and offers him food. He shows his true form and seizes her.",
      },
    ],
  },
  {
    kanda: "aranya",
    slug: "jatayu",
    title: "Jatayu",
    summary: "An old bird fights a king for Sita, and gives his life.",
    cover: at(paintings.jatayuAttacks, 0.5, 0.4, 1.1),
    cast: ["Jatayu", "Ravana", "Sita", "Rama", "Lakshmana"],
    beats: [
      {
        kind: "scene",
        frame: at(paintings.aranya, 0.5, 0.4, 1.1),
        text: "Ravana carries Sita into the sky in his flying chariot. She cries out to the forest for help.",
      },
      {
        kind: "scene",
        frame: at(paintings.jatayuAttacks, 0.65, 0.3, 2),
        text: "Old Jatayu hears her and flies at Ravana.",
      },
      {
        kind: "scene",
        frame: at(paintings.jatayuAttacks, 0.22, 0.78, 2.4),
        text: "He smashes the chariot and kills its driver.",
      },
      {
        kind: "scene",
        frame: at(paintings.jatayuAttacks, 0.3, 0.2, 2.4),
        text: "But he is old and tired. Ravana cuts off his wings, and he falls.",
      },
      {
        kind: "scene",
        frame: at(paintings.woundedJatayu, 0.45, 0.42, 2.6),
        text: "Rama comes back to an empty hut.",
      },
      {
        kind: "scene",
        frame: at(paintings.woundedJatayu, 0.84, 0.72, 2.6),
        text: "He searches everywhere, asking the trees, the river and the deer where she has gone.",
      },
      {
        kind: "scene",
        frame: at(paintings.woundedJatayu, 0.72, 0.28, 2.4),
        text: "They find Jatayu dying. With his last breath he tells them: Ravana took her, flying south.",
      },
      {
        kind: "scene",
        frame: at(paintings.woundedJatayu, 0.92, 0.1, 3),
        text: "Rama performs his funeral rites as he would for his own father.",
      },
      {
        kind: "note",
        frame: at(paintings.woundedJatayu, 0.2, 0.7, 2.4),
        note: {
          source: "Shabari",
          note: "Further on, the forest woman Shabari welcomes the brothers with fruit and sends them on to Lake Pampa. That she tasted each berry first, to offer only the sweet ones, is a later devotional addition.",
        },
      },
    ],
  },
];
